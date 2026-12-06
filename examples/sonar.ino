// HC-SR04 distance meter. Prints the distance and lights the LED when something is closer than 20 cm.
// Click the sensor in the circuit and move the Distance slider to "move" the object.
const int TRIG = 9;
const int ECHO = 10;
const int LED = 8;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  long us = pulseIn(ECHO, HIGH, 30000);
  int cm = us / 58;
  if (us == 0) {
    Serial.println("no echo");
  } else {
    Serial.print("Distance: ");
    Serial.print(cm);
    Serial.println(" cm");
  }
  digitalWrite(LED, us > 0 && cm < 20);
  delay(300);
}
