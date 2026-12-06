// Real ATmega328P emulation (avr8js) running a compiled .hex file.
import {
  CPU, avrInstruction, AVRTimer, timer0Config, timer1Config, timer2Config,
  AVRIOPort, portBConfig, portCConfig, portDConfig, AVRUSART, usart0Config, AVRADC, adcConfig, AVRTWI, twiConfig, PinState,
} from 'avr8js';
import { INPUT, OUTPUT, INPUT_PULLUP } from './board.js';

export const CPU_HZ = 16e6;

/** Parse Intel HEX text into 32 KB of flash. Throws on bad checksums or records. */
export function parseHex(text) {
  const mem = new Uint8Array(0x8000).fill(0xff);
  let upper = 0, max = 0, sawEof = false;
  const lines = text.split(/\r?\n/);
  for (let ln = 0; ln < lines.length; ln++) {
    const line = lines[ln].trim();
    if (!line) continue;
    if (line[0] !== ':') throw new Error(`HEX line ${ln + 1}: expected ':'`);
    const bytes = [];
    for (let i = 1; i + 1 < line.length; i += 2) bytes.push(parseInt(line.substr(i, 2), 16));
    if (bytes.some((b) => Number.isNaN(b))) throw new Error(`HEX line ${ln + 1}: invalid characters`);
    const len = bytes[0];
    if (bytes.length !== len + 5) throw new Error(`HEX line ${ln + 1}: wrong length`);
    if (bytes.reduce((a, b) => a + b, 0) & 0xff) throw new Error(`HEX line ${ln + 1}: checksum mismatch`);
    const addr = (bytes[1] << 8) | bytes[2], type = bytes[3];
    if (type === 0) {
      for (let i = 0; i < len; i++) {
        const a = upper + addr + i;
        if (a >= mem.length) throw new Error('HEX file is larger than the ATmega328P flash (32 KB)');
        mem[a] = bytes[4 + i]; max = Math.max(max, a + 1);
      }
    } else if (type === 1) { sawEof = true; break; }
    else if (type === 2) upper = ((bytes[4] << 8) | bytes[5]) << 4;
    else if (type === 4) upper = ((bytes[4] << 8) | bytes[5]) << 16;
  }
  if (!sawEof) throw new Error('HEX file has no end-of-file record');
  if (!max) throw new Error('HEX file is empty');
  return mem;
}

const PORTS = [
  { cfg: portDConfig, base: 0, n: 8 },   // D0..D7
  { cfg: portBConfig, base: 8, n: 6 },   // D8..D13
  { cfg: portCConfig, base: 14, n: 6 },  // A0..A5
];

export class AvrEngine {
  constructor(hexText, board, circuit, { onSerial, i2c } = {}) {
    this.board = board; this.circuit = circuit; this.onSerial = onSerial || (() => {});
    const mem = parseHex(hexText);
    const prog = new Uint16Array(mem.buffer.slice(0));
    const cpu = (this.cpu = new CPU(prog));
    this.timers = [new AVRTimer(cpu, timer0Config), new AVRTimer(cpu, timer1Config), new AVRTimer(cpu, timer2Config)];
    this.adc = new AVRADC(cpu, adcConfig);
    this.usart = new AVRUSART(cpu, usart0Config, CPU_HZ);
    this.usart.onByteTransmit = (b) => this.onSerial(String.fromCharCode(b));
    this.twi = new AVRTWI(cpu, twiConfig, CPU_HZ);
    const twi = this.twi;
    // I2C: the sim supplies has(addr), start(), byte(addr, value) and stop()
    this.twi.eventHandler = {
      addr: -1,
      start() { twi.completeStart(); },
      stop() { twi.completeStop(); },
      connectToSlave: (addr, write) => { const ok = !!(i2c && write && i2c.has(addr)); this.twi.eventHandler.addr = ok ? addr : -1; if (ok) i2c.start(addr); twi.completeConnect(ok); },
      writeByte: (v) => { const a = this.twi.eventHandler.addr; if (a >= 0) i2c.byte(a, v); twi.completeWrite(a >= 0); },
      readByte: () => { twi.completeRead(0xff); },
    };
    this.i2c = i2c;
    this.rx = [];
    this.stat = Array.from({ length: 22 }, () => ({ level: false, last: 0, high: 0, rise: 0, edges: 0, fwin: 0 }));
    this.ports = PORTS.map((p) => ({ ...p, port: new AVRIOPort(cpu, p.cfg) }));
    for (const p of this.ports) p.port.addListener(() => this.pinsChanged(p));
    this.winStart = 0;
    this.events = []; this.evMin = Infinity;
    board.reset();
  }
  /** Feed every input pin from the circuit (done at each step, and after each output change when the circuit has a matrix keypad). */
  refreshInputs() {
    const { board, circuit } = this;
    for (const p of this.ports) for (let i = 0; i < p.n; i++) {
      const pin = p.base + i;
      if (board.mode[pin] !== OUTPUT) {
        const key = 'uno.' + (pin < 14 ? 'D' + pin : 'A' + (pin - 14));
        p.port.setPin(i, circuit.voltage(board, key) > 2.5);
      }
    }
  }
  pinsChanged(p) {
    const c = this.cpu.cycles;
    let liveRefresh = false;
    for (let i = 0; i < p.n; i++) {
      const pin = p.base + i, st = p.port.pinState(i), s = this.stat[pin];
      const mode = st === PinState.Input ? INPUT : st === PinState.InputPullUp ? INPUT_PULLUP : OUTPUT;
      const prevMode = this.board.mode[pin], wasLow = prevMode === OUTPUT && !s.level;
      this.board.setMode(pin, mode);
      if (wasLow && mode !== OUTPUT && this.board.onRelease) this.board.onRelease(pin, c);
      const level = st === PinState.High;
      if (mode === OUTPUT && level !== s.level) {
        if (s.level) s.high += c - s.last;
        s.last = c;
        s.level = level;
        this.board.writeLevel(pin, level, c);
        liveRefresh = true;
        const nd = this.board.neoDec && this.board.neoDec[pin];
        if (nd) for (const d of nd) d.edge(level, c);
        if (level) { s.rise = c; s.edges++; }
        else if (s.rise) {
          const us = (c - s.rise) / (CPU_HZ / 1e6);
          if (us > 300 && us < 2800) this.board.pulseUs[pin] = us;
        }
      } else if (mode !== OUTPUT && s.level) {
        s.high += c - s.last; s.last = c; s.level = false;
      }
      if (prevMode !== mode) liveRefresh = true;
    }
    if (liveRefresh && this.board.liveInputs && !this._refreshing) { this._refreshing = true; try { this.refreshInputs(); } finally { this._refreshing = false; } }
  }
  /** Run fn after the given number of CPU cycles. */
  schedule(cycles, fn) { const at = this.cpu.cycles + cycles; this.events.push({ at, fn }); this.evMin = Math.min(this.evMin, at); }
  runEvents() {
    const c = this.cpu.cycles;
    const due = this.events.filter((e) => e.at <= c).sort((x, y) => x.at - y.at);
    this.events = this.events.filter((e) => e.at > c);
    this.evMin = this.events.reduce((m, e) => Math.min(m, e.at), Infinity);
    for (const e of due) e.fn();
  }
  /** Drive an input pin from a device (echo, data line). Ignored while the sketch drives the pin. */
  forcePin(pin, level) {
    if (this.board.mode[pin] === OUTPUT) return;
    for (const p of this.ports) if (pin >= p.base && pin < p.base + p.n) p.port.setPin(pin - p.base, !!level);
  }
  sendSerial(text) { for (const ch of text) this.rx.push(ch.charCodeAt(0)); }

  /** Run for dtMs of emulated time. */
  step(dtMs) {
    const { cpu, board, circuit } = this;
    this.refreshInputs();
    for (let ch = 0; ch < 8; ch++) this.adc.channelValues[ch] = circuit.voltage(board, 'uno.A' + ch);
    while (this.rx.length && !this.usart.rxBusy) { if (this.usart.writeByte(this.rx[0]) === false) break; this.rx.shift(); }
    const start = cpu.cycles;
    const end = start + Math.round(dtMs * (CPU_HZ / 1000));
    const startWin = this.winStart || start;
    for (let s of this.stat) { s.high = 0; s.last = start; }
    for (const p of this.ports) this.pinsChanged(p);
    for (let s of this.stat) { s.high = 0; s.last = start; }
    while (cpu.cycles < end) { avrInstruction(cpu); cpu.tick(); if (cpu.cycles >= this.evMin) this.runEvents(); }
    if (board.neoDec) for (const k in board.neoDec) for (const d of board.neoDec[k]) d.flush(cpu.cycles);
    const span = cpu.cycles - start || 1;
    for (let pin = 0; pin < 22; pin++) {
      const s = this.stat[pin];
      if (s.level) { s.high += cpu.cycles - s.last; s.last = cpu.cycles; }
      if (board.mode[pin] === OUTPUT) {
        const d = Math.round((s.high / span) * 100) / 100;
        board.setDuty(pin, d);
      }
      s.fwin += span;
      if (s.fwin > CPU_HZ * 0.08) {
        const hz = Math.round(s.edges / (s.fwin / CPU_HZ));
        board.freq[pin] = s.edges >= 3 ? hz : 0;
        s.edges = 0; s.fwin = 0;
      }
    }
    this.winStart = cpu.cycles;
    board.dirty = true;
  }
}
