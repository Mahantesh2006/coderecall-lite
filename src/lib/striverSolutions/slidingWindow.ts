import { StriverProblemData } from './types';

export const SLIDING_WINDOW_SOLUTIONS: Record<string, StriverProblemData> = {
  "longest-substring-without-repeating-characters": {
    "statement": "Given a string s, find the length of the longest substring without repeating characters.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3",
        "explanation": "The answer is \"abc\", with the length of 3."
      }
    ],
    "constraints": [
      "0 <= s.length <= 5 * 10^4"
    ],
    "optimalSolution": {
      "intuition": "Two Pointers / Sliding Window + Hash Map: Maintain left and right pointers. Store the last seen index of each character in a map. When a repeated character is encountered within current window, jump left = map[c] + 1.",
      "steps": [
        "1. Initialize mpp with -1 for all 256 characters, left = 0, right = 0, len = 0.",
        "2. While right < n:",
        "   - If mpp[s[right]] != -1: left = max(left, mpp[s[right]] + 1).",
        "   - mpp[s[right]] = right.",
        "   - len = max(len, right - left + 1).",
        "   - right++.",
        "3. Return len."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(256) = O(1) — Direct indexed map.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        vector<int> mpp(256, -1);\n        int left = 0, right = 0, n = s.size(), len = 0;\n        while (right < n) {\n            if (mpp[s[right]] != -1) left = max(mpp[s[right]] + 1, left);\n            mpp[s[right]] = right;\n            len = max(len, right - left + 1);\n            right++;\n        }\n        return len;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public int lengthOfLongestSubstring(String s) {\n        int[] mpp = new int[256];\n        Arrays.fill(mpp, -1);\n        int left = 0, right = 0, n = s.length(), len = 0;\n        while (right < n) {\n            if (mpp[s.charAt(right)] != -1) left = Math.max(mpp[s.charAt(right)] + 1, left);\n            mpp[s.charAt(right)] = right;\n            len = Math.max(len, right - left + 1);\n            right++;\n        }\n        return len;\n    }\n}",
        "python": "class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        mpp = {}\n        left, res = 0, 0\n        for right, char in enumerate(s):\n            if char in mpp and mpp[char] >= left:\n                left = mpp[char] + 1\n            mpp[char] = right\n            res = max(res, right - left + 1)\n        return res",
        "typescript": "function lengthOfLongestSubstring(s: string): number {\n  const mpp = new Map<string, number>();\n  let left = 0, maxLen = 0;\n  for (let right = 0; right < s.length; right++) {\n    const c = s[right];\n    if (mpp.has(c) && mpp.get(c)! >= left) {\n      left = mpp.get(c)! + 1;\n    }\n    mpp.set(c, right);\n    maxLen = Math.max(maxLen, right - left + 1);\n  }\n  return maxLen;\n}"
      }
    }
  }
};
