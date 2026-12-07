// PIR motion sensor: OUT goes high while the Motion box is ticked.
void setup() { Serial.begin(9600); pinMode(2, INPUT); pinMode(8, OUTPUT); }
void loop() {
  int m = digitalRead(2);
  digitalWrite(8, m ? HIGH : LOW);
  if (m) Serial.println("Motion!");
  delay(200);
}
