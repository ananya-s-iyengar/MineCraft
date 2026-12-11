# MINECRAFT EDU — AI-Powered Educational Gaming Metaverse

> **Tagline:** Learn. Build. Craft. Slay. 🔥

MINECRAFT EDU is a premier, fully responsive, interactive, Gen-Z coded gamified educational web application that fuses modern gaming aesthetics with real-world academic learning, technical skill development, and career preparation.

---

## 🌌 Core Vision & Highlights

Students enter an interactive virtual universe where academic knowledge becomes their superpower.

- **4 Core Academic Worlds (+ 2 Expansion Realms):**
  - **Techverse:** Cyberpunk technological metropolis (Python, Java, C++, DSA, DBMS, Cybersecurity, Cloud, AI).
  - **Trade Empire:** Luxury financial district (Financial Accounting, Costing, Corporate Valuation, Forensic Audit).
  - **Executive City:** Corporate metropolis (Venture Strategy, Marketing, CAC/LTV Unit Economics, Supply Chain).
  - **Data Realm:** Research laboratory (Statistics, Probability, Pandas, Power BI, Machine Learning Models).
  - **Biosphere (Expansion):** Quantum Physics, Genetics, Environmental Systems.
  - **Sovereign (Expansion):** Constitutional Law, Macroeconomics, International Diplomacy.
- **8 Browser-Native Playable Games:**
  1. **Code Combat:** Turn-based RPG combat powered by solving real algorithmic code challenges in Python & JavaScript.
  2. **SQL Escape Room:** Infiltrate databases, filter security tables, and join relational keys to unlock chambers.
  3. **Accounting Detective:** Audit fraudulent balance sheets and restore double-entry journal balance.
  4. **Startup Tycoon:** 12-month turn-based simulation to hire engineers/marketers and reach a $1,000,000 valuation.
  5. **Data Detective:** Interactive scatter & bar chart anomaly detection across telemetry datasets.
  6. **Cyber Defence SOC:** Live SIEM threat triage, DDoS mitigations, SQLi filters, and phishing quarantine.
  7. **Algorithm Arena:** Interactive sorting visualizers (Bubble/QuickSort) and BFS graph pathfinding solvers.
  8. **Marketing Wars:** Multi-channel ad budget optimizer (CAC vs LTV vs ROAS) against competitor AI.
- **5 Socratic AI Companions:**
  - **Kael (The Guardian):** Tactical cybersecurity and systems engineering mentor.
  - **Lyra (The Oracle):** Deep mathematical, statistical, and neural models mentor.
  - **Axel (The Strategist):** Boardroom finance, venture capital, and leadership mentor.
  - **Seraphina (The Scholar):** Active recall, memory palaces, and university exam preparation mentor.
  - **Riven (The Engineer):** Full-stack cloud, distributed systems, and API optimization mentor.
- **Gamification & Progression:**
  - Complete XP & 10-Tier Ranking System: Iron -> Bronze -> Silver -> Gold -> Platinum -> Diamond -> Ascendant -> Legend -> Mythic -> Minecraft Legend.
  - Edu Emeralds (💎) virtual currency for purchasing cosmetics in the Marketplace (outfits, avatar frames, themes, pets).
  - 20 Unlockable Academic Achievements.
  - 4 Discipline-Specific Visual Skill Trees with prerequisites.
- **Academic Workspace:**
  - Study Centre with chapter notes, interactive spaced-repetition flashcards, and a Pomodoro focus timer.
  - Semester Mock Exam Arena with timed tests, detailed explanations, and weak-topic diagnostics.
  - Career Hub with technical interview simulators, verified certificate transcripts, and roadmaps.
  - Creator Studio for user-generated quizzes, coding puzzles, and case studies.

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** React 19 + TypeScript + Vite
- **Styling & UI:** Tailwind CSS, Lucide Icons, Framer Motion
- **Visuals & Canvas:** Procedural Canvas 2D particle galaxy starfield, dynamic orbital maps
- **Analytics:** Recharts (Bar Charts, Scatter Plots, Metrics)
- **Audio:** Custom procedural Web Audio API Synthesizer SFX engine with volume & BGM toggles

### Backend
- **Framework:** Python FastAPI
- **Database & ORM:** SQLAlchemy with SQLite (`aiosqlite`) or PostgreSQL
- **Real-Time:** WebSockets for multiplayer arena coordination and guild chat
- **Authentication:** Secure Bearer JWT token simulation and guest demo passports

---

## 🚀 Quickstart & Local Development

### 1. Prerequisites
- Node.js (v18+)
- Python (v3.10+)

### 2. Frontend Setup
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```
The application will launch at `http://localhost:5173`.

### 3. Backend Setup
```bash
# Navigate to server directory
cd server

# Install Python requirements
pip install -r requirements.txt

# Seed the database with 100+ questions & default profile
python seed.py

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```
Interactive API Swagger Docs will be available at `http://localhost:8000/docs`.

### 4. Docker Deployment
```bash
# Start both frontend & backend containers
docker-compose up --build
```

---

## 🗺️ Website Navigation Routes

| Route | Description |
|---|---|
| `/` | Cinematic Galactic Landing Page |
| `/login` | Cadet Login & Instant Stream Demo Passports |
| `/register` | Cadet Registration Form |
| `/onboarding` | 4-Step Interactive Avatar, Class, Stream & Companion Onboarding |
| `/dashboard` | Command Center with XP progress, streak, daily quests & quick launches |
| `/universe` | Interactive Galactic Star Map with orbital planetary nodes |
| `/worlds` | Academic Worlds Directory |
| `/worlds/:worldId` | Specific Academic World Details (Techverse, Trade Empire, Executive City, Data Realm) |
| `/characters` | 6 Original Character Classes with combat stats, abilities & lore |
| `/companions` | 5 Socratic AI Companions with voice synthesis & subject tutoring |
| `/games` | Arcade Hub for all 8 playable mini-games |
| `/games/code-combat` | Python / JavaScript RPG Battle Game |
| `/games/sql-escape` | Interactive SQL Database Escape Room |
| `/games/accounting-detective` | Forensic Balance Sheet & Double-Entry Audit Game |
| `/games/startup-tycoon` | 12-Month Business Turn-Based Startup Simulation |
| `/games/data-detective` | Telemetry Dataset Scatter Anomaly Investigation |
| `/games/cyber-defence` | Central SOC Dashboard & SIEM Alert Incident Response |
| `/games/algorithm-arena` | Interactive Sorting & BFS Pathfinding Solver |
| `/games/marketing-wars` | Multi-Round Ad Budget Allocator vs Competitor AI |
| `/story` or `/missions` | Main Storyline Campaign vs The Null Order |
| `/arena` | Esports-grade 1v1 Timed Academic Ranked Arena |
| `/study` | Study Centre (Notes, Spaced Repetition Flashcards, Pomodoro Timer) |
| `/exams` | University Semester Mock Examination Simulator |
| `/career` | Technical Interview Simulator, Career Roadmaps & Verified Portfolio |
| `/skill-tree` | Interactive 4-Discipline Visual Skill Matrix |
| `/leaderboard` | Global & Stream Hall of Fame Leaderboard |
| `/guilds` | Study Guilds & Multiplayer Operations |
| `/creator-studio` | User-Generated Content Lab for community challenges |
| `/marketplace` | Virtual Bazaar for cosmetics and themes |
| `/inventory` | Cadet Inventory Management |
| `/achievements` | 20 Unlockable Academic Trophies |
| `/analytics` | Learning Telemetry & Study Time Metrics |
| `/profile` | Public Cadet Profile Card |
| `/settings` | Audio, Reduced Motion & LLM API Key Configuration |
| `/admin` | Administrative Question Bank & Moderation Console |

---

## 🔒 Security & Sandboxing Principles

1. **Client-Side Isolated Execution:** Code Combat and SQL challenges execute inside safe client sandboxes without arbitrary execution on backend servers.
2. **Defensive Cybersecurity Scope:** All cybersecurity exercises operate exclusively within authorized, fictional simulated SOC and SIEM dashboards.
3. **No Real-Money Mechanics:** Marketplace and business simulations operate purely with in-game earned virtual currency (Edu Emeralds 💎). No pay-to-win mechanics.
4. **Transparent AI Guidance:** AI companions utilize Socratic hints to guide conceptual thinking rather than simply generating copy-paste answers.

---

**MINECRAFT EDU — A world where education is not a chore, but an adventure. Learn. Build. Craft. Slay.**
