import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeShare, decodeShare, MAX_LINK } from '../src/share.js';
import { EXAMPLES } from '../src/examples.js';

test('share link round trip keeps code, parts, props, wires and colours', async () => {
  const e = EXAMPLES.find((x) => x.id === 'ldr');
  const project = { name: 'My "night" light', code: e.code + '\n// ünïcode ✓', exampleId: 'ldr', parts: e.circuit.parts, wires: e.circuit.wires };
  const link = await encodeShare(project);
  assert.ok(link.length < MAX_LINK, 'link length ' + link.length);
  assert.match(link, /^[zr]\.[A-Za-z0-9_-]+$/);
  const back = await decodeShare(link);
  assert.equal(back.name, project.name);
  assert.equal(back.code, project.code);
  assert.equal(back.exampleId, 'ldr');
  assert.deepEqual(back.parts.map((p) => [p.id, p.type, p.x, p.y, p.props]), project.parts.map((p) => [p.id, p.type, p.x, p.y, p.props]));
  assert.deepEqual(back.wires.map((w) => [w.a, w.b, w.color]), project.wires.map((w) => [w.a, w.b, w.color]));
});

test('damaged, truncated or foreign links fail with a clear message', async () => {
  const link = await encodeShare({ name: 'x', code: 'void setup(){}', parts: [], wires: [] });
  await assert.rejects(decodeShare(link.slice(0, 12)), /damaged or cut off/);
  await assert.rejects(decodeShare('q.AAAA'), /damaged or cut off/);
  await assert.rejects(decodeShare('r.' + Buffer.from('{"a":1}').toString('base64url')), /not a Tinkerbench/);
});
