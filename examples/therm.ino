// NTC thermistor in a divider with a 10k resistor: hotter means
// lower resistance, so the analog reading falls as it heats up.
void setup() { Serial.begin(9600); pinMode(8, OUTPUT); }
void loop() {
  int raw = analogRead(A0);
  Serial.print("raw: ");
  Serial.println(raw);
  digitalWrite(8, raw < 400 ? HIGH : LOW);   // heat warning light
  delay(300);
}
