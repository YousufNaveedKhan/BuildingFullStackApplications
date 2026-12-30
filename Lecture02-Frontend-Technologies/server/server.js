// server.js
// The back end of our Bookstore app: Express + MongoDB (through Mongoose).
// Run: npm run dev      (restarts automatically when you save a file)

const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bookstore";

// A route the React app will call to check that the back end is alive
app.get("/api/health", (req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({
    status: "ok",
    database: states[mongoose.connection.readyState],
    time: new Date().toISOString(),
  });
});

async function start() {
  try {
    await mongoose.connect(uri); // connect to MongoDB first...
    console.log("Connected to MongoDB");
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`)); // ...then listen
  } catch (error) {
    console.log("Could not connect to MongoDB:", error.message);
    process.exit(1);
  }
}

start();
