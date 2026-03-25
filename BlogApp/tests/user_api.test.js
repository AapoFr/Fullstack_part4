const User = require('../models/user')
const bcrypt = require('bcrypt')
const helper = require('./test_helper')
const {test,after,beforeEach} = require('node:test')
const supertest = require('supertest')
const { application } = require('express')
const app = require('../app')
const api = supertest(app)
const assert = require('node:assert')
const mongoose = require('mongoose')
beforeEach(async () =>{
    await User.deleteMany({})
    
    const passwordHash = await bcrypt.hash('sekret',10)
    const user = new User({username:'root',passwordHash})
    await user.save()
})

test('create new user', async () => {
    
    const usersAtstart = await helper.usersInDb()

    const newUser = {
        username:'Aapof',
        name: 'Aapo',
        password:'salainen',
    }
    await api
        .post('/api/users')
        .send(newUser)
        .expect(201)
        .expect('Content-Type', /application\/json/)
        
    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtstart.length+1)
})
test('disallow invalid username', async () =>{
    const usersAtstart = await helper.usersInDb()

    const newUser = {
        username:'Aa',
        name: 'Aapo',
        password:'salainen',
    }
    await api
        .post('/api/users')
        .send(newUser)
        .expect(400)
        

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtstart.length)

})
test('disallow invalid password', async () =>{
    const usersAtstart = await helper.usersInDb()

    const newUser = {
        username:'Aapo',
        name: 'Aapo',
        password:'sa',
    }
    await api
        .post('/api/users')
        .send(newUser)
        .expect(400)
        

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtstart.length)

})
test('duplicate usernames',async () =>{
    const usersAtstart = await helper.usersInDb()
    const newUser = {
        username:'root',
        name: 'Aapo',
        password:'salasa',
    }
    await api
        .post('/api/users')
        .send(newUser)
        .expect(400)
    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtstart.length)
})
after(async () =>{
    await mongoose.connection.close()
})
