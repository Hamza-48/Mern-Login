import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";
import H from "./H.jpeg"; // 👈 your image

function Login() {
  const navigate = useNavigate();

  // ✅ State for form and messages
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    // Basic validation
    if (!email || !password) {
      setMessage("⚠️ Please fill all fields!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      if (response.status === 200) {
        setMessage("✅ Login successful! Redirecting...");
        setTimeout(() => navigate("/home"), 1500);
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setMessage("❌ Invalid credentials!");
      } else {
        setMessage("❌ Server error. Please try again later.");
      }
    }
  };

  return (
    <div className="login-container">
      {/* Left side image and text */}
      <div className="login-left">
        <img src={H} alt="Illustration" className="login-illustration" />
        <h2>Access your world with one click.</h2>
        <p>“Good to see you again! Let’s get you back in.”</p>
      </div>

      {/* Right side login box */}
      <div className="login-right">
        <div className="login-box">
          <div className="logo"></div>
          <h2>Login to your Account</h2>
          <p>See what's going on</p>

          <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="mail@***.com"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="login-btn">
              Login
            </button>

            {/* ✅ Show messages */}
            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
