import React from 'react';

const STATUS_COLORS = {
  Pending: { bg: 'warning', text: 'dark', icon: '🕐' },
  'In Progress': { bg: 'info', text: 'white', icon: '⚡' },
  Completed: { bg: 'success', text: 'white', icon: '✅' },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_COLORS[status] || { bg: 'secondary', text: 'white', icon: '❓' };

  return (
    <span
      className={`badge bg-${config.bg} text-${config.text} status-badge`}
      aria-label={`Status: ${status}`}
    >
      {config.icon} {status}
    </span>
  );
};

export default StatusBadge;
