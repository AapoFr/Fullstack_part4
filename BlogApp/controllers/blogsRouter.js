const blogsRouter = require('express').Router()
const { request } = require('../app')
const blog = require('../models/blog')
const Blog = require('../models/blog')
const { error } = require('../utils/logger')


blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({})
  response.json(blogs)
})

blogsRouter.get('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id)
  if(note) {
    response.json(note)
  } else {
    response.status(404).end()
  }

}) 
blogsRouter.delete('/:id', async (request, response) => {
  await Blog.findByIdAndDelete(request.params.id)
  response.status(204).end()

})
blogsRouter.post('/', async (request, response) => {
  const body = request.body
  if(body.title && body.url){
  
    const blog = new Blog({
      title: body.title,
      author: body.author,
      url: body.url,
      likes : body.likes || 0
    })
    const savedBlog = await blog.save()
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