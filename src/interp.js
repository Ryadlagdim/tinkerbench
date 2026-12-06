// "Sketch mode": a translator for a practical subset of Arduino C++ into JavaScript.
// It is NOT a full C++ compiler. See the README for what is supported.
import { INPUT, OUTPUT, INPUT_PULLUP } from './board.js';

export class CompileError extends Error {
  constructor(msg, line) { super(msg); this.line = line; }
}

// ---------------------------------------------------------------- tokenizer
const KEYWORD_TYPES = new Set(['void', 'int', 'long', 'short', 'byte', 'bool', 'boolean', 'char', 'float', 'double',
  'String', 'unsigned', 'signed', 'uint8_t', 'uint16_t', 'uint32_t', 'int8_t', 'int16_t', 'int32_t', 'size_t', 'Servo', 'LiquidCrystal', 'Adafruit_NeoPixel', 'DHT', 'Stepper', 'Adafruit_SSD1306', 'word']);
const OBJ_CTORS = { LiquidCrystal: 'LiquidCrystal needs 6 pins: LiquidCrystal(rs, en, d4, d5, d6, d7)', Adafruit_NeoPixel: 'Adafruit_NeoPixel(count, pin, flags) needs at least a count and a pin', DHT: 'DHT(pin, type) needs a pin and a type (DHT22 or DHT11)', Stepper: 'Stepper(steps, pin1, pin2, pin3, pin4) needs the steps per revolution and four pins', Adafruit_SSD1306: 'Adafruit_SSD1306(width, height, &Wire, reset) needs a width and a height' };
const QUALS = new Set(['const', 'static', 'volatile', 'extern', 'register']);

function tokenize(src) {
  const toks = [];
  let i = 0, line = 1;
  const n = src.length;
  const push = (t, v, extra) => toks.push({ t, v, line, ...extra });
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < n && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') line++; i++; }
      i += 2; continue;
    }
    if (c === '#') {
      let j = i;
      while (j < n && src[j] !== '\n') j++;
      const text = src.slice(i, j);
      const m = /^#\s*define\s+([A-Za-z_]\w*)(\(?)\s*(.*)$/.exec(text);
      if (m) {
        if (m[2] === '(') throw new CompileError('Function-like #define macros are not supported', line);
        push('define', m[1], { body: m[3] });
      } else if (!/^#\s*(include|ifndef|ifdef|endif|pragma|if|else|undef)\b/.test(text)) {
        throw new CompileError('Unsupported preprocessor line: ' + text.trim(), line);
      }
      i = j; continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let j = i, isFloat = false, val;
      if (c === '0' && /[xX]/.test(src[i + 1])) {
        j = i + 2; while (/[0-9a-fA-F]/.test(src[j] || '')) j++;
        val = parseInt(src.slice(i + 2, j), 16);
      } else if (c === '0' && /[bB]/.test(src[i + 1])) {
        j = i + 2; while (/[01]/.test(src[j] || '')) j++;
        val = parseInt(src.slice(i + 2, j), 2);
      } else {
        while (/[0-9]/.test(src[j] || '')) j++;
        if (src[j] === '.') { isFloat = true; j++; while (/[0-9]/.test(src[j] || '')) j++; }
        if (/[eE]/.test(src[j] || '') && /[-+0-9]/.test(src[j + 1] || '')) { isFloat = true; j += 2; while (/[0-9]/.test(src[j] || '')) j++; }
        val = parseFloat(src.slice(i, j));
      }
      let suffix = '';
      while (/[uUlLfF]/.test(src[j] || '')) { suffix += src[j].toLowerCase(); j++; }
      if (suffix.includes('f')) isFloat = true;
      push('num', val, { float: isFloat, ulong: suffix.includes('u') && suffix.includes('l'), long: suffix.includes('l'), unsigned: suffix.includes('u') });
      i = j; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i; while (/\w/.test(src[j] || '')) j++;
      push('id', src.slice(i, j)); i = j; continue;
    }
    if (c === '"') {
      let j = i + 1, s = '';
      while (j < n && src[j] !== '"') {
        if (src[j] === '\\') { j++; s += ({ n: '\n', t: '\t', r: '\r', '0': '\0', '\\': '\\', '"': '"', "'": "'" })[src[j]] ?? src[j]; } else s += src[j];
        j++;
      }
      push('str', s); i = j + 1; continue;
    }
    if (c === "'") {
      let j = i + 1, ch;
      if (src[j] === '\\') { j++; ch = ({ n: '\n', t: '\t', r: '\r', '0': '\0', '\\': '\\', "'": "'" })[src[j]] ?? src[j]; } else ch = src[j];
      j++;
      if (src[j] !== "'") throw new CompileError('Bad character literal', line);
      push('chr', ch.charCodeAt(0)); i = j + 1; continue;
    }
    const three = src.substr(i, 3), two = src.substr(i, 2);
    if (three === '<<=' || three === '>>=') { push('op', three); i += 3; continue; }
    if (['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<', '>>', '->'].includes(two)) { push('op', two); i += 2; continue; }
    if ('+-*/%=<>!&|^~?:;,.(){}[]'.includes(c)) { push('op', c); i++; continue; }
    throw new CompileError('Unexpected character ' + JSON.stringify(c), line);
  }
  push('eof', '');
  return toks;
}

function expandMacros(toks) {
  const macros = new Map();
  const out = [];
  for (const t of toks) {
    if (t.t === 'define') macros.set(t.v, tokenize(t.body).slice(0, -1).map((x) => ({ ...x, line: t.line })));
  }
  const sub = (t, depth) => {
    if (t.t === 'id' && macros.has(t.v) && depth < 6) {
      for (const m of macros.get(t.v)) sub({ ...m, line: t.line }, depth + 1);
    } else out.push(t);
  };
  for (const t of toks) { if (t.t !== 'define') sub(t, 0); }
  return out;
}

// ---------------------------------------------------------------- types
const INTS = new Set(['int', 'uint', 'long', 'ulong', 'byte', 'char', 'bool']);
const isInt = (t) => INTS.has(t);
const SIZES = { int: 2, uint: 2, long: 4, ulong: 4, byte: 1, char: 1, bool: 1, float: 4 };

function wrapFor(type, code) {
  switch (type) {
    case 'int': return `((${code})<<16>>16)`;
    case 'uint': return `((${code})&65535)`;
    case 'long': return `((${code})|0)`;
    case 'ulong': return `((${code})>>>0)`;
    case 'byte': return `((${code})&255)`;
    case 'char': return `((${code})<<24>>24)`;
    case 'bool': return `((${code})?1:0)`;
    default: return code;
  }
}
function coerce(code, from, to) {
  if (to === from) return code;
  if (to === 'String') return from === 'cstr' ? code : `rt.str(${code},'${from}')`;
  if (isInt(to)) {
    if (from === 'float') return wrapFor(to, `Math.trunc(${code})`);
    if (to === 'bool') return `((${code})?1:0)`;
    if (from === 'String' || from === 'cstr') return code;
    return wrapFor(to, code);
  }
  if (to === 'float') return code;
  return code;
}
function resultInt(a, b) {
  if (a === 'ulong' || b === 'ulong') return 'ulong';
  if (a === 'long' || b === 'long') return 'long';
  if (a === 'uint' || b === 'uint') return 'uint';
  return 'int';
}

const CONSTS = {
  HIGH: 1, LOW: 0, INPUT, OUTPUT, INPUT_PULLUP, LED_BUILTIN: 13, true: 1, false: 1 && 0,
  A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19, A6: 20, A7: 21, PI: Math.PI, HEX: 16, DEC: 10, BIN: 2, OCT: 8,
  MSBFIRST: 1, LSBFIRST: 0, SDA: 18, SCL: 19,
  NEO_GRB: 0x52, NEO_RGB: 0x06, NEO_RGBW: 0x1b, NEO_GRBW: 0x52, NEO_KHZ800: 0, NEO_KHZ400: 0x100, DHT11: 11, DHT21: 21, DHT22: 22, NAN: NaN,
  SSD1306_BLACK: 0, SSD1306_WHITE: 1, SSD1306_INVERSE: 2, BLACK: 0, WHITE: 1, INVERSE: 2, SSD1306_SWITCHCAPVCC: 2, SSD1306_EXTERNALVCC: 1,
};
for (let i = 0; i < 20; i++) CONSTS['PIN_' + i] = i;
const FLOAT_CONSTS = new Set(['PI']);

// name -> [returnType | fn(argTypes), emitter]
const BUILTINS = {
  pinMode: ['void', (a) => `rt.pinMode(${a})`],
  digitalWrite: ['void', (a) => `rt.digitalWrite(${a})`],
  digitalRead: ['int', (a) => `rt.digitalRead(${a})`],
  analogRead: ['int', (a) => `rt.analogRead(${a})`],
  analogWrite: ['void', (a) => `rt.analogWrite(${a})`],
  analogReference: ['void', () => '0'],
  delay: ['void', (a) => `(await rt.delay(${a}))`],
  delayMicroseconds: ['void', (a) => `(await rt.delay((${a})/1000))`],
  millis: ['ulong', () => 'rt.millis()'],
  micros: ['ulong', () => 'rt.micros()'],
  pulseIn: ['ulong', (a) => `(await rt.pulseIn(${a}))`],
  pulseInLong: ['ulong', (a) => `(await rt.pulseIn(${a}))`],
  isnan: ['bool', (a) => `(Number.isNaN(${a})?1:0)`],
  shiftOut: ['void', (a) => `rt.shiftOut(${a})`],
  shiftIn: ['byte', (a) => `rt.shiftIn(${a})`],
  tone: ['void', (a) => `rt.tone(${a})`],
  noTone: ['void', (a) => `rt.noTone(${a})`],
  randomSeed: ['void', (a) => `rt.randomSeed(${a})`],
  random: ['long', (a) => `rt.random(${a})`],
  map: ['long', (a) => `Math.trunc(rt.map(${a}))`],
  sqrt: ['float', (a) => `Math.sqrt(${a})`],
  pow: ['float', (a) => `Math.pow(${a})`],
  sin: ['float', (a) => `Math.sin(${a})`],
  cos: ['float', (a) => `Math.cos(${a})`],
  tan: ['float', (a) => `Math.tan(${a})`],
  log: ['float', (a) => `Math.log(${a})`],
  exp: ['float', (a) => `Math.exp(${a})`],
  floor: ['float', (a) => `Math.floor(${a})`],
  ceil: ['float', (a) => `Math.ceil(${a})`],
  round: ['long', (a) => `Math.round(${a})`],
  sq: ['same', (a) => `((${a})*(${a}))`],
  abs: ['same', (a) => `Math.abs(${a})`],
  min: ['same2', (a) => `Math.min(${a})`],
  max: ['same2', (a) => `Math.max(${a})`],
  constrain: ['same3', (a) => `rt.constrain(${a})`],
  bitRead: ['int', (a) => `rt.bitRead(${a})`],
  lowByte: ['byte', (a) => `((${a})&255)`],
  highByte: ['byte', (a) => `(((${a})>>8)&255)`],
  digitalPinToInterrupt: ['int', (a) => `(${a})`],
};

import { GLCD_FONT } from './font.js';
// ---------------------------------------------------------------- compiler
class Compiler {
  constructor(src) {
    this.toks = expandMacros(tokenize(src));
    // '&Wire' (a pointer argument) becomes a plain 0
    this.toks = this.toks.flatMap((t, i, arr) => {
      if (t.t === 'op' && t.v === '&' && arr[i + 1] && arr[i + 1].t === 'id' && arr[i + 1].v === 'Wire') return [{ ...t, t: 'num', v: 0 }];
      if (t.t === 'id' && t.v === 'Wire' && i && arr[i - 1].t === 'op' && arr[i - 1].v === '&') return [];
      return [t];
    });
    this.p = 0;
    this.scopes = [new Map()];
    this.funcs = new Map();
    this.tempCount = 0;
    this.out = [];
    this.curFn = null;
  }
  get tok() { return this.toks[this.p]; }
  peek(k = 1) { return this.toks[Math.min(this.p + k, this.toks.length - 1)]; }
  err(msg, tok = this.tok) { throw new CompileError(msg, tok.line); }
  isOp(v) { return this.tok.t === 'op' && this.tok.v === v; }
  eat(v) { if (this.isOp(v)) { this.p++; return true; } return false; }
  expect(v) { if (!this.eat(v)) this.err(`Expected '${v}' but found '${this.tok.v || 'end of file'}'`); }
  ident() { if (this.tok.t !== 'id') this.err('Expected a name'); return this.toks[this.p++].v; }

  declare(name, type) { this.scopes[this.scopes.length - 1].set(name, type); }
  lookup(name) { for (let i = this.scopes.length - 1; i >= 0; i--) if (this.scopes[i].has(name)) return this.scopes[i].get(name); return undefined; }
  temp() { const n = '__t' + this.tempCount++; this.temps.push(n); return n; }

  // type parsing: returns scalar type string or null if not at a type
  atType() {
    let k = 0;
    while (this.peek(k).t === 'id' && QUALS.has(this.peek(k).v)) k++;
    const t = this.peek(k);
    return t.t === 'id' && KEYWORD_TYPES.has(t.v);
  }
  parseType() {
    while (this.tok.t === 'id' && QUALS.has(this.tok.v)) this.p++;
    let unsigned = false, words = [];
    while (this.tok.t === 'id' && KEYWORD_TYPES.has(this.tok.v)) {
      const v = this.toks[this.p++].v;
      if (v === 'unsigned') unsigned = true; else if (v === 'signed') { /* ignore */ } else words.push(v);
      if (words.length && !['long', 'short', 'int'].includes(v) && v !== 'unsigned') break;
    }
    let base = words.filter((w) => w !== 'int').pop() || (words.length ? 'int' : 'int');
    if (words.length === 0 && !unsigned) this.err('Expected a type');
    let t;
    switch (base) {
      case 'void': t = 'void'; break;
      case 'int': case 'short': case 'int16_t': t = unsigned ? 'uint' : 'int'; break;
      case 'word': case 'uint16_t': t = 'uint'; break;
      case 'long': case 'int32_t': t = unsigned ? 'ulong' : 'long'; break;
      case 'uint32_t': case 'size_t': t = 'ulong'; break;
      case 'byte': case 'uint8_t': t = 'byte'; break;
      case 'char': case 'int8_t': t = unsigned ? 'byte' : 'char'; break;
      case 'bool': case 'boolean': t = 'bool'; break;
      case 'float': case 'double': t = 'float'; break;
      case 'String': t = 'String'; break;
      case 'Servo': t = 'Servo'; break;
      case 'LiquidCrystal': case 'Adafruit_NeoPixel': case 'DHT': case 'Stepper': case 'Adafruit_SSD1306': t = base; break;
      default: t = 'int';
    }
    if (this.isOp('*')) { // char* / const char* -> String
      this.p++;
      if (t !== 'char') this.err('Pointers are not supported (only char* strings)');
      t = 'String';
    }
    return t;
  }

  prescan() {
    const save = this.p;
    let depth = 0;
    for (this.p = 0; this.tok.t !== 'eof';) {
      const t = this.tok;
      if (t.t === 'op' && t.v === '{') depth++;
      if (t.t === 'op' && t.v === '}') depth--;
      if (depth === 0 && this.atType()) {
        const s = this.p;
        try {
          const rt = this.parseType();
          if (this.tok.t === 'id' && this.peek().t === 'op' && this.peek().v === '(') {
            const name = this.ident();
            this.funcs.set(name, { ret: rt, name });
          }
        } catch (e) { /* ignore */ }
        this.p = Math.max(s + 1, this.p);
        continue;
      }
      this.p++;
    }
    this.p = save;
  }

  compile() {
    this.prescan();
    this.temps = [];
    const body = [];
    while (this.tok.t !== 'eof') body.push(this.topLevel());
    if (!this.funcs.has('setup')) throw new CompileError("The sketch needs a 'void setup()' function", 1);
    if (!this.funcs.has('loop')) throw new CompileError("The sketch needs a 'void loop()' function", 1);
    const decls = this.temps.length ? `var ${this.temps.join(',')};\n` : '';
    return `${decls}${body.join('\n')}\nreturn { setup: u_setup, loop: u_loop };`;
  }

  topLevel() {
    if (this.eat(';')) return '';
    if (!this.atType()) this.err(`Unexpected '${this.tok.v}' at top level`);
    const startTok = this.tok;
    const type = this.parseType();
    const name = this.ident();
    if (this.isOp('(') && !OBJ_CTORS[type]) return this.funcDef(type, name);
    this.p -= 1; // back to name
    return this.varDecl(type, true, startTok);
  }

  funcDef(ret, name) {
    this.expect('(');
    const params = [];
    if (!this.isOp(')')) {
      if (this.tok.t === 'id' && this.tok.v === 'void' && this.peek().v === ')') this.p++;
      else do {
        const pt = this.parseType();
        const pn = this.ident();
        if (this.isOp('[')) this.err('Array parameters are not supported');
        params.push([pn, pt]);
      } while (this.eat(','));
    }
    this.expect(')');
    const sig = this.funcs.get(name) || { ret, name };
    sig.params = params.map((p) => p[1]);
    this.funcs.set(name, sig);
    if (this.eat(';')) return '';
    this.scopes.push(new Map());
    params.forEach(([pn, pt]) => this.declare(pn, pt));
    const prevFn = this.curFn; this.curFn = { ret, name };
    const prevTemps = this.temps;
    const body = this.block(true);
    this.curFn = prevFn;
    this.scopes.pop();
    const pcode = params.map(([pn]) => 'v_' + pn).join(',');
    return `async function u_${name}(${pcode}){${body}}`;
  }

  block(inner = false) {
    this.expect('{');
    if (!inner) this.scopes.push(new Map());
    const parts = [];
    while (!this.isOp('}')) {
      if (this.tok.t === 'eof') this.err("Missing '}'");
      parts.push(this.statement());
    }
    this.p++;
    if (!inner) this.scopes.pop();
    return parts.join('');
  }

  varDecl(type, global, startTok) {
    // current token: first declarator name
    const parts = [];
    do {
      const name = this.ident();
      let arrLen = null, isArr = false;
      if (this.eat('[')) {
        isArr = true;
        if (!this.isOp(']')) { const e = this.expr(); arrLen = e.code; }
        this.expect(']');
        if (this.isOp('[')) this.err('Multi-dimensional arrays are not supported');
      }
      let init = null, initT = null;
      if (OBJ_CTORS[type] && this.isOp('=') && this.peek().t === 'id' && this.peek().v === type && this.peek(2).v === '(') {
        this.p += 3;
        const a = []; if (!this.isOp(')')) do { a.push(this.assign().code); } while (this.eat(','));
        this.expect(')');
        if (type === 'LiquidCrystal' ? a.length !== 6 : a.length < 2) this.err(OBJ_CTORS[type]);
        init = `new rt.${type}(${a.join(',')})`;
      } else if (this.eat('=')) {
        if (isArr) {
          this.expect('{');
          const items = [];
          if (!this.isOp('}')) do { if (this.isOp('}')) break; const e = this.assign(); items.push(coerce(e.code, e.type, type)); } while (this.eat(','));
          this.expect('}');
          init = `[${items.join(',')}]`;
          if (arrLen === null) arrLen = String(items.length);
          if (items.length) init = `rt.arr(${arrLen},${wrapFor(type, '0')},[${items.join(',')}])`;
        } else {
          const e = this.assign();
          init = type === 'String' ? (e.type === 'String' || e.type === 'cstr' ? e.code : `rt.str(${e.code},'${e.type}')`) : coerce(e.code, e.type, type);
          initT = e.type;
        }
      } else if (OBJ_CTORS[type] && this.eat('(')) {
        const a = []; if (!this.isOp(')')) do { a.push(this.assign().code); } while (this.eat(','));
        this.expect(')');
        if (type === 'LiquidCrystal' ? a.length !== 6 : a.length < 2) this.err(OBJ_CTORS[type]);
        init = `new rt.${type}(${a.join(',')})`;
      } else if (type === 'Servo' && this.isOp('(')) { this.err('Unexpected ('); }
      const zero = type === 'String' ? "''" : type === 'Servo' ? 'new rt.Servo()' : '0';
      if (isArr) {
        if (arrLen === null) this.err('Array size missing');
        this.declare(name, { arr: type, len: arrLen });
        parts.push(`${global ? 'var' : 'let'} v_${name}=${init || `rt.arr(${arrLen},${zero},[])`};`);
      } else {
        this.declare(name, type);
        parts.push(`${global ? 'var' : 'let'} v_${name}=${init ?? zero};`);
      }
    } while (this.eat(','));
    this.expect(';');
    return parts.join('');
  }

  chk() { return 'if(++rt.ops>1000){rt.ops=0;await rt.busy();}'; }

  statement() {
    const t = this.tok;
    if (t.t === 'op') {
      if (t.v === '{') { const b = this.block(); return `{${b}}`; }
      if (t.v === ';') { this.p++; return ''; }
    }
    if (t.t === 'id') {
      switch (t.v) {
        case 'if': {
          this.p++; this.expect('(');
          const c = this.expr(); this.expect(')');
          const a = this.scoped(() => this.statement());
          let s = `if(${c.code}){${a}}`;
          if (this.tok.t === 'id' && this.tok.v === 'else') { this.p++; const b = this.scoped(() => this.statement()); s += `else{${b}}`; }
          return s;
        }
        case 'while': {
          this.p++; this.expect('(');
          const c = this.expr(); this.expect(')');
          const b = this.scoped(() => this.statement());
          return `while(${c.code}){${this.chk()}${b}}`;
        }
        case 'do': {
          this.p++;
          const b = this.scoped(() => this.statement());
          if (!(this.tok.t === 'id' && this.tok.v === 'while')) this.err("Expected 'while' after do-block");
          this.p++; this.expect('(');
          const c = this.expr(); this.expect(')'); this.expect(';');
          return `do{${this.chk()}${b}}while(${c.code});`;
        }
        case 'for': {
          this.p++; this.expect('(');
          this.scopes.push(new Map());
          let init = '';
          if (this.atType()) { const ty = this.parseType(); init = this.varDecl(ty, false).replace(/;$/, ''); init = init.replace(/;let /g, ',').replace(/;$/, ''); }
          else { if (!this.isOp(';')) init = this.expr().code; this.expect(';'); }
          let cond = 'true';
          if (!this.isOp(';')) cond = this.expr().code;
          this.expect(';');
          let inc = '';
          if (!this.isOp(')')) { inc = this.expr().code; while (this.eat(',')) inc += ',' + this.expr().code; }
          this.expect(')');
          const b = this.scoped(() => this.statement());
          this.scopes.pop();
          return `for(${init};${cond};${inc}){${this.chk()}${b}}`;
        }
        case 'return': {
          this.p++;
          if (this.eat(';')) return 'return;';
          const e = this.expr(); this.expect(';');
          const rtT = this.curFn ? this.curFn.ret : 'int';
          return `return ${coerce(e.code, e.type, rtT)};`;
        }
        case 'break': this.p++; this.expect(';'); return 'break;';
        case 'continue': this.p++; this.expect(';'); return 'continue;';
        case 'switch': {
          this.p++; this.expect('(');
          const c = this.expr(); this.expect(')'); this.expect('{');
          this.scopes.push(new Map());
          let s = `switch(${c.code}){`;
          while (!this.isOp('}')) {
            if (this.tok.t === 'id' && this.tok.v === 'case') { this.p++; const e = this.ternary(); this.expect(':'); s += `case ${e.code}:`; }
            else if (this.tok.t === 'id' && this.tok.v === 'default') { this.p++; this.expect(':'); s += 'default:'; }
            else s += this.statement();
          }
          this.p++;
          this.scopes.pop();
          return s + '}';
        }
        case 'goto': this.err('goto is not supported');
      }
      if (this.atType()) {
        const type = this.parseType();
        return this.varDecl(type, false);
      }
    }
    const e = this.expr();
    this.expect(';');
    return e.code + ';';
  }
  scoped(fn) { this.scopes.push(new Map()); const r = fn(); this.scopes.pop(); return r; }

  // ---- expressions: return {code, type}
  expr() {
    let e = this.assign();
    while (this.isOp(',') && this._commaOk) { this.p++; const n = this.assign(); e = { code: `(${e.code},${n.code})`, type: n.type }; }
    return e;
  }

  lvalueInfo(e) { return e.lv || null; }

  assign() {
    const left = this.ternary();
    if (this.tok.t === 'op' && ['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>='].includes(this.tok.v)) {
      const op = this.toks[this.p++].v;
      if (!left.lv) this.err('Left side of assignment is not a variable');
      const r = this.assign();
      const lt = left.type;
      if (op === '=') {
        if (lt === 'String') return { code: `(${left.code}=${r.type === 'String' || r.type === 'cstr' ? r.code : `rt.str(${r.code},'${r.type}')`})`, type: lt };
        return { code: `(${left.code}=${coerce(r.code, r.type, lt)})`, type: lt };
      }
      const bin = this.binop(op.slice(0, -1), left, r);
      if (lt === 'String') return { code: `(${left.code}=${bin.code})`, type: lt };
      return { code: `(${left.code}=${coerce(bin.code, bin.type, lt)})`, type: lt };
    }
    return left;
  }

  ternary() {
    const c = this.binary(0);
    if (this.eat('?')) {
      const a = this.assign(); this.expect(':'); const b = this.assign();
      const t = a.type === 'float' || b.type === 'float' ? 'float' : a.type;
      return { code: `(${c.code}?${a.code}:${b.code})`, type: t };
    }
    return c;
  }

  binary(minPrec) {
    const PREC = { '||': 1, '&&': 2, '|': 3, '^': 4, '&': 5, '==': 6, '!=': 6, '<': 7, '>': 7, '<=': 7, '>=': 7, '<<': 8, '>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '%': 10 };
    let left = this.unary();
    for (;;) {
      const t = this.tok;
      if (t.t !== 'op' || !(t.v in PREC) || PREC[t.v] < minPrec) break;
      const prec = PREC[t.v];
      this.p++;
      const right = this.binary(prec + 1);
      left = this.binop(t.v, left, right);
    }
    return left;
  }

  binop(op, a, b) {
    const isStr = (x) => x.type === 'String' || x.type === 'cstr';
    if (op === '&&') return { code: `((${a.code})&&(${b.code})?1:0)`, type: 'bool' };
    if (op === '||') return { code: `((${a.code})||(${b.code})?1:0)`, type: 'bool' };
    if (['==', '!=', '<', '>', '<=', '>='].includes(op)) {
      const jsop = op === '==' ? '===' : op === '!=' ? '!==' : op;
      return { code: `((${a.code})${jsop}(${b.code})?1:0)`, type: 'bool' };
    }
    if (op === '+' && (isStr(a) || isStr(b))) {
      const s = (x) => (isStr(x) ? x.code : `rt.str(${x.code},'${x.type}')`);
      return { code: `(${s(a)}+${s(b)})`, type: 'String' };
    }
    if (isStr(a) || isStr(b)) this.err(`Operator ${op} cannot be used on strings`);
    const fl = a.type === 'float' || b.type === 'float';
    if (fl) {
      if (['%', '&', '|', '^', '<<', '>>'].includes(op)) this.err(`Operator ${op} needs integer operands`);
      return { code: `(${a.code}${op}${b.code})`, type: 'float' };
    }
    const rt_ = resultInt(a.type, b.type);
    switch (op) {
      case '/': return { code: `rt.idiv(${a.code},${b.code})`, type: rt_ };
      case '%': return { code: `rt.imod(${a.code},${b.code})`, type: rt_ };
      case '*': return { code: wrapFor(rt_, `rt.mul(${a.code},${b.code})`), type: rt_ };
      case '+': case '-': return { code: wrapFor(rt_, `(${a.code}${op}${b.code})`), type: rt_ };
      case '<<': return { code: wrapFor(a.type === 'byte' || a.type === 'char' || a.type === 'bool' ? 'int' : a.type, `(${a.code}<<${b.code})`), type: a.type === 'byte' || a.type === 'char' || a.type === 'bool' ? 'int' : a.type };
      case '>>': return { code: `(${a.code}>>${b.code})`, type: a.type };
      default: return { code: wrapFor(rt_, `(${a.code}${op}${b.code})`), type: rt_ };
    }
  }

  unary() {
    const t = this.tok;
    if (t.t === 'op') {
      if (t.v === '!') { this.p++; const e = this.unary(); return { code: `(${e.code}?0:1)`, type: 'bool' }; }
      if (t.v === '-') { this.p++; const e = this.unary(); return { code: `(-${e.code})`, type: e.type === 'byte' || e.type === 'bool' || e.type === 'char' ? 'int' : e.type }; }
      if (t.v === '+') { this.p++; return this.unary(); }
      if (t.v === '~') { this.p++; const e = this.unary(); const ty = resultInt(e.type, 'int'); return { code: wrapFor(ty, `(~${e.code})`), type: ty }; }
      if (t.v === '++' || t.v === '--') {
        this.p++;
        const e = this.unary();
        if (!e.lv) this.err('++/-- needs a variable');
        return { code: `(${e.code}=${wrapFor(e.type, `${e.code}${t.v[0]}1`)})`, type: e.type };
      }
      if (t.v === '(' && this.castAhead()) {
        this.p++;
        const ty = this.parseType();
        this.expect(')');
        const e = this.unary();
        return { code: coerce(e.code, e.type, ty), type: ty };
      }
    }
    return this.postfix();
  }
  castAhead() {
    let k = 1;
    while (this.peek(k).t === 'id' && QUALS.has(this.peek(k).v)) k++;
    const t = this.peek(k);
    if (!(t.t === 'id' && KEYWORD_TYPES.has(t.v))) return false;
    while (this.peek(k).t === 'id' && KEYWORD_TYPES.has(this.peek(k).v)) k++;
    if (this.peek(k).t === 'op' && this.peek(k).v === '*') k++;
    return this.peek(k).t === 'op' && this.peek(k).v === ')';
  }

  postfix() {
    let e = this.primary();
    for (;;) {
      if (this.isOp('[')) {
        this.p++;
        const idx = this.expr(); this.expect(']');
        if (!e.arrOf) this.err('Only arrays can be indexed');
        e = { code: `${e.code}[rt.idx(${idx.code},${e.len})]`, type: e.arrOf, lv: true };
      } else if (this.isOp('++') || this.isOp('--')) {
        const op = this.toks[this.p++].v;
        if (!e.lv) this.err('++/-- needs a variable');
        const tmp = this.temp();
        e = { code: `(${tmp}=${e.code},${e.code}=${wrapFor(e.type, `${tmp}${op[0]}1`)},${tmp})`, type: e.type };
      } else if (this.isOp('.')) {
        this.p++;
        const m = this.ident();
        e = this.method(e, m);
      } else break;
    }
    return e;
  }

  args() {
    this.expect('(');
    const a = [];
    if (!this.isOp(')')) do { a.push(this.assign()); } while (this.eat(','));
    this.expect(')');
    return a;
  }

  method(obj, name) {
    // Serial.xxx
    if (obj.serial) {
      const a = this.args();
      const ser = (fn, t = 'void') => ({ code: `rt.${fn}`, type: t });
      switch (name) {
        case 'begin': case 'end': case 'flush': case 'setTimeout': return { code: '0', type: 'void' };
        case 'print': case 'println': {
          const nl = name === 'println';
          if (a.length === 0) return ser(`serialPrint('',0,${nl})`);
          const x = a[0];
          let kind = isInt(x.type) ? (x.type === 'char' ? 'c' : 'i') : x.type === 'float' ? 'f' : 's';
          const extra = a[1] ? a[1].code : (kind === 'f' ? 2 : 10);
          return ser(`serialPrint(${x.code},'${kind}',${nl},${extra})`);
        }
        case 'write': return ser(`serialPrint(${a[0].code},'c',false,10)`);
        case 'available': return ser('serialAvailable()', 'int');
        case 'read': return ser('serialRead()', 'int');
        case 'peek': return ser('serialPeek()', 'int');
        case 'parseInt': return ser('serialParseInt()', 'long');
        case 'parseFloat': return ser('serialParseFloat()', 'float');
        case 'readString': return ser('serialReadString()', 'String');
        case 'readStringUntil': return ser(`serialReadUntil(${a[0].code})`, 'String');
        default: this.err(`Serial.${name}() is not supported`);
      }
    }
    if (obj.type === 'LiquidCrystal') {
      const a = this.args();
      const known = ['begin', 'clear', 'home', 'setCursor', 'print', 'println', 'write', 'display', 'noDisplay', 'cursor', 'noCursor', 'blink', 'noBlink', 'scrollDisplayLeft', 'scrollDisplayRight', 'createChar', 'leftToRight', 'rightToLeft'];
      if (!known.includes(name)) this.err(`lcd.${name}() is not supported`);
      if (name === 'print' || name === 'println') return { code: `${obj.code}.print(${a.length ? `rt.str(${a[0].code},'${a[0].type}')` : "''"})`, type: 'void' };
      return { code: `${obj.code}.${name}(${a.map((x) => x.code).join(',')})`, type: 'void' };
    }
    if (obj.type === 'Adafruit_NeoPixel') {
      const a = this.args();
      const known = ['begin', 'show', 'clear', 'setPixelColor', 'setBrightness', 'fill', 'numPixels', 'Color', 'getPixelColor', 'updateLength', 'setPin', 'canShow', 'rainbow', 'ColorHSV', 'gamma32', 'getBrightness'];
      if (!known.includes(name)) this.err(`strip.${name}() is not supported`);
      const ret = ['numPixels', 'Color', 'getPixelColor', 'ColorHSV', 'gamma32', 'getBrightness'].includes(name) ? 'ulong' : name === 'canShow' ? 'bool' : 'void';
      return { code: `${obj.code}.${name}(${a.map((x) => x.code).join(',')})`, type: ret };
    }
    if (obj.type === 'DHT') {
      const a = this.args();
      const known = ['begin', 'readTemperature', 'readHumidity', 'computeHeatIndex', 'convertCtoF', 'convertFtoC'];
      if (!known.includes(name)) this.err(`dht.${name}() is not supported`);
      return { code: `${obj.code}.${name}(${a.map((x) => x.code).join(',')})`, type: name === 'begin' ? 'void' : 'float' };
    }
    if (obj.type === 'Wire') {
      const a = this.args();
      const known = ['begin', 'setClock', 'beginTransmission', 'write', 'endTransmission', 'requestFrom', 'available', 'read'];
      if (!known.includes(name)) this.err(`Wire.${name}() is not supported`);
      if (!['begin', 'setClock'].includes(name)) this.err(`Wire.${name}() is not supported in sketch mode (raw I2C). Use the Adafruit_SSD1306 library calls, or run a compiled hex in AVR mode.`);
      return { code: `0`, type: 'void' };
    }
    if (obj.type === 'Stepper') {
      const a = this.args();
      if (!['setSpeed', 'step'].includes(name)) this.err(`stepper.${name}() is not supported`);
      return { code: name === 'step' ? `(await ${obj.code}.step(${a.map((x) => x.code).join(',')}))` : `${obj.code}.${name}(${a.map((x) => x.code).join(',')})`, type: 'void' };
    }
    if (obj.type === 'Adafruit_SSD1306') {
      const a = this.args();
      const known = ['begin', 'clearDisplay', 'display', 'setTextSize', 'setTextColor', 'setCursor', 'print', 'println', 'write', 'drawPixel', 'drawLine', 'drawFastHLine', 'drawFastVLine', 'drawRect', 'fillRect', 'drawCircle', 'fillCircle', 'drawTriangle', 'fillTriangle', 'fillScreen', 'invertDisplay', 'dim', 'width', 'height', 'setTextWrap', 'cp437', 'getCursorX', 'getCursorY', 'setRotation', 'ssd1306_command'];
      if (!known.includes(name)) this.err(`display.${name}() is not supported`);
      if (name === 'print' || name === 'println') {
        let sv = "''";
        if (a.length) {
          const x = a[0];
          if (a.length > 1 && x.type === 'float') sv = `Number(${x.code}).toFixed(${a[1].code})`;
          else if (a.length > 1 && x.type !== 'String' && x.type !== 'cstr' && x.type !== 'char') sv = `((${x.code})>>>0).toString(${a[1].code}).toUpperCase()`;
          else sv = `rt.str(${x.code},'${x.type}')`;
        }
        return { code: `${obj.code}.${name}(${sv})`, type: 'void' };
      }
      const ret = ['width', 'height', 'getCursorX', 'getCursorY'].includes(name) ? 'int' : name === 'begin' ? 'bool' : 'void';
      return { code: `${obj.code}.${name}(${a.map((x) => x.code).join(',')})`, type: ret };
    }
    if (obj.type === 'Servo') {
      const a = this.args();
      const known = ['attach', 'detach', 'write', 'writeMicroseconds', 'read', 'attached'];
      if (!known.includes(name)) this.err(`Servo.${name}() is not supported`);
      return { code: `${obj.code}.${name}(${a.map((x) => x.code).join(',')})`, type: name === 'read' ? 'int' : name === 'attached' ? 'bool' : 'void' };
    }
    if (obj.type === 'String' || obj.type === 'cstr') {
      const a = this.args();
      const c = obj.code;
      const A = a.map((x) => x.code).join(',');
      switch (name) {
        case 'length': return { code: `${c}.length`, type: 'int' };
        case 'charAt': return { code: `rt.charAt(${c},${A})`, type: 'char' };
        case 'substring': return { code: `${c}.substring(${A})`, type: 'String' };
        case 'indexOf': return { code: `${c}.indexOf(${a[0].type === 'char' ? `String.fromCharCode(${a[0].code})` : a[0].code})`, type: 'int' };
        case 'toInt': return { code: `(parseInt(${c})||0)`, type: 'long' };
        case 'toFloat': return { code: `(parseFloat(${c})||0)`, type: 'float' };
        case 'equals': return { code: `(${c}===${A}?1:0)`, type: 'bool' };
        case 'startsWith': return { code: `(${c}.startsWith(${A})?1:0)`, type: 'bool' };
        case 'endsWith': return { code: `(${c}.endsWith(${A})?1:0)`, type: 'bool' };
        case 'trim': if (obj.lv) return { code: `(${c}=${c}.trim())`, type: 'void' }; break;
        case 'toUpperCase': if (obj.lv) return { code: `(${c}=${c}.toUpperCase())`, type: 'void' }; break;
        case 'toLowerCase': if (obj.lv) return { code: `(${c}=${c}.toLowerCase())`, type: 'void' }; break;
        case 'concat': if (obj.lv) return { code: `(${c}+=rt.str(${A},'${a[0].type}'))`, type: 'void' }; break;
        case 'isEmpty': return { code: `(${c}.length===0?1:0)`, type: 'bool' };
      }
      this.err(`String.${name}() is not supported`);
    }
    this.err(`Unknown method .${name}()`);
  }

  primary() {
    const t = this.tok;
    if (t.t === 'num') {
      this.p++;
      if (t.float) return { code: String(t.v), type: 'float' };
      const ty = t.ulong ? 'ulong' : t.long || t.v > 32767 ? (t.unsigned || t.v > 2147483647 ? 'ulong' : 'long') : t.unsigned ? 'uint' : 'int';
      return { code: String(t.v), type: ty };
    }
    if (t.t === 'chr') { this.p++; return { code: String(t.v), type: 'char' }; }
    if (t.t === 'str') { this.p++; return { code: JSON.stringify(t.v), type: 'cstr' }; }
    if (t.t === 'op' && t.v === '(') {
      this.p++;
      const save = this._commaOk; this._commaOk = true;
      const e = this.expr();
      this._commaOk = save;
      this.expect(')');
      return { code: `(${e.code})`, type: e.type, lv: false };
    }
    if (t.t === 'id') {
      const name = t.v;
      if (name === 'Serial') { this.p++; return { code: 'rt', type: 'Serial', serial: true }; }
      if (name === 'Wire' && this.peek().v === '.') { this.p++; return { code: 'rt.wire', type: 'Wire' }; }
      if (name === 'sizeof') {
        this.p++; this.expect('(');
        let r;
        if (this.atType()) { const ty = this.parseType(); r = SIZES[ty] || 2; }
        else {
          const nm = this.ident();
          const ty = this.lookup(nm);
          if (this.eat('[')) { this.expr(); this.expect(']'); r = SIZES[ty && ty.arr] || 2; }
          else if (ty && ty.arr) r = `(${ty.len})*${SIZES[ty.arr] || 2}`;
          else r = SIZES[ty] || 2;
        }
        this.expect(')');
        return { code: `(${r})`, type: 'uint' };
      }
      if (this.atType() && this.peek().t === 'op' && this.peek().v === '(') {
        // functional cast: int(x), float(x), byte(x)
        const ty = this.parseType();
        const a = this.args();
        return { code: coerce(a[0].code, a[0].type, ty), type: ty };
      }
      const vt = this.lookup(name);
      if (vt !== undefined) {
        this.p++;
        if (vt && vt.arr) return { code: 'v_' + name, type: 'ptr', arrOf: vt.arr, len: vt.len, lv: false };
        return { code: 'v_' + name, type: vt, lv: true };
      }
      if (this.peek().t === 'op' && this.peek().v === '(') {
        this.p++;
        const a = this.args();
        if (this.funcs.has(name)) {
          const f = this.funcs.get(name);
          const codes = a.map((x, i) => {
            const pt = f.params && f.params[i];
            if (pt === 'String' && x.type !== 'String' && x.type !== 'cstr') return `rt.str(${x.code},'${x.type}')`;
            return pt ? coerce(x.code, x.type, pt) : x.code;
          });
          return { code: `(await u_${name}(${codes.join(',')}))`, type: f.ret };
        }
        const b = BUILTINS[name];
        if (!b) this.err(`Unknown function '${name}'. It may not be supported by the simulator's sketch mode.`, t);
        let rtype = b[0];
        const ts = a.map((x) => x.type);
        if (rtype === 'same') rtype = ts[0] === 'float' ? 'float' : resultInt(ts[0], 'int');
        else if (rtype === 'same2') rtype = ts.includes('float') ? 'float' : resultInt(ts[0], ts[1]);
        else if (rtype === 'same3') rtype = ts.includes('float') ? 'float' : resultInt(ts[0], ts[1]);
        return { code: b[1](a.map((x) => x.code).join(',')), type: rtype };
      }
      if (name in CONSTS) {
        this.p++;
        return { code: String(CONSTS[name]), type: FLOAT_CONSTS.has(name) ? 'float' : name === 'true' ? 'bool' : name === 'false' ? 'bool' : 'int' };
      }
      this.err(`'${name}' was not declared in this scope`, t);
    }
    this.err(`Unexpected '${t.v || 'end of file'}'`);
  }
}

CONSTS.true = 1; CONSTS.false = 0;

export function compileSketch(src) {
  const c = new Compiler(src);
  const js = c.compile();
  return js;
}

// ---------------------------------------------------------------- runtime
export class Runtime {
  /**
   * io: { pinMode, digitalWrite, digitalRead, analogRead, analogWrite, tone, noTone, servoPin, servoPulse }
   */
  constructor(io, onSerial) {
    this.io = io;
    this.onSerial = onSerial || (() => {});
    this.now = 0;          // virtual milliseconds
    this.sleepers = [];
    this.inbuf = [];
    this.ops = 0;
    this.seed = 12345;
    this.running = false;
    const self = this;
    this.LiquidCrystal = class {
      constructor(rs, en, d4, d5, d6, d7) { this.p = [rs, en, d4, d5, d6, d7]; this.cols = 16; this.rows = 2; this.col = 0; this.row = 0; this.ctl = 4; this.mode = 2; this.ready = false; }
      _w(pin, v) { self.io.pinMode(pin, 1); self.io.digitalWrite(pin, v); }
      _nib(rs, n) { const [R, E, a, b, c, d] = this.p; this._w(R, rs); this._w(a, n & 1); this._w(b, (n >> 1) & 1); this._w(c, (n >> 2) & 1); this._w(d, (n >> 3) & 1); this._w(E, 1); this._w(E, 0); }
      _send(rs, v) { this._nib(rs, v >> 4); this._nib(rs, v & 15); }
      begin(cols, rows) {
        this.cols = cols; this.rows = rows;
        this._nib(0, 3); this._nib(0, 3); this._nib(0, 3); this._nib(0, 2);
        this._send(0, 0x20 | (rows > 1 ? 8 : 0)); this.ctl = 4; this._send(0, 8 | this.ctl); this.mode = 2; this._send(0, 4 | this.mode); this.clear(); this.ready = true;
      }
      clear() { this._send(0, 1); this.col = 0; this.row = 0; }
      home() { this._send(0, 2); this.col = 0; this.row = 0; }
      setCursor(c, r) { this.col = c; this.row = r; this._send(0, 0x80 | ((r ? 0x40 : 0) + c)); }
      print(str) { for (const ch of String(str)) this._send(1, ch.charCodeAt(0) & 255); }
      write(v) { this._send(1, v & 255); }
      display() { this.ctl |= 4; this._send(0, 8 | this.ctl); }
      noDisplay() { this.ctl &= ~4; this._send(0, 8 | this.ctl); }
      cursor() { this.ctl |= 2; this._send(0, 8 | this.ctl); }
      noCursor() { this.ctl &= ~2; this._send(0, 8 | this.ctl); }
      blink() { this.ctl |= 1; this._send(0, 8 | this.ctl); }
      noBlink() { this.ctl &= ~1; this._send(0, 8 | this.ctl); }
      scrollDisplayLeft() { this._send(0, 0x18); }
      scrollDisplayRight() { this._send(0, 0x1c); }
      leftToRight() { this.mode |= 2; this._send(0, 4 | this.mode); }
      rightToLeft() { this.mode &= ~2; this._send(0, 4 | this.mode); }
      createChar(n, arr) { this._send(0, 0x40 | ((n & 7) << 3)); for (let i = 0; i < 8; i++) this._send(1, arr[i] || 0); this._send(0, 0x80); }
    };
    this.Adafruit_NeoPixel = class {
      constructor(n, pin) { this.n = n | 0; this.pin = pin; this.px = new Array(this.n).fill(0); this.br = 255; }
      begin() { self.io.pinMode(this.pin, 1); }
      Color(r, g, b) { return (((r & 255) << 16) | ((g & 255) << 8) | (b & 255)) >>> 0; }
      ColorHSV(h, s = 255, v = 255) {
        h = (h & 0xffff) / 65536 * 6; const i = Math.floor(h), f = h - i, S = s / 255, V = v / 255;
        const p = V * (1 - S), q = V * (1 - S * f), t = V * (1 - S * (1 - f));
        const [r, g, b] = [[V, t, p], [q, V, p], [p, V, t], [p, q, V], [t, p, V], [V, p, q]][i % 6];
        return this.Color(Math.round(r * 255), Math.round(g * 255), Math.round(b * 255));
      }
      gamma32(c) { const f = (x) => Math.round(255 * Math.pow(x / 255, 2.6)); return this.Color(f((c >> 16) & 255), f((c >> 8) & 255), f(c & 255)); }
      setPixelColor(i, r, g, b) { if (i < 0 || i >= this.n) return; this.px[i] = g === undefined ? (r >>> 0) & 0xffffff : this.Color(r, g, b); }
      getPixelColor(i) { return i >= 0 && i < this.n ? this.px[i] : 0; }
      fill(c = 0, first = 0, count = 0) { const end = count ? Math.min(this.n, first + count) : this.n; for (let i = Math.max(0, first); i < end; i++) this.px[i] = c >>> 0; }
      rainbow(first = 0, cycles = 1, sat = 255, bri = 255) { for (let i = 0; i < this.n; i++) this.px[i] = this.ColorHSV(first + Math.round(65536 * cycles * i / this.n), sat, bri); }
      clear() { this.px.fill(0); }
      setBrightness(b) { this.br = b & 255; }
      getBrightness() { return this.br; }
      updateLength(n) { this.n = n | 0; this.px = new Array(this.n).fill(0); }
      setPin(p) { this.pin = p; self.io.pinMode(p, 1); }
      canShow() { return 1; }
      numPixels() { return this.n; }
      show() {
        const sc = (x) => (this.br === 255 ? x : (x * (this.br + 1)) >> 8);
        self.io.neoShow(this.pin, this.px.map((c) => [sc((c >> 16) & 255), sc((c >> 8) & 255), sc(c & 255)]));
      }
    };
    this.DHT = class {
      constructor(pin) { this.pin = pin; }
      begin() { self.io.pinMode(this.pin, 2); }
      _r() { return self.io.dhtRead(this.pin); }
      readTemperature(f) { const r = this._r(); return r ? (f ? r.temp * 1.8 + 32 : r.temp) : NaN; }
      readHumidity() { const r = this._r(); return r ? r.hum : NaN; }
      convertCtoF(c) { return c * 1.8 + 32; }
      convertFtoC(f) { return (f - 32) * 0.55555; }
      computeHeatIndex(t, h, isF) {
        if (!isF) t = this.convertCtoF(t);
        let hi = 0.5 * (t + 61 + (t - 68) * 1.2 + h * 0.094);
        if (hi > 79) hi = -42.379 + 2.04901523 * t + 10.14333127 * h - 0.22475541 * t * h - 0.00683783 * t * t - 0.05481717 * h * h + 0.00122874 * t * t * h + 0.00085282 * t * h * h - 0.00000199 * t * t * h * h;
        return isF ? hi : this.convertFtoC(hi);
      }
    };
    this.wire = {};
    this.Stepper = class {
      constructor(steps, a, b, c, d) { this.steps = steps || 200; this.p = [a, b, c, d]; this.n = 0; this.rpm = 10; for (const q of this.p) self.io.pinMode(q, 1); }
      setSpeed(r) { this.rpm = Math.max(0.01, +r || 0.01); }
      _out(n) {
        const seq = [[1, 0, 1, 0], [0, 1, 1, 0], [0, 1, 0, 1], [1, 0, 0, 1]][n & 3];
        this.p.forEach((q, i) => self.io.digitalWrite(q, seq[i]));
      }
      async step(k) {
        const dir = k < 0 ? -1 : 1, delay = 60000 / this.steps / this.rpm;
        for (let i = Math.abs(k | 0); i > 0; i--) { this.n = (this.n + dir + 4000000) % 4; this._out(this.n); await self.delay(delay); }
      }
    };
    this.Adafruit_SSD1306 = class {
      constructor(w, h) { this.w = w | 0 || 128; this.h = h | 0 || 64; this.buf = new Uint8Array(this.w * this.h); this.cx = 0; this.cy = 0; this.ts = 1; this.fg = 1; this.bg = 0; this.wrap = true; this.inv = false; this.rot = 0; }
      begin() { self.io.oledInit(this); return 1; }   // like the real library, begin() does not check that a display answers
      ssd1306_command() {}
      width() { return this.rot & 1 ? this.h : this.w; }
      height() { return this.rot & 1 ? this.w : this.h; }
      setRotation(r) { this.rot = r & 3; }
      clearDisplay() { this.buf.fill(0); }
      fillScreen(c) { this.buf.fill(c ? 1 : 0); }
      display() { self.io.oledShow(this); }
      invertDisplay(i) { this.inv = !!i; self.io.oledInvert(this, !!i); }
      dim() {}
      setTextSize(s) { this.ts = Math.max(1, s | 0); }
      setTextColor(f, b) { this.fg = f; this.bg = b === undefined ? f : b; this.opaque = b !== undefined && b !== f; }
      setTextWrap(w) { this.wrap = !!w; }
      cp437() {}
      setCursor(x, y) { this.cx = x | 0; this.cy = y | 0; }
      getCursorX() { return this.cx; }
      getCursorY() { return this.cy; }
      drawPixel(x, y, c) {
        x |= 0; y |= 0;
        if (this.rot === 1) { const t = x; x = this.w - 1 - y; y = t; } else if (this.rot === 2) { x = this.w - 1 - x; y = this.h - 1 - y; } else if (this.rot === 3) { const t = x; x = y; y = this.h - 1 - t; }
        if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
        const i = y * this.w + x;
        this.buf[i] = c === 2 ? this.buf[i] ^ 1 : c ? 1 : 0;
      }
      drawFastHLine(x, y, l, c) { for (let i = 0; i < l; i++) this.drawPixel(x + i, y, c); }
      drawFastVLine(x, y, l, c) { for (let i = 0; i < l; i++) this.drawPixel(x, y + i, c); }
      drawLine(x0, y0, x1, y1, c) {
        let dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy;
        for (let n = 0; n < 4096; n++) { this.drawPixel(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
      }
      drawRect(x, y, w, h, c) { this.drawFastHLine(x, y, w, c); this.drawFastHLine(x, y + h - 1, w, c); this.drawFastVLine(x, y, h, c); this.drawFastVLine(x + w - 1, y, h, c); }
      fillRect(x, y, w, h, c) { for (let j = 0; j < h; j++) this.drawFastHLine(x, y + j, w, c); }
      drawCircle(cx, cy, r, c) { let x = r, y = 0, e = 1 - r; while (x >= y) { for (const [a, b] of [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]]) this.drawPixel(cx + a, cy + b, c); y++; if (e < 0) e += 2 * y + 1; else { x--; e += 2 * (y - x) + 1; } } }
      fillCircle(cx, cy, r, c) { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j) + 0.5); this.drawFastHLine(cx - w, cy + j, 2 * w + 1, c); } }
      drawTriangle(x0, y0, x1, y1, x2, y2, c) { this.drawLine(x0, y0, x1, y1, c); this.drawLine(x1, y1, x2, y2, c); this.drawLine(x2, y2, x0, y0, c); }
      fillTriangle(x0, y0, x1, y1, x2, y2, c) {
        const minY = Math.min(y0, y1, y2), maxY = Math.max(y0, y1, y2);
        for (let y = minY; y <= maxY; y++) {
          const xs = [];
          for (const [ax, ay, bx, by] of [[x0, y0, x1, y1], [x1, y1, x2, y2], [x2, y2, x0, y0]]) if ((ay <= y && by > y) || (by <= y && ay > y)) xs.push(ax + ((y - ay) * (bx - ax)) / (by - ay));
          if (xs.length >= 2) { const a = Math.floor(Math.min(...xs) + 0.5), b = Math.floor(Math.max(...xs) + 0.5); this.drawFastHLine(a, y, b - a + 1, c); }
        }
      }
      _ch(code) {
        const W = this.width();
        if (code === 10) { this.cx = 0; this.cy += 8 * this.ts; return; }
        if (code === 13) return;
        if (this.wrap && this.cx + 6 * this.ts > W) { this.cx = 0; this.cy += 8 * this.ts; }
        const g = GLCD_FONT.slice((code & 255) * 5, (code & 255) * 5 + 5), ts = this.ts;
        for (let i = 0; i < 6; i++) {
          const col = i < 5 ? g[i] : 0;
          for (let j = 0; j < 8; j++) {
            const on = (col >> j) & 1, c = on ? this.fg : this.opaque ? this.bg : -1;
            if (c < 0) continue;
            if (ts === 1) this.drawPixel(this.cx + i, this.cy + j, c); else this.fillRect(this.cx + i * ts, this.cy + j * ts, ts, ts, c);
          }
        }
        this.cx += 6 * ts;
      }
      write(v) { this._ch(v & 255); }
      print(str) { for (const ch of String(str)) this._ch(ch.charCodeAt(0)); }
      println(str = '') { this.print(str); this._ch(10); }
    };
    this.Servo = class {
      constructor() { this.pin = -1; this.angle = 90; }
      attach(pin) { this.pin = pin; self.io.servoPulse(pin, this.us()); }
      detach() { self.io.servoPulse(this.pin, 0); this.pin = -1; }
      write(a) { this.angle = Math.min(180, Math.max(0, a)); if (this.pin >= 0) self.io.servoPulse(this.pin, this.us()); }
      writeMicroseconds(us) { this.angle = Math.min(180, Math.max(0, (us - 544) * 180 / (2400 - 544))); if (this.pin >= 0) self.io.servoPulse(this.pin, us); }
      read() { return Math.round(this.angle); }
      attached() { return this.pin >= 0 ? 1 : 0; }
      us() { return Math.round(544 + (2400 - 544) * this.angle / 180); }
    };
  }
  // ---- timing
  millis() { return Math.floor(this.now) >>> 0; }
  async pulseIn(p, level, timeout = 1000000) { return (await this.io.pulseIn(p, level ? 1 : 0, timeout)) || 0; }
  micros() { return Math.floor(this.now * 1000) >>> 0; }
  delay(ms) {
    ms = Math.max(0, +ms || 0);
    return new Promise((res) => { this.sleepers.push({ at: this.now + ms, res }); });
  }
  busy() { return this.delay(2); }
  schedule(ms, fn) { this.sleepers.push({ at: this.now + ms, res: fn, cb: true }); }
  /** Advance virtual time by dt ms, running any sketch code that wakes up. */
  async advance(dt) {
    await macrotask();
    const target = this.now + dt;
    for (;;) {
      let best = -1;
      for (let i = 0; i < this.sleepers.length; i++) if (this.sleepers[i].at <= target && (best < 0 || this.sleepers[i].at < this.sleepers[best].at)) best = i;
      if (best < 0) break;
      const s = this.sleepers.splice(best, 1)[0];
      this.now = Math.max(this.now, s.at);
      if (this.onTime) this.onTime(this.now);
      s.res();
      if (!s.cb) await macrotask();
    }
    this.now = target;
    if (this.onTime) this.onTime(this.now);
  }
  // ---- io
  pinMode(p, m) { this.io.pinMode(p, m); }
  digitalWrite(p, v) { this.io.digitalWrite(p, v ? 1 : 0); }
  digitalRead(p) { return this.io.digitalRead(p) ? 1 : 0; }
  analogRead(p) { return this.io.analogRead(p >= 14 ? p : p + 14); }
  analogWrite(p, v) { this.io.analogWrite(p, Math.min(255, Math.max(0, v))); }
  tone(p, f, d) {
    this.io.tone(p, f);
    if (d) { const mine = (this.toneTok = (this.toneTok || 0) + 1); this.schedule(d, () => { if (this.toneTok === mine) this.io.noTone(p); }); }
  }
  shiftOut(d, c, order, v) {
    for (let i = 0; i < 8; i++) {
      this.digitalWrite(d, order ? (v >> (7 - i)) & 1 : (v >> i) & 1);
      this.digitalWrite(c, 1); this.digitalWrite(c, 0);
    }
  }
  shiftIn(d, c, order) {
    let v = 0;
    for (let i = 0; i < 8; i++) { this.digitalWrite(c, 1); const b = this.digitalRead(d); this.digitalWrite(c, 0); v |= order ? b << (7 - i) : b << i; }
    return v;
  }
  noTone(p) { this.toneTok = (this.toneTok || 0) + 1; this.io.noTone(p); }
  // ---- math helpers
  idiv(a, b) { return b === 0 ? 0 : Math.trunc(a / b); }
  imod(a, b) { return b === 0 ? 0 : a % b; }
  mul(a, b) { const r = a * b; return Math.abs(r) < 2 ** 52 ? r : Math.imul(a, b); }
  map(x, a, b, c, d) { return b === a ? c : ((x - a) * (d - c)) / (b - a) + c; }
  constrain(x, a, b) { return x < a ? a : x > b ? b : x; }
  bitRead(x, n) { return (x >> n) & 1; }
  randomSeed(s) { this.seed = (s >>> 0) || 1; }
  rand() { this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0; return this.seed / 4294967296; }
  random(a, b) { if (b === undefined) { b = a; a = 0; } return b <= a ? a : a + Math.floor(this.rand() * (b - a)); }
  idx(i, len) { if (i < 0 || i >= len) throw new Error(`Array index ${i} is out of range (size ${len})`); return i; }
  arr(len, zero, init) { const a = new Array(len).fill(zero); init.forEach((v, i) => { a[i] = v; }); return a; }
  charAt(s, i) { return i >= 0 && i < s.length ? s.charCodeAt(i) : 0; }
  str(v, kind) {
    if (typeof v === 'string') return v;
    if (kind === 'char') return String.fromCharCode(v);
    if (kind === 'float') return Number(v).toFixed(2);
    return String(v);
  }
  // ---- serial
  serialPrint(v, kind, nl, extra) {
    let s;
    if (kind === 'c') s = typeof v === 'string' ? v : String.fromCharCode(v);
    else if (kind === 'f') s = Number(v).toFixed(extra);
    else if (kind === 'i') { s = extra === 10 ? String(v) : (v >>> 0).toString(extra).toUpperCase(); if (extra !== 10 && v < 0) s = (v >>> 0).toString(extra).toUpperCase(); }
    else s = String(v);
    this.onSerial(s + (nl ? '\r\n' : ''));
  }
  pushSerialIn(text) { for (const ch of text) this.inbuf.push(ch.charCodeAt(0)); }
  serialAvailable() { return this.inbuf.length; }
  serialRead() { return this.inbuf.length ? this.inbuf.shift() : -1; }
  serialPeek() { return this.inbuf.length ? this.inbuf[0] : -1; }
  serialParseInt() {
    while (this.inbuf.length && !/[-0-9]/.test(String.fromCharCode(this.inbuf[0]))) this.inbuf.shift();
    let s = '';
    while (this.inbuf.length && /[-0-9]/.test(String.fromCharCode(this.inbuf[0]))) s += String.fromCharCode(this.inbuf.shift());
    return parseInt(s, 10) || 0;
  }
  serialParseFloat() {
    while (this.inbuf.length && !/[-0-9.]/.test(String.fromCharCode(this.inbuf[0]))) this.inbuf.shift();
    let s = '';
    while (this.inbuf.length && /[-0-9.]/.test(String.fromCharCode(this.inbuf[0]))) s += String.fromCharCode(this.inbuf.shift());
    return parseFloat(s) || 0;
  }
  serialReadString() { let s = ''; while (this.inbuf.length) s += String.fromCharCode(this.inbuf.shift()); return s; }
  serialReadUntil(c) {
    let s = '';
    while (this.inbuf.length) { const ch = this.inbuf.shift(); if (ch === c) break; s += String.fromCharCode(ch); }
    return s;
  }

  // ---- program control
  load(js) {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    this.program = new AsyncFunction('rt', js)(this);
    return this.program;
  }
  async start() {
    this.running = true;
    this.error = null;
    try {
      const prog = await this.program;
      await prog.setup();
      while (this.running) { const t0 = this.now; await prog.loop(); if (this.now === t0) await this.delay(0.1); }
    } catch (e) {
      if (e && e.stopped) return;
      this.error = e;
      this.running = false;
      this.onSerial(`\r\n[runtime error] ${e && e.message ? e.message : e}\r\n`);
    }
  }
  stop() { this.running = false; this.sleepers = []; }
}

export function macrotask() {
  if (typeof setImmediate !== 'undefined') return new Promise((r) => setImmediate(r));
  if (typeof MessageChannel !== 'undefined') {
    return new Promise((r) => {
      if (!macrotask.ch) { macrotask.ch = new MessageChannel(); macrotask.q = []; macrotask.ch.port1.onmessage = () => { const f = macrotask.q.shift(); if (f) f(); }; }
      macrotask.q.push(r); macrotask.ch.port2.postMessage(0);
    });
  }
  return new Promise((r) => (typeof setImmediate !== 'undefined' ? setImmediate(r) : setTimeout(r, 0)));
}
