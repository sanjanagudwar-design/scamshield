# ScamShield

**Check suspicious messages, job offers, UPI requests, and links in India — before you click, pay, accept, share, or forward anything.**

## Live Demo
- **Website (GitHub Pages):** https://sanjanagudwar-design.github.io/scamshield/
- **Repository:** https://github.com/sanjanagudwar-design/scamshield

> **Note:** The live GitHub Pages site runs the full React frontend (with local rule-based preview, in-browser screenshot OCR, EN / हिन्दी / मराठी, and Voice Assistant). To use PostgreSQL Community Reports and optional backend AI explanations, run the Spring Boot backend locally using the setup steps below.

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS v4, React Router, Lucide Icons
- **Backend:** Java 17+, Spring Boot 3.4, Spring Data JPA, REST API
- **Database:** PostgreSQL 16 (stores **only** anonymous, PII-masked community reports)
- **Languages:** English, हिन्दी (Hindi), मराठी (Marathi)
- **Theme:** Light & Dark mode, mobile-first

## Safety Rules Built In
1. **Never opens or visits submitted links** — URL checks are strictly text-only (`UrlAnalyzer.java`).
2. **Never calls anything "100% safe"** — lowest tier is *"No red flags found"* with a caution reminder.
3. **Never saves checked messages by default** — `POST /api/check` is completely stateless.
4. **Masks personal details automatically** — `PiiMasker.java` masks Indian phone numbers, bank account numbers, card numbers, OTP/PIN codes, and UPI IDs before sending text to an AI provider or saving a community report.
5. **Deterministic rules score (0–100)** — the score comes from transparent rules, never from an AI model. The app still works cleanly if the AI is unavailable.
6. **Backend-only API keys** — AI credentials are read strictly from environment variables on the server.

## Project Structure
```text
scamshield/
├── backend/                  # Spring Boot REST API + Rules engine + JUnit 5 tests
├── frontend/                 # React + Vite + Tailwind CSS UI
├── docker-compose.yml        # Local PostgreSQL 16 container
└── README.md
```

## Setup Instructions

### Prerequisites
- **JDK 17 or 21** (`java -version`)
- **Maven 3.9+** (`mvn -version`)
- **Node.js 18+** (`node -v`)
- **PostgreSQL 16** (or Docker Desktop for `docker-compose.yml`)

### 1. Start PostgreSQL (for Community Reports)
```bash
docker compose up -d
```

### 2. Configure Backend Environment Variables (Optional AI)
```bash
# Optional: enable simple AI explanations (backend only)
export SCAMSHIELD_AI_PROVIDER=gemini        # or "openai"
export SCAMSHIELD_AI_API_KEY=your_key_here
export SCAMSHIELD_AI_MODEL=gemini-2.0-flash

# Optional: override PostgreSQL credentials
export DATABASE_URL=jdbc:postgresql://localhost:5432/scamshield
export DATABASE_USERNAME=scamshield
export DATABASE_PASSWORD=scamshield_dev_password
```

### 3. Run Unit Tests & Start Backend
```bash
cd backend
mvn test
mvn spring-boot:run
```
API runs at `http://localhost:8080`.

### 4. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
*(On Windows PowerShell if `npm.ps1` is blocked, use `npm.cmd`.)*
Open `http://localhost:5173`.

## API Endpoints
| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | Service status & whether AI is configured |
| `POST` | `/api/check` | Stateless check returning score (0–100), risk level, highlights, next steps, and optional AI explanation |
| `GET` | `/api/reports` | List anonymized community scam reports (`?riskLevel=HIGH\|MEDIUM`) |
| `POST` | `/api/reports` | Save an anonymous, server-masked community scam report |

## Screenshots
<!-- Replace placeholders below with real screenshots -->
| Home Page (Light / Dark) | Result Page with Highlights |
|---|---|
| `![Home Page](./docs/screenshots/home.png)` | `![Result Page](./docs/screenshots/result.png)` |

| Community Scam Reports | Help Page (1930 & cybercrime.gov.in) |
|---|---|
| `![Community Reports](./docs/screenshots/reports.png)` | `![Help Page](./docs/screenshots/help.png)` |

## Official Cyber Fraud Help in India
- **Helpline:** Call **1930** immediately for financial cyber fraud.
- **Portal:** Report online at [cybercrime.gov.in](https://cybercrime.gov.in).
