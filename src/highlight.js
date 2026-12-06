// Tiny C++/Arduino syntax highlighter. Returns HTML (escaped) with <span class="tk-..."> wrappers.
const TYPES = new Set('void int long short byte bool boolean char float double String unsigned signed uint8_t uint16_t uint32_t int8_t int16_t int32_t size_t Servo LiquidCrystal word const static volatile'.split(' '));
const KEYWORDS = new Set('if else for while do switch case default break continue return true false HIGH LOW INPUT OUTPUT INPUT_PULLUP LED_BUILTIN NULL'.split(' '));
const FUNCS = new Set('pinMode digitalWrite digitalRead analogRead analogWrite delay delayMicroseconds millis micros tone noTone map constrain min max abs random randomSeed sqrt pow sin cos tan Serial setup loop attach detach write writeMicroseconds begin print println clear setCursor display createChar'.split(' '));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(src) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(^[ \t]*#[^\n]*)|(\b(?:0[xXbB][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?[uUlLfF]*)\b)|([A-Za-z_]\w*)/gm;
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = m[0];
    let cls = null;
    if (m[1]) cls = 'c'; else if (m[2]) cls = 's'; else if (m[3]) cls = 'p'; else if (m[4]) cls = 'n';
    else if (TYPES.has(t)) cls = 't'; else if (KEYWORDS.has(t)) cls = 'k'; else if (FUNCS.has(t)) cls = 'f';
    out += cls ? `<span class="tk-${cls}">${esc(t)}</span>` : esc(t);
    last = m.index + t.length;
    if (t.length === 0) re.lastIndex++;
  }
  return out + esc(src.slice(last));
}
