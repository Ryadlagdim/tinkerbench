// Relay module: D8 drives the coil. The LED is wired to 5V through
// the COM and NO contacts, so it only lights while the relay is on.
void setup() { pinMode(8, OUTPUT); }
void loop() {
  digitalWrite(8, HIGH);
  delay(1000);
  digitalWrite(8, LOW);
  delay(1000);
}
