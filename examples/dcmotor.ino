// DC motor: PWM on D9 sets the speed. Watch the shaft marker spin.
void setup() { pinMode(9, OUTPUT); }
void loop() {
  for (int v = 0; v <= 255; v += 85) { analogWrite(9, v); delay(800); }
  analogWrite(9, 0);
  delay(800);
}
