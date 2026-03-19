const config  = require('dotenv')
const mongoose = require('mongoose')
const url = config.TEST_MONGODB_URI

mongoose.set('strictQuery',false)
mongoose.connect(url)

const blogSchema = new mongoose.Schema(
    {
        title: String,
        author: String,
        url: String,
        likes: Number
    }
)
const Blog = mongoose.model('Blog', blogSchema)

    const blog = new Blog({
        title: 'eating',
        author: 'aapo',
        url: 'eating.com',
        likes: 6
    })

    blog.save().then((result) => {
        console.log('blog saved!')
        mongoose.connection.close()
    })

Blog.find({}).then((result) => {
  result.forEach((blog) => {
    console.log(blog)
  })
  mongoose.connection.close()
})
