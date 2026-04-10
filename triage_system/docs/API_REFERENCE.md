# API Reference Documentation

The Clinical Triage API is built with FastAPI and provides endpoints for symptom submission, appointment management, and doctor workflows.

## Base URL
- **Local Development**: `http://localhost:8000`
- **Docker**: `http://backend:8000` (internal) / `http://localhost:8000` (external)

## Endpoints

### 1. Symptom Submission
Processes patient symptoms using the AI workflow and creates a pending/confirmed appointment.

- **URL**: `/submit-symptoms`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "name": "Jane Doe",
    "age": 28,
    "gender": "Female",
    "symptoms": "Severe chest pain and difficulty breathing for the last 30 minutes."
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Symptoms processed. Waiting for doctor approval.",
    "patient_id": 1,
    "appointment_id": 5,
    "urgency": "Critical",
    "assigned_department": "Cardiology",
    "status": "pending"
  }
  ```

### 2. Doctor Approval
Approves or rejects a pending appointment.

- **URL**: `/doctor-approval/{appointment_id}`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "action": "approved",
    "first_aid_instructions": "Keep the patient calm and monitor vitals until arrival."
  }
  ```
- **Response**:
  ```json
  { "message": "Appointment approved" }
  ```

### 3. Get Appointments
Fetches all appointments.

- **URL**: `/appointments`
- **Method**: `GET`

### 4. Patient History
Fetches history for a specific patient.

- **URL**: `/patient/{patient_id}/appointments`
- **Method**: `GET`

### 5. Pending Approvals
Used by the Doctor Dashboard to list cases requiring manual review.

- **URL**: `/pending-approvals`
- **Method**: `GET`

## Schemas

### Appointment Statuses
- `pending`: Awaiting doctor review.
- `confirmed`: Scheduled and approved.
- `rejected`: Declined by medical staff.

### Urgency Levels
- `Low`: Non-urgent, routine care.
- `Medium`: Requires attention within 24-48 hours.
- `High`: Urgent, requires same-day attention.
- `Critical`: Emergency, triggers immediate doctor notification and approval workflow.

---

## Interactive Documentation
FastAPI provides automatic OpenAPI docs:
- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
