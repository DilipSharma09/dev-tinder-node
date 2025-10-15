const express = require("express");

// Created server
const app = express();

//listening to incoming request
app.use('/hello',(req, res)=>{
    res.send('Hello3 from server');
})

app.use('/',(req, res)=>{
    res.send('Home1 1server');
})

//Listening
app.listen(4000, ()=>{
    console.log('Server Started')
});