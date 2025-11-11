import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { Link } from "react-router-dom";

const fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const NavbarContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 40px;
  z-index: 1000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  animation: ${fadeDown} 0.8s ease forwards;
  box-sizing: border-box; /* ✅ Prevents overflow from padding */
  overflow-x: hidden; /* ✅ Hides any accidental horizontal overflow */

  @media (max-width: 1000px) {
    padding: 10px 25px;
  }
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  img {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    object-fit: cover;
  }

  h2 {
    font-size: 1.4rem;
    background: linear-gradient(90deg, #009688, #7b1fa2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 700;
    margin: 0;
  }
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 22px;
  margin: 0;
  padding: 0;
  flex-wrap: wrap; /* ✅ Forces wrap if space is tight */

  li a {
    text-decoration: none;
    color: #222;
    font-weight: 500;
    transition: color 0.3s ease;
  }

  li a:hover {
    color: #009688;
  }

  @media (max-width: 900px) {
    position: fixed;
    top: 70px;
    right: ${({ open }) => (open ? "0" : "-100%")};
    background: rgba(255, 255, 255, 0.97);
    flex-direction: column;
    width: 100%;
    height: calc(100vh - 70px);
    justify-content: flex-start;
    align-items: center;
    padding: 50px 0;
    gap: 30px;
    transition: right 0.3s ease;
  }
`;

const MenuIcon = styled.div`
  display: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: #333;
  z-index: 2000;

  @media (max-width: 900px) {
    display: block;
  }
`;

function Navbar({ logo }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <NavbarContainer>
      <LogoContainer>
        <img src={logo} alt="Logo" />
      </LogoContainer>

      <MenuIcon onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✖" : "☰"}
      </MenuIcon>

      <NavLinks open={menuOpen}>
        <li><Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </NavLinks>
    </NavbarContainer>
  );
}

export default Navbar;
