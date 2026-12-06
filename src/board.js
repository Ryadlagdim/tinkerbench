// Shared pin state of the Arduino Uno. Both engines (interpreter, AVR) write here,
// the circuit solver reads it.
export const INPUT = 0, OUTPUT = 1, INPUT_PULLUP = 2;

export function pinNumber(name) {
  let m = /^D(\d+)$/.exec(name);
  if (m) return +m[1];
  m = /^A(\d)$/.exec(name);
  if (m) return 14 + +m[1];
  return -1;
}
export function pinName(n) { return n < 14 ? 'D' + n : 'A' + (n - 14); }

export class Board {
  constructor() { this.reset(); }
  reset() {
    this.mode = new Array(20).fill(INPUT);
    this.duty = new Array(20).fill(0);      // 0..1 average drive level when OUTPUT
    this.freq = new Array(20).fill(0);      // Hz, tone / fast toggling
    this.pulseUs = new Array(20).fill(0);   // last high pulse width, for servos
    this.level = new Array(20).fill(0);     // last digital level written, for edge listeners
    this.dirty = true;
  }
  writeLevel(p, v, cyc) {
    v = v ? 1 : 0;
    if (this.level[p] === v) return;
    this.level[p] = v;
    if (this.onEdge) this.onEdge(p, v, cyc);
  }
  setMode(p, m) { if (this.mode[p] !== m) { this.mode[p] = m; this.dirty = true; } }
  setDuty(p, d) { if (this.duty[p] !== d) { this.duty[p] = d; this.dirty = true; } }
}
