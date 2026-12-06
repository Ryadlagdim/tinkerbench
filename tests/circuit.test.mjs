import test from 'node:test';
import assert from 'node:assert/strict';
import { Circuit } from '../src/circuit.js';
import { Board, OUTPUT, INPUT_PULLUP } from '../src/board.js';

const part = (id, type, props = {}, x = 0, y = 0) => ({ id, type, x, y, rot: 0, props, state: {} });
const uno = part('uno', 'uno');

test('LED with 220 ohm resistor lights up on a HIGH pin', () => {
  const b = new Board(); b.setMode(8, OUTPUT); b.setDuty(8, 1);
  const c = new Circuit();
  c.load([uno, part('r1', 'resistor', { ohms: 220 }), part('d1', 'led', { color: 'red' })],
    [{ a: 'uno.D8', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'uno.GND.1' }]);
  const r = c.solve(b);
  const i = r.current['d1:L'];
  assert.ok(i > 0.010 && i < 0.016, 'current ' + i);
});

test('LED stays dark when the pin is LOW', () => {
  const b = new Board(); b.setMode(8, OUTPUT); b.setDuty(8, 0);
  const c = new Circuit();
  c.load([uno, part('r1', 'resistor', { ohms: 220 }), part('d1', 'led')],
    [{ a: 'uno.D8', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'uno.GND.2' }]);
  assert.equal(c.solve(b).current['d1:L'], 0);
});

test('LED connected backwards does not light', () => {
  const b = new Board(); b.setMode(8, OUTPUT); b.setDuty(8, 1);
  const c = new Circuit();
  c.load([uno, part('r1', 'resistor', { ohms: 220 }), part('d1', 'led')],
    [{ a: 'uno.D8', b: 'r1.1' }, { a: 'r1.2', b: 'd1.C' }, { a: 'd1.A', b: 'uno.GND.1' }]);
  assert.equal(c.solve(b).current['d1:L'], 0);
});

test('button to GND on INPUT_PULLUP reads HIGH, then LOW when pressed', () => {
  const b = new Board(); b.setMode(2, INPUT_PULLUP);
  const btn = part('b1', 'button');
  const c = new Circuit();
  c.load([uno, btn], [{ a: 'uno.D2', b: 'b1.1' }, { a: 'b1.2', b: 'uno.GND.1' }]);
  assert.ok(c.voltage(b, 'uno.D2') > 4.9);
  btn.state.pressed = true; b.dirty = true;
  assert.ok(c.voltage(b, 'uno.D2') < 0.1);
});

test('potentiometer divides 5V', () => {
  const b = new Board();
  const pot = part('p1', 'pot', { ohms: 10000, pos: 0.25 });
  const c = new Circuit();
  c.load([uno, pot], [{ a: 'p1.GND', b: 'uno.GND.1' }, { a: 'p1.VCC', b: 'uno.5V' }, { a: 'p1.SIG', b: 'uno.A0' }]);
  const v = c.voltage(b, 'uno.A0');
  assert.ok(Math.abs(v - 1.25) < 0.02, 'v=' + v);
});

test('unoPinsOn finds the driving pins of a net', () => {
  const b = new Board();
  const c = new Circuit();
  c.load([uno, part('s1', 'servo')], [{ a: 's1.PWM', b: 'uno.D9' }]);
  c.solve(b);
  assert.deepEqual(c.unoPinsOn('s1.PWM'), [9]);
});

test('gnd and vcc symbols tie to the rails', () => {
  const b = new Board(); b.setMode(8, OUTPUT); b.setDuty(8, 1);
  const c = new Circuit();
  c.load([uno, part('g1', 'gnd'), part('d1', 'led'), part('r1', 'resistor')],
    [{ a: 'uno.D8', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'g1.P' }]);
  assert.ok(c.solve(b).current['d1:L'] > 0.01);
});

test('PWM duty averages LED current by duty', () => {
  const b = new Board(); b.setMode(9, OUTPUT); b.setDuty(9, 0.25);
  const c = new Circuit();
  c.load([uno, part('r1', 'resistor', { ohms: 220 }), part('d1', 'led')],
    [{ a: 'uno.D9', b: 'r1.1' }, { a: 'r1.2', b: 'd1.A' }, { a: 'd1.C', b: 'uno.GND.1' }]);
  const full = (b.setDuty(9, 1), c.solve(b).current['d1:L']);
  b.setDuty(9, 0.25);
  const quarter = c.solve(b).current['d1:L'];
  assert.ok(Math.abs(quarter - full * 0.25) < 1e-6);
});
