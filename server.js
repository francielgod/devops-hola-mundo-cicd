const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const appVersion = process.env.APP_VERSION || "1.0.0";

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hola Mundo",
    version: appVersion,
    timestamp: new Date().toISOString()
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Servidor activo en el puerto ${port}`);
});