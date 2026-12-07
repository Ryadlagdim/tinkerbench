// Glue: board + circuit + one of two engines (interpreted sketch, or real AVR from a hex).
import { Board, INPUT, OUTPUT, INPUT_PULLUP } from './board.js';
import { Circuit } from './circuit.js';
import { compileSketch, Runtime } from './interp.js';
import { AvrEngine } from './avr.js';
import { HD44780, LCD_PINS } from './lcd.js';
import { NeoDecoder, echoUs, dhtWave } from './sensors.js';
import { SSD1306, Shift595, StepperDecoder } from './devices.js';

export class Sim {
  constructor() {
    this.board = new Board();
    this.circuit = new Circuit();
    this.parts = [];
    this.wires = [];
    this.running = false;
    this.engine = null;      // 'sketch' | 'avr'
    this.time = 0;           // emulated ms
    this.onSerial = () => {};
    this.error = null;
    this.speed = 1;          // simulation speed multiplier
    this.lcds = new Map();   // part id -> HD44780
    this.neos = new Map();   // part id -> { pins, pixels }
    this.sonars = [];
    this.dhts = [];
    this.oleds = new Map();  // part id -> { part, dev }
    this.srs = [];
    this.steppers = new Map();
    this.relays = [];
    this.motors = [];
  }
  setCircuit(parts, wires) {
    this.parts = parts; this.wires = wires;
    this.circuit.load(parts, wires);
    this.board.dirty = true;
  }
  touch() { this.board.dirty = true; }
  solve() { return this.circuit.solve(this.board); }
  voltage(key) { return this.circuit.voltage(this.board, key); }

  /** Start from a clean board. Throws CompileError / Error for bad input. */
  start({ engine, code, hex }) {
    this.stop();
    this.board.reset();
    this.time = 0; this.error = null;
    const b = this.board;
    this.attachDevices();
    const volt = (p) => this.voltage('uno.' + (p < 14 ? 'D' + p : 'A' + (p - 14)));
    if (engine === 'avr') {
      this.avr = new AvrEngine(hex, b, this.circuit, { onSerial: (s) => this.onSerial(s), i2c: this.i2cBus() });
    } else {
      const io = {
        pinMode: (p, m) => b.setMode(p, m),
        digitalWrite: (p, v) => {
          if (b.mode[p] === OUTPUT) { b.setDuty(p, v); b.writeLevel(p, v); }
          else if (b.mode[p] === INPUT && v) b.setMode(p, INPUT_PULLUP);
          else if (b.mode[p] === INPUT_PULLUP && !v) b.setMode(p, INPUT);
        },
        digitalRead: (p) => volt(p) > 2.5,
        analogRead: (p) => Math.max(0, Math.min(1023, Math.round((volt(p) / 5) * 1023))),
        analogWrite: (p, v) => { b.setMode(p, OUTPUT); b.setDuty(p, Math.round((v / 255) * 1000) / 1000); },
        tone: (p, f) => { b.setMode(p, OUTPUT); b.freq[p] = f; b.setDuty(p, 0.5); },
        noTone: (p) => { b.freq[p] = 0; b.setDuty(p, 0); },
        neoShow: (p, px) => { for (const r of this.neos.values()) if (r.pins.includes(p)) r.pixels = px; },
        dhtRead: (p) => { const r = this.dhts.find((d) => d.data.includes(p)); if (!r || !this.powered(r.part, 3)) return null; const t = +r.part.props.temp, h = +r.part.props.hum; return r.kind === 11 ? { temp: Math.round(Math.min(50, Math.max(0, t))), hum: Math.round(Math.min(100, Math.max(0, h))) } : { temp: t, hum: h }; },
        oledInit: (d) => { const o = this.oleds.get(this.oledPartFor(d)); if (!o) return false; d.part = o.part; return this.oledWired(o.part); },
        oledShow: (d) => { const o = d.part && this.oleds.get(d.part.id); if (o && this.oledWired(o.part)) o.dev.loadLinear(d.buf); },
        oledInvert: (d, inv) => { const o = d.part && this.oleds.get(d.part.id); if (o) { o.dev.invert = inv; o.dev.version++; } },
        pulseIn: (p, lvl, timeout) => this.pulseIn(p, lvl, timeout),
        servoPulse: (p, us) => { b.setMode(p, OUTPUT); b.pulseUs[p] = us; b.setDuty(p, us ? 0.07 : 0); },
      };
      const js = compileSketch(code);
      this.rt = new Runtime(io, (s) => this.onSerial(s));
      this.rt.load(js);
      this.rt.start().then(() => { if (this.rt && this.rt.error) { this.error = this.rt.error; this.running = false; } });
    }
    this.engine = engine;
    this.running = true;
  }
  powered(part, v = 3) { return this.voltage(part.id + '.VCC') - this.voltage(part.id + '.GND') >= v; }
  nowUs() { return this.avr ? this.avr.cpu.cycles / 16 : this.rt ? this.rt.now * 1000 : 0; }
  /** Run fn after us microseconds of emulated time. */
  at(us, fn) {
    if (this.avr) this.avr.schedule(Math.round(us * 16), fn);
    else if (this.rt) this.rt.schedule(us / 1000, fn);
  }
  /** Create the models for LCD, NeoPixel, HC-SR04 and DHT22 parts and route pin edges to them. */
  attachDevices() {
    this.lcds = new Map(); this.neos = new Map(); this.sonars = []; this.dhts = []; this.oleds = new Map(); this.srs = []; this.steppers = new Map();
    this.relays = []; this.motors = []; this.encoders = [];
    const links = [];
    const dec = {};
    for (const part of this.parts) {
      if (part.state) { part.state.echo = 0; part.state.line = 0; }
      if (part.type === 'lcd1602') {
        const lcd = new HD44780(16, 2);
        this.lcds.set(part.id, lcd);
        const pins = {};
        for (const n of LCD_PINS) pins[n] = this.circuit.unoPinsOn(part.id + '.' + n);
        links.push({ lcd, pins });
      } else if (part.type === 'neo') {
        const rec = { part, pins: this.circuit.unoPinsOn(part.id + '.DIN'), pixels: [] };
        this.neos.set(part.id, rec);
        for (const p of rec.pins) dec[p] = (dec[p] || []).concat(new NeoDecoder((px) => { rec.pixels = px; }));
      } else if (part.type === 'hcsr04') {
        this.sonars.push({ part, trig: this.circuit.unoPinsOn(part.id + '.TRIG'), echo: this.circuit.unoPinsOn(part.id + '.ECHO'), rise: 0, busy: false, wave: null });
      } else if (part.type === 'dht22' || part.type === 'dht11') {
        this.dhts.push({ part, kind: part.type === 'dht11' ? 11 : 22, data: this.circuit.unoPinsOn(part.id + '.DATA'), fall: Infinity });
      } else if (part.type === 'oled') {
        this.oleds.set(part.id, { part, dev: new SSD1306(128, 64) });
      } else if (part.type === 'sr595') {
        part.state = part.state || {}; part.state.q = 0; part.state.q7s = 0;
        const pn = (n) => this.circuit.unoPinsOn(part.id + '.' + n);
        this.srs.push({ part, chip: new Shift595(), ds: pn('DS'), shcp: pn('SHCP'), stcp: pn('STCP'), mr: pn('MR'), dsNet: this.circuit.netOf(part.id + '.DS') });
      } else if (part.type === 'stepper') {
        this.steppers.set(part.id, { part, dec: new StepperDecoder(), pins: [1, 2, 3, 4].map((i) => this.circuit.unoPinsOn(part.id + '.IN' + i)) });
      } else if (part.type === 'relay') {
        part.state = part.state || {}; part.state.on = false;
        this.relays.push(part);
      } else if (part.type === 'dcmotor') {
        part.state = part.state || {}; part.state.speed = 0;
        this.motors.push(part);
      } else if (part.type === 'encoder') {
        part.state = part.state || {}; part.state.clkLow = false; part.state.dtLow = false;
        this.encoders.push(part);
      }
    }
    this.board.neoDec = Object.keys(dec).length ? dec : null;
    this.board.liveInputs = this.parts.some((p) => p.type === 'keypad');
    this.board.onRelease = this.dhts.length ? (pin, cyc) => { for (const d of this.dhts) if (d.data.includes(pin)) this.dhtEdge(d, 1, cyc / 16, true); } : null;
    const lvl = (list) => list.some((p) => this.board.level[p]) ? 1 : 0;
    const any = links.length || this.sonars.length || this.dhts.length || this.srs.length || this.steppers.size;
    this.board.onEdge = any ? (pin, v, cyc) => {
      const t = cyc !== undefined ? cyc / 16 : this.nowUs();
      for (const s of this.sonars) if (s.trig.includes(pin)) this.sonarEdge(s, v, t);
      for (const d of this.dhts) if (d.data.includes(pin)) this.dhtEdge(d, v, t);
      if (this.srs.length) this.srEdge(pin, v);
      for (const st of this.steppers.values()) {
        if (st.pend || !st.pins.some((ps) => ps.includes(pin))) continue;
        // the four coil pins are written one after another: look at the pattern once they have all settled
        st.pend = true;
        this.at(100, () => { st.pend = false; st.dec.update(st.pins.reduce((a, ps, i) => a | (lvl(ps) << i), 0)); });
      }
      if (v) return;
      for (const { lcd, pins } of links) {
        if (!pins.E.includes(pin)) continue;
        if (!pins.RS.length || pins.D4.length + pins.D5.length + pins.D6.length + pins.D7.length === 0) continue;
        lcd.nibble(lvl(pins.RS), lvl(pins.D4) | (lvl(pins.D5) << 1) | (lvl(pins.D6) << 2) | (lvl(pins.D7) << 3));
      }
    } : null;
  }
  /** True while the pin sits on a net that is tied to ground (MR held low). */
  isLow(pins, part, name) {
    if (this.circuit.netOf(part.id + '.' + name) === this.circuit.netOf('GND')) return true;
    return pins.some((p) => this.board.mode[p] === OUTPUT && !this.board.level[p]);
  }
  srEdge(pin, v) {
    if (!v) return;
    const lv = (pins) => (pins.some((p) => this.board.level[p]) ? 1 : 0);
    const clocked = this.srs.filter((r) => r.shcp.includes(pin));
    // sample every data input before any chip shifts, so chained chips pass the old bit on
    const ds = clocked.map((r) => {
      if (r.ds.length) return lv(r.ds);
      const up = this.srs.find((o) => o !== r && this.circuit.netOf(o.part.id + '.Q7S') === r.dsNet);
      return up ? up.chip.q7s : 0;
    });
    clocked.forEach((r, i) => { if (this.isLow(r.mr, r.part, 'MR')) r.chip.sr = 0; else r.chip.clock(ds[i]); r.part.state.q7s = r.chip.q7s; });
    for (const r of this.srs) if (r.stcp.includes(pin)) { r.chip.latch(); r.part.state.q = r.chip.q; }
    if (this.srs.some((r) => r.shcp.includes(pin) || r.stcp.includes(pin))) this.board.dirty = true;
  }
  i2cBus() {
    return {
      has: (addr) => [...this.oleds.values()].some((o) => +o.part.props.addr === addr && this.oledWired(o.part)),
      start: (addr) => { for (const o of this.oleds.values()) if (+o.part.props.addr === addr) o.dev.start(); },
      byte: (addr, v) => { for (const o of this.oleds.values()) if (+o.part.props.addr === addr && this.oledWired(o.part)) o.dev.i2cByte(v); },
    };
  }
  /** SDA on A4 and SCL on A5 (the hardware I2C pins), with power. */
  oledWired(part) {
    return this.circuit.unoPinsOn(part.id + '.SDA').includes(18) && this.circuit.unoPinsOn(part.id + '.SCL').includes(19) && this.powered(part, 2.7);
  }
  oledPartFor() { const first = [...this.oleds.keys()][0]; return first; }
  setLine(part, key, v, pins) {
    part.state[key] = v; this.board.dirty = true;
    if (this.avr) for (const p of pins) this.avr.forcePin(p, key === 'echo' ? !!v : !v);
  }
  sonarEdge(s, v, t) {
    if (v) { s.rise = t; return; }
    if (s.busy || t - s.rise < 5 || !this.powered(s.part, 4)) return;
    const us = echoUs(s.part.props.cm);
    if (us === null) return;
    s.busy = true;
    const start = t + 250;
    s.wave = { start, end: start + us };
    this.at(250, () => this.setLine(s.part, 'echo', 1, s.echo));
    this.at(250 + us, () => { this.setLine(s.part, 'echo', 0, s.echo); s.busy = false; });
  }
  /** The host starts a DHT read with a long low pulse. Libraries either release the line (reply 20 us later)
   *  or drive it high for 40 us first (reply 60 us after that rise). */
  dhtEdge(d, v, t, release = false) {
    if (!release && !v) { d.fall = t; return; }
    if (d.busy || t - d.fall < 700 || !this.powered(d.part, 3)) return;
    d.busy = true; d.fall = Infinity;
    const base = release ? 20 : 60;
    const ev = dhtWave(+d.part.props.temp, +d.part.props.hum, d.kind);
    for (const [off, low] of ev) this.at(base + off - 60, () => this.setLine(d.part, 'line', low, d.data));
    this.at(base + ev[ev.length - 1][0] + 60, () => { d.busy = false; });
  }
  /** pulseIn for the sketch engine: measures the echo of an HC-SR04 wired to the pin. */
  async pulseIn(p, lvl, timeout) {
    const rt = this.rt, t0 = rt.now * 1000;
    const s = this.sonars.find((r) => r.echo.includes(p) && r.wave);
    const give = async () => { await rt.delay(timeout / 1000); return 0; };
    if (!s || lvl !== 1) return give();
    const { start, end } = s.wave;
    if (end <= t0) return give();
    const wait = Math.max(0, start - t0), dur = end - Math.max(start, t0);
    if (wait + dur > timeout) return give();
    await rt.delay((wait + dur) / 1000);
    return Math.round(dur);
  }
  stop() {
    if (this.rt) this.rt.stop();
    this.rt = null; this.avr = null; this.running = false;
  }
  sendSerial(text) {
    if (this.rt) this.rt.pushSerialIn(text);
    if (this.avr) this.avr.sendSerial(text);
  }
  async tick(dtMs) {
    if (!this.running) return;
    dtMs *= this.speed;
    this.board.dirty = true;
    if (this.avr) this.avr.step(dtMs);
    else if (this.rt) { await this.rt.advance(dtMs); if (this.rt && !this.rt.running) this.running = false; }
    // Relay coils and DC motors read the circuit back and feed state into the next solve.
    for (const p of this.relays) {
      const v = this.voltage(p.id + '.IN') - this.voltage(p.id + '.GND');
      const on = v > 2.4;
      if (!!p.state.on !== on) { p.state.on = on; this.board.dirty = true; }
    }
    for (const p of this.motors) {
      const v = this.voltage(p.id + '.1') - this.voltage(p.id + '.2');
      p.state.speed = Math.max(-1, Math.min(1, v / 5));
    }
    for (const p of this.encoders) {
      const st = p.state;
      if (st.seq && st.seq.length) {
        st.stepT = (st.stepT || 0) - dtMs;
        while (st.stepT <= 0 && st.seq.length) {
          const [clk, dt] = st.seq.shift();
          st.clkLow = clk; st.dtLow = dt;
          st.stepT += 8; this.board.dirty = true;
        }
      }
    }
    this.time += dtMs;
  }

  /** Queue quadrature pulses for a rotary encoder: dir > 0 is a CW detent, dir < 0 CCW. */
  encSteps(part, dir) {
    const st = part.state;
    const cw = [[1, 0], [1, 1], [0, 1], [0, 0]];
    const ccw = [[0, 1], [1, 1], [1, 0], [0, 0]];
    st.seq = st.seq || [];
    for (let i = 0; i < Math.abs(dir); i++) st.seq.push(...(dir > 0 ? cw : ccw));
    st.stepT = 0;
    this.board.dirty = true;
  }

  // ---- derived readings for the UI
  ledLevel(partId, name = 'L') {
    if (!this.circuit.result || this.board.dirty) this.solve();
    const i = this.circuit.result.current[partId + ':' + name] || 0;
    return Math.min(1, Math.sqrt(i / 0.012));
  }
  /** frequency (Hz) driven on the net of a part pin, 0 if none */
  freqOn(key) { const ps = this.circuit.unoPinsOn(key); return Math.max(0, ...ps.map((p) => (this.board.mode[p] === OUTPUT ? this.board.freq[p] : 0))); }
  servoAngle(key) {
    const ps = this.circuit.unoPinsOn(key);
    for (const p of ps) {
      const us = this.board.pulseUs[p];
      if (us && this.board.mode[p] === OUTPUT) return Math.max(0, Math.min(180, ((us - 544) * 180) / (2400 - 544)));
    }
    return null;
  }
}
