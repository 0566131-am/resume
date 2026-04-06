// Notes : download any 2 images for projects
// And save in public folder of your resume project
import React from 'react';

const Projects = () => {
  return (
    <div className="projects">
      <h1>My Projects</h1>
      <ul>
        <li>
          <img src="/project1.png" alt="Project 1" />
          <h2>Project 1 Title</h2>
          <p>This is project 1 Description.</p>
        </li>
        <li>
          <img src="/project2.png" alt="Project 2" />
          <h2>Project 2 Title</h2>
          <p>This is project 2 Description.</p>
        </li>
      </ul>
    </div>
  );
}

export default Projects;