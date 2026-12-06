// Traffic light: red on 10, yellow on 9, green on 8.
void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
}

void light(int r, int y, int g) {
  digitalWrite(10, r);
  digitalWrite(9, y);
  digitalWrite(8, g);
}

void loop() {
  light(HIGH, LOW, LOW);  delay(3000);
  light(HIGH, HIGH, LOW); delay(1000);
  light(LOW, LOW, HIGH);  delay(3000);
  light(LOW, HIGH, LOW);  delay(1000);
}
