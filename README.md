 Doctor Appointment Booking System

This is a full-stack web application for booking appointments with doctors, built with FastAPI backend and React frontend.

***

## Features

- User registration and login with JWT authentication
- List doctors and view their specialties
- Book, view, reschedule, and cancel appointments
- Protected API routes with OAuth2 Bearer token
- React frontend with routing, authentication, and conditional UI
- Responsive header showing login state and navigation links
- Persistent login state and logout functionality
- CORS configured backend for frontend-backend communication

***

## Technology Stack

- Backend: FastAPI, SQLAlchemy ORM, MySQL, JWT, OAuth2
- Frontend: React, React Router, Axios
- Styling: Custom CSS (can be enhanced with frameworks)
- Authentication: JWT stored in localStorage, React Context for auth state

***

## Folder Structure

```
backend/
  app/
    main.py
    models.py
    crud.py
    auth.py
    database.py
    initial_data.py
    ...
frontend/
  src/
    components/
      Authentication/
        Login.js
        Register.js
        LogoutButton.js
      Doctors.js
      MyAppointments.js
      Layout/
        Layout.js
        Header.js
    App.js
    index.js
...
```

***

## Setup Instructions

### Backend

1. Install dependencies:  
   ```bash
   pip install fastapi uvicorn sqlalchemy mysql-connector-python python-jose passlib bcrypt python-dotenv
   ```
2. Create a `.env` file with database and JWT settings.
3. Setup MySQL database and user, run `initial_data.py` to seed doctors.
4. Start backend server:  
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend

1. Navigate to frontend folder, install dependencies:  
   ```bash
   npm install
   ```
2. Run frontend dev server:  
   ```bash
   npm start
   ```
3. Access [http://localhost:3000](http://localhost:3000) in your browser.

***

## Usage

- Register a new patient user.
- Login to receive JWT token.
- View doctors list and book appointments.
- View your booked appointments, cancel or reschedule as needed.
- Logout to clear token and protect routes.


***

## Future Improvements

- Deploy backend and frontend to cloud platforms.
- Add better date/time pickers and validation.
- Style frontend with CSS frameworks like Tailwind or Bootstrap.
- Add pagination and search for doctors.
- Implement email notifications for appointments.
- Add admin panel for doctor management.

***

## License

This project is open source and free to use under MIT License.

***

**Enjoy managing your appointments efficiently!**

***

This README captures the essence and functionality of your project. You can customize it further with your personal notes or screenshots as needed.
