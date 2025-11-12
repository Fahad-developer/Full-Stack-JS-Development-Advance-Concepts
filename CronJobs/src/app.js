const express = require("express");
const app = express();

app.use(express.json());

// Example route
app.get("/", (req, res) => {
  res.send("Server running with CRON jobs!");
});

module.exports = app;
