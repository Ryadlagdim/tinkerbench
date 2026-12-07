// Round 6: more kit sensors (MQ-2, flame, sound, soil, rain, water, hall, IR line, touch, reed, tilt, rotary encoder).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Circuit } from '../src/circuit.js';
import { Board, OUTPUT, INPUT_PULLUP } from '../src/board.js';
import { Sim } from '../src/sim.js';
import { PART_TYPES } from '../src/parts.js';
import { drawPart } from '../src/draw.js';

const part = (id, type, props = {}) => ({ id, type, x: 0, y: 0, rot: 0, props, state: {} });
const uno = () => part('uno', 'uno');
async function run(sim, ms, step = 10) { for (let t = 0; t < ms; t += step) await sim.tick(step); }

test('round 6 parts all draw non-empty SVG', () => {
  for (const t of ['mq2', 'flame', 'sound', 'soil', 'rain', 'water', 'hall', 'irtrack', 'touch', 'reed', 'tilt', 'encoder']) {
    const s = drawPart(part('x1', t));
    assert.ok(s && s.length > 50, t + ' drew nothing');
    assert.ok(PART_TYPES[t], t + ' registered');
  }
});

test('MQ-2 analog out tracks the gas slider when powered', () => {
  const b = new Board();
  const c = new Circuit();
  const wires = [{ a: 'g1.VCC', b: 'uno.5V' }, { a: 'g1.GND', b: 'uno.GND.1' }, { a: 'g1.OUT', b: 'uno.A0' }];
  c.load([uno(), part('g1', 'mq2', { gas: 0 })], wires);
  assert.ok(Math.abs(c.voltage(b, 'uno.A0') - 0.5) < 0.05, 'clean air v=' + c.voltage(b, 'uno.A0'));
  c.load([uno(), part('g1', 'mq2', { gas: 100 })], wires);
  assert.ok(Math.abs(c.voltage(b, 'uno.A0') - 4) < 0.05, 'full v=' + c.voltage(b, 'uno.A0'));
});

test('soil and rain read high when dry, low when wet', () => {
  const b = new Board();
  const c = new Circuit();
  const w = (id, t) => [{ a: id + '.VCC', b: 'uno.5V' }, { a: id + '.GND', b: 'uno.GND.1' }, { a: id + '.OUT', b: 'uno.A0' }];
  c.load([uno(), part('s1', 'soil', { wet: 0 })], w('s1'));
  assert.ok(c.voltage(b, 'uno.A0') > 4, 'dry soil v=' + c.voltage(b, 'uno.A0'));
  c.load([uno(), part('s1', 'soil', { wet: 100 })], w('s1'));
  assert.ok(c.voltage(b, 'uno.A0') < 1.2, 'wet soil v=' + c.voltage(b, 'uno.A0'));
  c.load([uno(), part('r1', 'rain', { rain: 100 })], w('r1'));
  assert.ok(c.voltage(b, 'uno.A0') < 1.2, 'rain v=' + c.voltage(b, 'uno.A0'));
});

test('hall sensor idles at half supply and swings both ways', () => {
  const b = new Board();
  const c = new Circuit();
  const wires = [{ a: 'h1.VCC', b: 'uno.5V' }, { a: 'h1.GND', b: 'uno.GND.1' }, { a: 'h1.OUT', b: 'uno.A0' }];
  c.load([uno(), part('h1', 'hall', { field: 0 })], wires);
  assert.ok(Math.abs(c.voltage(b, 'uno.A0') - 2.5) < 0.05);
  c.load([uno(), part('h1', 'hall', { field: 100 })], wires);
  assert.ok(c.voltage(b, 'uno.A0') > 4.3);
  c.load([uno(), part('h1', 'hall', { field: -100 })], wires);
  assert.ok(c.voltage(b, 'uno.A0') < 0.7);
});

test('flame and IR line outputs are LOW on detection (like the real modules)', () => {
  const b = new Board(); b.setMode(8, INPUT_PULLUP);
  const c = new Circuit();
  const wires = (id) => [{ a: id + '.VCC', b: 'uno.5V' }, { a: id + '.GND', b: 'uno.GND.1' }, { a: id + '.OUT', b: 'uno.D8' }];
  c.load([uno(), part('f1', 'flame', { flame: false })], wires('f1'));
  assert.ok(c.voltage(b, 'uno.D8') > 4, 'idle HIGH');
  c.load([uno(), part('f1', 'flame', { flame: true })], wires('f1'));
  assert.ok(c.voltage(b, 'uno.D8') < 0.5, 'flame LOW');
  c.load([uno(), part('i1', 'irtrack', { object: true })], wires('i1'));
  assert.ok(c.voltage(b, 'uno.D8') < 0.5, 'object LOW');
});

test('an unpowered sensor does not drive its output', () => {
  const b = new Board(); b.setMode(8, INPUT_PULLUP);
  const c = new Circuit();
  c.load([uno(), part('f1', 'flame', { flame: true })], [{ a: 'f1.OUT', b: 'uno.D8' }]);
  assert.ok(c.voltage(b, 'uno.D8') > 4, 'pulled up, sensor silent');
});

test('reed and tilt switches open and close with their props', () => {
  const b = new Board(); b.setMode(8, INPUT_PULLUP);
  const c = new Circuit();
  const wires = (id) => [{ a: id + '.1', b: 'uno.D8' }, { a: id + '.2', b: 'uno.GND.1' }];
  c.load([uno(), part('s1', 'reed', { magnet: true })], wires('s1'));
  assert.ok(c.voltage(b, 'uno.D8') < 0.5, 'reed closed by magnet');
  c.load([uno(), part('s1', 'reed', { magnet: false })], wires('s1'));
  assert.ok(c.voltage(b, 'uno.D8') > 4, 'reed open');
  c.load([uno(), part('t1', 'tilt', { tilted: true })], wires('t1'));
  assert.ok(c.voltage(b, 'uno.D8') < 0.5, 'tilt closed');
  c.load([uno(), part('t1', 'tilt', { tilted: false })], wires('t1'));
  assert.ok(c.voltage(b, 'uno.D8') > 4, 'tilt open');
});

test('touch pad drives SIG HIGH while pressed', () => {
  const b = new Board();
  const c = new Circuit();
  const tp = part('tp1', 'touch');
  const wires = [{ a: 'tp1.VCC', b: 'uno.5V' }, { a: 'tp1.GND', b: 'uno.GND.1' }, { a: 'tp1.OUT', b: 'uno.A0' }];
  c.load([uno(), tp], wires);
  assert.ok(c.voltage(b, 'uno.A0') < 0.5, 'untouched LOW');
  tp.state.pressed = true;
  c.load([uno(), tp], wires);
  assert.ok(c.voltage(b, 'uno.A0') > 3, 'touched HIGH');
});

test('rotary encoder idles both lines HIGH and emits a CW quadrature cycle', async () => {
  const sim = new Sim();
  const enc = part('e1', 'encoder');
  sim.setCircuit([uno(), enc], [
    { a: 'e1.VCC', b: 'uno.5V' }, { a: 'e1.GND', b: 'uno.GND.1' },
    { a: 'e1.CLK', b: 'uno.D2' }, { a: 'e1.DT', b: 'uno.D3' }]);
  sim.start({ engine: 'sketch', code: 'void setup(){ pinMode(2, INPUT); pinMode(3, INPUT); } void loop(){ delay(5); }' });
  await run(sim, 60);
  assert.equal(sim.error, null);
  assert.ok(sim.voltage('e1.CLK') > 4 && sim.voltage('e1.DT') > 4, 'idle high');
  sim.encSteps(enc, 1);
  const seen = [];
  for (let t = 0; t < 60; t += 5) {
    await sim.tick(5);
    seen.push([sim.voltage('e1.CLK') < 2.5, sim.voltage('e1.DT') < 2.5].map((v) => (v ? 1 : 0)).join(''));
  }
  const seq = seen.filter((v, i) => i === 0 || v !== seen[i - 1]);
  assert.deepEqual(seq, ['10', '11', '01', '00'], 'CW quadrature, got ' + seq.join(','));
  sim.stop();
});

test('rotary encoder push button shorts SW to GND while pressed', () => {
  const b = new Board(); b.setMode(4, INPUT_PULLUP);
  const c = new Circuit();
  const enc = part('e1', 'encoder');
  const wires = [{ a: 'e1.VCC', b: 'uno.5V' }, { a: 'e1.GND', b: 'uno.GND.1' }, { a: 'e1.SW', b: 'uno.D4' }];
  c.load([uno(), enc], wires);
  assert.ok(c.voltage(b, 'uno.D4') > 4, 'idle HIGH via module pullup');
  enc.state.pressed = true;
  c.load([uno(), enc], wires);
  assert.ok(c.voltage(b, 'uno.D4') < 0.5, 'pressed LOW');
});

test('sketch engine reads the MQ-2 through analogRead', async () => {
  const sim = new Sim();
  const out = [];
  sim.onSerial = (s) => out.push(s);
  sim.setCircuit([uno(), part('g1', 'mq2', { gas: 100 })], [
    { a: 'g1.VCC', b: 'uno.5V' }, { a: 'g1.GND', b: 'uno.GND.1' }, { a: 'g1.OUT', b: 'uno.A0' }]);
  sim.start({ engine: 'sketch', code: 'void setup(){ Serial.begin(9600); Serial.println(analogRead(A0)); } void loop(){ delay(50); }' });
  await run(sim, 120);
  assert.equal(sim.error, null);
  assert.ok(out.join('').match(/8\d\d|7\d\d/), 'analogRead near 820, got: ' + out.join(''));
  sim.stop();
});
