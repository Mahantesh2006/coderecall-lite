export interface StriverApproach {
  type?: 'Brute Force' | 'Better Approach' | 'Optimal Approach' | 'BRUTE' | 'BETTER' | 'OPTIMAL';
  title?: string;
  intuition: string;
  dryRun?: string;
  steps: string[];
  timeComplexity: string;
  spaceComplexity: string;
  code: {
    cpp: string;
    java: string;
    python: string;
    typescript: string;
  };
}

export interface StriverProblemData {
  step?: string;
  isTheory?: boolean;
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  approaches?: StriverApproach[];
  bruteForce?: StriverApproach;
  betterApproach?: StriverApproach;
  optimalSolution?: StriverApproach;
}
