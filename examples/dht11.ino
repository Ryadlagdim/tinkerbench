// DHT11: whole degrees and whole percent, 0 to 50 C. Select the sensor in the circuit to change what it reports.
#include "DHT.h"

#define DHTPIN 2
#define DHTTYPE DHT11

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
  Serial.print(h, 0);
  Serial.print(" %  Temperature: ");
  Serial.print(t, 0);
  Serial.println(" C");
}
