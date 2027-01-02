// server.js
// Starts the back end: connect to MongoDB first, then listen for requests.
// Run: npm run dev      (restarts automatically when you save a file)

const mongoose = require("mongoose");
const app = require("./app");
const config = require("./config");

async function start() {
  try {
    await mongoose.connect(config.mongoUri);
    console.log("Connected to MongoDB");
    app.listen(config.port, () => console.log(`Server running at http://localhost:${config.port}`));
  } catch (error) {
    console.log("Could not connect to MongoDB:", error.message);
    process.exit(1);
  }
}

start();
