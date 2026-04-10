# AI Triage Backend

This is the FastAPI-powered backend for the AI Clinical Triage System. It handles symptom analysis, agent orchestration, and patient data management.

## 📁 Key Components

-   `app/main.py`: The entry point for the FastAPI application.
-   `app/workflow.py`: LangGraph state machine for symptom triage.
-   `app/agents.py`: CrewAI agent definitions for medical analysis.
-   `app/database.py`: Core database setup using SQLAlchemy.
-   `app/models.py`: Database schemas and models.
-   `app/crud.py`: Database operations.

## 🛠 Setup

### Prerequisites
- Python 3.10+
- OpenAI API Key

### Installation

1. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\\Scripts\\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure environment variables:
   Create a `.env` file in this directory:
   ```env
   OPENAI_API_KEY=your_key
   DATABASE_URL=sqlite:///./triage.db
   ```

### Running Locally

```bash
uvicorn app.main:app --reload --port 8000
```

## 🧪 Testing

The backend includes a comprehensive test suite using `pytest`.

```bash
pytest tests/test_api.py
```

## 📡 API Endpoints

-   `POST /patients/register`: Register a new patient.
-   `GET /patients/history/{patient_id}`: Retrieve triage history.
-   `POST /triage/submit`: Main endpoint for symptom submission and AI analysis.
-   `POST /triage/doctor-action`: Endpoint for doctors to approve/reject triage results.
