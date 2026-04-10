from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class PatientBase(BaseModel):
    name: str = Field(..., max_length=100)
    age: int = Field(..., gt=0, lt=150)
    gender: str

class PatientCreate(PatientBase):
    symptoms: str = Field(..., min_length=10, description="Patient's symptoms in detail")

class PatientResponse(PatientBase):
    id: int

    class Config:
        from_attributes = True

class DoctorBase(BaseModel):
    name: str
    department: str
    is_available: bool
    image_url: Optional[str] = None

class DoctorResponse(DoctorBase):
    id: int

    class Config:
        from_attributes = True

class AppointmentResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: Optional[int]
    urgency: str
    status: str
    appointment_date: datetime
    clinical_notes: str
    recommendations: Optional[str] = None

    class Config:
        from_attributes = True

class ApprovalRequestResponse(BaseModel):
    id: int
    appointment_id: int
    doctor_id: int
    status: str

    class Config:
        from_attributes = True

class SymptomSubmissionResponse(BaseModel):
    message: str
    patient_id: int
    appointment_id: int
    urgency: str
    assigned_department: Optional[str] = None
    doctor_id: Optional[int] = None
    clinical_notes: str
    recommendations: Optional[str] = None
    status: str
    appointment_date: Optional[datetime] = None

class ApprovalAction(BaseModel):
    action: str # "approved" or "rejected"
    first_aid_instructions: Optional[str] = None
