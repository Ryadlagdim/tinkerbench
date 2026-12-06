// SSD1306 128x64 OLED on I2C (SDA = A4, SCL = A5). Adafruit_SSD1306 library, address 0x3C.
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

int x = 20;
int dx = 3;

void setup() {
  Serial.begin(9600);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println("OLED not found: check SDA to A4, SCL to A5, VCC and GND");
    while (true) delay(1000);
  }
  Serial.println("OLED ready");
  display.clearDisplay();
  display.setTextSize(2);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.println("Tinkerbench");
  display.setTextSize(1);
  display.println("SSD1306 over I2C");
  display.display();
  delay(1500);
}

void loop() {
  display.clearDisplay();
  display.drawRect(0, 0, 128, 64, SSD1306_WHITE);
  display.fillCircle(x, 40, 8, SSD1306_WHITE);
  display.setTextSize(1);
  display.setCursor(6, 6);
  display.print("x = ");
  display.print(x);
  display.display();
  x += dx;
  if (x > 118 || x < 10) dx = -dx;
  delay(40);
}
