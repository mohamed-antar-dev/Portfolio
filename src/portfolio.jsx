import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import AnimatedBackground from './AnimatedBackground';
import './fullcss.css';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
      
      const sections = ['home', 'about', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  return (
    <div className="portfolio">
      <AnimatedBackground />
      <Navbar 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
      />
      <Home scrollToSection={scrollToSection} />
      <About />
      <Projects />
      <Contact />
      <ScrollToTop show={showScrollTop} />
      <Footer />
    </div>
  );
}