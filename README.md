# AI Trip Planner

AI Trip Planner combines a FastAPI backend with an AI-powered trip planning workflow and a modern React frontend. The project is designed to be a polished, portfolio-ready demo that collects trip preferences, calls the backend agent to build a plan, and renders a clean itinerary experience.

## Project structure

- **main.py** – FastAPI service that exposes a `/query` endpoint for the planner.
- **agent/** – Agentic workflow utilities used by the backend.
- **frontend/** – Vite + React UI for collecting trip preferences and presenting the generated plan.
- **streamlit_app.py** – Legacy prototype UI (superseded by the React frontend).

## Prerequisites

- Python 3.10+
- Node.js 18+

## Backend setup

```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Frontend setup

```bash
cd frontend
npm install
npm run dev  # starts on http://localhost:5173
```

To change the backend URL, set `VITE_API_BASE_URL` in `frontend/.env` (defaults to `http://localhost:8000`).

## Usage

1. Start the backend server.
2. Start the frontend dev server.
3. Open http://localhost:5173 and fill in the trip form.
4. Click **Generate my plan** to see a structured itinerary with key details and a sidebar of generated insights.

## Notes

- CORS is enabled in the FastAPI app, so the React frontend can call the API during local development.
- The React UI is built with modular, reusable components to make further customization straightforward.
