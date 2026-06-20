const { Router } = require('express')
const { getAllBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/book.controller')

const router = Router()

router.get('/', getAllBooks)
router.get('/:id', getBookById)
router.post('/', createBook)
router.put('/:id', updateBook)
router.delete('/:id', deleteBook)

module.exports = router
