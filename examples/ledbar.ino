// LED bar graph: the pot on A0 sets how many bars light up.
// L1 to L10 are on D2 to D11, COM to GND.
const int pins[10] = { 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 };
void setup() { for (int i = 0; i < 10; i++) pinMode(pins[i], OUTPUT); }
void loop() {
  int n = analogRead(A0) * 10 / 1024;
  for (int i = 0; i < 10; i++) digitalWrite(pins[i], i < n ? HIGH : LOW);
  delay(50);
}
