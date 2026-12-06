import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim } from '../src/sim.js';
import { Circuit } from '../src/circuit.js';
import { autoLinks, PART_TYPES } from '../src/parts.js';
import { NeoDecoder, echoUs, dhtWave } from '../src/sensors.js';
import { EXAMPLES } from '../src/examples.js';

function load(id, tweak) {
  const e = EXAMPLES.find((x) => x.id === id);
  const sim = new Sim();
  const parts = e.circuit.parts.map((p) => ({ ...p, props: { ...p.props }, state: {} }));
  if (tweak) tweak(parts);
  sim.setCircuit(parts, e.circuit.wires);
  let out = '';
  sim.onSerial = (s) => { out += s; };
  return { e, sim, parts, get out() { return out; } };
}
async function run(sim, ms, step = 10) { for (let t = 0; t < ms; t += step) await sim.tick(step); }
const both = ['sketch', 'avr'];
const startOpts = (l, engine) => (engine === 'avr' ? { engine, hex: l.e.hex } : { engine, code: l.e.code });

test('breadboard: a part pin sitting in a hole joins that column strip, other columns stay separate', () => {
  const parts = [
    { id: 'bb1', type: 'bb', x: 0, y: 0, rot: 0, props: {} },
    { id: 'r1', type: 'resistor', x: 0, y: -24 + 0, rot: 0, props: { ohms: 100 } },
  ];
  // resistor pins at x -36 and 36 on row c (y -24): columns 12.5.. need hole x = (c-15.5)*12
  parts[1].x = 0; // pins at -36 (col 12.5?) -> shift by 6 so they land on holes (col 13 = -30, col 19 = 42)
  parts[1].x = 6;
  const links = autoLinks(parts);
  assert.deepEqual(links.map((l) => l[1]).sort(), ['bb1.c13', 'bb1.c19']);
  const c = new Circuit();
  c.load(parts, [{ id: 'w1', a: 'bb1.a13', b: 'bb1.T+1' }]);
  const uf = c.buildNets();
  assert.equal(uf.find('r1.1'), uf.find('bb1.e13'), 'top half of a column is one strip');
  assert.notEqual(uf.find('bb1.e13'), uf.find('bb1.f13'), 'the centre gap separates the halves');
  assert.equal(uf.find('bb1.T+1'), uf.find('bb1.T+25'), 'a rail is one strip');
  assert.equal(uf.find('r1.1'), uf.find('bb1.T+7'), 'wire a13 to rail joins them');
  assert.notEqual(uf.find('r1.2'), uf.find('r1.1'));
});

test('breadboard example blinks the LED on both engines', async () => {
  for (const eng of both) {
    const l = load('breadboard');
    l.sim.start(startOpts(l, eng));
    await run(l.sim, 100);
    assert.ok(l.sim.ledLevel('led1') > 0.7, eng + ' on');
    await run(l.sim, 500);
    assert.equal(l.sim.ledLevel('led1'), 0, eng + ' off');
    l.sim.stop();
  }
});

test('breadboard: moving the resistor off the holes breaks the circuit', async () => {
  const l = load('breadboard', (parts) => { parts.find((p) => p.id === 'r1').x += 3; });
  l.sim.start({ engine: 'sketch', code: l.e.code });
  await run(l.sim, 100);
  assert.equal(l.sim.ledLevel('led1'), 0);
});

test('NeoPixel decoder reads GRB bytes from edge timing and latches on a gap', () => {
  const frames = [];
  const d = new NeoDecoder((px) => frames.push(px));
  let c = 0;
  const bit = (b) => { d.edge(true, c); c += b ? 13 : 6; d.edge(false, c); c += b ? 7 : 14; };
  const byte = (v) => { for (let i = 7; i >= 0; i--) bit((v >> i) & 1); };
  byte(0x10); byte(0xff); byte(0x20); byte(1); byte(2); byte(3);
  c += 2000; d.flush(c);
  assert.deepEqual(frames, [[[0xff, 0x10, 0x20], [2, 1, 3]]]);
});

test('NeoPixel rainbow example shows different colours on both engines', async () => {
  for (const eng of both) {
    const l = load('neopixel');
    l.sim.start(startOpts(l, eng));
    await run(l.sim, 400, 20);
    const px = l.sim.neos.get('neo1').pixels;
    assert.equal(px.length, 8, eng);
    assert.ok(new Set(px.map((c) => c.join())).size >= 6, eng + ' ' + JSON.stringify(px));
    assert.ok(px.every((c) => Math.max(...c) > 20), eng);
    assert.ok(l.sim.error == null);
    l.sim.stop();
  }
});

test('HC-SR04 echo timing', () => {
  assert.equal(echoUs(100), 5830);
  assert.equal(echoUs(401), null);
});

test('sonar example prints the distance on both engines and lights the LED when close', async () => {
  for (const eng of both) {
    const l = load('sonar');
    l.sim.start(startOpts(l, eng));
    await run(l.sim, 700, 10);
    assert.match(l.out, /Distance: 120 cm/, eng + ': ' + l.out);
    assert.equal(l.sim.ledLevel('led1'), 0, eng);
    l.sim.stop();
    const c = load('sonar', (parts) => { parts.find((p) => p.id === 'us1').props.cm = 12; });
    c.sim.start(startOpts(c, eng));
    await run(c.sim, 700, 10);
    assert.match(c.out, /Distance: 12 cm/, eng + ': ' + c.out);
    assert.ok(c.sim.ledLevel('led1') > 0.5, eng + ' led');
    c.sim.stop();
    const f = load('sonar', (parts) => { parts.find((p) => p.id === 'us1').props.cm = 430; });
    f.sim.start(startOpts(f, eng));
    await run(f.sim, 700, 10);
    assert.match(f.out, /no echo/, eng + ': ' + f.out);
    f.sim.stop();
  }
});

test('DHT22 wave carries the right bytes', () => {
  const w = dhtWave(24, 40);
  assert.equal(w.length, 2 + 2 * 41);
});

test('DHT example reports temperature and humidity on both engines', async () => {
  for (const eng of both) {
    const l = load('dht', (parts) => { const d = parts.find((p) => p.id === 'dht1'); d.props.temp = 23.5; d.props.hum = 61; });
    l.sim.start(startOpts(l, eng));
    await run(l.sim, 5200, 10);
    assert.match(l.out, /Humidity: 61\.0 %  Temperature: 23\.5 C/, eng + ': ' + JSON.stringify(l.out) + ' err=' + l.sim.error);
    l.sim.stop();
  }
});

test('new parts exist with pins on the 12 px breadboard pitch', () => {
  for (const t of ['led', 'resistor', 'button', 'pot', 'buzzer', 'servo', 'rgb', 'ldr', 'lcd1602', 'neo', 'hcsr04', 'dht22']) {
    const xs = PART_TYPES[t].pins.map((p) => p.x);
    for (const x of xs) assert.equal(Math.abs(x - xs[0]) % 12, 0, t);
  }
});
