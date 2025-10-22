from sqlalchemy.orm import Session
from . import models, schemas
from passlib.context import CryptContext


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# -------- Patients (Users) --------
def get_user_by_username(db: Session, username: str):
    return db.query(models.Patient).filter(models.Patient.username == username).first()


def create_user(db: Session, user: schemas.PatientCreate):
    hashed_pw = pwd_context.hash(user.password)
    db_user = models.Patient(
        username=user.username,
        hashed_password=hashed_pw,
        full_name=user.full_name
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


# -------- Doctors --------
def get_doctors(db: Session):
    return db.query(models.Doctor).all()


def create_doctor(db: Session, doctor: schemas.DoctorCreate):
    db_doc = models.Doctor(name=doctor.name, specialty=doctor.specialty)
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)
    return db_doc


# -------- Appointments --------
def book_appointment(db: Session, patient_id: int, doctor_id: int, date_time: str):
    # Prevent duplicate bookings for same slot
    existing = db.query(models.Appointment).filter(
        models.Appointment.doctor_id == doctor_id,
        models.Appointment.date_time == date_time,
        models.Appointment.status == "booked"
    ).first()
    if existing:
        return None  # slot already taken

    appointment = models.Appointment(
        patient_id=patient_id,
        doctor_id=doctor_id,
        date_time=date_time,
        status="booked"
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment


def get_patient_appointments(db: Session, patient_id: int):
    return db.query(models.Appointment).filter(
        models.Appointment.patient_id == patient_id
    ).all()


def cancel_appointment(db: Session, appointment_id: int, patient_id: int):
    appointment = db.query(models.Appointment).filter(
        models.Appointment.id == appointment_id,
        models.Appointment.patient_id == patient_id
    ).first()
    if appointment:
        appointment.status = "cancelled"
        db.commit()
        return appointment
    return None


def reschedule_appointment(db: Session, appointment_id: int, patient_id: int, new_datetime: str):
    appointment = db.query(models.Appointment).filter(
        models.Appointment.id == appointment_id,
        models.Appointment.patient_id == patient_id
    ).first()
    if appointment:
        appointment.date_time = new_datetime
        db.commit()
        db.refresh(appointment)
        return appointment
    return None
