# Tinkerbench

A Wokwi-style Arduino Uno simulator that runs entirely in your browser. No server, no account, no install.

**Open it: https://ryadlagdim.github.io/tinkerbench/**

![Desktop](assets/desktop.png)

<img src="assets/mobile.png" width="260" alt="Phone layout">

![New parts in 0.5](assets/parts05.png)

![OLED example](assets/oled.png)

This is version 0.5, the fifth round (0.1 to 0.4 came before). It is useful today, and it is not Wokwi. The honest list of what works and what does not is below.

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

## New in version 0.5

- **Realistic part icons**: every part is drawn to look like the real component, with textured solder mask, machined-metal pins, black pin headers with gold contacts, laser-marked chips (ATMEGA328P-PU, 74HC595, SRD-05VDC), silkscreen labels, and domed translucent LEDs: the Uno and Nano get a proper PCB look (USB and DC connectors, crystal, pin headers, mounting holes), LEDs get domed epoxy bodies with a reflector cup, the resistor keeps its real colour bands, the servo is an SG90 with labelled case and horn, the ultrasonic cans get a mesh, and so on. All drawn as inline SVG, no images or vendor assets.
- **Part search and categories**: the palette has a search box and a category filter (Light, Display, Passive, Sensor, Input, Output, Logic, Board, Power). 43 parts in total.
- **9 new parts**:
  - **Diode (1N4148)**: conducts anode to cathode with a 0.7 V drop, blocks the other way.
  - **Thermistor (NTC 10k, beta 3950)** with a temperature slider: a real resistor in the solver, so dividers and analogRead work.
  - **TMP36 temperature sensor**: outputs (temp + 50) x 10 mV on OUT when powered (VCC and GND wired), so `analogRead` sees the temperature.
  - **PIR motion sensor**: OUT goes high (3.3 V) while the Motion box is ticked. Needs power wired.
  - **Joystick module**: two 10k pots (VRx on A0, VRy on A1 style) with X and Y sliders, and a push button (SW) you press by holding the red knob.
  - **Relay module**: drive IN high (with VCC and GND wired) and COM switches from NC to NO. The armature and the indicator LED follow the coil.
  - **LED bar graph**: ten LEDs with a common cathode (COM), one anode each.
  - **DC motor**: spins when a pin drives one terminal (analogWrite for speed, reverse the polarity to reverse). The shaft marker turns with the speed.
  - **4-digit 7-segment display** (multiplexed, common cathode): shared segment pins a to dp, digit selects D1 to D4 active low. Drive one digit at a time.
- **12 more well-known kit sensors and inputs**:
  - **MQ-2 smoke/gas sensor**: analog out tracks the smoke/gas slider.
  - **Flame sensor**: DO goes LOW when it sees a flame, like the real module.
  - **Sound sensor**: analog out tracks the sound-level slider.
  - **Soil moisture** and **rain sensors**: analog out reads high when dry, low when wet.
  - **Water level sensor**: analog out rises with the water.
  - **Hall sensor (49E)**: analog out idles at 2.5 V and swings with the field slider.
  - **IR line/obstacle sensor (TCRT5000)**: DO goes LOW when it sees an object or a black line.
  - **Touch pad (TTP223)**: hold the pad, SIG goes HIGH while touched.
  - **Reed switch** and **tilt switch**: plain 2-pin contacts that close with a magnet or a tilt.
  - **Rotary encoder (KY-040)**: real quadrature on CLK/DT as you turn the knob (drag it or use the detent buttons), plus a push button on SW.
- **Parts spawn in a free spot** instead of stacking on top of each other when you add several in a row.
- 11 new examples (TMP36 thermometer, thermistor heat warning, PIR alarm, relay switch, DC motor ramp, LED bar meter, 4-digit counter, joystick reader, smoke/gas alarm, flame alarm, rotary encoder counter), 32 in total. The new examples run in the Sketch engine only (no precompiled hex). Tests: 101 unit tests and the Chrome UI suite, which covers the palette search, the new parts and the sensors through the sketch engine.

Honest notes for the new parts: the relay coil draws almost nothing (a 1 kOhm input, like a real module's transistor stage) and contact bounce is not modelled. The DC motor is a plain resistive load: no back-EMF, no stall current, no driver board (no L298N yet), so you can wire it straight to a pin here even though you must not on real gear. The PIR has no warm-up or retrigger timing, and the TMP36 is ideal (no self-heating, exact 10 mV/C).

Not done in this round: capacitors and transistors (the solver is DC), motor driver boards, rotary encoder, more I2C and SPI parts. See the list below.

## What was new in version 0.4

- **OLED SSD1306, 128x64, I2C** (SDA to A4, SCL to A5, VCC, GND, address 0x3C or 0x3D). In AVR mode the real `Adafruit_SSD1306` and `Adafruit_GFX` code runs on the emulated chip's TWI (I2C) peripheral, and a controller model decodes the command and data bytes (horizontal, vertical and page addressing, contrast, invert, display on/off, all-on, segment remap and COM direction). In Sketch mode `Adafruit_SSD1306 display(w, h, &Wire, -1)` supports `begin clearDisplay display setTextSize setTextColor setCursor print println write drawPixel drawLine drawFastHLine drawFastVLine drawRect fillRect drawCircle fillCircle drawTriangle fillTriangle fillScreen invertDisplay setTextWrap setRotation width height`, with the real Adafruit 5x7 font. A test checks that the first frame of the example is pixel-identical in both engines. An unwired or unpowered display stays dark, and (like the real library) `begin()` does not notice.
- **74HC595 shift register**: shift on SHCP, latch on STCP, OE (high disables the outputs), MR (counts as low only when tied to GND or driven low; floating counts as high), Q0 to Q7 drive LEDs through the circuit solver, and **Q7S chains** a second chip. `shiftOut` and `shiftIn` work in Sketch mode. Power (VCC and GND) must be wired.
- **Keypad 4x4**: click and hold keys; it is a matrix of switches between rows R1 to R4 and columns C1 to C4, so any scanning code works (the `Keypad` library in AVR mode, or your own loop). In AVR mode, circuits with a keypad refresh the input pins after every output change so that a scan loop reads the right row right after it drives a column.
- **Stepper 28BYJ-48 with a ULN2003 board** (IN1 to IN4, VCC, GND): the coil pattern is decoded into a rotor angle, 4096 half steps per turn. The real `Stepper` library works in AVR mode, and `Stepper stepper(steps, p1, p2, p3, p4)` with `setSpeed` and `step` in Sketch mode. The classic pin order mistake (8, 9, 10, 11 instead of 8, 10, 9, 11) makes it buzz in place, like the real motor.
- **DHT11** (whole numbers, 0 to 50 C, 0 to 100 percent) next to the DHT22, with its own reply format. AVR mode runs the real `DHT` library.
- **Arduino Nano**: pick it in the properties panel when the board is selected (Uno or Nano). Same ATmega328P and the same engines, a different pin header, and the two analog-only pins **A6 and A7**. Wires to pins the other board lacks are dropped when you switch.
- 6 new examples (OLED, 74HC595 sweep, keypad, stepper, DHT11, Nano with A6), 21 in total. Tests: 77 unit tests (25 are new) and a Chrome UI suite.

Not done in this round: Arduino Mega and other chips (a different CPU), chained NeoPixels, I2C devices other than the OLED, raw `Wire` calls in Sketch mode. See the list below.

## What was new in version 0.3

- **Breadboard** (half size: 30 columns, rows a to e and f to j, two power rails on each side). Drag a part so a leg is near a hole and it snaps; every leg that sits in a hole is connected to that column strip (a to e are one strip, f to j another, the centre gap separates them, each rail is one strip). You can also wire to any hole. Moving the breadboard carries the parts plugged into it. Part pins are on a 12 px pitch so legs line up with holes. The circuit solver treats the strips as ideal wires, so shorting two legs in one column really shorts them.
- **NeoPixel (WS2812) strip**, 1 to 16 pixels. In AVR mode the real `Adafruit_NeoPixel` library code runs and the 800 kHz bit stream is decoded from pin timing. In Sketch mode `Adafruit_NeoPixel strip(n, pin, flags)` supports `begin show clear setPixelColor setBrightness fill numPixels Color ColorHSV gamma32 getPixelColor rainbow`. Colour order is assumed GRB (the common one). The strip needs 5V and GND wired.
- **HC-SR04 ultrasonic sensor** with a distance slider (2 to 400 cm, above 400 means no echo). Trigger needs a pulse of at least 5 us; the echo is 58.3 us per cm. Works with `pulseIn` and with polling loops in AVR mode; in Sketch mode `pulseIn(pin, HIGH [, timeout])` is supported for this sensor.
- **DHT22** with temperature and humidity sliders. AVR mode runs the real Adafruit `DHT` library against a bit-accurate reply. Sketch mode supports `DHT dht(pin, DHT22)` with `begin readTemperature readHumidity computeHeatIndex`.
- `isnan` and `pulseIn` in Sketch mode. 4 new examples (Breadboard blink, NeoPixel rainbow, HC-SR04 distance, DHT22 weather), 15 in total.

Not done in this round, on purpose: OLED (needs an I2C and SSD1306 emulation), other boards (Nano, Mega), shift register, keypad, stepper. See the list below.

## What was new in version 0.2

- **LCD1602** with a real HD44780 controller emulation in 4-bit mode (RS, E, D4 to D7). In AVR mode the actual `LiquidCrystal` library code from the hex drives it; in Sketch mode `LiquidCrystal lcd(rs, en, d4, d5, d6, d7)` with `begin print println setCursor clear home display noDisplay cursor noCursor blink noBlink scrollDisplayLeft scrollDisplayRight leftToRight rightToLeft createChar write` works. Power pins are drawn but not checked.
- **Photoresistor (LDR)** with a light slider (0.1 to 1000 lux, about 10 kOhm at 100 lux). It is a resistor in the circuit solver, so dividers and analogRead work in both engines.
- **Undo and redo** for circuit changes (adding, moving, wiring, deleting, property edits): buttons or Ctrl+Z and Ctrl+Shift+Z. The code editor keeps the browser's own undo.
- **Syntax highlighting** in the code editor (keywords, types, Arduino functions, numbers, strings, comments, preprocessor lines).
- **Share links**: the **Share** button copies a link that contains the circuit and the code, compressed into the URL fragment. Nothing is uploaded. A compiled `.hex` is not included, so the link opens in Sketch mode (an unmodified built-in example keeps its hex).
- **Simulation speed** 0.25x to 4x. At 4x with a busy AVR sketch on a slow phone the emulation can fall behind real time.
- Two new examples: LCD1602 hello, Photoresistor night light. 11 examples now.

## What is in version 0.1

- Arduino Uno with on-board pin 13 LED, 14 digital and 6 analog pins.
- Parts (43): LED (5 colours), RGB LED, resistor (any value, colour bands drawn), diode, thermistor, pushbutton, slide switch, potentiometer, joystick, rotary encoder, touch pad, buzzer (real sound through WebAudio), servo, stepper, DC motor, relay, 7-segment display, 4-digit 7-segment, LED bar graph, LCD 1602, OLED SSD1306, NeoPixel strip, LDR, TMP36, PIR, HC-SR04, DHT11 and DHT22, MQ-2 smoke/gas, flame, sound, soil moisture, rain, water level, hall, IR line, reed switch, tilt switch, keypad 4x4, 74HC595, breadboard, GND and 5V symbols. Search the palette or pick a category to find them.
- Circuit editor: add parts, drag them, rotate, duplicate, delete. Drag from pin to pin to wire, or tap one pin then another (works on phones). Wire colours. Pan, zoom (wheel, pinch, buttons).
- A small DC circuit solver (nodal analysis). It handles series resistors, LED forward voltage, pull-ups, voltage dividers, shared resistors, PWM averaging, and LEDs wired backwards or without a resistor. Brightness comes from the computed current.
- Code editor with line numbers and error lines. Compile errors name the line.
- Serial monitor with input and line-ending choice.
- Projects: autosave, named saves in the browser, export and import as JSON, export `.ino`, import `.ino` and `.hex`.
- Examples: Blink, Button, Potentiometer dimmer, Serial echo, RGB fade, Traffic light, Buzzer melody, 7-segment counter, Servo sweep (plus the two new ones above).
- Works on phone and desktop. Tabs on small screens.

### Sketch mode: supported C++

`setup`/`loop`, your own functions, `int long byte bool float char String unsigned ...` with Arduino sizes (16-bit `int` wraps like the real board), `const`, `#define NAME value`, 1-D arrays, `if/else for while do switch break continue return`, casts, ternary, `sizeof`, `Serial.print/println/available/read/parseInt/...`, `pinMode digitalWrite digitalRead analogRead analogWrite delay delayMicroseconds millis micros shiftOut shiftIn tone noTone map constrain min max abs pow sqrt sin cos random randomSeed`, and `Servo`. Integer division, float printing with 2 decimals, and HEX/BIN printing follow Arduino.

### Not supported yet (be aware)

- Sketch mode: raw `Wire` reads and writes (only `Wire.begin` and `setClock` are accepted, for the OLED), the `Keypad` library, `AccelStepper`, classes, structs, pointers (except `char*` strings), 2-D arrays, `#include` of libraries other than Servo, LiquidCrystal, Adafruit_NeoPixel, DHT, Stepper, Adafruit_SSD1306 and Wire (the line is accepted, the library is not), function-like macros, interrupts, `pulseIn` on anything except the HC-SR04, EEPROM, `PROGMEM`. These give a clear error or are ignored. Use AVR mode with a hex for them.
- AVR mode: USART0, ADC, timers, GPIO and I2C (TWI) are emulated; SPI is not. The only I2C device is the SSD1306 OLED. Servo works because it is just pulse timing.
- Parts: no I2C LCD, SPI devices, motor drivers (the DC motor wires straight to a pin here), or other shift registers (74HC165 and so on) yet. Only one OLED works in Sketch mode (the first one). A 74HC595 has no daisy-chain timing beyond Q7S, and the stepper's motor current is not modelled. The relay has no contact bounce or flyback diode, and the DC motor has no back-EMF or stall current. Wires go pin to pin or pin to breadboard hole. The breadboard is one size (half), parts do not bend legs to span between strips, and the LED and other parts must be dropped so legs land exactly in holes (they snap within 10 px). other DHT libraries that send a different start handshake than the Adafruit one may not work. NeoPixel pixels are not chained (one strip per pin, no DOUT). The LCD has no backlight, contrast or R/W modelling, and 8-bit mode is not supported.
- Electronics: DC only. No capacitors, transistors or inductors. Pins are modelled as 5 V sources with 25 ohm output resistance. Power draw limits are not enforced.
- Boards: Uno and Nano (same ATmega328P). No Mega, ESP32 or Pico. On the Nano, A6 and A7 are analog-only, there is no USB-serial chip model, and the 'Nano' hex target is the same as the Uno's (the examples are compiled for the Uno). No logic analyser, no debugger, no library manager, no real-time collaboration.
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

Layout: `src/circuit.js` (netlist and solver), `src/interp.js` (Arduino to JS), `src/avr.js` (hex loading and avr8js wiring), `src/sim.js` (glue), `src/sensors.js` (NeoPixel decoder, HC-SR04 and DHT waveforms), `src/devices.js` (SSD1306, 74HC595, stepper decoder), `src/font.js` (Adafruit 5x7 font), `src/lcd.js` (HD44780), `src/share.js` (share links), `src/highlight.js`, `src/app.js` and `src/draw.js` (UI), `examples/` (sketch sources and circuits). The site is the `docs/` folder on GitHub Pages.

## Roadmap

Arduino Mega, chained NeoPixels, more I2C and SPI parts, compile through a user-supplied backend, autocomplete, logic analyser, wire waypoints, undo for code and the editor's own history, multiple files.

## Credits

[avr8js](https://github.com/wokwi/avr8js) by Uri Shaked (MIT) emulates the ATmega328P. The 5x7 text font is from [Adafruit GFX](https://github.com/adafruit/Adafruit-GFX-Library) (BSD). Tinkerbench is an independent project and is not affiliated with Wokwi or Arduino.
