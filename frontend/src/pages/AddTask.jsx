import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskService } from '../services/taskService';
import { useTheme } from '../context/ThemeContext';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];

const AddTask = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required.';
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters.';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required.';
    } else if (formData.description.trim().length < 20) {
      newErrors.description = `Description must be at least 20 characters. (${formData.description.trim().length}/20)`;
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await taskService.createTask(formData);
      setSuccess(true);
      // Redirect to dashboard after 1.5s
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setApiError(err.message || 'Failed to create task. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({ title: '', description: '', status: 'Pending' });
    setErrors({});
    setApiError('');
  };

  return (
    <div className={`add-task-page ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Page Header */}
      <div className="page-header py-4 mb-4">
        <div className="container">
          <h1 className="page-title fw-bold mb-1">Add New Task</h1>
          <p className="text-muted mb-0">Fill in the details to create a new task</p>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            {/* Success Alert */}
            {success && (
              <div className="alert alert-success d-flex align-items-center gap-2 mb-4 animate-fade-in" role="alert">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
                </svg>
                <div>
                  <strong>Task created successfully!</strong> Redirecting to dashboard...
                </div>
              </div>
            )}

            {/* API Error Alert */}
            {apiError && (
              <div className="alert alert-danger d-flex align-items-center gap-2 mb-4" role="alert">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                </svg>
                <div>{apiError}</div>
              </div>
            )}

            {/* Form Card */}
            <div className={`card border-0 shadow form-card ${isDarkMode ? 'dark-card' : ''}`}>
              <div className="card-body p-4 p-md-5">
                <form id="add-task-form" onSubmit={handleSubmit} noValidate>
                  {/* Title Field */}
                  <div className="mb-4">
                    <label htmlFor="task-title" className="form-label fw-semibold">
                      Task Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      id="task-title"
                      name="title"
                      className={`form-control ${isDarkMode ? 'bg-dark text-light border-secondary' : ''} ${
                        errors.title ? 'is-invalid' : formData.title ? 'is-valid' : ''
                      }`}
                      placeholder="e.g., Build Login Page"
                      value={formData.title}
                      onChange={handleChange}
                      maxLength={100}
                      aria-describedby="title-error"
                      autoFocus
                    />
                    {errors.title && (
                      <div id="title-error" className="invalid-feedback">
                        {errors.title}
                      </div>
                    )}
                    <div className="form-text text-end">
                      {formData.title.length}/100
                    </div>
                  </div>

                  {/* Description Field */}
                  <div className="mb-4">
                    <label htmlFor="task-description" className="form-label fw-semibold">
                      Description <span className="text-danger">*</span>
                    </label>
                    <textarea
                      id="task-description"
                      name="description"
                      rows={5}
                      className={`form-control ${isDarkMode ? 'bg-dark text-light border-secondary' : ''} ${
                        errors.description
                          ? 'is-invalid'
                          : formData.description.length >= 20
                          ? 'is-valid'
                          : ''
                      }`}
                      placeholder="Describe the task in detail (minimum 20 characters)..."
                      value={formData.description}
                      onChange={handleChange}
                      aria-describedby="description-error description-help"
                    />
                    {errors.description ? (
                      <div id="description-error" className="invalid-feedback">
                        {errors.description}
                      </div>
                    ) : (
                      <div id="description-help" className="form-text d-flex justify-content-between">
                        <span>Minimum 20 characters required</span>
                        <span
                          className={
                            formData.description.length >= 20 ? 'text-success' : 'text-muted'
                          }
                        >
                          {formData.description.length}/20+
                        </span>
                      </div>
                    )}
                    {/* Character progress bar */}
                    <div className="progress mt-2" style={{ height: '3px' }}>
                      <div
                        className={`progress-bar ${
                          formData.description.length >= 20 ? 'bg-success' : 'bg-warning'
                        }`}
                        style={{
                          width: `${Math.min((formData.description.length / 20) * 100, 100)}%`,
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>

                  {/* Status Field */}
                  <div className="mb-4">
                    <label htmlFor="task-status" className="form-label fw-semibold">
                      Status
                    </label>
                    <select
                      id="task-status"
                      name="status"
                      className={`form-select ${isDarkMode ? 'bg-dark text-light border-secondary' : ''}`}
                      value={formData.status}
                      onChange={handleChange}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex gap-3 pt-2">
                    <button
                      id="submit-task-btn"
                      type="submit"
                      className="btn btn-primary-custom flex-fill py-2 fw-semibold"
                      disabled={submitting || success}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Creating...
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2 mb-1" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
                          </svg>
                          Create Task
                        </>
                      )}
                    </button>
                    <button
                      id="reset-task-btn"
                      type="button"
                      className={`btn btn-outline-secondary flex-fill py-2 ${isDarkMode ? 'text-light border-secondary' : ''}`}
                      onClick={handleReset}
                      disabled={submitting || success}
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Back link */}
            <div className="text-center mt-4">
              <a
                href="/"
                className="text-decoration-none text-muted"
                onClick={(e) => { e.preventDefault(); navigate('/'); }}
              >
                ← Back to Dashboard
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
