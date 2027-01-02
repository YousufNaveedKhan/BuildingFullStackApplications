// config.js
// All settings in one place. Values come from environment variables, with safe defaults for learning.
module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bookstore",
};
