// SVG drawing for each part (local coordinates). Live bits carry classes the app updates each frame.
// Gradients and filters live in SVG_DEFS, inserted once at the svg root by app.js.
import { PART_TYPES, BB_ROWS, BB_RAILS } from './parts.js';

const COL = { red: '#ff3b3b', green: '#27e06b', blue: '#3b82ff', yellow: '#ffd23b', white: '#f4f4f4', orange: '#ff9b3b' };
export const ledColor = (c) => COL[c] || c;

/** Shared defs (gradients, filters). Inserted once into the circuit svg. */
export const SVG_DEFS = `<defs>
  <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8ecf0"/><stop offset=".45" stop-color="#b9c0c8"/><stop offset=".55" stop-color="#8f979f"/><stop offset="1" stop-color="#c9ced3"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d27a"/><stop offset=".5" stop-color="#c9a24a"/><stop offset="1" stop-color="#e8c35a"/></linearGradient>
  <linearGradient id="gBlack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset=".25" stop-color="#2c3138"/><stop offset="1" stop-color="#171a1e"/></linearGradient>
  <linearGradient id="gPcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7a4f"/><stop offset="1" stop-color="#175233"/></linearGradient>
  <linearGradient id="gPcbBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6fc0"/><stop offset="1" stop-color="#17457e"/></linearGradient>
  <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14a3b8"/><stop offset="1" stop-color="#0b6b80"/></linearGradient>
  <linearGradient id="gTan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecd2a2"/><stop offset=".5" stop-color="#d9b98a"/><stop offset="1" stop-color="#b8945f"/></linearGradient>
  <linearGradient id="gServo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d6ea8"/><stop offset="1" stop-color="#203b5c"/></linearGradient>
  <radialGradient id="gDome" cx=".38" cy=".32" r=".9"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".6" stop-color="#eef0e8" stop-opacity=".9"/><stop offset="1" stop-color="#c8cabc" stop-opacity=".95"/></radialGradient>
  <radialGradient id="gGlass" cx=".35" cy=".25" r="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".4" stop-color="#ffffff" stop-opacity=".15"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
  <radialGradient id="gShadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>`;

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

const leg = (x, y1, y2, w = 2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#c9ced3" stroke-width="${w}"/>`;
const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" data-drag="1"/>`;
const hole = (x, y, r = 2.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0d1117" stroke="#5a616a" stroke-width="1"/>`;

export function drawPart(p) {
  const t = p.type, props = p.props || {};
  switch (t) {
    case 'led': {
      const c = ledColor(props.color);
      return `${leg(-6, 14, 34)}${leg(6, 12, 34)}<g data-drag="1">
        <circle class="lg" r="24" fill="${c}" opacity="0" style="filter:blur(5px)"/>
        <path d="M-11 12 L-11 -3 A11 11 0 1 1 11 -3 L11 12 Z" fill="${c}" opacity=".5"/>
        <path d="M-11 12 L-11 -3 A11 11 0 1 1 11 -3 L11 12 Z" fill="url(#gGlass)" opacity=".5"/>
        <path d="M-6 8 L-4 -4 L4 -4 L6 8 Z" fill="#fff" opacity=".45"/>
        <rect x="-2" y="-5" width="4" height="3" fill="#fff" opacity=".6"/>
        <circle class="lb" r="11" fill="#fff" opacity="0"/>
        <rect x="-13.5" y="10" width="27" height="4.5" rx="1.5" fill="${c}" opacity=".8"/>
        <rect x="-13.5" y="10" width="27" height="1.6" rx=".8" fill="#fff" opacity=".35"/></g>${frame(-14, -14, 28, 30)}
        <text class="partname" y="-18">${p.id}</text>`;
    }
    case 'rgb': {
      return `${leg(-18, 12, 34)}${leg(-6, 12, 34)}${leg(6, 12, 34)}${leg(18, 12, 34)}<g data-drag="1">
        <circle class="lgR" r="26" fill="#ff2020" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgG" r="26" fill="#20ff40" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgB" r="26" fill="#2050ff" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <path d="M-14 12 L-14 -4 A14 14 0 1 1 14 -4 L14 12 Z" fill="#dfe6ee" opacity=".38"/>
        <path d="M-14 12 L-14 -4 A14 14 0 1 1 14 -4 L14 12 Z" fill="url(#gGlass)" opacity=".5"/>
        <rect x="-8" y="-6" width="4" height="3" fill="#f33" opacity=".8"/><rect x="-1.5" y="-6" width="4" height="3" fill="#3f4" opacity=".8"/><rect x="5" y="-6" width="4" height="3" fill="#35f" opacity=".8"/>
        <circle class="lbR" r="9" fill="#f33" opacity="0" style="mix-blend-mode:screen"/><circle class="lbG" r="9" fill="#3f4" opacity="0" style="mix-blend-mode:screen"/><circle class="lbB" r="9" fill="#35f" opacity="0" style="mix-blend-mode:screen"/>
        <rect x="-16" y="10" width="32" height="4.5" rx="1.5" fill="#cfd6dd" opacity=".8"/></g>${frame(-18, -16, 36, 32)}
        <text class="partname" y="-20">${p.id}</text>`;
    }
    case 'resistor': {
      const b = bands(props.ohms);
      return `<line x1="-36" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><rect x="-22" y="-7.5" width="44" height="15" rx="7" fill="url(#gTan)"/>
        <ellipse cx="-20" cy="0" rx="3.5" ry="6.5" fill="#c8a76e"/><ellipse cx="20" cy="0" rx="3.5" ry="6.5" fill="#c8a76e"/>
        <rect x="-14" y="-7.5" width="4" height="15" fill="${b[0]}"/><rect x="-6" y="-7.5" width="4" height="15" fill="${b[1]}"/><rect x="2" y="-7.5" width="4" height="15" fill="${b[2]}"/><rect x="12" y="-7.5" width="3" height="15" fill="#c9b037"/>
        <rect x="-22" y="-7.5" width="44" height="4" rx="2" fill="#fff" opacity=".22"/></g>
        ${frame(-24, -9, 48, 18)}<text class="partname" y="-14">${fmtOhms(props.ohms)}&#937;</text>`;
    }
    case 'diode':
      return `<line x1="-36" y1="0" x2="-16" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="16" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><rect x="-16" y="-5" width="32" height="10" rx="5" fill="#c94f2a"/>
        <rect x="-16" y="-5" width="32" height="3" rx="1.5" fill="#fff" opacity=".25"/>
        <rect x="8" y="-5" width="5" height="10" fill="#1c1c1c"/>
        <rect x="-16" y="-5" width="32" height="10" rx="5" fill="none" stroke="#7e2f16" stroke-width="1"/></g>
        ${frame(-18, -7, 36, 14)}<text class="partname" y="-12">${p.id}</text>`;
    case 'ntc':
      return `<line x1="-36" y1="0" x2="-8" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="8" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><circle r="9" fill="#20242a" stroke="#3c434c" stroke-width="1.5"/>
        <circle cx="-3" cy="-3" r="3.5" fill="#3a4149" opacity=".9"/></g>
        ${frame(-11, -11, 22, 22)}<text class="partname" y="-16">${p.id} ${props.temp}&deg;C</text>`;
    case 'button':
      return `<line x1="-36" y1="0" x2="-16" y2="0" stroke="#c9ced3" stroke-width="2"/><line x1="16" y1="0" x2="36" y2="0" stroke="#c9ced3" stroke-width="2"/>
        <g data-drag="1"><rect x="-17" y="-17" width="34" height="34" rx="5" fill="url(#gBlack)"/>
        <rect x="-14" y="-14" width="28" height="28" rx="4" fill="none" stroke="#565e68" stroke-width="1"/>
        <circle cx="-11" cy="-11" r="2" fill="#565e68"/><circle cx="11" cy="-11" r="2" fill="#565e68"/><circle cx="-11" cy="11" r="2" fill="#565e68"/><circle cx="11" cy="11" r="2" fill="#565e68"/></g>
        <circle class="bcap" r="10" fill="#d33" stroke="#711" stroke-width="2" data-act="press" style="cursor:pointer"/>
        <circle r="5.5" fill="#e66" opacity=".5" pointer-events="none"/>
        <text class="partname" y="-22">${p.id}</text>`;
    case 'switch':
      return `${leg(-12, 10, 24)}${leg(0, 10, 24)}${leg(12, 10, 24)}
        <g data-drag="1"><rect x="-18" y="-10" width="36" height="22" rx="3" fill="url(#gMetal)" stroke="#6b7078"/>
        ${hole(-14, 1, 2)}${hole(14, 1, 2)}
        <rect x="-11" y="-5" width="22" height="10" rx="2" fill="#14161a"/></g>
        <rect class="lever" x="${props.on ? 2 : -12}" y="-8" width="10" height="16" rx="2" fill="#d5dae2" stroke="#878e98" data-act="toggle" style="cursor:pointer"/>
        <line x1="${props.on ? 7 : -7}" y1="-6" x2="${props.on ? 7 : -7}" y2="6" stroke="#9aa1ab" pointer-events="none"/>
        <text class="partname" y="-15">${p.id}</text>`;
    case 'pot':
      return `${leg(-12, 18, 36)}${leg(0, 18, 36)}${leg(12, 18, 36)}
        <g data-drag="1"><circle r="24" fill="url(#gMetal)" stroke="#7c848d" stroke-width="1.5"/>
        <circle r="19.5" fill="#2b3947" stroke="#4a5866"/></g>
        <circle r="15" fill="#e2e7ec" stroke="#98a1ab" stroke-width="2" data-act="turn" style="cursor:grab"/>
        <path d="M-15 0 A15 15 0 0 1 15 0" fill="none" stroke="#b3bac2" stroke-width="1" pointer-events="none"/>
        <line class="pk" x1="0" y1="0" x2="0" y2="-12" stroke="#2f5d94" stroke-width="3.5" stroke-linecap="round" data-act="turn" transform="rotate(${-135 + 270 * (+props.pos || 0)})"/>
        <text class="partname" y="-29">${p.id}</text>`;
    case 'buzzer':
      return `${leg(-6, 10, 32)}${leg(6, 10, 32)}
        <g data-drag="1"><circle r="19" fill="url(#gBlack)" stroke="#4a4f57" stroke-width="2"/>
        <circle r="13.5" fill="none" stroke="#33383f" stroke-width="2.5"/>
        <circle r="4" fill="#0a0c0e" stroke="#33383f"/>
        <text x="-9" y="-7" fill="#9aa3ad" font-size="8" text-anchor="middle">+</text></g>
        <g class="bw" opacity="0" fill="none" stroke="#9fe" stroke-width="2"><path d="M22 -8 a14 14 0 0 1 0 16"/><path d="M28 -13 a22 22 0 0 1 0 26"/></g>
        <text class="partname" y="-25">${p.id}</text>`;
    case 'servo':
      return `<g stroke-width="2.5" fill="none"><path d="M-12 4 L-12 26" stroke="#7b4a2c"/><path d="M0 4 L0 26" stroke="#c0392b"/><path d="M12 4 L12 26" stroke="#e67e22"/></g>
        <g data-drag="1"><rect x="-38" y="-16" width="76" height="32" rx="4" fill="url(#gServo)"/>
        <rect x="-46" y="-5" width="9" height="10" rx="2" fill="#2c4a6e"/>${hole(-41.5, 0, 1.8)}
        <rect x="37" y="-5" width="9" height="10" rx="2" fill="#2c4a6e"/>${hole(41.5, 0, 1.8)}
        <rect x="-30" y="-12" width="46" height="9" rx="2" fill="#dfe4ea" opacity=".92"/>
        <text x="-7" y="-5.5" font-size="6" fill="#20303f" text-anchor="middle" font-weight="700">SG90 9g</text>
        <circle cx="-20" cy="0" r="10" fill="#152637" stroke="#0d1a28"/></g>
        <g class="horn" transform="translate(-20 0) rotate(-90)"><rect x="-3" y="-3" width="30" height="6" rx="3" fill="#f2f4f6" stroke="#b9bfc6"/><circle cx="22" cy="0" r="1.6" fill="#aab"/><circle r="4.5" fill="#dfe3e8" stroke="#9aa1a9"/></g>
        <text class="partname" y="-22">${p.id}</text>`;
    case 'seg7': {
      const S = {
        a: [-14, -32, 28, 6], g: [-14, -3, 28, 6], d: [-14, 26, 28, 6], f: [-20, -28, 6, 28], b: [14, -28, 6, 28], e: [-20, 2, 6, 28], c: [14, 2, 6, 28],
      };
      return `<g data-drag="1"><rect x="-58" y="-46" width="116" height="92" rx="6" fill="url(#gBlack)" stroke="#33383f"/>
        <rect x="-52" y="-40" width="104" height="80" rx="4" fill="#241f22"/>
        ${Object.entries(S).map(([k, [x, y, w, h]]) => `<rect class="sg-${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="#3a1717"/>`).join('')}
        <circle class="sg-dp" cx="28" cy="29" r="3.5" fill="#3a1717"/></g>
        ${[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((x) => `<line x1="${x}" y1="46" x2="${x}" y2="52" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <text class="partname" y="-52">${p.id}</text>`;
    }
    case 'seg4': {
      const S = {
        a: [-14, -32, 28, 6], g: [-14, -3, 28, 6], d: [-14, 26, 28, 6], f: [-20, -28, 6, 28], b: [14, -28, 6, 28], e: [-20, 2, 6, 28], c: [14, 2, 6, 28],
      };
      const digits = [-75, -25, 25, 75];
      let body = '';
      digits.forEach((cx, j) => {
        body += `<g transform="translate(${cx} 0)">${Object.entries(S).map(([k, [x, y, w, h]]) => `<rect class="sg-${k}${j + 1}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="#3a1717"/>`).join('')}<circle class="sg-dp${j + 1}" cx="28" cy="29" r="3.5" fill="#3a1717"/></g>`;
      });
      return `<g data-drag="1"><rect x="-104" y="-46" width="208" height="92" rx="6" fill="url(#gBlack)" stroke="#33383f"/>
        <rect x="-98" y="-40" width="196" height="80" rx="4" fill="#241f22"/>${body}
        <rect x="-6" y="-8" width="4" height="4" fill="#3a1717" transform="translate(-46 0)"/></g>
        ${PART_TYPES.seg4.pins.map((q) => `<line x1="${q.x}" y1="46" x2="${q.x}" y2="52" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <text class="partname" y="-52">${p.id}</text>`;
    }
    case 'ledbar': {
      let wins = '';
      for (let i = 0; i < 10; i++) wins += `<rect class="lbw${i + 1}" x="${-50 + i * 11}" y="-13" width="8" height="26" rx="1.5" fill="#33151a"/>`;
      return `${PART_TYPES.ledbar.pins.map((q) => `<line x1="${q.x}" y1="20" x2="${q.x}" y2="30" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <g data-drag="1"><rect x="-58" y="-20" width="132" height="40" rx="4" fill="url(#gBlack)" stroke="#33383f"/>
        <rect x="-54" y="-16" width="124" height="32" rx="2" fill="#201417"/>${wins}</g>
        <text class="partname" y="-26">${p.id}</text>`;
    }
    case 'ldr':
      return `${leg(-6, 12, 34)}${leg(6, 12, 34)}
        <g data-drag="1"><circle r="17" fill="#c9a24a" stroke="#7a5d1c" stroke-width="2"/>
        <circle r="14" fill="#8a4b2a"/>
        <path d="M-9 -8 Q-4 -11 0 -8 T9 -8 M-11 -2 Q-5 -5 0 -2 T11 -2 M-9 4 Q-4 1 0 4 T9 4 M-6 10 Q-2 8 2 10 T8 9" stroke="#e8d9a8" stroke-width="2" fill="none"/>
        <circle r="17" fill="url(#gGlass)" opacity=".35"/></g>
        <text class="partname" y="-22">${p.id}</text>${frame(-18, -18, 36, 36)}`;
    case 'lcd1602':
      return `<g data-drag="1"><rect x="-100" y="-34" width="200" height="72" rx="5" fill="url(#gPcb)" stroke="#144430"/>
        ${hole(-94, -28)}${hole(94, -28)}${hole(-94, 32)}${hole(94, 32)}
        <rect x="-92" y="-26" width="184" height="46" rx="3" fill="#10151c" stroke="#3a4149" stroke-width="2"/>
        <rect x="-88" y="-22" width="176" height="38" rx="2" fill="#8fd44e"/>
        <rect x="-88" y="-22" width="176" height="10" rx="2" fill="#b8e986" opacity=".5"/></g>
        <g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="14" fill="#1c3313" style="white-space:pre">
          <text class="lcdr0" x="-84" y="-6" textLength="168" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text>
          <text class="lcdr1" x="-84" y="14" textLength="168" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text></g>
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
      for (let i = 0; i < n; i++) px += `<g><rect x="${i * 20 - 8}" y="-8" width="16" height="16" rx="2" fill="#e8e8e8" stroke="#b9b9b9"/><circle cx="${i * 20 - 4}" cy="-4" r="1" fill="#c9b037"/><circle cx="${i * 20 + 4}" cy="-4" r="1" fill="#c9b037"/><circle class="ng${i}" cx="${i * 20}" cy="0" r="14" fill="#fff" opacity="0" style="filter:blur(5px)"/><circle class="np${i}" cx="${i * 20}" cy="0" r="5.5" fill="#222" stroke="#999" stroke-width=".8"/></g>`;
      return `${leg(-12, 14, 30)}${leg(0, 14, 30)}${leg(12, 14, 30)}
        <rect x="-16" y="-14" width="${n * 20 + 4}" height="28" rx="3" fill="#20242a" data-drag="1"/>${px}
        <text class="partname" y="-20">${p.id}</text>`;
    }
    case 'hcsr04': {
      const can = (cx) => `<circle cx="${cx}" cy="-3" r="13" fill="url(#gMetal)" stroke="#7b8087" stroke-width="2"/><circle cx="${cx}" cy="-3" r="9" fill="#5a616a"/><circle cx="${cx}" cy="-3" r="9" fill="none" stroke="#454b52" stroke-width="1" stroke-dasharray="2 2"/><circle cx="${cx}" cy="-3" r="5" fill="none" stroke="#454b52" stroke-width="1" stroke-dasharray="2 2"/>`;
      return `${leg(-18, 20, 34)}${leg(-6, 20, 34)}${leg(6, 20, 34)}${leg(18, 20, 34)}
        <g data-drag="1"><rect x="-36" y="-22" width="72" height="42" rx="3" fill="url(#gPcbBlue)" stroke="#123a63"/>
        ${can(-17)}${can(17)}
        <rect x="-5" y="-20" width="10" height="6" rx="1" fill="url(#gMetal)"/>
        <text x="0" y="15" fill="#cfe6ff" font-size="7" text-anchor="middle">HC-SR04</text></g>
        <text class="partname" y="-28">${p.id} ${props.cm} cm</text>`;
    }
    case 'dht22':
      return `${leg(-18, 14, 34)}${leg(-6, 14, 34)}${leg(6, 14, 34)}${leg(18, 14, 34)}
        <g data-drag="1"><rect x="-24" y="-36" width="48" height="50" rx="4" fill="#e8ecef" stroke="#aab"/>
        ${[-28, -22, -16, -10, -4, 2].map((y) => `<line x1="-16" y1="${y}" x2="16" y2="${y}" stroke="#b9c0c6" stroke-width="2"/>`).join('')}
        <rect x="-24" y="-36" width="48" height="10" rx="4" fill="#fff" opacity=".5"/>
        <text x="0" y="10" fill="#334" font-size="7" text-anchor="middle">DHT22</text></g>
        <text class="partname" y="-42">${p.id} ${props.temp}&deg;C ${props.hum}%</text>`;
    case 'tmp36':
      return `${leg(-12, 12, 34)}${leg(0, 12, 34)}${leg(12, 12, 34)}
        <g data-drag="1"><path d="M-14 12 L-14 -8 A14 14 0 0 1 14 -8 L14 12 Z" fill="url(#gBlack)" stroke="#3c434c"/>
        <rect x="-14" y="4" width="28" height="8" fill="#14171b"/>
        <text x="0" y="0" fill="#cfd6dd" font-size="6.5" text-anchor="middle">TMP36</text></g>
        <text class="partname" y="-18">${p.id} ${props.temp}&deg;C</text>`;
    case 'pir':
      return `${leg(-12, 26, 42)}${leg(0, 26, 42)}${leg(12, 26, 42)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="44" rx="3" fill="url(#gPcb)" stroke="#144430"/>
        <circle cx="0" cy="-6" r="16" fill="url(#gDome)" stroke="#b8baac" stroke-width="1.5"/>
        <path d="M-11 -13 A16 16 0 0 1 11 -13 M-15 -4 A16 16 0 0 1 15 -4 M-11 5 A16 16 0 0 0 11 5" stroke="#c9cbbd" fill="none"/>
        <path d="M-5 -19 A16 16 0 0 1 5 -19 M-16 -6 A16 16 0 0 1 -16 6 M16 -6 A16 16 0 0 0 16 6" stroke="#c9cbbd" fill="none"/>
        <rect x="-22" y="12" width="8" height="10" rx="1" fill="#2a6fc0"/><rect x="14" y="12" width="8" height="10" rx="1" fill="#2a6fc0"/>
        <circle class="pled" cx="0" cy="19" r="2.5" fill="#ff3b3b" opacity="${props.motion ? 1 : 0.15}"/></g>
        <text class="partname" y="-24">${p.id}</text>`;
    case 'joystick': {
      const dx = ((props.x == null ? 0.5 : +props.x) - 0.5) * 12, dy = ((props.y == null ? 0.5 : +props.y) - 0.5) * 12;
      return `${PART_TYPES.joystick.pins.map((q) => `<line x1="${q.x}" y1="34" x2="${q.x}" y2="46" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <g data-drag="1"><rect x="-34" y="-30" width="68" height="64" rx="4" fill="url(#gPcb)" stroke="#144430"/>
        <rect x="-26" y="-22" width="20" height="18" rx="2" fill="url(#gBlack)"/><rect x="6" y="-22" width="20" height="18" rx="2" fill="url(#gBlack)"/>
        <circle r="17" fill="#10151c" stroke="#2c3644" stroke-width="2"/>
        <circle r="13" fill="none" stroke="#1d2630" stroke-width="3"/></g>
        <g class="stick" transform="translate(${dx} ${dy})"><rect x="-2.5" y="-16" width="5" height="16" rx="2" fill="url(#gMetal)"/>
        <circle cy="-18" r="7.5" fill="#c33" stroke="#7e1f1f" stroke-width="1.5" data-act="press" style="cursor:pointer"/>
        <circle cy="-20" r="3" fill="#e66" opacity=".5" pointer-events="none"/></g>
        <text class="partname" y="-36">${p.id}</text>`;
    }
    case 'relay': {
      const on = !!(p.state && p.state.on);
      return `${PART_TYPES.relay.pins.map((q) => `<line x1="${q.x}" y1="20" x2="${q.x}" y2="32" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <g data-drag="1"><rect x="-46" y="-26" width="92" height="46" rx="4" fill="url(#gPcb)" stroke="#144430"/>
        <rect x="-40" y="-22" width="42" height="38" rx="3" fill="#2a6fc0" stroke="#17457e"/>
        <text x="-19" y="-8" fill="#dbe9fb" font-size="7" text-anchor="middle">SRD-05VDC</text>
        <circle cx="8" cy="-16" r="4" fill="#14161a"/><circle class="rled" cx="8" cy="-16" r="2.5" fill="#ff3b3b" opacity="${on ? 1 : 0.15}"/>
        <g transform="translate(24 -2)"><line x1="-10" y1="6" x2="-10" y2="-10" stroke="#c9ced3" stroke-width="2"/><circle cx="-10" cy="6" r="2" fill="#e8c35a"/>
        <line class="arm" x1="-10" y1="6" x2="${on ? 4 : -4}" y2="${on ? 4 : -10}" stroke="#e8c35a" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="4" cy="4" r="2" fill="#e8c35a"/><circle cx="-4" cy="-12" r="2" fill="#e8c35a"/></g></g>
        <text class="partname" y="-32">${p.id} ${on ? 'on' : 'off'}</text>`;
    }
    case 'dcmotor':
      return `${leg(-18, 8, 26, 3)}${leg(18, 8, 26, 3)}
        <g data-drag="1"><rect x="-34" y="-4" width="12" height="16" rx="3" fill="#2c3138"/>
        <rect x="-24" y="-13" width="44" height="26" rx="12" fill="url(#gMetal)" stroke="#7c848d"/>
        <ellipse cx="20" cy="0" rx="5" ry="13" fill="#9aa1a9" stroke="#7c848d"/>
        <rect x="24" y="-2.5" width="10" height="5" fill="url(#gMetal)"/>
        <line x1="-18" y1="-4" x2="-18" y2="-13" stroke="#c9ced3" stroke-width="2"/><line x1="18" y1="-4" x2="18" y2="-13" stroke="#c9ced3" stroke-width="2"/></g>
        <g class="mrot" transform="rotate(0)"><line x1="29" y1="0" x2="33" y2="0" stroke="#444" stroke-width="2"/></g>
        <text class="partname" y="-18">${p.id}</text>`;
    case 'nano': {
      const pins = PART_TYPES.nano.pins;
      const lbl = (n) => (n.startsWith('D') ? n.slice(1) : n === 'AREF' ? 'AR' : n.startsWith('GND') ? 'G' : n === '3V3' ? '3V' : n === 'RESET' ? 'RS' : n);
      return `<g data-drag="1"><rect width="250" height="76" rx="6" fill="url(#gPcbBlue)" stroke="#123a63"/>
        <rect x="-14" y="22" width="34" height="32" rx="3" fill="url(#gMetal)" stroke="#878e98"/>
        <rect x="-8" y="28" width="22" height="20" rx="2" fill="#6f767f"/>
        <rect x="22" y="3" width="212" height="14" rx="2" fill="#111"/><rect x="22" y="59" width="196" height="14" rx="2" fill="#111"/>
        <rect x="96" y="32" width="40" height="18" rx="2" fill="url(#gBlack)"/><text x="116" y="43" fill="#aaa" font-size="6" text-anchor="middle">ATmega328</text>
        <rect x="140" y="36" width="12" height="6" rx="1" fill="url(#gMetal)"/>
        <text x="180" y="45" fill="#e6f0ff" font-size="10" font-weight="700" text-anchor="middle">NANO</text>
        <circle class="lg" cx="62" cy="36" r="8" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><circle cx="62" cy="36" r="3" fill="#ff9b3b" opacity=".4"/><circle class="lb" cx="62" cy="36" r="3" fill="#fff" opacity="0"/>
        <text x="62" y="50" fill="#e6f0ff" font-size="6" text-anchor="middle">L</text></g>
        ${pins.map((q) => `<text class="pinlbl" x="${q.x}" y="${q.side === 'top' ? 28 : 54}" font-size="6">${lbl(q.n)}</text>`).join('')}`;
    }
    case 'dht11':
      return `${leg(-18, 14, 34)}${leg(-6, 14, 34)}${leg(6, 14, 34)}${leg(18, 14, 34)}
        <g data-drag="1"><rect x="-24" y="-36" width="48" height="50" rx="4" fill="#3b82d6" stroke="#1d4f94"/>
        ${[-28, -22, -16, -10, -4, 2].map((y) => `<line x1="-16" y1="${y}" x2="16" y2="${y}" stroke="#2a64ab" stroke-width="2"/>`).join('')}
        <rect x="-24" y="-36" width="48" height="10" rx="4" fill="#fff" opacity=".15"/>
        <text x="0" y="10" fill="#e8f1ff" font-size="7" text-anchor="middle">DHT11</text></g>
        <text class="partname" y="-42">${p.id} ${props.temp}&deg;C ${props.hum}%</text>`;
    case 'sr595': {
      const xs = Array.from({ length: 8 }, (_, i) => -42 + i * 12);
      return `${xs.map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="6" stroke="#c9ced3" stroke-width="2"/><line x1="${x}" y1="18" x2="${x}" y2="24" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <g data-drag="1"><rect x="-50" y="5" width="100" height="14" rx="2" fill="url(#gBlack)"/><path d="M-50 9 a4 4 0 0 1 0 6" fill="#565e68"/>
        <circle cx="-44" cy="9" r="1.2" fill="#8a8f95"/>
        <text x="0" y="15.5" fill="#bbb" font-size="7" text-anchor="middle" pointer-events="none">74HC595</text></g>
        <text class="srq partname" y="-8" font-family="monospace">Q 00000000</text>
        <text fill="#8a8f95" font-size="5" y="-2" x="-42" pointer-events="none">VCC Q0 DS OE STCP SHCP MR Q7S</text>`;
    }
    case 'keypad': {
      const labs = ['1', '2', '3', 'A', '4', '5', '6', 'B', '7', '8', '9', 'C', '*', '0', '#', 'D'];
      let keys = '';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const x = -44 + j * 24, y = -44 + i * 24;
        keys += `<g data-key="${i + 1}${j + 1}" data-act="key"><rect data-act="key" data-key="${i + 1}${j + 1}" x="${x}" y="${y}" width="20" height="20" rx="3" fill="#e2e6ea" stroke="#8a8f95"/><rect data-act="key" data-key="${i + 1}${j + 1}" x="${x}" y="${y}" width="20" height="7" rx="3" fill="#fff" opacity=".5"/><text data-act="key" data-key="${i + 1}${j + 1}" x="${x + 10}" y="${y + 14}" font-size="11" text-anchor="middle" fill="#222" style="pointer-events:none">${labs[i * 4 + j]}</text></g>`;
      }
      return `<g data-drag="1"><rect x="-52" y="-52" width="104" height="114" rx="6" fill="#2d333b" stroke="#454c55"/>
        <rect x="-48" y="-48" width="96" height="102" rx="4" fill="#39404a"/>${keys}</g>
        ${PART_TYPES.keypad.pins.map((q) => `<line x1="${q.x}" y1="62" x2="${q.x}" y2="74" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <text class="partname" y="-58">${p.id}</text>`;
    }
    case 'stepper':
      return `${PART_TYPES.stepper.pins.map((q) => `<line x1="${q.x}" y1="34" x2="${q.x}" y2="50" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <g data-drag="1"><rect x="-44" y="14" width="88" height="24" rx="3" fill="url(#gPcb)" stroke="#144430"/><rect x="-22" y="20" width="44" height="12" fill="url(#gBlack)"/>
        <text x="0" y="29" fill="#9ab" font-size="6" text-anchor="middle" pointer-events="none">ULN2003</text>
        <rect x="30" y="18" width="10" height="8" rx="1" fill="#e8e8e8"/>
        <path d="M0 8 L0 -8" stroke="#c9ced3" stroke-width="3"/>
        <circle cx="0" cy="-22" r="30" fill="#3d6ea8" stroke="#203b5c" stroke-width="2"/><circle cx="0" cy="-22" r="24" fill="#2c4a6e"/>
        <rect x="-8" y="-32" width="16" height="10" rx="2" fill="#203b5c"/></g>
        <g transform="translate(0 -22)"><g class="rotor"><circle r="7" fill="#e5e7ea" stroke="#555"/><line x1="0" y1="0" x2="0" y2="-20" stroke="#d33" stroke-width="4" stroke-linecap="round"/></g></g>
        <text class="stdeg" x="0" y="-54" fill="#9fb0c0" font-size="8" text-anchor="middle"></text>
        <text class="partname" y="-62">${p.id}</text>`;
    case 'oled':
      return `${PART_TYPES.oled.pins.map((q) => `<line x1="${q.x}" y1="42" x2="${q.x}" y2="58" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <g data-drag="1"><rect x="-76" y="-52" width="152" height="94" rx="5" fill="url(#gPcbBlue)" stroke="#123a63"/>
        ${hole(-70, -46)}${hole(70, -46)}
        <rect x="-66" y="-46" width="132" height="68" fill="#000" stroke="#2c3c50"/></g>
        <image class="oimg" x="-64" y="-44" width="128" height="64" preserveAspectRatio="none" style="image-rendering:pixelated" pointer-events="none"/>
        <text x="0" y="36" fill="#cfe0f0" font-size="7" text-anchor="middle" pointer-events="none">SSD1306 128x64 I2C 0x${(+props.addr || 60).toString(16).toUpperCase()}</text>
        <text class="partname" y="-58">${p.id}</text>`;
    case 'gnd':
      return `<line x1="0" y1="0" x2="0" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-10" y1="8" x2="10" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-6" y1="12" x2="6" y2="12" stroke="#ccc" stroke-width="2"/><line x1="-2" y1="16" x2="2" y2="16" stroke="#ccc" stroke-width="2"/>${frame(-12, 0, 24, 18)}`;
    case 'vcc':
      return `<line x1="0" y1="0" x2="0" y2="-8" stroke="#e74c3c" stroke-width="2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="#e74c3c" stroke-width="2"/><text y="-14" fill="#e74c3c" font-size="9" text-anchor="middle">5V</text>${frame(-12, -18, 24, 18)}`;
    case 'uno': {
      const pins = PART_TYPES.uno.pins;
      const lbl = (n) => (n.startsWith('D') ? n.slice(1) : n === 'AREF' ? 'AR' : n.startsWith('GND') ? 'G' : n === '3V3' ? '3V' : n === 'RESET' ? 'RS' : n);
      return `<g data-drag="1"><rect width="270" height="180" rx="10" fill="url(#gTeal)" stroke="#084b58"/>
        ${hole(14, 14, 3)}${hole(256, 14, 3)}${hole(14, 166, 3)}${hole(256, 166, 3)}
        <rect x="-18" y="48" width="42" height="40" rx="3" fill="url(#gMetal)" stroke="#878e98"/>
        <rect x="-12" y="54" width="30" height="28" rx="2" fill="#6f767f"/>
        <rect x="-10" y="112" width="34" height="34" rx="3" fill="url(#gBlack)"/>
        <rect x="-4" y="118" width="22" height="22" rx="2" fill="#0c0e11"/>
        <rect x="22" y="3" width="228" height="14" rx="2" fill="#111"/><rect x="62" y="163" width="170" height="14" rx="2" fill="#111"/>
        <rect x="95" y="62" width="110" height="34" rx="3" fill="url(#gBlack)"/>
        ${Array.from({ length: 14 }, (_, i) => `<rect x="${98 + i * 7.6}" y="58" width="3" height="4" fill="#c9ced3"/><rect x="${98 + i * 7.6}" y="96" width="3" height="4" fill="#c9ced3"/>`).join('')}
        <text x="150" y="83" fill="#aaa" font-size="9" text-anchor="middle">ATmega328P</text>
        <rect x="222" y="66" width="26" height="12" rx="2" fill="url(#gMetal)"/>
        <rect x="222" y="104" width="34" height="14" rx="2" fill="#dfe3e8"/><circle cx="229" cy="111" r="4" fill="#aab"/><circle cx="245" cy="111" r="4" fill="#aab"/>
        <text x="140" y="140" fill="#e6f7fb" font-size="15" font-weight="700" text-anchor="middle">ARDUINO UNO</text>
        <circle class="lg" cx="222" cy="40" r="10" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><circle cx="222" cy="40" r="4" fill="#ff9b3b" opacity=".4"/><circle class="lb" cx="222" cy="40" r="4" fill="#fff" opacity="0"/>
        <text x="222" y="56" fill="#e6f7fb" font-size="8" text-anchor="middle">L</text>
        <circle cx="60" cy="130" r="3" fill="#27e06b" opacity=".7"/><text x="60" y="142" fill="#e6f7fb" font-size="7" text-anchor="middle">ON</text></g>
        ${pins.map((q) => `<text class="pinlbl" x="${q.x}" y="${q.side === 'top' ? 29 : 156}">${lbl(q.n)}</text>`).join('')}`;
    }
  }
  return '';
}
