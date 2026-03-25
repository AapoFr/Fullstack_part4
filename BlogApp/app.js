const express = require('express')
const mongoose = require('mongoose')
const config = require('./utils/config')
const blogsRouter = require('./controllers/blogsRouter')
const userRouter = require('./controllers/userRouter')
const loginRouter = require('./controllers/login')
const app = express()
const middleware = require('./utils/middleware')

mongoose.connect(config.MONGODB_URI, { family: 4 }).then(() => {
    console.log("Connected")
})

app.use(express.static('dist'))
app.use(express.json())
app.use(middleware.tokenExtractor)


app.use('/api/blogs',blogsRouter)
app.use('/api/users',userRouter)
app.use('/api/login',loginRouter)

module.exports = app