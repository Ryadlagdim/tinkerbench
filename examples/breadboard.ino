// Blink on a breadboard: the LED and resistor sit in the holes, columns connect a-e and f-j.
// Blink: the classic. The external LED is on pin 8 (through a 220 ohm resistor),
// the small orange LED on the board is wired to pin 13.
int count = 0;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  pinMode(8, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  digitalWrite(8, HIGH);
  delay(500);
  digitalWrite(LED_BUILTIN, LOW);
  digitalWrite(8, LOW);
  delay(500);
  count++;
  Serial.print("blinks: ");
  Serial.println(count);
}
