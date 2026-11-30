import { StriverProblemData } from './types';

export const DP_SOLUTIONS: Record<string, StriverProblemData> = {
  "climbing-stairs": {
    "statement": "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    "examples": [
      {
        "input": "n = 2",
        "output": "2",
        "explanation": "1+1 or 2."
      },
      {
        "input": "n = 3",
        "output": "3",
        "explanation": "1+1+1, 1+2, 2+1."
      }
    ],
    "constraints": [
      "1 <= n <= 45"
    ],
    "optimalSolution": {
      "intuition": "Fibonacci DP: ways(n) = ways(n-1) + ways(n-2). Optimize space to O(1) by maintaining only the last two step values prev and prev2.",
      "steps": [
        "1. If n <= 1 return 1.",
        "2. Initialize prev2 = 1, prev = 1.",
        "3. For i from 2 to n: cur = prev + prev2, prev2 = prev, prev = cur.",
        "4. Return prev."
      ],
      "timeComplexity": "O(N) — Single loop from 2 to n.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int climbStairs(int n) {\n        if (n <= 1) return 1;\n        int prev2 = 1, prev = 1;\n        for (int i = 2; i <= n; i++) {\n            int cur = prev + prev2;\n            prev2 = prev;\n            prev = cur;\n        }\n        return prev;\n    }\n};",
        "java": "class Solution {\n    public int climbStairs(int n) {\n        if (n <= 1) return 1;\n        int prev2 = 1, prev = 1;\n        for (int i = 2; i <= n; i++) {\n            int cur = prev + prev2;\n            prev2 = prev;\n            prev = cur;\n        }\n        return prev;\n    }\n}",
        "python": "class Solution:\n    def climbStairs(self, n: int) -> int:\n        if n <= 1: return 1\n        prev2, prev = 1, 1\n        for _ in range(2, n + 1):\n            prev2, prev = prev, prev + prev2\n        return prev",
        "typescript": "function climbStairs(n: number): number {\n  if (n <= 1) return 1;\n  let prev2 = 1, prev = 1;\n  for (let i = 2; i <= n; i++) {\n    const cur = prev + prev2;\n    prev2 = prev;\n    prev = cur;\n  }\n  return prev;\n}"
      }
    }
  },
  "house-robber": {
    "statement": "Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police (cannot rob adjacent houses).",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "4",
        "explanation": "Rob house 1 (1) + house 3 (3) = 4."
      }
    ],
    "constraints": [
      "1 <= nums.length <= 100",
      "0 <= nums[i] <= 400"
    ],
    "optimalSolution": {
      "intuition": "Pick / Not-Pick DP: At house i, pick = nums[i] + prev2, notPick = prev. cur = max(pick, notPick). Space optimize to O(1) with two variables.",
      "steps": [
        "1. prev = nums[0], prev2 = 0.",
        "2. For i from 1 to n - 1:",
        "   - pick = nums[i] + prev2",
        "   - notPick = prev",
        "   - cur = max(pick, notPick)",
        "   - prev2 = prev, prev = cur",
        "3. Return prev."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — Two state variables.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int n = nums.size();\n        int prev = nums[0], prev2 = 0;\n        for (int i = 1; i < n; i++) {\n            int pick = nums[i] + prev2;\n            int notPick = prev;\n            int cur = max(pick, notPick);\n            prev2 = prev;\n            prev = cur;\n        }\n        return prev;\n    }\n};",
        "java": "class Solution {\n    public int rob(int[] nums) {\n        int prev = nums[0], prev2 = 0;\n        for (int i = 1; i < nums.length; i++) {\n            int pick = nums[i] + prev2;\n            int notPick = prev;\n            int cur = Math.max(pick, notPick);\n            prev2 = prev;\n            prev = cur;\n        }\n        return prev;\n    }\n}",
        "python": "class Solution:\n    def rob(self, nums: list[int]) -> int:\n        prev, prev2 = nums[0], 0\n        for i in range(1, len(nums)):\n            pick = nums[i] + prev2\n            not_pick = prev\n            prev2, prev = prev, max(pick, not_pick)\n        return prev",
        "typescript": "function rob(nums: number[]): number {\n  let prev = nums[0], prev2 = 0;\n  for (let i = 1; i < nums.length; i++) {\n    const pick = nums[i] + prev2;\n    const notPick = prev;\n    const cur = Math.max(pick, notPick);\n    prev2 = prev;\n    prev = cur;\n  }\n  return prev;\n}"
      }
    }
  }
};
