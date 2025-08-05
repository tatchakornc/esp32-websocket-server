const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const devices = new Map();

wss.on("connection", function connection(ws, req) {
  const sn = new URLSearchParams(req.url.replace("/?", "")).get("sn") || "unknown";
  console.log("✅ Connected:", sn);
  devices.set(sn, ws);

  ws.on("message", function incoming(message) {
    console.log(`[${sn}] 📩 ${message}`);
  });

  ws.on("close", () => {
    console.log(`❌ Disconnected: ${sn}`);
    devices.delete(sn);
  });

  ws.send(`📡 Connected as ${sn}`);
});

app.get("/", (req, res) => {
  res.send("🌐 WebSocket server is live");
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});
