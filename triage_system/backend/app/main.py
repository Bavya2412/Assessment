from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os

from app import models, schemas, database
from app.workflow import run_triage_workflow
from app.rag import bootstrap_dummy_rag

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Clinical Triage API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    bootstrap_dummy_rag()
    db = database.SessionLocal()
    
    # Doctor avatars from Unsplash
    doctor_images = [
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=250&h=250&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1559839734-2b71f1536783?q=80&w=250&h=250&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=250&h=250&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=250&h=250&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=250&h=250&auto=format&fit=crop"
    ]
    
    if not db.query(models.Doctor).first():
        depts = ["Cardiology", "Neurology", "General Medicine", "Orthopedics", "Dermatology"]
        for i, dept in enumerate(depts):
            image_url = doctor_images[i % len(doctor_images)]
            doc = models.Doctor(name=f"Dr. {dept} Specialist", department=dept, is_available=True, image_url=image_url)
            db.add(doc)
        db.commit()
    db.close()

@app.post("/submit-symptoms", response_model=schemas.SymptomSubmissionResponse)
def submit_symptoms(patient_in: schemas.PatientCreate, db: Session = Depends(database.get_db)):
    # 1. Create Patient
    patient = models.Patient(name=patient_in.name, age=patient_in.age, gender=patient_in.gender)
    db.add(patient)
    db.commit()
    db.refresh(patient)

    # 2. Run LangGraph Workflow
    try:
        wf_result = run_triage_workflow(patient_in.symptoms)
    except Exception as e:
        print(f"Error in workflow: {e}")
        raise HTTPException(status_code=500, detail="AI Workflow Error")
        
    urgency = wf_result.get("urgency", "Medium")
    department = wf_result.get("assigned_department", "General Medicine")
    clinical_notes = wf_result.get("clinical_notes", "No notes generated.")
    recommendations = wf_result.get("recommendations", "")
    
    # 3. Find Doctor
    doctor = db.query(models.Doctor).filter(models.Doctor.department == department).first()
    doctor_id = doctor.id if doctor else None

    # 4. Create Appointment
    is_critical = urgency.lower() == "critical"
    # Even if not critical, the workflow might request approval
    needs_approval = wf_result.get("needs_approval", is_critical)
    
    appointment = models.Appointment(
        patient_id=patient.id,
        doctor_id=doctor_id,
        urgency=urgency,
        status="pending" if needs_approval else "confirmed",
        clinical_notes=clinical_notes,
        recommendations=recommendations
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)

    # 5. Create ApprovalRequest if needed
    if needs_approval and doctor_id:
        req = models.ApprovalRequest(appointment_id=appointment.id, doctor_id=doctor_id, status="pending")
        db.add(req)
        db.commit()
        
    return schemas.SymptomSubmissionResponse(
        message="Symptoms processed successfully." if not needs_approval else "Symptoms processed. Waiting for doctor approval.",
        patient_id=patient.id,
        appointment_id=appointment.id,
        urgency=urgency,
        assigned_department=department,
        doctor_id=doctor_id,
        clinical_notes=clinical_notes,
        recommendations=recommendations,
        status=appointment.status,
        appointment_date=appointment.appointment_date
    )

@app.post("/doctor-approval/{appointment_id}")
def doctor_approval(appointment_id: int, action: schemas.ApprovalAction, db: Session = Depends(database.get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
        
    req = db.query(models.ApprovalRequest).filter(models.ApprovalRequest.appointment_id == appointment_id).first()
    
    if action.action == "approved":
        appt.status = "confirmed"
        if req: req.status = "approved"
    elif action.action == "rejected":
        appt.status = "rejected"
        if req: req.status = "rejected"
    else:
        raise HTTPException(status_code=400, detail="Action must be 'approved' or 'rejected'")
        
    if action.first_aid_instructions:
        appt.recommendations = (appt.recommendations or "") + f"\n\n🩺 Doctor's Instructions:\n{action.first_aid_instructions}"
        
    db.commit()
    return {"message": f"Appointment {action.action}"}

@app.get("/doctors", response_model=List[schemas.DoctorResponse])
def get_doctors(db: Session = Depends(database.get_db)):
    return db.query(models.Doctor).all()

@app.get("/appointments", response_model=List[schemas.AppointmentResponse])
def get_appointments(db: Session = Depends(database.get_db)):
    return db.query(models.Appointment).all()

@app.get("/patient/{patient_id}", response_model=schemas.PatientResponse)
def get_patient(patient_id: int, db: Session = Depends(database.get_db)):
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

@app.get("/patient/{patient_id}/appointments")
def get_patient_appointments(patient_id: int, db: Session = Depends(database.get_db)):
    appointments = db.query(models.Appointment).filter(models.Appointment.patient_id == patient_id).all()
    results = []
    for appt in appointments:
        doc = appt.doctor
        results.append({
            "id": appt.id,
            "urgency": appt.urgency,
            "status": appt.status,
            "appointment_date": appt.appointment_date,
            "clinical_notes": appt.clinical_notes,
            "recommendations": appt.recommendations,
            "doctor": {
                "name": doc.name if doc else "Unassigned",
                "department": doc.department if doc else "N/A",
                "image_url": doc.image_url if doc else None
            }
        })
    return results

@app.get("/appointment/{appointment_id}", response_model=schemas.AppointmentResponse)
def get_appointment(appointment_id: int, db: Session = Depends(database.get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appt

@app.get("/pending-approvals")
def get_pending_approvals(db: Session = Depends(database.get_db)):
    # Returns joined data for dashboard
    reqs = db.query(models.ApprovalRequest).filter(models.ApprovalRequest.status == "pending").all()
    results = []
    for r in reqs:
        appt = r.appointment
        pat = appt.patient
        doc = appt.doctor
        results.append({
            "appointment_id": appt.id,
            "patient_name": pat.name,
            "patient_age": pat.age,
            "urgency": appt.urgency,
            "clinical_notes": appt.clinical_notes,
            "assigned_doctor": doc.name if doc else "None",
            "doctor_image": doc.image_url if doc else None,
            "request_id": r.id
        })
    return results

@app.get("/approved-appointments")
def get_approved_appointments(db: Session = Depends(database.get_db)):
    # Returns joined data for dashboard
    appts = db.query(models.Appointment).filter(models.Appointment.status == "confirmed").order_by(models.Appointment.appointment_date.desc()).all()
    results = []
    for appt in appts:
        pat = appt.patient
        doc = appt.doctor
        results.append({
            "appointment_id": appt.id,
            "patient_name": pat.name if pat else "Unknown",
            "patient_age": pat.age if pat else "Unknown",
            "urgency": appt.urgency,
            "clinical_notes": appt.clinical_notes,
            "recommendations": appt.recommendations,
            "assigned_doctor": doc.name if doc else "None",
            "doctor_image": doc.image_url if doc else None,
            "appointment_date": appt.appointment_date
        })
    return results

@app.post("/rag-upload-documents")
def rag_upload_documents(texts: List[str]):
    from app.rag import initialize_rag
    try:
        initialize_rag(texts)
        return {"message": "Documents uploaded and indexed locally."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/approved-appointments")
def get_approved_appointments(db: Session = Depends(database.get_db)):
    # Returns joined data for dashboard
    appts = db.query(models.Appointment).filter(models.Appointment.status == "confirmed").order_by(models.Appointment.appointment_date.desc()).all()
    results = []
    for appt in appts:
        pat = appt.patient
        doc = appt.doctor
        results.append({
            "appointment_id": appt.id,
            "patient_name": pat.name if pat else "Unknown",
            "patient_age": pat.age if pat else "Unknown",
            "urgency": appt.urgency,
            "clinical_notes": appt.clinical_notes,
            "recommendations": appt.recommendations,
            "assigned_doctor": doc.name if doc else "None",
            "doctor_image": doc.image_url if doc else None,
            "appointment_date": appt.appointment_date
        })
    return results
