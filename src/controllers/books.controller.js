const Book = require("../models/book.model");
const User = require("../models/user.model");
const mongoose = require("mongoose");


const createBook = async (req, res) => {
  try {
    const { title, description, amount } = req.body;
    const book = new Book({
      title,
      description,
      amount,
      createdBy: req.user.id,
    });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


const getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("createdBy", "name email");
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

   
    if (
      book.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    Object.assign(book, req.body);
    await book.save();
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (
      book.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await book.deleteOne();
    res.json({ message: "Book deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


const buyBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book || book.amount <= 0) {
      return res.status(400).json({ message: "Book not available" });
    }

    
    book.amount -= 1;
    await book.save();

  
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.books_bought_amount += 1;
    await user.save();

    res.json({ message: "Book purchased successfully", book });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};




module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  buyBook,
};
