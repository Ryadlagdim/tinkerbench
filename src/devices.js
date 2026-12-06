// Device models: SSD1306 OLED controller (I2C), 74HC595 shift register, 28BYJ-48 stepper decoder.

/** SSD1306 128x64 OLED. Feed it I2C bytes (AVR mode) or load a pixel buffer (sketch mode). */
export class SSD1306 {
  constructor(w = 128, h = 64) { this.w = w; this.h = h; this.reset(); }
  reset() {
    this.gddram = new Uint8Array(this.w * (this.h / 8));
    this.on = false; this.invert = false; this.allOn = false; this.contrast = 127;
    this.remap = false; this.comDec = false;       // power-up: A0 / C0
    this.mode = 2; this.col = 0; this.page = 0; this.colStart = 0; this.colEnd = this.w - 1; this.pageStart = 0; this.pageEnd = this.h / 8 - 1;
    this.ctl = null; this.isData = false; this.co = false; this.args = []; this.need = 0; this.op = 0;
    this.version = 0; this.frames = 0; this.bytes = 0;
  }
  /** One I2C transaction begins (after the address byte). */
  // A command that still wants arguments keeps them across transactions: the Adafruit library sends every byte on its own.
  start() { this.ctl = null; }
  stop() { this.ctl = null; }
  i2cByte(b) {
    b &= 255; this.bytes++;
    if (this.ctl === null) { this.ctl = b; this.isData = !!(b & 0x40); this.co = !!(b & 0x80); return; }
    if (this.isData) this.data(b); else this.cmd(b);
    if (this.co) this.ctl = null;
  }
  data(b) {
    this.gddram[this.page * this.w + this.col] = b; this.version++;
    if (this.mode === 1) {
      if (++this.page > this.pageEnd) { this.page = this.pageStart; if (++this.col > this.colEnd) this.col = this.colStart; }
    } else if (this.mode === 0) {
      if (++this.col > this.colEnd) { this.col = this.colStart; if (++this.page > this.pageEnd) { this.page = this.pageStart; this.frames++; } }
    } else this.col = (this.col + 1) % this.w;
  }
  cmd(b) {
    if (this.need > 0) {
      this.args.push(b);
      if (--this.need === 0) this.apply(this.op, this.args);
      return;
    }
    const argc = { 0x81: 1, 0xa8: 1, 0xd3: 1, 0x8d: 1, 0xd5: 1, 0xd9: 1, 0xda: 1, 0xdb: 1, 0x20: 1, 0x21: 2, 0x22: 2, 0xa3: 2, 0x26: 6, 0x27: 6, 0x29: 5, 0x2a: 5 }[b];
    if (argc) { this.op = b; this.need = argc; this.args = []; return; }
    if (b === 0xae) { this.on = false; this.version++; }
    else if (b === 0xaf) { this.on = true; this.version++; }
    else if (b === 0xa6) { this.invert = false; this.version++; }
    else if (b === 0xa7) { this.invert = true; this.version++; }
    else if (b === 0xa4) { this.allOn = false; this.version++; }
    else if (b === 0xa5) { this.allOn = true; this.version++; }
    else if (b === 0xa0) { this.remap = false; this.version++; }
    else if (b === 0xa1) { this.remap = true; this.version++; }
    else if (b === 0xc0) { this.comDec = false; this.version++; }
    else if (b === 0xc8) { this.comDec = true; this.version++; }
    else if (b < 0x10) { this.col = (this.col & 0xf0) | (b & 15); }          // page mode low column
    else if (b < 0x20) { this.col = (this.col & 15) | ((b & 15) << 4); }     // page mode high column
    else if (b >= 0xb0 && b <= 0xb7) { this.page = b & 7; }
  }
  apply(op, a) {
    if (op === 0x81) this.contrast = a[0];
    else if (op === 0x20) this.mode = a[0] & 3;
    else if (op === 0x21) { this.colStart = a[0] & 127; this.colEnd = a[1] & 127; this.col = this.colStart; }
    else if (op === 0x22) { this.pageStart = a[0] & 7; this.pageEnd = a[1] & 7; this.page = this.pageStart; }
    this.version++;
  }
  /** Sketch mode: take a linear w*h pixel buffer (what Adafruit_SSD1306 keeps) and store it as the chip would show it with the library's init (A1, C8). */
  loadLinear(px) {
    this.gddram.fill(0);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (px[y * this.w + x]) this.gddram[(y >> 3) * this.w + x] |= 1 << (y & 7);
    this.on = true; this.remap = true; this.comDec = true; this.version++; this.frames++;
  }
  /** Visible pixels, w*h bytes of 0/1, honouring display on/off, invert, all-on and the segment / COM direction. */
  pixels() {
    const out = new Uint8Array(this.w * this.h);
    if (!this.on) return out;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      const sx = this.remap ? x : this.w - 1 - x, sy = this.comDec ? y : this.h - 1 - y;
      let v = this.allOn ? 1 : (this.gddram[(sy >> 3) * this.w + sx] >> (sy & 7)) & 1;
      if (this.invert) v ^= 1;
      out[y * this.w + x] = v;
    }
    return out;
  }
  /** Text dump for tests: rows of '#' and '.'. */
  ascii(x0 = 0, y0 = 0, w = this.w, h = this.h) {
    const px = this.pixels(), rows = [];
    for (let y = y0; y < y0 + h; y++) { let s = ''; for (let x = x0; x < x0 + w; x++) s += px[y * this.w + x] ? '#' : '.'; rows.push(s); }
    return rows.join('\n');
  }
}

/** 74HC595: shift on the rising edge of SHCP, copy to the outputs on the rising edge of STCP. MR is tied high. */
export class Shift595 {
  constructor() { this.sr = 0; this.q = 0; }
  clock(ds) { this.sr = ((this.sr << 1) | (ds ? 1 : 0)) & 255; }
  latch() { this.q = this.sr; }
  get q7s() { return (this.sr >> 7) & 1; }
}

/** 28BYJ-48 on a ULN2003 board. Phase table is the half-step order IN1, IN1+IN2, IN2, ... around the motor. */
const PHASES = { 1: 0, 3: 1, 2: 2, 6: 3, 4: 4, 12: 5, 8: 6, 9: 7 };   // bit0 = IN1 ... bit3 = IN4
export const STEPS_PER_REV = 4096;                                      // half steps, 64:1 gearbox
export class StepperDecoder {
  constructor() { this.phase = null; this.pos = 0; }
  /** pattern: bit i set when IN(i+1) is driven high */
  update(pattern) {
    const ph = PHASES[pattern & 15];
    if (ph === undefined) return;               // nothing or opposite coils: the rotor just holds / buzzes
    if (this.phase !== null) {
      let d = (ph - this.phase + 8) % 8;
      if (d > 4) d -= 8;
      if (d !== 4) this.pos += d;
    }
    this.phase = ph;
  }
  get degrees() { return (this.pos * 360) / STEPS_PER_REV; }
}
