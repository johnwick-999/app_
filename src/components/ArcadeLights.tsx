import React from 'react';
import './arcade-lights.css';

export const ArcadeLights = () => {
  return (
    <div className="arcade-lights-stage" role="img">
      <svg className="arcade-lights-svg" viewBox="0 0 1200 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="wireGrad" x1={0} x2={1} y1={0} y2={0}>
            <stop offset="0%" stopColor="#1f2326" />
            <stop offset="50%" stopColor="#2f3438" />
            <stop offset="100%" stopColor="#16181a" />
          </linearGradient>
          <radialGradient id="bulbGlow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="0.9" />
            <stop offset="45%" stopColor="white" stopOpacity="0.2" />
            <stop offset="100%" stopColor="white" stopOpacity={0} />
          </radialGradient>
        </defs>
        
        {/* Ambient background spot - Theme Gold */}
        <g transform="translate(600,100)">
          <ellipse className="back-spot" rx={420} ry={60} fill="oklch(0.85 0.16 82)" />
        </g>
        
        <g className="wire-wrap">
          <path d="M40 80 C 160 20, 340 140, 480 80 S 740 30, 1160 85" className="wire-base" stroke="url(#wireGrad)" strokeWidth={10} fill="none" />
        </g>

        {[
          { x: 100, y: 105, h: 36, on: '#ff5a5a', off: '#210808', dur: '2.8s', delay: '0s' },
          { x: 240, y: 143, h: 60, on: 'oklch(0.85 0.16 82)', off: '#1a1405', dur: '2.1s', delay: '0.18s' },
          { x: 380, y: 127, h: 24, on: '#7fe08a', off: '#051408', dur: '3.0s', delay: '0.6s' },
          { x: 540, y: 108, h: 44, on: '#6fb3ff', off: '#050d14', dur: '1.9s', delay: '0.12s' },
          { x: 700, y: 63, h: 18, on: 'oklch(0.72 0.24 12)', off: '#1a0508', dur: '2.4s', delay: '0.45s' },
          { x: 860, y: 110, h: 56, on: '#ffd1a3', off: '#1a0d05', dur: '2.9s', delay: '0.9s' },
          { x: 1040, y: 104, h: 28, on: '#9effb8', off: '#05140a', dur: '2.0s', delay: '0.3s' },
        ].map((L, i) => (
          <g key={i} className="lamp" transform={`translate(${L.x},${L.y})`}>
            <g className="bulb" transform="translate(0,34)">
              <ellipse 
                className="glass" cx={0} cy={-6} rx={28} ry={36} 
                style={{ '--on': L.on, '--off': L.off, '--dur': L.dur, '--delay': L.delay, fill: L.off } as any} 
              />
              <ellipse cx={0} cy={-8} rx={20} ry={28} fill="url(#bulbGlow)" className="glow" />
            </g>
            <line className="hanger" x1={0} y1={-L.h} x2={0} y2={-6} stroke="#0f1214" strokeWidth={4} strokeLinecap="round" />
            <rect className="socket" x={-22} y={-14} width={44} height={18} rx={4} />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default ArcadeLights;
