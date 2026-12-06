// 28BYJ-48 stepper on a ULN2003 board. IN1..IN4 go to pins 8..11, the library wants the order 8, 10, 9, 11.
#include <Stepper.h>

const int stepsPerRev = 2048;
Stepper stepper(stepsPerRev, 8, 10, 9, 11);

void setup() {
  stepper.setSpeed(12);
  Serial.begin(9600);
}

void loop() {
  Serial.println("clockwise, half a turn");
  stepper.step(stepsPerRev / 2);
  delay(500);
  Serial.println("counter clockwise, one turn");
  stepper.step(-stepsPerRev);
  delay(500);
}
