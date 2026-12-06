// LCD1602 in 4-bit mode: LiquidCrystal(rs, enable, d4, d5, d6, d7).
#include <LiquidCrystal.h>

LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
int seconds = 0;

void setup() {
  lcd.begin(16, 2);
  lcd.print("Tinkerbench");
}

void loop() {
  lcd.setCursor(0, 1);
  lcd.print("Uptime: ");
  lcd.print(seconds);
  lcd.print(" s   ");
  delay(1000);
  seconds++;
}
