import React from "react";
import "./Login.css"
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate= useNavigate()
const [email,setEmail] = useState("")
const [password,setPassword]=useState("")

const handleSubmit =(e)=>{


e.preventDefault();

fetch("http://localhost:4000/auth/login",{
  method:"POST",
  headers:{"Content-Type": "application/json"
   
  },

  body: JSON.stringify({email,password})

}).then(async (res)=>{
  const data = await res.json()

  if(res.ok){
    console.log(data)
    const token = data.token
     localStorage.setItem("token",token)
    navigate("/home")
  }
})
}
  return (
    <div className="login-container">
      <h2>Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
         
          <input type="email" placeholder="Email" name="email" id="email" required onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div className="form-group">
          
          <input type="password" placeholder="Password" name="password" id="password" required  onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <button type="submit" className="loginBtn">Login</button>
      </form>
    </div>
  );
}
