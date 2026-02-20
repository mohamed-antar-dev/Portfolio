import React from 'react';

export default function ScrollToTop({ show }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button 
      className={`scroll-to-top ${show ? 'show' : ''}`}
      onClick={scrollToTop}
    >
      ↑
    </button>
  );
}