# Testing Documentation

This document outlines the testing strategy, types of tests implemented, and instructions for running them in the Clinical Triage System.

## Testing Strategy

The project employs a multi-layered testing approach to ensure reliability, security, and accuracy of the clinical triage process.

### 1. Unit Testing
- **Backend**: Testing individual helper functions, database models, and utility scripts in isolation.
- **Frontend**: Testing React components and utility functions using Vitest/Jest (Planned).

### 2. Integration Testing
- **API Tests**: Validating the FastAPI endpoints, ensuring that requests to `/submit-symptoms` and `/doctor-approval` behave correctly and interact with the database as expected.
- **Workflow Tests**: Testing the LangGraph workflow orchestration without necessarily calling the actual LLM (using mocks) or with limited API calls.

### 3. End-to-End (E2E) Testing
- Validating the entire flow from symptom submission in the Patient Portal to approval in the Doctor Dashboard.

---

## Running Backend Tests

Tests are located in the `backend/tests/` directory and use `pytest`.

### Prerequisites
Ensure you are in the `backend` directory and have the virtual environment activated:

```bash
cd backend
.\venv\Scripts\activate  # Windows
source venv/bin/activate # Linux/macOS
pip install pytest httpx
```

### Run All Tests
```bash
pytest
```

### Run with Coverage
```bash
pytest --cov=app tests/
```

---

## Current Test Coverage

### API Endpoints (`backend/tests/test_api.py`)
- `test_submit_mild_symptoms`: Verifies that valid symptom submissions return a 200 OK and valid session data.
- `test_missing_symptoms`: Ensures that inputs shorter than the required length are rejected with a 422 error.
- `test_doctor_approval_flow` (Added): Validates the transition of an appointment from 'pending' to 'confirmed' upon doctor approval.
- `test_get_doctors`: Verifies the visibility of available doctors.

---

## Mocking AI Responses
Since the system relies on OpenAI, tests ideally use `unittest.mock` to avoid unnecessary API costs and ensure deterministic results.

Example of mocking the workflow:
```python
@patch('app.main.run_triage_workflow')
def test_mock_workflow(mock_run, client):
    mock_run.return_value = {
        "urgency": "Low",
        "assigned_department": "Cardiology",
        # ... other fields
    }
    # ... test logic
```

## Frontend Testing (Future)
Future iterations will include:
- **Cypress/Playwright**: For full browser automation.
- **React Testing Library**: For component-level validation.
