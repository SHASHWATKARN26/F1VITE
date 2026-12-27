# F1 Statistics Analyzer

A full-stack web app for exploring Formula 1 seasons and comparing drivers and teams, built with React and Node.js.

Built by [Shashwat Karn](https://github.com/SHASHWATKARN26) and [Aryan Anand](https://github.com/AryanAnand1978).

## Features

- **Season browser:** race calendar, driver standings and constructor standings, by season
- **Driver comparison:** points, wins, podiums, average finish and DNFs for any two drivers, with a race-by-race table and a performance chart
- **Team comparison:** season metrics, points-per-race chart and race-by-race results for two constructors
- **F1 Analyst chatbot:** answers simple stat questions from the loaded standings, and sends analytical questions to a language model through the backend

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19, React Router, Recharts, Vite |
| Backend | Node.js, Express 5 |
| Data | [Jolpica F1 API](https://github.com/jolpica/jolpica-f1) (Ergast-compatible) |
| AI | [OpenRouter](https://openrouter.ai) |

## How it works

The Express server passes race and driver requests to the F1 API and keeps the OpenRouter key out of the browser. Some pages, such as standings and team comparison, call the F1 API directly.

To avoid unnecessary AI calls, the chatbot first checks that a question is about F1, then tries to answer it from data already on the page. Only the remaining questions go to the model. Responses are cached in the browser and for five minutes on the server.

## Run it locally

You need Node.js 20.19 or later.

**1. Start the backend**

```bash
cd server
npm install
cp .env.example .env        # then add your OpenRouter key
node --env-file=.env server.js
```

The server runs on `http://localhost:5000`. The key is only needed for the chatbot.

**2. Start the frontend** in a second terminal

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/races?season=2024` | Race calendar for a season |
| GET | `/api/f1/:season/drivers/:driver/results.json` | One driver's results for a season |
| GET | `/api/team-comparison?team1=&team2=&season=` | Compare two constructors |
| POST | `/api/chat` | Send a question to the AI analyst |

## Project structure

```text
frontend/src/
  components/   pages, analyzers and chatbot
  css/          page styles
  services/     API helper
server/
  server.js     Express API
```

## Related project

[F1 probability and statistics platform](https://github.com/SHASHWATKARN26/F1_PROBABILITY): regression and probability distributions on lap-time data, with a FastAPI backend.
