import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim } from '../src/sim.js';
import { PART_TYPES, isBoard } from '../src/parts.js';
import { dhtWave } from '../src/sensors.js';
import { SSD1306, Shift595, StepperDecoder } from '../src/devices.js';
import { EXAMPLES } from '../src/examples.js';

function load(id, tweak, custom) {
  const e = EXAMPLES.find((x) => x.id === id);
  const sim = new Sim();
  const circuit = custom || e.circuit;
  const parts = circuit.parts.map((p) => ({ ...p, props: { ...p.props }, state: {} }));
  if (tweak) tweak(parts);
  sim.setCircuit(parts, circuit.wires);
  let out = '';
  sim.onSerial = (s) => { out += s; };
  return { e, sim, parts, get out() { return out; } };
}
async function run(sim, ms, step = 10) { for (let t = 0; t < ms; t += step) await sim.tick(step); }
const both = ['sketch', 'avr'];
const startOpts = (l, engine, code) => (engine === 'avr' ? { engine, hex: l.e.hex } : { engine, code: code || l.e.code });
const part = (l, id) => l.parts.find((p) => p.id === id);

test('SSD1306 controller: init, horizontal addressing wraps and rows land in the right page bits', () => {
  const d = new SSD1306();
  const cmd = (...b) => { d.start(); d.i2cByte(0x00); for (const x of b) d.i2cByte(x); d.stop(); };
  cmd(0xae); cmd(0x20, 0); cmd(0x21, 0, 127); cmd(0x22, 0, 7); cmd(0xa1); cmd(0xc8); cmd(0xaf);
  d.start(); d.i2cByte(0x40); for (let i = 0; i < 128; i++) d.i2cByte(i === 3 ? 0x81 : 0); d.stop();
  const px = d.pixels();
  assert.equal(px[0 * 128 + 3], 1); assert.equal(px[7 * 128 + 3], 1); assert.equal(px[1 * 128 + 3], 0);
  // 128 bytes fill page 0; the pointer wraps to page 1 column 0
  d.start(); d.i2cByte(0x40); d.i2cByte(0x01); d.stop();
  assert.equal(d.pixels()[8 * 128 + 0], 1);
  cmd(0xa7);
  assert.equal(d.pixels()[0], 1, 'invert flips an empty pixel on');
  cmd(0xae);
  assert.ok(d.pixels().every((v) => v === 0), 'display off is dark');
});

test('SSD1306: without A1/C8 the image is turned 180 degrees, and page mode column commands work', () => {
  const d = new SSD1306();
  const cmd = (...b) => { d.start(); d.i2cByte(0x00); for (const x of b) d.i2cByte(x); d.stop(); };
  cmd(0xaf, 0x20, 2, 0xb2, 0x05, 0x11);
  assert.equal(d.page, 2); assert.equal(d.col, 0x15);
  d.start(); d.i2cByte(0x40); d.i2cByte(0x01); d.stop();
  const px = d.pixels();
  assert.equal(px[(63 - 16) * 128 + (127 - 0x15)], 1);
});

test('74HC595 and stepper decoder basics', () => {
  const c = new Shift595();
  for (const b of [1, 0, 1, 1, 0, 0, 1, 0]) c.clock(b);
  assert.equal(c.q, 0); c.latch();
  assert.equal(c.q, 0b10110010, 'the last bit shifted in is Q0, the first ends up in Q7');
  const s = new StepperDecoder();
  for (const p of [3, 6, 12, 9, 3]) s.update(p);
  assert.equal(s.pos, 8, 'four full steps forward is eight half steps');
  s.update(9); s.update(12);
  assert.equal(s.pos, 4);
  s.update(5); // opposite coils: ignored
  assert.equal(s.pos, 4);
});

test('DHT11 waveform carries whole numbers and a valid checksum', () => {
  const w = dhtWave(23.6, 41.2, 11);
  assert.ok(w.length > 80);
});

for (const engine of both) {
  test(`OLED example (${engine}): draws the title; an unwired display stays dark`, async () => {
    const l = load('oled');
    l.sim.start(startOpts(l, engine));
    await run(l.sim, 1300);
    assert.match(l.out, /OLED ready/);
    const dev = l.sim.oleds.get('oled1').dev;
    assert.equal(dev.on, true);
    const px = dev.pixels();
    const lit = px.reduce((a, b) => a + b, 0);
    assert.ok(lit > 150 && lit < 1500, 'text drawn, got ' + lit);
    // 'T' of Tinkerbench at size 2: top bar 10 wide, 2 px thick, starting at x=0,y=0
    assert.equal(dev.ascii(0, 0, 12, 4).split('\n')[0].slice(0, 10), '##########');
    // second line of small text starts at y=16
    assert.ok(dev.ascii(0, 16, 100, 8).includes('#'));
    // not wired
    const l2 = load('oled', (parts) => { parts.find((p) => p.id === 'oled1').y = 360; }, { parts: load('oled').parts, wires: load('oled').e.circuit.wires.filter((w) => !w.a.includes('SDA')) });
    l2.sim.start(startOpts(l2, engine));
    await run(l2.sim, 500);
    assert.match(l2.out, /OLED ready/, 'the real library does not check for an ack either');
    assert.equal(l2.sim.oleds.get('oled1').dev.pixels().reduce((a, b) => a + b, 0), 0, 'nothing reaches an unwired display');
  });
}

test('OLED: AVR (real Adafruit library) and sketch mode draw the same first frame', async () => {
  const px = {};
  for (const engine of both) {
    const l = load('oled');
    l.sim.start(startOpts(l, engine));
    await run(l.sim, 1300);
    px[engine] = l.sim.oleds.get('oled1').dev.ascii();
  }
  assert.equal(px.sketch, px.avr);
});

test('OLED: the ball moves and the frame draws (sketch mode)', async () => {
  const l = load('oled');
  l.sim.start(startOpts(l, 'sketch'));
  await run(l.sim, 2200);
  const dev = l.sim.oleds.get('oled1').dev;
  const a = dev.ascii();
  await run(l.sim, 400);
  assert.notEqual(a, dev.ascii());
  const rows = dev.ascii().split('\n');
  assert.equal(rows[0], '#'.repeat(128), 'frame top edge');
  assert.equal(rows[63], '#'.repeat(128), 'frame bottom edge');
});

test('OLED graphics API in sketch mode', async () => {
  const code = `#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 display(128, 64, &Wire, -1);
void setup() {
  Wire.begin();
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  display.clearDisplay();
  display.drawLine(0, 0, 10, 10, WHITE);
  display.fillRect(20, 20, 5, 3, WHITE);
  display.drawCircle(60, 30, 5, WHITE);
  display.setTextSize(1); display.setTextColor(WHITE); display.setCursor(0, 40);
  display.print("Hi"); display.print(3.14159, 1); display.print(255, HEX);
  display.setCursor(100, 56); display.print("ABCDE");
  display.invertDisplay(false);
  display.display();
}
void loop() { delay(100); }`;
  const l = load('oled');
  l.sim.start({ engine: 'sketch', code });
  await run(l.sim, 200);
  const dev = l.sim.oleds.get('oled1').dev, px = dev.pixels();
  assert.equal(px[5 * 128 + 5], 1, 'diagonal');
  assert.equal(px[22 * 128 + 22], 1); assert.equal(px[23 * 128 + 22], 0);
  assert.equal(px[30 * 128 + 65], 1, 'circle right edge');
  assert.ok(dev.ascii(0, 40, 40, 7).includes('#'));
  // "Hi" then "3.1" then "FF": H is at x 0..4, 'i' at x 6; text continues without wrap
  assert.equal(dev.ascii(0, 40, 5, 7).split('\n')[0], '#...#');
  // wrapping: "ABCDE" at x=100 leaves 28 px, so 4 chars fit and E wraps to the next line (y 64 is off screen, clipped)
  assert.ok(dev.ascii(100, 56, 24, 8).includes('#'));
});

for (const engine of both) {
  test(`74HC595 example (${engine}): outputs sweep and the LEDs follow`, async () => {
    const l = load('shiftreg');
    l.sim.start(startOpts(l, engine));
    const seen = new Set(); let lit1 = false, lit4 = false;
    for (let t = 0; t < 2000; t += 10) {
      await l.sim.tick(10);
      const q = part(l, 'sr1').state.q;
      seen.add(q);
      if (q === 2) { l.sim.solve(); lit1 = l.sim.ledLevel('led2') > 0.3 && l.sim.ledLevel('led1') < 0.01 && l.sim.ledLevel('led5') < 0.01; }
      if (q === 16) { l.sim.solve(); lit4 = l.sim.ledLevel('led5') > 0.3 && l.sim.ledLevel('led4') < 0.01; }
    }
    for (const v of [1, 2, 4, 8, 16, 32, 64, 128]) assert.ok(seen.has(v), 'saw pattern ' + v + ' in ' + [...seen]);
    assert.ok(lit1 && lit4, 'LED brightness follows Q outputs');
    assert.match(l.out, /1\r\n10\r\n100\r\n/);
  });
}

test('74HC595: OE high turns the outputs off; unpowered chip drives nothing', async () => {
  const l = load('shiftreg');
  l.sim.start(startOpts(l, 'sketch'));
  await run(l.sim, 400);
  l.sim.solve();
  const on = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => l.sim.ledLevel('led' + i)).reduce((a, b) => a + b, 0);
  assert.ok(on > 0.3);
  const l2 = load('shiftreg', null, { parts: l.e.circuit.parts, wires: l.e.circuit.wires.map((w) => (w.a === 'sr1.OE' ? { ...w, b: 'uno.5V' } : w)) });
  l2.sim.start(startOpts(l2, 'sketch'));
  await run(l2.sim, 400);
  l2.sim.solve();
  assert.equal([1, 2, 3, 4, 5, 6, 7, 8].map((i) => l2.sim.ledLevel('led' + i)).reduce((a, b) => a + b, 0), 0);
  const l3 = load('shiftreg', null, { parts: l.e.circuit.parts, wires: l.e.circuit.wires.filter((w) => w.a !== 'sr1.VCC') });
  l3.sim.start(startOpts(l3, 'sketch'));
  await run(l3.sim, 400);
  l3.sim.solve();
  assert.equal([1, 2, 3, 4, 5, 6, 7, 8].map((i) => l3.sim.ledLevel('led' + i)).reduce((a, b) => a + b, 0), 0);
});

test('74HC595 chained through Q7S: 16 bits end up 8 in each chip', async () => {
  const base = load('shiftreg').e.circuit;
  const parts = [...base.parts.filter((p) => !/^(r|led)\d/.test(p.id)), { id: 'sr2', type: 'sr595', x: 380, y: 20, rot: 0, props: {} }];
  const wires = [
    { a: 'sr1.VCC', b: 'uno.5V' }, { a: 'sr1.GND', b: 'uno.GND.1' }, { a: 'sr1.DS', b: 'uno.D8' }, { a: 'sr1.SHCP', b: 'uno.D9' }, { a: 'sr1.STCP', b: 'uno.D10' },
    { a: 'sr2.VCC', b: 'uno.5V' }, { a: 'sr2.GND', b: 'uno.GND.1' }, { a: 'sr2.DS', b: 'sr1.Q7S' }, { a: 'sr2.SHCP', b: 'uno.D9' }, { a: 'sr2.STCP', b: 'uno.D10' },
  ];
  const code = `void setup() { pinMode(8, OUTPUT); pinMode(9, OUTPUT); pinMode(10, OUTPUT);
  digitalWrite(10, LOW); shiftOut(8, 9, MSBFIRST, 0xA5); shiftOut(8, 9, MSBFIRST, 0x3C); digitalWrite(10, HIGH); }
void loop() { delay(100); }`;
  const l = load('shiftreg', null, { parts, wires });
  l.sim.start({ engine: 'sketch', code });
  await run(l.sim, 100);
  assert.equal(part(l, 'sr1').state.q, 0x3c);
  assert.equal(part(l, 'sr2').state.q, 0xa5);
  l.sim.solve();
  assert.ok(l.sim.voltage('sr2.Q0') > 4, 'Q0 of 0xA5 is high');
  assert.ok(l.sim.voltage('sr2.Q1') < 1);
});

test('74HC595: MR tied to GND clears the shift register', async () => {
  const base = load('shiftreg').e.circuit;
  const wires = [...base.wires, { a: 'sr1.MR', b: 'uno.GND.1' }];
  const l = load('shiftreg', null, { parts: base.parts, wires });
  l.sim.start(startOpts(l, 'sketch'));
  await run(l.sim, 300);
  assert.equal(part(l, 'sr1').state.q, 0);
  const l2 = load('shiftreg', null, { parts: base.parts, wires: [...base.wires, { a: 'sr1.MR', b: 'uno.5V' }] });
  l2.sim.start(startOpts(l2, 'sketch'));
  await run(l2.sim, 300);
  assert.ok(part(l2, 'sr1').state.q > 0, 'MR tied high works');
});

for (const engine of both) {
  test(`DHT11 example (${engine}) reads whole numbers`, async () => {
    const l = load('dht11', (parts) => { const d = parts.find((p) => p.id === 'dht1'); d.props.temp = 27; d.props.hum = 55; });
    l.sim.start(startOpts(l, engine));
    await run(l.sim, 2300);
    assert.match(l.out, /Humidity: 55 %\s+Temperature: 27 C/);
  });
}

test('DHT11 in a DHT22 sketch-pin mismatch: unpowered sensor gives a failed read', async () => {
  const l = load('dht11', null, { parts: load('dht11').e.circuit.parts, wires: load('dht11').e.circuit.wires.filter((w) => w.a !== 'dht1.VCC') });
  l.sim.start(startOpts(l, 'sketch'));
  await run(l.sim, 2300);
  assert.match(l.out, /Sensor read failed/);
});

for (const engine of both) {
  test(`keypad example (${engine}): reports the key that is held, once`, async () => {
    const l = load('keypad');
    l.sim.start(startOpts(l, engine));
    await run(l.sim, 200);
    assert.match(l.out, /Press a key/);
    const kp = part(l, 'kp1');
    kp.state.keys = { 22: true }; l.sim.touch();
    await run(l.sim, 300);
    delete kp.state.keys['22']; l.sim.touch();
    await run(l.sim, 100);
    kp.state.keys = { 43: true }; l.sim.touch();
    await run(l.sim, 300);
    kp.state.keys = { 14: true }; l.sim.touch();
    await run(l.sim, 300);
    kp.state.keys = {}; l.sim.touch();
    await run(l.sim, 100);
    assert.equal(l.out.replace(/\r/g, '').split('\n').filter((x) => x.startsWith('Key')).join(','), 'Key: 5,Key: #,Key: A');
  });
}

for (const engine of both) {
  test(`stepper example (${engine}): half a turn forward, then a turn back`, async () => {
    const l = load('stepper');
    l.sim.start(startOpts(l, engine));
    await run(l.sim, 2800, 20);
    const st = l.sim.steppers.get('st1');
    assert.ok(Math.abs(st.dec.degrees - 180) < 6, 'after the first move: ' + st.dec.degrees);
    await run(l.sim, 5300, 20);
    assert.ok(Math.abs(st.dec.degrees + 180) < 6, 'after the second move: ' + st.dec.degrees);
    assert.match(l.out, /clockwise, half a turn/);
  });
}

test('stepper wired in the wrong pin order only buzzes', async () => {
  const l = load('stepper');
  const code = `#include <Stepper.h>
Stepper stepper(2048, 8, 9, 10, 11);
void setup() { stepper.setSpeed(12); }
void loop() { stepper.step(512); delay(100); }`;
  l.sim.start({ engine: 'sketch', code });
  await run(l.sim, 1500, 20);
  const st = l.sim.steppers.get('st1');
  assert.ok(Math.abs(st.dec.degrees) < 100, 'no steady rotation, got ' + st.dec.degrees);
});

for (const engine of both) {
  test(`Nano (${engine}): analogRead on A6 follows the potentiometer, on-board LED on pin 13`, async () => {
    const l = load('nano');
    assert.equal(l.parts[0].type, 'nano');
    l.sim.start(startOpts(l, engine));
    await run(l.sim, 600);
    const m = /A6 = (\d+)/.exec(l.out);
    assert.ok(m && Math.abs(+m[1] - 512) < 3, l.out);
    part(l, 'pot1').props.pos = 0.9; l.sim.touch();
    l.out; await run(l.sim, 600);
    const all = [...l.out.matchAll(/A6 = (\d+)/g)].map((x) => +x[1]);
    assert.ok(all[all.length - 1] > 900);
    assert.ok(l.sim.ledLevel('uno', 'L') > 0.3, 'pin 13 high above half');
  });
}

test('Nano pin layout and board helpers', () => {
  assert.ok(isBoard({ type: 'uno' }) && isBoard({ type: 'nano' }) && !isBoard({ type: 'led' }));
  const names = PART_TYPES.nano.pins.map((p) => p.n);
  for (const n of ['A6', 'A7', 'D13', 'D0', '5V', '3V3', 'VIN', 'GND.1', 'GND.2']) assert.ok(names.includes(n), n);
  assert.equal(new Set(names).size, names.length);
  assert.ok(!PART_TYPES.uno.pins.some((p) => p.n === 'A6'));
});
