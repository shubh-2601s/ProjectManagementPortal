import React from 'react';

const STATUS_CONFIG = {
  Pending: { bg: 'warning', text: 'dark', label: 'Pending' },
  'In Progress': { bg: 'info', text: 'white', label: 'In Progress' },
  Completed: { bg: 'success', text: 'white', label: 'Completed' },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || { bg: 'secondary', text: 'white', label: status };

  return (
    <span
      className={`badge bg-${config.bg} text-${config.text} status-badge`}
      aria-label={`Status: ${status}`}
    >
      {config.label}
    </span>
  );
};

export default StatusBadge;
