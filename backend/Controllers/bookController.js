
const asyncHandler = require('express-async-handler');
const Book = require('../Models/Book');

// @desc    Create a new book
// @route   POST /api/books
const createBook = asyncHandler(async (req, res) => {
    const { title, author, description, publisherYear } = req.body;

    const book = await Book.create({
        title,
        author,
        description,
        publisherYear
    });

    res.status(201).json(book);
});

// @desc    Get all books
// @route   GET /api/books
const getBooks = asyncHandler(async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

// @desc    Get a single book
// @route   GET /api/books/:id
const getBookById = asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    res.json(book);
});

// @desc    Update a book
// @route   PUT /api/books/:id
const updateBook = asyncHandler(async (req, res) => {
    const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    res.json(book);
});

// @desc    Delete a book
// @route   DELETE /api/books/:id
const deleteBook = asyncHandler(async (req, res) => {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
        res.status(404);
        throw new Error('Book not found');
    }

    res.json({ message: 'Book deleted successfully' });
});

// @desc    Search books by title or author
// @route   GET /api/books/search?query=value
const searchBooks = asyncHandler(async (req, res) => {
    const { query } = req.query;

    if (!query) {
        return res.json([]);
    }

    const books = await Book.find({
        $or: [
            { title: { $regex: query, $options: 'i' } },
            { author: { $regex: query, $options: 'i' } }
        ]
    });

    res.json(books);
});

module.exports = {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    searchBooks
};
