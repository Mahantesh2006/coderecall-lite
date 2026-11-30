import { StriverProblemData } from './types';

export const STRING_SOLUTIONS: Record<string, StriverProblemData> = {
  "reverse-words-in-a-string": {
    "statement": "Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters. Return a string of the words in reverse order concatenated by a single space.",
    "examples": [
      {
        "input": "s = \"the sky is blue\"",
        "output": "\"blue is sky the\""
      },
      {
        "input": "s = \"  hello world  \"",
        "output": "\"world hello\""
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "Iterate from right to left, skip trailing/extra spaces, extract each word, and append to result string separated by a single space.",
      "steps": [
        "1. Initialize i = s.length() - 1, ans = \"\".",
        "2. While i >= 0:",
        "   - While i >= 0 && s[i] == ' ': i-- (skip spaces).",
        "   - If i < 0: break.",
        "   - j = i. While i >= 0 && s[i] != ' ': i--.",
        "   - Extract word s[i+1..j]. If ans is not empty, ans += \" \"; ans += word.",
        "3. Return ans."
      ],
      "timeComplexity": "O(N) — Single pass right to left.",
      "spaceComplexity": "O(N) — Output string.",
      "code": {
        "cpp": "class Solution {\npublic:\n    string reverseWords(string s) {\n        string ans = \"\";\n        int i = s.size() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s[i] == ' ') i--;\n            if (i < 0) break;\n            int j = i;\n            while (i >= 0 && s[i] != ' ') i--;\n            if (!ans.empty()) ans += \" \";\n            ans += s.substr(i + 1, j - i);\n        }\n        return ans;\n    }\n};",
        "java": "class Solution {\n    public String reverseWords(String s) {\n        StringBuilder ans = new StringBuilder();\n        int i = s.length() - 1;\n        while (i >= 0) {\n            while (i >= 0 && s.charAt(i) == ' ') i--;\n            if (i < 0) break;\n            int j = i;\n            while (i >= 0 && s.charAt(i) != ' ') i--;\n            if (ans.length() > 0) ans.append(\" \");\n            ans.append(s.substring(i + 1, j + 1));\n        }\n        return ans.toString();\n    }\n}",
        "python": "class Solution:\n    def reverseWords(self, s: str) -> str:\n        return \" \".join(s.split()[::-1])",
        "typescript": "function reverseWords(s: string): string {\n  return s.trim().split(/\\s+/).reverse().join(' ');\n}"
      }
    }
  },
  "valid-anagram": {
    "statement": "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
    "examples": [
      {
        "input": "s = \"anagram\", t = \"nagaram\"",
        "output": "true"
      },
      {
        "input": "s = \"rat\", t = \"car\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length, t.length <= 5 * 10^4"
    ],
    "optimalSolution": {
      "intuition": "Use a single frequency array of size 26. Increment frequency for characters in s and decrement for characters in t. If all counts return to 0, they are valid anagrams.",
      "steps": [
        "1. If s.length != t.length return false.",
        "2. Maintain count array of size 26 initialized to 0.",
        "3. For i = 0 to s.length - 1: count[s[i] - 'a']++, count[t[i] - 'a']--.",
        "4. If any count[i] != 0 return false.",
        "5. Return true."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — Fixed 26-element array.",
      "code": {
        "cpp": "class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        if (s.size() != t.size()) return false;\n        int count[26] = {0};\n        for (int i = 0; i < s.size(); i++) {\n            count[s[i] - 'a']++;\n            count[t[i] - 'a']--;\n        }\n        for (int i = 0; i < 26; i++) {\n            if (count[i] != 0) return false;\n        }\n        return true;\n    }\n};",
        "java": "class Solution {\n    public boolean isAnagram(String s, String t) {\n        if (s.length() != t.length()) return false;\n        int[] count = new int[26];\n        for (int i = 0; i < s.length(); i++) {\n            count[s.charAt(i) - 'a']++;\n            count[t.charAt(i) - 'a']--;\n        }\n        for (int c : count) if (c != 0) return false;\n        return true;\n    }\n}",
        "python": "from collections import Counter\nclass Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        return Counter(s) == Counter(t)",
        "typescript": "function isAnagram(s: string, t: string): boolean {\n  if (s.length !== t.length) return false;\n  const count = new Array(26).fill(0);\n  for (let i = 0; i < s.length; i++) {\n    count[s.charCodeAt(i) - 97]++;\n    count[t.charCodeAt(i) - 97]--;\n  }\n  return count.every(c => c === 0);\n}"
      }
    }
  }
};
