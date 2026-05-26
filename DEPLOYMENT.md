# Production Deployment Guide

This repository is ready for a production setup with:

- Frontend on Vercel
- Backend API on Render or Railway
- Worker as a separate background service
- MongoDB Atlas for the database
- Redis for cache and BullMQ

## Required environment variables

### Backend

```env
NODE_ENV=production
PORT=8080
CLIENT_URL=https://your-frontend-domain.vercel.app
ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
REDIS_URL=redis://default:<password>@<redis-host>:6379
JWT_SECRET=change-me
ADMIN_API_KEY=strong-admin-key
INGEST_API_KEY=strong-ingest-key
LOG_LEVEL=info
GROQ_API_KEY=your_groq_key
GROQ_MODEL=llama-3.3-70b-versatile
GROQ_FAST_MODEL=llama-3.1-8b-instant
HF_API_KEY=your_huggingface_key
HF_TEXT_MODEL=google/gemma-2-2b-it
HF_NLP_MODEL=google/gemma-2-2b-it
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
```

### Frontend

```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-domain.com/api
NEXT_PUBLIC_WS_URL=https://your-backend-domain.com
```

## Local Docker run

1. Copy env files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local
```

2. Start:

```bash
docker compose up --build
```

3. URLs:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`
- Health: `http://localhost:8080/health`

## Vercel deployment

Frontend config is in [frontend/vercel.json](/C:/Programs/codex/IPL/frontend/vercel.json).

Steps:

1. Push repo to GitHub
2. Import into Vercel
3. Set root directory to `frontend`
4. Add frontend env vars
5. Deploy

## Render deployment

Blueprint config is in [render.yaml](/C:/Programs/codex/IPL/render.yaml).

Steps:

1. Create a new Blueprint from the repo
2. Render creates:
   - backend web service
   - worker service
3. Add backend env vars
4. Attach Redis
5. Use MongoDB Atlas for `MONGODB_URI`
6. Deploy

## Railway deployment

Config is in [backend/railway.json](/C:/Programs/codex/IPL/backend/railway.json).

Recommended setup:

1. Create one Railway service for the backend from `backend/`
2. Create a second service from the same source for the worker
3. Set worker start command to:

```bash
npm run worker
```

4. Add all backend env vars
5. Connect Redis
6. Use MongoDB Atlas connection string

## MongoDB Atlas setup

1. Create an Atlas cluster
2. Create a database user
3. Add network access for your hosting platform
4. Copy the SRV connection string
5. Set it as `MONGODB_URI`

## Security

- `/api/admin/*` is protected by `ADMIN_API_KEY`
- `/api/events/*` is protected by `INGEST_API_KEY`
- Send auth as either:
  - `Authorization: Bearer <key>`
  - `x-api-key: <key>`
- Restrict `ALLOWED_ORIGINS` to your frontend domain

## Worker requirement

AI jobs should run in a separate always-on worker in production.

## Final live URL structure

Example:

- Frontend: `https://ipl-kannada.vercel.app`
- Backend API: `https://ipl-kannada-api.onrender.com`
- Backend health: `https://ipl-kannada-api.onrender.com/health`
- Articles API: `https://ipl-kannada-api.onrender.com/api/articles`
- Team page: `https://ipl-kannada.vercel.app/team/rcb`
- Article page: `https://ipl-kannada.vercel.app/article/<slug>`

## Limitation

No public live URL was created from this workspace because deployment credentials, cloud access, and DNS were not provided.

