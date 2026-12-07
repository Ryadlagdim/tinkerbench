// Flame sensor: DO on D2 goes LOW when it sees a flame.
// Tick the "Flame in view" box on the part.
void setup() { pinMode(2, INPUT); pinMode(LED_BUILTIN, OUTPUT); Serial.begin(9600); }
void loop() {
  if (digitalRead(2) == LOW) {
    digitalWrite(LED_BUILTIN, HIGH);
    Serial.println("FLAME!");
  } else {
    digitalWrite(LED_BUILTIN, LOW);
  }
  delay(150);
}
