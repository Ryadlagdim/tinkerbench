// Rainbow on an 8 pixel NeoPixel (WS2812) strip using the Adafruit NeoPixel library.
#include <Adafruit_NeoPixel.h>

#define PIN 6
#define N 8

Adafruit_NeoPixel strip(N, PIN, NEO_GRB + NEO_KHZ800);
long hue = 0;

void setup() {
  strip.begin();
  strip.setBrightness(80);
  strip.show();
}

void loop() {
  for (int i = 0; i < N; i++) {
    strip.setPixelColor(i, strip.ColorHSV(hue + i * 65536L / N));
  }
  strip.show();
  hue = (hue + 1024) % 65536;
  delay(40);
}
