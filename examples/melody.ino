// Buzzer on pin 8 plays a short melody. Press Run and turn Sound on in the toolbar.
int notes[] = {262, 262, 392, 392, 440, 440, 392, 349, 349, 330, 330, 294, 294, 262};
int beats[] = {1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2};

void setup() {
  Serial.begin(9600);
  Serial.println("Playing");
}

void loop() {
  for (int i = 0; i < 14; i++) {
    int ms = beats[i] * 300;
    tone(8, notes[i], ms * 0.9);
    delay(ms);
  }
  noTone(8);
  delay(1500);
}
