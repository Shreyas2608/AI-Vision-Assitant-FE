import "./login.css";
import React, { useState } from "react";
import { Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Login clicked");
    console.log(email, password);

    if (
      email === "admin@gmail.com" &&
      password === "admin123"
    ) {
      console.log("Credentials correct");

      localStorage.setItem("isLoggedIn", "true");

      navigate("/app");
    } else {
      console.log("Credentials wrong");

      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <div className="logo-icon">
            <Zap size={24} fill="currentColor" />
          </div>

          <h1>Workspace</h1>
          <p>AI Copilot</p>
        </div>

        <h2>Welcome to the interface!</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;