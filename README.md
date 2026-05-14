````md
# Performance Scoring Engine

A full-stack performance scoring system built using Node.js, Express, MySQL, React, and TypeScript.

## Features

- REST API using Express.js
- MySQL database integration
- React + TypeScript frontend
- Score submission endpoint
- JSON-based API communication

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL

### Frontend
- React
- TypeScript
- Vite

## Installation

### Backend

```bash
npm install
npm start
````

Server runs on:

```text
http://localhost:5000
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Example

### POST `/api/score/award`

```json
{
  "user_id": 1,
  "activity_type": "CODING_EXERCISE",
  "performance_percentage": 80
}
```

## Author

Praneetha

