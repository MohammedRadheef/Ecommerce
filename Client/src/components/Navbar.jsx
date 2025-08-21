import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import Home from "../Pages/Home";

export default function Navbar() {
 
  const location = useLocation()
  const navigate=useNavigate()

 const login =  location.pathname="/auth/login"? "Login" : "LogOut"
  return (
    <div className="nav_container">
      <h2>Luxora</h2>
      <input type="search" className="search-bar"  />
      <nav className="menu">
        <ul>
          <li>
            <Link to="/home">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/auth/login" onClick={()=>{localStorage.clear()}}>{ login}</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
