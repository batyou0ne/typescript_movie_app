# WatchList 🎬

A full-stack movie and TV series tracking application.

## Tech Stack

**Frontend:** React, TypeScript, Vite  
**Backend:** Node.js, Express, TypeScript  
**Database:** PostgreSQL, Prisma  
**External API:** TMDB

## Features

- Search movies and TV series via TMDB
- Add to your personal watchlist
- Mark as watched / unwatched
- Delete from list
- Posters fetched automatically from TMDB

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Fill in your DATABASE_URL in .env
npx prisma migrate dev
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Fill in your VITE_TMDB_API_KEY in .env
npm run dev
```

Backend runs on `http://localhost:3001`  
Frontend runs on `http://localhost:5100`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /movies | Get all movies |
| POST | /movies | Add a new movie |
| PATCH | /movies/:id | Toggle watched status |
| DELETE | /movies/:id | Delete a movie |

## Environment Variables

### Backend `.env`