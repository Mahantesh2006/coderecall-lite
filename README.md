# 🧠 CodeRecall

> **Full-Stack LeetCode Active Recall Engine & Spaced Repetition Second Brain**  
> Automatically capture accepted LeetCode submissions, generate code-specific AI algorithm breakdowns, schedule spaced repetition reviews with the SuperMemo-2 (SM-2) algorithm, and export clean solution files directly to your GitHub repository.

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-code--recall--one.vercel.app-6366f1?style=for-the-badge&logo=vercel&logoColor=white)](https://code-recall-one.vercel.app/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Gemini AI](https://img.shields.io/badge/Google%20Gemini-2.0%20AI-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://aistudio.google.com/)
[![SM-2 Algorithm](https://img.shields.io/badge/Algorithm-SM--2%20Spaced%20Repetition-10B981?style=for-the-badge)](https://en.wikipedia.org/wiki/SuperMemo)

</div>

---

## 📌 Overview

Solving LeetCode problems without a review system triggers the **Forgetting Curve** — you solve a tricky algorithm today, but forget the key intuition within 2 to 3 weeks.

**CodeRecall** turns temporary problem-solving victories into permanent algorithmic mastery:
1. **⚡ Capture**: A lightweight browser extension (Chrome & Firefox Manifest V3) silently captures your accepted LeetCode solution, runtime percentiles, memory, language, and tags the moment you click *Submit*.
2. **🤖 Deconstruct**: Google Gemini 2.0 AI generates a structured, variable-aware breakdown tailored specifically to your solution code (Core Intuition, Brute Force vs. Optimal, Dry-Run Execution Trace, Complexity Bounds, Multi-Language Code, and Edge Cases).
3. **🧠 Retain**: The scientific **SuperMemo-2 (SM-2)** algorithm schedules spaced repetition review intervals ($1\text{d} \to 3\text{d} \to 7\text{d} \to 16\text{d} \to 35\text{d}$) based on your self-rated recall score.
4. **📂 Archive**: CodeRecall automatically formats and commits your solution files into a dedicated `solutions/` folder in your GitHub repository (`solutions/0001-two-sum.cpp` and `solutions/0001-two-sum.md`).

---

## 📸 Key Features & Capabilities

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       CodeRecall Cockpit                                         │
├──────────────────────────────────────┬───────────────────────────────────────────────────────────┤
│ 🌌 3D Algorithm Memory Core          │ 📊 Telemetry Grid & Analytics                             │
│ • Interactive WebGL icosahedron      │ • Problems Solved, Due Today, Retention %, Daily Streak   │
│ • Rotatable pattern mesh nodes       │ • Live SM-2 E-Factor calculations & review counts         │
├──────────────────────────────────────┼───────────────────────────────────────────────────────────┤
│ 📖 Active Recall Review Session      │ 🗂️ Interactive Study Flashcards                          │
│ • Hidden solution until prompt flip  │ • Rapid concept revision with flip animations             │
│ • 1–4 quality rating buttons (SM-2)  │ • Multi-language syntax switcher (C++, Py, TS, Java)      │
│ • Global keyboard hotkeys            │ • Immediate SM-2 queue updates                            │
├──────────────────────────────────────┼───────────────────────────────────────────────────────────┤
│ 🤖 Dual AI Breakdown & AI Tutor      │ 📂 Automated GitHub Synchronization                       │
│ • Intuition, Strategy, Dry-Run Table │ • Zero-padded 4-digit filename formatting                 │
│ • Interactive AI chat per problem    │ • Commits directly to solutions/ folder in your repo       │
│ • Fallback offline synthesizer       │ • Syncs runtime, memory, and solution markdown            │
└──────────────────────────────────────┴───────────────────────────────────────────────────────────┘
```

---

## 🛠️ Detailed Architecture & Data Pipeline

### 🌐 End-to-End System Topology

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                    CodeRecall System Architecture                                       │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                        │
│  ┌───────────────────────────┐    POST /api/leetcode/sync    ┌──────────────────────────────────────┐  │
│  │ 🧩 Browser Extension      ├──────────────────────────────►│ ⚡ Next.js 14 API Gateway            │  │
│  │ (Chrome/Firefox MV3)      │                               │ • /api/leetcode/sync (Ingest)        │  │
│  └───────────────────────────┘                               │ • /api/ai/explain (Gemini AI)        │  │
│                                                              │ • /api/github/sync (Export)          │  │
│  ┌───────────────────────────┐     Fetch Problems & SM-2     │ • /api/problems/[id]/review (SM-2)   │  │
│  │ 🖥️ OLED Web Dashboard     │◄─────────────────────────────►│                                      │  │
│  │ (React 18 + Tailwind)     │                               └──────────┬─────────────────┬─────────┘  │
│  └───────────────────────────┘                                          │                 │            │
│                                                                         │                 │            │
│                                                                         ▼                 ▼            │
│  ┌───────────────────────────┐                               ┌──────────┴──────────┐  ┌───┴──────────┐ │
│  │ 🤖 Google Gemini 2.0 AI   │◄─────────────────────────────►│ 🗄️ Prisma & Postgres │  │ 🐙 GitHub │ │
│  │ (Variable-aware breakdown)│      Structured Prompts       │ (Neon / Supabase)   │  │ (solutions) │ │
│  └───────────────────────────┘                               └─────────────────────┘  └─────────────┘ │
│                                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### 🔀 GitHub Flowchart Diagram

```mermaid
flowchart TD
    classDef client fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc;
    classDef server fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#f8fafc;
    classDef db fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#f8fafc;
    classDef ext fill:#312e81,stroke:#a78bfa,stroke-width:2px,color:#f8fafc;

    subgraph Client["1. Client & Ingestion Layer"]
        A["LeetCode Web Platform"]:::client -->|Submission Accepted| B["Browser Extension MV3<br/>(Chrome & Firefox)"]:::client
        C["OLED Web Dashboard<br/>(React 18 + Tailwind)"]:::client <-->|Fetch Problems & Review| D["Next.js 14 API Gateway"]:::server
    end

    subgraph Gateway["2. Serverless API Processing Layer"]
        B -->|POST /api/leetcode/sync| D
        D <-->|Generate Solution Breakdown| E["Google Gemini 2.0 AI"]:::ext
        D <-->|Commit Solution Files| F["GitHub REST API"]:::ext
    end

    subgraph Storage["3. Persistence & Repetition Engine"]
        D <-->|CRUD & Review Logs| G["Prisma ORM"]:::db
        G <-->|PostgreSQL Database| H[("Neon / Supabase DB")]:::db
        D <-->|SM-2 Calculator| I["SuperMemo-2 Algorithm"]:::server
    end
```

### Data Pipeline Walkthrough:
1. **Submission Interception**: When you submit a problem on LeetCode, `content.js` detects the accepted state and signals `background.js`, which retrieves the full submission code, runtime percentile, memory consumption, and difficulty.
2. **Serverless Validation**: The payload arrives at `/api/leetcode/sync`, where `titleSlug` is validated against the LeetCode GraphQL API to guarantee zero cross-problem payload leaks.
3. **AI Deconstruction**: The problem is enriched via Google Gemini 2.0 API with variable-aware traces, step-by-step logic, edge cases, and time/space complexities (with offline fallback synthesis if offline).
4. **Permanent GitHub Backup**: Solution files are committed directly to your personal GitHub repository formatted with zero-padded 4-digit numbers (e.g., `solutions/0205-isomorphic-strings.cpp` and `solutions/0205-isomorphic-strings.md`).
5. **Spaced Repetition Scheduler**: Completed reviews feed into the SM-2 engine to schedule the next optimal review date.

---

## 🧠 The SuperMemo-2 (SM-2) Spaced Repetition Formula

CodeRecall calculates review schedules using the standard **SuperMemo-2 (SM-2)** algorithm:

$$\text{EF}' = \text{EF} + \left(0.1 - (5 - q) \times \left(0.08 + (5 - q) \times 0.02\right)\right)$$

Where:
- **$q$ (Quality)**: Your self-assessment from $1$ to $4$:
  - $1$ = **Blackout / Failed** (Reset repetition to $0$, Interval $= 1\text{ day}$)
  - $2$ = **Hard** (Repetition continues, slight interval increase)
  - $3$ = **Good** (Standard interval increase: $I(n) = I(n-1) \times \text{EF}$)
  - $4$ = **Easy** (Accelerated interval progression)
- **$\text{EF}$ (Easiness Factor)**: Multiplier representing how easily you recall the algorithm (minimum $\text{EF} = 1.3$, starting default $= 2.5$).
- **$I(n)$ (Interval in Days)**:
  - $I(1) = 1\text{ day}$
  - $I(2) = 6\text{ days}$ (or difficulty-staggered: Easy $3\text{d}$, Medium $5\text{d}$, Hard $7\text{d}$)
  - $I(n) = I(n-1) \times \text{EF}$

---

## 🗺️ Curated DSA Roadmaps & Multi-Approach Review

CodeRecall comes pre-loaded with comprehensive authentic curricula for structured algorithmic preparation:

### 1. Striver's A2Z DSA Sheet (TakeUForward)
- **431 Total Lessons**: 387 algorithmic coding challenges + 44 foundational theory lessons.
- **Dynamic Multi-Approach Solutions**: Every problem features authentic multi-approach coverage:
  - 🔴 **Brute Force**: Exhaustive baseline search with time/space bounds.
  - 🟡 **Better Approach**: Intermediate optimizations (e.g. hash tables, sorting, prefix arrays).
  - 🟢 **Optimal Approach**: Minimal time/space invariants (e.g. Dutch National Flag, Kadane's, Two Pointers, Moore's Voting).
- **Code & Code Explanation Parity**:
  - **Intuition**: The core "aha!" concept behind the approach.
  - **Step-by-Step Algorithm Walkthrough**: Numbered logic breakdown explaining code execution.
  - **Multi-Language Implementation**: Full authentic code in **C++**, **Java**, **Python**, and **TypeScript/JavaScript** with syntax highlighting and one-click copy.
  - **Complexity Breakdown**: Detailed time and space complexity analysis cards.
- **Direct Learning Links**: Direct access to official TakeUForward articles and YouTube video lectures.

### 2. NeetCode 150 & NeetCode 250
- Comprehensive coverage across all essential interview patterns (Two Pointers, Sliding Window, Trees, Graphs, Dynamic Programming, Backtracking).
- Interactive Pattern Clues and SM-2 spaced repetition review queues.

---

## 💻 Tech Stack

| Domain | Technology | Purpose |
|:---|:---|:---|
| **Frontend Framework** | [Next.js 14](https://nextjs.org/) (App Router), React 18, Tailwind CSS | High-performance dashboard, SSR, streaming |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict Mode) | End-to-end type safety across client and server |
| **Theme & Aesthetic** | OLED Pitch Black (`#000000`), Matte Charcoal (`#0a0a0a`), 1px Crisp Borders (`#1a1a1a`) | Minimalist developer dark theme |
| **Database & ORM** | [Prisma](https://www.prisma.io/) + PostgreSQL (Neon / Supabase / Vercel PG) | Persistent problem storage, SM-2 logs, reviews |
| **AI Intelligence** | [Google Gemini 2.0 Flash / Pro](https://aistudio.google.com/) | Structured intuition, execution dry runs, edge cases |
| **3D Graphics** | HTML5 Canvas 2D/3D Math Engine | Interactive zero-gravity icosahedron memory core |
| **Browser Extension** | Manifest V3 (Chrome & Firefox) | Background submission listener & cookie bridge |
| **Version Control** | GitHub REST API | Automated commit and push of solutions |

---

## 📂 Project Structure

```
CodeRecall/
├── extension/                      # Browser Extension (Manifest V3)
│   ├── manifest.json               # Cross-browser extension configuration
│   ├── background.js               # Submission interceptor & API forwarder
│   ├── content.js                  # LeetCode DOM watcher
│   ├── popup.html / popup.js       # Extension UI popup & sync controls
│   └── options.html / options.js   # Extension settings & token storage
├── prisma/
│   └── schema.prisma               # Database schema (Problem, ReviewLog, Tag)
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── api/
│   │   │   ├── ai/explain/         # Gemini explanation generator
│   │   │   ├── github/sync/        # GitHub repository exporter
│   │   │   ├── leetcode/sync/      # Submission ingestion endpoint
│   │   │   └── problems/           # Problem CRUD & SM-2 queries
│   │   ├── activity/               # Solving consistency & heatmap page
│   │   ├── flashcards/             # Interactive flashcards review page
│   │   ├── library/                # Problem catalog with instant filters
│   │   ├── review/                 # SM-2 active recall daily session page
│   │   ├── settings/               # GitHub, LeetCode & AI configuration
│   │   ├── globals.css             # OLED theme tokens & keyframes
│   │   ├── layout.tsx              # Root shell with responsive navigation
│   │   └── page.tsx                # Main dashboard cockpit
│   ├── components/                 # UI Components
│   │   ├── AlgorithmCore3D.tsx     # 3D icosahedron memory core canvas
│   │   ├── DueForReviewPanel.tsx   # Due problems carousel & quick review
│   │   ├── Flashcard.tsx           # Flashcard flip component with SM-2
│   │   ├── PatternKeystones.tsx    # 7 foundational DSA pattern cards
│   │   ├── ProblemDetailDrawer.tsx # Comprehensive dual-pane solver drawer
│   │   ├── ProblemTable.tsx        # High-density data table
│   │   ├── ProgressChart.tsx       # Solve momentum & recall curves
│   │   ├── ReviewCalendar.tsx      # Monthly spaced repetition forecast
│   │   ├── Sidebar.tsx             # Collapsible OLED sidebar + mobile bottom nav
│   │   ├── TelemetryGrid.tsx       # 4 live metric cards (Daily Streak, Due, etc.)
│   │   ├── TopBar.tsx              # Global search, Zero-G toggle & actions
│   │   └── ZeroGravityParticleEngine.tsx # Anti-gravity interactive particle field
│   └── lib/                        # Core Utilities
│       ├── db.ts                   # Database query & aggregation layer
│       ├── gemini.ts               # Gemini AI prompt engineering pipeline
│       ├── githubSync.ts           # GitHub file formatter & commit engine
│       ├── leetcode.ts             # LeetCode GraphQL scraper & parser
│       ├── problemLibrary.ts       # Known solution registry & code enhancements
│       ├── sm2.ts                  # SM-2 spaced repetition calculation math
│       └── store.ts                # Client-side state & localStorage synchronization
└── README.md
```

---

## ⚡ Quick Start & Local Development

### 1. Prerequisites
- **Node.js**: v18.17+ or v20+
- **npm** or **pnpm**
- **PostgreSQL Database** (optional for local testing; in-memory store is included as fallback)

### 2. Clone the Repository
```bash
git clone https://github.com/Mahantesh2006/CodeRecall.git
cd CodeRecall
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
# Database (PostgreSQL URL — Neon, Supabase, Vercel Postgres, or Local)
DATABASE_URL="postgresql://user:password@localhost:5432/coderecall?schema=public"

# Google Gemini API Key (Get a free key from Google AI Studio)
GEMINI_API_KEY="your_gemini_api_key_here"

# GitHub Personal Access Token (with 'repo' scope)
GITHUB_TOKEN="ghp_your_github_token_here"
GITHUB_REPO="your-username/your-leetcode-repo"

# LeetCode Username (Optional, for direct profile sync)
LEETCODE_USERNAME="your_leetcode_username"
```

### 5. Initialize the Database
```bash
npx prisma generate
npx prisma db push
```

### 6. Run the Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🧩 Installing the Browser Extension

The companion browser extension automatically captures your accepted submissions and sends them directly to your CodeRecall dashboard.

### Chrome / Brave / Edge (Chromium)
1. Open `chrome://extensions/` in your browser.
2. Enable **Developer mode** (toggle in the top-right corner).
3. Click **Load unpacked** and select the `extension/` folder in this repository.
4. Click the extension icon in your toolbar, open **Options**, and enter your local (`http://localhost:3000`) or deployed Vercel URL.

### Firefox
1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on...**.
3. Select the `manifest.json` file inside the `extension/` directory.

---

## ☁️ Deployment on Vercel

Deploy your personal CodeRecall instance in minutes:

1. **Fork or Push** this repository to your GitHub account.
2. **Import into Vercel**: Go to the **[Vercel New Project Dashboard](https://vercel.com/new)** and import your repository.
3. **Configure Environment Variables**: Add the following keys in Vercel project settings:

| Environment Variable | Description | Direct Account / Token Generation Link |
|:---|:---|:---|
| `DATABASE_URL` | Pooled PostgreSQL Connection String | 🔗 **[Neon Database Console](https://console.neon.tech/)** *(Recommended Free Serverless DB)* or **[Supabase Database Settings](https://supabase.com/dashboard/project/_/settings/database)** |
| `GEMINI_API_KEY` | Google Gemini 2.0 AI API Key | 🔗 **[Google AI Studio API Key Portal](https://aistudio.google.com/app/apikey)** *(Instant Free Key)* |
| `GITHUB_TOKEN` | GitHub Personal Access Token (`repo` scope) | 🔗 **[GitHub Personal Access Tokens Settings](https://github.com/settings/tokens/new?scopes=repo&description=CodeRecall%20Auto%20Sync)** |
| `GITHUB_REPO` | Target GitHub repository (`username/repo-name`) | 🔗 **[GitHub New Repository Creator](https://github.com/new)** |
| `LEETCODE_USERNAME` | Your public LeetCode handle | 🔗 **[LeetCode Profile Dashboard](https://leetcode.com/profile/)** |

4. Click **Deploy**. Vercel will build and deploy your live Next.js 14 application.

---

## 📱 Progressive Web App (PWA) & Cross-Platform Distribution (TWA)

CodeRecall is architected as a high-performance **Progressive Web App (PWA)** leveraging Google's **Trusted Web Activity (TWA)** protocol. This enables a single, robust full-stack codebase to deliver offline capabilities, instant desktop installation, and standalone Android distribution with zero native overhead.

### Option 1: 5-Second Mobile Web Install (PWA)
1. Open your live deployment URL on your mobile phone:
   - **Android (Chrome)**: Tap the three dots menu (`⋮`) -> tap **"Install app"** (or **"Add to Home screen"**).
   - **iPhone / iPad (Safari)**: Tap the **Share** button -> tap **"Add to Home Screen"**.
2. **Done!** The app icon is pinned to your home screen and launches in fullscreen standalone mode (no address bar or browser chrome).

### Option 2: Standalone Android Package (TWA / APK)
The platform can be packaged into a production Android `.apk` / `.aab` using the open-source **Trusted Web Activity (TWA)** standard via [PWABuilder](https://www.pwabuilder.com):
1. Navigate to **[PWABuilder.com](https://www.pwabuilder.com)** and enter your live deployment URL (`https://code-recall-one.vercel.app`).
2. Select **Package for Stores** -> **Android**.
3. Download the generated package containing the signed **`CodeRecall.apk`** and Google Play-ready `.aab`.
4. Install the `.apk` directly to experience native app drawer integration, splash screens, and hardware-accelerated rendering.

---

## ⌨️ Keyboard Shortcuts

During an active review session (`/review`):

| Key | Action |
|:---|:---|
| <kbd>Space</kbd> | Flip flashcard / Reveal full AI breakdown |
| <kbd>1</kbd> | Rate recall as **Blackout / Failed** (Resets interval to 1 day) |
| <kbd>2</kbd> | Rate recall as **Hard** (Slight interval increase) |
| <kbd>3</kbd> | Rate recall as **Good** (Standard SM-2 progression) |
| <kbd>4</kbd> | Rate recall as **Easy** (Accelerated interval progression) |
| <kbd>⌘ K</kbd> / <kbd>Ctrl K</kbd> | Focus global problem search bar |

---

## 🤝 Contributing & Feedback

Contributions, feature suggestions, and bug reports are warmly welcome!
- **Issues**: Open an issue on GitHub for bugs or feature requests.
- **Pull Requests**: Feel free to submit PRs for new algorithm templates, UI improvements, or extension enhancements.

---

<div align="center">
  <sub>Built for long-term algorithmic mastery and effortless DSA recall.</sub>
</div>
