import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LogoutButton from '../Authentication/LogoutButton';
import './Header.css';

const Header = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    // Listen for localStorage changes (cross-tab logout/login)
    const onStorageChange = () => setIsAuthenticated(!!localStorage.getItem('token'));
    window.addEventListener('storage', onStorageChange);
    return () => window.removeEventListener('storage', onStorageChange);
  }, []);

  // Optional: Update on mount in case token changed outside React flow
  useEffect(() => {
    setIsAuthenticated(!!localStorage.getItem('token'));
  }, []);

  return (
    <header className="app-header">
      <div className="logo">
        <Link to="/">🩺 Doctor Connect</Link>
      </div>
      <nav className="nav-links">
        <Link to="/doctors">View Doctors</Link>
        {!isAuthenticated && <Link to="/login">Login</Link>}
        {!isAuthenticated && <Link to="/register">Register</Link>}
        {isAuthenticated && <Link to="/my-appointments">My Appointments</Link>}
        {isAuthenticated && <LogoutButton />}
      </nav>
    </header>
  );
};

export default Header;
