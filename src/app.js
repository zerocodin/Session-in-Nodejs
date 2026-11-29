const express = require('express');

const authRoutes = require('./routes/auth.route')

const app = express();

app.use(express.json())

app.get('/',(req,res)=>{
    return res.send("Hello from server");
})

app.use('/auth',authRoutes)

module.exports = app;