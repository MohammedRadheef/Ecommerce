const express =require("express")
const router  = express.Router()

const {getProfile} = require("../controller/pages.controllers") 

router.get("/hi",getProfile)



module.exports =router 