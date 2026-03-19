const blog = require("../models/blog")

const dummy = (blogs) =>{
    return 1
}
const totalLikes = (blogs) => {
    
    return blogs.reduce((sum, blog)=> sum+blog.likes, 0)
    
}
const favoriteBlog = (blogs) => {
    let blogsSorted = [...blogs].sort((a,b) => a.likes - b.likes).toReversed()
    return blogsSorted[0]
}
module.exports = { dummy, totalLikes, favoriteBlog }