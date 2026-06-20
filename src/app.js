const express = require('express')
const cors = require('cors')
const bookRoutes = require('./routes/book.route')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/books', bookRoutes)

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' })
})

module.exports = app
