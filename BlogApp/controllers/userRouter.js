const userRouter = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')
const bcrypt = require('bcrypt')

userRouter.get('/', async (request,response) => {
    const users = await User.find({}).populate('blogs')
    response.json(users)

})

userRouter.post('/', async (request, response) => {
    const {username, name, password} = request.body
    if(!username ||username.length < 3){
        return response.status(400).json({error: 'Invalid username'})
    }
    if(!password||password.length < 3){
        return response.status(400).json({error: 'Invalid password'})
    }
    const checkName = await User.findOne({ username })
    if(checkName){
        return response.status(400).json({error: 'User already exists'})
    }
    const saltRounds = 10
    const passwordHash = await bcrypt.hash(password,saltRounds)
        
    const user = new User({
        username,
        name,
        passwordHash,

    })
    const savedUser = await user.save()

    response.status(201).json(savedUser)
    
})

module.exports = userRouter