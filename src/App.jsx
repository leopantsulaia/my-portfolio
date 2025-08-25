import "./App.css";
import React from "react";
import ProjectCard from "./projectCard/ProjectCard";

function App() {
  const projects = [
    {
      id: 1,
      title: "Project One",
      description: "A brief description of project one.",
      link: "https://rodtang.netlify.app",
    },
    {
      id: 2,
      title: "Project Two",
      description: "A brief description of project two.",
      link: "#",
    },
    {
      id: 3,
      title: "Project Three",
      description: "A brief description of project three.",
      link: "#",
    },
  ];
  return (
    <>
      <header>
        <h1>My Portfolio</h1>
      </header>
      <main>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          ))}
        </div>
      </main>
      <footer>
        <p>&copy; 2025 LeoPantsu</p>
      </footer>
    </>
  );
}

export default App;
