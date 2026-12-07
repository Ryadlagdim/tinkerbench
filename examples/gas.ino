// MQ-2 smoke and gas alarm: AO on A0, buzzer on D8.
// Move the Smoke/gas slider on the part past the alarm point.
const int ALARM = 600; // about 3 V on the sensor output
void setup() { pinMode(8, OUTPUT); Serial.begin(9600); }
void loop() {
  int raw = analogRead(A0);
  Serial.print("gas level: ");
  Serial.println(raw);
  if (raw > ALARM) { tone(8, 880); } else { noTone(8); }
  delay(300);
}
