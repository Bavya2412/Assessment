# AI Clinical Triage System

An end-to-end, AI-powered platform for clinical triage and appointment routing. This system uses multi-agent orchestration and medical knowledge retrieval to provide intelligent patient assessments.

## 📁 Repository Structure

-   [**triage_system/**](./triage_system): The main application directory.
    -   [**backend/**](./triage_system/backend): FastAPI server, LangGraph workflows, and database logic.
    -   [**frontend/**](./triage_system/frontend): React (Vite) application for patients and doctors.
    -   [**docs/**](./triage_system/docs): Comprehensive documentation and API references.

## 🚀 Key Features

-   **Intelligent Symptom Analysis**: Uses GPT-4o-mini to analyze patient distress and symptoms.
-   **Multi-Agent Workflows**: Orchestrated using LangGraph for stateful, reliable processing.
-   **RAG-Enhanced Triage**: Retrieves relevant medical guidelines from ChromaDB to inform decision-making.
-   **Automated Department Routing**: Routes patients to specialized departments (Cardiology, Neurology, etc.).
-   **Doctor Dashboard**: A professional interface for healthcare providers to review and approve triage results.
-   **Patient Portal**: A user-friendly gateway for patients to submit symptoms and track appointments.

## ⏱️ Quick Start (Docker)

1.  **Configure Environment**:
    Create a `.env` file in `triage_system/backend/` and add your OpenAI API key:
    ```env
    OPENAI_API_KEY=your_api_key_here
    ```

2.  **Launch Application**:
    ```bash
    cd triage_system
    docker-compose up --build
    ```

3.  **Access the System**:
    -   Frontend: [http://localhost](http://localhost)
    -   API Documentation: [http://localhost:8000/docs](http://localhost:8000/docs)

## 🛠 Tech Stack

-   **Frontend**: React, TailwindCSS, Framer Motion, Axios.
-   **Backend**: FastAPI, SQLAlchemy (SQLite), Pydantic.
-   **AI Frameworks**: LangGraph, CrewAI, ChromaDB.
-   **LLM**: OpenAI (GPT-4o-mini).

## 📄 Documentation

-   [Architecture Overview](./triage_system/architecture.md)
-   [API Reference](./triage_system/docs/API_REFERENCE.md)
-   [Setup Guide](./triage_system/docs/SETUP_GUIDE.md)
-   [Testing Guide](./triage_system/docs/TESTING.md)

---
Developed as part of the Clinical AI Assessment.
