// 74HC595 shift register driving 8 LEDs with shiftOut. A light sweeps back and forth.
const int dataPin = 8;    // DS
const int clockPin = 9;   // SHCP
const int latchPin = 10;  // STCP

byte pattern = 1;
int dir = 1;

void setup() {
  pinMode(dataPin, OUTPUT);
  pinMode(clockPin, OUTPUT);
  pinMode(latchPin, OUTPUT);
  Serial.begin(9600);
}

void show(byte v) {
  digitalWrite(latchPin, LOW);
  shiftOut(dataPin, clockPin, MSBFIRST, v);
  digitalWrite(latchPin, HIGH);
}

void loop() {
  show(pattern);
  Serial.println(pattern, BIN);
  if (dir > 0) {
    if (pattern == 128) dir = -1; else pattern = pattern << 1;
  } else {
    if (pattern == 1) dir = 1; else pattern = pattern >> 1;
  }
  delay(150);
}
