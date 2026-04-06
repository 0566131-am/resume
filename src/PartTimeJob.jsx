
import React from 'react';

const PartTimeJob = () => {
  return (
    <div className="part-time-job">
      <h1>Part-time Job Experience</h1>
      <ul>
        <li>
          <h2>Front-end Developer</h2>
          <p>TechCorp, Job Duration</p>
          <p>Worked on multiple ReactJS projects, including a social media platform and an e-commerce website.</p>
          <ul>
            <li>
              <h3>Social Media Platform</h3>
              <p>A ReactJS application that allows users to create and share posts, comment on posts, and like posts.</p>
              <p>Technologies used: ReactJS, Redux, React Router, CSS3</p>
            </li>
            <li>
              <h3>E-commerce Website</h3>
              <p>A ReactJS application that allows users to browse and purchase products, add products to cart, and checkout.</p>
              <p>Technologies used: ReactJS, Redux, React Router, CSS3, Stripe API</p>
            </li>
          </ul>
        </li>
        <li>
          <h2>Front-end Developer</h2>
          <p>CodeWave, Job Duration</p>
          <p>Worked on multiple ReactJS projects, including a weather app and a todo list app.</p>
          <ul>
            <li>
              <h3>Weather App</h3>
              <p>A ReactJS application that displays the current weather and forecast for a given location.</p>
              <p>Technologies used: ReactJS, OpenWeatherMap API, CSS3</p>
            </li>
            <li>
              <h3>Todo List App</h3>
              <p>A ReactJS application that allows users to create and manage todo lists.</p>
              <p>Technologies used: ReactJS, Redux, React Router, React Hooks, CSS3</p>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  );
}

export default PartTimeJob;