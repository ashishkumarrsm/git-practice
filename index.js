const express = require('express');

const app = express()

app.length("/",async(req,res)=>{
    res.send("hello bro ")
})




app.listen(3000,()=>{
    console.log(`This server is run on port 3000`)
})



