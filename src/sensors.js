// Device models that need pin timing: NeoPixel (WS2812) decoder, HC-SR04 echo and DHT22 reply waveforms.
import { PART_TYPES } from './parts.js';

const CYC_US = 16;            // cycles per microsecond at 16 MHz
const NEO_RESET = 30 * CYC_US; // gap that latches a frame, shorter than the real 50 us but safe
const NEO_ONE = 9;             // high longer than this many cycles (0.56 us) is a 1 bit

/** Decodes the 800 kHz WS2812 bit stream from edge times in CPU cycles. Byte order is GRB. */
export class NeoDecoder {
  constructor(onFrame) { this.onFrame = onFrame; this.reset(); }
  reset() { this.bytes = []; this.cur = 0; this.nb = 0; this.rise = 0; this.lastFall = 0; this.pending = false; }
  edge(level, c) {
    if (level) {
      if (this.pending && c - this.lastFall > NEO_RESET) this.commit();
      this.rise = c;
    } else {
      this.lastFall = c; this.pending = true;
      this.cur = (this.cur << 1) | (c - this.rise > NEO_ONE ? 1 : 0);
      if (++this.nb === 8) { this.bytes.push(this.cur & 255); this.cur = 0; this.nb = 0; }
    }
  }
  flush(c) { if (this.pending && c - this.lastFall > NEO_RESET) this.commit(); }
  commit() {
    const px = [];
    for (let i = 0; i + 2 < this.bytes.length; i += 3) px.push([this.bytes[i + 1], this.bytes[i], this.bytes[i + 2]]);
    this.bytes = []; this.cur = 0; this.nb = 0; this.pending = false;
    if (px.length) this.onFrame(px);
  }
}

/** Echo pulse of an HC-SR04 in microseconds for a distance in cm (null when out of range). */
export function echoUs(cm) {
  cm = +cm;
  if (!(cm > 0) || cm > 400) return null;
  return Math.round(Math.max(cm, 2) * 58.3);
}

/** DHT22 reply: list of [offset us, driveLow] where offset 60 is the first low pulse (20 us after the host releases the line). */
export function dhtWave(temp, hum, kind = 22) {
  let b;
  if (kind === 11) b = [Math.round(Math.min(100, Math.max(0, hum))), 0, Math.round(Math.min(50, Math.max(0, temp))), 0];
  else {
    const h = Math.round(Math.min(100, Math.max(0, hum)) * 10);
    const tt = Math.round(Math.abs(temp) * 10) | (temp < 0 ? 0x8000 : 0);
    b = [h >> 8, h & 255, tt >> 8, tt & 255];
  }
  b.push((b[0] + b[1] + b[2] + b[3]) & 255);
  const ev = [[60, 1], [140, 0]];
  let t = 220;
  for (const byte of b) for (let i = 7; i >= 0; i--) {
    ev.push([t, 1], [t + 50, 0]);
    t += 50 + ((byte >> i) & 1 ? 70 : 26);
  }
  ev.push([t, 1], [t + 50, 0]);
  return ev;
}

export const SENSOR_TYPES = ['neo', 'hcsr04', 'dht22', 'dht11'];
export const hasPart = (parts, type) => parts.some((p) => p.type === type) && !!PART_TYPES[type];
