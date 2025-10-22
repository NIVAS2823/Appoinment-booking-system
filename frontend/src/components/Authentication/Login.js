// src/components/Authentication/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Form.css';

const Login = () => {
    // CONSOLIDATED STATE: Use one state object to manage the form data
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // The redundant states (email, password) have been removed.

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Dynamically update the 'form' state based on the input's 'name' attribute
        setForm(prevForm => ({ 
            ...prevForm, 
            [name]: value 
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        // Client-side validation
        if (!form.username || !form.password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
            // FormData is used because FastAPI/Flask often expects form-urlencoded data for login
            const formData = new FormData();
            formData.append('username', form.username); // This is the email
            formData.append('password', form.password);
            
            // Send the request with the populated formData
            const res = await axios.post('http://localhost:8000/login', formData);
            
            // Save token to localStorage
            localStorage.setItem('token', res.data.access_token);
            
            // Redirect to Home (or Doctors page)
            navigate('/doctors'); // Redirecting to /doctors is often more useful than /
            
        } catch (err) {
            // Handle specific errors like 401 Unauthorized
            setError(err.response?.data?.detail || 'Login failed. Invalid credentials or server error.');
        }
    };

    return (
        <div className="auth-container">
            <h2>Sign In</h2>
            {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}
            
            <form className="auth-form" onSubmit={handleSubmit}>
                
                <div className="form-group">
                    <label htmlFor="username">Email (Username)</label>
                    <input 
                        type="email" 
                        id="username" 
                        name="username" // <-- CRITICAL: This links the input to the state key
                        value={form.username} // <-- Reads from the correct state
                        onChange={handleChange} // <-- Uses the unified handler
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" // <-- CRITICAL: This links the input to the state key
                        value={form.password} // <-- Reads from the correct state
                        onChange={handleChange} 
                        required 
                    />
                </div>
                
                <button type="submit">Log In</button>
            </form>
            <Link to="/register" className="auth-link">Don't have an account? Register</Link>
        </div>
    );
};

export default Login;