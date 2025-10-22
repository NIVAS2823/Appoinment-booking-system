import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * A component that provides a logout functionality.
 * It removes the stored user token and redirects to the login page.
 */
function LogoutButton() {
  // useNavigate must be called by a component *inside* the <Router>.
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Clear authentication state (e.g., token)
    localStorage.removeItem('token');  
    
    navigate('/login');                 
  };

  return (
    <button 
      onClick={handleLogout}
      // You can add styles or a specific class here
      style={{ padding: '10px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
    >
      Logout
    </button>
  );
}

export default LogoutButton;