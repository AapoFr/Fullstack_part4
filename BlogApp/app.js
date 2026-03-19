const express = require('express')
const mongoose = require('mongoose')
const config = require('./utils/config')
const blogsRouter = require('./controllers/blogsRouter')


const app = express()
mongoose.connect(config.MONGODB_URI, { family: 4 }).then(() => {
    console.log("Connected")
})

app.use(express.static('dist'))
app.use(express.json())

app.use('/api/blogs', blogsRouter)

module.exports = app