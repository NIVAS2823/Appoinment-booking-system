import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Content.css'; // Import the shared content styling

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [rescheduleId, setRescheduleId] = useState(null);
    const [newDateTime, setNewDateTime] = useState('');
    const token = localStorage.getItem('token');

    // Fetch appointments on load and on success of an operation
    useEffect(() => {
        if (token) {
            axios.get('http://localhost:8000/appointments', {
                headers: { Authorization: `Bearer ${token}` }
            })
                .then(res => setAppointments(res.data))
                .catch(() => setError('Failed to load appointments.'));
        }
    }, [token, success]);

    const cancelAppointment = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
        setError('');
        setSuccess('');
        try {
            await axios.delete(`http://localhost:8000/appointments/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSuccess('Appointment successfully cancelled!');
            // Update state without refetching
            setAppointments(current => current.filter(a => a.id !== id));
        } catch (e) {
            setError(e.response?.data?.detail || 'Cancellation failed.');
        }
    };

    const handleReschedule = (id) => {
        setRescheduleId(id);
        setNewDateTime('');
    };

    const submitReschedule = async (id) => {
        if (!newDateTime.trim()) {
            setError('Please enter a new date and time.');
            return;
        }
        setError('');
        setSuccess('');
        try {
            // Note: The original API usage looks like a query string, assuming it's correct
            await axios.put(`http://localhost:8000/appointments/${id}/reschedule?new_datetime=${encodeURIComponent(newDateTime)}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSuccess('Appointment successfully rescheduled! Refreshing...');
            setRescheduleId(null);
            setNewDateTime('');
            // A simple way to trigger refetch via the useEffect dependency:
            // setSuccess('trigger refetch'); 
            
            // Or update the specific item in state immediately:
            setAppointments(current => current.map(apt => 
                apt.id === id ? { ...apt, date_time: newDateTime, status: 'rescheduled' } : apt
            ));

        } catch (e) {
            setError(e.response?.data?.detail || 'Reschedule failed. Please check date format.');
        }
    };

    if (!token) return <p style={{marginTop: '30px', textAlign: 'center'}}>Please **login** to view your appointments.</p>;

    return (
        <div>
            <h1 className="page-header">My Scheduled Appointments</h1>
            
            {/* Display Messages */}
            {error && <div className="error-message" style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
            {success && <div className="success-message" style={{ color: 'green', marginBottom: '15px' }}>{success}</div>}
            
            {appointments.length === 0 ? (
                <p>You have no upcoming appointments. Go to the <a href="/doctors">View Doctors</a> page to book one!</p>
            ) : (
                <ul className="appointments-list">
                    {appointments.map(apt => (
                        <li key={apt.id} className="appointment-item">
                            <div className="appointment-details">
                                <p className="doctor-name">Doctor ID: {apt.doctor_id}</p>
                                <p>Date & Time: {apt.date_time}</p>
                                <p>Status: <strong style={{ color: apt.status === 'booked' ? 'green' : '#dc3545' }}>{apt.status}</strong></p>
                            </div>
                            
                            {apt.status === 'booked' && (
                                <div className="appointment-actions">
                                    {rescheduleId === apt.id ? (
                                        <div className="reschedule-form">
                                            <input
                                                type="text"
                                                className="reschedule-input"
                                                placeholder="New Date & Time (e.g., 2025-10-25 10:00 AM)"
                                                value={newDateTime}
                                                onChange={e => setNewDateTime(e.target.value)}
                                            />
                                            <button 
                                                className="reschedule-submit-btn" 
                                                onClick={() => submitReschedule(apt.id)}
                                            >
                                                Submit
                                            </button>
                                            <button 
                                                className="reschedule-cancel-btn" 
                                                onClick={() => setRescheduleId(null)}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <button 
                                                className="reschedule-btn" 
                                                onClick={() => handleReschedule(apt.id)}
                                                style={{marginRight: '10px', backgroundColor: '#ffc107', color: '#333'}}
                                            >
                                                Reschedule
                                            </button>
                                            <button 
                                                className="cancel-btn" 
                                                onClick={() => cancelAppointment(apt.id)}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    )}
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MyAppointments;