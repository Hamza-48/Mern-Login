import React from "react";
import Navbar from "./Navbar";
import styled from "styled-components";

const Section = styled.section`
  background: linear-gradient(135deg, #e0ffef, #fff5d6);
  padding: 100px 60px;
  min-height: 100vh;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  color: #00704a;
  margin-bottom: 40px;
`;

const Text = styled.p`
  font-size: 1.2rem;
  color: #333;
  max-width: 800px;
  margin: 0 auto 60px;
`;

const Cards = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  padding: 30px;
  width: 280px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  transition: 0.3s;
  cursor: default;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  }

  h3 {
    color: #00704a;
    margin-bottom: 10px;
  }

  p {
    color: #444;
    font-size: 0.95rem;
  }
`;

function About() {
  return (
    <Section>
      <Title>About Me</Title>
      <Text>
        I’m <b>Hamza Malik</b>, a passionate web Developer with over 3 years of experience. 
        I love designing modern, minimal, and user-friendly interfaces that make the web more beautiful and easy to use.
      </Text>

      <Cards>
        <Card>
          <h3>Frontend Development</h3>
          <p>Expert in creating smooth and user-centered interfaces for web & mobile applications.</p>
        </Card>
        <Card>
          <h3>Backend Development</h3>
          <p>Proficient in React, Styled Components, and responsive design principles.</p>
        </Card>
        <Card>
          <h3>Creative Thinking</h3>
          <p>I combine aesthetics with logic to create visually appealing and functional experiences.</p>
        </Card>
      </Cards>
    </Section>
  );
}

export default About;
