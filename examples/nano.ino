// Arduino Nano: same ATmega328P as the Uno, plus two analog-only pins A6 and A7.
// Turn the potentiometer on A6. The on-board LED (pin 13) lights above half way.
void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  int v = analogRead(A6);
  Serial.print("A6 = ");
  Serial.println(v);
  digitalWrite(LED_BUILTIN, v > 512);
  delay(250);
}
