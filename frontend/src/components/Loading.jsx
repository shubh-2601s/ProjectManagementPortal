import React from 'react';

const Loading = ({ message = 'Loading tasks...' }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 loading-container">
      <div className="spinner-container mb-4">
        <div className="spinner-ring"></div>
        <div className="spinner-ring spinner-ring-2"></div>
        <div className="spinner-ring spinner-ring-3"></div>
      </div>
      <p className="loading-text text-muted">{message}</p>
    </div>
  );
};

export default Loading;
