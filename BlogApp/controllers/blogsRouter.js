const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')
const jwt = require('jsonwebtoken')
const { userExtractor } = require('../utils/middleware')



blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user')
  response.json(blogs)
})

blogsRouter.get('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id)
  if(blog) {
    response.json(blog)
  } else {
    response.status(404).end()
  }

}) 
blogsRouter.delete('/:id',userExtractor, async (request, response) => {
  
  const user = request.user
  const blog = await Blog.findById(request.params.id)
  if(!user || !blog){
    return response.status(401).json({error: 'Wrong user'})
  }
  if(blog.user.toString()===user._id.toString())
  {
    await Blog.findByIdAndDelete(request.params.id)
    response.status(204).end()
  }else{return response.status(401).json({error: 'Unauthorized'})}
})
blogsRouter.post('/',userExtractor, async (request, response) => {
  const body = request.body
  const user = request.user
  console.log(user)
  if (!user){
    return response.status(400).json({error: 'userId missing or invalid'})
  }
  if(body.title && body.url){
  
    const blog = new Blog({
      title: body.title,
      author: body.author,
      url: body.url,
      likes : body.likes || 0,
      user : user._id
    })
    const savedBlog = await blog.save()
    user.blogs = user.blogs.concat(savedBlog._id)
    await user.save()
    response.status(201).json(savedBlog)
  }else{response.status(400).json({error: 'title and/or url missing'})}

})
blogsRouter.put('/:id',async (request,response)=>{
  const body = request.body
  const blog = await Blog.findById(request.params.id)
  if(!blog){
    response.status(404).end()
  }else if(body.title && body.url){
    blog.title = body.title
    blog.author = body.author
    blog.url = body.url
    blog.likes = body.likes || 0
    const savedBlog = await blog.save()
    response.status(201).json(savedBlog)
    }else{
      response.status(400).json({error: 'title or url missing'})
    }


})

module.exports = blogsRouter