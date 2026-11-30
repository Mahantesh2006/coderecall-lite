import { StriverProblemData } from '../striverSolutionsLibrary';

export const ADVANCED_STRINGS_SOLUTIONS: Record<string, StriverProblemData> = {
  'reverse-words-in-a-string': {
    step: 'Step 5.1',
    statement: 'Given an input string `s`, reverse the order of the words. A word is defined as a sequence of non-space characters. The words in `s` will be separated by at least one space. Return a string of the words in reverse order concatenated by a single space.',
    examples: [
      { input: 's = "the sky is blue"', output: '"blue is sky the"' },
      { input: 's = "  hello world  "', output: '"world hello"' }
    ],
    constraints: ['1 <= s.length <= 10^4'],
    optimalSolution: {
      title: 'Two Pointers Token Extraction in Reverse',
      intuition: 'Scan from right to left. Find word boundaries, extract the word, and append to result string with a single intervening space.',
      steps: [
        '1. i = s.length() - 1, ans = "".',
        '2. While i >= 0:',
        '   a. While i >= 0 and s[i] == \' \': i--.',
        '   b. If i < 0 break.',
        '   c. j = i, while i >= 0 and s[i] != \' \': i--.',
        '   d. If ans is empty ans += s[i+1..j] else ans += " " + s[i+1..j].'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N) result string',
      code: {
        cpp: `class Solution {
public:
    string reverseWords(string s) {
        string result = "";
        int i = s.length() - 1;
        while (i >= 0) {
            while (i >= 0 && s[i] == ' ') i--;
            if (i < 0) break;
            int j = i;
            while (i >= 0 && s[i] != ' ') i--;
            if (result.empty()) {
                result += s.substr(i + 1, j - i);
            } else {
                result += " " + s.substr(i + 1, j - i);
            }
        }
        return result;
    }
};`,
        java: `class Solution {
    public String reverseWords(String s) {
        StringBuilder sb = new StringBuilder();
        int i = s.length() - 1;
        while (i >= 0) {
            while (i >= 0 && s.charAt(i) == ' ') i--;
            if (i < 0) break;
            int j = i;
            while (i >= 0 && s.charAt(i) != ' ') i--;
            if (sb.length() == 0) {
                sb.append(s.substring(i + 1, j + 1));
            } else {
                sb.append(" ").append(s.substring(i + 1, j + 1));
            }
        }
        return sb.toString();
    }
}`,
        python: `class Solution:
    def reverseWords(self, s: str) -> str:
        return " ".join(s.strip().split()[::-1])`,
        typescript: `function reverseWords(s: string): string {
    return s.trim().split(/\\s+/).reverse().join(" ");
}`
      }
    }
  },

  'count-and-say': {
    step: 'Step 18.1',
    statement: 'The count-and-say sequence is a sequence of digit strings defined by the recursive formula: `countAndSay(1) = "1"`, `countAndSay(n)` is the run-length encoding of `countAndSay(n - 1)`.',
    examples: [
      { input: 'n = 4', output: '"1211"', explanation: 'countAndSay(1) = "1", countAndSay(2) = "11", countAndSay(3) = "21", countAndSay(4) = "1211".' },
      { input: 'n = 1', output: '"1"' }
    ],
    constraints: ['1 <= n <= 30'],
    optimalSolution: {
      title: 'Iterative Run-Length Encoding',
      intuition: 'Iterate `n - 1` times starting with s = "1". For each iteration, count contiguous identical characters and append `count + char`.',
      steps: [
        '1. s = "1".',
        '2. For step from 2 to n: newStr = "", count = 1. For i from 1 to s.length(): if s[i] == s[i-1] count++ else newStr += to_string(count) + s[i-1], count = 1.',
        '3. s = newStr.',
        '4. Return s.'
      ],
      timeComplexity: 'O(N * L) where L is length of generated string',
      spaceComplexity: 'O(L)',
      code: {
        cpp: `class Solution {
public:
    string countAndSay(int n) {
        if (n == 1) return "1";
        string s = "1";
        for (int i = 2; i <= n; i++) {
            string temp = "";
            int count = 1;
            for (int j = 1; j < s.length(); j++) {
                if (s[j] == s[j - 1]) {
                    count++;
                } else {
                    temp += to_string(count) + s[j - 1];
                    count = 1;
                }
            }
            temp += to_string(count) + s.back();
            s = temp;
        }
        return s;
    }
};`,
        java: `class Solution {
    public String countAndSay(int n) {
        if (n == 1) return "1";
        String s = "1";
        for (int i = 2; i <= n; i++) {
            StringBuilder temp = new StringBuilder();
            int count = 1;
            for (int j = 1; j < s.length(); j++) {
                if (s.charAt(j) == s.charAt(j - 1)) {
                    count++;
                } else {
                    temp.append(count).append(s.charAt(j - 1));
                    count = 1;
                }
            }
            temp.append(count).append(s.charAt(s.length() - 1));
            s = temp.toString();
        }
        return s;
    }
}`,
        python: `class Solution:
    def countAndSay(self, n: int) -> str:
        s = "1"
        for _ in range(n - 1):
            temp = []
            count = 1
            for j in range(1, len(s)):
                if s[j] == s[j - 1]:
                    count += 1
                else:
                    temp.append(str(count) + s[j - 1])
                    count = 1
            temp.append(str(count) + s[-1])
            s = "".join(temp)
        return s`,
        typescript: `function countAndSay(n: number): string {
    let s = "1";
    for (let i = 2; i <= n; i++) {
        let temp = "";
        let count = 1;
        for (let j = 1; j < s.length; j++) {
            if (s[j] === s[j - 1]) {
                count++;
            } else {
                temp += count.toString() + s[j - 1];
                count = 1;
            }
        }
        temp += count.toString() + s[s.length - 1];
        s = temp;
    }
    return s;
}`
      }
    }
  },

  'implement-strstr': {
    step: 'Step 18.1',
    statement: 'Given two strings `needle` and `haystack`, return the index of the first occurrence of `needle` in `haystack`, or `-1` if `needle` is not part of `haystack`. Implement using Knuth-Morris-Pratt (KMP) Algorithm.',
    examples: [
      { input: 'haystack = "sadbutsad", needle = "sad"', output: '0' },
      { input: 'haystack = "leetcode", needle = "leeto"', output: '-1' }
    ],
    constraints: ['1 <= haystack.length, needle.length <= 10^4'],
    optimalSolution: {
      title: 'Knuth-Morris-Pratt (KMP) Algorithm with LPS Array',
      intuition: 'Compute the Longest Proper Prefix which is also Suffix (LPS) array for `needle`. When mismatch occurs, LPS table tells where to fallback without backtracking haystack index.',
      steps: [
        '1. Compute lps array for needle: length len = 0, i = 1.',
        '2. Search needle in haystack: if haystack[i] == needle[j], i++, j++. If j == needle.length return i - j.',
        '3. On mismatch: if j != 0: j = lps[j - 1] else i++.'
      ],
      timeComplexity: 'O(N + M) strictly linear',
      spaceComplexity: 'O(M) LPS array',
      code: {
        cpp: `class Solution {
public:
    int strStr(string haystack, string needle) {
        int n = haystack.size(), m = needle.size();
        if (m == 0) return 0;
        // Compute LPS
        vector<int> lps(m, 0);
        int len = 0, i = 1;
        while (i < m) {
            if (needle[i] == needle[len]) {
                lps[i++] = ++len;
            } else {
                if (len != 0) len = lps[len - 1];
                else lps[i++] = 0;
            }
        }
        // KMP Search
        i = 0;
        int j = 0;
        while (i < n) {
            if (haystack[i] == needle[j]) {
                i++;
                j++;
            }
            if (j == m) return i - j;
            else if (i < n && haystack[i] != needle[j]) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int strStr(String haystack, String needle) {
        int n = haystack.length(), m = needle.length();
        if (m == 0) return 0;
        int[] lps = new int[m];
        int len = 0, i = 1;
        while (i < m) {
            if (needle.charAt(i) == needle.charAt(len)) {
                lps[i++] = ++len;
            } else {
                if (len != 0) len = lps[len - 1];
                else lps[i++] = 0;
            }
        }
        i = 0;
        int j = 0;
        while (i < n) {
            if (haystack.charAt(i) == needle.charAt(j)) {
                i++;
                j++;
            }
            if (j == m) return i - j;
            else if (i < n && haystack.charAt(i) != needle.charAt(j)) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return -1;
    }
}`,
        python: `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        n, m = len(haystack), len(needle)
        if m == 0: return 0
        lps = [0] * m
        length, i = 0, 1
        while i < m:
            if needle[i] == needle[length]:
                length += 1
                lps[i] = length
                i += 1
            else:
                if length != 0: length = lps[length - 1]
                else: lps[i] = 0; i += 1

        i, j = 0, 0
        while i < n:
            if haystack[i] == needle[j]:
                i += 1
                j += 1
            if j == m:
                return i - j
            elif i < n and haystack[i] != needle[j]:
                if j != 0: j = lps[j - 1]
                else: i += 1
        return -1`,
        typescript: `function strStr(haystack: string, needle: string): number {
    const n = haystack.length, m = needle.length;
    if (m === 0) return 0;
    const lps = new Array(m).fill(0);
    let len = 0, i = 1;
    while (i < m) {
        if (needle[i] === needle[len]) {
            lps[i++] = ++len;
        } else {
            if (len !== 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
    }
    i = 0;
    let j = 0;
    while (i < n) {
        if (haystack[i] === needle[j]) {
            i++;
            j++;
        }
        if (j === m) return i - j;
        else if (i < n && haystack[i] !== needle[j]) {
            if (j !== 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`
      }
    }
  },

  'shortest-palindrome': {
    step: 'Step 18.1',
    statement: 'You are given a string `s`. You can convert `s` to a palindrome by adding characters in front of it. Find and return the shortest palindrome you can find by performing this transformation.',
    examples: [
      { input: 's = "aacecaaa"', output: '"aaacecaaa"' },
      { input: 's = "abcd"', output: '"dcbabcd"' }
    ],
    constraints: ['0 <= s.length <= 5 * 10^4'],
    optimalSolution: {
      title: 'KMP on String + \'#\' + Reversed String',
      intuition: 'Finding the longest palindromic prefix of `s` equals finding the longest prefix of `s` that is a suffix of `rev(s)`. Build `combined = s + "#" + rev(s)` and compute its LPS table. LPS[last] gives the length of the longest palindromic prefix.',
      steps: [
        '1. rev = reverse(s).',
        '2. combined = s + "#" + rev.',
        '3. Compute LPS array of combined.',
        '4. Longest palindrome prefix length k = lps.back().',
        '5. Non-matching suffix is s[k..end]. Reverse it and prepend to s.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    string shortestPalindrome(string s) {
        string rev = s;
        reverse(rev.begin(), rev.end());
        string combined = s + "#" + rev;
        int n = combined.size();
        vector<int> lps(n, 0);
        int len = 0, i = 1;
        while (i < n) {
            if (combined[i] == combined[len]) {
                lps[i++] = ++len;
            } else {
                if (len != 0) len = lps[len - 1];
                else lps[i++] = 0;
            }
        }
        int k = lps.back();
        string toAdd = s.substr(k);
        reverse(toAdd.begin(), toAdd.end());
        return toAdd + s;
    }
};`,
        java: `class Solution {
    public String shortestPalindrome(String s) {
        String rev = new StringBuilder(s).reverse().toString();
        String combined = s + "#" + rev;
        int n = combined.length();
        int[] lps = new int[n];
        int len = 0, i = 1;
        while (i < n) {
            if (combined.charAt(i) == combined.charAt(len)) {
                lps[i++] = ++len;
            } else {
                if (len != 0) len = lps[len - 1];
                else lps[i++] = 0;
            }
        }
        int k = lps[n - 1];
        String toAdd = new StringBuilder(s.substring(k)).reverse().toString();
        return toAdd + s;
    }
}`,
        python: `class Solution:
    def shortestPalindrome(self, s: str) -> str:
        rev = s[::-1]
        combined = s + "#" + rev
        n = len(combined)
        lps = [0] * n
        length, i = 0, 1
        while i < n:
            if combined[i] == combined[length]:
                length += 1
                lps[i] = length
                i += 1
            else:
                if length != 0: length = lps[length - 1]
                else: lps[i] = 0; i += 1
        k = lps[-1]
        return s[k:][::-1] + s`,
        typescript: `function shortestPalindrome(s: string): string {
    const rev = s.split("").reverse().join("");
    const combined = s + "#" + rev;
    const n = combined.length;
    const lps = new Array(n).fill(0);
    let len = 0, i = 1;
    while (i < n) {
        if (combined[i] === combined[len]) {
            lps[i++] = ++len;
        } else {
            if (len !== 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
    }
    const k = lps[n - 1];
    const toAdd = s.substring(k).split("").reverse().join("");
    return toAdd + s;
}`
      }
    }
  }
};
