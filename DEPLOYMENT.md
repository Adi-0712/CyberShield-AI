# CyberShield AI - Production Deployment Guide

This document describes how to deploy the **CyberShield AI** application to production using Vercel (Frontend) and Render (Backend).

## Environment Variables

### Frontend (.env)
Create a `.env` file in the root directory or configure these variables in your deployment dashboard:
- `VITE_API_BASE_URL`: The URL of your deployed backend service.
  - Development default: `http://localhost:8000`
  - Production example: `https://cybershield-backend.onrender.com`

### Backend (.env)
Create a `.env` file in the `backend/` directory or configure these variables in your deployment dashboard:
- `PORT`: The port on which the FastAPI application should run (default: `8000`).
- `ENVIRONMENT`: Set to `production`.
- `CORS_ORIGINS`: Comma-separated list of allowed frontend URLs.
  - Development default: `http://localhost:5173,http://127.0.0.1:5173`
  - Production example: `https://cybershield-frontend.vercel.app`

---

## Frontend Deployment (Vercel)

1. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New Project**.
2. Import the root repository.
3. Configure the Project Settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add the Environment Variable:
   - Key: `VITE_API_BASE_URL`
   - Value: `https://your-backend-url.onrender.com`
5. Click **Deploy**.

---

## Backend Deployment (Render)

1. Go to the [Render Dashboard](https://render.com/) and click **New Web Service**.
2. Connect your Git repository.
3. Configure the Web Service:
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `cd backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Under **Advanced Settings**, add Environment Variables:
   - `PORT`: `8000`
   - `ENVIRONMENT`: `production`
   - `CORS_ORIGINS`: `https://your-frontend-url.vercel.app`
5. Click **Deploy Web Service**.

---

## Verifying Deployment Health

To verify that the backend is running and healthy, send a `GET` request to:
`https://your-backend-url.onrender.com/health`

Expected response:
```json
{
  "status": "healthy",
  "service": "CyberShield AI"
}
```
