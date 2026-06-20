const mongoose = require('mongoose')

const BookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Book name is required'],
        trim: true
    },
    releaseYear: {
        type: Number,
        required: [true, 'Release year is required']
    },
    author: {
        type: String,
        required: [true, 'Author is required'],
        trim: true
    },
    genre: {
        type: String,
        required: [true, 'Genre is required'],
        trim: true
    }
}, { timestamps: true })

module.exports = mongoose.model('Book', BookSchema)
