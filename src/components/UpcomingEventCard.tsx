import React from 'react';
import './upcoming-event-card.css';

export const UpcomingEventCard = () => {
  return (
    <div className="black-friday-component">
      <div className="coupon">
        <div className="box"><span>37%</span><span>OFF</span></div>
        <div className="content">
          <h3>
            <span>B</span>
            <span>L</span>
            <span>A</span>
            <span>C</span>
            <span className="end">K </span>
            <span>F</span>
            <span>R</span>
            <span>I</span>
            <span>D</span>
            <span>A</span>
            <span>Y</span>
            <span>🎉</span>
          </h3>
          <p>
            The mega lucky deal is here! <strong>37% OFF</strong> on all coin packs. 
            <a href="/wallet"> Claim Pack</a>
          </p>
        </div>
      </div>
      <div className="timer">
        <div className="item">
          <div className="days">
            <div className="day">
              {[...Array(32)].map((_, i) => (
                <span key={i}>{i.toString().padStart(2, '0')}</span>
              ))}
            </div>
          </div>
          <p>day</p>
        </div>
        <span className="colon">:</span>
        <div className="item">
          <div className="hours">
            <div className="hour">
              {[...Array(25)].map((_, i) => (
                <span key={i}>{i.toString().padStart(2, '0')}</span>
              ))}
            </div>
          </div>
          <p>hour</p>
        </div>
        <span className="colon">:</span>
        <div className="item">
          <div className="minutes">
            <div className="min">
              {[...Array(61)].map((_, i) => (
                <span key={i}>{i.toString().padStart(2, '0')}</span>
              ))}
            </div>
          </div>
          <p>min</p>
        </div>
        <span className="colon">:</span>
        <div className="item">
          <div className="seconds">
            <div className="sec">
              {[...Array(61)].map((_, i) => (
                <span key={i}>{i.toString().padStart(2, '0')}</span>
              ))}
            </div>
          </div>
          <p>sec</p>
        </div>
      </div>
    </div>
  );
}

export default UpcomingEventCard;
