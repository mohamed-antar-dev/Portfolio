import React from 'react';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">01.</span> About Me
        </h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
             I am a web developer with a deep passion for programming and building digital solutions.
            </p>
            <p>
              I enjoy turning complex ideas into simple, attractive interfaces. I am constantly working on self-improvement and exploring new technologies to build better web experiences.
            </p>
            <p>
              Here are some technologies I've been working with recently:
            </p>
            <ul className="tech-list">
              <li>HTML 5</li>
              <li>CSS 3</li>
              <li>JavaScript (ES6+)</li>
              <li>React</li>
              <li>python</li>
              <li>laravel</li>
              <li>MySQL</li>
              <li>Git & GitHub</li>
            </ul>
          </div>
          <div className="about-cards">
            <div className="info-card">
              <h3>Education</h3>
              <p>Development Web - Full Stack </p>
              <p className="card-detail">ISTA ASSAKA</p>
            </div>
            <div className="info-card">
              <h3>Experience</h3>
              <p>1,5 Years</p>
              <p className="card-detail">Web Development</p>
            </div>
            <div className="info-card">
              <h3>Projects</h3>
              <p>+ 10 Completed</p>
              <p className="card-detail">different</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}