// TMP36 thermometer: 10 mV per degree C plus a 500 mV offset.
// Change the temperature with the slider on the part.
void setup() { Serial.begin(9600); }
void loop() {
  int raw = analogRead(A0);
  int mv = raw * 488 / 100;      // about 5000/1024 mV per count
  int t10 = (mv - 500) * 10 / 100 * 10;
  Serial.print("raw: ");
  Serial.print(raw);
  Serial.print("  temp: ");
  Serial.print(t10 / 10);
  Serial.println(" C");
  delay(500);
}
