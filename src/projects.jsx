import React from 'react';
import imageCard from "./assets/imageCard.png";
import commingsoon from "./assets/cooming.jpg";
import imageFocusSpace from "./assets/focusSpace.png";
function ProjectCard({ title, description, tech, image, reverse, demoLink, isDisabled }) {
  return (
    <div className={`project-item ${reverse ? 'reverse' : ''}`}>
      <div className="project-content">
        <div className="project-label">Featured Project</div>
        <h3 className="project-title">{title}</h3>
        <div className="project-description">
          {description}
        </div>
        <ul className="project-tech">
          {tech.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <div className="project-links">
          <a 
            href={isDisabled ? "#" : demoLink} 
            target={isDisabled ? "_self" : "_blank"} 
            rel="noreferrer" 
            className="project-link"
            style={isDisabled ? {
              cursor: 'not-allowed',
              filter: 'grayscale(100%)',
              opacity: 0.6,
              pointerEvents: 'none', 
              color: '#999',
              textDecoration: 'line-through'
            } : {}}
          >
            {isDisabled ? "Coming Soon" : "Live Demo"}
          </a>
        </div>
      </div>
      <div className="project-image">
        <div className="project-img-placeholder">
          {typeof image === 'string' && !image.includes('/') ? (
            image 
          ) : (
            <img src={image} alt={title} style={{ width: '100%', borderRadius: '8px' }} />
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">
          <span className="title-number">02.</span> Projects
        </h2>
        <div className="projects-list">
          <ProjectCard 
            title="FOCUS-SPACE"
            description={<>
              FocusSpace is a productivity environment designed to help 
              users to stay organized and focused in one powerful workspace.<br/><br/>
              1 - Task Management<br/>  
              2 - Smart Notepad<br/>  
              3 - Focus Timer 
            </>}
            tech={['React', 'Css', 'JavaScript']}
            image={imageFocusSpace}
            demoLink="https://mohamed-antar-dev.github.io/TIME-MANGEMENT-APP/"
          />

          <ProjectCard 
            title="DIGITAL CARD VISUALIZER"
            description={<>
              A website where you Visualize your card instantly.<br/><br/> 
              Type your details into the form to see a real-time preview of the front and back of your card.
            </>}
            tech={['TypeScript', 'HTML', 'CSS', 'JavaScript', 'Tailwind']}
            image={imageCard}
            reverse
            demoLink="https://mohamed-antar-dev.github.io/CREATE-YOUR-CARD/"
          />

          <ProjectCard 
            title="SYSTEM EDUCTION"
            description={<>
              This app is a digital tool that helps schools, teachers, and parents work together. 
              It moves school paperwork online so everyone can see how students are doing in real-time.<br/><br/>
              The Goal: The main goal is to make students more productive. When parents can follow the 
              school day closely, students stay focused and get better results.
            </>}
            tech={['React', 'CSS', 'MySQL', 'Firebase', 'JavaScript']}
            image={commingsoon}
            demoLink="Comon" 
            isDisabled={true}
          />
        </div>
      </div>
    </section>
  );
}