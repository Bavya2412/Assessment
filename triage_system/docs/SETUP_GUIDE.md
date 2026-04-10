# Setup & Installation Guide

Follow these steps to set up the Clinical Triage System on your local environment.

## System Requirements
- **Node.js**: v18 or higher
- **Python**: v3.9 or higher
- **Docker** (Optional, for containerized deployment)
- **OpenAI API Key**: Required for the triage AI logic.

---

## Local Development Setup

### 1. Repository Setup
```bash
git clone <repository-url>
cd triage_system
```

### 2. Backend Configuration
1. Navigate to the backend folder: `cd backend`
2. Create a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate # Windows
   source venv/bin/activate # Linux/macOS
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file in the `backend/` directory:
   ```env
   OPENAI_API_KEY=your_actual_key_here
   DATABASE_URL=sqlite:///./triage.db
   ```
5. Start the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### 3. Frontend Configuration
1. Navigate to the frontend folder: `cd ../frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Docker Quickstart

If you have Docker and Docker Compose installed:

1. Create a `.env` file in the root directory and add your `OPENAI_API_KEY`.
2. Run the build and start command:
   ```bash
   docker-compose up --build
   ```
3. Access the Patient Portal at `http://localhost`.

---

## Troubleshooting

### Port Conflicts
- Ensure port `8000` is free (Backend).
- Ensure port `5173` is free (Frontend Vite).

### AI Errors
- If you receive a 500 error on symptom submission, check your `OPENAI_API_KEY` in the backend `.env`.
- Ensure you have sufficient credits on your OpenAI account.

### RAG/ChromaDB Issues
- The `chroma_db/` folder is created automatically. If you encounter persistence issues, you can safely delete this folder to restart indexing on next launch.
