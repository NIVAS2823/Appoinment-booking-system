import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection

const Register = () => {
    // Consolidated State: Use one state object to manage all form data
    const [form, setForm] = useState({ 
        // Assuming your backend uses 'username' for email
        username: '', 
        password: '', 
        full_name: '' 
    });
    
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate(); // Hook for redirection

    // Removed the redundant: const [name, setName] = useState(''); etc.

    const handleChange = (e) => {
        const { name, value } = e.target;
        
        // Use the name attribute of the input to dynamically update the form state
        setForm(prevForm => ({ 
            ...prevForm, 
            [name]: value 
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        
        // Add client-side validation for empty fields before sending
        if (!form.username || !form.password || !form.full_name) {
            setError('All fields are required.');
            return;
        }

        try {
            // The 'form' state now contains the actual input values
            await axios.post('http://localhost:8000/register', form);
            
            setSuccess('Registration successful! Redirecting to login...');
            
            // Clear form and redirect after a short delay
            setForm({ username: '', password: '', full_name: '' });
            setTimeout(() => {
                navigate('/login');
            }, 1500); 

        } catch (err) {
            // Address the "User already exists" issue if the response detail is available
            const errorMessage = err.response?.data?.detail 
                                 || err.message 
                                 || 'Registration failed. Please try again.';
            setError(errorMessage);
        }
    };

    return (
        <div className="auth-container">
            <h2>Create Account</h2>
            {success && <p style={{ color: 'green' }}>{success}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <form className="auth-form" onSubmit={handleSubmit}>
                
                <div className="form-group">
                    <label htmlFor="full_name">Full Name</label>
                    <input 
                        type="text" 
                        id="full_name"
                        name="full_name" // <-- Must match the state key
                        value={form.full_name} 
                        onChange={handleChange} // <-- Use the unified handler
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="username">Email (Used as Username)</label>
                    <input 
                        type="email" 
                        id="username" // <-- Use 'username' for the state key
                        name="username" // <-- Must match the state key
                        value={form.username} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" // <-- Must match the state key
                        value={form.password} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                
                <button type="submit">Register</button>
            </form>
            <Link to="/login" className="auth-link">Already have an account? Login</Link>
        </div>
    );
};

export default Register;