const express = require('express');

const authRoutes = require('./routes/auth.route')
const createSession = require('./middleware/session.middleware')

const app = express();

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(createSession())

app.get('/',(req,res)=>{
    return res.send("Hello from server");
})

app.use('/auth',authRoutes)

module.exports = app;