const express = require('express')
const router = express.Router()

const {userRegister,userLogin} = require("../controller/auth.controllers")


router.post("/register", userRegister)
router.post("/login", userLogin)


module.exports = router