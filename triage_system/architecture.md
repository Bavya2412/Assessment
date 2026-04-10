# System Architecture: AI-Assisted Clinical Triage

## Overview

The application comprises three primary tiers:
1. **Frontend (React/Vite)**
2. **Backend (FastAPI)**
3. **AI Pipeline (LangGraph + CrewAI)**

---

## High-Level Architecture

```mermaid
graph TD
    %% Frontend Layer
    subgraph Frontend [React Frontend]
        UI_Portal[Patient Portal]
        UI_Dashboard[Doctor Dashboard]
    end

    %% Backend Layer
    subgraph Backend [FastAPI Backend]
        API_Submit[POST /submit-symptoms]
        API_Approve[POST /doctor-approval]
        API_Appts[GET /appointments]
        DB[(SQLite Database)]
    end

    %% AI Pipeline
    subgraph AI [LangGraph Workflow]
        N_RAG[RAG Retrieval Node]
        N_Analyze[Symptom Analysis Node]
        N_Urgency[Urgency Node]
        N_Route[Specialist Router Node]
        N_Human[Human-in-the-Loop Node]
    end

    %% Database connections
    Backend -->|CRUD| DB

    %% User interactions
    UI_Portal -->|Sends Patient Data| API_Submit
    UI_Dashboard -->|Approves/Rejects| API_Approve
    UI_Portal -->|Fetches Data| API_Appts

    %% Workflow triggers
    API_Submit -->|Triggers| N_RAG
    N_RAG -->|Enriched Context| N_Analyze
    N_Analyze --> N_Urgency
    N_Urgency --> N_Route
    N_Route --> N_Human

    %% Response mapping
    N_Human -.->|Saves Pending Status| DB
    N_Route -.->|Auto-Schedules| DB
```

---

## Detailed LangGraph Workflow

This diagram outlines the specifics of the multi-agent orchestration.

```mermaid
stateDiagram-v2
    [*] --> RetrieveContext: Patient Input
    
    RetrieveContext --> SymptomAnalyzerAgent: Context via ChromaDB RAG
    
    SymptomAnalyzerAgent --> UrgencyEvaluatorAgent: Clinical Output
    
    UrgencyEvaluatorAgent --> RouteDecision: Urgency Classification
    
    state RouteDecision <<choice>>
    RouteDecision --> SpecialistRouterAgent: Low / Medium
    RouteDecision --> PauseForDoctor: Critical
    
    PauseForDoctor --> Dashboard: Needs Approval
    Dashboard --> SpecialistRouterAgent: Doctor Approved
    Dashboard --> [*]: Doctor Rejected
    
    SpecialistRouterAgent --> GenerateAppointment: Maps to DB Doctor
    GenerateAppointment --> [*]: Return Confirmation
```

---

## Database Schema (ERD)

```mermaid
erDiagram
    PATIENTS {
        int id PK
        string name
        int age
        string gender
    }
    DOCTORS {
        int id PK
        string name
        string department
        boolean is_available
    }
    APPOINTMENTS {
        int id PK
        int patient_id FK
        int doctor_id FK
        string urgency
        string status
        string clinical_notes
    }
    APPROVAL_REQUESTS {
        int id PK
        int appointment_id FK
        int doctor_id FK
        string status
    }

    PATIENTS ||--o{ APPOINTMENTS : has
    DOCTORS ||--o{ APPOINTMENTS : takes
    APPOINTMENTS ||--o| APPROVAL_REQUESTS : triggers
```

## Component Mapping
- **UI:** React Context + React Router (Tailwind for styling)
- **API:** RESTful endpoints bound to specific LangGraph state checkpoints.
- **RAG:** LangChain + ChromaDB storing mock pediatric/adult medical guidelines.
- **Agents:** CrewAI using `ChatOpenAI`.
