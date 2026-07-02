import React from 'react';
import './pacman-loader.css';

export const PacmanLoader = () => {
  return (
    <div className="pacman-wrapper">
      <main id="pacman-container">
        <div className="pacman-dots">
          {[...Array(8)].map((_, i) => (
            <div key={`dot1-${i}`} className="pacman-dot" />
          ))}
        </div>
        <div className="pacman-dots2">
          {[...Array(8)].map((_, i) => (
            <div key={`dot2-${i}`} className="pacman-dot2" />
          ))}
        </div>
        <div className="pacman-circle" />
      </main>
    </div>
  );
}

export default PacmanLoader;
