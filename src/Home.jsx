import React from "react";

const Home = () => {
  return (
    <div className="home">
      <img src="/me.jpg" alt="Profile" />

      <h1>Hi, I'm MUBEENA</h1>

      <p>Fresher Front-end Developer | ReactJS Enthusiast</p>

      <ul className="social-links">
        <li>
          <a
            href="https://www.instagram.com/mubeena_0566/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </li>

        <li>
          <a
            href="https://github.com/0566131-am"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>
        </li>

        <li>
          <a
            href="https://www.linkedin.com/in/mubeena-pathan-84b847298/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </li>
      </ul>
    </div>
  );
}

export default Home;