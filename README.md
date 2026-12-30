# Student CRUD Application (MERN)

A deployable student management application with React + Vite, Express, Node.js and MongoDB Atlas.

## Features
- Create, list, update and delete students
- Search by name, email or course
- Server-side validation and duplicate-email handling
- Responsive layout, loading/error messages and delete confirmation
- Helmet, CORS allow-list, JSON body limit and API rate limiting

## Project structure
- `backend/` — Express REST API and Mongoose model
- `frontend/` — React/Vite user interface
- `render.yaml` — Render backend service blueprint
- `vercel.json` — Vercel frontend build configuration

## Run locally
1. Install Node.js LTS and create a MongoDB Atlas database.
2. In `backend/`, run `npm install`, copy `.env.example` to `.env`, and set `MONGODB_URI`.
3. Set `CLIENT_ORIGIN=http://localhost:5173` in `backend/.env`.
4. In a terminal, run `cd backend && npm run dev`.
5. In another terminal, run `cd frontend && npm install`, copy `.env.example` to `.env`, then run `npm run dev`.
6. Open the Vite URL printed in the terminal (normally http://localhost:5173).

## Deployment summary
- Deploy `backend/` as a Render Web Service. Build: `npm install`; Start: `npm start`.
- Add `MONGODB_URI`, `CLIENT_ORIGIN` (your exact Vercel frontend origin), and `NODE_ENV=production` in Render environment variables.
- Deploy `frontend/` to Vercel. Set `VITE_API_URL` to `https://YOUR-RENDER-SERVICE.onrender.com/api`.
- Redeploy the frontend after changing `VITE_API_URL`. Update Render `CLIENT_ORIGIN` to the exact deployed Vercel origin.

See `Student_CRUD_MERN_Deployment_Guide.docx` (provided separately) for the detailed walkthrough.
