import test from 'node:test';
import assert from 'node:assert/strict';
import { HD44780 } from '../src/lcd.js';
import { Sim } from '../src/sim.js';

function send(l, rs, b) { l.nibble(rs, b >> 4); l.nibble(rs, b & 15); }
function init(l) { for (const n of [3, 3, 3, 2]) l.nibble(0, n); send(l, 0, 0x28); send(l, 0, 0x0c); send(l, 0, 0x06); send(l, 0, 1); }

test('HD44780 prints text, moves cursor, clears and scrolls', () => {
  const l = new HD44780(); init(l);
  for (const c of 'Hello') send(l, 1, c.charCodeAt(0));
  send(l, 0, 0x80 | 0x40);
  for (const c of 'World') send(l, 1, c.charCodeAt(0));
  assert.deepEqual(l.text(), ['Hello           ', 'World           ']);
  send(l, 0, 0x18); // shift display left
  assert.equal(l.text()[0], 'ello            ');
  send(l, 0, 1);
  assert.deepEqual(l.text(), [' '.repeat(16), ' '.repeat(16)]);
});

test('display off blanks the screen, data is kept', () => {
  const l = new HD44780(); init(l);
  for (const c of 'Hi') send(l, 1, c.charCodeAt(0));
  send(l, 0, 0x08);
  assert.equal(l.text()[0].trim(), '');
  send(l, 0, 0x0c);
  assert.equal(l.text()[0].trim(), 'Hi');
});

const wires = [['RS', 'D12'], ['E', 'D11'], ['D4', 'D5'], ['D5', 'D4'], ['D6', 'D3'], ['D7', 'D2']].map(([a, b], i) => ({ id: 'w' + i, a: 'lcd1.' + a, b: 'uno.' + b }));
const parts = () => [{ id: 'uno', type: 'uno', x: 0, y: 0, rot: 0, props: {}, state: {} }, { id: 'lcd1', type: 'lcd1602', x: 0, y: 0, rot: 0, props: {}, state: {} }];
const CODE = `#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
int n = 0;
void setup() { lcd.begin(16, 2); lcd.print("Hello, Ryad"); }
void loop() { lcd.setCursor(0, 1); lcd.print("count "); lcd.print(n); n++; delay(100); }`;

test('sketch mode: LiquidCrystal drives the emulated controller through the wires', async () => {
  const sim = new Sim();
  sim.setCircuit(parts(), wires);
  sim.start({ engine: 'sketch', code: CODE });
  for (let t = 0; t < 500; t += 10) await sim.tick(10);
  const txt = sim.lcds.get('lcd1').text();
  assert.equal(txt[0].trim(), 'Hello, Ryad');
  assert.match(txt[1], /^count \d+/);
  sim.stop();
});

test('unwired LCD stays blank', async () => {
  const sim = new Sim();
  sim.setCircuit(parts(), []);
  sim.start({ engine: 'sketch', code: CODE });
  for (let t = 0; t < 200; t += 10) await sim.tick(10);
  assert.equal(sim.lcds.get('lcd1').text()[0].trim(), '');
  sim.stop();
});

test('speed multiplier advances emulated time faster', async () => {
  const sim = new Sim();
  sim.setCircuit(parts(), wires);
  sim.speed = 4;
  sim.start({ engine: 'sketch', code: 'void setup(){} void loop(){ delay(10); }' });
  for (let t = 0; t < 100; t += 10) await sim.tick(10);
  assert.equal(Math.round(sim.time), 400);
});

import { EXAMPLES } from '../src/examples.js';
function loadEx(id) {
  const e = EXAMPLES.find((x) => x.id === id);
  const sim = new Sim();
  const ps = e.circuit.parts.map((p) => ({ ...p, props: { ...p.props }, state: {} }));
  sim.setCircuit(ps, e.circuit.wires);
  return { e, sim, ps };
}

test('AVR mode: the real LiquidCrystal library code drives the LCD (compiled hex)', async () => {
  const { e, sim } = loadEx('lcd');
  sim.start({ engine: 'avr', hex: e.hex });
  for (let t = 0; t < 2600; t += 20) await sim.tick(20);
  const txt = sim.lcds.get('lcd1').text();
  assert.equal(txt[0].trim(), 'Tinkerbench');
  assert.match(txt[1], /^Uptime: [12] s/);
  sim.stop();
});

test('sketch mode runs the LCD example too and both engines agree', async () => {
  const { e, sim } = loadEx('lcd');
  sim.start({ engine: 'sketch', code: e.code });
  for (let t = 0; t < 2600; t += 20) await sim.tick(20);
  const txt = sim.lcds.get('lcd1').text();
  assert.equal(txt[0].trim(), 'Tinkerbench');
  assert.match(txt[1], /^Uptime: [12] s/);
  sim.stop();
});

test('LDR divider: reading falls as light rises, night light follows (both engines)', async () => {
  for (const engine of ['sketch', 'avr']) {
    const { e, sim, ps } = loadEx('ldr');
    const ldr = ps.find((p) => p.id === 'ldr1');
    const go = async (lux, ms) => { ldr.props.lux = lux; sim.touch(); for (let t = 0; t < ms; t += 20) await sim.tick(20); };
    sim.start({ engine, code: e.code, hex: e.hex });
    await go(2, 600);
    assert.ok(sim.ledLevel('led1') > 0.5, engine + ': dark -> LED on');
    const dark = sim.voltage('uno.A1');
    await go(800, 600);
    assert.equal(sim.ledLevel('led1'), 0, engine + ': bright -> LED off');
    assert.ok(sim.voltage('uno.A1') > dark, engine + ': A1 voltage rises with light');
    sim.stop();
  }
});
