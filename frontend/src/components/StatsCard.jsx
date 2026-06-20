import React from 'react';
import { useTheme } from '../context/ThemeContext';

const StatsCard = ({ title, count, icon, colorClass, id }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="col-6 col-md-3">
      <div
        id={id}
        className={`stats-card card border-0 shadow-sm h-100 ${isDarkMode ? 'dark-card' : ''}`}
      >
        <div className="card-body d-flex align-items-center gap-3 p-3">
          <div className={`stats-icon ${colorClass}`}>
            <span className="fs-4">{icon}</span>
          </div>
          <div>
            <div className="stats-count fw-bold fs-3 lh-1">{count}</div>
            <div className="stats-label text-muted small mt-1">{title}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
