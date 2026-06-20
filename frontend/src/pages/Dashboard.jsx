import React, { useState, useEffect, useMemo } from 'react';
import { taskService } from '../services/taskService';
import TaskCard from '../components/TaskCard';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import StatsCard from '../components/StatsCard';
import { useTheme } from '../context/ThemeContext';

const STATUS_OPTIONS = ['All', 'Pending', 'In Progress', 'Completed'];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { isDarkMode } = useTheme();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await taskService.getAllTasks();
      setTasks(res.data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleComplete = async (id) => {
    try {
      const res = await taskService.updateTask(id, { status: 'Completed' });
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      setError(err.message || 'Failed to update task.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete task.');
    }
  };

  const stats = useMemo(() => ({
    total:      tasks.length,
    pending:    tasks.filter((t) => t.status === 'Pending').length,
    inProgress: tasks.filter((t) => t.status === 'In Progress').length,
    completed:  tasks.filter((t) => t.status === 'Completed').length,
  }), [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [tasks, statusFilter, searchQuery]);

  const isFiltered = statusFilter !== 'All' || searchQuery !== '';

  return (
    <div className={`dashboard-page ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Page Header */}
      <div className="page-header py-4 mb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col">
              <h1 className="page-title mb-1">Dashboard</h1>
              <p className="page-subtitle mb-0">Manage and track all your tasks in one place</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        {/* Stats */}
        <div className="row g-3 mb-4">
          <StatsCard id="stat-total"      title="Total Tasks"  count={stats.total}      iconKey="total"      colorClass="stats-icon-total" />
          <StatsCard id="stat-pending"    title="Pending"      count={stats.pending}    iconKey="pending"    colorClass="stats-icon-pending" />
          <StatsCard id="stat-inprogress" title="In Progress"  count={stats.inProgress} iconKey="inprogress" colorClass="stats-icon-inprogress" />
          <StatsCard id="stat-completed"  title="Completed"    count={stats.completed}  iconKey="completed"  colorClass="stats-icon-completed" />
        </div>

        {/* Search & Filter */}
        <div className={`filter-bar card border-0 shadow-sm mb-4 p-3 ${isDarkMode ? 'dark-card' : ''}`}>
          <div className="row g-3 align-items-center">
            {/* Search */}
            <div className="col-12 col-md-7">
              <div className="input-group">
                <span className="input-group-text border-end-0 bg-transparent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zm-5.242 1.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z"/>
                  </svg>
                </span>
                <input
                  id="task-search-input"
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by title or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search tasks"
                />
                {searchQuery && (
                  <button
                    className="btn btn-outline-secondary btn-sm px-3"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854z"/>
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Filter */}
            <div className="col-12 col-md-3">
              <select
                id="status-filter-select"
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All Statuses' : s}
                  </option>
                ))}
              </select>
            </div>

            {/* Count */}
            <div className="col-12 col-md-2 text-md-end">
              <span className="results-count">
                {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
              </span>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="alert alert-danger alert-dismissible d-flex align-items-center gap-2 mb-4" role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
            </svg>
            <div className="flex-grow-1">{error}</div>
            <button className="btn-close" onClick={() => setError('')} aria-label="Dismiss" />
          </div>
        )}

        {/* Content */}
        {loading ? (
          <Loading />
        ) : filteredTasks.length === 0 ? (
          <EmptyState filtered={isFiltered} />
        ) : (
          <div className="row g-4" id="tasks-grid">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onComplete={handleComplete}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
