import { Sim } from './sim.js';
import { PART_TYPES, pinAbs, autoLinks, isBoard } from './parts.js';
import { drawPart, ledColor, SVG_DEFS } from './draw.js';
import { EXAMPLES } from './examples.js';
import { parseHex } from './avr.js';
import { OUTPUT } from './board.js';
import { highlight } from './highlight.js';
import { encodeShare, decodeShare, MAX_LINK } from './share.js';

const $ = (id) => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const sim = new Sim();

// ------------------------------------------------------------ state
const UNO = () => ({ id: 'uno', type: 'uno', x: 300, y: 260, rot: 0, props: {} });
let state = { name: 'Untitled', code: '', hex: null, engine: 'sketch', exampleId: null, parts: [UNO()], wires: [] };
let selected = null;          // {kind:'part'|'wire', id}
let pending = null;           // pin key waiting for a second click
let view = { x: 120, y: 0, w: 700, h: 560 };
const WIRE_COLORS = ['#e74c3c', '#f39c12', '#f1c40f', '#27ae60', '#2e86de', '#8e44ad', '#ecf0f1', '#222222'];
let wireColor = '#2e86de';
let lastWireColor = null;

const clone = (o) => JSON.parse(JSON.stringify(o));
const nextId = (type) => { let n = 1; while (state.parts.some((p) => p.id === type + n)) n++; return type + n; };
const partById = (id) => state.parts.find((p) => p.id === id);

function syncSim() {
  state.parts.forEach((p) => { p.state = p.state || {}; });
  sim.setCircuit(state.parts, state.wires);
}

// ------------------------------------------------------------ serial monitor
let serialBuf = '';
function serialAppend(s) {
  serialBuf += s.replace(/\r/g, '');
  if (serialBuf.length > 30000) serialBuf = serialBuf.slice(-20000);
  const el = $('serialOut');
  const stick = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
  el.textContent = serialBuf;
  if (stick) el.scrollTop = el.scrollHeight;
  badgeSerial();
}
function badgeSerial() {
  const b = document.querySelector('[data-tab=serial]');
  if (b && !$('serial').classList.contains('on') && serialBuf) b.textContent = 'Serial \u2022';
}
sim.onSerial = serialAppend;

// ------------------------------------------------------------ editor
function updateGutter(errLine) {
  const n = $('src').value.split('\n').length;
  let h = '';
  for (let i = 1; i <= n; i++) h += i === errLine ? `<span class="eline">${i}</span>\n` : i + '\n';
  $('gutter').innerHTML = h;
  $('gutter').scrollTop = $('src').scrollTop;
  $('hl').innerHTML = highlight($('src').value) + '\n';
  $('hl').scrollTop = $('src').scrollTop; $('hl').scrollLeft = $('src').scrollLeft;
}
$('src').addEventListener('input', () => { state.code = $('src').value; updateGutter(); scheduleAutosave(); updateHexLabel(); });
$('src').addEventListener('scroll', () => { $('gutter').scrollTop = $('src').scrollTop; $('hl').scrollTop = $('src').scrollTop; $('hl').scrollLeft = $('src').scrollLeft; });
$('src').addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const t = e.target, s = t.selectionStart;
    t.value = t.value.slice(0, s) + '  ' + t.value.slice(t.selectionEnd);
    t.selectionStart = t.selectionEnd = s + 2;
    t.dispatchEvent(new Event('input'));
  }
  if (e.key === 'Enter') { // keep indentation
    const t = e.target, s = t.selectionStart;
    const line = t.value.slice(0, s).split('\n').pop();
    const ind = /^\s*/.exec(line)[0] + (/\{\s*$/.test(line) ? '  ' : '');
    e.preventDefault();
    t.value = t.value.slice(0, s) + '\n' + ind + t.value.slice(t.selectionEnd);
    t.selectionStart = t.selectionEnd = s + 1 + ind.length;
    t.dispatchEvent(new Event('input'));
  }
});
function updateHexLabel() {
  const ex = EXAMPLES.find((e) => e.id === state.exampleId);
  const changed = ex && ex.code !== state.code;
  $('hexLabel').textContent = state.hex ? (changed ? 'hex loaded (does not match edited code)' : 'hex loaded') : 'no hex';
  $('engine').querySelector('[value=avr]').disabled = !state.hex;
}

// ------------------------------------------------------------ circuit rendering
const svg = $('svg');
let layers = {};
let partEls = new Map();

function setView() { svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`); }
function fit() {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const p of state.parts) {
    const bb = p.type === 'bb';
    const nano = p.type === 'nano', brd = isBoard(p);
    const w = p.type === 'uno' ? 270 : nano ? 250 : bb ? 400 : p.type === 'lcd1602' || p.type === 'seg4' ? 230 : p.type === 'ledbar' ? 170 : 130, h = p.type === 'uno' ? 180 : nano ? 80 : bb ? 230 : 60;
    const ox = brd ? 0 : bb ? -200 : -w / 2 - 10, oy = brd ? 0 : bb ? -100 : -50;
    x0 = Math.min(x0, p.x + ox - 10); y0 = Math.min(y0, p.y + oy - 10); x1 = Math.max(x1, p.x + ox + w + 30); y1 = Math.max(y1, p.y + oy + h + 80);
  }
  const r = svg.getBoundingClientRect(), asp = (r.width || 700) / (r.height || 500);
  let w = x1 - x0, h = y1 - y0;
  if (w / h < asp) w = h * asp; else h = w / asp;
  view = { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w, h };
  setView();
}

function dirOf(p, name) {
  const loc = PART_TYPES[p.type].pins.find((q) => q.n === name);
  let d;
  if (isBoard(p)) d = loc.side === 'top' ? [0, -1] : [0, 1];
  else if (p.type === 'sr595') d = [0, loc.y < 12 ? -1 : 1];
  else if (p.type === 'vcc') d = [0, -1];
  else if (p.type === 'bb') d = [0, loc.y < 12 ? -1 : 1];
  else if (Math.abs(loc.y) < 12) d = [Math.sign(loc.x) || 1, 0];
  else d = [0, Math.sign(loc.y) || 1];
  const r = ((p.rot || 0) % 360 + 360) % 360;
  for (let i = 0; i < r / 90; i++) d = [-d[1], d[0]];
  return d;
}
function wirePath(w) {
  const [pa, na] = w.a.split('.', 2).length ? splitKey(w.a) : [];
  const [pb, nb] = splitKey(w.b);
  const A = partById(pa), B = partById(pb);
  if (!A || !B) return '';
  const a = pinAbs(A, na), b = pinAbs(B, nb);
  if (!a || !b) return '';
  const da = dirOf(A, na), db = dirOf(B, nb);
  const k = Math.max(30, Math.min(80, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2));
  return `M${a[0]} ${a[1]} C${a[0] + da[0] * k} ${a[1] + da[1] * k} ${b[0] + db[0] * k} ${b[1] + db[1] * k} ${b[0]} ${b[1]}`;
}
function splitKey(key) { const i = key.indexOf('.'); return [key.slice(0, i), key.slice(i + 1)]; }

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

function render() {
  svg.innerHTML = SVG_DEFS;
  layers = { hits: el('g', {}, svg), parts: el('g', {}, svg), wires: el('g', {}, svg), pins: el('g', {}, svg), over: el('g', {}, svg) };
  partEls = new Map();
  for (const p of drawOrder()) {
    const g = el('g', { 'data-part': p.id, transform: `translate(${p.x} ${p.y}) rotate(${isBoard(p) ? 0 : p.rot || 0})` }, layers.parts);
    g.innerHTML = drawPart(p);
    partEls.set(p.id, g);
  }
  renderWires();
  renderPins();
  renderSelection();
  renderProps();
  updateLive();
}
function renderWires() {
  layers.wires.innerHTML = '';
  layers.hits.innerHTML = '';
  for (const w of state.wires) {
    const d = wirePath(w);
    if (!d) continue;
    el('path', { d, class: 'wire' + (selected && selected.kind === 'wire' && selected.id === w.id ? ' sel' : ''), stroke: w.color || '#2e86de' }, layers.wires);
    const g = el('g', { 'data-wire': w.id }, layers.hits);
    el('path', { d, class: 'wirehit' }, g);
  }
}
const drawOrder = () => [...state.parts.filter((p) => p.type === 'bb'), ...state.parts.filter((p) => p.type !== 'bb')];
function renderPins() {
  layers.pins.innerHTML = '';
  for (const p of drawOrder()) {
    const small = p.type === 'bb';
    for (const q of PART_TYPES[p.type].pins) {
      const [x, y] = pinAbs(p, q.n);
      const key = p.id + '.' + q.n;
      const hot = pending === key;
      el('circle', { cx: x, cy: y, r: small ? 2.5 : 4, class: 'pin' + (hot ? ' hot' : '') + (small ? ' bbpin' : ''), 'data-pin': key }, layers.pins);
      el('circle', { cx: x, cy: y, r: small ? 5 : 9, class: 'pinhit', 'data-pin': key }, layers.pins);
      if (!small && !isBoard(p) && q.label && PART_TYPES[p.type].pins.length > 1 && p.type !== 'seg7') {
        const [dx, dy] = dirOf(p, q.n);
        const t = el('text', { x: x + dx * 9, y: y + dy * 9 + 2, class: 'pinlbl', 'font-size': 6 }, layers.pins);
        t.textContent = q.label;
        t.style.fill = '#9fb0c0';
      }
    }
  }
}
function renderSelection() {
  layers.over.innerHTML = '';
  if (selected && selected.kind === 'part') {
    const p = partById(selected.id);
    if (!p) return;
    const g = partEls.get(p.id);
    const bb = g.getBBox();
    const r = el('rect', { class: 'sel-frame', x: bb.x - 4, y: bb.y - 4, width: bb.width + 8, height: bb.height + 8, transform: g.getAttribute('transform') }, layers.over);
    r.setAttribute('rx', 4);
  }
}

// ------------------------------------------------------------ live visuals
let audio = null, osc = null, soundOn = false;
function updateLive() {
  if (!sim.circuit.result || sim.board.dirty) sim.solve();
  for (const p of state.parts) {
    const g = partEls.get(p.id);
    if (!g) continue;
    const q = (s) => g.querySelector(s);
    switch (p.type) {
      case 'led': { const v = sim.ledLevel(p.id); q('.lg').setAttribute('opacity', (v * 0.9).toFixed(2)); q('.lb').setAttribute('opacity', (v * 0.6).toFixed(2)); break; }
      case 'nano': case 'uno': { const v = sim.ledLevel('uno', 'L'); q('.lg').setAttribute('opacity', (v * 0.9).toFixed(2)); q('.lb').setAttribute('opacity', (v * 0.7).toFixed(2)); break; }
      case 'rgb': for (const c of 'RGB') { const v = sim.ledLevel(p.id, c); q('.lg' + c).setAttribute('opacity', (v * 0.8).toFixed(2)); q('.lb' + c).setAttribute('opacity', v.toFixed(2)); } break;
      case 'seg7': for (const s of 'abcdefg') q('.sg-' + s).setAttribute('fill', segFill(sim.ledLevel(p.id, s))); q('.sg-dp').setAttribute('fill', segFill(sim.ledLevel(p.id, 'dp'))); break;
      case 'button': q('.bcap').setAttribute('r', p.state.pressed ? 8 : 10); q('.bcap').setAttribute('fill', p.state.pressed ? '#a22' : '#d33'); break;
      case 'servo': { const a = sim.running ? sim.servoAngle(p.id + '.PWM') : null; if (a !== null) q('.horn').setAttribute('transform', `translate(-20 0) rotate(${a - 180})`); break; }
      case 'lcd1602': {
        const l = sim.lcds.get(p.id), rows = l ? l.text() : ['', ''];
        ['0', '1'].forEach((r) => { const t = (rows[+r] || '').padEnd(16, ' ').replace(/ /g, '\u00a0'); const n = q('.lcdr' + r); if (n.textContent !== t) n.textContent = t; });
        break;
      }
      case 'neo': {
        const rec = sim.neos.get(p.id), on = rec && sim.powered(p, 3) ? rec.pixels : [];
        const n = Math.max(1, Math.min(16, +p.props.n || 8));
        for (let i = 0; i < n; i++) {
          const c = on[i] || [0, 0, 0], m = Math.max(c[0], c[1], c[2]);
          const f = m ? 255 / m : 0;
          q('.np' + i).setAttribute('fill', m ? `rgb(${Math.round(Math.max(c[0], 30 + c[0] * 0.9))},${Math.round(Math.max(c[1], 30 + c[1] * 0.9))},${Math.round(Math.max(c[2], 30 + c[2] * 0.9))})` : '#222');
          const gl = q('.ng' + i); gl.setAttribute('fill', `rgb(${Math.round(c[0] * f)},${Math.round(c[1] * f)},${Math.round(c[2] * f)})`); gl.setAttribute('opacity', (m / 255 * 0.8).toFixed(2));
        }
        break;
      }
      case 'keypad': for (const k of g.querySelectorAll('[data-key]')) k.setAttribute('opacity', p.state.keys && p.state.keys[k.getAttribute('data-key')] ? 0.55 : 1); break;
      case 'stepper': { const r = sim.steppers.get(p.id); const rot = q('.rotor'); if (rot) rot.setAttribute('transform', `rotate(${r ? r.dec.degrees % 360 : 0})`); const tx = q('.stdeg'); if (tx) tx.textContent = r ? Math.round(r.dec.degrees) + ' deg' : ''; break; }
      case 'sr595': { const st = p.state || {}; const t = q('.srq'); if (t) t.textContent = 'Q ' + ((st.q || 0).toString(2).padStart(8, '0')); break; }
      case 'oled': oledPaint(p, q('.oimg')); break;
      case 'buzzer': { const f = sim.running ? sim.freqOn(p.id + '.1') : 0; q('.bw').setAttribute('opacity', f > 20 ? 0.9 : 0); p.state.freq = f; break; }
      case 'relay': {
        const on = sim.running && p.state && p.state.on;
        const arm = q('.arm'); if (arm) { arm.setAttribute('x2', on ? 4 : -4); arm.setAttribute('y2', on ? 4 : -10); }
        const led = q('.rled'); if (led) led.setAttribute('opacity', on ? 1 : 0.15);
        const nm = q('.partname'); if (nm) { const t = p.id + (sim.running ? (on ? ' on' : ' off') : ''); if (nm.textContent !== t) nm.textContent = t; }
        break;
      }
      case 'dcmotor': {
        const sp = sim.running ? +(p.state.speed || 0) : 0;
        p.state.angle = ((p.state.angle || 0) + sp * 14 + 360) % 360;
        const rot = q('.mrot'); if (rot) rot.setAttribute('transform', `rotate(${p.state.angle})`);
        break;
      }
      case 'seg4': for (let j = 1; j <= 4; j++) { for (const s of 'abcdefg') q('.sg-' + s + j).setAttribute('fill', segFill(sim.ledLevel(p.id, s + j))); q('.sg-dp' + j).setAttribute('fill', segFill(sim.ledLevel(p.id, 'dp' + j))); } break;
      case 'ledbar': for (let i = 1; i <= 10; i++) q('.lbw' + i).setAttribute('fill', barFill(sim.ledLevel(p.id, 'L' + i))); break;
      case 'joystick': { const st = q('.stick'); if (st) st.setAttribute('transform', `translate(${((p.props.x == null ? 0.5 : +p.props.x) - 0.5) * 12} ${((p.props.y == null ? 0.5 : +p.props.y) - 0.5) * 12})`); break; }
      case 'pir': { const l = q('.pled'); if (l) l.setAttribute('opacity', p.props.motion ? 1 : 0.15); break; }
      case 'flame': { const l = q('.fled'); if (l) l.setAttribute('opacity', p.props.flame ? 1 : 0.15); break; }
      case 'irtrack': { const l = q('.iled'); if (l) l.setAttribute('opacity', p.props.object ? 1 : 0.15); break; }
      case 'touch': { const l = q('.tled'); if (l) l.setAttribute('opacity', p.state && p.state.pressed ? 1 : 0.15); break; }
      case 'ntc': case 'tmp36': break;
    }
  }
  updateSound();
}
const oledCanvas = document.createElement('canvas'); oledCanvas.width = 128; oledCanvas.height = 64;
function oledPaint(p, img) {
  const rec = sim.oleds.get(p.id);
  if (!img) return;
  const ver = rec && sim.oledWired(rec.part) ? rec.dev.version + ':' + rec.dev.on : 'off';
  if (img._ver === ver) return;
  img._ver = ver;
  const ctx = oledCanvas.getContext('2d'), id = ctx.createImageData(128, 64);
  const px = rec && ver !== 'off' ? rec.dev.pixels() : null;
  for (let i = 0; i < 8192; i++) { const on = px && px[i]; id.data[i * 4] = on ? 190 : 4; id.data[i * 4 + 1] = on ? 225 : 6; id.data[i * 4 + 2] = on ? 255 : 10; id.data[i * 4 + 3] = 255; }
  ctx.putImageData(id, 0, 0);
  img.setAttribute('href', oledCanvas.toDataURL());
}
const segFill = (v) => (v < 0.02 ? '#3a1717' : `rgb(${Math.round(58 + 197 * v)},${Math.round(23 + 40 * v)},${Math.round(23 + 40 * v)})`);
const barFill = (v) => (v < 0.02 ? '#33151a' : `rgb(${Math.round(51 + 204 * v)},${Math.round(21 + 50 * v)},${Math.round(26 + 40 * v)})`);
function updateSound() {
  let f = 0;
  if (soundOn && sim.running) for (const p of state.parts) if (p.type === 'buzzer' && p.state.freq > f) f = p.state.freq;
  if (!audio) return;
  if (f > 20 && f < 20000) {
    if (!osc) { osc = audio.createOscillator(); const g = audio.createGain(); g.gain.value = 0.04; osc.type = 'square'; osc.connect(g); g.connect(audio.destination); osc.start(); }
    osc.frequency.value = f;
  } else if (osc) { osc.stop(); osc = null; }
}
$('sound').addEventListener('click', () => {
  soundOn = !soundOn;
  if (soundOn && !audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; } }
  if (audio && audio.state === 'suspended') audio.resume();
  $('sound').innerHTML = soundOn ? '&#128266; Sound on' : '&#128263; Sound off';
});

// ------------------------------------------------------------ properties panel
function renderProps() {
  const P = $('props');
  P.innerHTML = '';
  const add = (html) => { const d = document.createElement('span'); d.innerHTML = html; P.appendChild(d); return d; };
  if (!selected) { P.innerHTML = '<span class="muted">Select a part or wire to edit it. Tap a part button above to add one.</span>'; return; }
  if (selected.kind === 'wire') {
    const w = state.wires.find((x) => x.id === selected.id);
    if (!w) return;
    add('<b>Wire</b>');
    WIRE_COLORS.forEach((c) => { const b = document.createElement('button'); b.className = 'swatch' + (w.color === c ? ' on' : ''); b.style.background = c; b.title = c; b.onclick = () => { w.color = c; wireColor = c; schedule(); render(); }; P.appendChild(b); });
    const d = document.createElement('button'); d.textContent = 'Delete'; d.onclick = deleteSelected; P.appendChild(d);
    return;
  }
  const p = partById(selected.id);
  if (!p) return;
  add(`<b>${PART_TYPES[p.type].name}</b> <span class="muted">${p.id}</span>`);
  const ctl = (html, onInput) => { const d = add(html); const i = d.querySelector('input,select'); if (i) i.addEventListener('input', () => onInput(i)); return d; };
  if (p.type === 'led') {
    PART_TYPES.led.colors.forEach((c) => { const b = document.createElement('button'); b.className = 'swatch' + (p.props.color === c ? ' on' : ''); b.style.background = ledColor(c); b.title = c; b.onclick = () => { p.props.color = c; schedule(); render(); }; P.appendChild(b); });
  }
  if (p.type === 'resistor') ctl(`<label>Ohms <input type="number" min="1" step="1" value="${p.props.ohms}"></label>`, (i) => { p.props.ohms = Math.max(1, +i.value || 1); sim.touch(); schedule(); const g = partEls.get(p.id); g.innerHTML = drawPart(p); updateLive(); });
  if (p.type === 'pot') ctl(`<label>Position <input type="range" min="0" max="1" step="0.005" value="${p.props.pos}"></label>`, (i) => { setPot(p, +i.value); });
  if (p.type === 'ldr') {
    const lab = add(`<label>Light <input type="range" min="0" max="1" step="0.01" value="${((Math.log10(+p.props.lux || 1) + 1) / 4).toFixed(2)}"></label> <span class="muted lux">${p.props.lux} lux</span>`);
    lab.querySelector('input').addEventListener('input', (e) => { p.props.lux = Math.round(Math.pow(10, +e.target.value * 4 - 1) * 10) / 10; lab.querySelector('.lux').textContent = p.props.lux + ' lux'; sim.touch(); schedule(); });
  }
  if (p.type === 'ntc') {
    const lab = add(`<label>Temperature <input type="range" min="-20" max="120" step="1" value="${p.props.temp}"></label> <span class="muted tv">${p.props.temp} &deg;C</span>`);
    lab.querySelector('input').addEventListener('input', (e) => { p.props.temp = +e.target.value; lab.querySelector('.tv').innerHTML = p.props.temp + ' &deg;C'; sim.touch(); schedule(); });
    lab.querySelector('input').addEventListener('change', () => { const g = partEls.get(p.id); if (g) { g.innerHTML = drawPart(p); updateLive(); } });
  }
  if (p.type === 'tmp36') {
    const lab = add(`<label>Temperature <input type="range" min="-40" max="125" step="0.5" value="${p.props.temp}"></label> <span class="muted tv">${p.props.temp} &deg;C</span>`);
    lab.querySelector('input').addEventListener('input', (e) => { p.props.temp = +e.target.value; lab.querySelector('.tv').innerHTML = p.props.temp + ' &deg;C'; sim.touch(); schedule(); });
    lab.querySelector('input').addEventListener('change', () => { const g = partEls.get(p.id); if (g) { g.innerHTML = drawPart(p); updateLive(); } });
  }
  if (p.type === 'pir') ctl(`<label><input type="checkbox" ${p.props.motion ? 'checked' : ''}> Motion detected</label>`, (i) => { p.props.motion = i.checked; sim.touch(); schedule(); const g = partEls.get(p.id); if (g) { g.innerHTML = drawPart(p); updateLive(); } });
  const sensorSlider = (key, label, min, max, step, unit) => {
    const lab = add(`<label>${label} <input type="range" min="${min}" max="${max}" step="${step}" value="${p.props[key]}"></label> <span class="muted tv">${p.props[key]}${unit}</span>`);
    lab.querySelector('input').addEventListener('input', (e) => { p.props[key] = +e.target.value; lab.querySelector('.tv').textContent = p.props[key] + unit; sim.touch(); schedule(); });
  };
  const sensorCheck = (key, label) => ctl(`<label><input type="checkbox" ${p.props[key] ? 'checked' : ''}> ${label}</label>`, (i) => { p.props[key] = i.checked; sim.touch(); schedule(); const g = partEls.get(p.id); if (g) { g.innerHTML = drawPart(p); updateLive(); } });
  if (p.type === 'mq2') { sensorSlider('gas', 'Smoke/gas', 0, 100, 1, '%'); add(`<span class="muted">Analog out on AO: 0.5 V clean air to 4 V full scale.</span>`); }
  if (p.type === 'sound') { sensorSlider('level', 'Sound level', 0, 100, 1, '%'); add(`<span class="muted">Analog out on AO.</span>`); }
  if (p.type === 'soil') { sensorSlider('wet', 'Soil wetness', 0, 100, 1, '%'); add(`<span class="muted">Analog out on AO: dry soil reads high, wet soil reads low.</span>`); }
  if (p.type === 'rain') { sensorSlider('rain', 'Rain', 0, 100, 1, '%'); add(`<span class="muted">Analog out on AO: dry reads high, wet reads low.</span>`); }
  if (p.type === 'water') { sensorSlider('level', 'Water level', 0, 100, 1, '%'); add(`<span class="muted">Analog out on S.</span>`); }
  if (p.type === 'hall') { sensorSlider('field', 'Magnetic field', -100, 100, 1, ''); add(`<span class="muted">Analog out: 2.5 V with no field, +/- 2 V with poles.</span>`); }
  if (p.type === 'flame') { sensorCheck('flame', 'Flame in view'); add(`<span class="muted">Digital out on DO, LOW when flame detected (like the real module).</span>`); }
  if (p.type === 'irtrack') { sensorCheck('object', 'Object / black line'); add(`<span class="muted">Digital out on DO, LOW when it sees something (like the real module).</span>`); }
  if (p.type === 'reed') sensorCheck('magnet', 'Magnet near');
  if (p.type === 'tilt') sensorCheck('tilted', 'Tilted');
  if (p.type === 'touch') add(`<span class="muted">Press and hold the pad: SIG goes HIGH while touched.</span>`);
  if (p.type === 'encoder') {
    const btn = (t, fn) => { const b = add(`<button>${t}</button>`); b.addEventListener('click', fn); };
    add(`<span class="muted">Turn the knob or step it: CLK/DT emit quadrature. SW is a push button (hold the knob).</span>`);
    btn('-1 detent (CCW)', () => { p.props.pos--; sim.encSteps(p, -1); const g = partEls.get(p.id); if (g) g.querySelector('.pk').setAttribute('transform', `rotate(${(p.props.pos % 20) * 18})`); });
    btn('+1 detent (CW)', () => { p.props.pos++; sim.encSteps(p, 1); const g = partEls.get(p.id); if (g) g.querySelector('.pk').setAttribute('transform', `rotate(${(p.props.pos % 20) * 18})`); });
  }
  if (p.type === 'joystick') {
    const lab = add(`<label>X <input type="range" min="0" max="1" step="0.01" value="${p.props.x}"></label> <label>Y <input type="range" min="0" max="1" step="0.01" value="${p.props.y}"></label> <span class="muted">Click and hold the red knob for the push button (SW).</span>`);
    const [xi, yi] = lab.querySelectorAll('input');
    xi.addEventListener('input', () => { p.props.x = +xi.value; sim.touch(); schedule(); updateLive(); });
    yi.addEventListener('input', () => { p.props.y = +yi.value; sim.touch(); schedule(); updateLive(); });
  }
  if (p.type === 'hcsr04') {
    const lab = add(`<label>Distance <input type="range" min="2" max="450" step="1" value="${p.props.cm}"></label> <span class="muted cmv">${+p.props.cm > 400 ? 'out of range' : p.props.cm + ' cm'}</span>`);
    lab.querySelector('input').addEventListener('input', (e) => { p.props.cm = +e.target.value; lab.querySelector('.cmv').textContent = p.props.cm > 400 ? 'out of range' : p.props.cm + ' cm'; schedule(); });
    lab.querySelector('input').addEventListener('change', () => { const g = partEls.get(p.id); if (g) g.innerHTML = drawPart(p); });
  }
  if (p.type === 'dht22' || p.type === 'dht11') {
    const d11 = p.type === 'dht11';
    const lab = add(`<label>Temp <input type="range" min="${d11 ? 0 : -40}" max="${d11 ? 50 : 80}" step="${d11 ? 1 : 0.5}" value="${p.props.temp}"></label> <span class="muted tv">${p.props.temp} &deg;C</span> <label>Humidity <input type="range" min="0" max="100" step="1" value="${p.props.hum}"></label> <span class="muted hv">${p.props.hum} %</span>`);
    const [t, h] = lab.querySelectorAll('input');
    const redraw = () => { const g = partEls.get(p.id); if (g) g.innerHTML = drawPart(p); };
    t.addEventListener('input', () => { p.props.temp = +t.value; lab.querySelector('.tv').innerHTML = p.props.temp + ' &deg;C'; schedule(); });
    h.addEventListener('input', () => { p.props.hum = +h.value; lab.querySelector('.hv').textContent = p.props.hum + ' %'; schedule(); });
    t.addEventListener('change', redraw); h.addEventListener('change', redraw);
  }
  if (p.type === 'neo') ctl(`<label>Pixels <input type="number" min="1" max="16" step="1" value="${p.props.n}"></label>`, (i) => { p.props.n = Math.max(1, Math.min(16, Math.round(+i.value) || 8)); schedule(); const g = partEls.get(p.id); g.innerHTML = drawPart(p); updateLive(); });
  if (p.type === 'bb') add('<span class="muted">Drop parts so their legs sit in the holes, they snap and connect by column. Wire to any hole. Columns connect a-e and f-j; the four rails run the full length.</span>');
  if (p.type === 'lcd1602') add('<span class="muted">Wire RS, E and D4 to D7 to Uno pins and use LiquidCrystal in the sketch.</span>');
  if (p.type === 'oled') ctl(`<label>I2C address <select><option value="60"${+p.props.addr === 60 ? ' selected' : ''}>0x3C</option><option value="61"${+p.props.addr === 61 ? ' selected' : ''}>0x3D</option></select></label> <span class="muted">SDA to A4, SCL to A5, VCC to 5V, GND to GND.</span>`, (i) => { p.props.addr = +i.value; schedule(); });
  if (p.type === 'keypad') add('<span class="muted">Click and hold a key. Rows R1-R4 and columns C1-C4. Scan it with INPUT_PULLUP on the rows and a LOW on one column at a time.</span>');
  if (p.type === 'stepper') add('<span class="muted">28BYJ-48: 4096 half steps per turn. Wire IN1 to IN4 to four pins, and VCC and GND for power. Library order is pins 8, 10, 9, 11 for IN1 to IN4.</span>');
  if (p.type === 'sr595') add('<span class="muted">Data on DS, shift on SHCP, latch on STCP. OE low enables the outputs. MR counts as low only when tied to GND or driven low. Q7S chains to a second chip.</span>');
  if (p.type === 'switch') ctl(`<label><input type="checkbox" ${p.props.on ? 'checked' : ''}> On</label>`, (i) => { p.props.on = i.checked; sim.touch(); render(); schedule(); });
  if (p.type === 'button') add('<span class="muted">Click and hold the red cap in the circuit.</span>');
  if (p.type === 'diode') add('<span class="muted">1N4148. Current flows from A (anode) to K (cathode, the banded end) with a 0.7 V drop. Wired the other way it blocks.</span>');
  if (p.type === 'relay') add('<span class="muted">Drive IN high (with VCC and GND wired) to energize the coil: COM then connects to NO instead of NC.</span>');
  if (p.type === 'dcmotor') add('<span class="muted">Spins when a pin drives one terminal (PWM for speed). Swap the polarity to reverse. For real gear use a driver; this model draws little current.</span>');
  if (p.type === 'ledbar') add('<span class="muted">Ten LEDs with a common cathode (COM). Wire each anode L1 to L10 through a resistor.</span>');
  if (p.type === 'seg4') add('<span class="muted">Multiplexed 4 digit display: the segment pins a to dp are shared, D1 to D4 pick the digit (common cathode). Drive one digit at a time, fast.</span>');
  if (!isBoard(p)) {
    const r = document.createElement('button'); r.textContent = 'Rotate'; r.onclick = () => rotateSelected(); P.appendChild(r);
    const dup = document.createElement('button'); dup.textContent = 'Duplicate'; dup.onclick = duplicateSelected; P.appendChild(dup);
    const d = document.createElement('button'); d.textContent = 'Delete'; d.onclick = deleteSelected; P.appendChild(d);
  } else {
    ctl(`<label>Board <select><option value="uno"${p.type === 'uno' ? ' selected' : ''}>Arduino Uno</option><option value="nano"${p.type === 'nano' ? ' selected' : ''}>Arduino Nano</option></select></label>`, (i) => swapBoard(i.value));
    add('<span class="muted">The board cannot be moved or deleted. The orange L LED is wired to pin 13. Wires to pins the other board does not have are dropped when you switch.</span>');
  }
}
function setPot(p, v) {
  p.props.pos = Math.min(1, Math.max(0, v));
  sim.touch();
  const g = partEls.get(p.id);
  if (g) g.querySelector('.pk').setAttribute('transform', `rotate(${-135 + 270 * p.props.pos})`);
  schedule();
}

// ------------------------------------------------------------ actions
function selectPart(id) { selected = id ? { kind: 'part', id } : null; renderSelection(); renderWires(); renderProps(); }
function selectWire(id) { selected = { kind: 'wire', id }; renderSelection(); renderWires(); renderProps(); }
function deleteSelected() {
  if (!selected) return;
  if (selected.kind === 'wire') state.wires = state.wires.filter((w) => w.id !== selected.id);
  else {
    const p = partById(selected.id);
    if (!p || isBoard(p)) return;
    state.parts = state.parts.filter((x) => x !== p);
    state.wires = state.wires.filter((w) => !w.a.startsWith(p.id + '.') && !w.b.startsWith(p.id + '.'));
  }
  selected = null; syncSim(); render(); schedule();
}
function rotateSelected() {
  const p = selected && selected.kind === 'part' && partById(selected.id);
  if (!p || isBoard(p)) return;
  p.rot = ((p.rot || 0) + 90) % 360;
  syncSim(); render(); schedule();
}
function duplicateSelected() {
  const p = selected && selected.kind === 'part' && partById(selected.id);
  if (!p || isBoard(p)) return;
  const c = clone({ ...p, state: undefined });
  c.id = nextId(p.type); c.x += 30; c.y += 30; c.state = {};
  state.parts.push(c); selected = { kind: 'part', id: c.id };
  syncSim(); render(); schedule();
}
/** While dragging a part, line one of its pins up with the nearest breadboard hole (within 10 px). */
function snapToHoles(p, nx, ny) {
  if (p.type === 'bb' || isBoard(p)) return [nx, ny];
  const bbs = state.parts.filter((b) => b.type === 'bb');
  if (!bbs.length) return [nx, ny];
  const ox = p.x, oy = p.y;
  p.x = nx; p.y = ny;
  let best = null;
  for (const q of PART_TYPES[p.type].pins) {
    const [x, y] = pinAbs(p, q.n);
    for (const b of bbs) {
      if (Math.abs(x - b.x) > 230 || Math.abs(y - b.y) > 150) continue;
      for (const h of PART_TYPES.bb.pins) {
        const [hx, hy] = pinAbs(b, h.n);
        const dd = Math.hypot(hx - x, hy - y);
        if (dd <= 10 && (!best || dd < best.dd)) best = { dd, dx: hx - x, dy: hy - y };
      }
    }
  }
  p.x = ox; p.y = oy;
  return best ? [nx + best.dx, ny + best.dy] : [nx, ny];
}
function addPart(type) {
  const cx = view.x + view.w / 2, cy = view.y + view.h / 2;
  // spawn in a free spot: scan an expanding grid around the center until nothing overlaps
  const busy = (nx, ny) => state.parts.some((q) => {
    if (isBoard(q)) return nx > q.x - 80 && nx < q.x + (q.type === 'uno' ? 280 : 260) && ny > q.y - 80 && ny < q.y + (q.type === 'uno' ? 190 : 86);
    if (q.type === 'bb') return Math.abs(q.x - nx) < 320 && Math.abs(q.y - ny) < 200;
    return Math.abs(q.x - nx) < 120 && Math.abs(q.y - ny) < 100;
  });
  let bx = Math.round(cx / 10) * 10, by = Math.round((cy - 60) / 10) * 10;
  outer: for (let ring = 0; ring < 10; ring++) {
    const r = ring * 130;
    const spots = ring === 0 ? [[0, 0]] : [[-r, -r], [0, -r], [r, -r], [-r, 0], [r, 0], [-r, r], [0, r], [r, r]];
    for (const [dx, dy] of spots) {
      const nx = Math.round((cx + dx) / 10) * 10, ny = Math.round((cy - 60 + dy) / 10) * 10;
      if (!busy(nx, ny)) { bx = nx; by = ny; break outer; }
    }
  }
  const p = { id: nextId(type), type, x: bx, y: by, rot: 0, props: clone(PART_TYPES[type].defaults), state: {} };
  state.parts.push(p); selected = { kind: 'part', id: p.id };
  syncSim(); render(); schedule();
}
function swapBoard(type) {
  const b = state.parts.find((x) => isBoard(x));
  if (!b || b.type === type) return;
  b.type = type;
  const names = new Set(PART_TYPES[type].pins.map((q) => q.n));
  state.wires = state.wires.filter((w) => [w.a, w.b].every((k) => !k.startsWith('uno.') || names.has(k.slice(4))));
  selected = { kind: 'part', id: b.id };
  syncSim(); fit(); render(); renderProps(); schedule();
}
function addWire(a, b) {
  if (a === b) return;
  if (state.wires.some((w) => (w.a === a && w.b === b) || (w.a === b && w.b === a))) return;
  let n = 1; while (state.wires.some((w) => w.id === 'w' + n)) n++;
  state.wires.push({ id: 'w' + n, a, b, color: wireColor });
  syncSim(); renderWires(); schedule();
}

// palette: [type, label, category]
const PAL = [
  ['led', 'LED', 'Light'], ['rgb', 'RGB LED', 'Light'], ['seg7', '7-segment', 'Light'], ['seg4', '7-segment x4', 'Light'], ['ledbar', 'LED bar graph', 'Light'], ['neo', 'NeoPixel strip', 'Light'],
  ['lcd1602', 'LCD 1602', 'Display'], ['oled', 'OLED SSD1306', 'Display'],
  ['resistor', 'Resistor', 'Passive'], ['diode', 'Diode', 'Passive'],
  ['ldr', 'Photoresistor', 'Sensor'], ['ntc', 'Thermistor', 'Sensor'], ['tmp36', 'TMP36 temp', 'Sensor'], ['hcsr04', 'HC-SR04', 'Sensor'], ['dht22', 'DHT22', 'Sensor'], ['dht11', 'DHT11', 'Sensor'], ['pir', 'PIR motion', 'Sensor'],
  ['mq2', 'MQ-2 smoke/gas', 'Sensor'], ['flame', 'Flame', 'Sensor'], ['sound', 'Sound', 'Sensor'], ['soil', 'Soil moisture', 'Sensor'], ['rain', 'Rain', 'Sensor'], ['water', 'Water level', 'Sensor'], ['hall', 'Hall', 'Sensor'], ['irtrack', 'IR line', 'Sensor'], ['reed', 'Reed switch', 'Sensor'], ['tilt', 'Tilt switch', 'Sensor'],
  ['touch', 'Touch pad', 'Input'], ['encoder', 'Rotary encoder', 'Input'],
  ['button', 'Button', 'Input'], ['switch', 'Switch', 'Input'], ['pot', 'Potentiometer', 'Input'], ['keypad', 'Keypad 4x4', 'Input'], ['joystick', 'Joystick', 'Input'],
  ['buzzer', 'Buzzer', 'Output'], ['servo', 'Servo', 'Output'], ['stepper', 'Stepper', 'Output'], ['dcmotor', 'DC motor', 'Output'], ['relay', 'Relay', 'Output'],
  ['sr595', '74HC595', 'Logic'],
  ['bb', 'Breadboard', 'Board'], ['gnd', 'GND', 'Power'], ['vcc', '5V', 'Power'],
];
const PAL_CATS = ['All', ...new Set(PAL.map((e) => e[2]))];
function renderPalette() {
  const pal = $('palette');
  pal.innerHTML = '';
  const tools = document.createElement('span');
  tools.className = 'paltools';
  tools.innerHTML = '<input id="palq" type="search" placeholder="Search parts..." aria-label="Search parts"><select id="palcat" aria-label="Part category"></select>';
  pal.appendChild(tools);
  const cat = tools.querySelector('#palcat');
  for (const c of PAL_CATS) { const o = document.createElement('option'); o.value = c; o.textContent = c; cat.appendChild(o); }
  const holder = document.createElement('span');
  holder.id = 'palbtns';
  pal.appendChild(holder);
  const fill = () => {
    const q = tools.querySelector('#palq').value.trim().toLowerCase(), c = cat.value;
    holder.innerHTML = '';
    let n = 0;
    for (const [t, label, k] of PAL) {
      if (c !== 'All' && k !== c) continue;
      if (q && !(label + ' ' + PART_TYPES[t].name).toLowerCase().includes(q)) continue;
      const b = document.createElement('button');
      b.textContent = '+ ' + label;
      b.onclick = () => addPart(t);
      holder.appendChild(b);
      n++;
    }
    if (!n) { const s = document.createElement('span'); s.className = 'muted'; s.textContent = 'No parts match'; holder.appendChild(s); }
  };
  tools.querySelector('#palq').addEventListener('input', fill);
  cat.addEventListener('input', fill);
  fill();
}
renderPalette();

// ------------------------------------------------------------ pointer interaction
function toWorld(e) {
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  const m = svg.getScreenCTM();
  return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
}
let drag = null, rubber = null;
const pointers = new Map();
let pinch = null;
svg.addEventListener('pointerdown', (e) => {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), view: { ...view } }; drag = null; return; }
  const t = e.target;
  const pinEl = t.closest && t.closest('[data-pin]');
  const w = toWorld(e);
  if (pinEl) {
    const key = pinEl.getAttribute('data-pin');
    if (pending && pending !== key) { addWire(pending, key); pending = null; renderPins(); return; }
    if (pending === key) { pending = null; renderPins(); return; }
    drag = { kind: 'wire', from: key, moved: false, pid: e.pointerId };
    rubber = el('path', { class: 'wire', stroke: wireColor, 'stroke-dasharray': '5 4' }, layers.over);
    svg.setPointerCapture(e.pointerId);
    return;
  }
  const wireEl = t.closest && t.closest('[data-wire]');
  if (wireEl) { pending = null; selectWire(wireEl.getAttribute('data-wire')); renderPins(); return; }
  const partEl = t.closest && t.closest('[data-part]');
  if (partEl) {
    const id = partEl.getAttribute('data-part');
    const p = partById(id);
    pending = null;
    const act = t.getAttribute && t.getAttribute('data-act');
    if (act === 'press') { p.state.pressed = true; sim.touch(); updateLive(); drag = { kind: 'press', p, pid: e.pointerId }; svg.setPointerCapture(e.pointerId); selectPart(id); return; }
    if (act === 'key') { const k = t.getAttribute('data-key'); p.state.keys = p.state.keys || {}; p.state.keys[k] = true; sim.touch(); updateLive(); drag = { kind: 'key', p, k, pid: e.pointerId }; svg.setPointerCapture(e.pointerId); selectPart(id); return; }
    if (act === 'toggle') { p.props.on = !p.props.on; sim.touch(); selectPart(id); render(); schedule(); return; }
    if (act === 'turn') { drag = { kind: 'turn', p, y0: e.clientY, x0: e.clientX, v0: +p.props.pos, pid: e.pointerId }; svg.setPointerCapture(e.pointerId); selectPart(id); return; }
    selectPart(id);
    if (!isBoard(p)) {
      drag = { kind: 'move', p, dx: w.x - p.x, dy: w.y - p.y, moved: false, pid: e.pointerId };
      if (p.type === 'bb') drag.carry = autoLinks(state.parts).filter(([, h]) => h.startsWith(p.id + '.')).map(([k]) => partById(splitKey(k)[0])).filter((q, i, arr) => q && arr.indexOf(q) === i).map((q) => ({ q, x: q.x, y: q.y }));
      svg.setPointerCapture(e.pointerId);
    }
    return;
  }
  pending = null;
  selected = null; renderSelection(); renderWires(); renderPins(); renderProps();
  drag = { kind: 'pan', x: e.clientX, y: e.clientY, view: { ...view }, pid: e.pointerId };
  svg.setPointerCapture(e.pointerId);
});
svg.addEventListener('pointermove', (e) => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y), s = pinch.d / (d || 1);
    const cx = pinch.view.x + pinch.view.w / 2, cy = pinch.view.y + pinch.view.h / 2;
    view = { x: cx - (pinch.view.w * s) / 2, y: cy - (pinch.view.h * s) / 2, w: pinch.view.w * s, h: pinch.view.h * s };
    setView(); return;
  }
  if (!drag) return;
  const w = toWorld(e);
  if (drag.kind === 'wire') {
    drag.moved = true;
    const A = partById(splitKey(drag.from)[0]);
    const a = pinAbs(A, splitKey(drag.from)[1]);
    rubber.setAttribute('d', `M${a[0]} ${a[1]} L${w.x} ${w.y}`);
  } else if (drag.kind === 'move') {
    let [nx, ny] = snapToHoles(drag.p, Math.round((w.x - drag.dx) / 10) * 10, Math.round((w.y - drag.dy) / 10) * 10);
    if (nx !== drag.p.x || ny !== drag.p.y) {
      const mx = nx - drag.p.x, my = ny - drag.p.y;
      drag.moved = true; drag.p.x = nx; drag.p.y = ny;
      partEls.get(drag.p.id).setAttribute('transform', `translate(${nx} ${ny}) rotate(${drag.p.rot || 0})`);
      if (drag.carry) for (const c of drag.carry) { c.q.x += mx; c.q.y += my; partEls.get(c.q.id).setAttribute('transform', `translate(${c.q.x} ${c.q.y}) rotate(${c.q.rot || 0})`); }
      renderWires(); renderPins(); renderSelection();
    }
  } else if (drag.kind === 'turn') {
    const dv = ((e.clientX - drag.x0) - (e.clientY - drag.y0)) / 160;
    if (drag.p.type === 'encoder') {
      const steps = Math.round(drag.v0 + dv * 24) - drag.p.props.pos;
      if (steps) {
        drag.p.props.pos += steps;
        sim.encSteps(drag.p, steps);
        const g = partEls.get(drag.p.id); if (g) g.querySelector('.pk').setAttribute('transform', `rotate(${(drag.p.props.pos % 20) * 18})`);
      }
    } else {
      setPot(drag.p, drag.v0 + dv);
      const inp = $('props').querySelector('input[type=range]'); if (inp) inp.value = drag.p.props.pos;
    }
    updateLive();
  } else if (drag.kind === 'pan') {
    const r = svg.getBoundingClientRect();
    view.x = drag.view.x - ((e.clientX - drag.x) * drag.view.w) / r.width;
    view.y = drag.view.y - ((e.clientY - drag.y) * drag.view.h) / r.height;
    setView();
  }
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinch = null;
  if (!drag) return;
  const d = drag; drag = null;
  if (d.kind === 'wire') {
    if (rubber) { rubber.remove(); rubber = null; }
    const under = document.elementFromPoint(e.clientX, e.clientY);
    const pinEl = under && under.closest && under.closest('[data-pin]');
    if (pinEl && pinEl.getAttribute('data-pin') !== d.from) addWire(d.from, pinEl.getAttribute('data-pin'));
    else if (!d.moved) { pending = d.from; renderPins(); }
  } else if (d.kind === 'press') { d.p.state.pressed = false; sim.touch(); updateLive(); }
  else if (d.kind === 'key') { if (d.p.state.keys) delete d.p.state.keys[d.k]; sim.touch(); updateLive(); }
  else if (d.kind === 'move' && d.moved) { syncSim(); schedule(); }
}
svg.addEventListener('pointerup', endPointer);
svg.addEventListener('pointercancel', endPointer);
svg.addEventListener('wheel', (e) => {
  e.preventDefault();
  const w = toWorld(e), s = e.deltaY > 0 ? 1.12 : 1 / 1.12;
  view = { x: w.x - (w.x - view.x) * s, y: w.y - (w.y - view.y) * s, w: view.w * s, h: view.h * s };
  setView();
}, { passive: false });
const zoomBy = (s) => { const cx = view.x + view.w / 2, cy = view.y + view.h / 2; view = { x: cx - (view.w * s) / 2, y: cy - (view.h * s) / 2, w: view.w * s, h: view.h * s }; setView(); };
$('zin').onclick = () => zoomBy(1 / 1.25);
$('zout').onclick = () => zoomBy(1.25);
$('zfit').onclick = fit;
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run(); return; }
  if (!typing && (e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'z' || e.key === 'Z' || e.key === 'y')) { e.preventDefault(); (e.shiftKey || e.key === 'y') ? redo() : undo(); return; }
  if (typing) return;
  if (e.key === 'Delete' || e.key === 'Backspace') { deleteSelected(); e.preventDefault(); }
  else if (e.key === 'r' || e.key === 'R') rotateSelected();
  else if (e.key === 'Escape') { pending = null; selected = null; renderPins(); renderSelection(); renderWires(); renderProps(); }
});

// ------------------------------------------------------------ run loop
function setStatus(text, cls = '') { const s = $('status'); s.textContent = text; s.className = cls; }
function showError(err) {
  const line = err && err.line;
  $('errors').textContent = (line ? `Line ${line}: ` : '') + (err && err.message ? err.message : String(err));
  updateGutter(line);
  setStatus('Error', 'err');
}
function clearError() { $('errors').textContent = ''; updateGutter(); }
function run() {
  clearError();
  const engine = $('engine').value;
  try {
    if (engine === 'avr' && !state.hex) throw new Error('No .hex loaded. Load an example, or import a compiled .hex (see the README).');
    syncSim();
    serialBuf = ''; $('serialOut').textContent = '';
    sim.start({ engine, code: state.code, hex: state.hex });
    state.engine = engine;
    setStatus(engine === 'avr' ? 'Running (ATmega328P @ 16 MHz)' : 'Running (interpreted sketch)', 'run');
    last = performance.now();
    if (audio && audio.state === 'suspended') audio.resume();
  } catch (e) { sim.stop(); showError(e); }
  if (document.documentElement.clientWidth <= 900 && !$('circuit').classList.contains('on')) tab('circuit');
}
function stop() {
  sim.stop();
  setStatus('Stopped');
  if (osc) { osc.stop(); osc = null; }
  sim.board.reset(); sim.touch(); updateLive();
}
function resetAll() { stop(); sim.lcds = new Map(); sim.neos = new Map(); serialBuf = ''; $('serialOut').textContent = ''; for (const p of state.parts) p.state = {}; syncSim(); clearError(); updateLive(); }
$('speed').onchange = () => { sim.speed = +$('speed').value; };
$('shareBtn').onclick = async () => {
  const link = location.origin + location.pathname + '#p=' + await encodeShare(state);
  const note = state.hex ? 'The compiled .hex is not part of the link: it opens in Sketch mode (an unmodified example keeps its hex).' : 'Opens in Sketch mode.';
  dialog(`<h3>Share link</h3><p class="muted">The project is stored inside the link itself. Nothing is uploaded. ${note}</p>${link.length > MAX_LINK ? '<p class="muted">This link is very long and may not work everywhere. Use Export instead.</p>' : ''}<div class="row"><input id="shareUrl" style="flex:1" readonly><button id="shareCopy">Copy</button></div>`, (d) => {
    const i = d.querySelector('#shareUrl'); i.value = link;
    d.querySelector('#shareCopy').onclick = async () => { i.select(); try { await navigator.clipboard.writeText(link); d.querySelector('#shareCopy').textContent = 'Copied'; } catch (e) { document.execCommand && document.execCommand('copy'); d.querySelector('#shareCopy').textContent = 'Copied'; } };
  });
};
$('run').onclick = run; $('stop').onclick = stop; $('reset').onclick = resetAll;
$('engine').addEventListener('change', () => { state.engine = $('engine').value; if (sim.running) run(); scheduleAutosave(); });

let last = performance.now(), simTimeLabel = 0;
async function frame(now) {
  const dt = Math.min(now - last, 100);
  last = now;
  if (sim.running) {
    try { await sim.tick(dt); } catch (e) { sim.stop(); showError(e); }
    if (!sim.running && sim.error) { setStatus('Runtime error', 'err'); serialAppend(''); }
    else if (!sim.running) setStatus('Sketch stopped');
    if (sim.running && now - simTimeLabel > 500) { simTimeLabel = now; setStatus(`${state.engine === 'avr' ? 'AVR' : 'Sketch'} running, ${(sim.time / 1000).toFixed(1)} s`, 'run'); }
  }
  if (sim.running || sim.board.dirty) updateLive();
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------ projects, import, export
// ---- undo / redo (circuit only; the code editor keeps the browser's own undo)
let undoStack = [], redoStack = [], histCur = '';
const snap = () => JSON.stringify({ parts: state.parts.map((p) => ({ id: p.id, type: p.type, x: p.x, y: p.y, rot: p.rot || 0, props: p.props })), wires: state.wires.map((w) => ({ id: w.id, a: w.a, b: w.b, color: w.color })) });
function histButtons() { $('undo').disabled = !undoStack.length; $('redo').disabled = !redoStack.length; }
function histReset() { undoStack = []; redoStack = []; histCur = snap(); histButtons(); }
function histCommit() {
  const now = snap();
  if (now === histCur) return;
  undoStack.push(histCur); if (undoStack.length > 100) undoStack.shift();
  histCur = now; redoStack = []; histButtons();
}
function histApply(text) {
  const d = JSON.parse(text);
  state.parts = d.parts.map((p) => ({ ...p, props: { ...PART_TYPES[p.type].defaults, ...p.props }, state: {} }));
  state.wires = d.wires.map((w) => ({ ...w }));
  selected = null; pending = null;
  syncSim(); render(); histCur = text; histButtons(); autosaveNow();
}
function undo() { clearTimeout(saveTimer); histCommit(); if (!undoStack.length) return; redoStack.push(histCur); histApply(undoStack.pop()); }
function redo() { clearTimeout(saveTimer); histCommit(); if (!redoStack.length) return; undoStack.push(histCur); histApply(redoStack.pop()); }
$('undo').onclick = undo; $('redo').onclick = redo;
let saveTimer = null;
function scheduleAutosave() { clearTimeout(saveTimer); saveTimer = setTimeout(autosave, 400); }
const schedule = scheduleAutosave;
function serialize() {
  return {
    app: 'tinkerbench', version: 1, name: state.name, code: state.code, hex: state.hex, engine: $('engine').value, exampleId: state.exampleId,
    parts: state.parts.map((p) => ({ id: p.id, type: p.type, x: p.x, y: p.y, rot: p.rot || 0, props: p.props })),
    wires: state.wires.map((w) => ({ id: w.id, a: w.a, b: w.b, color: w.color })),
  };
}
function autosaveNow() { try { localStorage.setItem('tinkerbench:autosave', JSON.stringify(serialize())); } catch (e) { /* storage full or blocked */ } }
function autosave() { histCommit(); try { localStorage.setItem('tinkerbench:autosave', JSON.stringify(serialize())); } catch (e) { /* storage full or blocked */ } }
function validate(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.parts) || !Array.isArray(d.wires)) throw new Error('Not a Tinkerbench project file.');
  for (const p of d.parts) if (!PART_TYPES[p.type]) throw new Error('Unknown part type: ' + p.type);
  const ids = new Set(d.parts.map((p) => p.id));
  d.wires = d.wires.filter((w) => ids.has(splitKey(w.a)[0]) && ids.has(splitKey(w.b)[0]));
  if (!d.parts.some((p) => isBoard(p))) d.parts.unshift(UNO());
  if (d.hex) parseHex(d.hex);
}
function loadProject(d) {
  validate(d);
  stop();
  state = {
    name: d.name || 'Untitled', code: d.code || '', hex: d.hex || null, engine: d.engine || 'sketch', exampleId: d.exampleId || null,
    parts: d.parts.map((p) => ({ ...p, rot: p.rot || 0, props: { ...PART_TYPES[p.type].defaults, ...(p.props || {}) }, state: {} })),
    wires: d.wires.map((w, i) => ({ id: w.id || 'w' + (i + 1), a: w.a, b: w.b, color: w.color || '#2e86de' })),
  };
  selected = null; pending = null;
  $('src').value = state.code;
  $('engine').value = state.hex && state.engine === 'avr' ? 'avr' : 'sketch';
  serialBuf = ''; $('serialOut').textContent = '';
  clearError(); updateHexLabel(); syncSim(); render(); fit(); autosaveNow(); histReset();
}
function loadExample(id) {
  const e = EXAMPLES.find((x) => x.id === id);
  if (!e) return;
  loadProject({ name: e.title, code: e.code, hex: e.hex, engine: 'sketch', exampleId: e.id, parts: clone(e.circuit.parts), wires: clone(e.circuit.wires) });
}
const exSel = $('examples');
exSel.innerHTML = '<option value="">Examples...</option>' + EXAMPLES.map((e) => `<option value="${e.id}">${e.title}</option>`).join('');
exSel.onchange = () => { if (exSel.value) loadExample(exSel.value); exSel.value = ''; };

function download(name, text, type = 'application/json') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const slug = () => (state.name || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project';
function dialog(html, setup) { $('dlgBody').innerHTML = html; if (setup) setup($('dlgBody')); if (!$('dlg').open) $('dlg').showModal(); }
$('newBtn').onclick = () => loadProject({ name: 'Untitled', code: 'void setup() {\n  pinMode(LED_BUILTIN, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(LED_BUILTIN, HIGH);\n  delay(1000);\n  digitalWrite(LED_BUILTIN, LOW);\n  delay(1000);\n}\n', parts: [UNO()], wires: [] });
$('saveBtn').onclick = () => {
  dialog('<h3>Save project</h3><p class="muted">Saved in this browser (localStorage).</p><div class="row"><input id="pname" style="flex:1"><button id="pdo">Save</button></div>', (d) => {
    d.querySelector('#pname').value = state.name;
    d.querySelector('#pdo').onclick = () => {
      state.name = d.querySelector('#pname').value.trim() || 'Untitled';
      const all = JSON.parse(localStorage.getItem('tinkerbench:projects') || '{}');
      all[state.name] = serialize();
      try { localStorage.setItem('tinkerbench:projects', JSON.stringify(all)); } catch (e) { alert('Could not save: browser storage is full or blocked.'); return; }
      $('dlg').close(); setStatus('Saved "' + state.name + '"');
    };
  });
};
$('openBtn').onclick = () => {
  const all = JSON.parse(localStorage.getItem('tinkerbench:projects') || '{}');
  const names = Object.keys(all);
  dialog('<h3>Open project</h3>' + (names.length ? names.map((n, i) => `<div class="row"><span>${n.replace(/</g, '&lt;')}</span><button data-o="${i}">Open</button><button data-d="${i}">Delete</button></div>`).join('') : '<p class="muted">No saved projects yet.</p>'), (d) => {
    d.querySelectorAll('[data-o]').forEach((b) => { b.onclick = () => { try { loadProject(all[names[b.dataset.o]]); $('dlg').close(); } catch (e) { alert(e.message); } }; });
    d.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { delete all[names[b.dataset.d]]; localStorage.setItem('tinkerbench:projects', JSON.stringify(all)); $('openBtn').onclick(); }; });
  });
};
$('exportBtn').onclick = () => {
  dialog('<h3>Export</h3><div class="row"><span>Project (.json: code, circuit, hex)</span><button id="e1">Download</button></div><div class="row"><span>Sketch (.ino)</span><button id="e2">Download</button></div>', (d) => {
    d.querySelector('#e1').onclick = () => download(slug() + '.tinkerbench.json', JSON.stringify(serialize(), null, 2));
    d.querySelector('#e2').onclick = () => download(slug() + '.ino', state.code, 'text/plain');
  });
};
$('importBtn').onclick = () => $('importFile').click();
$('importFile').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  const text = await f.text();
  try {
    if (/\.hex$/i.test(f.name)) {
      parseHex(text); state.hex = text.trim(); state.exampleId = null; $('engine').value = 'avr'; state.engine = 'avr';
      updateHexLabel(); autosave(); setStatus('Loaded ' + f.name + '. Engine switched to AVR. Press Run.');
    } else if (/\.(ino|cpp|txt)$/i.test(f.name)) {
      state.code = text; $('src').value = text; state.exampleId = null; updateGutter(); updateHexLabel(); autosave();
    } else loadProject(JSON.parse(text));
  } catch (err) { dialog('<h3>Import failed</h3><p>' + String(err.message).replace(/</g, '&lt;') + '</p>'); }
};
$('clearSerial').onclick = () => { serialBuf = ''; $('serialOut').textContent = ''; };
$('serialForm').onsubmit = (e) => {
  e.preventDefault();
  const v = $('serialIn').value + $('eol').value;
  if (!v) return;
  sim.sendSerial(v);
  $('serialIn').value = '';
};

// ------------------------------------------------------------ tabs (mobile)
function tab(name) {
  document.querySelectorAll('.pane').forEach((p) => p.classList.toggle('on', p.id === name));
  document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
  if (name === 'serial') document.querySelector('[data-tab=serial]').textContent = 'Serial';
  if (name === 'circuit') requestAnimationFrame(() => { fit(); });
  if (name === 'code') updateGutter();
}
document.querySelectorAll('#tabs button').forEach((b) => { b.onclick = () => tab(b.dataset.tab); });
window.addEventListener('resize', () => { if (document.documentElement.clientWidth > 900) document.querySelectorAll('.pane').forEach((p) => p.classList.add('on')); });

// ------------------------------------------------------------ boot
(function boot() {
  let loaded = false;
  try {
    const saved = localStorage.getItem('tinkerbench:autosave');
    if (saved) { loadProject(JSON.parse(saved)); loaded = true; }
  } catch (e) { loaded = false; }
  if (!loaded) loadExample('blink');
  if (document.documentElement.clientWidth > 900) document.querySelectorAll('.pane').forEach((p) => p.classList.add('on'));
  else tab('code');
  requestAnimationFrame(() => { fit(); requestAnimationFrame(frame); });
  if (/^#p=/.test(location.hash)) {
    decodeShare(location.hash.slice(3)).then((d) => {
      const ex = EXAMPLES.find((x) => x.id === d.exampleId);
      if (ex && ex.code === d.code) d.hex = ex.hex;
      loadProject(d); setStatus('Loaded shared project "' + state.name + '"');
    }).catch((e) => dialog('<h3>Could not open the link</h3><p>' + String(e.message).replace(/</g, '&lt;') + '</p>'));
  }
  window.tinkerbench = { sim, get state() { return state; }, run, stop, loadProject };
})();
