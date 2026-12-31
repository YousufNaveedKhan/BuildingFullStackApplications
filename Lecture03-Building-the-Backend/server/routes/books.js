// routes/books.js
// The ROUTES: which URL does what. Each handler talks to the Book model.
const express = require("express");
const mongoose = require("mongoose");
const Book = require("../models/Book");

const router = express.Router();

// Only these fields can be set from outside (never trust the whole request body)
function pickBookFields(body) {
  const { title, author, genre, price, stock } = body || {};
  return { title, author, genre, price, stock };
}

// Turn user text into a safe, case-insensitive search pattern
function textFilter(text) {
  const safe = String(text).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(safe, "i");
}

// Check the :id before it reaches MongoDB
function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid id" });
  }
  next();
}

// READ all, with search and sorting:
//   GET /api/books?q=raheeq&author=maududi&genre=Seerah&sort=-price
router.get("/", async (req, res) => {
  const { q, author, genre, sort } = req.query;
  const filter = {};

  if (q) filter.$or = [{ title: textFilter(q) }, { author: textFilter(q) }];
  if (author) filter.author = textFilter(author);
  if (genre) filter.genre = new RegExp(`^${String(genre).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");

  // sort=price (low to high), sort=-price (high to low), sort=title ...
  const allowedSorts = ["title", "-title", "price", "-price", "createdAt", "-createdAt"];
  const sortBy = allowedSorts.includes(sort) ? sort : "title";

  const books = await Book.find(filter).sort(sortBy);
  res.json(books);
});

// READ one
router.get("/:id", checkId, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

// CREATE
router.post("/", async (req, res) => {
  const book = await Book.create(pickBookFields(req.body)); // validation errors go to the error handler
  res.status(201).json(book);
});

// UPDATE
router.put("/:id", checkId, async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, pickBookFields(req.body), {
    returnDocument: "after", // return the updated document
    runValidators: true, // apply the schema rules to the update as well
  });
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

// DELETE
router.delete("/:id", checkId, async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.status(204).end();
});

module.exports = router;
