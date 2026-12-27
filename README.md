<img src="docs/banner.svg" alt="F1 Statistics Analyzer" width="100%">

A full-stack web app for exploring Formula 1 seasons and comparing drivers and teams, with an AI chatbot for questions about the sport.

**[Features](#features)** · **[How it works](#how-it-works)** · **[Run it locally](#run-it-locally)** · **[API](#api)**

## Features

| | |
|---|---|
| **Season browser** | Race calendar, driver standings and constructor standings for each season |
| **Driver comparison** | Points, wins, podiums, average finish and DNFs, with a race-by-race table and chart |
| **Team comparison** | Season metrics, points per race and race results for two constructors |
| **F1 Analyst chatbot** | Answers simple questions from the data on the page and sends the rest to an AI model |

## How it works

```mermaid
flowchart LR
    U[React app] -->|races, drivers, chat| S[Express server]
    U -->|standings, team results| F[Jolpica F1 API]
    S --> F
    S -->|chat questions| A[OpenRouter]
```

- **The API key stays on the server.** The browser never sees it.
- **Fewer AI calls.** The chatbot checks that a question is about F1, tries to answer it from loaded data, and only then asks the model.
- **Caching.** Repeated questions are answered from a cache in the browser and for five minutes on the server.

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19, React Router, Recharts, Vite |
| Backend | Node.js, Express 5 |
| Data | [Jolpica F1 API](https://github.com/jolpica/jolpica-f1) |
| AI | [OpenRouter](https://openrouter.ai) |

## Run it locally

You need Node.js 20.19 or later.

**1. Start the backend**

```bash
cd server
npm install
cp .env.example .env        # then add your OpenRouter key
node --env-file=.env server.js
```

**2. Start the frontend** in a second terminal

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`. The OpenRouter key is only needed for the chatbot.

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/races?season=2024` | Race calendar for a season |
| GET | `/api/f1/:season/drivers/:driver/results.json` | One driver's results |
| GET | `/api/team-comparison?team1=&team2=&season=` | Compare two constructors |
| POST | `/api/chat` | Ask the AI analyst a question |

## Authors

Built by [Shashwat Karn](https://github.com/SHASHWATKARN26) and [Aryan Anand](https://github.com/AryanAnand1978).

See also: [F1 Probability and Statistics](https://github.com/SHASHWATKARN26/F1_PROBABILITY), which applies regression and probability distributions to lap times.
