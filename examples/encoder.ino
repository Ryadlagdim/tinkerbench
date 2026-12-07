// Rotary encoder: CLK on D2, DT on D3. Turn the knob on the part
// (or use the detent buttons) and watch the counter.
// Hold the knob down to press SW (D4) and reset.
volatile int count = 0;
void setup() {
  pinMode(2, INPUT); pinMode(3, INPUT); pinMode(4, INPUT_PULLUP);
  Serial.begin(9600);
  Serial.println("turn the encoder");
}
void loop() {
  static int lastClk = HIGH;
  int clk = digitalRead(2);
  if (clk != lastClk && clk == LOW) {
    if (digitalRead(3) != clk) count++; else count--;
    Serial.print("count: ");
    Serial.println(count);
  }
  lastClk = clk;
  if (digitalRead(4) == LOW) { count = 0; Serial.println("reset"); delay(300); }
  delay(2);
}
