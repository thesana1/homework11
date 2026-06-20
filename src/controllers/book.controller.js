const Book = require('../models/Book')

async function getAllBooks(req, res, next) {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1)
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10))
        const skip = (page - 1) * limit

        const filter = {}
        if (req.query.author) filter.author = req.query.author
        if (req.query.genre) filter.genre = req.query.genre
        if (req.query.releaseYear) filter.releaseYear = parseInt(req.query.releaseYear)

        const [books, totalItems] = await Promise.all([
            Book.find(filter).skip(skip).limit(limit),
            Book.countDocuments(filter)
        ])

        res.status(200).json({
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            currentPage: page,
            data: books
        })
    } catch (err) { next(err) }
}

async function getBookById(req, res, next) {
    try {
        const book = await Book.findById(req.params.id)
        if (!book) return res.status(404).json({ message: 'Book not found' })
        res.status(200).json(book)
    } catch (err) { next(err) }
}

async function createBook(req, res, next) {
    try {
        const book = await Book.create(req.body)
        res.status(201).json(book)
    } catch (err) { next(err) }
}

async function updateBook(req, res, next) {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
        if (!book) return res.status(404).json({ message: 'Book not found' })
        res.status(200).json(book)
    } catch (err) { next(err) }
}

async function deleteBook(req, res, next) {
    try {
        const book = await Book.findByIdAndDelete(req.params.id)
        if (!book) return res.status(404).json({ message: 'Book not found' })
        res.status(204).send()
    } catch (err) { next(err) }
}

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook }
