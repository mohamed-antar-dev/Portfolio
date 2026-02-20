import React, { useState } from 'react';

export default function Navbar({ activeSection, scrollToSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (section) => {
    scrollToSection(section);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-bracket">&lt;</span>
          ANTAR-DEV
          <span className="logo-bracket">/&gt;</span>
        </div>
        
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li 
            className={activeSection === 'home' ? 'active' : ''} 
            onClick={() => handleNavClick('home')}
          >
            Home
          </li>
          <li 
            className={activeSection === 'about' ? 'active' : ''} 
            onClick={() => handleNavClick('about')}
          >
            About
          </li>
          
          <li 
            className={activeSection === 'projects' ? 'active' : ''} 
            onClick={() => handleNavClick('projects')}
          >
            Projects
          </li>
          <li 
            className={activeSection === 'contact' ? 'active' : ''} 
            onClick={() => handleNavClick('contact')}
          >
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}