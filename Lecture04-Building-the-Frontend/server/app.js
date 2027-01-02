// app.js
// Builds the Express app (middleware + routes). server.js starts it; tests can import it.
const express = require("express");
const mongoose = require("mongoose");
const booksRouter = require("./routes/books");

const app = express();

app.use(express.json()); // read JSON request bodies into req.body

app.get("/api/health", (req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({ status: "ok", database: states[mongoose.connection.readyState], time: new Date().toISOString() });
});

app.use("/api/books", booksRouter);

// Unknown URL
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler: every error from the routes above ends up here (Express 5 forwards async errors automatically)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  if (err.name === "ValidationError") {
    const details = {};
    for (const [field, problem] of Object.entries(err.errors)) details[field] = problem.message;
    return res.status(400).json({ error: "Validation failed", details });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
