from pydantic import BaseModel, ConfigDict
from typing import Optional


class DoctorBase(BaseModel):
    name: str
    specialty: str


class DoctorCreate(DoctorBase):
    pass


class DoctorOut(DoctorBase):
    id: int
    model_config = ConfigDict(from_attributes=True)  # ✅ Pydantic v2 syntax


class PatientCreate(BaseModel):
    username: str
    password: str
    full_name: Optional[str] = None


class PatientOut(BaseModel):
    id: int
    username: str
    full_name: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)


class AppointmentCreate(BaseModel):
    doctor_id: int
    date_time: str


class AppointmentOut(BaseModel):
    id: int
    doctor_id: int
    patient_id: int
    date_time: str
    status: str
    model_config = ConfigDict(from_attributes=True)
