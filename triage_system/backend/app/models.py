from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Text, DateTime
import datetime
from sqlalchemy.orm import relationship
from app.database import Base

class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    age = Column(Integer)
    gender = Column(String)

    appointments = relationship("Appointment", back_populates="patient")

class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    department = Column(String, index=True)
    image_url = Column(String, nullable=True)
    is_available = Column(Boolean, default=True)

    appointments = relationship("Appointment", back_populates="doctor")

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=True)
    urgency = Column(String, index=True) # Low, Medium, Critical
    status = Column(String, default="pending") # pending, confirmed, rejected
    appointment_date = Column(DateTime, default=datetime.datetime.utcnow)
    clinical_notes = Column(Text)
    recommendations = Column(Text, nullable=True)

    patient = relationship("Patient", back_populates="appointments")
    doctor = relationship("Doctor", back_populates="appointments")
    approval_request = relationship("ApprovalRequest", back_populates="appointment", uselist=False)

class ApprovalRequest(Base):
    __tablename__ = "approval_requests"

    id = Column(Integer, primary_key=True, index=True)
    appointment_id = Column(Integer, ForeignKey("appointments.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    status = Column(String, default="pending") # pending, approved, rejected

    appointment = relationship("Appointment", back_populates="approval_request")
