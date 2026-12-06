// Glue: board + circuit + one of two engines (interpreted sketch, or real AVR from a hex).
import { Board, INPUT, OUTPUT, INPUT_PULLUP } from './board.js';
import { Circuit } from './circuit.js';
import { compileSketch, Runtime } from './interp.js';
import { AvrEngine } from './avr.js';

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
    const volt = (p) => this.voltage('uno.' + (p < 14 ? 'D' + p : 'A' + (p - 14)));
    if (engine === 'avr') {
      this.avr = new AvrEngine(hex, b, this.circuit, { onSerial: (s) => this.onSerial(s) });
    } else {
      const io = {
        pinMode: (p, m) => b.setMode(p, m),
        digitalWrite: (p, v) => {
          if (b.mode[p] === OUTPUT) b.setDuty(p, v);
          else if (b.mode[p] === INPUT && v) b.setMode(p, INPUT_PULLUP);
          else if (b.mode[p] === INPUT_PULLUP && !v) b.setMode(p, INPUT);
        },
        digitalRead: (p) => volt(p) > 2.5,
        analogRead: (p) => Math.max(0, Math.min(1023, Math.round((volt(p) / 5) * 1023))),
        analogWrite: (p, v) => { b.setMode(p, OUTPUT); b.setDuty(p, Math.round((v / 255) * 1000) / 1000); },
        tone: (p, f) => { b.setMode(p, OUTPUT); b.freq[p] = f; b.setDuty(p, 0.5); },
        noTone: (p) => { b.freq[p] = 0; b.setDuty(p, 0); },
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
