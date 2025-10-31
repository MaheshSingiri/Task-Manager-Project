# Task Tracker (Backend + Frontend)

## Overview
Minimal full-stack Task Tracker with:
- Node.js + Express backend (SQLite via better-sqlite3)
- Vite + React frontend (simple UI to create/list/update tasks and view insights)

## Backend (run in /backend)
1. `cd backend`
2. `npm install`
3. `npm start`
Server runs on port 3000 by default.

## Frontend (run in /frontend)
1. `cd frontend`
2. `npm install`
3. `npm run dev`
Frontend runs on Vite default (5173). Adjust API URL in `src/config.js` if needed.

## Files
- backend/: Express server, routes and SQLite DB (task_tracker.db)
- frontend/: Vite + React UI

## DECLARATION
See DECLARATION.md
