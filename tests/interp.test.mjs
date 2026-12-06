import test from 'node:test';
import assert from 'node:assert/strict';
import { compileSketch, Runtime, CompileError } from '../src/interp.js';

function make(src) {
  const log = { writes: [], out: '', modes: {}, tones: [], servo: {} };
  const io = {
    pinMode: (p, m) => { log.modes[p] = m; },
    digitalWrite: (p, v) => log.writes.push([p, v]),
    digitalRead: () => log.input ?? 0,
    analogRead: () => log.analog ?? 512,
    analogWrite: (p, v) => log.writes.push([p, 'pwm', v]),
    tone: (p, f) => log.tones.push([p, f]),
    noTone: () => log.tones.push('off'),
    servoPulse: (p, us) => { log.servo[p] = us; },
  };
  const rt = new Runtime(io, (s) => { log.out += s; });
  rt.load(compileSketch(src));
  rt.start();
  return { rt, log };
}

test('blink toggles on the virtual clock', async () => {
  const { rt, log } = make(`
    void setup(){ pinMode(13, OUTPUT); }
    void loop(){ digitalWrite(13, HIGH); delay(500); digitalWrite(13, LOW); delay(500); }`);
  await rt.advance(10);
  assert.deepEqual(log.writes, [[13, 1]]);
  await rt.advance(500);
  assert.deepEqual(log.writes, [[13, 1], [13, 0]]);
  await rt.advance(1000);
  assert.equal(log.writes.length, 4);
  rt.stop();
});

test('integer division, float division and 16-bit wrap match Arduino', async () => {
  const { rt, log } = make(`
    void setup(){
      Serial.println(7 / 2);
      Serial.println(7 / 2.0);
      int big = 30000; big = big + 10000; Serial.println(big);
      unsigned long u = 4000000000UL; Serial.println(u + 500000000UL);
      byte b = 250; b += 10; Serial.println(b);
      float f = 10 / 4; Serial.println(f);
      Serial.println(255, HEX);
      Serial.println('A');
      char c = 'B'; Serial.println(c);
      Serial.println(String("n=") + 5 + String(1.5));
    }
    void loop(){ delay(1000); }`);
  await rt.advance(1);
  assert.equal(log.out.replace(/\r/g, ''), '3\n3.50\n-25536\n205032704\n4\n2.00\nFF\nA\nB\nn=51.50\n');
  rt.stop();
});

test('functions, arrays, loops, switch, ternary, postfix', async () => {
  const { rt, log } = make(`
    const int N = 4;
    int data[N] = {5, 3, 9, 1};
    int total = 0;
    int sum(int a, int b){ return a + b; }
    void setup(){
      for (int i = 0; i < N; i++) total = sum(total, data[i]);
      Serial.println(total);
      int k = 0; while (k < 10) { k++; if (k == 3) continue; if (k == 6) break; }
      Serial.println(k);
      switch (k) { case 6: Serial.println("six"); break; default: Serial.println("other"); }
      int n = 0; Serial.println(n++); Serial.println(n);
      Serial.println(total > 10 ? "big" : "small");
      Serial.println(sizeof(data) / sizeof(data[0]));
    }
    void loop(){ delay(1000); }`);
  await rt.advance(1);
  assert.equal(log.out.replace(/\r/g, ''), '18\n6\nsix\n0\n1\nbig\n4\n');
  rt.stop();
});

test('#define, hex/binary literals, bit ops, map/constrain', async () => {
  const { rt, log } = make(`
    #define LED 9
    void setup(){
      pinMode(LED, OUTPUT);
      Serial.println(0x1F & 0b1010);
      Serial.println(1 << 4);
      Serial.println(map(512, 0, 1023, 0, 255));
      Serial.println(constrain(300, 0, 255));
      Serial.println(abs(-5) + min(3, 8) + max(3, 8));
    }
    void loop(){ analogWrite(LED, 128); delay(1000); }`);
  await rt.advance(1);
  assert.equal(log.modes[9], 1);
  assert.equal(log.out.replace(/\r/g, ''), '10\n16\n127\n255\n16\n');
  assert.deepEqual(log.writes[0], [9, 'pwm', 128]);
  rt.stop();
});

test('serial input, millis busy-wait, tone with duration, Servo', async () => {
  const { rt, log } = make(`
    #include <Servo.h>
    Servo s;
    void setup(){ s.attach(9); s.write(90); }
    void loop(){
      if (Serial.available() > 0) { char c = Serial.read(); Serial.print("got "); Serial.println(c); }
      unsigned long t = millis(); while (millis() - t < 100) { }
      tone(8, 440, 50);
      s.write(180);
    }`);
  await rt.advance(1);
  assert.equal(log.servo[9], 1472);
  rt.pushSerialIn('x');
  await rt.advance(300);
  assert.match(log.out, /got x/);
  assert.equal(log.servo[9], 2400);
  assert.ok(log.tones.some((t) => t[1] === 440));
  assert.ok(log.tones.includes('off'));
  rt.stop();
});

test('compile errors carry line numbers', () => {
  assert.throws(() => compileSketch('void setup(){\n foo();\n}\nvoid loop(){}'), (e) => e instanceof CompileError && e.line === 2 && /foo/.test(e.message));
  assert.throws(() => compileSketch('void setup(){ int x = y; }\nvoid loop(){}'), /not declared/);
  assert.throws(() => compileSketch('void setup(){}'), /loop/);
  assert.throws(() => compileSketch('void setup(){ int x = ; }\nvoid loop(){}'), CompileError);
});

test('array out of range stops the sketch with an error message', async () => {
  const { rt, log } = make(`int a[2]; void setup(){ a[5] = 1; } void loop(){}`);
  await rt.advance(5);
  assert.match(log.out, /out of range/);
});
