const express = require('express');

const authRoutes = require('./routes/auth.route')
const homeRoutes = require('./routes/home.route')

const createSession = require('./middleware/session.middleware')

const app = express();

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(createSession())

app.get('/',(req,res)=>{
    return res.send("Hello from server");
})

app.use('/auth',authRoutes)

app.use('/home', homeRoutes)

module.exports = app;