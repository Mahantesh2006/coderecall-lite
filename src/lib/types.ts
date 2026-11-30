export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type Status = 'NEW' | 'AGAIN' | 'HARD' | 'GOOD' | 'EASY';

export interface CodeSolutions {
  python?: string;
  typescript?: string;
  java?: string;
  cpp?: string;
  [key: string]: unknown;
}

export interface ApproachCodeItem {
  id?: string;
  name: string;
  type: string;
  tag: 'BRUTE' | 'BETTER' | 'OPTIMAL';
  intuition?: string;
  algorithmSteps?: string[];
  timeComplexity?: string;
  spaceComplexity?: string;
  code: CodeSolutions;
}

export interface ExampleTestCase {
  input: string;
  output: string;
  explanation?: string;
  [key: string]: unknown;
}

export interface ReviewLog {
  date: string;
  quality: number;
  status: Status;
  interval: number;
  [key: string]: unknown;
}

export interface Problem {
  id: string;
  leetcodeId: number;
  submissionId?: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  pattern: string;
  summary: string;
  description?: string;
  statement?: string;
  aiExplanation?: string;
  topics?: string[];
  companies?: string[];
  examples: ExampleTestCase[];

  // Submission metadata
  language?: string;
  code?: string;
  runtime?: string;
  runtimePercentile?: number;
  memory?: string;
  memoryPercentile?: number;
  solvedAt?: string;
  source?: string;
  leetcodeUsername?: string;

  // AI Breakdown Fields
  intuition: string;
  bruteForce?: string;
  betterApproach?: string;
  optimalSolution?: string;
  dryRun?: string;
  strategy: string[];
  timeComplexity: string;
  spaceComplexity: string;
  solutionCode: CodeSolutions;
  approaches?: ApproachCodeItem[];
  bruteForceCode?: CodeSolutions;
  betterApproachCode?: CodeSolutions;
  optimalSolutionCode?: CodeSolutions;
  commonMistakes?: string[];
  edgeCases: string[];
  interviewDiscussion?: string;
  keyLearningPoints?: string[];
  patternRecognition?: string;
  isCustomExplanation?: boolean;
  aiExplained?: boolean;
  articleUrl?: string;
  youtubeUrl?: string;
  sheetId?: string;
  sheetTitle?: string;
  sheetStep?: string;
  subcategory?: string;
  isTheory?: boolean;
  constraints?: string[];
  
  // SM-2 fields
  interval: number;
  repetition: number;
  efactor: number;
  nextReview: string; // ISO string
  status: Status;
  recallScore?: number;
  reviewHistory?: ReviewLog[];
  
  createdAt?: string;
  updatedAt?: string;
}

export interface TelemetryMetrics {
  totalSolved: number;
  dueToday: number;
  retentionRate: number;
  activePatterns: number;
  currentStreak?: number;
  avgRecallScore?: number;
  aiKnowledgeScore?: number;
  weeklyGrowth?: number;
}

export interface WeakTopicInfo {
  topic: string;
  recallRate: number;
  totalProblems: number;
  suggestedProblems: string[];
}

export interface ActivityEvent {
  id: string;
  type: 'SUBMISSION' | 'REVIEW' | 'AI_SUMMARY' | 'GITHUB_SYNC' | 'EXTENSION_EVENT';
  title: string;
  detail: string;
  timestamp: string;
  status?: 'success' | 'info' | 'warning';
}

