// Serial echo. Type a letter into the serial monitor: it is sent back in upper case,
// and the letter 'l' toggles the LED on pin 8.
bool ledOn = false;

void setup() {
  pinMode(8, OUTPUT);
  Serial.begin(9600);
  Serial.println("Hello! Type something.");
}

void loop() {
  while (Serial.available() > 0) {
    char c = Serial.read();
    if (c == '\n' || c == '\r') continue;
    if (c == 'l') {
      ledOn = !ledOn;
      digitalWrite(8, ledOn);
    }
    if (c >= 'a' && c <= 'z') c = c - 32;
    Serial.print("You typed: ");
    Serial.println(c);
  }
}
