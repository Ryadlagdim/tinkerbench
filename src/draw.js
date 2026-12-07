// SVG drawing for each part (local coordinates). Live bits carry classes the app updates each frame.
// Gradients and filters live in SVG_DEFS, inserted once at the svg root by app.js.
import { PART_TYPES, BB_ROWS, BB_RAILS } from './parts.js';

const COL = { red: '#ff3b3b', green: '#27e06b', blue: '#3b82ff', yellow: '#ffd23b', white: '#f4f4f4', orange: '#ff9b3b' };
export const ledColor = (c) => COL[c] || c;

// hex colour helpers for per-part gradients
const hx = (c) => { c = c.replace('#', ''); if (c.length === 3) c = c.split('').map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(c.substr(i, 2), 16)); };
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.max(0, Math.min(255, Math.round(v + (B[i] - v) * t))).toString(16).padStart(2, '0')).join(''); };

/** Shared defs (gradients, filters). Inserted once into the circuit svg. */
export const SVG_DEFS = `<defs>
  <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f9"/><stop offset=".18" stop-color="#d3d9df"/><stop offset=".38" stop-color="#9ba4ac"/><stop offset=".52" stop-color="#7d868f"/><stop offset=".66" stop-color="#aab2b9"/><stop offset=".85" stop-color="#cfd5da"/><stop offset="1" stop-color="#969fa7"/></linearGradient>
  <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7a0"/><stop offset=".35" stop-color="#e3bd55"/><stop offset=".55" stop-color="#b8892e"/><stop offset=".78" stop-color="#e9c96a"/><stop offset="1" stop-color="#c49a34"/></linearGradient>
  <linearGradient id="gHeader" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4046"/><stop offset=".15" stop-color="#23272c"/><stop offset=".55" stop-color="#14171b"/><stop offset=".85" stop-color="#20242a"/><stop offset="1" stop-color="#0e1114"/></linearGradient>
  <linearGradient id="gBlack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5058"/><stop offset=".25" stop-color="#2c3138"/><stop offset="1" stop-color="#14171b"/></linearGradient>
  <linearGradient id="gChip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4046"/><stop offset=".12" stop-color="#26292e"/><stop offset=".5" stop-color="#17191d"/><stop offset="1" stop-color="#0f1013"/></linearGradient>
  <linearGradient id="gPcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8a5a"/><stop offset=".5" stop-color="#1f6b42"/><stop offset="1" stop-color="#134a2c"/></linearGradient>
  <linearGradient id="gPcbBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7bd4"/><stop offset=".5" stop-color="#1d5aa8"/><stop offset="1" stop-color="#123e76"/></linearGradient>
  <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1bb8d0"/><stop offset=".5" stop-color="#0f8fa6"/><stop offset="1" stop-color="#085e70"/></linearGradient>
  <linearGradient id="gTan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2ddb0"/><stop offset=".3" stop-color="#e3c693"/><stop offset=".55" stop-color="#d0b07b"/><stop offset=".8" stop-color="#bc9761"/><stop offset="1" stop-color="#a37f4c"/></linearGradient>
  <linearGradient id="gServo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a80b8"/><stop offset=".45" stop-color="#2c5583"/><stop offset="1" stop-color="#18324f"/></linearGradient>
  <linearGradient id="gLcdGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3e07c"/><stop offset=".45" stop-color="#8fd44e"/><stop offset="1" stop-color="#6fae35"/></linearGradient>
  <linearGradient id="gBB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f2e9"/><stop offset=".5" stop-color="#eae6d9"/><stop offset="1" stop-color="#d5d0bd"/></linearGradient>
  <radialGradient id="gDome" cx=".38" cy=".3" r=".95"><stop offset="0" stop-color="#ffffff" stop-opacity=".98"/><stop offset=".55" stop-color="#eef0e8" stop-opacity=".92"/><stop offset="1" stop-color="#c2c4b6" stop-opacity=".98"/></radialGradient>
  <radialGradient id="gGlass" cx=".35" cy=".25" r="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".4" stop-color="#ffffff" stop-opacity=".15"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
  <radialGradient id="gShadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="gCan" cx=".38" cy=".32" r=".95"><stop offset="0" stop-color="#f2f5f7"/><stop offset=".45" stop-color="#b9c1c8"/><stop offset=".8" stop-color="#828b93"/><stop offset="1" stop-color="#5f676e"/></radialGradient>
  <filter id="fTex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .45 .45 .45 0 0" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="in" result="sp"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sp"/></feMerge></filter>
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

// tinned component lead
const leg = (x, y1, y2, w = 2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#c9ced3" stroke-width="${w}"/><line x1="${x - w / 2 + 0.4}" y1="${y1}" x2="${x - w / 2 + 0.4}" y2="${y2}" stroke="#f2f5f7" stroke-width="0.7"/>`;
const frame = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" data-drag="1"/>`;
const hole = (x, y, r = 2.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0d1117" stroke="#5a616a" stroke-width="1"/>`;
// mounting hole with gold annular ring
const mthole = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r + 1.2}" fill="none" stroke="url(#gGold)" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${r}" fill="#0d1117"/>`;
// female pin header strip with gold square contacts at xs
const header = (x, y, w, h, xs) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="url(#gHeader)" stroke="#07090b" stroke-width=".6"/>${xs.map((px) => `<rect x="${px - 2.4}" y="${y + h / 2 - 2.4}" width="4.8" height="4.8" fill="#0a0c0e"/><rect x="${px - 1.7}" y="${y + h / 2 - 1.7}" width="3.4" height="3.4" fill="none" stroke="url(#gGold)" stroke-width="1"/>`).join('')}`;
// DIP chip legs
const dipLegs = (x, y, n, step, dy) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * step}" y="${y}" width="3" height="${dy}" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".4"/>`).join('');

export function drawPart(p) {
  const t = p.type, props = p.props || {};
  switch (t) {
    case 'led': {
      const c = ledColor(props.color || 'red');
      const gid = `gled-${p.id}`;
      return `${leg(-6, 14, 34)}${leg(6, 12, 34)}<defs><radialGradient id="${gid}" cx=".38" cy=".3" r="1"><stop offset="0" stop-color="${mix(c, '#fff', .8)}"/><stop offset=".28" stop-color="${mix(c, '#fff', .3)}"/><stop offset=".68" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#000', .45)}"/></radialGradient></defs><g data-drag="1">
        <circle class="lg" r="24" fill="${c}" opacity="0" style="filter:blur(5px)"/>
        <path d="M-11 12 L-11 -3 A11 11 0 1 1 11 -3 L11 12 Z" fill="url(#${gid})" opacity=".95"/>
        <path d="M-11 12 L-11 -3 A11 11 0 1 1 11 -3 L11 12 Z" fill="none" stroke="${mix(c, '#000', .5)}" stroke-width=".8" opacity=".7"/>
        <path d="M-6.5 8 L-4.5 -4.5 L-1 -4.5 L-2 8 Z" fill="#fff" opacity=".4"/>
        <path d="M1 -4.5 L4.5 -4.5 L6.5 8 L2 8 Z" fill="${mix(c, '#000', .25)}" opacity=".5"/>
        <rect x="-2.5" y="-6.5" width="5" height="3" fill="#e8e8e8" opacity=".55"/>
        <circle class="lb" r="11" fill="#fff" opacity="0"/>
        <ellipse cx="-4" cy="-8" rx="3.2" ry="5" fill="#fff" opacity=".75" transform="rotate(-18 -4 -8)"/>
        <rect x="-13.5" y="10" width="27" height="4.5" rx="1.5" fill="${mix(c, '#000', .3)}"/>
        <rect x="-13.5" y="10" width="27" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>${frame(-14, -14, 28, 30)}
        <text class="partname" y="-18">${p.id}</text>`;
    }
    case 'rgb': {
      return `${leg(-18, 12, 34)}${leg(-6, 12, 34)}${leg(6, 12, 34)}${leg(18, 12, 34)}<g data-drag="1">
        <circle class="lgR" r="26" fill="#ff2020" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgG" r="26" fill="#20ff40" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <circle class="lgB" r="26" fill="#2050ff" opacity="0" style="filter:blur(6px);mix-blend-mode:screen"/>
        <path d="M-14 12 L-14 -4 A14 14 0 1 1 14 -4 L14 12 Z" fill="#dfe6ee" opacity=".42"/>
        <path d="M-14 12 L-14 -4 A14 14 0 1 1 14 -4 L14 12 Z" fill="none" stroke="#aab2ba" stroke-width=".8" opacity=".6"/>
        <rect x="-8.5" y="-7" width="5" height="3.4" rx=".6" fill="#f33" opacity=".85"/><rect x="-2.2" y="-7" width="5" height="3.4" rx=".6" fill="#3f4" opacity=".85"/><rect x="4.2" y="-7" width="5" height="3.4" rx=".6" fill="#35f" opacity=".85"/>
        <path d="M-8 -3 L-6 8 M-2 -3 L-1 8 M4 -3 L5 8" stroke="#9aa3ac" stroke-width=".8" opacity=".6" fill="none"/>
        <circle class="lbR" r="9" fill="#f33" opacity="0" style="mix-blend-mode:screen"/><circle class="lbG" r="9" fill="#3f4" opacity="0" style="mix-blend-mode:screen"/><circle class="lbB" r="9" fill="#35f" opacity="0" style="mix-blend-mode:screen"/>
        <ellipse cx="-5" cy="-9" rx="3.5" ry="5.5" fill="#fff" opacity=".6" transform="rotate(-18 -5 -9)"/>
        <rect x="-16" y="10" width="32" height="4.5" rx="1.5" fill="#cfd6dd"/><rect x="-16" y="10" width="32" height="1.6" rx=".8" fill="#fff" opacity=".5"/></g>${frame(-18, -16, 36, 32)}
        <text class="partname" y="-20">${p.id}</text>`;
    }
    case 'resistor': {
      const b = bands(props.ohms);
      return `<line x1="-36" y1="0" x2="-23" y2="0" stroke="#b9bfc6" stroke-width="2.2"/><line x1="23" y1="0" x2="36" y2="0" stroke="#b9bfc6" stroke-width="2.2"/>
        <g data-drag="1"><rect x="-22" y="-7.5" width="44" height="15" rx="7" fill="url(#gTan)" stroke="#8a6a3c" stroke-width=".7"/>
        <ellipse cx="-20.5" cy="0" rx="4" ry="6.8" fill="#e0c28c" stroke="#8a6a3c" stroke-width=".5"/><ellipse cx="20.5" cy="0" rx="4" ry="6.8" fill="#c8a76e" stroke="#8a6a3c" stroke-width=".5"/>
        <rect x="-14" y="-7.2" width="4" height="14.4" fill="${b[0]}"/><rect x="-6" y="-7.2" width="4" height="14.4" fill="${b[1]}"/><rect x="2" y="-7.2" width="4" height="14.4" fill="${b[2]}"/><rect x="12" y="-7.2" width="3" height="14.4" fill="#c9b037"/>
        <rect x="-20" y="-6.2" width="40" height="4" rx="2" fill="#fff" opacity=".3"/>
        <rect x="-20" y="3.4" width="40" height="3.4" rx="1.7" fill="#000" opacity=".14"/></g>
        ${frame(-24, -9, 48, 18)}<text class="partname" y="-14">${fmtOhms(props.ohms)}&#937;</text>`;
    }
    case 'diode':
      return `<defs><radialGradient id="gdio-${p.id}" cx=".35" cy=".3" r="1"><stop offset="0" stop-color="#f0916b"/><stop offset=".5" stop-color="#c94f2a"/><stop offset="1" stop-color="#7e2f16"/></radialGradient></defs>
        <line x1="-36" y1="0" x2="-17" y2="0" stroke="#b9bfc6" stroke-width="2"/><line x1="17" y1="0" x2="36" y2="0" stroke="#b9bfc6" stroke-width="2"/>
        <g data-drag="1"><rect x="-16" y="-5" width="32" height="10" rx="5" fill="url(#gdio-${p.id})" stroke="#6e2812" stroke-width=".7"/>
        <rect x="-14" y="-3" width="24" height="2" rx="1" fill="#000" opacity=".25"/>
        <rect x="8" y="-5" width="5" height="10" fill="#1c1c1c"/>
        <rect x="-15" y="-4" width="29" height="2.6" rx="1.3" fill="#fff" opacity=".4"/></g>
        ${frame(-18, -7, 36, 14)}<text class="partname" y="-12">${p.id}</text>`;
    case 'ntc':
      return `<path d="M-36 0 L-16 0 L-10 -3" stroke="#b9bfc6" stroke-width="2" fill="none"/><path d="M36 0 L16 0 L10 -3" stroke="#b9bfc6" stroke-width="2" fill="none"/>
        <g data-drag="1"><path d="M-10 -3 A10.5 10.5 0 1 0 10 -3 L7 8 A9 9 0 0 1 -7 8 Z" fill="#23272d" stroke="#454c55" stroke-width="1.2"/>
        <ellipse cx="-3.5" cy="-5" rx="3.5" ry="4.5" fill="#4a525b" opacity=".85"/>
        <path d="M-8 4 A9 9 0 0 0 8 4" stroke="#0c0e10" stroke-width="1.2" fill="none" opacity=".7"/></g>
        ${frame(-11, -14, 22, 26)}<text class="partname" y="-19">${p.id} ${props.temp}&deg;C</text>`;
    case 'button':
      return `<line x1="-36" y1="0" x2="-16" y2="0" stroke="#b9bfc6" stroke-width="2.2"/><line x1="16" y1="0" x2="36" y2="0" stroke="#b9bfc6" stroke-width="2.2"/>
        <g data-drag="1"><rect x="-17" y="-17" width="34" height="34" rx="4" fill="url(#gHeader)" stroke="#07090b" stroke-width=".8"/>
        <rect x="-13" y="-13" width="26" height="26" rx="3" fill="none" stroke="url(#gMetal)" stroke-width="2.2"/>
        <circle cx="-12" cy="-12" r="2.2" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/><circle cx="12" cy="-12" r="2.2" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/><circle cx="-12" cy="12" r="2.2" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/><circle cx="12" cy="12" r="2.2" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/></g>
        <circle class="bcap" r="10" fill="#d33" stroke="#711" stroke-width="1.6" data-act="press" style="cursor:pointer"/>
        <circle r="7" fill="none" stroke="#fff" stroke-width="1" opacity=".28" pointer-events="none"/>
        <circle cx="-3" cy="-3" r="3" fill="#fff" opacity=".35" pointer-events="none"/>
        <text class="partname" y="-22">${p.id}</text>`;
    case 'switch':
      return `${leg(-12, 10, 24)}${leg(0, 10, 24)}${leg(12, 10, 24)}
        <g data-drag="1"><rect x="-18" y="-10" width="36" height="22" rx="3" fill="url(#gMetal)" stroke="#6b7078" stroke-width=".8"/>
        <rect x="-21" y="-4" width="4" height="10" rx="1" fill="url(#gMetal)" stroke="#6b7078" stroke-width=".5"/>${hole(-19, 1, 1.4)}
        <rect x="17" y="-4" width="4" height="10" rx="1" fill="url(#gMetal)" stroke="#6b7078" stroke-width=".5"/>${hole(19, 1, 1.4)}
        <rect x="-11" y="-5" width="22" height="10" rx="2" fill="#101216" stroke="#000" stroke-width=".6"/></g>
        <rect class="lever" x="${props.on ? 2 : -12}" y="-8" width="10" height="16" rx="2" fill="#d5dae2" stroke="#878e98" data-act="toggle" style="cursor:pointer"/>
        ${[-3, 0, 3].map((dy) => `<line x1="${(props.on ? 7 : -7) - 3}" y1="${dy}" x2="${(props.on ? 7 : -7) + 3}" y2="${dy}" stroke="#9aa1ab" stroke-width=".9" pointer-events="none"/>`).join('')}
        <text class="partname" y="-15">${p.id}</text>`;
    case 'pot':
      return `${leg(-12, 18, 36)}${leg(0, 18, 36)}${leg(12, 18, 36)}
        <g data-drag="1"><circle r="24" fill="url(#gMetal)" stroke="#6f767e" stroke-width="1.2"/>
        <circle r="24" fill="none" stroke="#f2f5f7" stroke-width=".7" opacity=".5"/>
        <circle r="19.5" fill="#33404e" stroke="#1d262f" stroke-width="1.2"/>
        ${[0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${21.5 * Math.cos(a * Math.PI / 180)}" cy="${21.5 * Math.sin(a * Math.PI / 180)}" r="1.1" fill="#5f686f"/>`).join('')}</g>
        <circle r="15" fill="#e2e7ec" stroke="#98a1ab" stroke-width="2" data-act="turn" style="cursor:grab"/>
        <circle r="15" fill="url(#gGlass)" opacity=".5" pointer-events="none"/>
        <path d="M-15 0 A15 15 0 0 1 15 0" fill="none" stroke="#b3bac2" stroke-width="1" pointer-events="none"/>
        <line class="pk" x1="0" y1="0" x2="0" y2="-12" stroke="#2f5d94" stroke-width="3.5" stroke-linecap="round" data-act="turn" transform="rotate(${-135 + 270 * (+props.pos || 0)})"/>
        <text class="partname" y="-29">${p.id}</text>`;
    case 'buzzer':
      return `${leg(-6, 10, 32)}${leg(6, 10, 32)}
        <g data-drag="1"><circle r="19" fill="url(#gBlack)" stroke="#0c0e11" stroke-width="1.5"/>
        <circle r="19" fill="none" stroke="#565e68" stroke-width=".7" opacity=".6"/>
        <circle r="13.5" fill="none" stroke="#2b3036" stroke-width="2.5"/>
        <path d="M-17 -6 A18 18 0 0 1 -6 -17" stroke="#6a727b" stroke-width="1.6" fill="none" opacity=".7"/>
        <circle r="4" fill="#05070a" stroke="#2f353c" stroke-width="1.2"/>
        <circle r="1.6" fill="#000"/>
        <text x="-9" y="-6" fill="#c9d1d9" font-size="9" text-anchor="middle" font-weight="700">+</text></g>
        <g class="bw" opacity="0" fill="none" stroke="#9fe" stroke-width="2"><path d="M22 -8 a14 14 0 0 1 0 16"/><path d="M28 -13 a22 22 0 0 1 0 26"/></g>
        <text class="partname" y="-25">${p.id}</text>`;
    case 'servo':
      return `<g stroke-width="2.5" fill="none"><path d="M-12 4 L-12 26" stroke="#5a3a22"/><path d="M0 4 L0 26" stroke="#b03024"/><path d="M12 4 L12 26" stroke="#d4762a"/></g>
        <g data-drag="1"><rect x="-38" y="-16" width="76" height="32" rx="4" fill="url(#gServo)" stroke="#12283f" stroke-width="1"/>
        <line x1="-38" y1="-11" x2="38" y2="-11" stroke="#12283f" stroke-width=".8" opacity=".7"/>
        <line x1="-38" y1="13" x2="38" y2="13" stroke="#12283f" stroke-width=".8" opacity=".7"/>
        <rect x="-46" y="-5" width="9" height="10" rx="2" fill="#2c4a6e" stroke="#12283f" stroke-width=".8"/>${hole(-41.5, 0, 1.8)}
        <rect x="37" y="-5" width="9" height="10" rx="2" fill="#2c4a6e" stroke="#12283f" stroke-width=".8"/>${hole(41.5, 0, 1.8)}
        <rect x="-30" y="-12" width="46" height="11" rx="1.5" fill="#eef1f4" stroke="#b9bfc6" stroke-width=".5"/>
        <text x="-7" y="-7.5" font-size="5" fill="#2c4a6e" text-anchor="middle" font-weight="700">TOWER PRO</text>
        <text x="-7" y="-3" font-size="5.5" fill="#c0392b" text-anchor="middle" font-weight="700">SG90 9g</text>
        <circle cx="-20" cy="0" r="10" fill="#152637" stroke="#0d1a28" stroke-width="1.2"/>
        <circle cx="-20" cy="0" r="10" fill="none" stroke="#2c4054" stroke-width=".7"/></g>
        <g class="horn" transform="translate(-20 0) rotate(-90)"><rect x="-3" y="-3" width="30" height="6" rx="3" fill="#f2f4f6" stroke="#b9bfc6"/><circle cx="22" cy="0" r="1.6" fill="#aab"/><circle cx="12" cy="0" r="1.4" fill="#bcc2c9"/><circle r="4.5" fill="#dfe3e8" stroke="#9aa1a9"/></g>
        <text class="partname" y="-22">${p.id}</text>`;
    case 'seg7': {
      const hs = (x, y, w, h, k) => `<polygon class="sg-${k}" points="${x + 3},${y} ${x + w - 3},${y} ${x + w},${y + h / 2} ${x + w - 3},${y + h} ${x + 3},${y + h} ${x},${y + h / 2}" fill="#3a1717"/>`;
      const vs = (x, y, w, h, k) => `<polygon class="sg-${k}" points="${x + w / 2},${y} ${x + w},${y + 3} ${x + w},${y + h - 3} ${x + w / 2},${y + h} ${x},${y + h - 3} ${x},${y + 3}" fill="#3a1717"/>`;
      return `<g data-drag="1"><rect x="-58" y="-46" width="116" height="92" rx="6" fill="url(#gHeader)" stroke="#07090b" stroke-width="1"/>
        <rect x="-52" y="-40" width="104" height="80" rx="4" fill="#241f22" stroke="#161114" stroke-width="1"/>
        ${hs(-14, -32, 28, 6, 'a')}${hs(-14, -3, 28, 6, 'g')}${hs(-14, 26, 28, 6, 'd')}
        ${vs(-20, -28, 6, 26, 'f')}${vs(14, -28, 6, 26, 'b')}${vs(-20, 3, 6, 26, 'e')}${vs(14, 3, 6, 26, 'c')}
        <circle class="sg-dp" cx="28" cy="29" r="3.5" fill="#3a1717"/>
        <rect x="-52" y="-40" width="104" height="80" rx="4" fill="url(#gGlass)" opacity=".14"/></g>
        ${[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((x) => `<rect x="${x - 1.2}" y="46" width="2.4" height="6" fill="url(#gMetal)" stroke="#7d868e" stroke-width=".4"/>`).join('')}
        <text class="partname" y="-52">${p.id}</text>`;
    }
    case 'seg4': {
      const hs = (k, x, y, w, h) => `<polygon class="sg-${k}" points="${x + 3},${y} ${x + w - 3},${y} ${x + w},${y + h / 2} ${x + w - 3},${y + h} ${x + 3},${y + h} ${x},${y + h / 2}" fill="#3a1717"/>`;
      const vs = (k, x, y, w, h) => `<polygon class="sg-${k}" points="${x + w / 2},${y} ${x + w},${y + 3} ${x + w},${y + h - 3} ${x + w / 2},${y + h} ${x},${y + h - 3} ${x},${y + 3}" fill="#3a1717"/>`;
      const digits = [-75, -25, 25, 75];
      let body = '';
      digits.forEach((cx, j) => {
        body += `<g transform="translate(${cx} 0)">${hs('a' + (j + 1), -14, -32, 28, 6)}${hs('g' + (j + 1), -14, -3, 28, 6)}${hs('d' + (j + 1), -14, 26, 28, 6)}${vs('f' + (j + 1), -20, -28, 6, 26)}${vs('b' + (j + 1), 14, -28, 6, 26)}${vs('e' + (j + 1), -20, 3, 6, 26)}${vs('c' + (j + 1), 14, 3, 6, 26)}<circle class="sg-dp${j + 1}" cx="28" cy="29" r="3.5" fill="#3a1717"/></g>`;
      });
      return `<g data-drag="1"><rect x="-104" y="-46" width="208" height="92" rx="6" fill="url(#gHeader)" stroke="#07090b" stroke-width="1"/>
        <rect x="-98" y="-40" width="196" height="80" rx="4" fill="#241f22" stroke="#161114" stroke-width="1"/>${body}
        <circle cx="0" cy="0" r="3" fill="#3a1717"/>
        <rect x="-98" y="-40" width="196" height="80" rx="4" fill="url(#gGlass)" opacity=".14"/></g>
        ${PART_TYPES.seg4.pins.map((q) => `<rect x="${q.x - 1.2}" y="46" width="2.4" height="6" fill="url(#gMetal)" stroke="#7d868e" stroke-width=".4"/>`).join('')}
        <text class="partname" y="-52">${p.id}</text>`;
    }
    case 'ledbar': {
      let wins = '';
      for (let i = 0; i < 10; i++) wins += `<rect class="lbw${i + 1}" x="${-50 + i * 11}" y="-13" width="8" height="26" rx="1.5" fill="#33151a" stroke="#1c0b0e" stroke-width=".6"/>`;
      return `${PART_TYPES.ledbar.pins.map((q) => `<rect x="${q.x - 1.2}" y="20" width="2.4" height="10" fill="url(#gMetal)" stroke="#7d868e" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-58" y="-20" width="132" height="40" rx="4" fill="url(#gHeader)" stroke="#07090b" stroke-width="1"/>
        <rect x="-54" y="-16" width="124" height="32" rx="2" fill="#201417" stroke="#150c0e" stroke-width=".8"/>${wins}
        <rect x="-54" y="-16" width="124" height="32" rx="2" fill="url(#gGlass)" opacity=".14"/></g>
        <text class="partname" y="-26">${p.id}</text>`;
    }
    case 'ldr':
      return `${leg(-6, 12, 34)}${leg(6, 12, 34)}
        <g data-drag="1"><circle r="17" fill="url(#gGold)" stroke="#7a5d1c" stroke-width="1.5"/>
        <circle r="14" fill="#8a4b2a" stroke="#5e3018" stroke-width=".8"/>
        <path d="M-9 -8 Q-4 -11 0 -8 T9 -8 M-11 -2 Q-5 -5 0 -2 T11 -2 M-9 4 Q-4 1 0 4 T9 4 M-6 10 Q-2 8 2 10 T8 9" stroke="#e8d9a8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M-14 -6 A15.5 15.5 0 0 1 -6 -14" stroke="#f2e2b8" stroke-width="1.2" fill="none" opacity=".6"/>
        <circle r="17" fill="url(#gGlass)" opacity=".35"/></g>
        <text class="partname" y="-22">${p.id}</text>${frame(-18, -18, 36, 36)}`;
    case 'lcd1602': {
      const padx = Array.from({ length: 16 }, (_, i) => -88 + i * 11.75);
      return `<g data-drag="1"><rect x="-100" y="-34" width="200" height="72" rx="5" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        ${mthole(-94, -28)}${mthole(94, -28)}${mthole(-94, 32)}${mthole(94, 32)}
        <rect x="-92" y="-26" width="184" height="46" rx="3" fill="url(#gMetal)" stroke="#6b7178" stroke-width="1"/>
        <rect x="-90" y="-24" width="180" height="42" rx="2" fill="#0c1016"/>
        <rect x="-88" y="-22" width="176" height="38" rx="2" fill="url(#gLcdGlass)"/>
        ${Array.from({ length: 15 }, (_, i) => `<line x1="${-77 + i * 11}" y1="-20" x2="${-77 + i * 11}" y2="14" stroke="#79b73c" stroke-width=".7" opacity=".5"/>`).join('')}
        <line x1="-88" y1="-3" x2="88" y2="-3" stroke="#79b73c" stroke-width=".7" opacity=".5"/>
        <rect x="-88" y="-22" width="176" height="10" rx="2" fill="#fff" opacity=".18"/>
        ${padx.map((x) => `<circle cx="${x}" cy="30" r="2.2" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".5"/><circle cx="${x}" cy="30" r="1" fill="#0d1117"/>`).join('')}</g>
        <g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="14" fill="#1c3313" style="white-space:pre">
          <text class="lcdr0" x="-84" y="-6" textLength="168" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text>
          <text class="lcdr1" x="-84" y="14" textLength="168" lengthAdjust="spacingAndGlyphs" xml:space="preserve">                </text></g>
        ${[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((x) => `<line x1="${x}" y1="38" x2="${x}" y2="44" stroke="#c9ced3" stroke-width="2"/>`).join('')}
        <text class="partname" y="-40">${p.id}</text>`;
    }
    case 'bb': {
      const holes = PART_TYPES.bb.pins.map((q) => `<rect x="${q.x - 2.5}" y="${q.y - 2.5}" width="5" height="5" rx="1" fill="#3c4046"/><rect x="${q.x - 1.7}" y="${q.y - 1.7}" width="3.4" height="3.4" rx=".7" fill="#101216"/>`).join('');
      const nums = Array.from({ length: 6 }, (_, i) => { const c = i === 0 ? 1 : i * 5; const x = (c - 15.5) * 12; return `<text x="${x}" y="-56" fill="#8a8f95" font-size="6" text-anchor="middle">${c}</text><text x="${x}" y="84" fill="#8a8f95" font-size="6" text-anchor="middle">${c}</text>`; }).join('');
      const letters = Object.entries(BB_ROWS).map(([r, y]) => `<text x="-186" y="${y + 2}" fill="#8a8f95" font-size="6" text-anchor="middle">${r}</text><text x="186" y="${y + 2}" fill="#8a8f95" font-size="6" text-anchor="middle">${r}</text>`).join('');
      const rails = Object.entries(BB_RAILS).map(([r, y]) => `<line x1="-156" y1="${y + (y < 0 ? -7 : 7)}" x2="156" y2="${y + (y < 0 ? -7 : 7)}" stroke="${r[1] === '+' ? '#e74c3c' : '#3b82f6'}" stroke-width="1.5"/><text x="-166" y="${y + 2}" fill="${r[1] === '+' ? '#e74c3c' : '#3b82f6'}" font-size="8" text-anchor="middle">${r[1]}</text>`).join('');
      return `<rect x="-196" y="-96" width="392" height="222" rx="10" fill="url(#gShadow)" opacity=".5"/>
        <rect x="-194" y="-98" width="388" height="218" rx="8" fill="url(#gBB)" stroke="#bdb8a8" stroke-width="1.5" data-drag="1"/>
        <rect x="-194" y="-98" width="388" height="218" rx="8" fill="none" stroke="#fff" stroke-width="1" opacity=".5" data-drag="1"/>
        <rect x="-186" y="9" width="372" height="12" fill="#c9c4b2" data-drag="1"/><rect x="-186" y="9" width="372" height="2.5" fill="#b0aa93" data-drag="1"/><rect x="-186" y="18.5" width="372" height="2.5" fill="#b0aa93" data-drag="1"/><text x="0" y="18" fill="#8a856f" font-size="7" text-anchor="middle" pointer-events="none">drag the board here</text>${rails}${nums}${letters}${holes}
        <text class="partname" y="-104">${p.id}</text>`;
    }
    case 'neo': {
      const n = Math.max(1, Math.min(16, +props.n || 8));
      let px = '';
      for (let i = 0; i < n; i++) px += `<line x1="${i * 20 + 10}" y1="-14" x2="${i * 20 + 10}" y2="14" stroke="#33383f" stroke-width=".7" stroke-dasharray="2 2"/><g><rect x="${i * 20 - 8}" y="-8" width="16" height="16" rx="2" fill="#eef0f2" stroke="#b9bfc6" stroke-width=".8"/><rect x="${i * 20 - 8}" y="-8" width="16" height="5" rx="2" fill="#fff" opacity=".6"/><circle cx="${i * 20 - 4}" cy="-4" r="1.1" fill="url(#gGold)"/><circle cx="${i * 20 + 4}" cy="-4" r="1.1" fill="url(#gGold)"/><circle cx="${i * 20 - 4}" cy="4" r="1.1" fill="url(#gGold)"/><circle cx="${i * 20 + 4}" cy="4" r="1.1" fill="url(#gGold)"/><circle class="ng${i}" cx="${i * 20}" cy="0" r="14" fill="#fff" opacity="0" style="filter:blur(5px)"/><circle class="np${i}" cx="${i * 20}" cy="0" r="5.5" fill="#222" stroke="#999" stroke-width=".8"/></g>`;
      return `${leg(-12, 14, 30)}${leg(0, 14, 30)}${leg(12, 14, 30)}
        <rect x="-16" y="-14" width="${n * 20 + 4}" height="28" rx="3" fill="#20242a" stroke="#101317" stroke-width="1" data-drag="1"/>${px}
        <text class="partname" y="-20">${p.id}</text>`;
    }
    case 'hcsr04': {
      const can = (cx) => `<circle cx="${cx}" cy="-3" r="13.5" fill="url(#gCan)" stroke="#5f676e" stroke-width="1.5"/>
        <circle cx="${cx}" cy="-3" r="10" fill="#3a4046"/>
        <g stroke="#565e66" stroke-width=".7">${[-8, -5.3, -2.6, 0, 2.6, 5.3, 8].map((d) => `<line x1="${cx + d}" y1="${-3 - Math.sqrt(Math.max(0, 100 - d * d))}" x2="${cx + d}" y2="${-3 + Math.sqrt(Math.max(0, 100 - d * d))}"/><line x1="${cx - Math.sqrt(Math.max(0, 100 - d * d))}" y1="${-3 + d}" x2="${cx + Math.sqrt(Math.max(0, 100 - d * d))}" y2="${-3 + d}"/>`).join('')}</g>
        <circle cx="${cx}" cy="-3" r="10" fill="none" stroke="#2c3136" stroke-width="1"/>
        <path d="M${cx - 9} -12 A13 13 0 0 1 ${cx + 2} -15.4" stroke="#f4f7f9" stroke-width="1.6" fill="none" opacity=".8"/>`;
      return `${leg(-18, 20, 34)}${leg(-6, 20, 34)}${leg(6, 20, 34)}${leg(18, 20, 34)}
        <g data-drag="1"><rect x="-36" y="-22" width="72" height="42" rx="3" fill="url(#gPcbBlue)" stroke="#0d2c4e" filter="url(#fTex)"/>
        ${can(-17)}${can(17)}
        <rect x="-5" y="-19" width="10" height="7" rx="1" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/>
        <text x="0" y="15" fill="#dcebfb" font-size="6.5" text-anchor="middle" font-weight="700">HC-SR04</text>
        <text x="-18" y="18.5" fill="#bcd4ec" font-size="4" text-anchor="middle">VCC</text><text x="-6" y="18.5" fill="#bcd4ec" font-size="4" text-anchor="middle">TRIG</text><text x="6" y="18.5" fill="#bcd4ec" font-size="4" text-anchor="middle">ECHO</text><text x="18" y="18.5" fill="#bcd4ec" font-size="4" text-anchor="middle">GND</text></g>
        <text class="partname" y="-28">${p.id} ${props.cm} cm</text>`;
    }
    case 'dht22': {
      const grid = [-2, -1, 0, 1].map((c) => [-30, -24, -18, -12, -6].map((y) => `<rect x="${c * 9 - 3.2}" y="${y}" width="6.4" height="4" rx="1" fill="#b9c2ca" stroke="#8f99a2" stroke-width=".5"/>`).join('')).join('');
      return `${leg(-18, 14, 34)}${leg(-6, 14, 34)}${leg(6, 14, 34)}${leg(18, 14, 34)}
        <g data-drag="1"><rect x="-24" y="-36" width="48" height="50" rx="4" fill="#e8ecef" stroke="#9aa3ad" stroke-width="1.2"/>
        <rect x="-24" y="-36" width="48" height="50" rx="4" fill="none" stroke="#fff" stroke-width=".8" opacity=".5"/>
        ${grid}
        <rect x="-21" y="-34" width="42" height="6" rx="3" fill="#fff" opacity=".5"/>
        <text x="0" y="10" fill="#334" font-size="7" text-anchor="middle" font-weight="700">DHT22</text></g>
        <text class="partname" y="-42">${p.id} ${props.temp}&deg;C ${props.hum}%</text>`;
    }
    case 'tmp36':
      return `${leg(-12, 12, 34)}${leg(0, 12, 34)}${leg(12, 12, 34)}
        <g data-drag="1"><path d="M-14 12 L-14 -8 A14 14 0 0 1 14 -8 L14 12 Z" fill="url(#gBlack)" stroke="#0c0e11" stroke-width="1"/>
        <path d="M-11 12 L-11 -6 A11 11 0 0 1 11 -6 L11 12 Z" fill="none" stroke="#3c434c" stroke-width=".7" opacity=".7"/>
        <rect x="-14" y="4" width="28" height="8" fill="#101317"/>
        <text x="0" y="1" fill="#cfd6dd" font-size="6.5" text-anchor="middle" opacity=".85">TMP36</text>
        <text x="0" y="10" fill="#8a929b" font-size="4.5" text-anchor="middle">GZ</text>
        <path d="M-12 -12 A15 15 0 0 1 -4 -17.5" stroke="#565e68" stroke-width="1.2" fill="none" opacity=".7"/></g>
        <text class="partname" y="-20">${p.id} ${props.temp}&deg;C</text>`;
    case 'pir':
      return `${leg(-12, 26, 42)}${leg(0, 26, 42)}${leg(12, 26, 42)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="44" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <circle cx="0" cy="-6" r="16.5" fill="url(#gDome)" stroke="#a8aa9c" stroke-width="1.5"/>
        <path d="M-11.5 -13.5 A16.5 16.5 0 0 1 11.5 -13.5 M-15.5 -4 A16.5 16.5 0 0 1 15.5 -4 M-11.5 5.5 A16.5 16.5 0 0 0 11.5 5.5" stroke="#c4c6b8" stroke-width="1" fill="none"/>
        <path d="M-5.5 -20 A16.5 16.5 0 0 1 5.5 -20 M-16.5 -6 A16.5 16.5 0 0 1 -16.5 6 M16.5 -6 A16.5 16.5 0 0 0 16.5 6" stroke="#c4c6b8" stroke-width="1" fill="none"/>
        <ellipse cx="-5" cy="-14" rx="4" ry="6" fill="#fff" opacity=".5" transform="rotate(-25 -5 -14)"/>
        <rect x="-23" y="12" width="9" height="11" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".8"/><circle cx="-18.5" cy="17.5" r="2.6" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".5"/>
        <rect x="14" y="12" width="9" height="11" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".8"/><circle cx="18.5" cy="17.5" r="2.6" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".5"/>
        <text x="0" y="24" fill="#cfe4d4" font-size="5" text-anchor="middle">HC-SR501</text>
        <circle class="pled" cx="0" cy="19" r="2.5" fill="#ff3b3b" opacity="${props.motion ? 1 : 0.15}"/></g>
        <text class="partname" y="-24">${p.id}</text>`;
    case 'joystick': {
      const dx = ((props.x == null ? 0.5 : +props.x) - 0.5) * 12, dy = ((props.y == null ? 0.5 : +props.y) - 0.5) * 12;
      return `${PART_TYPES.joystick.pins.map((q) => `<rect x="${q.x - 1.2}" y="34" width="2.4" height="12" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-34" y="-30" width="68" height="64" rx="4" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-27" y="-23" width="21" height="19" rx="2" fill="url(#gBlack)" stroke="#0c0e11"/><rect x="6" y="-23" width="21" height="19" rx="2" fill="url(#gBlack)" stroke="#0c0e11"/>
        <circle r="17" fill="#10151c" stroke="#2c3644" stroke-width="2"/>
        <circle r="17" fill="none" stroke="#3c4756" stroke-width=".7"/>
        <circle r="13" fill="none" stroke="#1d2630" stroke-width="3"/>
        <circle cx="-12" cy="-12" r="1.6" fill="url(#gMetal)"/><circle cx="12" cy="-12" r="1.6" fill="url(#gMetal)"/><circle cx="-12" cy="12" r="1.6" fill="url(#gMetal)"/><circle cx="12" cy="12" r="1.6" fill="url(#gMetal)"/></g>
        <g class="stick" transform="translate(${dx} ${dy})"><rect x="-2.5" y="-16" width="5" height="16" rx="2" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/>
        <circle cy="-18" r="7.5" fill="#c33" stroke="#7e1f1f" stroke-width="1.5" data-act="press" style="cursor:pointer"/>
        <circle cy="-18" r="7.5" fill="none" stroke="#000" stroke-width=".6" opacity=".4" pointer-events="none"/>
        <ellipse cx="-2" cy="-21" rx="2.6" ry="3.4" fill="#fff" opacity=".45" pointer-events="none"/></g>
        <text class="partname" y="-36">${p.id}</text>`;
    }
    case 'relay': {
      const on = !!(p.state && p.state.on);
      return `${PART_TYPES.relay.pins.map((q) => `<rect x="${q.x - 1.2}" y="20" width="2.4" height="12" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-46" y="-26" width="92" height="46" rx="4" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-41" y="-23" width="44" height="40" rx="3" fill="#2a6fc0" stroke="#17457e" stroke-width="1.2"/>
        <rect x="-41" y="-23" width="44" height="12" rx="3" fill="#fff" opacity=".12"/>
        <text x="-19" y="-12" fill="#dbe9fb" font-size="6" text-anchor="middle" font-weight="700">SRD-05VDC</text>
        <text x="-19" y="-5" fill="#b9d2ee" font-size="5" text-anchor="middle">-SL-C</text>
        <text x="-19" y="2" fill="#b9d2ee" font-size="4.5" text-anchor="middle">10A 250VAC</text>
        <rect x="6" y="-20" width="10" height="7" rx="1" fill="url(#gChip)" stroke="#000" stroke-width=".6"/>
        <circle cx="8" cy="-14" r="4" fill="#14161a"/><circle class="rled" cx="8" cy="-14" r="2.5" fill="#ff3b3b" opacity="${on ? 1 : 0.15}"/>
        <rect x="20" y="-20" width="22" height="36" rx="2" fill="#1f8a4c" stroke="#0f5c30" stroke-width="1"/>
        ${[-11, 0, 11].map((dy) => `<circle cx="31" cy="${dy - 2}" r="4" fill="#0d3d22" stroke="#0a2f1a" stroke-width=".8"/><circle cx="31" cy="${dy - 2}" r="2.2" fill="url(#gMetal)"/><line x1="${29.4}" y1="${dy - 2}" x2="${32.6}" y2="${dy - 2}" stroke="#4a525a" stroke-width=".8"/>`).join('')}
        <text x="26" y="-22" fill="#cfe4d4" font-size="4" text-anchor="middle">NC</text><text x="31" y="-22" fill="#cfe4d4" font-size="4" text-anchor="middle">COM</text><text x="36" y="-22" fill="#cfe4d4" font-size="4" text-anchor="middle">NO</text>
        <g transform="translate(12 8)"><line x1="-10" y1="6" x2="-10" y2="-10" stroke="#c9ced3" stroke-width="2"/><circle cx="-10" cy="6" r="2" fill="#e8c35a"/>
        <line class="arm" x1="-10" y1="6" x2="${on ? 4 : -4}" y2="${on ? 4 : -10}" stroke="#e8c35a" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="4" cy="4" r="2" fill="#e8c35a"/><circle cx="-4" cy="-12" r="2" fill="#e8c35a"/></g></g>
        <text class="partname" y="-32">${p.id} ${on ? 'on' : 'off'}</text>`;
    }
    case 'dcmotor':
      return `<g data-drag="1"><rect x="-36" y="-3" width="14" height="14" rx="3" fill="#2c3138" stroke="#14171b" stroke-width="1"/>
        <rect x="-34" y="-1" width="5" height="10" rx="1.5" fill="#c0392b"/><rect x="-28" y="-1" width="5" height="10" rx="1.5" fill="#20242a"/>
        <rect x="-24" y="-13" width="44" height="26" rx="12" fill="url(#gMetal)" stroke="#6f767e" stroke-width="1"/>
        <line x1="-14" y1="-12.4" x2="-14" y2="12.4" stroke="#8a939b" stroke-width="1"/><line x1="-2" y1="-13" x2="-2" y2="13" stroke="#8a939b" stroke-width="1"/>
        <path d="M-22 -9 A14 14 0 0 1 -8 -12.6" stroke="#f4f7f9" stroke-width="1.6" fill="none" opacity=".8"/>
        <ellipse cx="20" cy="0" rx="5" ry="13" fill="#9aa1a9" stroke="#6f767e" stroke-width="1"/>
        <ellipse cx="19" cy="-3" rx="2.5" ry="8" fill="#c8ced4" opacity=".7"/>
        <rect x="24" y="-2.5" width="10" height="5" fill="url(#gMetal)" stroke="#6f767e" stroke-width=".6"/>
        <line x1="-18" y1="-4" x2="-18" y2="-13" stroke="#c9ced3" stroke-width="2"/><line x1="18" y1="-4" x2="18" y2="-13" stroke="#c9ced3" stroke-width="2"/></g>
        ${leg(-18, 8, 26, 3)}${leg(18, 8, 26, 3)}
        <g class="mrot" transform="rotate(0)"><line x1="29" y1="0" x2="33" y2="0" stroke="#444" stroke-width="2"/></g>
        <text class="partname" y="-18">${p.id}</text>`;
    case 'nano': {
      const pins = PART_TYPES.nano.pins;
      const lbl = (n) => (n.startsWith('D') ? n.slice(1) : n === 'AREF' ? 'AR' : n.startsWith('GND') ? 'G' : n === '3V3' ? '3V' : n === 'RESET' ? 'RS' : n);
      const topx = pins.filter((q) => q.side === 'top').map((q) => q.x), botx = pins.filter((q) => q.side === 'bottom').map((q) => q.x);
      return `<g data-drag="1"><rect width="250" height="76" rx="6" fill="url(#gPcbBlue)" stroke="#0d2c4e" filter="url(#fTex)"/>
        <rect width="250" height="76" rx="6" fill="none" stroke="#7db8f0" stroke-width=".7" opacity=".4"/>
        ${mthole(6, 6, 1.8)}${mthole(244, 6, 1.8)}${mthole(6, 70, 1.8)}${mthole(244, 70, 1.8)}
        ${header(22, 3, 212, 14, topx)}${header(22, 59, 196, 14, botx)}
        <rect x="-14" y="22" width="34" height="32" rx="3" fill="url(#gMetal)" stroke="#6b7178"/>
        <rect x="-8" y="28" width="22" height="20" rx="2" fill="#3a4046" stroke="#20242a"/>
        <rect x="-4" y="34" width="14" height="8" rx="1" fill="#14171b"/>
        ${[24, 30, 36, 42, 48].map((y) => `<line x1="-14" y1="${y}" x2="-6" y2="${y}" stroke="#878e98" stroke-width=".7"/>`).join('')}
        <rect x="104" y="30" width="26" height="26" rx="2" fill="url(#gChip)" stroke="#000"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${106 + i * 3}" y="26.6" width="1.6" height="3.4" fill="url(#gMetal)"/><rect x="${106 + i * 3}" y="56" width="1.6" height="3.4" fill="url(#gMetal)"/>`).join('')}
        <circle cx="108" cy="34" r="1.2" fill="#8a929b"/>
        <text x="117" y="44" fill="#aab2ba" font-size="6" text-anchor="middle">M328P</text>
        <rect x="140" y="36" width="12" height="6" rx="1.5" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".5"/>
        <rect x="160" y="30" width="8" height="8" rx="1" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".6"/>
        <text x="180" y="45" fill="#e6f0ff" font-size="10" font-weight="700" text-anchor="middle" opacity=".95">NANO</text>
        <text x="180" y="53" fill="#b9d2ee" font-size="4" text-anchor="middle">ATmega328P</text>
        <circle class="lg" cx="62" cy="36" r="8" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><rect x="59" y="33" width="6" height="6" rx="1" fill="#c97a1e"/><circle class="lb" cx="62" cy="36" r="3" fill="#fff" opacity="0"/>
        <text x="62" y="50" fill="#e6f0ff" font-size="6" text-anchor="middle">L</text></g>
        ${pins.map((q) => `<text class="pinlbl" x="${q.x}" y="${q.side === 'top' ? 28 : 54}" font-size="6">${lbl(q.n)}</text>`).join('')}`;
    }
    case 'dht11': {
      const grid = [-2, -1, 0, 1].map((c) => [-30, -24, -18, -12, -6].map((y) => `<rect x="${c * 9 - 3.2}" y="${y}" width="6.4" height="4" rx="1" fill="#2a64ab" stroke="#1d4f94" stroke-width=".5"/>`).join('')).join('');
      return `${leg(-18, 14, 34)}${leg(-6, 14, 34)}${leg(6, 14, 34)}${leg(18, 14, 34)}
        <g data-drag="1"><rect x="-24" y="-36" width="48" height="50" rx="4" fill="#3b82d6" stroke="#1d4f94" stroke-width="1.2"/>
        <rect x="-24" y="-36" width="48" height="50" rx="4" fill="none" stroke="#7db8f0" stroke-width=".8" opacity=".4"/>
        ${grid}
        <rect x="-21" y="-34" width="42" height="6" rx="3" fill="#fff" opacity=".18"/>
        <text x="0" y="10" fill="#e8f1ff" font-size="7" text-anchor="middle" font-weight="700">DHT11</text></g>
        <text class="partname" y="-42">${p.id} ${props.temp}&deg;C ${props.hum}%</text>`;
    }
    case 'sr595': {
      const xs = Array.from({ length: 8 }, (_, i) => -42 + i * 12);
      return `${xs.map((x) => `<rect x="${x - 1.2}" y="-6" width="2.4" height="6" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".4"/><rect x="${x - 1.2}" y="24" width="2.4" height="6" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-50" y="0" width="100" height="24" rx="2" fill="url(#gChip)" stroke="#000" stroke-width=".8"/>
        <rect x="-50" y="0" width="100" height="24" rx="2" fill="none" stroke="#3c4046" stroke-width=".6"/>
        <path d="M-50 12 a5 5 0 0 1 0 -0.1" fill="none"/><circle cx="-50" cy="12" r="4" fill="#17191d"/><circle cx="-50" cy="12" r="4" fill="none" stroke="#3c4046" stroke-width=".8"/>
        <circle cx="-44" cy="6" r="1.3" fill="#8a929b"/>
        <text x="4" y="10" fill="#c9d1d9" font-size="7" text-anchor="middle" pointer-events="none" font-family="ui-monospace,monospace">74HC595</text>
        <text x="4" y="18" fill="#6a727b" font-size="4.5" text-anchor="middle" pointer-events="none">SN74HC595N</text></g>
        <text class="srq partname" y="-12" font-family="monospace">Q 00000000</text>
        <text fill="#8a8f95" font-size="5" y="-8" x="-42" pointer-events="none">VCC Q0 DS OE STCP SHCP MR Q7S</text>`;
    }
    case 'keypad': {
      const labs = ['1', '2', '3', 'A', '4', '5', '6', 'B', '7', '8', '9', 'C', '*', '0', '#', 'D'];
      let keys = '';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const x = -44 + j * 24, y = -44 + i * 24;
        keys += `<g data-key="${i + 1}${j + 1}" data-act="key"><rect data-act="key" data-key="${i + 1}${j + 1}" x="${x}" y="${y}" width="20" height="20" rx="3" fill="#e2e6ea" stroke="#8a8f95"/><rect data-act="key" data-key="${i + 1}${j + 1}" x="${x}" y="${y}" width="20" height="8" rx="3" fill="#fff" opacity=".55"/><rect data-act="key" data-key="${i + 1}${j + 1}" x="${x + 1}" y="${y + 14}" width="18" height="5" rx="2" fill="#000" opacity=".08"/><text data-act="key" data-key="${i + 1}${j + 1}" x="${x + 10}" y="${y + 14}" font-size="11" text-anchor="middle" fill="#222" style="pointer-events:none">${labs[i * 4 + j]}</text></g>`;
      }
      return `<g data-drag="1"><rect x="-52" y="-52" width="104" height="114" rx="6" fill="#23272d" stroke="#101317" stroke-width="1.2"/>
        <rect x="-48" y="-48" width="96" height="102" rx="4" fill="#39404a" stroke="#262b31"/>${keys}
        <rect x="-48" y="56" width="96" height="4" rx="2" fill="#8a5a20" opacity=".8"/></g>
        ${PART_TYPES.keypad.pins.map((q) => `<rect x="${q.x - 1.2}" y="62" width="2.4" height="12" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".4"/>`).join('')}
        <text class="partname" y="-58">${p.id}</text>`;
    }
    case 'stepper':
      return `${PART_TYPES.stepper.pins.map((q) => `<rect x="${q.x - 1.2}" y="34" width="2.4" height="16" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-44" y="14" width="88" height="24" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-22" y="19" width="44" height="14" rx="1.5" fill="url(#gChip)" stroke="#000"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="${-19 + i * 5.2}" y="16.5" width="2" height="3" fill="url(#gMetal)"/><rect x="${-19 + i * 5.2}" y="32.5" width="2" height="3" fill="url(#gMetal)"/>`).join('')}
        <text x="0" y="28.5" fill="#c9d1d9" font-size="5.5" text-anchor="middle" pointer-events="none">ULN2003</text>
        <rect x="30" y="17" width="11" height="9" rx="1" fill="#eef0f2" stroke="#b9bfc6" stroke-width=".6"/>
        ${[-35, -29].map((x) => `<rect x="${x}" y="17" width="4" height="4" rx="1" fill="#c0392b"/>`).join('')}
        <path d="M0 8 L0 -8" stroke="#c9ced3" stroke-width="3"/>
        <circle cx="0" cy="-22" r="30" fill="url(#gServo)" stroke="#12283f" stroke-width="2"/>
        <circle cx="0" cy="-22" r="30" fill="none" stroke="#4a80b8" stroke-width=".8" opacity=".5"/>
        <circle cx="0" cy="-22" r="24" fill="#2c4a6e" stroke="#1d3854"/>
        <circle cx="0" cy="-22" r="24" fill="none" stroke="#3d6288" stroke-width=".8"/>
        <rect x="-8" y="-33" width="16" height="11" rx="2" fill="#203b5c" stroke="#12283f"/>
        <circle cx="-24" cy="-38" r="3" fill="#203b5c" stroke="#12283f"/><circle cx="24" cy="-38" r="3" fill="#203b5c" stroke="#12283f"/></g>
        <g transform="translate(0 -22)"><g class="rotor"><circle r="7" fill="#e5e7ea" stroke="#555"/><circle r="7" fill="none" stroke="#fff" stroke-width=".7" opacity=".6"/><line x1="0" y1="0" x2="0" y2="-20" stroke="#d33" stroke-width="4" stroke-linecap="round"/></g></g>
        <text class="stdeg" x="0" y="-54" fill="#9fb0c0" font-size="8" text-anchor="middle"></text>
        <text class="partname" y="-62">${p.id}</text>`;
    case 'oled':
      return `${PART_TYPES.oled.pins.map((q) => `<rect x="${q.x - 1.2}" y="42" width="2.4" height="16" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-76" y="-52" width="152" height="94" rx="5" fill="url(#gPcbBlue)" stroke="#0d2c4e" filter="url(#fTex)"/>
        ${mthole(-70, -46)}${mthole(70, -46)}
        <rect x="-70" y="-50" width="14" height="12" rx="2" fill="#c9a24a" opacity=".85"/>
        <rect x="-68" y="-48" width="140" height="72" rx="2" fill="#16181d" stroke="#2c3c50" stroke-width="1.5"/>
        <rect x="-66" y="-46" width="132" height="68" fill="#000"/></g>
        <image class="oimg" x="-64" y="-44" width="128" height="64" preserveAspectRatio="none" style="image-rendering:pixelated" pointer-events="none"/>
        <text x="0" y="36" fill="#cfe0f0" font-size="7" text-anchor="middle" pointer-events="none">SSD1306 128x64 I2C 0x${(+props.addr || 60).toString(16).toUpperCase()}</text>
        <text x="0" y="-40" fill="#cfe0f0" font-size="4" text-anchor="middle" pointer-events="none" opacity="0"></text>
        <text class="partname" y="-58">${p.id}</text>`;
    case 'mq2':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <circle cx="-2" cy="-2" r="13" fill="url(#gCan)" stroke="#5f676e" stroke-width="1.2"/>
        <circle cx="-2" cy="-2" r="9.5" fill="#3a4046"/>
        <g stroke="#565e66" stroke-width=".7">${[-7, -4.5, -2, 0.5, 3, 5.5].map((d) => `<line x1="${-2 + d}" y1="${-2 - Math.sqrt(Math.max(0, 90 - d * d))}" x2="${-2 + d}" y2="${-2 + Math.sqrt(Math.max(0, 90 - d * d))}"/><line x1="${-2 - Math.sqrt(Math.max(0, 90 - d * d))}" y1="${-2 + d}" x2="${-2 + Math.sqrt(Math.max(0, 90 - d * d))}" y2="${-2 + d}"/>`).join('')}</g>
        <path d="M-11 -11 A13 13 0 0 1 1 -14.5" stroke="#f4f7f9" stroke-width="1.4" fill="none" opacity=".8"/>
        <rect x="14" y="-14" width="8" height="10" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".7"/>
        <circle cx="18" cy="8" r="2.2" fill="#ff3b3b" opacity=".85"/>
        <text x="-2" y="15" fill="#cfe4d4" font-size="5" text-anchor="middle">MQ-2</text></g>
        <text class="partname" y="-24">${p.id} ${props.gas}%</text>`;
    case 'flame':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <line x1="-2" y1="-16" x2="-2" y2="-24" stroke="#c9ced3" stroke-width="2"/><line x1="6" y1="-16" x2="6" y2="-24" stroke="#c9ced3" stroke-width="2"/>
        <path d="M-8 -24 L-8 -34 A6 6 0 1 1 4 -34 L4 -24 Z" fill="#17191d" stroke="#000" stroke-width=".8"/>
        <path d="M-5 -27 L-4 -33 L0 -33 L-1 -27 Z" fill="#3c434c"/>
        <circle class="fled" cx="16" cy="-10" r="2.5" fill="#ff3b3b" opacity="${props.flame ? 1 : 0.15}"/>
        <rect x="10" y="6" width="8" height="10" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".7"/>
        <text x="-8" y="12" fill="#cfe4d4" font-size="5" text-anchor="middle">FLAME</text></g>
        <text class="partname" y="-24">${p.id}</text>`;
    case 'sound':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-14" y="-12" width="16" height="16" rx="2" fill="url(#gMetal)" stroke="#6b7178"/>
        <rect x="-11" y="-9" width="10" height="10" rx="1" fill="#20242a"/>
        ${[-8, -6, -4].map((x) => `<line x1="${x}" y1="-9" x2="${x}" y2="1" stroke="#3c434c" stroke-width=".7"/>`).join('')}
        <rect x="10" y="-12" width="8" height="10" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".7"/>
        <rect x="8" y="4" width="10" height="6" rx="1" fill="url(#gChip)" stroke="#000" stroke-width=".5"/>
        <text x="-2" y="15" fill="#cfe4d4" font-size="5" text-anchor="middle">SOUND</text></g>
        <text class="partname" y="-24">${p.id} ${props.level}%</text>`;
    case 'soil':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-3" y="-22" width="6" height="8" fill="#20242a"/>
        <path d="M-12 -22 L-12 -52 L-4 -52 L-4 -22 Z M4 -22 L4 -52 L12 -52 L12 -22 Z" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".8"/>
        <path d="M-12 -40 L-4 -40 M4 -40 L12 -40" stroke="#8a6a3c" stroke-width="1"/>
        <rect x="12" y="-10" width="8" height="10" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".7"/>
        <text x="0" y="12" fill="#cfe4d4" font-size="5" text-anchor="middle">SOIL</text></g>
        <text class="partname" y="-58">${p.id} ${props.wet}%</text>`;
    case 'rain':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-30" y="-56" width="60" height="34" rx="2" fill="url(#gPcb)" stroke="#0f3826"/>
        ${Array.from({ length: 7 }, (_, i) => `<path d="M${-26 + i * 9} -53 L${-26 + i * 9} -28 M${-22 + i * 9} -53 L${-22 + i * 9} -40 M${-22 + i * 9} -34 L${-22 + i * 9} -28" stroke="#c9b037" stroke-width="1.6" fill="none"/>`).join('')}
        <rect x="-30" y="-24" width="60" height="4" fill="#20242a"/>
        <text x="0" y="12" fill="#cfe4d4" font-size="5" text-anchor="middle">RAIN</text></g>
        <text class="partname" y="-62">${p.id} ${props.rain}%</text>`;
    case 'water':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-24" y="-52" width="48" height="70" rx="3" fill="url(#gPcbBlue)" stroke="#0d2c4e" filter="url(#fTex)"/>
        ${[-16, -8, 0, 8, 16].map((x, i) => `<line x1="${x}" y1="-48" x2="${x}" y2="${-6 - (i % 2) * 10}" stroke="#c9b037" stroke-width="2.4"/>`).join('')}
        <text x="0" y="12" fill="#dcebfb" font-size="5" text-anchor="middle">WATER LEVEL</text></g>
        <text class="partname" y="-58">${p.id} ${props.level}%</text>`;
    case 'hall':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <path d="M-8 -6 L-8 -14 A6 6 0 0 1 4 -14 L4 -6 Z" fill="url(#gBlack)" stroke="#0c0e11"/>
        <rect x="-8" y="-8" width="12" height="3" fill="#101317"/>
        <text x="-2" y="-10" fill="#8a929b" font-size="4" text-anchor="middle">49E</text>
        <rect x="10" y="-12" width="8" height="10" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".7"/>
        <text x="0" y="12" fill="#cfe4d4" font-size="5" text-anchor="middle">HALL</text></g>
        <text class="partname" y="-24">${p.id} ${props.field}</text>`;
    case 'irtrack':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <rect x="-14" y="-30" width="20" height="14" rx="2" fill="#17191d" stroke="#000"/>
        <circle cx="-7" cy="-23" r="4.5" fill="#2c3138" stroke="#0c0e11"/><circle cx="-7" cy="-23" r="2" fill="#454c55"/>
        <circle cx="2" cy="-23" r="4.5" fill="#3c2a4a" stroke="#0c0e11"/><circle cx="2" cy="-23" r="2" fill="#5a4470"/>
        <circle class="iled" cx="16" cy="-10" r="2.5" fill="#ff3b3b" opacity="${props.object ? 1 : 0.15}"/>
        <rect x="10" y="6" width="8" height="10" rx="1" fill="#e07b28" stroke="#9a4f12" stroke-width=".7"/>
        <text x="-6" y="12" fill="#cfe4d4" font-size="5" text-anchor="middle">TCRT5000</text></g>
        <text class="partname" y="-36">${p.id}</text>`;
    case 'touch':
      return `${leg(-12, 18, 34)}${leg(0, 18, 34)}${leg(12, 18, 34)}
        <g data-drag="1"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <circle cx="0" cy="0" r="12" fill="none" stroke="#c9b037" stroke-width="1.2" opacity=".9"/>
        <circle cx="0" cy="0" r="8" fill="none" stroke="#c9b037" stroke-width="1.2" opacity=".9"/>
        <circle cx="0" cy="0" r="4" fill="none" stroke="#c9b037" stroke-width="1.2" opacity=".9"/>
        <circle r="14" fill="#fff" opacity="0" data-act="press" style="cursor:pointer"/>
        <circle class="tled" cx="19" cy="-12" r="2.5" fill="#ff3b3b" opacity="${p.state && p.state.pressed ? 1 : 0.15}"/></g>
        <text class="partname" y="-24">${p.id}</text>`;
    case 'reed':
      return `<line x1="-36" y1="0" x2="-16" y2="0" stroke="#b9bfc6" stroke-width="1.8"/><line x1="16" y1="0" x2="36" y2="0" stroke="#b9bfc6" stroke-width="1.8"/>
        <g data-drag="1"><rect x="-16" y="-4.5" width="32" height="9" rx="4.5" fill="#d8e4e8" opacity=".55" stroke="#9fb2b8" stroke-width=".8"/>
        <line x1="-14" y1="0" x2="2" y2="0" stroke="#c9a24a" stroke-width="2.4"/><line x1="4" y1="-2" x2="14" y2="-2" stroke="#c9a24a" stroke-width="2.4"/>
        ${props.magnet ? '<line x1="2" y1="0" x2="5" y2="-1.4" stroke="#c9a24a" stroke-width="2.4"/>' : ''}
        <rect x="-14" y="-4" width="28" height="2.4" rx="1.2" fill="#fff" opacity=".4"/></g>
        ${frame(-18, -7, 36, 14)}<text class="partname" y="-12">${p.id}</text>`;
    case 'tilt':
      return `<line x1="-36" y1="0" x2="-14" y2="0" stroke="#b9bfc6" stroke-width="1.8"/><line x1="14" y1="0" x2="36" y2="0" stroke="#b9bfc6" stroke-width="1.8"/>
        <g data-drag="1"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="url(#gMetal)" stroke="#6b7178" stroke-width=".8"/>
        <rect x="-14" y="-6" width="28" height="3.4" rx="1.7" fill="#fff" opacity=".4"/>
        <rect x="-16" y="-4" width="3" height="8" rx="1" fill="#8a939b"/><rect x="13" y="-4" width="3" height="8" rx="1" fill="#8a939b"/>
        <circle cx="${props.tilted ? 8 : -8}" cy="2.5" r="3" fill="#3c434c"/></g>
        ${frame(-18, -8, 36, 16)}<text class="partname" y="-12">${p.id}</text>`;
    case 'encoder':
      return `${PART_TYPES.encoder.pins.map((q) => `<rect x="${q.x - 1.2}" y="34" width="2.4" height="12" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".4"/>`).join('')}
        <g data-drag="1"><rect x="-34" y="-28" width="68" height="62" rx="4" fill="url(#gPcb)" stroke="#0f3826" filter="url(#fTex)"/>
        <circle cx="0" cy="0" r="15" fill="url(#gMetal)" stroke="#6b7178" stroke-width="1.2"/>
        ${[0, 60, 120, 180, 240, 300].map((a2) => `<circle cx="${16.5 * Math.cos(a2 * Math.PI / 180)}" cy="${16.5 * Math.sin(a2 * Math.PI / 180)}" r="1.1" fill="#5f686f"/>`).join('')}</g>
        <g><circle cx="0" cy="0" r="11" fill="#2c3138" stroke="#14171b" stroke-width="1" data-act="press" style="cursor:pointer"/>
        <circle cx="0" cy="0" r="11" fill="url(#gGlass)" opacity=".3" pointer-events="none"/>
        <line class="pk" x1="0" y1="0" x2="0" y2="-8" stroke="#e8e8e8" stroke-width="2.5" stroke-linecap="round" data-act="turn" style="cursor:grab" transform="rotate(${((props.pos || 0) % 20) * 18})"/></g>
        <text class="partname" y="-34">${p.id}</text>`;
    case 'gnd':
      return `<line x1="0" y1="0" x2="0" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-10" y1="8" x2="10" y2="8" stroke="#ccc" stroke-width="2"/><line x1="-6" y1="12" x2="6" y2="12" stroke="#ccc" stroke-width="2"/><line x1="-2" y1="16" x2="2" y2="16" stroke="#ccc" stroke-width="2"/>${frame(-12, 0, 24, 18)}`;
    case 'vcc':
      return `<line x1="0" y1="0" x2="0" y2="-8" stroke="#e74c3c" stroke-width="2"/><line x1="-8" y1="-8" x2="8" y2="-8" stroke="#e74c3c" stroke-width="2"/><text y="-14" fill="#e74c3c" font-size="9" text-anchor="middle">5V</text>${frame(-12, -18, 24, 18)}`;
    case 'uno': {
      const pins = PART_TYPES.uno.pins;
      const lbl = (n) => (n.startsWith('D') ? n.slice(1) : n === 'AREF' ? 'AR' : n.startsWith('GND') ? 'G' : n === '3V3' ? '3V' : n === 'RESET' ? 'RS' : n);
      const topx = pins.filter((q) => q.side === 'top').map((q) => q.x), botx = pins.filter((q) => q.side === 'bottom').map((q) => q.x);
      return `<g data-drag="1"><rect width="270" height="180" rx="10" fill="url(#gTeal)" stroke="#053c47" filter="url(#fTex)"/>
        <rect width="270" height="180" rx="10" fill="none" stroke="#7fe0f0" stroke-width=".8" opacity=".35"/>
        ${mthole(14, 14)}${mthole(256, 14)}${mthole(14, 166)}${mthole(256, 166)}
        ${header(22, 3, 228, 14, topx)}${header(62, 163, 170, 14, botx)}
        <rect x="-18" y="48" width="42" height="40" rx="3" fill="url(#gMetal)" stroke="#6b7178" stroke-width="1.2"/>
        <rect x="-12" y="54" width="30" height="28" rx="2" fill="#2c3138" stroke="#17191d"/>
        <rect x="-7" y="59" width="20" height="18" rx="1" fill="#0c0e11"/><rect x="-4" y="66" width="14" height="4" fill="#2c3138"/>
        ${[54, 60, 66, 72, 78, 84].map((y) => `<line x1="-18" y1="${y}" x2="-8" y2="${y}" stroke="#8a939b" stroke-width=".8"/>`).join('')}
        <rect x="-10" y="112" width="34" height="34" rx="4" fill="url(#gHeader)" stroke="#07090b"/>
        <circle cx="7" cy="129" r="11" fill="#0c0e11" stroke="#2c3138" stroke-width="2"/><circle cx="7" cy="129" r="4" fill="#000"/>
        <rect x="30" y="34" width="14" height="7" rx="2" fill="#d8a820" stroke="#8a6a2c" stroke-width=".8"/>
        <rect x="44" y="56" width="9" height="14" rx="4" fill="url(#gBlack)" stroke="#0c0e11"/><ellipse cx="48.5" cy="56" rx="4.5" ry="2" fill="url(#gMetal)"/>
        <rect x="44" y="86" width="9" height="14" rx="4" fill="url(#gBlack)" stroke="#0c0e11"/><ellipse cx="48.5" cy="86" rx="4.5" ry="2" fill="url(#gMetal)"/>
        <rect x="26" y="96" width="12" height="12" rx="2" fill="url(#gGold)" stroke="#8a6a2c" stroke-width=".8"/><rect x="29" y="99" width="6" height="6" rx="1" fill="#f2e2b8"/>
        <rect x="95" y="62" width="110" height="34" rx="3" fill="url(#gChip)" stroke="#000"/>
        <rect x="95" y="62" width="110" height="34" rx="3" fill="none" stroke="#3c4046" stroke-width=".7"/>
        <path d="M95 79 a5 5 0 0 1 0 0.1" fill="none"/><circle cx="95" cy="79" r="4.5" fill="#101114"/><circle cx="95" cy="79" r="4.5" fill="none" stroke="#3c4046" stroke-width=".7"/>
        ${dipLegs(98, 57.4, 14, 7.6, 4.6)}${dipLegs(98, 96, 14, 7.6, 4.6)}
        <circle cx="100" cy="66" r="1.6" fill="#8a929b"/>
        <text x="152" y="78" fill="#aab2ba" font-size="8.5" text-anchor="middle" font-family="ui-monospace,monospace">ATMEGA328P-PU</text>
        <text x="152" y="88" fill="#565e66" font-size="6" text-anchor="middle">ATMEL 35416D</text>
        <ellipse cx="232" cy="70" rx="13" ry="6" fill="url(#gMetal)" stroke="#6b7178"/>
        <ellipse cx="230" cy="68" rx="8" ry="3" fill="#f4f7f9" opacity=".6"/>
        <text x="232" y="72.5" fill="#4a525a" font-size="4.5" text-anchor="middle">16.000</text>
        <rect x="222" y="104" width="34" height="14" rx="2" fill="#dfe3e8" stroke="#aab0b8"/><circle cx="229" cy="111" r="4" fill="#aab"/><circle cx="245" cy="111" r="4" fill="#aab"/>
        ${header(238, 128, 20, 14, [243, 248, 253])}
        <text x="140" y="132" fill="#e6f7fb" font-size="15" font-weight="700" text-anchor="middle" opacity=".95">ARDUINO</text>
        <text x="140" y="145" fill="#e6f7fb" font-size="9" font-weight="700" text-anchor="middle" opacity=".9">UNO R3</text>
        <text x="140" y="54" fill="#d8f2f8" font-size="6" opacity=".75" text-anchor="middle">DIGITAL (PWM~)</text>
        <text x="248" y="125" fill="#d8f2f8" font-size="4.5" opacity=".7" text-anchor="middle">ICSP</text>
        <circle class="lg" cx="222" cy="40" r="10" fill="#ff9b3b" opacity="0" style="filter:blur(4px)"/><rect x="218" y="36" width="8" height="8" rx="1.5" fill="#c97a1e"/><circle class="lb" cx="222" cy="40" r="4" fill="#fff" opacity="0"/>
        <text x="222" y="56" fill="#e6f7fb" font-size="8" text-anchor="middle">L</text>
        <rect x="57" y="126" width="6" height="6" rx="1" fill="#1d8a3c"/><text x="60" y="142" fill="#e6f7fb" font-size="7" text-anchor="middle">ON</text>
        <rect x="246" y="26" width="5" height="3" rx=".8" fill="#c9a24a"/><rect x="246" y="31" width="5" height="3" rx=".8" fill="#c9a24a"/></g>
        ${pins.map((q) => `<text class="pinlbl" x="${q.x}" y="${q.side === 'top' ? 29 : 156}">${lbl(q.n)}</text>`).join('')}`;
    }
  }
  return '';
}
