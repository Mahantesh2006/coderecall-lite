import { StriverProblemData } from '../striverSolutionsLibrary';

export const SLIDING_WINDOW_SOLUTIONS: Record<string, StriverProblemData> = {
  'longest-substring-without-repeating-characters': {
    statement: 'Given a string s, find the length of the longest substring without repeating characters.',
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
      { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
      { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3. Notice that "pwke" is a subsequence and not a substring.' }
    ],
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.'
    ],
    bruteForce: {
      intuition: 'Generate all possible substrings and for each substring, check if it contains all unique characters using a hash set. Keep track of the maximum valid length.',
      steps: [
        '1. Initialize maxLen = 0.',
        '2. Outer loop i from 0 to n - 1.',
        '3. Inner loop j from i to n - 1.',
        '4. Maintain a hash set. If s[j] is already in set, break inner loop.',
        '5. Insert s[j] into set, update maxLen = max(maxLen, j - i + 1).',
        '6. Return maxLen.'
      ],
      timeComplexity: 'O(N^2) — Two nested loops examining substrings.',
      spaceComplexity: 'O(N) — Hash set storing characters of the current substring.',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int n = s.length();
        int maxLen = 0;
        for (int i = 0; i < n; i++) {
            unordered_set<char> seen;
            for (int j = i; j < n; j++) {
                if (seen.count(s[j])) break;
                seen.insert(s[j]);
                maxLen = max(maxLen, j - i + 1);
            }
        }
        return maxLen;
    }
};`,
        java: `import java.util.HashSet;
import java.util.Set;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        int n = s.length();
        int maxLen = 0;
        for (int i = 0; i < n; i++) {
            Set<Character> seen = new HashSet<>();
            for (int j = i; j < n; j++) {
                if (seen.contains(s.charAt(j))) break;
                seen.add(s.charAt(j));
                maxLen = Math.max(maxLen, j - i + 1);
            }
        }
        return maxLen;
    }
}`,
        python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        max_len = 0
        n = len(s)
        for i in range(n):
            seen = set()
            for j in range(i, n):
                if s[j] in seen:
                    break
                seen.add(s[j])
                max_len = max(max_len, j - i + 1)
        return max_len`,
        typescript: `function lengthOfLongestSubstring(s: string): number {
  let maxLen = 0;
  for (let i = 0; i < s.length; i++) {
    const seen = new Set<string>();
    for (let j = i; j < s.length; j++) {
      if (seen.has(s[j])) break;
      seen.add(s[j]);
      maxLen = Math.max(maxLen, j - i + 1);
    }
  }
  return maxLen;
}`
      }
    },
    optimalSolution: {
      intuition: 'Optimized Sliding Window with Direct Index Mapping: Use a hash map / array to store the last seen index of each character. When character `s[right]` is encountered, if its last index is >= `left`, immediately jump `left = lastSeen[s[right]] + 1`. This reduces pointer retracts to zero.',
      steps: [
        '1. Initialize `lastPos` array of size 256 with -1, `left = 0`, `maxLen = 0`.',
        '2. Iterate `right` from 0 to n - 1.',
        '3. If `lastPos[s[right]] != -1`, update `left = max(left, lastPos[s[right]] + 1)`.',
        '4. Update `lastPos[s[right]] = right`.',
        '5. Update `maxLen = max(maxLen, right - left + 1)`.',
        '6. Return `maxLen`.'
      ],
      timeComplexity: 'O(N) — Single linear pass with `right` pointer.',
      spaceComplexity: 'O(min(N, M)) — Where M is alphabet/character set size (O(1) for fixed 256 ASCII).',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> lastIndex(256, -1);
        int maxLen = 0;
        int left = 0;
        for (int right = 0; right < s.length(); right++) {
            if (lastIndex[(unsigned char)s[right]] != -1) {
                left = max(left, lastIndex[(unsigned char)s[right]] + 1);
            }
            lastIndex[(unsigned char)s[right]] = right;
            maxLen = max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] lastIndex = new int[256];
        Arrays.fill(lastIndex, -1);
        int maxLen = 0, left = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (lastIndex[c] != -1) {
                left = Math.max(left, lastIndex[c] + 1);
            }
            lastIndex[c] = right;
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
        python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_index = {}
        max_len = 0
        left = 0
        for right, char in enumerate(s):
            if char in last_index and last_index[char] >= left:
                left = last_index[char] + 1
            last_index[char] = right
            max_len = max(max_len, right - left + 1)
        return max_len`,
        typescript: `function lengthOfLongestSubstring(s: string): number {
  const lastIndex = new Map<string, number>();
  let maxLen = 0;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (lastIndex.has(char) && lastIndex.get(char)! >= left) {
      left = lastIndex.get(char)! + 1;
    }
    lastIndex.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`
      }
    }
  },

  'longest-repeating-character-replacement': {
    statement: 'You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times. Return the length of the longest substring containing the same letter you can get after performing the above operations.',
    examples: [
      { input: 's = "ABAB", k = 2', output: '4', explanation: 'Replace the two "A"s with two "B"s or vice versa.' },
      { input: 's = "AABABBA", k = 1', output: '4', explanation: 'Replace the one "A" in the middle with "B" to form "AABBBBA". Substring "BBBB" has length 4.' }
    ],
    constraints: [
      '1 <= s.length <= 10^5',
      's consists of only uppercase English letters.',
      '0 <= k <= s.length'
    ],
    betterApproach: {
      intuition: 'Sliding Window condition: A window `[left, right]` is valid if `(windowLength - maxFreq) <= k`, where `maxFreq` is the frequency of the most common character in the window. If invalid, shrink window by incrementing `left`.',
      steps: [
        '1. Initialize `freq` array of size 26.',
        '2. For `right` from 0 to n - 1: increment `freq[s[right] - "A"]`.',
        '3. Find `maxFreq` in the current window by scanning `freq` array (26 iterations).',
        '4. While `(right - left + 1) - maxFreq > k`: decrement `freq[s[left] - "A"]`, `left++`.',
        '5. `maxLen = max(maxLen, right - left + 1)`.',
        '6. Return `maxLen`.'
      ],
      timeComplexity: 'O(26 * N) — At each step scan 26 alphabet characters.',
      spaceComplexity: 'O(1) — Fixed 26-element array.',
      code: {
        cpp: `class Solution {
public:
    int characterReplacement(string s, int k) {
        int n = s.length();
        int left = 0, maxLen = 0;
        vector<int> freq(26, 0);
        
        for (int right = 0; right < n; right++) {
            freq[s[right] - 'A']++;
            int maxFreq = 0;
            for (int f : freq) maxFreq = max(maxFreq, f);
            
            while ((right - left + 1) - maxFreq > k) {
                freq[s[left] - 'A']--;
                for (int f : freq) maxFreq = max(maxFreq, f);
                left++;
            }
            maxLen = max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`,
        java: `class Solution {
    public int characterReplacement(String s, int k) {
        int[] freq = new int[26];
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            freq[s.charAt(right) - 'A']++;
            int maxFreq = 0;
            for (int f : freq) maxFreq = Math.max(maxFreq, f);
            
            while ((right - left + 1) - maxFreq > k) {
                freq[s.charAt(left) - 'A']--;
                left++;
            }
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
        python: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        freq = {}
        left = 0
        max_len = 0
        for right in range(len(s)):
            freq[s[right]] = freq.get(s[right], 0) + 1
            max_freq = max(freq.values())
            while (right - left + 1) - max_freq > k:
                freq[s[left]] -= 1
                left += 1
            max_len = max(max_len, right - left + 1)
        return max_len`,
        typescript: `function characterReplacement(s: string, k: number): number {
  const freq = new Array(26).fill(0);
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    freq[s.charCodeAt(right) - 65]++;
    const maxFreq = Math.max(...freq);
    while ((right - left + 1) - maxFreq > k) {
      freq[s.charCodeAt(left) - 65]--;
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`
      }
    },
    optimalSolution: {
      intuition: 'Optimized O(N) Sliding Window: Notice that `maxFreq` only needs to be updated when a new character count exceeds it (we never need to decrease `maxFreq` because a smaller `maxFreq` cannot yield a longer valid window than we have already found). When invalid, we only need to slide the window by 1 step (`if` instead of `while`).',
      steps: [
        '1. Initialize `freq` array of size 26, `left = 0`, `maxFreq = 0`, `maxLen = 0`.',
        '2. For `right` from 0 to n - 1:',
        '   - `freq[s[right] - "A"]++`',
        '   - `maxFreq = max(maxFreq, freq[s[right] - "A"])`',
        '   - If `(right - left + 1) - maxFreq > k`: decrement `freq[s[left] - "A"]`, `left++`',
        '   - `maxLen = max(maxLen, right - left + 1)`',
        '3. Return `maxLen`.'
      ],
      timeComplexity: 'O(N) — Single pass, constant time per character.',
      spaceComplexity: 'O(1) — Fixed 26-length array.',
      code: {
        cpp: `class Solution {
public:
    int characterReplacement(string s, int k) {
        vector<int> freq(26, 0);
        int left = 0, maxFreq = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            maxFreq = max(maxFreq, ++freq[s[right] - 'A']);
            if ((right - left + 1) - maxFreq > k) {
                freq[s[left] - 'A']--;
                left++;
            }
            maxLen = max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`,
        java: `class Solution {
    public int characterReplacement(String s, int k) {
        int[] freq = new int[26];
        int left = 0, maxFreq = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            maxFreq = Math.max(maxFreq, ++freq[s.charAt(right) - 'A']);
            if ((right - left + 1) - maxFreq > k) {
                freq[s.charAt(left) - 'A']--;
                left++;
            }
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
        python: `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}
        left = 0
        max_freq = 0
        max_len = 0
        for right in range(len(s)):
            count[s[right]] = count.get(s[right], 0) + 1
            max_freq = max(max_freq, count[s[right]])
            if (right - left + 1) - max_freq > k:
                count[s[left]] -= 1
                left += 1
            max_len = max(max_len, right - left + 1)
        return max_len`,
        typescript: `function characterReplacement(s: string, k: number): number {
  const freq = new Array(26).fill(0);
  let left = 0, maxFreq = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    const idx = s.charCodeAt(right) - 65;
    freq[idx]++;
    maxFreq = Math.max(maxFreq, freq[idx]);
    if ((right - left + 1) - maxFreq > k) {
      freq[s.charCodeAt(left) - 65]--;
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`
      }
    }
  },

  'permutation-in-string': {
    statement: 'Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise. In other words, return true if one of s1\'s permutations is the substring of s2.',
    examples: [
      { input: 's1 = "ab", s2 = "eidbaooo"', output: 'true', explanation: 's2 contains one permutation of s1 ("ba").' },
      { input: 's1 = "ab", s2 = "eidboaoo"', output: 'false' }
    ],
    constraints: [
      '1 <= s1.length, s2.length <= 10^4',
      's1 and s2 consist of lowercase English letters.'
    ],
    optimalSolution: {
      intuition: 'Fixed Sliding Window: A permutation of s1 is an anagram of length s1.length(). Maintain a sliding window of size `len(s1)` in s2 and compare character frequency arrays of size 26 in O(1) time using a matches count or array equality.',
      steps: [
        '1. If len(s1) > len(s2), return false.',
        '2. Compute frequency array `count1` for s1 and initial window in s2 `count2`.',
        '3. If `count1 == count2`, return true.',
        '4. Slide window across s2: add `s2[i]`, remove `s2[i - len(s1)]`.',
        '5. If at any position `count1 == count2`, return true.',
        '6. Return false if window reaches end without match.'
      ],
      timeComplexity: 'O(26 * N) = O(N) — Where N is length of s2.',
      spaceComplexity: 'O(1) — Fixed 26-size frequency arrays.',
      code: {
        cpp: `class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        int n1 = s1.length(), n2 = s2.length();
        if (n1 > n2) return false;
        
        vector<int> count1(26, 0), count2(26, 0);
        for (int i = 0; i < n1; i++) {
            count1[s1[i] - 'a']++;
            count2[s2[i] - 'a']++;
        }
        if (count1 == count2) return true;
        
        for (int i = n1; i < n2; i++) {
            count2[s2[i] - 'a']++;
            count2[s2[i - n1] - 'a']--;
            if (count1 == count2) return true;
        }
        return false;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int n1 = s1.length(), n2 = s2.length();
        if (n1 > n2) return false;
        
        int[] count1 = new int[26];
        int[] count2 = new int[26];
        for (int i = 0; i < n1; i++) {
            count1[s1.charAt(i) - 'a']++;
            count2[s2.charAt(i) - 'a']++;
        }
        if (Arrays.equals(count1, count2)) return true;
        
        for (int i = n1; i < n2; i++) {
            count2[s2.charAt(i) - 'a']++;
            count2[s2.charAt(i - n1) - 'a']--;
            if (Arrays.equals(count1, count2)) return true;
        }
        return false;
    }
}`,
        python: `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        n1, n2 = len(s1), len(s2)
        if n1 > n2:
            return False
            
        c1 = [0] * 26
        c2 = [0] * 26
        for i in range(n1):
            c1[ord(s1[i]) - ord('a')] += 1
            c2[ord(s2[i]) - ord('a')] += 1
            
        if c1 == c2:
            return True
            
        for i in range(n1, n2):
            c2[ord(s2[i]) - ord('a')] += 1
            c2[ord(s2[i - n1]) - ord('a')] -= 1
            if c1 == c2:
                return True
        return False`,
        typescript: `function checkInclusion(s1: string, s2: string): boolean {
  const n1 = s1.length, n2 = s2.length;
  if (n1 > n2) return false;
  
  const c1 = new Array(26).fill(0);
  const c2 = new Array(26).fill(0);
  const base = 'a'.charCodeAt(0);
  
  for (let i = 0; i < n1; i++) {
    c1[s1.charCodeAt(i) - base]++;
    c2[s2.charCodeAt(i) - base]++;
  }
  
  const matches = (a: number[], b: number[]) => a.every((v, i) => v === b[i]);
  if (matches(c1, c2)) return true;
  
  for (let i = n1; i < n2; i++) {
    c2[s2.charCodeAt(i) - base]++;
    c2[s2.charCodeAt(i - n1) - base]--;
    if (matches(c1, c2)) return true;
  }
  return false;
}`
      }
    }
  },

  'minimum-window-substring': {
    statement: 'Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string "".',
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: 'The minimum window substring "BANC" includes \'A\', \'B\', and \'C\' from string t.' },
      { input: 's = "a", t = "a"', output: '"a"' },
      { input: 's = "a", t = "aa"', output: '""', explanation: 'Both \'a\'s from t must be included, so no valid substring exists.' }
    ],
    constraints: [
      'm == s.length',
      'n == t.length',
      '1 <= m, n <= 10^5',
      's and t consist of uppercase and lowercase English letters.'
    ],
    optimalSolution: {
      intuition: 'Sliding Window + Character Count: Build frequency map of t (`need`). Expand `right` until all required characters are satisfied (`matched == requiredUnique`). Then contract `left` as much as possible to find the minimum window while maintaining the match.',
      steps: [
        '1. If t is empty or s is shorter than t, return "".',
        '2. Count frequencies of characters in `t`. Track `needCount = t.length()`.',
        '3. Expand `right`: if `freq[s[right]] > 0`, decrement `needCount`. Decrement `freq[s[right]]`.',
        '4. While `needCount == 0` (window contains all characters of t):',
        '   - Update `minLen` and `startIdx` if `right - left + 1 < minLen`.',
        '   - Increment `freq[s[left]]`. If `freq[s[left]] > 0`, `needCount++`.',
        '   - `left++`.',
        '5. Return substring from `startIdx` of length `minLen` (or "" if minLen was never updated).'
      ],
      timeComplexity: 'O(M + N) — Each character in s is visited at most twice by left and right pointers.',
      spaceComplexity: 'O(1) — Fixed 128/256 size ASCII frequency table.',
      code: {
        cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        if (s.empty() || t.empty() || s.length() < t.length()) return "";
        
        vector<int> map(128, 0);
        for (char c : t) map[c]++;
        
        int count = t.length();
        int left = 0, minLen = INT_MAX, startIndex = 0;
        
        for (int right = 0; right < s.length(); right++) {
            if (map[s[right]] > 0) count--;
            map[s[right]]--;
            
            while (count == 0) {
                if (right - left + 1 < minLen) {
                    minLen = right - left + 1;
                    startIndex = left;
                }
                map[s[left]]++;
                if (map[s[left]] > 0) count++;
                left++;
            }
        }
        return minLen == INT_MAX ? "" : s.substr(startIndex, minLen);
    }
};`,
        java: `class Solution {
    public String minWindow(String s, String t) {
        if (s.length() < t.length()) return "";
        int[] map = new int[128];
        for (char c : t.toCharArray()) map[c]++;
        
        int count = t.length();
        int left = 0, minLen = Integer.MAX_VALUE, start = 0;
        
        for (int right = 0; right < s.length(); right++) {
            if (map[s.charAt(right)] > 0) count--;
            map[s.charAt(right)]--;
            
            while (count == 0) {
                if (right - left + 1 < minLen) {
                    minLen = right - left + 1;
                    start = left;
                }
                map[s.charAt(left)]++;
                if (map[s.charAt(left)] > 0) count++;
                left++;
            }
        }
        return minLen == Integer.MAX_VALUE ? "" : s.substring(start, start + minLen);
    }
}`,
        python: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        if not s or not t or len(s) < len(t):
            return ""
            
        import collections
        target_counts = collections.Counter(t)
        required = len(target_counts)
        
        window_counts = {}
        formed = 0
        left = 0
        ans = (float("inf"), 0, 0)
        
        for right, char in enumerate(s):
            window_counts[char] = window_counts.get(char, 0) + 1
            if char in target_counts and window_counts[char] == target_counts[char]:
                formed += 1
                
            while left <= right and formed == required:
                if (right - left + 1) < ans[0]:
                    ans = (right - left + 1, left, right)
                window_counts[s[left]] -= 1
                if s[left] in target_counts and window_counts[s[left]] < target_counts[s[left]]:
                    formed -= 1
                left += 1
                
        return "" if ans[0] == float("inf") else s[ans[1] : ans[2] + 1]`,
        typescript: `function minWindow(s: string, t: string): string {
  if (s.length < t.length) return '';
  const map = new Array(128).fill(0);
  for (let i = 0; i < t.length; i++) map[t.charCodeAt(i)]++;
  
  let count = t.length;
  let left = 0, minLen = Infinity, start = 0;
  
  for (let right = 0; right < s.length; right++) {
    const code = s.charCodeAt(right);
    if (map[code] > 0) count--;
    map[code]--;
    
    while (count === 0) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        start = left;
      }
      const leftCode = s.charCodeAt(left);
      map[leftCode]++;
      if (map[leftCode] > 0) count++;
      left++;
    }
  }
  return minLen === Infinity ? '' : s.substring(start, start + minLen);
}`
      }
    }
  },

  'sliding-window-maximum': {
    statement: 'You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position. Return the max sliding window.',
    examples: [
      { input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]', explanation: 'Window positions and max: [1 3 -1] -> 3, [3 -1 -3] -> 3, [-1 -3 5] -> 5, [-3 5 3] -> 5, [5 3 6] -> 6, [3 6 7] -> 7.' },
      { input: 'nums = [1], k = 1', output: '[1]' }
    ],
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
      '1 <= k <= nums.length'
    ],
    optimalSolution: {
      intuition: 'Monotonic Decreasing Deque: Store indices in a deque in decreasing order of their corresponding values. For each element: remove indices that fall outside the window (`< i - k + 1`), remove indices with values smaller than current from back of deque, push current index. The front of deque always holds the maximum of the current window.',
      steps: [
        '1. Initialize deque `dq` storing indices and result array `ans`.',
        '2. For each index i from 0 to n - 1:',
        '   - If `!dq.empty()` and `dq.front() == i - k`: pop front (out of window).',
        '   - While `!dq.empty()` and `nums[dq.back()] <= nums[i]`: pop back (smaller elements cannot be max).',
        '   - Push `i` to back of `dq`.',
        '   - If `i >= k - 1`: append `nums[dq.front()]` to `ans`.',
        '3. Return `ans`.'
      ],
      timeComplexity: 'O(N) — Every element index is pushed and popped from deque at most once.',
      spaceComplexity: 'O(K) — Auxiliary space for the deque storing at most K indices.',
      code: {
        cpp: `class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq;
        vector<int> ans;
        for (int i = 0; i < nums.size(); i++) {
            if (!dq.empty() && dq.front() == i - k) dq.pop_front();
            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
            dq.push_back(i);
            if (i >= k - 1) ans.push_back(nums[dq.front()]);
        }
        return ans;
    }
};`,
        java: `import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] ans = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() == i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) {
                ans[i - k + 1] = nums[dq.peekFirst()];
            }
        }
        return ans;
    }
}`,
        python: `from collections import deque

class Solution:
    def maxSlidingWindow(self, nums: list[int], k: int) -> list[int]:
        dq = deque()
        ans = []
        for i, n in enumerate(nums):
            if dq and dq[0] == i - k:
                dq.popleft()
            while dq and nums[dq[-1]] <= n:
                dq.pop()
            dq.append(i)
            if i >= k - 1:
                ans.append(nums[dq[0]])
        return ans`,
        typescript: `function maxSlidingWindow(nums: number[], k: number): number[] {
  const dq: number[] = [];
  const ans: number[] = [];
  
  for (let i = 0; i < nums.length; i++) {
    if (dq.length && dq[0] === i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) {
      ans.push(nums[dq[0]]);
    }
  }
  return ans;
}`
      }
    }
  }
};
