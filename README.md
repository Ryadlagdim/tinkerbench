# Tinkerbench

A Wokwi-style Arduino Uno simulator that runs entirely in your browser. No server, no account, no install.

**Open it: https://ryadlagdim.github.io/tinkerbench/**

![Desktop](assets/desktop.png)

<img src="assets/mobile.png" width="260" alt="Phone layout">

This is version 0.2, the second round (0.1 was the first). It is useful today, and it is not Wokwi. The honest list of what works and what does not is below.

## How code runs (the important part)

Compiling Arduino C++ needs `avr-gcc`, which cannot run in a plain web page. Wokwi solves this with a compile server. Tinkerbench has no server, so it offers two engines. You pick one in the toolbar.

| Engine | What runs | Edit code in the browser? |
| --- | --- | --- |
| **AVR (hex)** | A real ATmega328P emulation ([avr8js](https://github.com/wokwi/avr8js), the same CPU core Wokwi uses) at 16 MHz, with timers, PWM, ADC, GPIO and the serial port. It runs a compiled `.hex`. | No. Compile elsewhere, then import the `.hex`. |
| **Sketch (interpreted)** | A translator for a practical subset of Arduino C++ to JavaScript. Your edited code runs live with virtual time. It is not real AVR code. | Yes. |

The built-in examples ship with both: the source for Sketch mode and a hex compiled with real `arduino-cli` for AVR mode. The two engines are checked against each other in the tests.

To simulate your own full C++ sketch with libraries and everything, compile it and import the hex:

```sh
arduino-cli core install arduino:avr
tools/compile.sh path/to/MySketch        # writes build/MySketch.ino.hex
```

Then use **Import** in Tinkerbench. The engine switches to AVR.

## New in version 0.2

- **LCD1602** with a real HD44780 controller emulation in 4-bit mode (RS, E, D4 to D7). In AVR mode the actual `LiquidCrystal` library code from the hex drives it; in Sketch mode `LiquidCrystal lcd(rs, en, d4, d5, d6, d7)` with `begin print println setCursor clear home display noDisplay cursor noCursor blink noBlink scrollDisplayLeft scrollDisplayRight leftToRight rightToLeft createChar write` works. Power pins are drawn but not checked.
- **Photoresistor (LDR)** with a light slider (0.1 to 1000 lux, about 10 kOhm at 100 lux). It is a resistor in the circuit solver, so dividers and analogRead work in both engines.
- **Undo and redo** for circuit changes (adding, moving, wiring, deleting, property edits): buttons or Ctrl+Z and Ctrl+Shift+Z. The code editor keeps the browser's own undo.
- **Syntax highlighting** in the code editor (keywords, types, Arduino functions, numbers, strings, comments, preprocessor lines).
- **Share links**: the **Share** button copies a link that contains the circuit and the code, compressed into the URL fragment. Nothing is uploaded. A compiled `.hex` is not included, so the link opens in Sketch mode (an unmodified built-in example keeps its hex).
- **Simulation speed** 0.25x to 4x. At 4x with a busy AVR sketch on a slow phone the emulation can fall behind real time.
- Two new examples: LCD1602 hello, Photoresistor night light. 11 examples now.

## What is in version 0.1

- Arduino Uno with on-board pin 13 LED, 14 digital and 6 analog pins.
- Parts: LED (5 colours), RGB LED, resistor (any value, colour bands drawn), pushbutton, slide switch, potentiometer, buzzer (real sound through WebAudio), servo, 7-segment display, GND and 5V symbols.
- Circuit editor: add parts, drag them, rotate, duplicate, delete. Drag from pin to pin to wire, or tap one pin then another (works on phones). Wire colours. Pan, zoom (wheel, pinch, buttons).
- A small DC circuit solver (nodal analysis). It handles series resistors, LED forward voltage, pull-ups, voltage dividers, shared resistors, PWM averaging, and LEDs wired backwards or without a resistor. Brightness comes from the computed current.
- Code editor with line numbers and error lines. Compile errors name the line.
- Serial monitor with input and line-ending choice.
- Projects: autosave, named saves in the browser, export and import as JSON, export `.ino`, import `.ino` and `.hex`.
- Examples: Blink, Button, Potentiometer dimmer, Serial echo, RGB fade, Traffic light, Buzzer melody, 7-segment counter, Servo sweep (plus the two new ones above).
- Works on phone and desktop. Tabs on small screens.

### Sketch mode: supported C++

`setup`/`loop`, your own functions, `int long byte bool float char String unsigned ...` with Arduino sizes (16-bit `int` wraps like the real board), `const`, `#define NAME value`, 1-D arrays, `if/else for while do switch break continue return`, casts, ternary, `sizeof`, `Serial.print/println/available/read/parseInt/...`, `pinMode digitalWrite digitalRead analogRead analogWrite delay delayMicroseconds millis micros tone noTone map constrain min max abs pow sqrt sin cos random randomSeed`, and `Servo`. Integer division, float printing with 2 decimals, and HEX/BIN printing follow Arduino.

### Not supported yet (be aware)

- Sketch mode: classes, structs, pointers (except `char*` strings), 2-D arrays, `#include` of libraries other than Servo and LiquidCrystal (the line is accepted, the library is not), function-like macros, interrupts, `pulseIn`, EEPROM, `PROGMEM`. These give a clear error or are ignored. Use AVR mode with a hex for them.
- AVR mode: no on-chip I2C/SPI devices, only USART0, ADC, timers and GPIO. Servo works because it is just pulse timing.
- Parts: no OLED, NeoPixel, I2C LCD, DHT or ultrasonic sensors, keypad, stepper, relay, shift register or breadboard yet. Wires go pin to pin. The LCD has no backlight, contrast or R/W modelling, and 8-bit mode is not supported.
- Electronics: DC only. No capacitors, transistors or inductors. Pins are modelled as 5 V sources with 25 ohm output resistance. Power draw limits are not enforced.
- Boards: Uno only (no Mega, Nano, ESP32, Pico). No logic analyser, no debugger, no library manager, no real-time collaboration.
- Very heavy sketches on slow phones can fall behind real time. Share links are for the circuit and code only (no hex, no serial history). Undo covers the circuit, not the code text or running state.
- Not tested on a real iPhone or in Safari. Tested in Chrome desktop and in a Chrome phone-sized viewport with touch events.

## Develop

```sh
npm install
npm run build        # bundles src/ into docs/app.js with esbuild
npm test             # unit tests: solver, interpreter, AVR emulation, LCD controller, share codec, highlighter, both engines
npm run test:ui      # browser test with Chrome (set CHROME=/path/to/chrome)
npm run examples     # rebuild src/examples.js (needs arduino-cli) or set HEXDIR to prebuilt hex
```

Layout: `src/circuit.js` (netlist and solver), `src/interp.js` (Arduino to JS), `src/avr.js` (hex loading and avr8js wiring), `src/sim.js` (glue), `src/lcd.js` (HD44780), `src/share.js` (share links), `src/highlight.js`, `src/app.js` and `src/draw.js` (UI), `examples/` (sketch sources and circuits). The site is the `docs/` folder on GitHub Pages.

## Roadmap

Breadboard (next), OLED, NeoPixel, ultrasonic and DHT sensors, shift register, Arduino Nano and Mega, compile through a user-supplied backend, autocomplete, logic analyser, wire waypoints, undo for code and the editor's own history, multiple files.

## Credits

[avr8js](https://github.com/wokwi/avr8js) by Uri Shaked (MIT) emulates the ATmega328P. Tinkerbench is an independent project and is not affiliated with Wokwi or Arduino.
