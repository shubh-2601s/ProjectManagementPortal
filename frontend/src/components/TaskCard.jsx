import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import { useTheme } from '../context/ThemeContext';

const TaskCard = ({ task, onComplete, onDelete }) => {
  const { isDarkMode } = useTheme();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleComplete = async () => {
    if (task.status === 'Completed') return;
    setIsCompleting(true);
    await onComplete(task._id);
    setIsCompleting(false);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(task._id);
    setIsDeleting(false);
  };

  const isCompleted = task.status === 'Completed';

  return (
    <div className={`col-12 col-md-6 col-lg-4`}>
      <div
        className={`task-card card h-100 border-0 shadow-sm ${
          isDarkMode ? 'dark-card' : ''
        } ${isCompleted ? 'task-completed' : ''}`}
      >
        <div className="card-body d-flex flex-column p-4">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-start mb-3">
            <StatusBadge status={task.status} />
            <span className="task-date text-muted small">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                fill="currentColor"
                className="me-1"
                viewBox="0 0 16 16"
              >
                <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
              </svg>
              {formatDate(task.created_at)}
            </span>
          </div>

          {/* Title */}
          <h5 className={`card-title task-title mb-2 ${isCompleted ? 'text-decoration-line-through text-muted' : ''}`}>
            {task.title}
          </h5>

          {/* Description */}
          <p className="card-text task-description text-muted flex-grow-1 mb-4">
            {task.description}
          </p>

          {/* Actions */}
          <div className="d-flex gap-2 mt-auto">
            {/* Complete Button */}
            <button
              id={`complete-btn-${task._id}`}
              className={`btn btn-sm flex-fill ${
                isCompleted ? 'btn-outline-secondary disabled' : 'btn-success-custom'
              }`}
              onClick={handleComplete}
              disabled={isCompleted || isCompleting}
              aria-label={`Mark ${task.title} as completed`}
            >
              {isCompleting ? (
                <span className="spinner-border spinner-border-sm me-1" />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="currentColor"
                  className="me-1"
                  viewBox="0 0 16 16"
                >
                  <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" />
                </svg>
              )}
              {isCompleted ? 'Done' : 'Complete'}
            </button>

            {/* Delete Button */}
            <button
              id={`delete-btn-${task._id}`}
              className="btn btn-sm btn-danger-custom"
              onClick={handleDelete}
              disabled={isDeleting}
              aria-label={`Delete task ${task.title}`}
            >
              {isDeleting ? (
                <span className="spinner-border spinner-border-sm" />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                  <path
                    fillRule="evenodd"
                    d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
