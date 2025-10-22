// src/components/Layout/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="app-footer">
      <p>&copy; {currentYear} Doctor Connect. All rights reserved.</p>
      <p>Privacy Policy | Terms of Service</p>
    </footer>
  );
};

export default Footer;