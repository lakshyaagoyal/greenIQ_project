# GreenIQ Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose (optional)

## Option 1: Docker Deployment (Recommended)

### Quick Start

```bash
# Clone the repository
git clone https://github.com/your-org/greeniq.git
cd GreenIQ-main

# Set environment variables
export USER_ACCESS_SECRET="your-secure-secret-key"
export OPENAI_API_KEY="sk-your-openai-api-key"

# Build and start all services
docker-compose up -d --build
```

The application will be available at:
- Frontend: http://localhost
- Backend API: http://localhost:5000

### Stop Services

```bash
docker-compose down
```

## Option 2: Manual Deployment

### Backend

```bash
cd backend

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
npx prisma migrate deploy

# Build and start
npm run build
npm start
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your backend URL

# Build for production
npm run build

# The built files will be in the dist/ directory
# Serve with any static file server (nginx, serve, etc.)
```

## Option 3: Cloud Platform Deployment

### Backend (Render / Railway)

1. Create a new Web Service
2. Set root directory to `backend`
3. Build command: `npm install && npm run build`
4. Start command: `node build/app.js`
5. Add environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `USER_ACCESS_SECRET`: Your JWT secret
   - `OPENAI_API_KEY`: Your OpenAI API key

### Frontend (Vercel / Netlify)

1. Connect your repository
2. Set root directory to `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables:
   - `VITE_API_URL`: Your backend URL + "/v1/"
   - `VITE_API_BASE_URL`: Your backend URL (without trailing slash)

## Database Migrations

```bash
# After making changes to prisma/schema.prisma
cd backend
npx prisma migrate dev --name describe_your_change
npx prisma migrate deploy
```

## Environment Variables Reference

### Backend

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (default: 5000) | No |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `USER_ACCESS_SECRET` | JWT signing secret | Yes |
| `OPENAI_API_KEY` | OpenAI API key for Sathi chatbot | No |

### Frontend

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API base URL | No (uses proxy in dev) |
| `VITE_API_BASE_URL` | Backend base URL (for non-proxied endpoints) | No |
