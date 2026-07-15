# AI Disaster Management System — Project Files (Phases 1-5)

## What's included
- backend/  → FastAPI app (config, database, flood module, earthquake module)
- frontend/ → React + Vite + Tailwind source files (no node_modules — install fresh)

## Setup Instructions

### Backend
```
cd backend
python -m venv venv
venv\Scripts\Activate.ps1        (Windows PowerShell)
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Runs at http://127.0.0.1:8000 — check /docs for Swagger UI.

### Frontend
```
cd frontend
npm install
npm run dev
```
Runs at http://localhost:5173

## Notes
- Both servers must run simultaneously in separate terminals.
- .env file is already included in backend/ with default settings.
- disaster.db (SQLite) will be auto-created on first backend run.
- Tested modules: Dashboard (health check), Flood Prediction (rule-based scoring), Earthquake Dashboard (live USGS feed).
- Placeholder pages exist for: Wildfire, Satellite, Social Media, Resource Allocation, Route Optimization, Chatbot, GIS Map — these come in later phases.
