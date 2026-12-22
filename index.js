const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Book = require("./models/Book");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.post("/api/books", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

app.put("/api/books/:id", async (req, res) => {
  const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedBook);
});

app.delete("/api/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

// Tests import the app without starting a server or touching a real database.
if (require.main === module) {
  mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/bookDB");
  app.listen(5000, () => console.log("Book Manager API running on port 5000"));
}

module.exports = app;
