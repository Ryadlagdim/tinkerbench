// Night light. A photoresistor and a 10k resistor form a divider on A1.
// Select the LDR in the circuit and move the light slider: below a threshold the LED turns on.
void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(A1);
  digitalWrite(9, light < 500 ? HIGH : LOW);
  Serial.print("A1 = ");
  Serial.println(light);
  delay(250);
}
