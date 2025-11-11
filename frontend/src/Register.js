import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // ✅ added Link
import axios from "axios";
import "./Registration.css";
import plantImage from "./img2.jpeg";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    agree: false,
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, agree } = formData;

    if (!name || !email || !password) {
      setMessage("⚠️ Please fill all fields!");
      return;
    }

    if (!agree) {
      setMessage("⚠️ Please agree to the terms and conditions!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/register", {
        fullName: name,
        email,
        password,
      });

      if (response.status === 201) {
        setMessage("✅ " + response.data.message);
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setMessage("❌ " + error.response.data.message);
      } else {
        setMessage("❌ Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="signup-container">
      <div className="form-section">
        <div className="form-box">
          <h2>Get Started Now</h2>

          <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <div className="checkbox">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
              />
              <label>I agree to the terms & conditions</label>
            </div>

            <button type="submit" className="signup-btn">
              Register
            </button>

            {/* ✅ Added below section */}
            <p className="login-link">
              Already have an account?{" "}
              <Link to="/login" className="login-text">
                Login
              </Link>
            </p>

            {message && <p className="message">{message}</p>}
          </form>
        </div>
      </div>

      <div className="image-section">
        <img src={plantImage} alt="Plant" />
      </div>
    </div>
  );
}

export default Register;
