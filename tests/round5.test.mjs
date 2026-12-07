// Round 5: realistic icons, new parts (diode, NTC, TMP36, PIR, joystick, relay, LED bar, DC motor, 4-digit 7-seg).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Circuit } from '../src/circuit.js';
import { Board, OUTPUT, INPUT_PULLUP } from '../src/board.js';
import { Sim } from '../src/sim.js';
import { PART_TYPES, ntcOhms } from '../src/parts.js';
import { drawPart, SVG_DEFS } from '../src/draw.js';

const part = (id, type, props = {}) => ({ id, type, x: 0, y: 0, rot: 0, props, state: {} });
const uno = () => part('uno', 'uno');
async function run(sim, ms, step = 10) { for (let t = 0; t < ms; t += step) await sim.tick(step); }

test('every part type draws non-empty SVG with its name', () => {
  for (const t in PART_TYPES) {
    const s = drawPart(part('x1', t));
    assert.ok(s && s.length > 50, t + ' drew nothing');
    assert.ok(s.includes('partname') || t === 'gnd' || t === 'vcc' || t === 'uno' || t === 'nano', t + ' has no name');
  }
  assert.ok(SVG_DEFS.includes('gMetal') && SVG_DEFS.includes('<defs>'));
});

test('NTC: 10k at 25 C, falls when hot, rises when cold', () => {
  assert.ok(Math.abs(ntcOhms(25) - 10000) < 1);
  assert.ok(ntcOhms(85) < 1500, ntcOhms(85));
  assert.ok(ntcOhms(0) > 27000, ntcOhms(0));
});

test('NTC divider on A0 reads about half supply at 25 C', () => {
  const b = new Board();
  const c = new Circuit();
  c.load([uno(), part('n1', 'ntc', { temp: 25 }), part('r1', 'resistor', { ohms: 10000 })],
    [{ a: 'n1.1', b: 'uno.5V' }, { a: 'n1.2', b: 'uno.A0' }, { a: 'r1.1', b: 'uno.A0' }, { a: 'r1.2', b: 'uno.GND.1' }]);
  const v = c.voltage(b, 'uno.A0');
  assert.ok(Math.abs(v - 2.5) < 0.05, 'v=' + v);
});

test('diode conducts forward, blocks reverse', () => {
  const b = new Board(); b.setMode(8, OUTPUT); b.setDuty(8, 1);
  const c = new Circuit();
  c.load([uno(), part('d1', 'diode'), part('r1', 'resistor', { ohms: 220 })],
    [{ a: 'uno.D8', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'uno.GND.1' }]);
  assert.ok(c.solve(b).current['d1:'] > 0.01, 'forward');
  const c2 = new Circuit();
  c2.load([uno(), part('d1', 'diode'), part('r1', 'resistor', { ohms: 220 })],
    [{ a: 'uno.D8', b: 'r1.1' }, { a: 'r1.2', b: 'd1.C' }, { a: 'd1.A', b: 'uno.GND.1' }]);
  assert.equal(c2.solve(b).current['d1:'], 0);
});

test('TMP36 outputs (temp+50)*10mV when powered, nothing when not', () => {
  const b = new Board();
  const c = new Circuit();
  c.load([uno(), part('t1', 'tmp36', { temp: 25 })],
    [{ a: 't1.VCC', b: 'uno.5V' }, { a: 't1.GND', b: 'uno.GND.1' }, { a: 't1.OUT', b: 'uno.A0' }]);
  const v = c.voltage(b, 'uno.A0');
  assert.ok(Math.abs(v - 0.75) < 0.03, 'v=' + v);
  const c2 = new Circuit();
  c2.load([uno(), part('t1', 'tmp36', { temp: 25 })], [{ a: 't1.OUT', b: 'uno.A0' }]);
  assert.ok(c2.voltage(b, 'uno.A0') < 0.05, 'unpowered must not drive');
});

test('PIR drives OUT high only when motion is on and powered', () => {
  const b = new Board();
  const p = part('p1', 'pir', { motion: false });
  const wires = [{ a: 'p1.VCC', b: 'uno.5V' }, { a: 'p1.GND', b: 'uno.GND.1' }, { a: 'p1.OUT', b: 'uno.D2' }];
  const c = new Circuit();
  c.load([uno(), p], wires);
  assert.ok(c.voltage(b, 'uno.D2') < 0.5);
  p.props.motion = true; b.dirty = true;
  const v = c.voltage(b, 'uno.D2');
  assert.ok(v > 2.5, 'v=' + v);
  const c2 = new Circuit();
  c2.load([uno(), part('p1', 'pir', { motion: true })], [{ a: 'p1.OUT', b: 'uno.D2' }]);
  assert.ok(c2.voltage(b, 'uno.D2') < 0.5, 'unpowered must not drive');
});

test('joystick divides both axes and the button pulls SW low', () => {
  const b = new Board(); b.setMode(2, INPUT_PULLUP);
  const p = part('j1', 'joystick', { x: 0.5, y: 0.25 });
  const c = new Circuit();
  c.load([uno(), p], [
    { a: 'j1.VCC', b: 'uno.5V' }, { a: 'j1.GND', b: 'uno.GND.1' },
    { a: 'j1.VRX', b: 'uno.A0' }, { a: 'j1.VRY', b: 'uno.A1' }, { a: 'j1.SW', b: 'uno.D2' }]);
  assert.ok(Math.abs(c.voltage(b, 'uno.A0') - 2.5) < 0.05);
  assert.ok(Math.abs(c.voltage(b, 'uno.A1') - 1.25) < 0.05);
  assert.ok(c.voltage(b, 'uno.D2') > 4.9);
  p.state.pressed = true; b.dirty = true;
  assert.ok(c.voltage(b, 'uno.D2') < 0.1);
});

test('relay: COM connects to NC at rest and to NO when energized', () => {
  const b = new Board();
  const rl = part('rl1', 'relay');
  const wires = [
    { a: 'rl1.VCC', b: 'uno.5V' }, { a: 'rl1.GND', b: 'uno.GND.1' },
    { a: 'rl1.COM', b: 'uno.5V' },
    { a: 'rl1.NO', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'uno.GND.2' },
    { a: 'rl1.NC', b: 'r2.1' }, { a: 'r2.2', b: 'd2.A' }, { a: 'd2.C', b: 'uno.GND.3' }];
  const c = new Circuit();
  c.load([uno(), rl, part('r1', 'resistor', { ohms: 220 }), part('d1', 'led'), part('r2', 'resistor', { ohms: 220 }), part('d2', 'led', { color: 'green' })], wires);
  let r = c.solve(b);
  assert.equal(r.current['d1:L'] || 0, 0, 'NO open at rest');
  assert.ok(r.current['d2:L'] > 0.01, 'NC closed at rest');
  rl.state.on = true; b.dirty = true;
  r = c.solve(b);
  assert.ok(r.current['d1:L'] > 0.01, 'NO closed when on');
  assert.equal(r.current['d2:L'] || 0, 0, 'NC open when on');
});

test('relay: a HIGH pin on IN energizes the coil during simulation', async () => {
  const sim = new Sim();
  const rl = part('rl1', 'relay');
  const parts = [uno(), rl, part('r1', 'resistor', { ohms: 220 }), part('d1', 'led')];
  sim.setCircuit(parts, [
    { a: 'rl1.VCC', b: 'uno.5V' }, { a: 'rl1.GND', b: 'uno.GND.1' }, { a: 'rl1.IN', b: 'uno.D8' },
    { a: 'rl1.COM', b: 'uno.5V' }, { a: 'rl1.NO', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'uno.GND.2' }]);
  sim.start({ engine: 'sketch', code: 'void setup(){ pinMode(8, OUTPUT); } void loop(){ digitalWrite(8, HIGH); delay(20); }' });
  await run(sim, 200);
  assert.equal(sim.error, null);
  assert.ok(rl.state.on, 'coil energized');
  assert.ok(sim.ledLevel('d1') > 0.8, 'LED on through NO');
  sim.stop();
});

test('DC motor spins with PWM and stops at 0', async () => {
  const sim = new Sim();
  const m = part('m1', 'dcmotor');
  sim.setCircuit([uno(), m], [{ a: 'uno.D9', b: 'm1.1' }, { a: 'm1.2', b: 'uno.GND.1' }]);
  sim.start({ engine: 'sketch', code: 'void setup(){ pinMode(9, OUTPUT); analogWrite(9, 255); } void loop(){ delay(20); }' });
  await run(sim, 200);
  assert.equal(sim.error, null);
  assert.ok(m.state.speed > 0.2, 'speed=' + m.state.speed);
  sim.stop();
});

test('LED bar: each anode lights its own segment', () => {
  const b = new Board(); b.setMode(2, OUTPUT); b.setDuty(2, 1);
  const c = new Circuit();
  c.load([uno(), part('lb1', 'ledbar')], [{ a: 'uno.D2', b: 'lb1.L3' }, { a: 'lb1.COM', b: 'uno.GND.1' }]);
  const r = c.solve(b);
  assert.ok(r.current['lb1:L3'] > 0.01);
  assert.equal(r.current['lb1:L1'] || 0, 0);
});

test('4-digit 7-seg: segments light only on the selected digit', () => {
  const b = new Board(); b.setMode(2, OUTPUT); b.setDuty(2, 1); b.setMode(8, OUTPUT); b.setDuty(8, 0); b.setMode(9, OUTPUT); b.setDuty(9, 1);
  const c = new Circuit();
  c.load([uno(), part('s4', 'seg4')], [{ a: 'uno.D2', b: 's4.a' }, { a: 's4.D1', b: 'uno.D8' }, { a: 's4.D2', b: 'uno.D9' }]);
  const r = c.solve(b);
  assert.ok(r.current['s4:a1'] > 0.01, 'digit 1 lit');
  assert.equal(r.current['s4:a2'] || 0, 0, 'digit 2 cathode high: dark');
  assert.equal(r.current['s4:b1'] || 0, 0);
});

test('palette data: every PAL entry type exists (via app source)', async () => {
  const fs = await import('node:fs');
  const src = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  const m = src.match(/const PAL = \[([\s\S]*?)\];/);
  assert.ok(m, 'PAL not found');
  const types = [...m[1].matchAll(/\['([a-z0-9]+)'/g)].map((x) => x[1]);
  assert.ok(types.length >= 25, 'expected a bunch of parts, got ' + types.length);
  for (const t of types) assert.ok(PART_TYPES[t], 'unknown palette type ' + t);
  const cats = [...m[1].matchAll(/'([A-Z][a-z]+)'],\n?/g)];
  assert.ok(cats.length >= 5, 'categories present');
});
