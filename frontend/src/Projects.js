import React from "react";
import Navbar from "./Navbar";
import styled from "styled-components";

const Section = styled.section`
  background: linear-gradient(135deg, #fff5d6, #e0ffef);
  padding: 100px 60px;
  min-height: 100vh;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  color: #00704a;
  margin-bottom: 50px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  justify-items: center;
`;

const ProjectCard = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 380px;
  transition: all 0.4s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  }

  img {
    width: 100%;
    border-radius: 12px;
    margin-bottom: 15px;
  }

  h3 {
    color: #00704a;
    margin-bottom: 8px;
  }

  p {
    color: #444;
    font-size: 0.95rem;
  }
`;

function Projects() {
  return (
    <Section>
      <Title>My Projects</Title>

      <Grid>
        <ProjectCard>
          <img src="1.jpeg" alt="E-commerce Project" />
          <h3>E-Commerce Website</h3>
          <p>Responsive shopping platform built with React and Bootstrap.</p>
        </ProjectCard>

        <ProjectCard>
          <img src="2.jpeg" alt="Portfolio Project" />
          <h3>Portfolio Website</h3>
          <p>Personal portfolio to showcase design and development skills.</p>
        </ProjectCard>

        <ProjectCard>
          <img src="3.jpeg" alt="Dashboard" />
          <h3>Admin Dashboard</h3>
          <p>Dynamic data visualization dashboard using React & Chart.js.</p>
        </ProjectCard>
      </Grid>
    </Section>
  );
}

export default Projects;
