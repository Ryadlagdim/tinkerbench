// SVG drawing for each part (local coordinates). Live bits carry classes the app updates each frame.
import { PART_TYPES, BB_ROWS, BB_RAILS } from './parts.js';

const COL = { red: '#ff3b3b', green: '#27e06b', blue: '#3b82ff', yellow: '#ffd23b', white: '#f4f4f4', orange: '#ff9b3b' };
export const ledColor = (c) => COL[c] || c;

const BAND = ['#000', '#8b4513', '#e22', '#f90', '#ee0', '#2a2', '#22d', '#92d', '#888', '#fff'];
export function bands(ohms) {
  let o = Math.max(1, Math.round(+ohms || 1)), mult = 0;
  while (o >= 100) { o = Math.round(o / 10); mult++; }
  if (o < 10) { o *= 10; mult--; }
  const d = String(o);
  const m = mult < 0 ? '#c9b037' : BAND[Math.min(mult, 9)];
  return [BAND[+d[0]], BAND[+d[1]], m];
}
export function fmtOhms(o) {
  o = +o;
  if (o >= 1e6) return +(o / 1e6).toFixed(2) + 'M';
  if (o >= 1e3) return +(o / 1e3).toFixed(2) + 'k';
  return o + '';
}

const leg = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#c9ced3" stroke-width="2"/>`;
const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" data-drag="1"/>`;

export function drawPart(p) {
  const t = p.type, props = p.props || {};
  switch (t) {
    case 'led': {
      const c = ledColor(props.color);
      return `${leg(-6, 12, 34)}${leg(6, 12, 34)}<g data-drag="1">
        <circle class="lg" r="24" fill="${c}" opacity="0" style="filter:blur(5px)"/>
        <rect x="-11" y="0" width="22" height="13" fill="${c}" opacity=".5"/>
        <circle r="11" cy="0" fill="${c}" opacity=".55"/><circle class="lb" r="11" fill="#fff" opacity="0"/>
        <rect x="-13" y="10" width="26" height="4" rx="1" fill="${c}" opacity=".7"/></g>${frame(-14, -14, 28, 30)}
        <text class="partname" y="-18">${p.id}</text>`;
    }
    case 'rgb': {
      return `${leg(-18, 12, 34)}${leg(-6, 12, 34)}${leg(6, 12, 34)}${leg(18, 12, 34)}<g data-drag="1">
        <circle class="lgR" r="26" fill="#ff2020" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgG" r="26" fill="#20ff40" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgB" r="26" fill="#2050ff" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <rect x="-14" y="0" width="28" height="13" fill="#dfe6ee" opacity=".45"/><circle r="14" fill="#dfe6ee" opacity=".5"/>
        <circle class="lbR" r="9" fill="#f33" opacity="0" style="mix-blend-mode:screen"/><circle class="lbG" r="9" fill="#3f4" opacity="0" style="mix-blend-mode:screen"/><circle class="lbB" r="9" fill="#35f" opacity="0" style="mix-blend-mode:screen"/></g>${frame(-18, -16, 36, 32)}
        <text class="partname" y="-20">${p.id}</text>`;
    }
    case 'resistor': {
      const b = bands(props.ohms);
      return `        <line x1="-36" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <rect x="-22" y="-7" width="44" height="14" rx="6" fill="#d9b98a" data-drag="1"/>
        <rect x="-14" y="-7" width="4" height="14" fill="${b[0]}"/><rect x="-6" y="-7" width="4" height="14" fill="${b[1]}"/><rect x="2" y="-7" width="4" height="14" fill="${b[2]}"/><rect x="12" y="-7" width="3" height="14" fill="#c9b037"/>
        ${frame(-24, -9, 48, 18)}<text class="partname" y="-14">${fmtOhms(props.ohms)}&#937;</text>`;
    }
    case 'button':
      return `<line x1="-36" y1="0" x2="-16" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="16" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <rect x="-17" y="-17" width="34" height="34" rx="5" fill="#3a3f46" data-drag="1"/>
        <circle class="bcap" r="10" fill="#d33" stroke="#711" stroke-width="2" data-act="press" style="cursor:pointer"/>
        <text class="partname" y="-22">${p.id}</text>`;
    case 'switch':
      return `${leg(-12, 10, 24)}${leg(0, 10, 24)}${leg(12, 10, 24)}
        <rect x="-18" y="-10" width="36" height="22" rx="3" fill="#2d3238" data-drag="1"/>
        <rect x="-12" y="-4" width="24" height="8" rx="2" fill="#111"/>
        <rect class="lever" x="${props.on ? 2 : -12}" y="-8" width="10" height="16" rx="2" fill="#ccd" data-act="toggle" style="cursor:pointer"/>
        <text class="partname" y="-15">${p.id}</text>`;
    case 'pot':
      return `${leg(-12, 18, 36)}${leg(0, 18, 36)}${leg(12, 18, 36)}
        <rect x="-24" y="-24" width="48" height="44" rx="6" fill="#2f5d94" data-drag="1"/>
        <circle r="15" fill="#d9dee3" stroke="#8b96a1" stroke-width="2" data-act="turn" style="cursor:grab"/>
        <line class="pk" x1="0" y1="0" x2="0" y2="-12" stroke="#2f5d94" stroke-width="3" stroke-linecap="round" data-act="turn" transform="rotate(${-135 + 270 * (+props.pos || 0)})"/>
        <text class="partname" y="-29">${p.id}</text>`;
    case 'buzzer':
      return `${leg(-6, 10, 32)}${leg(6, 10, 32)}
        <circle r="19" fill="#1b1d20" stroke="#444" stroke-width="2" data-drag="1"/><circle r="4" fill="#000"/>
        <g class="bw" opacity="0" fill="none" stroke="#9fe" stroke-width="2"><path d="M22 -8 a14 14 0 0 1 0 16"/><path d="M28 -13 a22 22 0 0 1 0 26"/></g>
        <text x="-8" y="-6" fill="#aaa" font-size="8" text-anchor="middle">+</text><text class="partname" y="-25">${p.id}</text>`;
    case 'servo':
      return `${leg(-12, 16, 26)}${leg(0, 16, 26)}${leg(12, 16, 26)}
        <rect x="-38" y="-16" width="76" height="32" rx="4" fill="#2c3e50" data-drag="1"/>
        <rect x="-44" y="-4" width="8" height="8" fill="#2c3e50"/>
        <circle cx="-20" cy="0" r="9" fill="#1a252f"/>
        <g class="horn" transform="translate(-20 0) rotate(-90)"><rect x="-3" y="-3" width="30" height="6" rx="3" fill="#eee"/><circle r="4" fill="#bbb"/></g>
        <text class="partname" y="-22">${p.id}</text>`;
    case 'seg7': {
      const S = {
        a: [-14, -32, 28, 6], g: [-14, -3, 28, 6], d: [-14, 26, 28, 6], f: [-20, -28, 6, 28], b: [14, -28, 6, 28], e: [-20, 2, 6, 28], c: [14, 2, 6, 28],
      };
      return `<rect x="-58" y="-46" width="116" height="92" rx="6" fill="#16181b" data-drag="1"/>
        ${Object.entries(S).map(([k, [x, y, w, h]]) => `<rect class="sg-${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#3a1717"/>`).join('')}
        <circle class="sg-dp" cx="28" cy="29" r="3.5" fill="#3a1717"/>
        <line x1="-48" y1="46" x2="-48" y2="52" stroke="#c9ced3" stroke-width="2"/>${[-36, -24, -12, 0, 12, 24, 36, 48].map((x) => `<line x1="${x}" y1="46" x2="${x}" y2="52" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <text class="partname" y="-52">${p.id}</text>`;
    }
    case 'ldr':
      return `${leg(-6, 12, 34)}${leg(6, 12, 34)}
        <circle r="17" fill="#c9a24a" stroke="#7a5d1c" stroke-width="2" data-drag="1"/>
        <path d="M-10 -6 h20 M-10 0 h20 M-10 6 h20" stroke="#7a5d1c" stroke-width="2" fill="none" stroke-dasharray="6 3"/>
        <text class="partname" y="-22">${p.id}</text>${frame(-18, -18, 36, 36)}`;
    case 'lcd1602':
      return `<rect x="-100" y="-34" width="200" height="72" rx="5" fill="#1c3b2a" data-drag="1"/>
        <rect x="-92" y="-26" width="184" height="46" rx="3" fill="#7fbf3f"/>
        <g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="14" fill="#10250a" style="white-space:pre">
          <text class="lcdr0" x="-88" y="-6" textLength="176" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text>
          <text class="lcdr1" x="-88" y="14" textLength="176" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text></g>
        <text x="-96" y="32" fill="#9fb0c0" font-size="7">LCD1602 (power pins are decorative)</text>
        ${[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((x) => `<line x1="${x}" y1="38" x2="${x}" y2="44" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <text class="partname" y="-40">${p.id}</text>`;
    case 'bb': {
      const holes = PART_TYPES.bb.pins.map((q) => `<rect x="${q.x - 2.5}" y="${q.y - 2.5}" width="5" height="5" rx="1" fill="#4a4f55"/>`).join('');
      const nums = Array.from({ length: 6 }, (_, i) => { const c = i === 0 ? 1 : i * 5; const x = (c - 15.5) * 12; return `<text x="${x}" y="-56" fill="#8a8f95" font-size="6" text-anchor="middle">${c}</text><text x="${x}" y="84" fill="#8a8f95" font-size="6" text-anchor="middle">${c}</text>`; }).join('');
      const letters = Object.entries(BB_ROWS).map(([r, y]) => `<text x="-186" y="${y + 2}" fill="#8a8f95" font-size="6" text-anchor="middle">${r}</text><text x="186" y="${y + 2}" fill="#8a8f95" font-size="6" text-anchor="middle">${r}</text>`).join('');
      const rails = Object.entries(BB_RAILS).map(([r, y]) => `<line x1="-156" y1="${y + (y < 0 ? -7 : 7)}" x2="156" y2="${y + (y < 0 ? -7 : 7)}" stroke="${r[1] === '+' ? '#e74c3c' : '#3b82f6'}" stroke-width="1.5"/><text x="-166" y="${y + 2}" fill="${r[1] === '+' ? '#e74c3c' : '#3b82f6'}" font-size="8" text-anchor="middle">${r[1]}</text>`).join('');
      return `<rect x="-194" y="-98" width="388" height="218" rx="8" fill="#e9e5d8" stroke="#bdb8a8" stroke-width="2" data-drag="1"/>
        <rect x="-186" y="9" width="372" height="12" fill="#cfcabb" data-drag="1"/><text x="0" y="18" fill="#9a957f" font-size="7" text-anchor="middle" pointer-events="none">drag the board here</text>${rails}${nums}${letters}${holes}
        <text class="partname" y="-104">${p.id}</text>`;
    }
    case 'neo': {
      const n = Math.max(1, Math.min(16, +props.n || 8));
      let px = '';
      for (let i = 0; i < n; i++) px += `<rect x="${i * 20 - 8}" y="-8" width="16" height="16" rx="2" fill="#d8d8d8"/><circle class="ng${i}" cx="${i * 20}" cy="0" r="14" fill="#fff" opacity="0" style="filter:blur(5px)"/><circle class="np${i}" cx="${i * 20}" cy="0" r="5.5" fill="#222" stroke="#999" stroke-width=".8"/>`;
      return `${leg(-12, 14, 30)}${leg(0, 14, 30)}${leg(12, 14, 30)}
        <rect x="-16" y="-14" width="${n * 20 + 4}" height="28" rx="3" fill="#20242a" data-drag="1"/>${px}
        <text class="partname" y="-20">${p.id}</text>`;
    }
    case 'hcsr04':
      return `${leg(-18, 20, 34)}${leg(-6, 20, 34)}${leg(6, 20, 34)}${leg(18, 20, 34)}
        <rect x="-36" y="-22" width="72" height="42" rx="3" fill="#1f6fb5" data-drag="1"/>
        <circle cx="-17" cy="-3" r="13" fill="#c8ccd0" stroke="#7b8087" stroke-width="2"/><circle cx="-17" cy="-3" r="8" fill="#555"/>
        <circle cx="17" cy="-3" r="13" fill="#c8ccd0" stroke="#7b8087" stroke-width="2"/><circle cx="17" cy="-3" r="8" fill="#555"/>
        <text x="0" y="15" fill="#cfe6ff" font-size="7" text-anchor="middle">HC-SR04</text>
        <text class="partname" y="-28">${p.id} ${props.cm} cm</text>`;
    case 'dht22':
      return `${leg(-18, 14, 34)}${leg(-6, 14, 34)}${leg(6, 14, 34)}${leg(18, 14, 34)}
        <rect x="-24" y="-36" width="48" height="50" rx="4" fill="#e8ecef" stroke="#aab" data-drag="1"/>
        ${[-28, -22, -16, -10, -4, 2].map((y) => `<line x1="-16" y1="${y}" x2="16" y2="${y}" stroke="#b9c0c6" stroke-width="2"/>`).join('')}
        <text x="0" y="10" fill="#334" font-size="7" text-anchor="middle">DHT22</text>
        <text class="partname" y="-42">${p.id} ${props.temp}&deg;C ${props.hum}%</text>`;
    case 'gnd':
      return `<line x1="0" y1="0" x2="0" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-10" y1="8" x2="10" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-6" y1="12" x2="6" y2="12" stroke="#ccc" stroke-width="2"/><line x1="-2" y1="16" x2="2" y2="16" stroke="#ccc" stroke-width="2"/>${frame(-12, 0, 24, 18)}`;
    case 'vcc':
      return `<line x1="0" y1="0" x2="0" y2="-8" stroke="#e74c3c" stroke-width="2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="#e74c3c" stroke-width="2"/><text y="-14" fill="#e74c3c" font-size="9" text-anchor="middle">5V</text>${frame(-12, -18, 24, 18)}`;
    case 'uno': {
      const pins = PART_TYPES.uno.pins;
      const lbl = (n) => (n.startsWith('D') ? n.slice(1) : n === 'AREF' ? 'AR' : n.startsWith('GND') ? 'G' : n === '3V3' ? '3V' : n === 'RESET' ? 'RS' : n);
      return `<rect width="270" height="180" rx="10" fill="#0e7490" data-drag="1"/>
        <rect x="-18" y="48" width="42" height="40" rx="3" fill="#aab" opacity=".85"/>
        <rect x="-10" y="112" width="34" height="34" rx="3" fill="#222"/>
        <rect x="22" y="3" width="228" height="14" rx="2" fill="#111"/><rect x="62" y="163" width="170" height="14" rx="2" fill="#111"/>
        <rect x="95" y="62" width="110" height="34" rx="3" fill="#222"/><text x="150" y="83" fill="#aaa" font-size="9" text-anchor="middle">ATmega328P</text>
        <text x="140" y="130" fill="#e6f7fb" font-size="15" font-weight="700" text-anchor="middle">ARDUINO UNO</text>
        <circle class="lg" cx="222" cy="40" r="10" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><circle cx="222" cy="40" r="4" fill="#ff9b3b" opacity=".4"/><circle class="lb" cx="222" cy="40" r="4" fill="#fff" opacity="0"/>
        <text x="222" y="56" fill="#e6f7fb" font-size="8" text-anchor="middle">L</text>
        ${pins.map((q) => `<text class="pinlbl" x="${q.x}" y="${q.side === 'top' ? 29 : 156}">${lbl(q.n)}</text>`).join('')}`;
    }
  }
  return '';
}
