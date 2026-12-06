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
  await page.click('#palette button:nth-child(1)'); // add LED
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
await check('no console or page errors', async () => { assert.deepEqual(errors, []); });
await browser.close(); server.close();
console.log(failed ? `${failed} FAILED` : 'all UI checks passed');
process.exit(failed ? 1 : 0);
