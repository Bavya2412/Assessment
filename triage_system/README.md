# AI-Assisted Clinical Triage and Appointment Routing System

An intelligent clinical triage platform designed to streamline patient symptom analysis and automate appointment scheduling using AI.

## 🚀 Overview

This system leverages **Multi-Agent Orchestration (LangGraph + CrewAI)** to:
1.  **Analyze Symptoms**: Understand patient distress using LLMs.
2.  **RAG-Powered Guidance**: Retrieve medical guidelines from a vector store (ChromaDB) to enrich analysis.
3.  **Smart Routing**: Assign patients to the correct department (Cardiology, Neurology, etc.).
4.  **Human-in-the-loop**: High-risk cases are flagged for manual doctor approval.

---

## 📖 Documentation

Detailed guides for different aspects of the system:

-   [**Setup Guide**](./docs/SETUP_GUIDE.md): Getting the project running locally or with Docker.
-   [**Testing Documentation**](./docs/TESTING.md): How to run and write tests for the backend.
-   [**API Reference**](./docs/API_REFERENCE.md): Details on endpoints, schemas, and usage.
-   [**Architecture**](./architecture.md): Deep dive into the system design, workflow, and data models.

---

## 🛠 Tech Stack

-   **Frontend**: React (Vite), TailwindCSS, Axios, Framer Motion (for animations).
-   **Backend**: FastAPI, SQLAlchemy (SQLite), Pydantic.
-   **AI/LLM**: CrewAI (Agents), LangGraph (Stateful Workflow), ChromaDB (Vector Search).
-   **Infrastructure**: Docker, Docker Compose.

---

## 🚦 Quick Start

### 1. Environment Configuration
Add your `OPENAI_API_KEY` to `backend/.env`.

### 2. Run with Docker
```bash
docker-compose up --build
```
-   **Patient Portal**: [http://localhost](http://localhost)
-   **API Server**: [http://localhost:8000](http://localhost:8000)

### 3. Manual Startup
Refer to the [Setup Guide](./docs/SETUP_GUIDE.md) for step-by-step local installation.

---

## 🧪 Running Tests

Ensure you are in the `backend` directory with the virtual environment active:

```bash
pytest backend/tests/test_api.py
```
See [Testing Documentation](./docs/TESTING.md) for more details.
