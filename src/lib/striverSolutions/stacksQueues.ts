import { StriverProblemData } from './types';

export const STACK_QUEUE_SOLUTIONS: Record<string, StriverProblemData> = {
  "valid-parentheses": {
    "statement": "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    "examples": [
      {
        "input": "s = \"()\"",
        "output": "true"
      },
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "Use a stack. Push opening brackets. When a closing bracket is encountered, verify the top of the stack matches the expected opening bracket. If empty or mismatched, return false.",
      "steps": [
        "1. Initialize stack st.",
        "2. For each char c in s:",
        "   - If c is '(', '{', or '[', push onto st.",
        "   - Else: if st is empty return false. If st.top() matches c, pop. Else return false.",
        "3. Return st.empty()."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(N) — Stack storage in worst case.",
      "code": {
        "cpp": "class Solution {\npublic:\n    bool isValid(string s) {\n        stack<char> st;\n        for (char c : s) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.empty()) return false;\n                char top = st.top(); st.pop();\n                if ((c == ')' && top != '(') ||\n                    (c == '}' && top != '{') ||\n                    (c == ']' && top != '[')) return false;\n            }\n        }\n        return st.empty();\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public boolean isValid(String s) {\n        Stack<Character> st = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.isEmpty()) return false;\n                char top = st.pop();\n                if ((c == ')' && top != '(') ||\n                    (c == '}' && top != '{') ||\n                    (c == ']' && top != '[')) return false;\n            }\n        }\n        return st.isEmpty();\n    }\n}",
        "python": "class Solution:\n    def isValid(self, s: str) -> bool:\n        st, mapping = [], {')': '(', '}': '{', ']': '['}\n        for c in s:\n            if c in mapping:\n                if not st or st[-1] != mapping[c]: return False\n                st.pop()\n            else:\n                st.append(c)\n        return len(st) == 0",
        "typescript": "function isValid(s: string): boolean {\n  const st: string[] = [];\n  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };\n  for (const c of s) {\n    if (pairs[c]) {\n      if (st.length === 0 || st[st.length - 1] !== pairs[c]) return false;\n      st.pop();\n    } else {\n      st.push(c);\n    }\n  }\n  return st.length === 0;\n}"
      }
    }
  },
  "trapping-rain-water": {
    "statement": "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    "examples": [
      {
        "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
        "output": "6"
      }
    ],
    "constraints": [
      "n == height.length",
      "1 <= n <= 2 * 10^4",
      "0 <= height[i] <= 10^5"
    ],
    "optimalSolution": {
      "intuition": "Two Pointers (Striver's Optimal): Maintain left and right pointers with leftMax and rightMax. If height[left] <= height[right], water trapped at left is determined by leftMax (since rightMax >= height[right] >= height[left]). Otherwise, water trapped at right is determined by rightMax.",
      "steps": [
        "1. Initialize left = 0, right = n - 1, leftMax = 0, rightMax = 0, totalWater = 0.",
        "2. While left <= right:",
        "   - If height[left] <= height[right]:",
        "     - If height[left] >= leftMax: leftMax = height[left].",
        "     - Else: totalWater += leftMax - height[left].",
        "     - left++.",
        "   - Else:",
        "     - If height[right] >= rightMax: rightMax = height[right].",
        "     - Else: totalWater += rightMax - height[right].",
        "     - right--.",
        "3. Return totalWater."
      ],
      "timeComplexity": "O(N) — Single pass two pointers.",
      "spaceComplexity": "O(1) — Constant extra space.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int trap(vector<int>& height) {\n        int n = height.size();\n        int left = 0, right = n - 1;\n        int leftMax = 0, rightMax = 0;\n        int res = 0;\n        while (left <= right) {\n            if (height[left] <= height[right]) {\n                if (height[left] >= leftMax) leftMax = height[left];\n                else res += leftMax - height[left];\n                left++;\n            } else {\n                if (height[right] >= rightMax) rightMax = height[right];\n                else res += rightMax - height[right];\n                right--;\n            }\n        }\n        return res;\n    }\n};",
        "java": "class Solution {\n    public int trap(int[] height) {\n        int left = 0, right = height.length - 1;\n        int leftMax = 0, rightMax = 0;\n        int res = 0;\n        while (left <= right) {\n            if (height[left] <= height[right]) {\n                if (height[left] >= leftMax) leftMax = height[left];\n                else res += leftMax - height[left];\n                left++;\n            } else {\n                if (height[right] >= rightMax) rightMax = height[right];\n                else res += rightMax - height[right];\n                right--;\n            }\n        }\n        return res;\n    }\n}",
        "python": "class Solution:\n    def trap(self, height: list[int]) -> int:\n        left, right = 0, len(height) - 1\n        left_max, right_max = 0, 0\n        res = 0\n        while left <= right:\n            if height[left] <= height[right]:\n                if height[left] >= left_max: left_max = height[left]\n                else: res += left_max - height[left]\n                left += 1\n            else:\n                if height[right] >= right_max: right_max = height[right]\n                else: res += right_max - height[right]\n                right -= 1\n        return res",
        "typescript": "function trap(height: number[]): number {\n  let left = 0, right = height.length - 1;\n  let leftMax = 0, rightMax = 0, res = 0;\n  while (left <= right) {\n    if (height[left] <= height[right]) {\n      if (height[left] >= leftMax) leftMax = height[left];\n      else res += leftMax - height[left];\n      left++;\n    } else {\n      if (height[right] >= rightMax) rightMax = height[right];\n      else res += rightMax - height[right];\n      right--;\n    }\n  }\n  return res;\n}"
      }
    }
  }
};
