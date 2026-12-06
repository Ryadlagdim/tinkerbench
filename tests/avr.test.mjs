import test from 'node:test';
import assert from 'node:assert/strict';
import { parseHex, AvrEngine } from '../src/avr.js';
import { Board, OUTPUT } from '../src/board.js';
import { Circuit } from '../src/circuit.js';
import { EXAMPLES } from '../src/examples.js';

const ex = (id) => EXAMPLES.find((e) => e.id === id);

function run(id, ms, setup) {
  const board = new Board(), circuit = new Circuit();
  const e = ex(id);
  const parts = e.circuit.parts.map((p) => ({ ...p, props: { ...p.props }, state: {} }));
  circuit.load(parts, e.circuit.wires);
  let out = '';
  const eng = new AvrEngine(e.hex, board, circuit, { onSerial: (s) => { out += s; } });
  if (setup) setup(eng, parts, board);
  const trace = [];
  for (let t = 0; t < ms; t += 10) { eng.step(10); trace.push({ t, d13: board.duty[13], d8: board.duty[8], d9: board.duty[9] }); }
  return { board, get out() { return out; }, trace, circuit, eng, parts };
}

test('parseHex rejects bad checksums and missing EOF', () => {
  assert.throws(() => parseHex(':0100000000FE\n:00000001FF'), /checksum/);
  assert.throws(() => parseHex(':00000001FE'), /empty|checksum/);
  assert.throws(() => parseHex(':020000000102FB'), /end-of-file/);
});

test('real Blink hex toggles pin 13 and pin 8 about every 500 ms and prints to serial', () => {
  const { trace, out, board } = run('blink', 2400);
  const lv = trace.map((x) => x.d13);
  assert.equal(lv[20], 1); assert.equal(lv[80], 0); assert.equal(lv[130], 1);
  assert.equal(trace[20].d8, trace[20].d13);
  assert.match(out, /blinks: 1\r\n/);
  assert.match(out, /blinks: 2\r\n/);
  assert.equal(board.mode[13], OUTPUT);
});

test('button example: pressing the button turns on the LED and counts on serial', () => {
  const r = run('button', 100); const { board, parts, eng, circuit } = r;
  assert.equal(board.duty[8], 0);
  const btn = parts.find((p) => p.id === 'btn1');
  btn.state.pressed = true; board.dirty = true;
  for (let i = 0; i < 10; i++) eng.step(10);
  assert.equal(board.duty[8], 1);
  assert.match(r.out, /Pressed 1 times/);
  const res = circuit.solve(board);
  assert.ok(res.current['led1:L'] > 0.008);
});

test('potentiometer example: analogRead follows the knob, PWM duty follows', () => {
  const r = run('pot', 100); const { board, parts, eng } = r;
  assert.ok(Math.abs(board.duty[9] - 0.5) < 0.1, 'duty ' + board.duty[9]);
  parts.find((p) => p.id === 'pot1').props.pos = 1; board.dirty = true;
  for (let i = 0; i < 20; i++) eng.step(10);
  assert.ok(board.duty[9] > 0.9);
  assert.match(r.out, /A0 = 5\d\d/);
  assert.match(r.out, /A0 = 10\d\d/);
});

test('serial echo example responds to typed characters', () => {
  const r = run('serial', 100);
  r.eng.sendSerial('hl');
  for (let i = 0; i < 30; i++) r.eng.step(10);
  assert.ok(r.eng.board.duty[8] === 1);
  assert.match(r.out, /Hello! Type something\./);
  assert.match(r.out, /You typed: H\r\n/);
  assert.match(r.out, /You typed: L\r\n/);
});

test('servo example produces pulses the part can read', () => {
  const { board, circuit } = run('servo', 600);
  assert.deepEqual(circuit.unoPinsOn('sv1.PWM'), [9]);
  assert.ok(board.pulseUs[9] > 540 && board.pulseUs[9] < 2400, 'pulse ' + board.pulseUs[9]);
});

test('melody example generates a tone frequency near 262 Hz at the start', () => {
  const { board } = run('melody', 250);
  assert.ok(Math.abs(board.freq[8] - 262) < 15, 'freq ' + board.freq[8]);
});
