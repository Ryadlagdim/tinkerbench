// Circuit presets for the built-in examples. Coordinates are world pixels.
// The Uno sits at (300, 260). Pin x positions: D13=350 D12=364 D11=378 D10=392 D9=406 D8=420
// D7=448 D6=462 D5=476 D4=490 D3=504 D2=518; top header y=270, bottom header y=430.
const UNO = { id: 'uno', type: 'uno', x: 300, y: 260, rot: 0, props: {} };
const P = (id, type, x, y, props = {}, rot = 0) => ({ id, type, x, y, rot, props });
const W = (a, b, color) => ({ a, b, color });

export const circuits = {
  lcd: {
    parts: [UNO, P('lcd1', 'lcd1602', 560, 60)],
    wires: [W('uno.D12', 'lcd1.RS', '#f39c12'), W('uno.D11', 'lcd1.E', '#f1c40f'), W('uno.D5', 'lcd1.D4', '#27ae60'), W('uno.D4', 'lcd1.D5', '#2e86de'), W('uno.D3', 'lcd1.D6', '#8e44ad'), W('uno.D2', 'lcd1.D7', '#ecf0f1'), W('lcd1.VSS', 'uno.GND.1', '#222'), W('lcd1.VDD', 'uno.5V', '#e74c3c')],
  },
  ldr: {
    parts: [UNO, P('ldr1', 'ldr', 580, 520, { lux: 300 }), P('r2', 'resistor', 440, 510, { ohms: 10000 }), P('r1', 'resistor', 440, 170, { ohms: 220 }), P('led1', 'led', 400, 80, { color: 'yellow' })],
    wires: [W('ldr1.1', 'uno.5V', '#e74c3c'), W('ldr1.2', 'uno.A1', '#f39c12'), W('r2.1', 'uno.A1', '#f39c12'), W('r2.2', 'uno.GND.3', '#222'), W('uno.D9', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  blink: {
    parts: [UNO, P('r1', 'resistor', 440, 190, { ohms: 220 }), P('led1', 'led', 520, 110, { color: 'red' })],
    wires: [W('uno.D8', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  button: {
    parts: [UNO, P('btn1', 'button', 560, 200), P('r1', 'resistor', 440, 160, { ohms: 220 }), P('led1', 'led', 400, 80, { color: 'green' })],
    wires: [W('uno.D2', 'btn1.1', '#f39c12'), W('btn1.2', 'uno.GND.1', '#222'), W('uno.D8', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  pot: {
    parts: [UNO, P('pot1', 'pot', 560, 520, { ohms: 10000, pos: 0.5 }), P('r1', 'resistor', 440, 170, { ohms: 220 }), P('led1', 'led', 400, 80, { color: 'yellow' })],
    wires: [W('pot1.SIG', 'uno.A0', '#f39c12'), W('pot1.VCC', 'uno.5V', '#e74c3c'), W('pot1.GND', 'uno.GND.3', '#222'), W('uno.D9', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  serial: {
    parts: [UNO, P('r1', 'resistor', 440, 190, { ohms: 220 }), P('led1', 'led', 520, 110, { color: 'blue' })],
    wires: [W('uno.D8', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  rgb: {
    parts: [UNO, P('rgb1', 'rgb', 520, 90), P('r1', 'resistor', 360, 170, { ohms: 220 }), P('r2', 'resistor', 440, 140, { ohms: 220 }), P('r3', 'resistor', 360, 110, { ohms: 220 })],
    wires: [W('uno.D9', 'r1.1', '#e74c3c'), W('r1.2', 'rgb1.R', '#e74c3c'), W('uno.D10', 'r2.1', '#27ae60'), W('r2.2', 'rgb1.G', '#27ae60'), W('uno.D11', 'r3.1', '#2e86de'), W('r3.2', 'rgb1.B', '#2e86de'), W('rgb1.COM', 'uno.GND.1', '#222')],
  },
  traffic: {
    parts: [UNO, P('r1', 'resistor', 380, 200, { ohms: 220 }), P('r2', 'resistor', 380, 150, { ohms: 220 }), P('r3', 'resistor', 380, 100, { ohms: 220 }),
      P('red', 'led', 500, 40, { color: 'red' }), P('yel', 'led', 560, 40, { color: 'yellow' }), P('grn', 'led', 620, 40, { color: 'green' })],
    wires: [W('uno.D10', 'r1.1', '#e74c3c'), W('r1.2', 'red.A', '#e74c3c'), W('uno.D9', 'r2.1', '#f1c40f'), W('r2.2', 'yel.A', '#f1c40f'), W('uno.D8', 'r3.1', '#27ae60'), W('r3.2', 'grn.A', '#27ae60'),
      W('red.C', 'uno.GND.1', '#222'), W('yel.C', 'uno.GND.1', '#222'), W('grn.C', 'uno.GND.1', '#222')],
  },
  melody: {
    parts: [UNO, P('bz1', 'buzzer', 480, 130)],
    wires: [W('uno.D8', 'bz1.1', '#2e86de'), W('bz1.2', 'uno.GND.1', '#222')],
  },
  seg7: {
    parts: [UNO, P('s7', 'seg7', 560, 80), P('r1', 'resistor', 330, 150, { ohms: 220 })],
    wires: [W('uno.D2', 's7.a', '#e74c3c'), W('uno.D3', 's7.b', '#e67e22'), W('uno.D4', 's7.c', '#f1c40f'), W('uno.D5', 's7.d', '#27ae60'), W('uno.D6', 's7.e', '#2e86de'), W('uno.D7', 's7.f', '#8e44ad'), W('uno.D8', 's7.g', '#7f8c8d'),
      W('s7.COM', 'r1.2', '#222'), W('r1.1', 'uno.GND.1', '#222')],
  },
  servo: {
    parts: [UNO, P('sv1', 'servo', 520, 110)],
    wires: [W('uno.D9', 'sv1.PWM', '#f39c12'), W('sv1.V+', 'uno.5V', '#e74c3c'), W('sv1.GND', 'uno.GND.1', '#222')],
  },
  breadboard: {
    // Breadboard at (435, 90): column c is at x = 435 + (c - 15.5) * 12, rows a-e at y = 90 - 48 .. 90.
    parts: [UNO, P('bb1', 'bb', 435, 90), P('led1', 'led', 375, 56, { color: 'red' }), P('r1', 'resistor', 417, 66, { ohms: 220 })],
    wires: [W('uno.D8', 'bb1.a17', '#2e86de'), W('bb1.a10', 'bb1.T-3', '#222'), W('bb1.T-1', 'uno.GND.1', '#222')],
  },
  neopixel: {
    parts: [UNO, P('neo1', 'neo', 400, 100, { n: 8 })],
    wires: [W('uno.D6', 'neo1.DIN', '#27ae60'), W('neo1.VCC', 'uno.5V', '#e74c3c'), W('neo1.GND', 'uno.GND.1', '#222')],
  },
  sonar: {
    parts: [UNO, P('us1', 'hcsr04', 580, 120, { cm: 120 }), P('r1', 'resistor', 440, 170, { ohms: 220 }), P('led1', 'led', 400, 80, { color: 'red' })],
    wires: [W('us1.VCC', 'uno.5V', '#e74c3c'), W('us1.TRIG', 'uno.D9', '#f1c40f'), W('us1.ECHO', 'uno.D10', '#27ae60'), W('us1.GND', 'uno.GND.1', '#222'), W('uno.D8', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  dht: {
    parts: [UNO, P('dht1', 'dht22', 580, 120, { temp: 24, hum: 40 })],
    wires: [W('dht1.VCC', 'uno.5V', '#e74c3c'), W('dht1.DATA', 'uno.D2', '#f39c12'), W('dht1.GND', 'uno.GND.1', '#222')],
  },
  oled: {
    parts: [UNO, P('oled1', 'oled', 640, 360, { addr: 60 })],
    wires: [W('oled1.GND', 'uno.GND.2', '#222'), W('oled1.VCC', 'uno.5V', '#e74c3c'), W('oled1.SCL', 'uno.A5', '#f1c40f'), W('oled1.SDA', 'uno.A4', '#2e86de')],
  },
  shiftreg: (() => {
    const parts = [UNO, P('sr1', 'sr595', 380, 140)], wires = [W('sr1.VCC', 'uno.5V', '#e74c3c'), W('sr1.GND', 'uno.GND.1', '#222'), W('sr1.DS', 'uno.D8', '#2e86de'), W('sr1.SHCP', 'uno.D9', '#f1c40f'), W('sr1.STCP', 'uno.D10', '#27ae60'), W('sr1.OE', 'uno.GND.1', '#222')];
    for (let i = 0; i < 8; i++) {
      parts.push(P('r' + (i + 1), 'resistor', 110 + i * 80, 30, { ohms: 220 }), P('led' + (i + 1), 'led', 110 + i * 80, -60, { color: i < 4 ? 'red' : 'green' }));
      wires.push(W('sr1.Q' + i, 'r' + (i + 1) + '.1', '#8e44ad'), W('r' + (i + 1) + '.2', 'led' + (i + 1) + '.A', '#2e86de'), W('led' + (i + 1) + '.C', 'uno.GND.1', '#222'));
    }
    return { parts, wires };
  })(),
  keypad: {
    parts: [UNO, P('kp1', 'keypad', 520, 100)],
    wires: [W('kp1.R1', 'uno.D9', '#e67e22'), W('kp1.R2', 'uno.D8', '#f1c40f'), W('kp1.R3', 'uno.D7', '#27ae60'), W('kp1.R4', 'uno.D6', '#2e86de'), W('kp1.C1', 'uno.D5', '#8e44ad'), W('kp1.C2', 'uno.D4', '#ecf0f1'), W('kp1.C3', 'uno.D3', '#95a5a6'), W('kp1.C4', 'uno.D2', '#e74c3c')],
  },
  stepper: {
    parts: [UNO, P('st1', 'stepper', 540, 120)],
    wires: [W('st1.IN1', 'uno.D8', '#e67e22'), W('st1.IN2', 'uno.D9', '#f1c40f'), W('st1.IN3', 'uno.D10', '#27ae60'), W('st1.IN4', 'uno.D11', '#2e86de'), W('st1.VCC', 'uno.5V', '#e74c3c'), W('st1.GND', 'uno.GND.1', '#222')],
  },
  dht11: {
    parts: [UNO, P('dht1', 'dht11', 580, 120, { temp: 24, hum: 40 })],
    wires: [W('dht1.VCC', 'uno.5V', '#e74c3c'), W('dht1.DATA', 'uno.D2', '#f39c12'), W('dht1.GND', 'uno.GND.1', '#222')],
  },
  nano: {
    parts: [{ id: 'uno', type: 'nano', x: 300, y: 260, rot: 0, props: {} }, P('pot1', 'pot', 520, 420, { ohms: 10000, pos: 0.5 })],
    wires: [W('pot1.SIG', 'uno.A6', '#f39c12'), W('pot1.VCC', 'uno.5V', '#e74c3c'), W('pot1.GND', 'uno.GND.2', '#222')],
  },
  gas: {
    parts: [UNO, P('g1', 'mq2', 560, 520, { gas: 20 }), P('b1', 'buzzer', 440, 520)],
    wires: [W('g1.VCC', 'uno.5V', '#e74c3c'), W('g1.GND', 'uno.GND.3', '#222'), W('g1.OUT', 'uno.A0', '#f39c12'), W('uno.D8', 'b1.1', '#2e86de'), W('b1.2', 'uno.GND.1', '#222')],
  },
  flame: {
    parts: [UNO, P('f1', 'flame', 560, 520, { flame: false })],
    wires: [W('f1.VCC', 'uno.5V', '#e74c3c'), W('f1.GND', 'uno.GND.3', '#222'), W('f1.OUT', 'uno.D2', '#f39c12')],
  },
  encoder: {
    parts: [UNO, P('e1', 'encoder', 560, 500, { pos: 0 })],
    wires: [W('e1.VCC', 'uno.5V', '#e74c3c'), W('e1.GND', 'uno.GND.3', '#222'), W('e1.CLK', 'uno.D2', '#f39c12'), W('e1.DT', 'uno.D3', '#2e86de'), W('e1.SW', 'uno.D4', '#8e44ad')],
  },
  tmp36: {
    parts: [UNO, P('t1', 'tmp36', 560, 520, { temp: 25 })],
    wires: [W('t1.VCC', 'uno.5V', '#e74c3c'), W('t1.GND', 'uno.GND.3', '#222'), W('t1.OUT', 'uno.A0', '#f39c12')],
  },
  therm: {
    parts: [UNO, P('n1', 'ntc', 560, 520, { temp: 25 }), P('r1', 'resistor', 440, 510, { ohms: 10000 }), P('r2', 'resistor', 440, 170, { ohms: 220 }), P('led1', 'led', 400, 80, { color: 'red' })],
    wires: [W('n1.1', 'uno.5V', '#e74c3c'), W('n1.2', 'uno.A0', '#f39c12'), W('r1.1', 'uno.A0', '#f39c12'), W('r1.2', 'uno.GND.3', '#222'), W('uno.D8', 'r2.1', '#2e86de'), W('r2.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.1', '#222')],
  },
  pir: {
    parts: [UNO, P('p1', 'pir', 560, 120, { motion: true }), P('r1', 'resistor', 440, 170, { ohms: 220 }), P('led1', 'led', 400, 80, { color: 'red' })],
    wires: [W('p1.VCC', 'uno.5V', '#e74c3c'), W('p1.GND', 'uno.GND.1', '#222'), W('p1.OUT', 'uno.D2', '#f39c12'), W('uno.D8', 'r1.1', '#2e86de'), W('r1.2', 'led1.A', '#2e86de'), W('led1.C', 'uno.GND.2', '#222')],
  },
  relay: {
    parts: [UNO, P('rl1', 'relay', 560, 140), P('r1', 'resistor', 440, 60, { ohms: 220 }), P('led1', 'led', 400, -20, { color: 'yellow' })],
    wires: [W('uno.D8', 'rl1.IN', '#2e86de'), W('rl1.VCC', 'uno.5V', '#e74c3c'), W('rl1.GND', 'uno.GND.1', '#222'), W('rl1.COM', 'uno.5V', '#e74c3c'), W('rl1.NO', 'r1.1', '#f39c12'), W('r1.2', 'led1.A', '#f39c12'), W('led1.C', 'uno.GND.2', '#222')],
  },
  dcmotor: {
    parts: [UNO, P('m1', 'dcmotor', 520, 120)],
    wires: [W('uno.D9', 'm1.1', '#2e86de'), W('m1.2', 'uno.GND.1', '#222')],
  },
  ledbar: (() => {
    const parts = [UNO, P('lb1', 'ledbar', 560, 80), P('pot1', 'pot', 560, 520, { ohms: 10000, pos: 0.5 })];
    const wires = [W('lb1.COM', 'uno.GND.1', '#222'), W('pot1.SIG', 'uno.A0', '#f39c12'), W('pot1.VCC', 'uno.5V', '#e74c3c'), W('pot1.GND', 'uno.GND.3', '#222')];
    const cols = ['#e74c3c', '#e67e22', '#f1c40f', '#27ae60', '#2e86de', '#8e44ad', '#ecf0f1', '#95a5a6', '#e74c3c', '#2e86de'];
    for (let i = 0; i < 10; i++) wires.push(W('uno.D' + (i + 2), 'lb1.L' + (i + 1), cols[i]));
    return { parts, wires };
  })(),
  seg4: (() => {
    const parts = [UNO, P('s4', 'seg4', 560, 80)];
    const cols = ['#e74c3c', '#e67e22', '#f1c40f', '#27ae60', '#2e86de', '#8e44ad', '#ecf0f1', '#95a5a6'];
    const segs = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'dp'];
    const wires = segs.map((s, i) => W('uno.D' + (i + 2), 's4.' + s, cols[i]));
    for (let j = 0; j < 4; j++) wires.push(W('uno.D' + (10 + j), 's4.D' + (j + 1), '#222'));
    return { parts, wires };
  })(),
  joystick: {
    parts: [UNO, P('j1', 'joystick', 560, 520, { x: 0.5, y: 0.5 })],
    wires: [W('j1.VCC', 'uno.5V', '#e74c3c'), W('j1.GND', 'uno.GND.3', '#222'), W('j1.VRX', 'uno.A0', '#f39c12'), W('j1.VRY', 'uno.A1', '#27ae60'), W('j1.SW', 'uno.D2', '#2e86de')],
  },
};
