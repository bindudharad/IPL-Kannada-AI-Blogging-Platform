# IPL Kannada AI Blogging Platform

Production-ready monorepo for an AI-powered IPL Kannada blogging platform with autonomous event-driven article generation, live publishing, notifications, and a mobile-first frontend.

## Stack

- `frontend/`: Next.js 15, Tailwind CSS
- `backend/`: Node.js, Express, Socket.IO, BullMQ
- `MongoDB`: content database
- `Redis`: cache and queue backend
- `Groq + Hugging Face`: AI generation

## Local run

```bash
cd backend && npm install
cd ../frontend && npm install
docker compose up --build
```

URLs:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`
- Health: `http://localhost:8080/health`

## Production deployment

Full deployment runbook: [DEPLOYMENT.md](/C:/Programs/codex/IPL/DEPLOYMENT.md)

Recommended production layout:

- Frontend: Vercel
- Backend API: Render or Railway
- Worker: separate background worker service
- Database: MongoDB Atlas
- CDN: Vercel Edge or Cloudflare

## Security

- Admin routes are API-key protected
- Event ingest routes are API-key protected
- API keys stay in environment variables only
- CORS is restricted through `ALLOWED_ORIGINS`

## Operations

- `/health` root health route is enabled
- structured request logging is enabled
- worker process is separated for queue continuity
- Docker Compose restarts services automatically
