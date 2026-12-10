
const express = require('express');
const router = express.Router();

const {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    searchBooks
} = require('../Controllers/bookController');

// Search books
router.get('/search', searchBooks);

// Get all books and create a book
router.route('/')
    .get(getBooks)
    .post(createBook);

// Get, update and delete a specific book
router.route('/:id')
    .get(getBookById)
    .put(updateBook)
    .delete(deleteBook);

module.exports = router;
