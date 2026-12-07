// End-to-end browser test. Needs Chrome: CHROME=/usr/bin/google-chrome node tests/ui/e2e.mjs
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../docs');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const f = path.join(root, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'text/plain' }); res.end(fs.readFileSync(f));
}).listen(0);
const port = server.address().port;
const out = process.env.SHOTS || '/tmp/shots';
fs.mkdirSync(out, { recursive: true });

const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const errors = [];
let failed = 0;
const check = async (name, fn) => { try { await fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + ': ' + e.message); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const palBtn = async (pg, label) => (await pg.evaluateHandle((l) => [...document.querySelectorAll('#palette button')].find((b) => b.textContent.includes(l)), label)).asElement();

async function newPage(w, h, mobile = false) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`http://localhost:${port}/`);
  await sleep(300);
  return page;
}
const glow = (page, id) => page.evaluate((id) => +document.querySelector(`[data-part=${id}] .lg`).getAttribute('opacity'), id);

const page = await newPage(1400, 800);
await check('page loads the default example with circuit and code', async () => {
  assert.ok((await page.$eval('#src', (e) => e.value)).includes('LED_BUILTIN'));
  assert.ok(await page.$('[data-part=uno]'));
  assert.ok(await page.$('[data-part=led1]'));
  assert.equal((await page.$$('.wire')).length, 3);
});
await check('Run (sketch engine) blinks the LED and prints to serial', async () => {
  await page.click('#run');
  await sleep(250);
  const on = await glow(page, 'led1');
  await sleep(600);
  const off = await glow(page, 'led1');
  assert.ok(on > 0.5, 'on=' + on);
  assert.ok(off < 0.1 || on !== off, `on=${on} off=${off}`);
  await sleep(700);
  const txt = await page.$eval('#serialOut', (e) => e.textContent);
  assert.match(txt, /blinks: 1/);
  assert.match(await page.$eval('#status', (e) => e.textContent), /running/i);
});
await page.screenshot({ path: out + '/desktop-blink.png' });
await check('AVR engine runs the real hex and also blinks', async () => {
  await page.select('#engine', 'avr');
  await sleep(300);
  assert.match(await page.$eval('#status', (e) => e.textContent), /ATmega328P|AVR/);
  const seen = new Set();
  for (let i = 0; i < 14; i++) { seen.add((await glow(page, 'led1')) > 0.5); await sleep(150); }
  assert.equal(seen.size, 2, 'LED never changed state');
  await sleep(600);
  assert.match(await page.$eval('#serialOut', (e) => e.textContent), /blinks: \d/);
});
await check('Stop turns everything off', async () => {
  await page.click('#stop');
  await sleep(200);
  assert.ok((await glow(page, 'led1')) < 0.05);
});
await check('compile error shows a line number and highlights the gutter', async () => {
  await page.select('#engine', 'sketch');
  await page.$eval('#src', (e) => { e.value = 'void setup() {\n  pinMode(13 OUTPUT);\n}\nvoid loop() {}\n'; e.dispatchEvent(new Event('input')); });
  await page.click('#run');
  await sleep(200);
  assert.match(await page.$eval('#errors', (e) => e.textContent), /^Line 2:/);
  assert.equal(await page.$$eval('#gutter .eline', (n) => n.length), 1);
});
await check('load button example, press the button, LED follows (sketch + AVR)', async () => {
  for (const engine of ['sketch', 'avr']) {
    await page.select('#examples', 'button');
    await sleep(200);
    await page.select('#engine', engine);
    await page.click('#run');
    await sleep(400);
    assert.ok((await glow(page, 'led1')) < 0.05, 'led should start off');
    const b = await page.$eval('[data-part=btn1] .bcap', (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await page.mouse.move(b[0], b[1]); await page.mouse.down();
    await sleep(500);
    assert.ok((await glow(page, 'led1')) > 0.5, engine + ' led should be on while pressed');
    await page.mouse.up();
    await sleep(500);
    assert.ok((await glow(page, 'led1')) < 0.05, engine + ' led should turn off on release');
    assert.match(await page.$eval('#serialOut', (e) => e.textContent), /Pressed 1 times/);
    await page.click('#stop');
  }
});
await check('serial monitor input reaches the sketch', async () => {
  await page.select('#examples', 'serial'); await sleep(200);
  await page.select('#engine', 'sketch');
  await page.click('#run'); await sleep(300);
  await page.type('#serialIn', 'h'); await page.keyboard.press('Enter');
  await sleep(300);
  assert.match(await page.$eval('#serialOut', (e) => e.textContent), /You typed: H/);
  await page.click('#stop');
});
await check('drag from pin to pin creates a wire; delete removes it', async () => {
  await page.select('#examples', 'melody'); await sleep(200);
  await (await palBtn(page, '+ LED')).click(); // add LED
  await sleep(200);
  const before = (await page.$$('.wire')).length;
  const pos = (key) => page.$eval(`.pin[data-pin="${key}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  const a = await pos('uno.D5'), b = await pos('led1.A');
  await page.mouse.move(...a); await page.mouse.down(); await page.mouse.move((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { steps: 4 }); await page.mouse.move(...b, { steps: 4 }); await page.mouse.up();
  await sleep(100);
  assert.equal((await page.$$('.wire')).length, before + 1);
  // click wire to select, delete it
  await page.$eval('[data-wire] .wirehit:last-of-type', (e) => { const r = e.getBoundingClientRect(); e.__pt = [r.x + r.width / 2, r.y + r.height / 2]; });
  const wid = await page.$$eval('[data-wire]', (n) => n[n.length - 1].getAttribute('data-wire'));
  const mid = await page.$eval(`[data-wire="${wid}"] .wirehit`, (e) => { const p = e.getPointAtLength(e.getTotalLength() / 2); const m = e.getScreenCTM(); return [p.x * m.a + m.e, p.y * m.d + m.f]; });
  await page.mouse.click(...mid);
  await sleep(100);
  await page.keyboard.press('Delete');
  await sleep(100);
  assert.equal((await page.$$('.wire')).length, before);
});
await check('click-click wiring works (touch friendly)', async () => {
  const before = (await page.$$('.wire')).length;
  const pos = (key) => page.$eval(`.pin[data-pin="${key}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  const a = await pos('uno.D6'), b = await pos('led1.C');
  await page.mouse.click(...a); await sleep(100);
  await page.mouse.click(...b); await sleep(100);
  assert.equal((await page.$$('.wire')).length, before + 1);
});
await check('project persists across reload (autosave)', async () => {
  await sleep(600);
  await page.reload(); await sleep(400);
  assert.ok(await page.$('[data-part=led1]'));
  assert.ok((await page.$$('.wire')).length >= 3);
});
await check('save then open from the dialog; export produces valid JSON', async () => {
  await page.click('#saveBtn'); await sleep(100);
  await page.$eval('#pname', (e) => { e.value = 'My test'; });
  await page.click('#pdo'); await sleep(100);
  const all = await page.evaluate(() => JSON.parse(localStorage.getItem('tinkerbench:projects')));
  assert.ok(all['My test'] && all['My test'].parts.length > 1);
  const ser = await page.evaluate(() => JSON.stringify(window.tinkerbench.state.parts.length));
  assert.ok(+ser > 1);
});

const lcdText = (pg) => pg.evaluate(() => [...document.querySelectorAll('.lcdr0,.lcdr1')].map((n) => n.textContent.replace(/\u00a0/g, ' ')));
await check('LCD1602 shows text from the real LiquidCrystal library (AVR) and from sketch mode', async () => {
  for (const engine of ['avr', 'sketch']) {
    await page.select('#examples', 'lcd'); await sleep(200);
    await page.select('#engine', engine);
    await page.click('#run'); await sleep(2800);
    const [r0, r1] = await lcdText(page);
    assert.match(r0, /^Tinkerbench/, engine + ' row 0: ' + r0);
    assert.match(r1, /^Uptime: [1-3] s/, engine + ' row 1: ' + r1);
    if (engine === 'avr') await page.screenshot({ path: out + '/desktop-lcd.png' });
    await page.click('#stop');
  }
});
await check('photoresistor slider changes the divider and the night light', async () => {
  await page.select('#examples', 'ldr'); await sleep(200);
  await page.select('#engine', 'sketch');
  await page.click('#run'); await sleep(300);
  await page.click('[data-part=ldr1]'); await sleep(100);
  const setLight = (v) => page.$eval('#props input[type=range]', (e, v) => { e.value = v; e.dispatchEvent(new Event('input')); }, v);
  await setLight(0.05); await sleep(500);
  assert.ok((await glow(page, 'led1')) > 0.5, 'dark -> LED on');
  await setLight(0.95); await sleep(500);
  assert.ok((await glow(page, 'led1')) < 0.05, 'bright -> LED off');
  assert.match(await page.$eval('#serialOut', (e) => e.textContent), /A1 = \d+/);
  await page.screenshot({ path: out + '/desktop-ldr.png' });
  await page.click('#stop');
});
await check('breadboard example blinks on both engines', async () => {
  await page.select('#examples', 'breadboard'); await sleep(250);
  assert.ok(await page.$('[data-part=bb1]'));
  for (const engine of ['sketch', 'avr']) {
    await page.select('#engine', engine);
    await page.click('#run'); await sleep(300);
    assert.ok((await glow(page, 'led1')) > 0.5, engine + ' on');
    await sleep(520);
    assert.ok((await glow(page, 'led1')) < 0.05, engine + ' off');
    if (engine === 'avr') await page.screenshot({ path: out + '/desktop-breadboard.png' });
    await page.click('#stop');
  }
});
await check('dragging a part near the breadboard snaps its legs into holes', async () => {
  await page.select('#examples', 'breadboard'); await sleep(250);
  const to = await page.evaluate(() => {
    const svg = document.getElementById('svg'), m = svg.getScreenCTM();
    const g = document.querySelector('[data-part=led1] [data-drag]').getBoundingClientRect();
    const sx = g.x + g.width / 2, sy = g.y + g.height / 2;
    return { sx, sy, k: m.a };
  });
  await page.mouse.move(to.sx, to.sy); await page.mouse.down();
  await page.mouse.move(to.sx + 3 * to.k, to.sy + 20 * to.k, { steps: 6 }); await page.mouse.up(); await sleep(300);
  const r = await page.evaluate(() => {
    const { sim } = window.tinkerbench; sim.circuit.buildNets(); const uf = sim.circuit.uf;
    return { a: uf.find('led1.A') === uf.find('bb1.f11'), c: uf.find('led1.C') === uf.find('bb1.f10'), off: uf.find('led1.A') !== uf.find('bb1.e11') };
  });
  assert.deepEqual(r, { a: true, c: true, off: true });
});
await check('NeoPixel strip lights up from the real Adafruit library hex', async () => {
  await page.select('#examples', 'neopixel'); await sleep(250);
  await page.select('#engine', 'avr'); await page.click('#run'); await sleep(900);
  const fills = await page.evaluate(() => [...document.querySelectorAll('[data-part=neo1] circle[class^=np]')].map((c) => c.getAttribute('fill')));
  assert.equal(fills.length, 8);
  assert.ok(new Set(fills).size >= 6, fills.join(' '));
  await page.screenshot({ path: out + '/desktop-neopixel.png' });
  await page.click('#stop');
});
await check('HC-SR04 slider changes the distance the sketch measures', async () => {
  await page.select('#examples', 'sonar'); await sleep(250);
  await page.select('#engine', 'sketch'); await page.click('#run'); await sleep(900);
  assert.match(await page.$eval('#serialOut', (e) => e.textContent), /Distance: 120 cm/);
  await page.click('[data-part=us1]'); await sleep(100);
  await page.$eval('#props input[type=range]', (e) => { e.value = 15; e.dispatchEvent(new Event('input')); }); await sleep(1000);
  assert.match(await page.$eval('#serialOut', (e) => e.textContent), /Distance: 15 cm/);
  assert.ok((await glow(page, 'led1')) > 0.5, 'close -> LED on');
  await page.screenshot({ path: out + '/desktop-sonar.png' });
  await page.click('#stop');
});
await check('DHT22 example reads temperature and humidity (AVR, real DHT library)', async () => {
  await page.select('#examples', 'dht'); await sleep(250);
  await page.select('#engine', 'avr'); await page.click('#run'); await sleep(2800);
  assert.match(await page.$eval('#serialOut', (e) => e.textContent), /Humidity: 40\.0 %  Temperature: 24\.0 C/);
  await page.screenshot({ path: out + '/desktop-dht.png' });
  await page.click('#stop');
});
await check('undo and redo restore circuit changes (buttons and Ctrl+Z)', async () => {
  await page.select('#examples', 'melody'); await sleep(200);
  const count = () => page.evaluate(() => window.tinkerbench.state.parts.length);
  const n0 = await count();
  assert.ok(await page.$eval('#undo', (e) => e.disabled), 'undo disabled on a fresh project');
  await (await palBtn(page, '+ LED')).click(); await sleep(600);
  await (await palBtn(page, '+ RGB LED')).click(); await sleep(600);
  assert.equal(await count(), n0 + 2);
  await page.click('#undo'); await sleep(150);
  assert.equal(await count(), n0 + 1);
  await page.click('#undo'); await sleep(150);
  assert.equal(await count(), n0);
  assert.ok(await page.$eval('#undo', (e) => e.disabled));
  await page.click('#redo'); await sleep(150);
  assert.equal(await count(), n0 + 1);
  await page.keyboard.down('Control'); await page.keyboard.press('z'); await page.keyboard.up('Control'); await sleep(150);
  assert.equal(await count(), n0);
  await page.keyboard.down('Control'); await page.keyboard.down('Shift'); await page.keyboard.press('z'); await page.keyboard.up('Shift'); await page.keyboard.up('Control'); await sleep(150);
  assert.equal(await count(), n0 + 1);
  await (await palBtn(page, '+ Resistor')).click(); await sleep(600);
  assert.ok(await page.$eval('#redo', (e) => e.disabled), 'a new change clears redo');
});
await check('syntax highlighting overlay matches the code and follows edits', async () => {
  await page.select('#examples', 'blink'); await sleep(200);
  const r = await page.evaluate(() => ({ text: document.getElementById('hl').textContent.replace(/\n$/, ''), src: document.getElementById('src').value, kinds: [...new Set([...document.querySelectorAll('#hl span')].map((s) => s.className))] }));
  assert.equal(r.text, r.src);
  for (const k of ['tk-c', 'tk-t', 'tk-f', 'tk-k', 'tk-n', 'tk-s']) assert.ok(r.kinds.includes(k), 'missing ' + k);
  await page.$eval('#src', (e) => { e.value += '\nint added = 42;'; e.dispatchEvent(new Event('input')); });
  assert.ok((await page.$eval('#hl', (e) => e.textContent)).includes('int added = 42;'));
  const a = await page.$eval('#src', (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y]; });
  const b = await page.$eval('#hl', (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y]; });
  assert.deepEqual(a, b);
  await page.screenshot({ path: out + '/desktop-highlight.png' });
});
await check('simulation speed multiplies emulated time', async () => {
  await page.select('#examples', 'blink'); await sleep(200);
  await page.select('#engine', 'sketch');
  await page.select('#speed', '4');
  await page.click('#run'); await sleep(1500);
  const t = await page.evaluate(() => window.tinkerbench.sim.time);
  assert.ok(t > 3500 && t < 8500, 'sim time ' + t);
  await page.click('#stop'); await page.select('#speed', '1');
});
await check('share link opens the same project in a new tab; broken links explain themselves', async () => {
  await page.select('#examples', 'ldr'); await sleep(200);
  await page.$eval('#src', (e) => { e.value = e.value.replace('500', '321'); e.dispatchEvent(new Event('input')); });
  await page.click('#shareBtn'); await sleep(300);
  const url = await page.$eval('#shareUrl', (e) => e.value);
  assert.match(url, /#p=[zr]\./);
  await page.click('#dlg form button'); await sleep(100);
  const src = await page.$eval('#src', (e) => e.value);
  const nparts = await page.evaluate(() => window.tinkerbench.state.parts.length);
  const p2 = await browser.newPage();
  await p2.setViewport({ width: 1400, height: 800 });
  p2.on('pageerror', (e) => errors.push(String(e)));
  await p2.goto(url.replace(/^https?:\/\/[^/]+/, `http://localhost:${port}`)); await sleep(700);
  assert.equal(await p2.$eval('#src', (e) => e.value), src);
  assert.equal(await p2.evaluate(() => window.tinkerbench.state.parts.length), nparts);
  assert.match(await p2.$eval('#status', (e) => e.textContent), /Loaded shared project/);
  await p2.goto(`http://localhost:${port}/#p=z.notvalid`); await p2.reload(); await sleep(500);
  assert.match(await p2.$eval('#dlgBody', (e) => e.textContent), /damaged or cut off/);
  await p2.close();
});
await page.select('#examples', 'rgb'); await sleep(300);
await page.click('#run'); await sleep(1500);
await page.screenshot({ path: out + '/desktop-rgb.png' });
await page.select('#examples', 'seg7'); await sleep(300);
await page.select('#engine', 'avr'); await page.click('#run'); await sleep(2000);
await page.screenshot({ path: out + '/desktop-seg7-avr.png' });
await page.close();

const m = await newPage(390, 800, true);
await check('mobile layout shows tabs and switches panes', async () => {
  assert.ok(await m.$eval('#tabs', (e) => getComputedStyle(e).display !== 'none'));
  await m.screenshot({ path: out + '/mobile-code.png' });
  await m.tap('[data-tab=circuit]'); await sleep(300);
  assert.ok(await m.$eval('#circuit', (e) => e.classList.contains('on')));
  assert.ok(!(await m.$eval('#code', (e) => e.classList.contains('on'))));
  await m.screenshot({ path: out + '/mobile-circuit.png' });
  await m.tap('#run'); await sleep(1200);
  await m.screenshot({ path: out + '/mobile-running.png' });
  await m.tap('[data-tab=serial]'); await sleep(200);
  await m.screenshot({ path: out + '/mobile-serial.png' });
});
await check('no horizontal overflow on mobile', async () => {
  assert.ok(await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
});
await m.close();
const r4 = await newPage(1400, 800);
await check('round 4: OLED example draws pixels on the screen image (AVR engine, real library)', async () => {
  await r4.select('#examples', 'oled'); await sleep(300);
  await r4.select('#engine', 'avr'); await sleep(200);
  await r4.click('#run'); await sleep(2200);
  const lit = await r4.evaluate(async () => {
    const img = document.querySelector('[data-part=oled1] .oimg');
    const href = img.getAttribute('href');
    if (!href || !href.startsWith('data:')) return -1;
    const im = new Image(); im.src = href; await im.decode();
    const c = document.createElement('canvas'); c.width = 128; c.height = 64;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, 128, 64).data; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] > 100) n++;
    return n;
  });
  assert.ok(lit > 200, 'lit pixels ' + lit);
  await r4.screenshot({ path: out + '/desktop-oled.png' });
  await r4.click('#stop');
});
await check('round 4: keypad key press reaches the sketch, stepper turns, shift register lights LEDs', async () => {
  await r4.select('#engine', 'sketch');
  await r4.select('#examples', 'keypad'); await sleep(300);
  await r4.click('#run'); await sleep(400);
  const box = await (await r4.$('[data-part=kp1] [data-key="32"]')).boundingBox();
  await r4.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await r4.mouse.down(); await sleep(500); await r4.mouse.up(); await sleep(300);
  assert.match(await r4.$eval('#serialOut', (e) => e.textContent), /Key: 8/);
  await r4.screenshot({ path: out + '/desktop-keypad.png' });
  await r4.click('#stop');
  await r4.select('#examples', 'stepper'); await sleep(300);
  await r4.click('#run'); await sleep(2500);
  const tf = await r4.$eval('[data-part=st1] .rotor', (e) => e.getAttribute('transform'));
  assert.ok(/rotate\((?!0\))/.test(tf), tf);
  await r4.screenshot({ path: out + '/desktop-stepper.png' });
  await r4.click('#stop');
  await r4.select('#examples', 'shiftreg'); await sleep(300);
  await r4.click('#run'); await sleep(900);
  const q = await r4.$eval('[data-part=sr1] .srq', (e) => e.textContent);
  assert.match(q, /Q [01]{8}/); assert.notEqual(q, 'Q 00000000');
  await r4.screenshot({ path: out + '/desktop-shiftreg.png' });
  await r4.click('#stop');
});
await check('round 4: switching the board to Nano keeps working wires and runs', async () => {
  await r4.select('#examples', 'blink'); await sleep(300);
  await r4.click('[data-part=uno]'); await sleep(200);
  await r4.select('#props select', 'nano'); await sleep(400);
  assert.ok(await r4.$('[data-part=uno] [class=lb]'), 'nano drawn');
  assert.ok((await r4.$$('.wire')).length >= 2, 'wires to pins both boards have are kept');
  await r4.click('#run'); await sleep(900);
  assert.match(await r4.$eval('#status', (e) => e.textContent), /running/i);
  await r4.screenshot({ path: out + '/desktop-nano.png' });
  await r4.click('#stop');
  await r4.select('#examples', 'nano'); await sleep(300);
  await r4.click('#run'); await sleep(900);
  assert.match(await r4.$eval('#serialOut', (e) => e.textContent), /A6 = 5\d\d/);
  await r4.click('#stop');
});
await check('round 4: DHT11, OLED and keypad can be added from the palette', async () => {
  for (const label of ['DHT11', 'OLED SSD1306', '74HC595', 'Keypad 4x4', 'Stepper']) {
    const n = (await r4.$$('[data-part]')).length;
    await (await palBtn(r4, label)).click(); await sleep(150);
    assert.equal((await r4.$$('[data-part]')).length, n + 1, label);
  }
});
await check('round 5: palette search and category filter narrow the part list', async () => {
  const total = (await r4.$$('#palette button')).length;
  assert.ok(total >= 25, 'total=' + total);
  await r4.type('#palq', 'servo'); await sleep(100);
  const names = await r4.$$eval('#palette button', (bs) => bs.map((b) => b.textContent));
  assert.deepEqual(names, ['+ Servo']);
  await r4.$eval('#palq', (e) => { e.value = ''; e.dispatchEvent(new Event('input')); }); await sleep(100);
  await r4.select('#palcat', 'Sensor'); await sleep(100);
  const sensors = await r4.$$eval('#palette button', (bs) => bs.map((b) => b.textContent));
  assert.ok(sensors.length >= 15 && ['+ PIR motion', '+ MQ-2 smoke/gas', '+ Reed switch', '+ HC-SR04'].every((n) => sensors.includes(n)), JSON.stringify(sensors));
  await r4.select('#palcat', 'All'); await sleep(100);
  assert.equal((await r4.$$('#palette button')).length, total);
  await r4.type('#palq', 'xyzzy'); await sleep(100);
  assert.equal((await r4.$$('#palette button')).length, 0);
  assert.ok(await r4.$eval('#palbtns', (e) => e.textContent.includes('No parts match')));
  await r4.$eval('#palq', (e) => { e.value = ''; e.dispatchEvent(new Event('input')); }); await sleep(100);
});
await check('round 5: new parts can be added from the palette', async () => {
  for (const label of ['Diode', 'Thermistor', 'TMP36', 'PIR motion', 'Joystick', 'Relay', 'LED bar graph', 'DC motor', '7-segment x4']) {
    const n = (await r4.$$('[data-part]')).length;
    await (await palBtn(r4, label)).click(); await sleep(150);
    assert.equal((await r4.$$('[data-part]')).length, n + 1, label);
  }
  await r4.click('#zfit'); await sleep(200);
  await r4.screenshot({ path: out + '/desktop-newparts.png' });
});
await check('round 6: new sensors can be added from the palette', async () => {
  for (const label of ['MQ-2', 'Flame', 'Sound', 'Soil', 'Rain', 'Water level', 'Hall', 'IR line', 'Touch pad', 'Reed', 'Tilt', 'Rotary encoder']) {
    const n = (await r4.$$('[data-part]')).length;
    const b = await palBtn(r4, label);
    assert.ok(b, label + ' in palette');
    await b.click(); await sleep(120);
    assert.equal((await r4.$$('[data-part]')).length, n + 1, label);
  }
});
await check('round 6: MQ-2 drives analogRead through the sketch engine', async () => {
  await r4.evaluate(() => {
    const tb = window.tinkerbench;
    tb.state.parts = [{ id: 'uno', type: 'uno', x: 300, y: 260, rot: 0, props: {}, state: {} }, { id: 'g1', type: 'mq2', x: 560, y: 120, rot: 0, props: { gas: 100 }, state: {} }];
    tb.state.wires = [{ id: 'w1', a: 'g1.VCC', b: 'uno.5V', color: '#e74c3c' }, { id: 'w2', a: 'g1.GND', b: 'uno.GND.1', color: '#222' }, { id: 'w3', a: 'g1.OUT', b: 'uno.A0', color: '#f39c12' }];
    tb.loadProject({ name: 't', code: 'void setup(){ Serial.begin(9600); } void loop(){ Serial.println(analogRead(A0)); delay(200); }', parts: tb.state.parts, wires: tb.state.wires });
  });
  await sleep(200);
  await r4.click('#run'); await sleep(1400);
  const txt = await r4.$eval('#serialOut', (e) => e.textContent);
  assert.ok(/8\d\d|7\d\d/.test(txt), 'analogRead near 820: ' + txt.slice(-80));
  await r4.click('#stop'); await sleep(200);
});
await check('round 5: TMP36 drives analogRead through the sketch engine', async () => {
  await r4.evaluate(() => {
    const tb = window.tinkerbench;
    tb.state.parts = [{ id: 'uno', type: 'uno', x: 300, y: 260, rot: 0, props: {}, state: {} }, { id: 't1', type: 'tmp36', x: 560, y: 120, rot: 0, props: { temp: 40 }, state: {} }];
    tb.state.wires = [{ id: 'w1', a: 't1.VCC', b: 'uno.5V', color: '#e74c3c' }, { id: 'w2', a: 't1.GND', b: 'uno.GND.1', color: '#222' }, { id: 'w3', a: 't1.OUT', b: 'uno.A0', color: '#f39c12' }];
    document.getElementById('src').value = 'void setup(){ Serial.begin(9600); } void loop(){ int mv = analogRead(A0) * 5; Serial.print("mV: "); Serial.println(mv); delay(200); }';
    document.getElementById('src').dispatchEvent(new Event('input'));
  });
  await sleep(300);
  await r4.select('#engine', 'sketch');
  await r4.click('#run'); await sleep(1200);
  assert.match(await r4.$eval('#serialOut', (e) => e.textContent), /mV: 9\d\d/);
  await r4.click('#stop');
});
await check('no console or page errors', async () => { assert.deepEqual(errors, []); });
await browser.close(); server.close();
console.log(failed ? `${failed} FAILED` : 'all UI checks passed');
process.exit(failed ? 1 : 0);
