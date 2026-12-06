// Pushbutton on pin 2 (to GND, using the internal pull-up) switches an LED on pin 8.
// Click and hold the button in the circuit. Presses are counted on the serial monitor.
const int BUTTON = 2;
const int LED = 8;
int presses = 0;
int last = HIGH;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Press the button");
}

void loop() {
  int now = digitalRead(BUTTON);
  digitalWrite(LED, now == LOW ? HIGH : LOW);
  if (last == HIGH && now == LOW) {
    presses++;
    Serial.print("Pressed ");
    Serial.print(presses);
    Serial.println(" times");
  }
  last = now;
  delay(10);
}
