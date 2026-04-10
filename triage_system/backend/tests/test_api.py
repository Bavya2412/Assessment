import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_submit_mild_symptoms():
    response = client.post("/submit-symptoms", json={
        "name": "Mild Patient",
        "age": 25,
        "gender": "Male",
        "symptoms": "I have a mild runny nose and slightly sore throat for a day."
    })
    assert response.status_code == 200
    data = response.json()
    assert "patient_id" in data
    # The exact LLM output might vary depending on API key, but status should be checked.

def test_missing_symptoms():
    response = client.post("/submit-symptoms", json={
        "name": "Invalid Patient",
        "age": 30,
        "gender": "Female",
        "symptoms": "short" # Needs to be min 10 length by schema
    })
    assert response.status_code == 422 # Unprocessable Entity

def test_get_doctors_list():
    response = client.get("/doctors")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0 # Initialized on startup

def test_appointment_retrieval():
    response = client.get("/appointments")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)

def test_approval_flow_logic():
    # 1. Manually create a pending appointment in metadata/db if needed, 
    # but for integration tests we can use the endpoints.
    # We'll fetch pending ones first.
    response = client.get("/pending-approvals")
    assert response.status_code == 200
    pending = response.json()
    
    if len(pending) > 0:
        appt_id = pending[0]["appointment_id"]
        # Approve it
        approve_resp = client.post(f"/doctor-approval/{appt_id}", json={
            "action": "approved",
            "first_aid_instructions": "Take deep breaths."
        })
        assert approve_resp.status_code == 200
        
        # Verify it's no longer in pending
        check_pending = client.get("/pending-approvals")
        new_pending_ids = [p["appointment_id"] for p in check_pending.json()]
        assert appt_id not in new_pending_ids
