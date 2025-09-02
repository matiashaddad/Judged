# Legal Process Backend

A Node.js/Express backend powered by MongoDB (via Mongoose) that exposes REST APIs for legal questions and reference data. 

## Prerequisites
- Node.js 16+ (18+ recommended)
- npm 8+
- MongoDB (local or cloud)

## 1) Clone and install
```bash
# from repo root
cd backend
npm install
```

## 2) Environment variables
Create a `.env` file in `backend`:
```bash
# Server
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

# Database
MONGODB_URI=mongodb://127.0.0.1:27017/crimeDB
```
- `CLIENT_ORIGIN` is allowed by CORS.
- Use your own `MONGODB_URI` if running MongoDB elsewhere.

## 3) Start MongoDB
- Local: ensure `mongod` is running
- Atlas/Remote: ensure your `MONGODB_URI` is reachable

## 4) Load dataset (one-time when using formattedData.json)
This project supports loading the questions dataset from `formattedData.json` into MongoDB.

Start the server and call the loader endpoint:
```bash
# in one terminal
npm run start

# in another terminal
curl -X POST http://localhost:5000/api/questions/load-to-database
```
You should see a success message with a count of inserted questions.

Notes:
- The loader reads `backend/formattedData.json`.

## 5) Run the server (development)
```bash
# run with nodemon (auto-restart)
npm run dev

# or plain node
npm start
```
The server listens on `http://localhost:5000` by default.

## 6) API overview
Base URL: `http://localhost:5000`

- Questions
  - `GET /api/questions` —
    - Full text search: `?q=rights`
    - Filter by step/tags (stepped results): `?step=appear&tags=rights`
    - Filter by steps (top-level): `?steps=arrest,appear`
  - `GET /api/questions/:id` — get a question by `query_key` (e.g., `query_101`)
  - `GET /api/questions/steps/list` — list all steps
  - `GET /api/questions/tags/list` — list all tags
  - `GET /api/questions/stats/overview` — dataset stats
  - `POST /api/questions/load-to-database` — load JSON dataset into MongoDB



## 7) Example requests
```bash
# Text search
curl "http://localhost:5000/api/questions?q=rights"

# Stepped filter with tags (returns stepped entries)
curl "http://localhost:5000/api/questions?step=appear&tags=rights"

# All steps
curl "http://localhost:5000/api/questions/steps/list"

# All tags
curl "http://localhost:5000/api/questions/tags/list"
```






## 8) Project structure (backend)
```
backend/
  server.js                 # Express app (helmet, cors, body-parser)
  models/Question.js        # Mongoose model and text index
  services/
    questionDatabaseService.js  # MongoDB service + loader + filters
    questionDataService.js      # JSON fallback service
  routes/
    questionRoutes.js       # /api/questions
    ... other routes
  controllers/
    questionController.js   # orchestrates services and responses
  database/
    index.js                # connectToDatabase()
  config/
    config.js               # port, env helpers
  formattedData.json        # dataset (JSON)
```



