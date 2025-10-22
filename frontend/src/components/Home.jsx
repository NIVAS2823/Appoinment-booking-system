// src/components/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page-container">
      <section className="hero-section">
        <h1>Your Health, Our Priority.</h1>
        <h2>Book Appointments Seamlessly.</h2>
        <p>
          Find trusted medical professionals, view their availability, and schedule your visit instantly.
        </p>
        
        <div className="action-buttons">
          <Link to="/doctors" className="btn btn-primary">
            Find a Doctor
          </Link>
          <Link to="/register" className="btn btn-secondary">
            Join Today
          </Link>
        </div>
      </section>

      <section className="features-section">
        <h3>Why Choose Doctor Connect?</h3>
        <div className="feature-grid">
          <div className="feature-card">
            <h4>Wide Network</h4>
            <p>Access thousands of certified specialists near you.</p>
          </div>
          <div className="feature-card">
            <h4>Instant Booking</h4>
            <p>View real-time availability and book 24/7.</p>
          </div>
          <div className="feature-card">
            <h4>Secure Records</h4>
            <p>Your appointment history is safe and secure.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;