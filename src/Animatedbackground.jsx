import React from 'react';


const PARTICLE_DATA = [
  { id: 1, left: 10, top: 20, delay: 0.5, duration: 8 },
  { id: 2, left: 25, top: 50, delay: 1.2, duration: 12 },
  { id: 3, left: 40, top: 10, delay: 2.0, duration: 6 },
  { id: 4, left: 55, top: 80, delay: 0.1, duration: 15 },
  { id: 5, left: 70, top: 30, delay: 3.5, duration: 10 },
  { id: 6, left: 85, top: 60, delay: 1.8, duration: 7 },
  { id: 7, left: 15, top: 90, delay: 2.5, duration: 14 },
  { id: 8, left: 95, top: 15, delay: 0.8, duration: 9 },
  { id: 9, left: 30, top: 45, delay: 4.2, duration: 11 },
  { id: 10, left: 65, top: 75, delay: 1.5, duration: 13 },
 
];

export default function AnimatedBackground() {
  return (
    <div className="animated-background">
      <div className="particles">
        {PARTICLE_DATA.map((p) => (
          <div 
            key={p.id} 
            className="particle" 
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`
            }}
          />
        ))}
      </div>
      <div className="wave wave1"></div>
      <div className="wave wave2"></div>
      <div className="wave wave3"></div>
    </div>
  );
}