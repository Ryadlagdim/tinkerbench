import test from 'node:test';
import assert from 'node:assert/strict';
import { highlight } from '../src/highlight.js';

test('highlights keywords, types, functions, numbers, strings and comments', () => {
  const h = highlight('int x = 5; // note\nvoid setup() { pinMode(13, OUTPUT); Serial.println("hi"); }');
  assert.match(h, /<span class="tk-t">int<\/span> x = <span class="tk-n">5<\/span>;/);
  assert.match(h, /<span class="tk-c">\/\/ note<\/span>/);
  assert.match(h, /<span class="tk-f">pinMode<\/span>\(<span class="tk-n">13<\/span>, <span class="tk-k">OUTPUT<\/span>\)/);
  assert.match(h, /<span class="tk-s">"hi"<\/span>/);
});

test('escapes HTML and keeps the text identical when tags are stripped', () => {
  const src = '#include <Servo.h>\nif (a < b && c > d) { /* x < y */ }\nchar c = \'"\'; String s = "a<b";';
  const h = highlight(src);
  assert.ok(!/<b /.test(h.replace(/<span class="[^"]+">|<\/span>/g, '')));
  const back = h.replace(/<\/?span[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  assert.equal(back, src);
});

test('unterminated string or comment does not hang or lose text', () => {
  for (const src of ['"abc', '/* open', "'x", 'a\n"b\nc']) {
    const back = highlight(src).replace(/<\/?span[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    assert.equal(back, src);
  }
});
