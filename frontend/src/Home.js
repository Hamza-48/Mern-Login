import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import Navbar from "./Navbar"; // ✅ using external Navbar only
import heroImage from "./pic1.jpg";
import logo from "./H.jpeg";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

// ================== Hero Section ==================
const Section = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 130px 80px 80px;
  background: linear-gradient(135deg, #e0ffe7, #fff1ff, #f2faff);
  min-height: 100vh;
  font-family: "Poppins", sans-serif;
  box-sizing: border-box;
  color: #1a1a1a;

  @media (max-width: 900px) {
    flex-direction: column-reverse;
    text-align: center;
    padding: 120px 30px 60px;
  }
`;

const LeftContent = styled.div`
  flex: 1;

  h1 {
    font-size: 3rem;
    color: #009688;
    font-weight: 700;
    margin-bottom: 20px;
    opacity: 0;
    animation: ${fadeUp} 1s ease forwards;
    animation-delay: 0.8s;
  }

  p {
    color: #444;
    font-size: 1.1rem;
    margin-bottom: 25px;
    opacity: 0;
    animation: ${fadeUp} 1s ease forwards;
    animation-delay: 1.1s;
  }

  button {
    background: linear-gradient(90deg, #009688, #7b1fa2);
    color: white;
    border: none;
    padding: 12px 26px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: 0.3s ease;
    opacity: 0;
    animation: ${fadeUp} 1s ease forwards;
    animation-delay: 1.4s;
  }

  button:hover {
    transform: scale(1.05);
    background: linear-gradient(90deg, #7b1fa2, #009688);
  }
`;

const ImageContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  position: relative;

  .bg-shape {
    position: absolute;
    width: 320px;
    height: 320px;
    background: radial-gradient(circle, #00c28a 0%, #010101ff 100%);
    clip-path: circle(45% at 50% 50%);
    z-index: 1;
    opacity: 0;
    animation: ${fadeIn} 1s ease forwards;
    animation-delay: 1.3s;
  }

  img {
    width: 350px;
    border-radius: 70px;
    z-index: 9;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
    transition: all 0.3s ease;
    opacity: 0;
    animation: ${fadeUp} 1s ease forwards;
    animation-delay: 1.6s;
  }

  img:hover {
    transform: scale(1.05);
  }

  @media (max-width: 900px) {
    img {
      width: 180px;
    }
    .bg-shape {
      width: 200px;
      height: 200px;
    }
  }
`;

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ✅ Shared Navbar component */}
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} logo={logo} />

      <Section id="home">
        <LeftContent>
          <h1>Hi, I’m Hamza Malik</h1>
          <p>
            A passionate Web Developer who creates modern, responsive, and
            interactive websites. I love turning ideas into reality with code.
          </p>
          <button>Get In Touch</button>
        </LeftContent>

        <ImageContainer>
          <div className="bg-shape"></div>
          <img src={heroImage} alt="Hero" />
        </ImageContainer>
      </Section>
    </>
  );
}

export default Home;
