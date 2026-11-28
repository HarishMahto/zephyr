<div align="center">
  <img src="https://img.shields.io/badge/Zephyr-AI%20Air%20Quality%20Assistant-06B6D4?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDJhMTAgMTAgMCAxIDAgMTAgMTBBMTAgMTAgMCAwIDAgMTIgMnoiIGZpbGw9IiMwNkI2RDQiLz48L3N2Zz4=" />

# 🌬️ Zephyr — AI Air Quality Guardian

### *Breathe Smarter. Live Cleaner.*

[![CI](https://github.com/YOUR_USERNAME/zephyr/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/zephyr/actions)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=zephyr-air-quality-assistant&metric=coverage)](https://sonarcloud.io/project/overview?id=zephyr-air-quality-assistant)
[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=zephyr-air-quality-assistant&metric=alert_status)](https://sonarcloud.io/project/overview?id=zephyr-air-quality-assistant)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000?logo=vercel)](https://zephyr-air.vercel.app)

**Live Demo:** [https://zephyr-air.vercel.app](https://zephyr-air.vercel.app)

</div>

---

## 🎯 Chosen Challenge Vertical

**Family & Community Health — Winter Smog & Urban Air Pollution**

Zephyr helps families and communities navigate severe winter smog and urban air pollution by providing:
- Real-time, location-based AQI monitoring
- AI-generated personalized daily routines
- Indoor air quality optimization hacks
- Sustainable transport and lifestyle alternatives
- Clear explanations of health impact for every recommendation

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Zephyr Application                           │
│                                                                 │
│  ┌─────────────────────┐    ┌──────────────────────────────┐   │
│  │   React Frontend    │    │    FastAPI Backend            │   │
│  │   (Vite + TS)       │───▶│    (Python 3.11)             │   │
│  │   Material UI       │    │    Vercel Serverless          │   │
│  │   Framer Motion     │    │                              │   │
│  │   Zustand           │    │  ┌──────────┐ ┌──────────┐  │   │
│  └─────────────────────┘    │  │ Gemini   │ │ AQI Svc  │  │   │
│                             │  │ Service  │ │ WAQI/OM  │  │   │
│  Vercel CDN Edge (Static)   │  └──────────┘ └──────────┘  │   │
│                             └──────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                                        │
                    ┌───────────────────┼───────────────────┐
                    │                   │                   │
           ┌────────▼──────┐  ┌────────▼──────┐  ┌────────▼──────┐
           │ Google Gemini │  │ WAQI API      │  │ Open-Meteo    │
           │ 2.0 Flash     │  │ 11,000 stns   │  │ Forecast API  │
           └───────────────┘  └───────────────┘  └───────────────┘
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Chat** | Multi-turn conversation with Gemini 2.0 Flash — personalized to your city & family |
| 📊 **Live AQI Dashboard** | Real-time PM2.5, PM10, NO₂, O₃ with animated gauge & pollutant breakdown |
| 👨‍👩‍👧 **Family Profiles** | Tailored advice for households with children, elderly, specific commute types |
| 💡 **Smart Tips** | AI-generated daily routines, indoor air hacks, sustainable alternatives |
| 📈 **Impact Metrics** | CO₂ savings and health benefit quantification for each action |
| 🌙 **Dark Mode** | Full dark theme optimized for OLED screens |
| ♿ **Accessible** | WCAG 2.1 AA — keyboard navigation, `aria-live`, screen reader support |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 + Vite | UI framework with fast HMR |
| TypeScript | Type safety across all components |
| Material UI v6 | Component library with custom Zephyr theme |
| Framer Motion | Smooth animations & page transitions |
| Zustand | Lightweight global state management |
| React Type Animation | Typewriter hero subtitle |
| React CountUp | Animated number counters |
| React Router v6 | Client-side routing |
| Axios | HTTP client with interceptors |

### Backend
| Technology | Purpose |
|-----------|---------|
| FastAPI | Async Python API framework |
| Pydantic v2 | Request/response validation |
| Google GenAI SDK | Gemini 2.0 Flash integration |
| httpx | Async HTTP for AQI fetching |
| pydantic-settings | Environment variable management |
| Uvicorn | ASGI server |

### Infrastructure
| Technology | Purpose |
|-----------|---------|
| Vercel | Frontend CDN + Serverless backend |
| GitHub Actions | CI/CD pipeline |
| SonarCloud | Code quality & 95% coverage gate |
| WAQI (aqicn.org) | Real-time AQI data (11,000+ stations) |
| Open-Meteo | Free air quality forecast fallback |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.11+
- Gemini API key ([Get one free](https://aistudio.google.com/app/apikey))
- WAQI token ([Get one free](https://aqicn.org/data-platform/token/))

### 1. Clone & Setup

```bash
git clone https://github.com/YOUR_USERNAME/zephyr.git
cd zephyr
cp .env.example .env
# Fill in your API keys in .env
```

### 2. Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### 4. Run Tests

```bash
# Backend tests (requires 95% coverage)
cd backend
pytest

# Frontend tests with coverage
cd frontend
npm run test:coverage
```

---

## 📁 Project Structure

```
zephyr/
├── frontend/              # React Vite TypeScript app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   │   ├── chat/      # ChatWindow, MessageBubble, TypingIndicator
│   │   │   ├── aqi/       # AQICard, AQIGauge, PollutantList
│   │   │   ├── tips/      # TipCard, TipCarousel, ImpactBadge
│   │   │   ├── profile/   # ProfileSetup, LocationPicker
│   │   │   └── layout/    # Navbar
│   │   ├── pages/         # HomePage, ChatPage, DashboardPage, AboutPage
│   │   ├── store/         # Zustand stores (chat, aqi, profile)
│   │   ├── services/      # API client layer
│   │   ├── theme/         # MUI Zephyr theme
│   │   ├── types/         # TypeScript interfaces
│   │   └── constants/     # AQI thresholds, routes
│   └── package.json
├── backend/               # FastAPI Python app
│   ├── app/
│   │   ├── routers/       # chat, aqi, tips, health endpoints
│   │   ├── services/      # GeminiService, AQIService, PromptBuilder
│   │   ├── schemas/       # Pydantic models
│   │   └── main.py        # FastAPI app entry
│   └── tests/             # Pytest test suite (95%+ coverage)
├── api/                   # Vercel serverless bridge
├── .github/workflows/     # CI/CD pipeline
├── vercel.json            # Deployment config
└── sonar-project.properties
```

---

## 🤖 AI Logic — How Zephyr Works

### Dynamic System Prompt Strategy
Zephyr injects real-time context into every Gemini request:

```
System Prompt = Base Persona + Current AQI Context + User Profile
```

1. **Base Persona** — Zephyr's character, response style, and expertise areas
2. **AQI Context** — City, current AQI value, dominant pollutant, smog severity
3. **User Profile** — Family size, children/elderly, commute type, heating, concerns

### Conversation Memory
- Session-based history (last 20 turns) stored in-memory on backend
- Session ID persisted in browser via Zustand + localStorage
- Each new conversation gets a fresh UUID session

### Tip Generation
- Profile → Structured JSON prompt → Gemini → Parsed Tip[] array
- 6 personalized tips per request, categorized by: morning / indoor / commute / sustainable / health

---

## 🌍 Data Sources & APIs

| API | Usage | Rate Limit |
|-----|-------|------------|
| [WAQI](https://aqicn.org/data-platform/token/) | Real-time AQI (primary) | 1000 req/day free |
| [Open-Meteo](https://open-meteo.com/) | AQI forecast (fallback) | Unlimited free |
| [Google Gemini](https://ai.google.dev) | AI chat & tip generation | 15 req/min free |

AQI data is **cached for 10 minutes** to minimize API calls and improve performance.

---

## ♿ Accessibility

- **WCAG 2.1 AA** compliant
- `role="log"` + `aria-live="polite"` on chat message log
- Screen reader status announcements for AI thinking state
- Full keyboard navigation (Tab, Enter, Esc, Shift+Enter)
- Skip-to-main-content link
- Colour contrast ratio ≥ 4.5:1 for all text
- Semantic HTML (`<main>`, `<nav>`, `<article>`, `<section>`)
- `aria-label` on all icon buttons

---

## 🧪 Testing

| Layer | Framework | Coverage |
|-------|-----------|----------|
| React components | Jest + Testing Library | ≥95% |
| Custom hooks | Jest + renderHook | ≥95% |
| FastAPI endpoints | Pytest + TestClient | ≥95% |
| AI services | Pytest + unittest.mock | ≥95% |

Coverage reports exported as `lcov.info` (frontend) and `coverage.xml` (backend) for SonarCloud.

---

## 📋 Assumptions Made

1. **City-level AQI** — We use city-level AQI rather than hyper-local sensor data, as the latter requires paid APIs
2. **Session storage** — Conversation history is stored in memory (resets on server restart); for production, Redis would be used
3. **English only** — UI and AI responses are in English; i18n is a planned enhancement
4. **Demo data fallback** — If WAQI/Open-Meteo are unreachable, the frontend shows realistic demo data with a warning
5. **Free tier limits** — The app is designed to stay within Gemini's free tier (15 requests/minute) for demo purposes

---

## 🔐 Security

- All API keys stored as environment variables (never in code)
- CORS restricted to production frontend domain
- Input validation via Pydantic v2 (min/max length, enum constraints)
- No user data persisted on server (privacy-first design)
- Rate limiting on AI endpoints via slowapi

---

<div align="center">

Made with 💙 by the Zephyr team · Powered by Google Gemini AI

</div>
