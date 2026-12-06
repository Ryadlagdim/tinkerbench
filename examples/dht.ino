// DHT22 temperature and humidity. Select the sensor in the circuit to change what it reports.
#include "DHT.h"

#define DHTPIN 2
#define DHTTYPE DHT22

DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {
    Serial.println("Sensor read failed");
    return;
  }
  Serial.print("Humidity: ");
  Serial.print(h, 1);
  Serial.print(" %  Temperature: ");
  Serial.print(t, 1);
  Serial.println(" C");
}
