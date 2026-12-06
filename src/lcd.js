// HD44780 character LCD controller, 4-bit bus. Fed by pin edges (RS, E, D4..D7), so it works
// the same for the AVR engine (real LiquidCrystal library code) and the sketch engine.
export class HD44780 {
  constructor(cols = 16, rows = 2) { this.cols = cols; this.rows = rows; this.reset(); }
  reset() {
    this.ddram = new Array(128).fill(32);
    this.cgram = new Array(64).fill(0);
    this.addr = 0; this.inCg = false; this.inc = 1; this.shift = 0;
    this.displayOn = true; this.cursorOn = false; this.blinkOn = false;
    this.fourBit = false; this.hi = null; this.lines = 2; this.dirty = true;
  }
  /** One 4-bit transfer, sampled on the falling edge of E. */
  nibble(rs, n) {
    n &= 15;
    if (!this.fourBit) {
      // Power-up: 0x3 nibbles repeat, 0x2 switches to 4-bit mode.
      if (!rs && n === 2) { this.fourBit = true; this.hi = null; }
      return;
    }
    if (this.hi === null) { this.hi = n; return; }
    const byte = (this.hi << 4) | n; this.hi = null;
    this.byte(rs, byte);
  }
  byte(rs, b) {
    this.dirty = true;
    if (rs) {
      if (this.inCg) { this.cgram[this.addr & 63] = b; this.addr = (this.addr + this.inc) & 63; }
      else { this.ddram[this.addr & 127] = b; this.addr = (this.addr + this.inc) & 127; }
      return;
    }
    if (b === 1) { this.ddram.fill(32); this.addr = 0; this.inCg = false; this.inc = 1; this.shift = 0; }
    else if (b === 2) { this.addr = 0; this.inCg = false; this.shift = 0; }
    else if ((b & 0xfc) === 4) { this.inc = b & 2 ? 1 : -1; }
    else if ((b & 0xf8) === 8) { this.displayOn = !!(b & 4); this.cursorOn = !!(b & 2); this.blinkOn = !!(b & 1); }
    else if ((b & 0xf0) === 0x10) { const right = b & 4; if (b & 8) this.shift += right ? 1 : -1; else this.addr = (this.addr + (right ? 1 : -1)) & 127; }
    else if ((b & 0xe0) === 0x20) { this.lines = b & 8 ? 2 : 1; }
    else if ((b & 0xc0) === 0x40) { this.inCg = true; this.addr = b & 63; }
    else if (b & 0x80) { this.inCg = false; this.addr = b & 127; }
  }
  /** Visible text, one string per row. */
  text() {
    const out = [];
    for (let r = 0; r < this.rows; r++) {
      let s = '';
      const base = this.lines === 1 ? 0 : r === 0 ? 0 : 0x40;
      for (let c = 0; c < this.cols; c++) {
        const i = (base + ((c - this.shift) % 40 + 40) % 40) & 127;
        const ch = this.ddram[i];
        s += this.displayOn ? (ch >= 32 && ch < 127 ? String.fromCharCode(ch) : ch < 8 ? '\u25a0' : '?') : ' ';
      }
      out.push(s);
    }
    return out;
  }
}

/** Per-part wiring: which Uno pins feed RS, E and D4..D7, resolved through the circuit nets. */
export const LCD_PINS = ['RS', 'E', 'D4', 'D5', 'D6', 'D7'];
