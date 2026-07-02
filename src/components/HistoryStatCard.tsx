import React from 'react';
import './history-stat-card.css';

interface HistoryStatCardProps {
  totalWins: number;
  totalBets: number;
}

export const HistoryStatCard = ({ totalWins, totalBets }: HistoryStatCardProps) => {
  const roi = ((totalWins / (totalBets || 1)) * 100).toFixed(1);
  const winRate = ((totalWins / (totalBets || 1)) * 10).toFixed(1); // Mocked win rate logic

  return (
    <div className="stat-card">
      {/* Aurora glow effect */}
      <div className="absolute -top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/5 blur-3xl pointer-events-none" 
           style={{ backgroundColor: 'oklch(0.85 0.16 82 / 5%)' }} />
      
      <div className="stat-card-header">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg" 
               style={{ background: 'oklch(0.85 0.16 82 / 10%)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" strokeWidth="1.5" stroke="oklch(0.85 0.16 82)" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M3 12m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
              <path d="M9 8m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
              <path d="M15 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
              <path d="M4 20l14 0" />
            </svg>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-white">Balance Summary</p>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-tight">Updated live</p>
          </div>
        </div>
        
        <div className="menu-wrapper">
          <input className="menu-toggle" id="history-menu-toggle" type="checkbox" />
          <label className="menu-dots" htmlFor="history-menu-toggle">
            <span />
            <span />
            <span />
          </label>
          <div className="menu-select">
            <div>Weekly</div>
            <div>Monthly</div>
            <div>Yearly</div>
          </div>
        </div>
      </div>

      <div className="flex divide-x divide-white/5 border-y border-white/5 py-4">
        <div className="flex-1 pr-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Wins</p>
          <p className="font-display text-xl font-bold text-white">{totalWins.toLocaleString()}</p>
          <p className="mt-1 text-[10px] font-bold text-[color:var(--win)]">+{roi}% ROI</p>
        </div>
        <div className="flex-1 pl-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">Bets</p>
          <p className="font-display text-xl font-bold text-white">{totalBets.toLocaleString()}</p>
          <p className="mt-1 text-[10px] font-bold text-[color:var(--loss)]">- ACTIVITY</p>
        </div>
      </div>

      <div className="stat-card-chart">
        <svg className="linechart" viewBox="0 0 360 120">
          <defs>
            <linearGradient y2={1} x2={0} y1={0} x1={0} id="goldLineGradient">
              <stop stopColor="oklch(0.90 0.16 92)" offset="0%" />
              <stop stopColor="oklch(0.72 0.18 60)" offset="100%" />
            </linearGradient>
            <linearGradient y2={1} x2={0} y1={0} x1={0} id="goldAreaGradient">
              <stop stopOpacity="0.25" stopColor="oklch(0.85 0.16 82)" offset="0%" />
              <stop stopOpacity={0} stopColor="oklch(0.85 0.16 82)" offset="100%" />
            </linearGradient>
            <filter height="150%" width="150%" y="-25%" x="-25%" id="goldGlow">
              <feGaussianBlur result="coloredBlur" stdDeviation={4} />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path fill="url(#goldAreaGradient)" d="M15,90 L45,40 L75,60 L105,35 L135,60 L165,80 L195,60 L225,70 L255,40 L285,60 L315,50 L345,70 L345,120 L15,120 Z" />
          <polyline filter="url(#goldGlow)" points="15,90 45,40 75,60 105,35 135,60 165,80 195,60 225,70 255,40 285,60 315,50 345,70" strokeWidth={3} stroke="url(#goldLineGradient)" fill="none" />
          
          <g className="dot-group">
            <circle fill="oklch(0.85 0.16 82)" r={4} cy={70} cx={345} />
            <g className="tooltip">
              <rect opacity="0.9" fill="oklch(0.16 0.04 285)" rx={6} height={20} width={40} y={40} x={325} />
              <text fontWeight={700} fontSize={9} fill="#fff" textAnchor="middle" y={53} x={345}>{winRate}%</text>
            </g>
          </g>
        </svg>
      </div>

      <div className="border-t border-white/5 pt-4">
        <button className="w-full rounded-xl border border-gold/30 bg-transparent px-4 py-2 text-xs font-bold text-gold transition-all duration-300 hover:bg-gold hover:text-black"
                style={{ borderColor: 'oklch(0.85 0.16 82 / 30%)', color: 'oklch(0.85 0.16 82)' }}>
          View Full Transaction Report
        </button>
      </div>
    </div>
  );
}

export default HistoryStatCard;
