import React from 'react';
import './astronaut.css';

interface AstronautProps {
  scale?: number;
}

export const Astronaut = ({ scale = 1 }: AstronautProps) => {
  return (
    <div className="astronaut-container" style={{ transform: `scale(${scale})`, transformOrigin: 'top right' }}>
      <div className="box-of-star1">
        <div className="astro-star star-position1" />
        <div className="astro-star star-position2" />
        <div className="astro-star star-position3" />
        <div className="astro-star star-position4" />
        <div className="astro-star star-position5" />
        <div className="astro-star star-position6" />
        <div className="astro-star star-position7" />
      </div>
      <div className="box-of-star2">
        <div className="astro-star star-position1" />
        <div className="astro-star star-position2" />
        <div className="astro-star star-position3" />
        <div className="astro-star star-position4" />
        <div className="astro-star star-position5" />
        <div className="astro-star star-position6" />
        <div className="astro-star star-position7" />
      </div>
      <div className="box-of-star3">
        <div className="astro-star star-position1" />
        <div className="astro-star star-position2" />
        <div className="astro-star star-position3" />
        <div className="astro-star star-position4" />
        <div className="astro-star star-position5" />
        <div className="astro-star star-position6" />
        <div className="astro-star star-position7" />
      </div>
      <div className="box-of-star4">
        <div className="astro-star star-position1" />
        <div className="astro-star star-position2" />
        <div className="astro-star star-position3" />
        <div className="astro-star star-position4" />
        <div className="astro-star star-position5" />
        <div className="astro-star star-position6" />
        <div className="astro-star star-position7" />
      </div>
      <div className="astronaut">
        <div className="astro-head" />
        <div className="astro-arm astro-arm-left" />
        <div className="astro-arm astro-arm-right" />
        <div className="astro-body">
          <div className="astro-panel" />
        </div>
        <div className="astro-leg astro-leg-left" />
        <div className="astro-leg astro-leg-right" />
        <div className="schoolbag" />
      </div>
    </div>
  );
}

export default Astronaut;
