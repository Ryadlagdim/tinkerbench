// Glue: board + circuit + one of two engines (interpreted sketch, or real AVR from a hex).
import { Board, INPUT, OUTPUT, INPUT_PULLUP } from './board.js';
import { Circuit } from './circuit.js';
import { compileSketch, Runtime } from './interp.js';
import { AvrEngine } from './avr.js';
import { HD44780, LCD_PINS } from './lcd.js';
import { NeoDecoder, echoUs, dhtWave } from './sensors.js';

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
      this.avr = new AvrEngine(hex, b, this.circuit, { onSerial: (s) => this.onSerial(s) });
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
        dhtRead: (p) => { const r = this.dhts.find((d) => d.data.includes(p)); return r && this.powered(r.part, 3) ? { temp: +r.part.props.temp, hum: +r.part.props.hum } : null; },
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
    this.lcds = new Map(); this.neos = new Map(); this.sonars = []; this.dhts = [];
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
      } else if (part.type === 'dht22') {
        this.dhts.push({ part, data: this.circuit.unoPinsOn(part.id + '.DATA'), fall: Infinity });
      }
    }
    this.board.neoDec = Object.keys(dec).length ? dec : null;
    this.board.onRelease = this.dhts.length ? (pin, cyc) => { for (const d of this.dhts) if (d.data.includes(pin)) this.dhtEdge(d, 1, cyc / 16, true); } : null;
    const lvl = (list) => list.some((p) => this.board.level[p]) ? 1 : 0;
    const any = links.length || this.sonars.length || this.dhts.length;
    this.board.onEdge = any ? (pin, v, cyc) => {
      const t = cyc !== undefined ? cyc / 16 : this.nowUs();
      for (const s of this.sonars) if (s.trig.includes(pin)) this.sonarEdge(s, v, t);
      for (const d of this.dhts) if (d.data.includes(pin)) this.dhtEdge(d, v, t);
      if (v) return;
      for (const { lcd, pins } of links) {
        if (!pins.E.includes(pin)) continue;
        if (!pins.RS.length || pins.D4.length + pins.D5.length + pins.D6.length + pins.D7.length === 0) continue;
        lcd.nibble(lvl(pins.RS), lvl(pins.D4) | (lvl(pins.D5) << 1) | (lvl(pins.D6) << 2) | (lvl(pins.D7) << 3));
      }
    } : null;
  }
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
    const ev = dhtWave(+d.part.props.temp, +d.part.props.hum);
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
    this.time += dtMs;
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
