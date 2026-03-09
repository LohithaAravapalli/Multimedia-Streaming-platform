import React, { useState } from "react";
import "./Login.css";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if(email === "admin@gmail.com" && password === "1234"){
      alert("Login Successful!");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

        </form>

        <p>
          Don't have an account? 
          <a href="/register"> Register</a>
        </p>

      </div>

    </div>

  );
}

export default Login;