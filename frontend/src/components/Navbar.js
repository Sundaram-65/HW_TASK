// components/Navbar.js - Top navigation bar (Tailwind CSS)
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const linkClass = (path) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
      location.pathname === path
        ? 'text-accent2 bg-accent/10'
        : 'text-muted hover:text-white hover:bg-surface2'
    }`;

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 h-16 bg-surface border-b border-border backdrop-blur-md">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <span className="text-2xl text-accent">⬡</span>
        <span className="font-display font-bold text-lg text-white tracking-wide">
          TeacherPortal
        </span>
      </div>

      {/* Links */}
      <div className="flex items-center gap-1">
        {!token ? (
          <>
            <Link to="/login" className={linkClass('/login')}>Login</Link>
            <Link to="/signup" className={linkClass('/signup')}>Signup</Link>
            <Link to="/create-teacher" className={linkClass('/create-teacher')}>Register Teacher</Link>
          </>
        ) : (
          <>
            <Link to="/user-data" className={linkClass('/user-data')}>My Profile</Link>
            <Link to="/teacher-data" className={linkClass('/teacher-data')}>Teacher Data</Link>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all duration-200"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
