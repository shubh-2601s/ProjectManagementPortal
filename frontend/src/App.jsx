import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add" element={<AddTask />} />
              <Route
                path="*"
                element={
                  <div className="container text-center py-5">
                    <h2>404 — Page Not Found</h2>
                    <p className="text-muted">The page you're looking for doesn't exist.</p>
                    <a href="/" className="btn btn-primary-custom mt-3">
                      Go to Dashboard
                    </a>
                  </div>
                }
              />
            </Routes>
          </main>
          <footer className="app-footer py-3 text-center text-muted small">
            <div className="container">
              TaskFlow &copy; {new Date().getFullYear()} — Mini Project Management Portal
            </div>
          </footer>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
