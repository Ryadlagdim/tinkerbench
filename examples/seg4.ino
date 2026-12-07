// 4-digit multiplexed 7-segment display: segments a..dp on D2..D9,
// digit selects D1..D4 on D10..D13 (common cathode, active low).
const byte digits[10] = { 0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F };
const int segPins[8] = { 2, 3, 4, 5, 6, 7, 8, 9 };
const int digPins[4] = { 10, 11, 12, 13 };
int count = 0;
void showDigit(int pos, int val) {
  for (int i = 0; i < 8; i++) digitalWrite(segPins[i], (digits[val] >> i) & 1 ? HIGH : LOW);
  for (int j = 0; j < 4; j++) digitalWrite(digPins[j], j == pos ? LOW : HIGH);
}
void setup() {
  for (int i = 0; i < 8; i++) pinMode(segPins[i], OUTPUT);
  for (int j = 0; j < 4; j++) pinMode(digPins[j], OUTPUT);
}
void loop() {
  showDigit(0, (count / 1000) % 10); delay(2);
  showDigit(1, (count / 100) % 10); delay(2);
  showDigit(2, (count / 10) % 10); delay(2);
  showDigit(3, count % 10); delay(2);
  count++;
}
