import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim } from '../src/sim.js';
import { EXAMPLES } from '../src/examples.js';

function load(id) {
  const e = EXAMPLES.find((x) => x.id === id);
  const sim = new Sim();
  const parts = e.circuit.parts.map((p) => ({ ...p, props: { ...p.props }, state: {} }));
  sim.setCircuit(parts, e.circuit.wires);
  let out = '';
  sim.onSerial = (s) => { out += s; };
  return { e, sim, parts, get out() { return out; } };
}
async function run(sim, ms, step = 10) { for (let t = 0; t < ms; t += step) await sim.tick(step); }

test('every example compiles in sketch mode and runs 3 s without error', async () => {
  for (const e of EXAMPLES) {
    const l = load(e.id);
    l.sim.start({ engine: 'sketch', code: e.code });
    await run(l.sim, 3000);
    assert.equal(l.sim.error, null, e.id + ': ' + l.sim.error);
    assert.ok(l.sim.running, e.id + ' stopped');
    l.sim.stop();
  }
});

test('blink in sketch mode lights the external LED, then turns it off', async () => {
  const l = load('blink');
  l.sim.start({ engine: 'sketch', code: l.e.code });
  await run(l.sim, 100);
  assert.ok(l.sim.ledLevel('led1') > 0.8);
  assert.ok(l.sim.ledLevel('uno', 'L') >= 0);
  await run(l.sim, 500);
  assert.equal(l.sim.ledLevel('led1'), 0);
  await run(l.sim, 500);
  assert.match(l.out, /blinks: 1\r\n/);
});

test('button in sketch mode follows the pressed state', async () => {
  const l = load('button');
  l.sim.start({ engine: 'sketch', code: l.e.code });
  await run(l.sim, 100);
  assert.equal(l.sim.ledLevel('led1'), 0);
  l.parts.find((p) => p.id === 'btn1').state.pressed = true; l.sim.touch();
  await run(l.sim, 100);
  assert.ok(l.sim.ledLevel('led1') > 0.8);
  assert.match(l.out, /Pressed 1 times/);
});

test('both engines agree on the pot example brightness', async () => {
  const res = {};
  for (const engine of ['sketch', 'avr']) {
    const l = load('pot');
    l.parts.find((p) => p.id === 'pot1').props.pos = 0.25;
    l.sim.start({ engine, code: l.e.code, hex: l.e.hex });
    await run(l.sim, 300);
    res[engine] = l.sim.ledLevel('led1');
  }
  assert.ok(res.sketch > 0 && Math.abs(res.sketch - res.avr) < 0.12, JSON.stringify(res));
});

test('servo angle is read from the pulse width in both engines', async () => {
  for (const engine of ['sketch', 'avr']) {
    const l = load('servo');
    l.sim.start({ engine, code: l.e.code, hex: l.e.hex });
    await run(l.sim, 1500);
    const a = l.sim.servoAngle('sv1.PWM');
    assert.ok(a !== null && a >= 0 && a <= 180, engine + ' ' + a);
  }
});

test('7-segment example lights segments for the digit 0 (a-f on, g off)', async () => {
  const l = load('seg7');
  l.sim.start({ engine: 'sketch', code: l.e.code });
  await run(l.sim, 100);
  for (const s of 'abcdef') assert.ok(l.sim.ledLevel('s7', s) > 0.3, s);
  assert.equal(l.sim.ledLevel('s7', 'g'), 0);
});

test('a syntax error in the sketch is reported with a line number', () => {
  const l = load('blink');
  assert.throws(() => l.sim.start({ engine: 'sketch', code: 'void setup(){\n pinMode(13 OUTPUT);\n}\nvoid loop(){}' }), (e) => e.line === 2);
});
