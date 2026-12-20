const express = require("express");
const http = require("http");
const WS = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WS.Server({ server });

console.log("MCU_Net initiated...");



wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (msg) => {
        const data = msg.toString();

        console.log("MCU:", data);

        // PURE BROADCAST (no logic)
        wss.clients.forEach((client) => {
            if (client.readyState === WS.OPEN) {
                client.send(data);
            }
        });
    });
});

server.listen(3000, "0.0.0.0", () => {
    console.log("Listening on port 3000");
});

