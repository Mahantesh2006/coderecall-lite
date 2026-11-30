# ⚡ LeetCode Sync Hub

> **Clean, Professional Synchronization Dashboard for Accepted LeetCode Submissions**  
> A minimalist, white-themed engineering dashboard that synchronizes your authentic LeetCode solutions, tracks runtime/memory performance metrics, and organizes algorithm insights with zero clutter.

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-coderecall--lite--837p.vercel.app-2563eb?style=for-the-badge&logo=vercel&logoColor=white)](https://coderecall-lite-837p.vercel.app)
[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📌 Overview

**LeetCode Sync Hub** is built for engineers who want a focused, distraction-free view of their LeetCode problem-solving progress. Unlike cluttered tools, it keeps strictly your **real, accepted submissions** in a clean, modern white theme inspired by Linear and GitHub.

### 🌟 Key Capabilities
- **⚡ Two-Way LeetCode Synchronization**:
  - **Quick Public Sync**: Ingests recent accepted problems using just your LeetCode handle.
  - **Full Historical Sync (`LEETCODE_SESSION`)**: Ingests your entire historical archive with your **exact submitted code**, runtime/memory percentiles, and submission timestamps.
- **🎨 Simple, Professional White Theme**:
  - Crisp typography, subtle slate borders, and soft contrast designed for long study sessions.
  - No bloated 3D canvases, neon glow, or distracting cyberpunk elements.
- **📊 Real-Time Analytics Cards**:
  - Instant breakdown of Total Synced, Easy, Medium, and Hard percentages.
- **🔍 Instant Search & Multi-Criteria Filtering**:
  - Filter problems by difficulty, programming language (C++, Python, Java, TypeScript), and topic tags.
  - Real-time client-side search across titles, problem IDs, and algorithmic patterns.
- **💻 Authentic Solution Viewer Modal**:
  - View the exact code you wrote on LeetCode with a one-click **Copy Code** button.
  - Displays runtime and memory stats with percentiles.
  - AI intuition breakdowns (Time & Space complexity, execution strategies, and edge cases).
- **🧩 Browser Extension Compatible**:
  - Compatible with Chrome and Firefox Manifest V3 extensions to automatically capture submissions the moment you click *Submit* on LeetCode.

---

## 🛠️ Architecture

```
┌─────────────────────────────────┐
│       LeetCode Platform         │
└────────────────┬────────────────┘
                 │
                 │ GraphQL Submissions / Cookie Auth
                 ▼
┌────────────────────────────────────────────────────────┐
│           Next.js 14 API Gateway (Vercel)             │
│ • POST /api/leetcode/sync   (Historical Crawler)       │
│ • GET  /api/problems        (Filter & Search Engine)   │
│ • POST /api/problems        (Extension Ingest Webhook) │
└──────────────┬─────────────────────────┬───────────────┘
               │                         │
               ▼                         ▼
┌──────────────────────────────┐  ┌───────────────────────┐
│     Supabase / Neon DB       │  │  Browser Local Store  │
│  (Persistent Storage Engine) │  │  (Zero-Latency Cache) │
└──────────────────────────────┘  └───────────────────────┘
               │                         │
               └───────────┬─────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│         Clean Professional White Dashboard             │
│   (React 18 + TailwindCSS + Client State Engine)       │
└────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started Locally

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/coderecall-lite.git
cd coderecall-lite
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Configure your variables:
```env
# Optional: Supabase / PostgreSQL database
DATABASE_URL="postgresql://user:password@host:6543/postgres?pgbouncer=true"

# Default LeetCode profile handle
LEETCODE_USERNAME="your_leetcode_username"

# Optional: Google Gemini API Key for AI explanations
GEMINI_API_KEY="your-gemini-api-key"
```

### 4. Run the Dev Server
```bash
npx prisma generate
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 How Full Historical Sync Works

LeetCode treats submitted source code as private user data. 

1. **Without Cookie**:
   - The public endpoint retrieves your ~20 latest problem titles and difficulties.
2. **With `LEETCODE_SESSION` Cookie**:
   - Click the **Sync Settings** button in the dashboard top bar.
   - Paste your `LEETCODE_SESSION` cookie (copied via browser DevTools $\to$ Application $\to$ Cookies $\to$ `https://leetcode.com`).
   - Click **Save & Sync All** to crawl your full submission history and retrieve your exact submitted code.

---

## 📄 License

MIT License &copy; 2026. Built with Next.js, TypeScript, and TailwindCSS.
