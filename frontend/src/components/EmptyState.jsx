import React from 'react';
import { Link } from 'react-router-dom';

const EmptyState = ({ filtered = false }) => {
  return (
    <div className="empty-state text-center py-5">
      <div className="empty-icon mx-auto mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M5 10.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5zm0-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5zm0-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5zm0-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5z" />
          <path d="M3 0h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H3z" />
        </svg>
      </div>

      <h4 className="empty-title mb-2">
        {filtered ? 'No Matching Tasks' : 'No Tasks Yet'}
      </h4>
      <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>
        {filtered
          ? 'Try adjusting your search query or status filter.'
          : 'Get started by creating your first task.'}
      </p>

      {!filtered && (
        <Link
          id="empty-state-add-btn"
          to="/add"
          className="btn btn-primary-custom px-4 py-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            fill="currentColor"
            className="me-2 mb-1"
            viewBox="0 0 16 16"
          >
            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
          </svg>
          Create First Task
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
