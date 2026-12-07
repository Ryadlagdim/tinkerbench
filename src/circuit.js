// Netlist building and a small DC solver (modified nodal analysis).
// Parts are described by their electrical model in parts.js.
import { MODELS, autoLinks } from './parts.js';
import { INPUT_PULLUP, OUTPUT, pinNumber } from './board.js';

class UF {
  constructor() { this.p = new Map(); }
  find(a) {
    if (!this.p.has(a)) this.p.set(a, a);
    let r = a;
    while (this.p.get(r) !== r) r = this.p.get(r);
    while (this.p.get(a) !== r) { const n = this.p.get(a); this.p.set(a, r); a = n; }
    return r;
  }
  union(a, b) { const ra = this.find(a), rb = this.find(b); if (ra !== rb) this.p.set(ra, rb); }
}

export const VF = { red: 1.8, yellow: 2.0, green: 2.1, blue: 3.0, white: 3.0, orange: 1.9 };
const R_PIN = 25;        // output resistance of an Uno pin, ohms
const R_PULLUP = 35000;  // internal pull-up
const GMIN = 1e-9;

export function solveLinear(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let piv = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
    if (Math.abs(A[piv][i]) < 1e-30) continue;
    [A[i], A[piv]] = [A[piv], A[i]]; [b[i], b[piv]] = [b[piv], b[i]];
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / A[i][i];
      if (f === 0) continue;
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      b[r] -= f * b[i];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c];
    x[i] = Math.abs(A[i][i]) < 1e-30 ? 0 : s / A[i][i];
  }
  return x;
}

export class Circuit {
  constructor() { this.parts = []; this.wires = []; this.result = null; }
  load(parts, wires) { this.parts = parts; this.wires = wires; this.result = null; this.uf = null; }

  buildNets() {
    const uf = new UF();
    for (const g of ['uno.GND.1', 'uno.GND.2', 'uno.GND.3']) uf.union(g, 'GND');
    uf.union('uno.5V', 'VCC5');
    for (const w of this.wires) uf.union(w.a, w.b);
    for (const [a, b] of autoLinks(this.parts)) uf.union(a, b);
    for (const p of this.parts) {
      const m = MODELS[p.type];
      if (m && m.ties) for (const [pin, net] of m.ties(p)) uf.union(p.id + '.' + pin, net);
    }
    this.uf = uf;
    return uf;
  }

  /** Name of the net a pin key belongs to (stable within one solve). */
  netOf(key) { return this.uf ? this.uf.find(key) : key; }

  /** Uno pin numbers electrically on the same net as key. */
  unoPinsOn(key) {
    if (!this.uf) this.buildNets();
    const net = this.uf.find(key), out = [];
    for (let i = 0; i < 22; i++) {
      const k = 'uno.' + (i < 14 ? 'D' + i : 'A' + (i - 14));
      if (this.uf.find(k) === net) out.push(i);
    }
    return out;
  }

  /** True when a part's VCC sits on a supply net and its GND on ground (pre-solve net check). */
  poweredNets(p) {
    const uf = this.uf, f = (n) => uf.find(p.id + '.' + n);
    if (f('GND') !== uf.find('GND')) return false;
    return f('VCC') === uf.find('VCC5') || f('VCC') === uf.find('uno.3V3');
  }

  /** A 74HC595 drives its outputs when VCC is on a supply net, GND on ground and OE is not held high. */
  srDriven(p, board, duty) {
    const uf = this.uf, f = (n) => uf.find(p.id + '.' + n);
    if (f('GND') !== uf.find('GND')) return false;
    if (f('VCC') !== uf.find('VCC5') && f('VCC') !== uf.find('uno.3V3')) return false;
    if (f('OE') === uf.find('VCC5')) return false;
    for (const pin of this.unoPinsOn(p.id + '.OE')) if (board.mode[pin] === OUTPUT && duty[pin] > 0.5) return false;
    return true;
  }

  /** Solve the circuit. Pins with PWM duty between 0 and 1 are solved as on/off states and the
   *  results averaged by duty, so LEDs on analogWrite pins show the right average brightness. */
  solve(board) {
    this.buildNets();
    const frac = [];
    for (let p = 0; p < 22; p++) if (board.mode[p] === OUTPUT && board.duty[p] > 0 && board.duty[p] < 1) frac.push(p);
    if (frac.length === 0 || frac.length > 4) {
      this.result = this.solveState(board, board.duty);
    } else {
      const outs = [];
      for (let m = 0; m < 1 << frac.length; m++) {
        const d = board.duty.slice();
        let w = 1;
        frac.forEach((p, i) => { const on = (m >> i) & 1; d[p] = on; w *= on ? board.duty[p] : 1 - board.duty[p]; });
        if (w > 0) outs.push([w, this.solveState(board, d)]);
      }
      const current = {};
      for (const [w, r] of outs) for (const k in r.current) current[k] = (current[k] || 0) + w * r.current[k];
      this.result = { current, volt: (key) => outs.reduce((a, [w, r]) => a + w * r.volt(key), 0) };
    }
    board.dirty = false;
    return this.result;
  }

  solveState(board, duty) {
    const uf = this.uf;
    const gnd = uf.find('GND');
    const idx = new Map();
    const node = (key) => {
      const r = uf.find(key);
      if (r === gnd) return -1;
      if (!idx.has(r)) idx.set(r, idx.size);
      return idx.get(r);
    };
    const res = [], diodes = [], srcs = [];
    const addR = (a, b, ohms) => res.push([node(a), node(b), 1 / Math.max(ohms, 1e-3)]);
    // fixed supplies
    srcs.push([node('uno.5V'), 5, 100]);
    srcs.push([node('uno.3V3'), 3.3, 100]);
    // Uno pins
    for (let p = 0; p < 22; p++) {
      const key = 'uno.' + (p < 14 ? 'D' + p : 'A' + (p - 14));
      const m = board.mode[p];
      if (m === OUTPUT) srcs.push([node(key), 5 * duty[p], 1 / R_PIN]);
      else if (m === INPUT_PULLUP) srcs.push([node(key), 5, 1 / R_PULLUP]);
      else node(key);
    }
    for (const p of this.parts) {
      if (p.type === 'hcsr04' && p.state && p.state.echo) srcs.push([node(p.id + '.ECHO'), 5, 100]);
      if ((p.type === 'dht22' || p.type === 'dht11') && p.state && p.state.line) srcs.push([node(p.id + '.DATA'), 0, 100]);
      if (p.type === 'tmp36' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), Math.min(3, Math.max(0, ((+p.props.temp || 0) + 50) * 0.01)), 0.01]);
      if (p.type === 'pir' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), p.props.motion ? 3.3 : 0, 0.01]);
      if (p.type === 'mq2' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), 0.5 + (Math.min(100, Math.max(0, +p.props.gas || 0)) / 100) * 3.5, 0.01]);
      if (p.type === 'sound' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), (Math.min(100, Math.max(0, +p.props.level || 0)) / 100) * 5, 0.01]);
      if (p.type === 'soil' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), 4.5 - (Math.min(100, Math.max(0, +p.props.wet || 0)) / 100) * 3.5, 0.01]);
      if (p.type === 'rain' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), 4.5 - (Math.min(100, Math.max(0, +p.props.rain || 0)) / 100) * 3.5, 0.01]);
      if (p.type === 'water' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), (Math.min(100, Math.max(0, +p.props.level || 0)) / 100) * 4, 0.01]);
      if (p.type === 'hall' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), 2.5 + (Math.min(100, Math.max(-100, +p.props.field || 0)) / 100) * 2, 0.01]);
      if (p.type === 'flame' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), p.props.flame ? 0 : 5, 0.01]);
      if (p.type === 'irtrack' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), p.props.object ? 0 : 5, 0.01]);
      if (p.type === 'touch' && this.poweredNets(p)) srcs.push([node(p.id + '.OUT'), p.state && p.state.pressed ? 3.3 : 0, 0.01]);
      if (p.type === 'encoder' && this.poweredNets(p)) {
        const es = p.state || {};
        srcs.push([node(p.id + '.CLK'), es.clkLow ? 0 : 5, es.clkLow ? 0.01 : 1e-4]);
        srcs.push([node(p.id + '.DT'), es.dtLow ? 0 : 5, es.dtLow ? 0.01 : 1e-4]);
        srcs.push([node(p.id + '.SW'), 5, 1e-4]);
      }
      if (p.type === 'sr595' && this.srDriven(p, board, duty)) {
        const st = p.state || {}, q = st.q || 0;
        for (let i = 0; i < 8; i++) srcs.push([node(p.id + '.Q' + i), (q >> i) & 1 ? 5 : 0, 1 / 60]);
        srcs.push([node(p.id + '.Q7S'), (st.q7s | 0) ? 5 : 0, 1 / 60]);
      }
    }
    // onboard LED (D13 through 1k)
    addR('uno.D13', 'uno.L', 1000);
    diodes.push({ a: node('uno.L'), c: -1, vf: VF.orange, id: 'uno:L' });
    for (const p of this.parts) {
      const m = MODELS[p.type];
      if (!m || !m.elements) continue;
      for (const e of m.elements(p)) {
        const k = (n) => p.id + '.' + n;
        if (e.k === 'r') addR(k(e.a), k(e.b), e.ohms);
        else if (e.k === 'd') diodes.push({ a: node(k(e.a)), c: node(k(e.c)), vf: e.vf, id: p.id + ':' + (e.name || '') });
      }
    }
    const n = idx.size;
    const on = new Array(diodes.length).fill(false);
    const RS = 2;
    let v = new Array(n).fill(0), cur = {};
    for (let iter = 0; iter < 40; iter++) {
      const A = Array.from({ length: n }, () => new Array(n).fill(0));
      const b = new Array(n).fill(0);
      for (let i = 0; i < n; i++) A[i][i] += GMIN;
      const stamp = (a, c, g) => {
        if (a >= 0) A[a][a] += g;
        if (c >= 0) A[c][c] += g;
        if (a >= 0 && c >= 0) { A[a][c] -= g; A[c][a] -= g; }
      };
      for (const [a, c, g] of res) stamp(a, c, g);
      for (const [a, volts, g] of srcs) if (a >= 0) { A[a][a] += g; b[a] += g * volts; }
      diodes.forEach((d, i) => {
        if (!on[i]) return;
        const g = 1 / RS;
        stamp(d.a, d.c, g);
        if (d.a >= 0) b[d.a] += g * d.vf;
        if (d.c >= 0) b[d.c] -= g * d.vf;
      });
      v = n ? solveLinear(A, b) : [];
      let changed = false;
      diodes.forEach((d, i) => {
        const va = d.a >= 0 ? v[d.a] : 0, vc = d.c >= 0 ? v[d.c] : 0;
        const want = on[i] ? (va - vc) > d.vf - 1e-6 : (va - vc) > d.vf + 1e-6;
        if (want !== on[i]) { on[i] = want; changed = true; }
      });
      if (!changed) break;
    }
    diodes.forEach((d, i) => {
      const va = d.a >= 0 ? v[d.a] : 0, vc = d.c >= 0 ? v[d.c] : 0;
      cur[d.id] = on[i] ? Math.max(0, (va - vc - d.vf) / RS) : 0;
    });
    const volt = (key) => { const nd = node(key); return nd < 0 ? 0 : (v[nd] || 0); };
    return { volt, current: cur };
  }

  voltage(board, key) {
    if (!this.result || board.dirty) this.solve(board);
    return this.result.volt(key);
  }
}
