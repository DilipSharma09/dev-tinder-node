const express = require("express");

// Created server
const app = express();

//listening to incoming request

// app.get("/ab+c", (req, res) => {
//     res.send('Pattern api from server');
// })

// This will not allow any other consequent /user to call (get, post,delete)
// app.use('/user',(req, res)=>{
//     res.send('Hello3 from server');
// })


//Rgeular expression eg
// /usa   ,  /abc, /u/sa  all will work here and call this route
// will check for a route anywhere
app.get(/a/,(req,res)=>{
res.send("Route with Regex 1")
})

// should start with any but end with fly
// /butterfly /fly
app.get(/.*fly$/,(req,res)=>{
res.send("Route with Regex 2")
})

// Suppose we call localhost:4000/user?userId=123
app.get('/user',(req,res)=>{
console.log(req.query)
res.send("Get user1")
})

//Dynamic route
// suppose we call localhost:4000/user/123
app.get('/user/:userId',(req, res)=>{
console.log(req.params)
res.send("Get user2")
})

//suppose we call localhost:4000/user/123/dilip
app.get('/user/:userId/:userName',(req, res)=>{
console.log(req.params)
res.send("Get user3")
})

app.post('/user',(req,res)=>{
    res.send("user saved sucessfully")
})

app.delete('/user',(req,res)=>{
    res.send("user deleted")
})

//this will handle only get call
app.get('/user',(req,res)=>{
res.send({firstname:'dilip'})
})
 
///defualt executed
app.use('/',(req, res)=>{
    res.send('Home1 1server');
})

//Listening
app.listen(4000, ()=>{
    console.log('Server Started')
});