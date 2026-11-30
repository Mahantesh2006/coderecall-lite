import { StriverProblemData } from '../striverSolutionsLibrary';

export const ARRAYS_SOLUTIONS: Record<string, StriverProblemData> = {
  'contains-duplicate': {
    statement: 'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true', explanation: '1 appears at index 0 and 3.' },
      { input: 'nums = [1,2,3,4]', output: 'false', explanation: 'All elements are distinct.' },
      { input: 'nums = [1,1,1,3,3,4,3,2,4,2]', output: 'true' }
    ],
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^9 <= nums[i] <= 10^9'
    ],
    bruteForce: {
      intuition: 'Compare every element with every other element using two nested loops. If any pair is identical, duplicate exists.',
      steps: [
        '1. Loop i from 0 to n - 1.',
        '2. Loop j from i + 1 to n - 1.',
        '3. If nums[i] == nums[j], return true.',
        '4. If loops finish without finding duplicates, return false.'
      ],
      timeComplexity: 'O(N^2) — Nested loops over N elements.',
      spaceComplexity: 'O(1) — No extra memory.',
      code: {
        cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
};`,
        java: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
}`,
        python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                if nums[i] == nums[j]:
                    return True
        return False`,
        typescript: `function containsDuplicate(nums: number[]): boolean {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) return true;
    }
  }
  return false;
}`
      }
    },
    betterApproach: {
      intuition: 'Sort the array first. If any duplicates exist, they will be adjacent to each other in sorted order. We can check adjacent elements in one linear scan.',
      steps: [
        '1. Sort nums in non-decreasing order.',
        '2. Loop i from 0 to n - 2.',
        '3. If nums[i] == nums[i + 1], return true.',
        '4. Return false if no adjacent elements match.'
      ],
      timeComplexity: 'O(N log N) — Due to sorting the array.',
      spaceComplexity: 'O(1) or O(log N) — Depending on sorting implementation.',
      code: {
        cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        for (int i = 0; i < (int)nums.size() - 1; i++) {
            if (nums[i] == nums[i + 1]) return true;
        }
        return false;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        Arrays.sort(nums);
        for (int i = 0; i < nums.length - 1; i++) {
            if (nums[i] == nums[i + 1]) return true;
        }
        return false;
    }
}`,
        python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        nums.sort()
        for i in range(len(nums) - 1):
            if nums[i] == nums[i + 1]:
                return True
        return False`,
        typescript: `function containsDuplicate(nums: number[]): boolean {
  nums.sort((a, b) => a - b);
  for (let i = 0; i < nums.length - 1; i++) {
    if (nums[i] === nums[i + 1]) return true;
  }
  return false;
}`
      }
    },
    optimalSolution: {
      intuition: 'Use a Hash Set to track numbers seen so far. As we iterate through nums, check if the current number is already in the set. If it is, a duplicate is found in O(1) average time.',
      steps: [
        '1. Initialize an empty hash set.',
        '2. Traverse each number in nums.',
        '3. If the number is already in the set, return true.',
        '4. Otherwise, insert it into the set.',
        '5. If the loop terminates without finding a duplicate, return false.'
      ],
      timeComplexity: 'O(N) — Single pass with O(1) hash set lookups and insertions.',
      spaceComplexity: 'O(N) — Storing up to N elements in the hash set.',
      code: {
        cpp: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;
        for (int x : nums) {
            if (seen.count(x)) return true;
            seen.insert(x);
        }
        return false;
    }
};`,
        java: `import java.util.HashSet;
import java.util.Set;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (!seen.add(x)) return true;
        }
        return false;
    }
}`,
        python: `class Solution:
    def containsDuplicate(self, nums: list[int]) -> bool:
        seen = set()
        for x in nums:
            if x in seen:
                return True
            seen.add(x)
        return False`,
        typescript: `function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const x of nums) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}`
      }
    }
  },

  'valid-anagram': {
    statement: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise. An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' }
    ],
    constraints: [
      '1 <= s.length, t.length <= 5 * 10^4',
      's and t consist of lowercase English letters.'
    ],
    bruteForce: {
      intuition: 'Sort both strings and check if they are identical. If they are anagrams, their sorted characters will match identically at every position.',
      steps: [
        '1. If lengths of s and t differ, return false.',
        '2. Sort s and sort t.',
        '3. Compare the sorted strings. If identical, return true, else false.'
      ],
      timeComplexity: 'O(N log N) — Where N is the length of strings s and t.',
      spaceComplexity: 'O(1) or O(N) — Depending on whether strings are mutable.',
      code: {
        cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.length() != t.length()) return false;
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());
        return s == t;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        char[] sArr = s.toCharArray();
        char[] tArr = t.toCharArray();
        Arrays.sort(sArr);
        Arrays.sort(tArr);
        return Arrays.equals(sArr, tArr);
    }
}`,
        python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        return sorted(s) == sorted(t)`,
        typescript: `function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  return s.split('').sort().join('') === t.split('').sort().join('');
}`
      }
    },
    optimalSolution: {
      intuition: 'Use a fixed-size frequency array of 26 integers for lowercase English letters. Increment counts for characters in s and decrement counts for characters in t. If all counts end at 0, s and t are anagrams.',
      steps: [
        '1. If s.length() != t.length(), return false.',
        '2. Initialize a frequency array count of size 26 with 0s.',
        '3. Traverse both strings simultaneously: count[s[i] - "a"]++, count[t[i] - "a"]--.',
        '4. Check if all elements in count array are 0. If any element != 0, return false.',
        '5. Return true.'
      ],
      timeComplexity: 'O(N) — Single pass over string length N.',
      spaceComplexity: 'O(1) — Fixed 26-element array regardless of input size.',
      code: {
        cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.length() != t.length()) return false;
        vector<int> freq(26, 0);
        for (int i = 0; i < s.length(); i++) {
            freq[s[i] - 'a']++;
            freq[t[i] - 'a']--;
        }
        for (int count : freq) {
            if (count != 0) return false;
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int count : freq) {
            if (count != 0) return false;
        }
        return true;
    }
}`,
        python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        freq = [0] * 26
        for i in range(len(s)):
            freq[ord(s[i]) - ord('a')] += 1
            freq[ord(t[i]) - ord('a')] -= 1
        return all(c == 0 for c in freq)`,
        typescript: `function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const freq = new Array(26).fill(0);
  const base = 'a'.charCodeAt(0);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - base]++;
    freq[t.charCodeAt(i) - base]--;
  }
  return freq.every(count => count === 0);
}`
      }
    }
  },

  'group-anagrams': {
    statement: 'Given an array of strings strs, group the anagrams together. You can return the answer in any order.',
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { input: 'strs = [""]', output: '[[""]]' },
      { input: 'strs = ["a"]', output: '[["a"]]' }
    ],
    constraints: [
      '1 <= strs.length <= 10^4',
      '0 <= strs[i].length <= 100',
      'strs[i] consists of lowercase English letters.'
    ],
    betterApproach: {
      intuition: 'Every anagram group has the same sorted string representation. We can sort each string to form a canonical key, and group strings in a hash map: Map<SortedKey, List<OriginalString>>.',
      steps: [
        '1. Initialize a hash map `mp` where key is string and value is vector of strings.',
        '2. For each string `s` in `strs`, create `key = sort(s)`.',
        '3. Append `s` to `mp[key]`.',
        '4. Extract all grouped values from `mp` and return.'
      ],
      timeComplexity: 'O(N * K log K) — Where N is number of strings, and K is max string length.',
      spaceComplexity: 'O(N * K) — Hash map storing all strings and keys.',
      code: {
        cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> mp;
        for (const string& s : strs) {
            string key = s;
            sort(key.begin(), key.end());
            mp[key].push_back(s);
        }
        vector<vector<string>> result;
        for (auto& pair : mp) {
            result.push_back(move(pair.second));
        }
        return result;
    }
};`,
        java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
        python: `from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = defaultdict(list)
        for s in strs:
            key = "".join(sorted(s))
            groups[key].append(s)
        return list(groups.values())`,
        typescript: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key)!.push(s);
  }
  return Array.from(map.values());
}`
      }
    },
    optimalSolution: {
      intuition: 'Instead of sorting (O(K log K)), build a 26-character frequency count tuple/string as the hash map key in O(K) time per string.',
      steps: [
        '1. Initialize a hash map mapping frequency signatures to lists of strings.',
        '2. For each string, compute a 26-integer character count.',
        '3. Serialize this count into a key (e.g. tuple or delimited string).',
        '4. Add the string to the map under this key.',
        '5. Collect and return all grouped lists.'
      ],
      timeComplexity: 'O(N * K) — Linear scan over each character of each string.',
      spaceComplexity: 'O(N * K) — Storage for groups in hash table.',
      code: {
        cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> mp;
        for (const string& s : strs) {
            int count[26] = {0};
            for (char c : s) count[c - 'a']++;
            string key = "";
            for (int i = 0; i < 26; i++) {
                key += "#" + to_string(count[i]);
            }
            mp[key].push_back(s);
        }
        vector<vector<string>> result;
        for (auto& pair : mp) {
            result.push_back(move(pair.second));
        }
        return result;
    }
};`,
        java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> map = new HashMap<>();
        for (String s : strs) {
            int[] count = new int[26];
            for (char c : s.toCharArray()) count[c - 'a']++;
            StringBuilder sb = new StringBuilder();
            for (int c : count) {
                sb.append('#').append(c);
            }
            String key = sb.toString();
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(map.values());
    }
}`,
        python: `from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = defaultdict(list)
        for s in strs:
            count = [0] * 26
            for c in s:
                count[ord(c) - ord('a')] += 1
            groups[tuple(count)].append(s)
        return list(groups.values())`,
        typescript: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();
  for (const s of strs) {
    const count = new Array(26).fill(0);
    const base = 'a'.charCodeAt(0);
    for (let i = 0; i < s.length; i++) {
      count[s.charCodeAt(i) - base]++;
    }
    const key = count.join('#');
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(s);
  }
  return Array.from(map.values());
}`
      }
    }
  },

  'top-k-frequent-elements': {
    statement: 'Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.',
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' },
      { input: 'nums = [1], k = 1', output: '[1]' }
    ],
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
      'k is in the range [1, the number of unique elements in the array].',
      'It is guaranteed that the answer is unique.'
    ],
    betterApproach: {
      intuition: 'Count frequencies using a Hash Map, then maintain a Min-Heap of size k. We push each element into the min-heap; if size exceeds k, we pop the minimum. The heap retains the k most frequent elements.',
      steps: [
        '1. Count frequency of each number in `nums` using a hash map.',
        '2. Use a min-heap storing pairs of `(frequency, number)`.',
        '3. For each number in the map, push to heap. If heap size > k, pop.',
        '4. Extract the k elements remaining in the heap and return.'
      ],
      timeComplexity: 'O(N log k) — Where N is number of unique elements and heap size is k.',
      spaceComplexity: 'O(N + k) — Hash map + min-heap.',
      code: {
        cpp: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;
        
        using P = pair<int, int>; // freq, val
        priority_queue<P, vector<P>, greater<P>> minHeap;
        
        for (auto& [val, freq] : count) {
            minHeap.push({freq, val});
            if (minHeap.size() > k) {
                minHeap.pop();
            }
        }
        
        vector<int> result;
        while (!minHeap.empty()) {
            result.push_back(minHeap.top().second);
            minHeap.pop();
        }
        return result;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : nums) count.put(x, count.getOrDefault(x, 0) + 1);
        
        PriorityQueue<Integer> heap = new PriorityQueue<>(
            Comparator.comparingInt(count::get)
        );
        for (int n : count.keySet()) {
            heap.add(n);
            if (heap.size() > k) heap.poll();
        }
        
        int[] top = new int[k];
        for (int i = 0; i < k; i++) {
            top[i] = heap.poll();
        }
        return top;
    }
}`,
        python: `import heapq
from collections import Counter

class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        count = Counter(nums)
        return heapq.nlargest(k, count.keys(), key=count.get)`,
        typescript: `function topKFrequent(nums: number[], k: number): number[] {
  const map = new Map<number, number>();
  for (const n of nums) map.set(n, (map.get(n) || 0) + 1);
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(entry => entry[0]);
}`
      }
    },
    optimalSolution: {
      intuition: 'Bucket Sort: Since maximum possible frequency of any element is N (the length of nums), create an array of buckets from index 0 to N where bucket[f] holds all numbers with frequency f. Iterate buckets backwards from N to 0 to gather the top k elements in O(N) time.',
      steps: [
        '1. Build frequency map of nums.',
        '2. Create an array of buckets of size n + 1, where index i is a list of numbers that appear i times.',
        '3. Place each unique number into bucket[freq].',
        '4. Iterate from index n down to 1. Append numbers from bucket[i] to result until result has k elements.',
        '5. Return result.'
      ],
      timeComplexity: 'O(N) — One pass for counting, one pass for bucketing, one pass from high to low frequencies.',
      spaceComplexity: 'O(N) — Bucket array and frequency hash map.',
      code: {
        cpp: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        int n = nums.size();
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;
        
        vector<vector<int>> buckets(n + 1);
        for (auto& [val, freq] : count) {
            buckets[freq].push_back(val);
        }
        
        vector<int> result;
        for (int i = n; i >= 0 && result.size() < k; i--) {
            for (int val : buckets[i]) {
                result.push_back(val);
                if (result.size() == k) break;
            }
        }
        return result;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : nums) count.put(x, count.getOrDefault(x, 0) + 1);
        
        List<Integer>[] buckets = new List[nums.length + 1];
        for (int key : count.keySet()) {
            int freq = count.get(key);
            if (buckets[freq] == null) buckets[freq] = new ArrayList<>();
            buckets[freq].add(key);
        }
        
        int[] result = new int[k];
        int idx = 0;
        for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {
            if (buckets[i] != null) {
                for (int num : buckets[i]) {
                    result[idx++] = num;
                    if (idx == k) break;
                }
            }
        }
        return result;
    }
}`,
        python: `from collections import Counter

class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        count = Counter(nums)
        buckets = [[] for _ in range(len(nums) + 1)]
        for num, freq in count.items():
            buckets[freq].append(num)
            
        res = []
        for i in range(len(buckets) - 1, 0, -1):
            for num in buckets[i]:
                res.append(num)
                if len(res) == k:
                    return res
        return res`,
        typescript: `function topKFrequent(nums: number[], k: number): number[] {
  const count = new Map<number, number>();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
  
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of count.entries()) {
    buckets[freq].push(num);
  }
  
  const res: number[] = [];
  for (let i = buckets.length - 1; i >= 0 && res.length < k; i--) {
    for (const num of buckets[i]) {
      res.push(num);
      if (res.length === k) return res;
    }
  }
  return res;
}`
      }
    }
  },

  'product-of-array-except-self': {
    statement: 'Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.',
    examples: [
      { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]' },
      { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]' }
    ],
    constraints: [
      '2 <= nums.length <= 10^5',
      '-30 <= nums[i] <= 30',
      'The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.'
    ],
    betterApproach: {
      intuition: 'Every element answer[i] is the product of all elements to its left (prefix product) multiplied by all elements to its right (suffix product). Compute prefix and suffix arrays in two linear passes, then combine them.',
      steps: [
        '1. Create prefix array where prefix[i] = prefix[i-1] * nums[i-1].',
        '2. Create suffix array where suffix[i] = suffix[i+1] * nums[i+1].',
        '3. For each i, answer[i] = prefix[i] * suffix[i].',
        '4. Return answer.'
      ],
      timeComplexity: 'O(N) — Three passes of length N.',
      spaceComplexity: 'O(N) — Auxiliary prefix and suffix arrays.',
      code: {
        cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> prefix(n, 1), suffix(n, 1), ans(n);
        for (int i = 1; i < n; i++) {
            prefix[i] = prefix[i - 1] * nums[i - 1];
        }
        for (int i = n - 2; i >= 0; i--) {
            suffix[i] = suffix[i + 1] * nums[i + 1];
        }
        for (int i = 0; i < n; i++) {
            ans[i] = prefix[i] * suffix[i];
        }
        return ans;
    }
};`,
        java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] prefix = new int[n];
        int[] suffix = new int[n];
        int[] ans = new int[n];
        
        prefix[0] = 1;
        for (int i = 1; i < n; i++) prefix[i] = prefix[i - 1] * nums[i - 1];
        
        suffix[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--) suffix[i] = suffix[i + 1] * nums[i + 1];
        
        for (int i = 0; i < n; i++) ans[i] = prefix[i] * suffix[i];
        return ans;
    }
}`,
        python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        prefix = [1] * n
        suffix = [1] * n
        ans = [0] * n
        
        for i in range(1, n):
            prefix[i] = prefix[i - 1] * nums[i - 1]
        for i in range(n - 2, -1, -1):
            suffix[i] = suffix[i + 1] * nums[i + 1]
        for i in range(n):
            ans[i] = prefix[i] * suffix[i]
        return ans`,
        typescript: `function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const prefix = new Array(n).fill(1);
  const suffix = new Array(n).fill(1);
  const ans = new Array(n);
  
  for (let i = 1; i < n; i++) prefix[i] = prefix[i - 1] * nums[i - 1];
  for (let i = n - 2; i >= 0; i--) suffix[i] = suffix[i + 1] * nums[i + 1];
  for (let i = 0; i < n; i++) ans[i] = prefix[i] * suffix[i];
  return ans;
}`
      }
    },
    optimalSolution: {
      intuition: 'Optimize space to O(1) extra space. Store prefix products directly in the output array. Then traverse backwards with a single running suffix variable, multiplying it into the output array in-place.',
      steps: [
        '1. Initialize output array `ans` of size n with ans[0] = 1.',
        '2. Left pass: ans[i] = ans[i - 1] * nums[i - 1]. Now ans[i] contains product of all elements to the left.',
        '3. Initialize running variable suffix = 1.',
        '4. Right pass from n - 1 down to 0: ans[i] *= suffix, then update suffix *= nums[i].',
        '5. Return ans.'
      ],
      timeComplexity: 'O(N) — Two passes over array of size N.',
      spaceComplexity: 'O(1) — Constant extra space (output array does not count as auxiliary space).',
      code: {
        cpp: `class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> ans(n, 1);
        for (int i = 1; i < n; i++) {
            ans[i] = ans[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
};`,
        java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        ans[0] = 1;
        for (int i = 1; i < n; i++) {
            ans[i] = ans[i - 1] * nums[i - 1];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] *= suffix;
            suffix *= nums[i];
        }
        return ans;
    }
}`,
        python: `class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        ans = [1] * n
        for i in range(1, n):
            ans[i] = ans[i - 1] * nums[i - 1]
            
        suffix = 1
        for i in range(n - 1, -1, -1):
            ans[i] *= suffix
            suffix *= nums[i]
        return ans`,
        typescript: `function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const ans = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    ans[i] = ans[i - 1] * nums[i - 1];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    ans[i] *= suffix;
    suffix *= nums[i];
  }
  return ans;
}`
      }
    }
  },

  'valid-sudoku': {
    statement: 'Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules: Each row must contain the digits 1-9 without repetition. Each column must contain the digits 1-9 without repetition. Each of the nine 3 x 3 sub-boxes of the grid must contain the digits 1-9 without repetition. (A Sudoku board could be valid even if it is not solvable).',
    examples: [
      {
        input: 'board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]',
        output: 'true'
      }
    ],
    constraints: [
      'board.length == 9',
      'board[i].length == 9',
      'board[i][j] is a digit 1-9 or "."'
    ],
    optimalSolution: {
      intuition: 'Use 2D boolean frequency arrays or bitmasks for rows, columns, and 3x3 boxes. The 3x3 box index for cell (r, c) is `(r / 3) * 3 + (c / 3)`. In a single pass over 81 cells, verify that no digit repeats in its corresponding row, column, or box.',
      steps: [
        '1. Initialize boolean matrices: `rows[9][9]`, `cols[9][9]`, `boxes[9][9]` to false.',
        '2. Loop r from 0 to 8 and c from 0 to 8.',
        '3. If `board[r][c] == "."`, continue.',
        '4. Convert char to index `d = board[r][c] - "1"`. Box index `b = (r / 3) * 3 + (c / 3)`.',
        '5. If `rows[r][d]` or `cols[c][d]` or `boxes[b][d]` is already true, return false.',
        '6. Set `rows[r][d] = cols[c][d] = boxes[b][d] = true`.',
        '7. If all cells validate, return true.'
      ],
      timeComplexity: 'O(1) — Fixed 9x9 = 81 cells.',
      spaceComplexity: 'O(1) — Fixed tracking arrays of constant size 9x9.',
      code: {
        cpp: `class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        bool rows[9][9] = {false};
        bool cols[9][9] = {false};
        bool boxes[9][9] = {false};
        
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int num = board[r][c] - '1';
                int boxIdx = (r / 3) * 3 + (c / 3);
                
                if (rows[r][num] || cols[c][num] || boxes[boxIdx][num]) {
                    return false;
                }
                rows[r][num] = cols[c][num] = boxes[boxIdx][num] = true;
            }
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean isValidSudoku(char[][] board) {
        boolean[][] rows = new boolean[9][9];
        boolean[][] cols = new boolean[9][9];
        boolean[][] boxes = new boolean[9][9];
        
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int num = board[r][c] - '1';
                int boxIdx = (r / 3) * 3 + (c / 3);
                
                if (rows[r][num] || cols[c][num] || boxes[boxIdx][num]) {
                    return false;
                }
                rows[r][num] = cols[c][num] = boxes[boxIdx][num] = true;
            }
        }
        return true;
    }
}`,
        python: `class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        rows = [set() for _ in range(9)]
        cols = [set() for _ in range(9)]
        boxes = [set() for _ in range(9)]
        
        for r in range(9):
            for c in range(9):
                val = board[r][c]
                if val == '.':
                    continue
                box_idx = (r // 3) * 3 + (c // 3)
                if val in rows[r] or val in cols[c] or val in boxes[box_idx]:
                    return False
                rows[r].add(val)
                cols[c].add(val)
                boxes[box_idx].add(val)
        return True`,
        typescript: `function isValidSudoku(board: string[][]): boolean {
  const rows: boolean[][] = Array.from({ length: 9 }, () => Array(9).fill(false));
  const cols: boolean[][] = Array.from({ length: 9 }, () => Array(9).fill(false));
  const boxes: boolean[][] = Array.from({ length: 9 }, () => Array(9).fill(false));
  
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const char = board[r][c];
      if (char === '.') continue;
      const num = char.charCodeAt(0) - '1'.charCodeAt(0);
      const boxIdx = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      
      if (rows[r][num] || cols[c][num] || boxes[boxIdx][num]) {
        return false;
      }
      rows[r][num] = cols[c][num] = boxes[boxIdx][num] = true;
    }
  }
  return true;
}`
      }
    }
  },

  'encode-and-decode-strings': {
    statement: 'Design an algorithm to encode a list of strings to a string. The encoded string is then sent over the network and is decoded back to the original list of strings. Please implement encode and decode.',
    examples: [
      { input: 'dummy_input = ["Hello","World"]', output: '["Hello","World"]' },
      { input: 'dummy_input = [""]', output: '[""]' }
    ],
    constraints: [
      '1 <= strs.length <= 200',
      '0 <= strs[i].length <= 200',
      'strs[i] contains any possible characters out of 256 valid ASCII characters.'
    ],
    optimalSolution: {
      intuition: 'Use Length-Prefix Encoding: Format each string as `length + "#" + string`. During decoding, read digits until "#" is reached to determine the exact length of the following string, extract the substring, and continue.',
      steps: [
        '1. Encode: For each string s in strs, append `to_string(s.length()) + "#" + s` to a stringbuilder.',
        '2. Decode: Maintain pointer i = 0. Find the next delimiter "#" at index j.',
        '3. Parse length `len = stoi(s.substr(i, j - i))`.',
        '4. Extract substring from `j + 1` of length `len` and push to result list.',
        '5. Advance pointer `i = j + 1 + len` and repeat until end of string.',
        '6. Return decoded list.'
      ],
      timeComplexity: 'O(N) — Linear time to encode and decode total character length N.',
      spaceComplexity: 'O(1) — Extra auxiliary space (excluding result containers).',
      code: {
        cpp: `class Codec {
public:
    string encode(vector<string>& strs) {
        string encoded = "";
        for (const string& s : strs) {
            encoded += to_string(s.length()) + "#" + s;
        }
        return encoded;
    }

    vector<string> decode(string s) {
        vector<string> result;
        int i = 0, n = s.length();
        while (i < n) {
            int hashPos = s.find('#', i);
            int len = stoi(s.substr(i, hashPos - i));
            result.push_back(s.substr(hashPos + 1, len));
            i = hashPos + 1 + len;
        }
        return result;
    }
};`,
        java: `import java.util.*;

public class Codec {
    public String encode(List<String> strs) {
        StringBuilder sb = new StringBuilder();
        for (String s : strs) {
            sb.append(s.length()).append('#').append(s);
        }
        return sb.toString();
    }

    public List<String> decode(String s) {
        List<String> result = new ArrayList<>();
        int i = 0;
        while (i < s.length()) {
            int hashPos = s.indexOf('#', i);
            int len = Integer.parseInt(s.substring(i, hashPos));
            result.add(s.substring(hashPos + 1, hashPos + 1 + len));
            i = hashPos + 1 + len;
        }
        return result;
    }
}`,
        python: `class Codec:
    def encode(self, strs: list[str]) -> str:
        res = ""
        for s in strs:
            res += f"{len(s)}#{s}"
        return res

    def decode(self, s: str) -> list[str]:
        res = []
        i = 0
        while i < len(s):
            hash_pos = s.find('#', i)
            length = int(s[i:hash_pos])
            res.append(s[hash_pos + 1 : hash_pos + 1 + length])
            i = hash_pos + 1 + length
        return res`,
        typescript: `class Codec {
  encode(strs: string[]): string {
    let result = '';
    for (const s of strs) {
      result += s.length + '#' + s;
    }
    return result;
  }

  decode(s: string): string[] {
    const result: string[] = [];
    let i = 0;
    while (i < s.length) {
      const hashPos = s.indexOf('#', i);
      const len = parseInt(s.substring(i, hashPos), 10);
      result.push(s.substring(hashPos + 1, hashPos + 1 + len));
      i = hashPos + 1 + len;
    }
    return result;
  }
}`
      }
    }
  }
};
