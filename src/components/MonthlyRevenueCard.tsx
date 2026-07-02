import React from 'react';
import './monthly-revenue-card.css';

export const MonthlyRevenueCard = () => {
  return (
    <div className="revenue-card">
      <div className="revenue-card-header">
        <div className="revenue-card-title">Activity Trend</div>
        <div className="menu-wrapper">
          <input className="menu-toggle" id="revenue-menu-toggle" type="checkbox" />
          <label className="menu-dots" htmlFor="revenue-menu-toggle">
            <span />
            <span />
            <span />
          </label>
          <div className="menu-select">
            <div>View</div>
            <div>Export</div>
            <div>Sync</div>
          </div>
        </div>
      </div>
      <div className="revenue-card-chart">
        <svg className="revenue-linechart" viewBox="0 0 360 120">
          <defs>
            <linearGradient y2={1} x2={0} y1={0} x1={0} id="revLineGradient">
              <stop stopColor="oklch(0.82 0.16 80)" offset="0%" />
              <stop stopColor="oklch(0.80 0.22 145)" offset="100%" />
            </linearGradient>
            <linearGradient y2={1} x2={0} y1={0} x1={0} id="revAreaGradient">
              <stop stopOpacity="0.3" stopColor="oklch(0.82 0.16 80)" offset="0%" />
              <stop stopOpacity={0} stopColor="oklch(0.80 0.22 145)" offset="100%" />
            </linearGradient>
            <filter id="revGlow" height="140%" width="140%" y="-20%" x="-20%">
              <feGaussianBlur result="coloredBlur" stdDeviation={3} />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path fill="url(#revAreaGradient)" d="M15,90 L45,40 L75,60 L105,35 L135,60 L165,80 L195,60 L225,70 L255,40 L285,60 L315,50 L345,70 L345,120 L15,120 Z" />
          <polyline filter="url(#revGlow)" points="15,90 45,40 75,60 105,35 135,60 165,80 195,60 225,70 255,40 285,60 315,50 345,70" strokeWidth={4} stroke="url(#revLineGradient)" fill="none" />
          
          <g className="rev-dot-group">
            <circle fill="oklch(0.82 0.16 80)" r={6} cy={40} cx={45} />
            <g className="rev-tooltip">
              <rect opacity="0.92" fill="oklch(0.16 0.04 285)" rx={8} height={24} width={50} y={10} x={20} />
              <text fontWeight={700} fontSize={10} fill="#fff" textAnchor="middle" y={26} x={45}>Feb: 40</text>
            </g>
          </g>
          
          <g fill="oklch(0.78 0.03 280)" fontSize={10} className="x-labels">
            <text textAnchor="middle" y={115} x={15}>Jan</text>
            <text textAnchor="middle" y={115} x={75}>Mar</text>
            <text textAnchor="middle" y={115} x={135}>May</text>
            <text textAnchor="middle" y={115} x={195}>Jul</text>
            <text textAnchor="middle" y={115} x={255}>Sep</text>
            <text textAnchor="middle" y={115} x={315}>Nov</text>
          </g>
        </svg>
      </div>
      <div className="revenue-legend">
        <div className="revenue-legend-item">
          <span>Average activity across all arcade sessions</span>
        </div>
        <div className="revenue-legend-item">
          <span className="revenue-legend-value">72.4%</span>
          <span className="revenue-legend-change">▲ 12.8%</span>
        </div>
      </div>
    </div>
  );
}

export default MonthlyRevenueCard;
