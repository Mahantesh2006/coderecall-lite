# MISSION: Transform CodeRecall (hereVision) into a Full-Stack Vercel-Deployable Web Application & Detailed Active Recall Engine

## 1. PROJECT OBJECTIVE
Convert the existing extension-based codebase (`Mahantesh2006/CodeRecall`) into a standalone, full-stack Next.js web application hosted on Vercel. 

The web app must feature:
1. **Knowledge Telemetry Dashboard** (Desktop UI): Total solved, due today, retention rate, active patterns, and a searchable/filterable library of ALL LeetCode DSA problems.
2. **Mobile/Responsive Active Recall Study Interface**: Step-by-step flashcard mode supporting SM-2 spaced repetition ratings (`Again`, `Hard`, `Good`, `Easy`).
3. **Deep AI-Generated Explanations Engine**: Ultra-detailed problem breakdowns with intuition, step-by-step logic, complexity analysis, code templates, edge cases, and common pitfalls.

---

## 2. ARCHITECTURE & TECH STACK
* **Framework:** Next.js (App Router, TypeScript)
* **Styling:** Tailwind CSS + Shadcn UI + Lucide React Icons
* **Database/ORM:** Prisma / Drizzle ORM with PostgreSQL (Supabase / Neon DB)
* **LLM Engine:** OpenAI API (GPT-4o or GPT-4o-mini) / Anthropic API for detailed problem synthesis
* **Deployment:** Vercel (Serverless Edge API routes)
* **State & Sync:** Zustand / TanStack Query (React Query)

---

## 3. UI/UX SPECIFICATIONS

### A. Desktop Web Hub View (`/dashboard`)
* **Top Bar:** Search bar (problems, patterns, tags), `+ Sync` button, Settings modal.
* **Knowledge Telemetry Metrics Grid:**
  * Total Solved (e.g., 142)
  * Due Today (e.g., 5)
  * Overall Retention Rate (e.g., 88.4%)
  * Active Patterns (e.g., 18)
* **Problem Second Brain Library Table:**
  * Filters: `All Problems`, `Due for Recall`, `Easy`, `Medium`, `Hard`.
  * Table Columns: `#`, `Problem Title`, `Difficulty` (colored badges), `Pattern`, `Next Review` (e.g., "In 6 Days", "TODAY"), `Status`, `Actions`.

### B. Problem Deep-Dive & Active Recall Card View (`/review` or `/problem/[id]`)
* **Card Header:** Problem ID, Title, Difficulty, Pattern Badge, Spaced Repetition Due status.
* **Question Summary:** Concise problem statement, input/output constraints, and example test cases.
* **Active Recall Challenge Section:**
  * Blurred/Hidden Solution overlay by default ("Think: Pointer movement logic?").
  * **"Reveal Solution"** button to unblur.
* **Detailed Explanation Drawer / Accordion (Mandatory Deep Breakdown):**
  1. **Core "Aha!" Intuition:** Why this approach works over a brute-force approach.
  2. **Step-by-Step Execution Strategy:** Numbered algorithmic steps.
  3. **Time & Space Complexity:** Big-O derivation ($O(N)$, $O(1)$, etc.).
  4. **Optimal Code Implementation:** Clean code block (Python / TypeScript / Java / C++ toggle).
  5. **Edge Cases & Flaws:** Common traps (e.g., zero elements, negative integers, overflow).
* **SM-2 Spaced Repetition Controls (Footer):**
  * Buttons: `Again` (1 Day), `Hard` (3 Days), `Good` (6 Days), `Easy` (12 Days).
  * Updating a rating automatically updates the DB and calculates the next review date using the SM-2 algorithm.

---

## 4. DATABASE SCHEMA (Prisma Example)

```prisma
model Problem {
  id            String   @id @default(cuid())
  leetcodeId    Int      @unique
  title         String
  slug          String   @unique
  difficulty    Difficulty // EASY, MEDIUM, HARD
  pattern       String   // e.g., "Two Pointers", "Sliding Window", "Dynamic Programming"
  summary       String
  examples      Json
  intuition     String   @db.Text
  strategy      String[]
  timeComplexity String
  spaceComplexity String
  solutionCode  Json     // { python: "...", typescript: "..." }
  edgeCases     String[]
  
  // Spaced Repetition (SM-2) Fields
  interval      Int      @default(1)
  repetition    Int      @default(0)
  efactor       Float    @default(2.5)
  nextReview    DateTime @default(now())
  status        Status   @default(NEW) // AGAIN, HARD, GOOD, EASY
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

enum Difficulty {
  EASY
  MEDIUM
  HARD
}

enum Status {
  NEW
  AGAIN
  HARD
  GOOD
  EASY
}
```

---

## 5. ACTIONABLE BUILD STEPS FOR AI

1. Initialize Project: Set up Next.js App Router with TypeScript, Tailwind CSS, and Shadcn UI components (Card, Table, Badge, Button, Tabs, Dialog).
2. Setup DB & SM-2 Engine: Write the Prisma schema and create an SM-2 utility helper function to update interval, efactor, and nextReview based on user ratings.
3. Build API Routes (/api/problems, /api/review): Support CRUD operations for problem library, AI prompt generation for deep explanations, and SM-2 status updates.
4. Build Dashboard Page (app/dashboard/page.tsx): Construct the Telemetry Grid and Problem Library Table matching the visual specs.
5. Build Active Recall Study Page (app/review/page.tsx): Build the flashcard UI with solution blur/reveal functionality, detailed markdown explanations, and SM-2 adjustment buttons.
6. Integrate Vercel Deployment Config: Ensure serverless route optimization, dynamic caching, and environment variable configuration for DB connection strings and AI API keys.
