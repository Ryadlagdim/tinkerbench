// Servo on pin 9 sweeps back and forth.
#include <Servo.h>

Servo arm;

void setup() {
  arm.attach(9);
  Serial.begin(9600);
}

void loop() {
  for (int a = 0; a <= 180; a += 2) { arm.write(a); delay(15); }
  Serial.println("180");
  for (int a = 180; a >= 0; a -= 2) { arm.write(a); delay(15); }
  Serial.println("0");
}
