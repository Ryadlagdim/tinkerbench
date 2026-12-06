// 4x4 matrix keypad, scanned by hand: rows are INPUT_PULLUP, one column at a time is pulled LOW.
// Click and hold a key on the keypad in the circuit.
const byte rows[4] = {9, 8, 7, 6};
const byte cols[4] = {5, 4, 3, 2};
const char keys[16] = {'1', '2', '3', 'A', '4', '5', '6', 'B', '7', '8', '9', 'C', '*', '0', '#', 'D'};
char last = 0;

void setup() {
  Serial.begin(9600);
  for (int i = 0; i < 4; i++) {
    pinMode(rows[i], INPUT_PULLUP);
    pinMode(cols[i], INPUT);
  }
  Serial.println("Press a key");
}

char scan() {
  for (int c = 0; c < 4; c++) {
    pinMode(cols[c], OUTPUT);
    digitalWrite(cols[c], LOW);
    for (int r = 0; r < 4; r++) {
      if (digitalRead(rows[r]) == LOW) {
        pinMode(cols[c], INPUT);
        return keys[r * 4 + c];
      }
    }
    pinMode(cols[c], INPUT);
  }
  return 0;
}

void loop() {
  char k = scan();
  if (k != 0 && k != last) {
    Serial.print("Key: ");
    Serial.println(k);
  }
  last = k;
  delay(20);
}
