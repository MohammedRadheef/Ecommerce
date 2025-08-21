const express =require("express")
const app = express()
require("dotenv").config()
const cors =require('cors')
const authentication = require("./router/auth.router")
const pages = require('./router/pages')
const authMiddleware = require("./middleware/auth.middleware")
const connectDb = require("./db")

port = process.env.PORT || 3000

connectDb()

app.use(cors())
app.use(express.json()) 


 app.use("/home",authMiddleware,pages)
app.use("/auth",authentication)

app.listen( port , ()=>{
    console.log(`server conneting port ${port} `)
})