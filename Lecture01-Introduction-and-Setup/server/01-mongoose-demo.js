// 01-mongoose-demo.js
// Mongoose = a tool that lets us describe our data (a "schema") and work with MongoDB using simple JavaScript objects.
// Run: node 01-mongoose-demo.js        (MongoDB must be running)

const mongoose = require("mongoose");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/my_bookstore";

// 1. Schema: the shape of a book and the rules it must follow
const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true },
    price: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true } // Mongoose adds createdAt and updatedAt for us
);

// 2. Model: the tool we use to talk to the "books" collection
const Book = mongoose.model("Book", bookSchema);

async function main() {
  await mongoose.connect(uri);
  await Book.deleteMany({}); // start clean so the output is always the same

  // CREATE
  const peerEKamil = await Book.create({ title: "Peer e Kamil", author: "Umera Ahmed", price: 800 });
  console.log("Created:", peerEKamil.title, "| has _id:", Boolean(peerEKamil._id), "| has createdAt:", Boolean(peerEKamil.createdAt));

  // READ
  const found = await Book.find({ author: "Umera Ahmed" });
  console.log("Found", found.length, "book(s) by Umera Ahmed");

  // The schema protects us: a book without an author is rejected
  try {
    await Book.create({ title: "No Author Book" });
  } catch (error) {
    console.log("Rejected:", error.errors.author.message);
  }

  await mongoose.disconnect();
}

main().catch((error) => console.log("Error:", error.message));
