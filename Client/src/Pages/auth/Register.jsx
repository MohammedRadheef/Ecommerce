import React from "react";
import "./Register.css";
import { useState } from "react";
import { data, useNavigate } from "react-router";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password === confirmPassword) {
      return alert("password incorrect");
    }

    fetch("http://localhost:4000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password
      }),
   })
  .then(async (res) => {
    const data = await res.json();  
    if (res.ok) {                  
      navigate("/auth/login");
    } else {
      console.log("Error:", data.message);
    }
  })
  .catch((err) => console.error("Fetch error:", err));
    
  

    
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Name"
            name="user_name"
            id="user_name"
            required
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            name="email"
            id="email"
            required
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            name="password"
            id="password"
            required
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            name="confirm_password"
            id="confirm_password"
            required
            onChange={(e) => {
             setConfirmPassword(e.target.value);
            }}
          />
        </div>

        <button type="submit" className="registerBtn">
          Register
        </button>
      </form>
    </div>
  );
}
