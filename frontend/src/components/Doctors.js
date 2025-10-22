import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Content.css'; // Import the shared content styling

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [appointment, setAppointment] = useState({ doctor_id: '', date_time: '' });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [isBookingOpen, setIsBookingOpen] = useState(false); // State for the booking form
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get('http://localhost:8000/doctors')
            .then(res => setDoctors(res.data))
            .catch(() => setError('Failed to load doctors'));
    }, []);

    const handleChange = (e) => {
        setAppointment({ ...appointment, [e.target.name]: e.target.value });
    };
    
    // Function to open the booking form and pre-select the doctor
    const handleBookClick = (doctorId) => {
        if (!token) {
             setError('Please log in to book an appointment.');
             return;
        }
        setAppointment({ doctor_id: doctorId, date_time: '' });
        setIsBookingOpen(true);
        setSuccess('');
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await axios.post('http://localhost:8000/appointments', appointment, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSuccess('Appointment booked successfully!');
            setAppointment({ doctor_id: '', date_time: '' });
            setIsBookingOpen(false); // Close the form on success
        } catch (err) {
            // Check for specific error message if available
            setError(err.response?.data?.detail || 'Booking failed. Check your login status or time format.');
        }
    };

    // Helper to get the name of the doctor currently selected in the form
    const currentDoctor = doctors.find(doc => doc.id === appointment.doctor_id)?.name || 'N/A';
    
    return (
        <div>
            <h1 className="page-header">Available Doctors</h1>
            
            {/* Display Messages */}
            {error && <div className="error-message" style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
            {success && <div className="success-message" style={{ color: 'green', marginBottom: '15px' }}>{success}</div>}

            {/* Doctor Grid */}
            <div className="doctors-grid">
                {doctors.length > 0 ? doctors.map(doc => (
                    <div key={doc.id} className="doctor-card">
                        <h3>Dr. {doc.name}</h3>
                        <p className="specialty">{doc.specialty}</p>
                        {/* Assuming doc has a location/info field */}
                        <p>{doc.info || "Experienced in their field."}</p>
                        <button onClick={() => handleBookClick(doc.id)}>
                            Book Appointment
                        </button>
                    </div>
                )) : <p>No doctors found.</p>}
            </div>

            {/* Booking Form (Conditional Render) */}
            {isBookingOpen && token && (
                <div className="booking-modal-overlay"> {/* Add styling for a modal/overlay effect */}
                    <div className="booking-form-card">
                        <button className="close-btn" onClick={() => setIsBookingOpen(false)}>X</button>
                        <h3 className="form-header">Book Appointment with Dr. {currentDoctor}</h3>
                        
                        <form onSubmit={handleSubmit} className="auth-form" style={{maxWidth: '100%', margin: '0'}}>
                            {/* Doctor Select field hidden if pre-selected, visible if not */}
                            {!appointment.doctor_id && (
                                <div className="form-group">
                                    <label htmlFor="doctor_id">Choose Doctor:</label>
                                    <select 
                                        name="doctor_id" 
                                        value={appointment.doctor_id} 
                                        onChange={handleChange} 
                                        required
                                    >
                                        <option value="">Select Doctor</option>
                                        {doctors.map(doc => (
                                            <option key={doc.id} value={doc.id}>{doc.name} ({doc.specialty})</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="form-group">
                                <label htmlFor="date_time">Date & Time (YYYY-MM-DD HH:MM AM/PM):</label>
                                <input 
                                    type="text" 
                                    name="date_time" 
                                    value={appointment.date_time} 
                                    onChange={handleChange} 
                                    placeholder="e.g., 2025-10-25 10:00 AM" 
                                    required 
                                />
                            </div>
                            <button type="submit">Confirm Booking</button>
                        </form>
                    </div>
                </div>
            )}

            {!token && <p style={{marginTop: '30px', textAlign: 'center'}}>Please **log in** to view and book appointments.</p>}
        </div>
    );
};

export default Doctors;