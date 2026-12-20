#include <Arduino.h>
#include <WiFi.h>
#include <WebSocketsClient.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

const char* ws_host = "YOUR_SERVER_IP";
const int ws_port = 3000;

WebSocketsClient webSocket;

void setup() {
    Serial.begin(115200);

    WiFi.begin(ssid, password);

    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
    }

    Serial.println("WiFi connected");

    webSocket.begin(ws_host, ws_port, "/");
}

void sendEvent(const char* message) {
    webSocket.sendTXT(message);
    Serial.println(message);
}

void loop() {
    webSocket.loop();

    static unsigned long lastSend = 0;

    if (millis() - lastSend >= 1000 && webSocket.isConnected()) {
        lastSend = millis();
        sendEvent("Device1: 90");
    }
}
