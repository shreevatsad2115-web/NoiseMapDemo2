# NoiseMap — Urban Sound Pollution Intelligence System (v3 — Dual Platform)

## Overview
A fully-featured, production-ready urban acoustic intelligence platform serving both individuals (B2C) and businesses/governments (B2B). Single-process architecture — the Express API is embedded directly inside Vite as a plugin middleware. Everything runs on port 5000.

## Architecture
- **Frontend**: React 19, TypeScript, Vite 6 — port 5000
- **API**: Embedded Vite plugin (no separate process, no CORS, no port conflicts)
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin)
- **Map**: Leaflet + react-leaflet with canvas heatmap overlay (OpenStreetMap tiles)
- **Charts**: Recharts (AreaChart, BarChart, LineChart, PieChart, RadarChart)
- **Animation**: Motion (Framer Motion)
- **AI**: Google Gemini API (server-side via proxy endpoints) with intelligent rule-based fallback
- **Icons**: Lucide React
- **Auth**: In-memory user store (localStorage persistence), token-based

## Project Structure
```
index.html              - HTML entry point
server.ts               - Standalone Express server (kept for reference, not used in dev)
src/
  main.tsx              - React entry point
  App.tsx               - All screens, components, API helpers, mode toggle
  index.css             - Global styles + Leaflet dark theme
  context/
    AppContext.tsx       - Global state (user, theme, settings, platformMode, isDemoRunning)
  lib/
    gemini.ts           - Gemini AI client (calls server-side endpoints)
    auth.ts             - Auth API helpers (signup/login/me)
    utils.ts            - cn() utility
  components/
    AuthScreen.tsx      - Login / Create Account with demo button
    ProfileScreen.tsx   - User profile, badges, activity stats
    SettingsScreen.tsx  - Theme toggle, notifications, alert threshold, logout
    IntelligenceDashboard.tsx - B2B dashboard (city, policy, builder, traffic)
vite.config.ts          - Vite config + embedded API plugin (noiseMapApiPlugin)
package.json            - Scripts and dependencies
```

## Platform Modes

### User Mode (B2C)
- Live noise heatmap with real-time dB readings
- Noise safety indicator (Safe / Moderate / Dangerous)
- **Quiet Route Planner** — AI-recommended routes with noise levels and walk times
- **Live Zone Alerts** — Real-time notifications when entering high-noise zones
- **AI suggestions** — "Visit before 9 AM", "Avoid peak hours", etc.
- Recording screen with microphone-based live dB measurement
- Personal analytics and profile

### Intelligence Mode (B2B)
- **City Dashboard** — City-wide avg noise, hotspot count, 24hr trend chart, radar source chart, zone comparison, time-based slider
- **Policy Insights** — AI-generated recommendations (barriers, traffic reduction, curfews, green zones) with priority ratings and expandable detail
- **Builder Mode** — Enter any London address → Noise score (0–100), suitability (Residential/Commercial/Industrial), AI recommendation
- **Traffic Analyzer** — Peak noise hours chart, congestion zone rankings, traffic-noise correlation

### Demo Mode
- "Run Full Demo" button in header and home screen
- Animated progress overlay with 8 sequential steps
- 12-second simulation of realistic platform usage

## API Endpoints (embedded in Vite on port 5000)
- `GET /api/data` — All noise readings + stats
- `POST /api/record` — Record noise reading `{lat, lng, db, username?}`
- `GET /api/predict?lat=&lng=` — Noise prediction + 6-hour forecast
- `POST /api/auth/signup` — Register user `{username, email, password}`
- `POST /api/auth/login` — Login user `{email, password}`
- `GET /api/auth/me` — Get current user (Authorization: Bearer token)
- `POST /api/chat` — AI chatbot `{prompt, history?}` (server-side Gemini)
- `POST /api/insights` — AI insights `{noiseData}` (server-side Gemini)

## Workflow
- **Start application** — `npm run dev` → Vite on port 5000 (includes all API)

## Environment Variables
- `GEMINI_API_KEY` — Optional. Enables Gemini AI chatbot + smart insights. Without it, the app uses rule-based responses and static insights automatically.

## Demo Account
- Email: `demo@noisemap.io`
- Password: `demo1234`
