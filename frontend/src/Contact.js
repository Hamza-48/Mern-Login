import React from "react";
import Navbar from "./Navbar";
import styled, { keyframes } from "styled-components";

// ✨ Animations
const fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

// 🌈 Section
const Section = styled.section`
  background: linear-gradient(135deg, #ede7ff, #e0fff7, #f8e8ff);
  min-height: 10vh;
  padding: 140px 60px 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: "Poppins", sans-serif;
  animation: ${fadeIn} 1.2s ease forwards;

  @media (max-width: 768px) {
    padding: 120px 25px 60px;
  }
`;

// 💜 Title
const Title = styled.h1`
  font-size: 3rem;
  color: #7b1fa2;
  font-weight: 700;
  margin-bottom: 40px;
  text-align: center;
  opacity: 0;
  animation: ${fadeDown} 1s ease forwards;
  animation-delay: 0.4s;

  @media (max-width: 768px) {
    font-size: 2.3rem;
  }
`;

// 💌 Form
const Form = styled.form`
  background: #ffffff;
  padding: 50px 40px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  width: 100%;
  opacity: 0;
  animation: ${fadeUp} 1s ease forwards;
  animation-delay: 0.8s;

  display: flex;
  flex-direction: column;
  gap: 20px;

  input, textarea {
    width: 100%;
    padding: 12px 16px;
    background: #faf5ff; /* soft violet background */
    border: 1.5px solid #ccc;
    border-radius: 12px;
    font-size: 1rem;
    outline: none;
    transition: 0.3s ease;
    font-family: "Poppins", sans-serif;
    color: #333; /* visible text color */
  }

  input::placeholder,
  textarea::placeholder {
    color: #7a7a7a; /* darker placeholder */
  }

  input:focus, textarea:focus {
    border-color: #7b1fa2;
    box-shadow: 0 0 10px rgba(123, 31, 162, 0.25);
    background: #fff;
  }

  textarea {
    resize: none;
  }

  button {
    background: linear-gradient(90deg, #7b1fa2, #009688);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 12px 26px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s ease;
  }

  button:hover {
    transform: scale(1.05);
    background: linear-gradient(90deg, #009688, #7b1fa2);
    box-shadow: 0 0 12px rgba(123, 31, 162, 0.4);
  }

  @media (max-width: 768px) {
    padding: 35px 25px;
  }
`;

function Contact() {
  return (
    <Section>
      <Title>Contact Me</Title>
      <Form onSubmit={(e) => e.preventDefault()}>
        <input type="number" placeholder="Your Number" required />
        <input type="name" placeholder="Your Name" required />
        <textarea rows="5" placeholder="Your Message..." required />
        <button type="submit">Send Message</button>
      </Form>
    </Section>
  );
}

export default Contact;
