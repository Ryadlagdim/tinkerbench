// Part catalog: pins (local coordinates), default props, and electrical models.
import { VF } from './circuit.js';

const rot = (x, y, r) => {
  switch (((r % 360) + 360) % 360) {
    case 90: return [-y, x];
    case 180: return [-x, -y];
    case 270: return [y, -x];
    default: return [x, y];
  }
};

// ---- Uno pin layout (local coords, board is 270 x 180, origin top-left) ----
const unoPins = [];
{
  const top = ['AREF', 'GND.1', 'D13', 'D12', 'D11', 'D10', 'D9', 'D8', null, 'D7', 'D6', 'D5', 'D4', 'D3', 'D2', 'D1', 'D0'];
  top.forEach((n, i) => { if (n) unoPins.push({ n, x: 22 + i * 14, y: 10, label: n.replace('.1', ''), side: 'top' }); });
  const bot = ['RESET', '3V3', '5V', 'GND.2', 'GND.3', 'VIN', null, 'A0', 'A1', 'A2', 'A3', 'A4', 'A5'];
  bot.forEach((n, i) => { if (n) unoPins.push({ n, x: 62 + i * 14, y: 170, label: n.replace(/\.\d/, ''), side: 'bottom' }); });
}

// ---- Arduino Nano: same chip, different header. Pins D13 3V3 AREF A0..A7 5V RESET GND VIN on top, D12..D2 GND D0 D1 on the bottom.
const nanoPins = [];
{
  const top = ['D13', '3V3', 'AREF', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', '5V', 'RESET', 'GND.2', 'VIN'];
  top.forEach((n, i) => nanoPins.push({ n, x: 24 + i * 14, y: 10, label: n.replace(/\.\d/, ''), side: 'top' }));
  const bot = ['D12', 'D11', 'D10', 'D9', 'D8', 'D7', 'D6', 'D5', 'D4', 'D3', 'D2', 'GND.1', 'D0', 'D1'];
  bot.forEach((n, i) => nanoPins.push({ n, x: 24 + i * 14, y: 66, label: n.replace(/\.\d/, ''), side: 'bottom' }));
}
export const isBoard = (p) => p.type === 'uno' || p.type === 'nano';

// ---- breadboard (half size): 30 columns, rows a-e / f-j, two power rails on each side. Pitch 12.
export const BB_PITCH = 12;
export const BB_ROWS = { a: -48, b: -36, c: -24, d: -12, e: 0, f: 24, g: 36, h: 48, i: 60, j: 72 };
export const BB_RAILS = { 'T+': -84, 'T-': -72, 'B+': 96, 'B-': 108 };
const bbPins = [];
for (let c = 1; c <= 30; c++) for (const r in BB_ROWS) bbPins.push({ n: r + c, x: (c - 15.5) * BB_PITCH, y: BB_ROWS[r] });
for (const r in BB_RAILS) for (let i = 1; i <= 25; i++) bbPins.push({ n: r + i, x: (i - 13) * BB_PITCH, y: BB_RAILS[r] });

export const PART_TYPES = {
  uno: { name: 'Arduino Uno', w: 270, h: 180, ox: 0, oy: 0, pins: unoPins, fixed: true, defaults: {} },
  nano: { name: 'Arduino Nano', w: 230, h: 76, ox: 0, oy: 0, pins: nanoPins, fixed: true, defaults: {} },
  led: { name: 'LED', pins: [{ n: 'A', x: 6, y: 34, label: 'A' }, { n: 'C', x: -6, y: 34, label: 'C' }], defaults: { color: 'red' }, colors: ['red', 'green', 'blue', 'yellow', 'white'] },
  rgb: { name: 'RGB LED', pins: [{ n: 'R', x: -18, y: 34, label: 'R' }, { n: 'COM', x: -6, y: 34, label: '-' }, { n: 'G', x: 6, y: 34, label: 'G' }, { n: 'B', x: 18, y: 34, label: 'B' }], defaults: {} },
  resistor: { name: 'Resistor', pins: [{ n: '1', x: -36, y: 0 }, { n: '2', x: 36, y: 0 }], defaults: { ohms: 220 } },
  button: { name: 'Pushbutton', pins: [{ n: '1', x: -36, y: 0 }, { n: '2', x: 36, y: 0 }], defaults: {} },
  switch: { name: 'Slide switch', pins: [{ n: '1', x: -12, y: 24 }, { n: '2', x: 0, y: 24 }, { n: '3', x: 12, y: 24 }], defaults: { on: false } },
  pot: { name: 'Potentiometer', pins: [{ n: 'GND', x: -12, y: 36, label: 'GND' }, { n: 'SIG', x: 0, y: 36, label: 'SIG' }, { n: 'VCC', x: 12, y: 36, label: 'VCC' }], defaults: { ohms: 10000, pos: 0.5 } },
  buzzer: { name: 'Buzzer', pins: [{ n: '1', x: -6, y: 32, label: '+' }, { n: '2', x: 6, y: 32, label: '-' }], defaults: {} },
  servo: { name: 'Servo', pins: [{ n: 'GND', x: -12, y: 26, label: 'GND' }, { n: 'V+', x: 0, y: 26, label: 'V+' }, { n: 'PWM', x: 12, y: 26, label: 'PWM' }], defaults: {} },
  seg7: { name: '7-segment', pins: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'dp', 'COM'].map((n, i) => ({ n, x: -48 + i * 12, y: 52, label: n })), defaults: {} },
  lcd1602: { name: 'LCD 1602', w: 200, pins: ['VSS', 'VDD', 'RS', 'RW', 'E', 'D4', 'D5', 'D6', 'D7'].map((n, i) => ({ n, x: -48 + i * 12, y: 44, label: n })), defaults: {} },
  ldr: { name: 'Photoresistor (LDR)', pins: [{ n: '1', x: -6, y: 34, label: '1' }, { n: '2', x: 6, y: 34, label: '2' }], defaults: { lux: 100 } },
  bb: { name: 'Breadboard', pins: bbPins, defaults: {} },
  neo: { name: 'NeoPixel strip', pins: [{ n: 'GND', x: -12, y: 30, label: 'GND' }, { n: 'VCC', x: 0, y: 30, label: '5V' }, { n: 'DIN', x: 12, y: 30, label: 'DIN' }], defaults: { n: 8 } },
  hcsr04: { name: 'HC-SR04 ultrasonic', pins: [{ n: 'VCC', x: -18, y: 34, label: 'VCC' }, { n: 'TRIG', x: -6, y: 34, label: 'TRIG' }, { n: 'ECHO', x: 6, y: 34, label: 'ECHO' }, { n: 'GND', x: 18, y: 34, label: 'GND' }], defaults: { cm: 100 } },
  dht22: { name: 'DHT22', pins: [{ n: 'VCC', x: -18, y: 34, label: 'VCC' }, { n: 'DATA', x: -6, y: 34, label: 'DATA' }, { n: 'NC', x: 6, y: 34, label: 'NC' }, { n: 'GND', x: 18, y: 34, label: 'GND' }], defaults: { temp: 24, hum: 40 } },
  dht11: { name: 'DHT11', pins: [{ n: 'VCC', x: -18, y: 34, label: 'VCC' }, { n: 'DATA', x: -6, y: 34, label: 'DATA' }, { n: 'NC', x: 6, y: 34, label: 'NC' }, { n: 'GND', x: 18, y: 34, label: 'GND' }], defaults: { temp: 24, hum: 40 } },
  sr595: { name: '74HC595 shift register', pins: [...['VCC', 'Q0', 'DS', 'OE', 'STCP', 'SHCP', 'MR', 'Q7S'].map((n, i) => ({ n, x: -42 + i * 12, y: 0, label: n })), ...['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'GND'].map((n, i) => ({ n, x: -42 + i * 12, y: 24, label: n }))], defaults: {} },
  keypad: { name: 'Keypad 4x4', pins: [...[1, 2, 3, 4].map((i) => ({ n: 'R' + i, x: -42 + (i - 1) * 12, y: 74, label: 'R' + i })), ...[1, 2, 3, 4].map((i) => ({ n: 'C' + i, x: 6 + (i - 1) * 12, y: 74, label: 'C' + i }))], defaults: {} },
  stepper: { name: 'Stepper 28BYJ-48 + ULN2003', pins: ['IN1', 'IN2', 'IN3', 'IN4', 'GND', 'VCC'].map((n, i) => ({ n, x: -30 + i * 12, y: 50, label: n })), defaults: {} },
  oled: { name: 'OLED SSD1306 (I2C)', pins: ['GND', 'VCC', 'SCL', 'SDA'].map((n, i) => ({ n, x: -18 + i * 12, y: 58, label: n })), defaults: { addr: 60 } },
  diode: { name: 'Diode 1N4148', pins: [{ n: 'A', x: -36, y: 0, label: 'A' }, { n: 'C', x: 36, y: 0, label: 'K' }], defaults: {} },
  ntc: { name: 'Thermistor (NTC 10k)', pins: [{ n: '1', x: -36, y: 0 }, { n: '2', x: 36, y: 0 }], defaults: { temp: 25 } },
  tmp36: { name: 'TMP36 temperature', pins: [{ n: 'VCC', x: -12, y: 34, label: '+VS' }, { n: 'OUT', x: 0, y: 34, label: 'OUT' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { temp: 25 } },
  pir: { name: 'PIR motion sensor', pins: [{ n: 'VCC', x: -12, y: 42, label: 'VCC' }, { n: 'OUT', x: 0, y: 42, label: 'OUT' }, { n: 'GND', x: 12, y: 42, label: 'GND' }], defaults: { motion: false } },
  mq2: { name: 'MQ-2 smoke/gas', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'AO' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { gas: 20 } },
  flame: { name: 'Flame sensor', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'DO' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { flame: false } },
  sound: { name: 'Sound sensor', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'AO' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { level: 30 } },
  soil: { name: 'Soil moisture', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'AO' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { wet: 50 } },
  rain: { name: 'Rain sensor', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'AO' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { rain: 0 } },
  water: { name: 'Water level', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'S' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { level: 30 } },
  hall: { name: 'Hall sensor (49E)', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'OUT' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { field: 0 } },
  irtrack: { name: 'IR line sensor', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'DO' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: { object: false } },
  touch: { name: 'Touch pad (TTP223)', pins: [{ n: 'VCC', x: -12, y: 34, label: 'VCC' }, { n: 'OUT', x: 0, y: 34, label: 'SIG' }, { n: 'GND', x: 12, y: 34, label: 'GND' }], defaults: {} },
  reed: { name: 'Reed switch', pins: [{ n: '1', x: -36, y: 0 }, { n: '2', x: 36, y: 0 }], defaults: { magnet: false } },
  tilt: { name: 'Tilt switch', pins: [{ n: '1', x: -36, y: 0 }, { n: '2', x: 36, y: 0 }], defaults: { tilted: false } },
  encoder: { name: 'Rotary encoder (KY-040)', pins: [{ n: 'GND', x: -24, y: 46, label: 'GND' }, { n: 'VCC', x: -12, y: 46, label: '+' }, { n: 'SW', x: 0, y: 46, label: 'SW' }, { n: 'DT', x: 12, y: 46, label: 'DT' }, { n: 'CLK', x: 24, y: 46, label: 'CLK' }], defaults: { pos: 0 } },
  joystick: { name: 'Joystick module', pins: [{ n: 'GND', x: -24, y: 46, label: 'GND' }, { n: 'VCC', x: -12, y: 46, label: '+5V' }, { n: 'VRX', x: 0, y: 46, label: 'VRx' }, { n: 'VRY', x: 12, y: 46, label: 'VRy' }, { n: 'SW', x: 24, y: 46, label: 'SW' }], defaults: { x: 0.5, y: 0.5 } },
  relay: { name: 'Relay module', pins: [{ n: 'VCC', x: -36, y: 32, label: 'VCC' }, { n: 'IN', x: -24, y: 32, label: 'IN' }, { n: 'GND', x: -12, y: 32, label: 'GND' }, { n: 'NC', x: 12, y: 32, label: 'NC' }, { n: 'COM', x: 24, y: 32, label: 'COM' }, { n: 'NO', x: 36, y: 32, label: 'NO' }], defaults: {} },
  ledbar: { name: 'LED bar graph', pins: [...Array.from({ length: 10 }, (_, i) => ({ n: 'L' + (i + 1), x: -54 + i * 12, y: 30, label: '' + (i + 1) })), { n: 'COM', x: 66, y: 30, label: '-' }], defaults: {} },
  dcmotor: { name: 'DC motor', pins: [{ n: '1', x: -18, y: 26, label: '+' }, { n: '2', x: 18, y: 26, label: '-' }], defaults: {} },
  seg4: { name: '7-segment x4 (mux)', pins: [...['a', 'b', 'c', 'd', 'e', 'f', 'g', 'dp'].map((n, i) => ({ n, x: -42 + i * 12, y: 52, label: n })), ...['D1', 'D2', 'D3', 'D4'].map((n, i) => ({ n, x: 54 + i * 12, y: 52, label: n }))], defaults: {} },
  gnd: { name: 'GND', pins: [{ n: 'P', x: 0, y: 0 }], defaults: {} },
  vcc: { name: '5V', pins: [{ n: 'P', x: 0, y: 0 }], defaults: {} },
};

const pinIndex = new Map();
export function pinLocal(type, pinName) {
  let m = pinIndex.get(type);
  if (!m) { m = new Map(PART_TYPES[type].pins.map((p) => [p.n, p])); pinIndex.set(type, m); }
  return m.get(pinName);
}

/** Pins of other parts that sit exactly on a breadboard hole: [[partPinKey, holeKey], ...]. */
export function autoLinks(parts) {
  const bbs = parts.filter((p) => p.type === 'bb');
  if (!bbs.length) return [];
  const holes = new Map();
  for (const b of bbs) for (const q of PART_TYPES.bb.pins) { const [x, y] = pinAbs(b, q.n); holes.set(Math.round(x) + ',' + Math.round(y), b.id + '.' + q.n); }
  const out = [];
  for (const p of parts) {
    if (p.type === 'bb' || isBoard(p)) continue;
    for (const q of PART_TYPES[p.type].pins) {
      const [x, y] = pinAbs(p, q.n);
      const h = holes.get(Math.round(x) + ',' + Math.round(y));
      if (h) out.push([p.id + '.' + q.n, h]);
    }
  }
  return out;
}
export function pinAbs(part, pinName) {
  const p = pinLocal(part.type, pinName);
  if (!p) return null;
  if (isBoard(part)) return [part.x + p.x, part.y + p.y];
  const [rx, ry] = rot(p.x, p.y, part.rot || 0);
  return [part.x + rx, part.y + ry];
}

/** Photoresistor model: about 10 kOhm at 100 lux, falling as light rises (gamma 0.8). */
export const ldrOhms = (lux) => Math.min(2e6, Math.max(100, 10000 * Math.pow(100 / Math.max(+lux || 0.1, 0.1), 0.8)));
/** NTC thermistor: 10 kOhm at 25 C, beta 3950 (Steinhart-Hart simplified). */
export const ntcOhms = (tC) => Math.min(1e7, Math.max(10, 10000 * Math.exp(3950 * (1 / (+tC + 273.15) - 1 / 298.15))));
const SW_ON = 0.01, SW_OFF = 1e9;
export const MODELS = {
  uno: {},
  bb: { elements: () => [], ties: (p) => {
    const t = [];
    for (let c = 1; c <= 30; c++) for (const r in BB_ROWS) t.push([r + c, p.id + '#' + c + (r < 'f' ? 't' : 'b')]);
    for (const r in BB_RAILS) for (let i = 1; i <= 25; i++) t.push([r + i, p.id + '#' + r]);
    return t;
  } },
  neo: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 400 }] },
  hcsr04: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 1000 }] },
  dht22: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }, { k: 'r', a: 'VCC', b: 'DATA', ohms: 10000 }] },
  dht11: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }, { k: 'r', a: 'VCC', b: 'DATA', ohms: 10000 }] },
  sr595: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 20000 }] },
  stepper: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 2000 }] },
  oled: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 3000 }] },
  keypad: { elements: (p) => { const out = []; for (let i = 1; i <= 4; i++) for (let j = 1; j <= 4; j++) out.push({ k: 'r', a: 'R' + i, b: 'C' + j, ohms: p.state && p.state.keys && p.state.keys[i + '' + j] ? SW_ON : SW_OFF }); return out; } },
  nano: {},
  gnd: { ties: () => [['P', 'GND']] },
  vcc: { ties: () => [['P', 'VCC5']] },
  resistor: { elements: (p) => [{ k: 'r', a: '1', b: '2', ohms: +p.props.ohms || 1 }] },
  led: { elements: (p) => [{ k: 'd', a: 'A', c: 'C', vf: VF[p.props.color] || 2, name: 'L' }] },
  rgb: { elements: () => [
    { k: 'd', a: 'R', c: 'COM', vf: VF.red, name: 'R' },
    { k: 'd', a: 'G', c: 'COM', vf: VF.green, name: 'G' },
    { k: 'd', a: 'B', c: 'COM', vf: VF.blue, name: 'B' }] },
  button: { elements: (p) => [{ k: 'r', a: '1', b: '2', ohms: p.state && p.state.pressed ? SW_ON : SW_OFF }] },
  switch: { elements: (p) => [{ k: 'r', a: '2', b: p.props.on ? '3' : '1', ohms: SW_ON }, { k: 'r', a: '2', b: p.props.on ? '1' : '3', ohms: SW_OFF }] },
  pot: { elements: (p) => {
    const R = +p.props.ohms || 10000, pos = Math.min(1, Math.max(0, +p.props.pos));
    return [{ k: 'r', a: 'GND', b: 'SIG', ohms: Math.max(R * pos, 1) }, { k: 'r', a: 'SIG', b: 'VCC', ohms: Math.max(R * (1 - pos), 1) }];
  } },
  ldr: { elements: (p) => [{ k: 'r', a: '1', b: '2', ohms: ldrOhms(p.props.lux) }] },
  diode: { elements: () => [{ k: 'd', a: 'A', c: 'C', vf: 0.7, name: '' }] },
  ntc: { elements: (p) => [{ k: 'r', a: '1', b: '2', ohms: ntcOhms(p.props.temp) }] },
  tmp36: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 50000 }] },
  pir: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  mq2: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 1500 }] },
  flame: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  sound: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  soil: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  rain: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  water: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  hall: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  irtrack: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  touch: { elements: () => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 5000 }] },
  reed: { elements: (p) => [{ k: 'r', a: '1', b: '2', ohms: p.props.magnet ? 5 : 1e9 }] },
  tilt: { elements: (p) => [{ k: 'r', a: '1', b: '2', ohms: p.props.tilted ? 100 : 1e9 }] },
  encoder: { elements: (p) => [{ k: 'r', a: 'VCC', b: 'GND', ohms: 10000 }, { k: 'r', a: 'SW', b: 'GND', ohms: p.state && p.state.pressed ? 100 : 1e9 }] },
  joystick: { elements: (p) => {
    const R = 10000, x = Math.min(1, Math.max(0, p.props.x == null ? 0.5 : +p.props.x)), y = Math.min(1, Math.max(0, p.props.y == null ? 0.5 : +p.props.y));
    const out = [{ k: 'r', a: 'VCC', b: 'VRX', ohms: Math.max(R * (1 - x), 1) }, { k: 'r', a: 'VRX', b: 'GND', ohms: Math.max(R * x, 1) },
      { k: 'r', a: 'VCC', b: 'VRY', ohms: Math.max(R * (1 - y), 1) }, { k: 'r', a: 'VRY', b: 'GND', ohms: Math.max(R * y, 1) }];
    out.push({ k: 'r', a: 'SW', b: 'GND', ohms: p.state && p.state.pressed ? SW_ON : SW_OFF });
    return out;
  } },
  relay: { elements: (p) => {
    const on = !!(p.state && p.state.on);
    return [{ k: 'r', a: 'VCC', b: 'GND', ohms: 10000 }, { k: 'r', a: 'IN', b: 'GND', ohms: 1000 },
      { k: 'r', a: 'COM', b: 'NO', ohms: on ? SW_ON : SW_OFF }, { k: 'r', a: 'COM', b: 'NC', ohms: on ? SW_OFF : SW_ON }];
  } },
  ledbar: { elements: () => Array.from({ length: 10 }, (_, i) => ({ k: 'd', a: 'L' + (i + 1), c: 'COM', vf: VF.red, name: 'L' + (i + 1) })) },
  dcmotor: { elements: () => [{ k: 'r', a: '1', b: '2', ohms: 12 }] },
  seg4: { elements: () => {
    const out = [];
    for (let j = 1; j <= 4; j++) for (const s of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'dp']) out.push({ k: 'd', a: s, c: 'D' + j, vf: VF.red, name: s + j });
    return out;
  } },
  lcd1602: { elements: () => [] },
  buzzer: { elements: () => [{ k: 'r', a: '1', b: '2', ohms: 1000 }] },
  servo: { elements: () => [{ k: 'r', a: 'V+', b: 'GND', ohms: 100 }] },
  seg7: { elements: () => ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'dp'].map((s) => ({ k: 'd', a: s, c: 'COM', vf: VF.red, name: s })) },
};
