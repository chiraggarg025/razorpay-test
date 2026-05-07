# Site Builder Admin

This project contains a React admin frontend and a FastAPI backend for CRUD operations on Sites and Pages.

## Backend

1. Navigate to `backend/`
2. Install dependencies:
   ```bash
   python -m pip install -r backend/requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn backend.app.main:app --reload
   ```

The backend will run on `http://localhost:8000`.

## Frontend

1. Navigate to `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`.

## Features

- Site CRUD
- Page CRUD per site
- Page block editor with heading, text, image, and button blocks
- Template gallery for quick page creation
