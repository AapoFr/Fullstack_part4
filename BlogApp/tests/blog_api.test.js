const assert = require('node:assert')
const { test, after, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')
const api = supertest(app)

const initialBlogs = [
  {
    title: 'Juustonaksu',
    author: 'Aapo',
    url: 'juustonaksu.com',
    likes: 5
  },
  {
    title: 'mehu',
    author: 'vilma',
    url: 'mehu.com',
    likes : 3
  }
]

beforeEach(async () => {
  await Blog.deleteMany({})
  let blogObj = new Blog(initialBlogs[0])
  await blogObj.save()
  blogObj = new Blog(initialBlogs[1])
  await blogObj.save()
})

test('blog can be added',async ()=>{
  const newBlog = {
    title: 'kana',
    author: 'lea',
    url: 'kana.com',
    likes : 8
  }
  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type',/application\/json/)

  const response = await api.get('/api/blogs')
  const titles = response.body.map(r => r.title)
  assert.strictEqual(response.body.length, initialBlogs.length + 1)
  assert(titles.includes('kana'))
})
test('blogs are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)
})
test('correct number of blogs is returned', async () => {
    const response = await api.get('/api/blogs')
    assert.strictEqual(response.body.length,initialBlogs.length)
})
test('correct identifier for id', async () =>{
  const response = await api.get('/api/blogs')
  assert.strictEqual('id' in response.body[0], true)

})
test('likes are 0 by default',async ()=>{
  const newBlog = {
    title: 'likestest',
    author: 'likedguy',
    url: 'likes.com',
  }
  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type',/application\/json/)

  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body[response.body.length-1].likes,0)
})
test('blog has title', async ()=>{
  const newBlog ={
    author:'juusto',
    url:'juusto.com',
    likes:5
  }
  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(400)
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length,initialBlogs.length)

})
test('likes are 0 by default',async ()=>{
  const newBlog = {
    title: 'likestest',
    author: 'likedguy',
    url: 'likes.com',
  }
  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type',/application\/json/)

  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body[response.body.length-1].likes,0)
})
test('blog has url', async ()=>{
  const newBlog ={
    title: 'kana',
    author:'juusto',
    likes:5
  }
  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(400)
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length,initialBlogs.length)

})
test('blog can be deleted', async ()=>{
  const blogsAtStart = await helper.blogsInDb()
  const blogtoDelete = blogsAtStart[0]
  await api
    .delete(`/api/blogs/${blogtoDelete.id}`)
    .expect(204)

    const blogsAtEnd = await helper.blogsInDb()

    const ids = blogsAtEnd.map(b => b.id)
    assert(!ids.includes(blogtoDelete.id))
    assert.strictEqual(blogsAtEnd.length,initialBlogs.length-1)
    

})
test('blog can be modified', async ()=>{
  const blogsAtStart = await helper.blogsInDb()
  const blogTomodify = blogsAtStart[0]
  const modifiedBlog = {
    title: 'Juustonaksu',
    author: 'Aapo',
    url: 'juustonaksu.com',
    likes: 9
  }
  await api
    .put(`/api/blogs/${blogTomodify.id}`)
    .send(modifiedBlog)
    .expect(201)
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(modifiedBlog.likes,blogsAtEnd[0].likes)
  
})
after(async () => {
  await mongoose.connection.close()
})