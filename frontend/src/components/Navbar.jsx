import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">☁️</span>
          CloudBlog
        </Link>

        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            id="nav-dashboard"
          >
            Posts
          </Link>

          {user ? (
            <>
              <Link
                to="/create"
                className={`nav-link ${isActive('/create') ? 'active' : ''}`}
                id="nav-create"
              >
                ✍️ Write
              </Link>
              <button
                className="nav-link"
                onClick={handleLogout}
                id="nav-logout"
              >
                Logout
              </button>
              <span
                className="avatar"
                title={user.name}
                style={{ marginLeft: 4 }}
              >
                {user.name.charAt(0)}
              </span>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`nav-link ${isActive('/login') ? 'active' : ''}`}
                id="nav-login"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary btn-sm"
                id="nav-signup"
              >
                Sign Up
              </Link>
            </>
          )}

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            id="theme-toggle"
            title="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
