import React from 'react';
import MyPhoto from "./assets/photo.jpg"

export default function Home({ scrollToSection }) {
  return (
    <section id="home" className="section home-section">
      <div className="home-content">
        <div className="text-side">
          <div className="greeting">Hello </div>
          <h1 className="name-title">
            I'm <span className="highlight-red">Mohamed Antar</span>
          </h1>
          <h2 className="role-title">Full Stack Developer</h2>
          <p className="description">
          Full Stack Digital Development Student | Motivated, Curious & Constant Learner
          </p>
          <div className="button-group">
            <button className="primary-btn" onClick={() => scrollToSection('projects')}>
              View My Work
            </button>
            <button className="secondary-btn" onClick={() => scrollToSection('contact')}>
              CONTACT ME
            </button>
          </div>
        </div>
        <div className="image-side">
          <div className="image-frame">
            <div className="image-placeholder" >
              <img   src={MyPhoto} style={{backgroundSize:"cover",backgroundPosition: 'center',backgroundRepeat: 'no-repeat',width: "350px",
    height: "440px"}} />
            </div>
            <div className="frame-corner top-left"></div>
            <div className="frame-corner top-right"></div>
            <div className="frame-corner bottom-left"></div>
            <div className="frame-corner bottom-right"></div>
          </div>
        </div>
      </div>
    </section>
  );
}