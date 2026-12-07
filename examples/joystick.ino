// Joystick: X on A0, Y on A1, the push button on D2.
// Click and hold the red knob to press it.
void setup() { Serial.begin(9600); pinMode(2, INPUT_PULLUP); }
void loop() {
  Serial.print("x: ");
  Serial.print(analogRead(A0));
  Serial.print("  y: ");
  Serial.print(analogRead(A1));
  if (digitalRead(2) == LOW) Serial.println("  pressed");
  else Serial.println("");
  delay(400);
}
