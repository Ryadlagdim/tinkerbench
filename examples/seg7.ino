// 7-segment display (common cathode). Segments a..g are on pins 2..8. Counts 0 to 9.
// bit 0 = a ... bit 6 = g
const byte digits[10] = {
  0b0111111, 0b0000110, 0b1011011, 0b1001111, 0b1100110,
  0b1101101, 0b1111101, 0b0000111, 0b1111111, 0b1101111
};

void show(int d) {
  for (int s = 0; s < 7; s++) {
    digitalWrite(2 + s, (digits[d] >> s) & 1);
  }
}

void setup() {
  for (int p = 2; p <= 8; p++) pinMode(p, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  for (int d = 0; d < 10; d++) {
    show(d);
    Serial.println(d);
    delay(700);
  }
}
