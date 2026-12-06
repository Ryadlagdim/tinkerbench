// Circuit presets for the built-in examples. Coordinates are world pixels.
// The Uno sits at (300, 260). Pin x positions: D13=350 D12=364 D11=378 D10=392 D9=406 D8=420
// D7=448 D6=462 D5=476 D4=490 D3=504 D2=518; top header y=270, bottom header y=430.
const UNO = { id: 'uno', type: 'uno', x: 300, y: 260, rot: 0, props: {} };
const P = (id, type, x, y, props = {}, rot = 0) => ({ id, type, x, y, rot, props });
const W = (a, b, color) => ({ a, b, color });

export const circuits = {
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
};
