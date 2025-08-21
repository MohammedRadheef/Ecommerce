const  User = require("../Models/user.models")
const jwt = require('jsonwebtoken');
require("dotenv").config()

const authMiddleware =async (req, res, next) => {
  
  if(!req.headers.authorization){
return res.status(400).json({message:"token not found"})
  }

try {
  
  const token = req.headers.authorization.split(" ")[1]

  const decode = jwt.verify(token , process.env.KEY)
console.log(decode)
  const user =await User.findOne({email:decode.id})
console.log(user)
  req.user = user

} catch (error) {
  return res.status(400).json({message:"invalid token"})
}
next()
};

module.exports = authMiddleware;

