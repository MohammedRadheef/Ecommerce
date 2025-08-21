const User = require("../Models/user.models")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
require("dotenv").config()
const userRegister = async (req,res)=>{
   try {
    const {name,email,password}= req.body

const user =await User.findOne({email})

if(user){
    console.log("user alredy exist")
   return res.status(400).json({message:"user alredy exist"})
    
}

const saltRound =10

const hashPassword =await bcrypt.hash(password , saltRound)

const newUser = new User({name,email,password:hashPassword})  
const savedUser = await newUser.save() 

console.log(savedUser)

res.status(200).json({success:true, savedUser})

   } catch (error) {
    res.status(400).json({success:false, message:"failled to register"})
   }

}

const userLogin = async(req,res)=>{
try{
    const {email,password} = req.body

        if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user =await User.findOne({email})
    console.log(user)
    if(!user){
        res.status(400).json("user not exist")
    }



   const isMatch =  bcrypt.compare(password ,user.password)
   if(!isMatch){
    res.status(400).json({message:"password incorrect"})

   }

   const token = jwt.sign({id :user.email},process.env.KEY)


console.log(token)

res.status(201).json({success :true, token ,user})
}catch (err){
      res.status(500).json({error:err.message})
}
}

module.exports = {userRegister,userLogin}