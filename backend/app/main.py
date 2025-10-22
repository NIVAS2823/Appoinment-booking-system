from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta

from . import models, schemas, crud, auth
from .database import Base, engine, SessionLocal

app = FastAPI(title="Doctor Appointment Booking System")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# -------- Doctor APIs --------
@app.get("/")
def greet():
    return "Welcome Back"

@app.get("/doctors", response_model=list[schemas.DoctorOut])
def list_doctors(db: Session = Depends(get_db)):
    return crud.get_doctors(db)

# -------- Auth APIs --------
@app.post("/register", response_model=schemas.PatientOut)
def register(user: schemas.PatientCreate, db: Session = Depends(get_db)):
    existing = crud.get_user_by_username(db, user.username)
    if existing:
        raise HTTPException(status_code=400, detail="Username already taken")
    return crud.create_user(db, user)

@app.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.get_user_by_username(db, form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    access_token = auth.create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

# -------- Appointment APIs --------
@app.post("/appointments", response_model=schemas.AppointmentOut)
def book_appointment(
    appointment: schemas.AppointmentCreate,
    current_user: models.Patient = Depends(auth.get_current_user_bearer),

    db: Session = Depends(get_db)
):
    result = crud.book_appointment(db, current_user.id, appointment.doctor_id, appointment.date_time)
    if not result:
        raise HTTPException(status_code=400, detail="Slot already booked or invalid")
    return result

@app.get("/appointments", response_model=list[schemas.AppointmentOut])
def view_appointments(
    current_user: models.Patient = Depends(auth.get_current_user_bearer),
    db: Session = Depends(get_db)
):
    return crud.get_patient_appointments(db, current_user.id)

@app.put("/appointments/{appointment_id}/reschedule", response_model=schemas.AppointmentOut)
def reschedule_appointment(
    appointment_id: int,
    new_datetime: str,
    current_user: models.Patient = Depends(auth.get_current_user_bearer),
    db: Session = Depends(get_db)
):
    result = crud.reschedule_appointment(db, appointment_id, current_user.id, new_datetime)
    if not result:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return result

@app.delete("/appointments/{appointment_id}")
def cancel_appointment(
    appointment_id: int,
    current_user: models.Patient = Depends(auth.get_current_user_bearer),
    db: Session = Depends(get_db)
):
    result = crud.cancel_appointment(db, appointment_id, current_user.id)
    if not result:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Appointment cancelled successfully"}
