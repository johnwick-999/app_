import React from 'react';
import './pill-button.css';

interface PillButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const PillButton = ({ children, onClick }: PillButtonProps) => {
  return (
    <button className="pill-button" onClick={onClick}>
      <div>
        <div>
          <div>{children}</div>
        </div>
      </div>
    </button>
  );
};
