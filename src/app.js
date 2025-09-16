const express = require('express');
const authRoutes = require('./routes/auth.route')
const postRoute = require('./routes/post.route')
const cookieParser = require("cookie-parser");

const app = express();
app.use(cookieParser())
app.use(express.json())


app.use('/api/auth',authRoutes)
app.use('/api/post',postRoute)

module.exports =app;