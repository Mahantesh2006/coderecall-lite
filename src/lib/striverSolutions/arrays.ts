import { StriverProblemData } from './types';

export const ARRAY_SOLUTIONS: Record<string, StriverProblemData> = {
  "two-sum": {
    "step": "Step 3.2: Arrays - Medium",
    "statement": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]",
        "explanation": "Because nums[0] + nums[1] == 9, we return [0, 1]."
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]",
        "explanation": "Because nums[1] + nums[2] == 6, we return [1, 2]."
      },
      {
        "input": "nums = [3,3], target = 6",
        "output": "[0,1]",
        "explanation": "Because nums[0] + nums[1] == 6, we return [0, 1]."
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9"
    ],
    "approaches": [
      {
        "type": "Brute Force",
        "title": "Two Nested Loops",
        "intuition": "Check every possible pair using two nested loops. The outer loop selects an element at index i, and the inner loop checks every subsequent element at index j starting from i + 1 to see if nums[i] + nums[j] == target.",
        "steps": [
          "1. Loop i from 0 to n - 1.",
          "2. Loop j from i + 1 to n - 1.",
          "3. If nums[i] + nums[j] == target, return {i, j}.",
          "4. Return empty array if no pair is found."
        ],
        "timeComplexity": "O(N^2) — Two nested loops iterating through the array of size N.",
        "spaceComplexity": "O(1) — No auxiliary data structures are used.",
        "code": {
          "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        int n = nums.size();\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) {\n                if (nums[i] + nums[j] == target) return {i, j};\n            }\n        }\n        return {};\n    }\n};",
          "java": "class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        int n = nums.length;\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) {\n                if (nums[i] + nums[j] == target) return new int[]{i, j};\n            }\n        }\n        return new int[]{};\n    }\n}",
          "python": "class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        n = len(nums)\n        for i in range(n):\n            for j in range(i + 1, n):\n                if nums[i] + nums[j] == target:\n                    return [i, j]\n        return []",
          "typescript": "function twoSum(nums: number[], target: number): number[] {\n  const n = nums.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = i + 1; j < n; j++) {\n      if (nums[i] + nums[j] === target) return [i, j];\n    }\n  }\n  return [];\n}"
        }
      },
      {
        "type": "Better Approach",
        "title": "Hashing / Hash Map",
        "intuition": "Use a hash map to store elements and their indices as we iterate. For each element nums[i], calculate the required complement more = target - nums[i]. If more already exists in our map, we have found our pair with O(1) average lookup.",
        "steps": [
          "1. Initialize an empty hash map mpp storing (number -> index).",
          "2. For i from 0 to n - 1:",
          "   - Calculate more = target - nums[i].",
          "   - If more exists in mpp: return {mpp[more], i}.",
          "   - Else: insert mpp[nums[i]] = i.",
          "3. Return empty array if not found."
        ],
        "timeComplexity": "O(N) — Single pass through the array with O(1) average hash map operations.",
        "spaceComplexity": "O(N) — Hash map stores up to N elements.",
        "code": {
          "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> mpp;\n        for (int i = 0; i < nums.size(); i++) {\n            int needed = target - nums[i];\n            if (mpp.find(needed) != mpp.end()) {\n                return {mpp[needed], i};\n            }\n            mpp[nums[i]] = i;\n        }\n        return {};\n    }\n};",
          "java": "import java.util.*;\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int needed = target - nums[i];\n            if (map.containsKey(needed)) return new int[]{map.get(needed), i};\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}",
          "python": "class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        mpp = {}\n        for i, num in enumerate(nums):\n            needed = target - num\n            if needed in mpp:\n                return [mpp[needed], i]\n            mpp[num] = i\n        return []",
          "typescript": "function twoSum(nums: number[], target: number): number[] {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const needed = target - nums[i];\n    if (map.has(needed)) return [map.get(needed)!, i];\n    map.set(nums[i], i);\n  }\n  return [];\n}"
        }
      },
      {
        "type": "Optimal Approach",
        "title": "Two Pointers (Sorted Array / Greedy)",
        "intuition": "Sort the array and place two pointers: left at the beginning (0) and right at the end (n - 1). Sum nums[left] + nums[right]. If the sum is smaller than target, move left pointer rightward to increase sum; if sum is larger than target, move right pointer leftward to decrease sum. Note: Store original indices in pairs if required.",
        "steps": [
          "1. Pair each element with its initial index and sort by value.",
          "2. Initialize left = 0, right = n - 1.",
          "3. While left < right:",
          "   - sum = arr[left].value + arr[right].value",
          "   - If sum == target: return {arr[left].index, arr[right].index}.",
          "   - Else if sum < target: left++.",
          "   - Else: right--.",
          "4. Return empty array if not found."
        ],
        "timeComplexity": "O(N log N) — Sorting takes O(N log N), and the two-pointer traversal takes O(N).",
        "spaceComplexity": "O(N) — Auxiliary pair array to preserve original indices (O(1) if only checking existence).",
        "code": {
          "cpp": "class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        vector<pair<int, int>> arr;\n        for (int i = 0; i < nums.size(); i++) arr.push_back({nums[i], i});\n        sort(arr.begin(), arr.end());\n        int left = 0, right = nums.size() - 1;\n        while (left < right) {\n            int sum = arr[left].first + arr[right].first;\n            if (sum == target) return {arr[left].second, arr[right].second};\n            else if (sum < target) left++;\n            else right--;\n        }\n        return {};\n    }\n};",
          "java": "import java.util.*;\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        int[][] arr = new int[nums.length][2];\n        for (int i = 0; i < nums.length; i++) {\n            arr[i][0] = nums[i];\n            arr[i][1] = i;\n        }\n        Arrays.sort(arr, (a, b) -> Integer.compare(a[0], b[0]));\n        int left = 0, right = nums.length - 1;\n        while (left < right) {\n            int sum = arr[left][0] + arr[right][0];\n            if (sum == target) return new int[]{arr[left][1], arr[right][1]};\n            else if (sum < target) left++;\n            else right--;\n        }\n        return new int[]{};\n    }\n}",
          "python": "class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        arr = sorted([(val, idx) for idx, val in enumerate(nums)])\n        left, right = 0, len(nums) - 1\n        while left < right:\n            s = arr[left][0] + arr[right][0]\n            if s == target: return [arr[left][1], arr[right][1]]\n            elif s < target: left += 1\n            else: right -= 1\n        return []",
          "typescript": "function twoSum(nums: number[], target: number): number[] {\n  const arr = nums.map((val, idx) => [val, idx]).sort((a, b) => a[0] - b[0]);\n  let left = 0, right = nums.length - 1;\n  while (left < right) {\n    const sum = arr[left][0] + arr[right][0];\n    if (sum === target) return [arr[left][1], arr[right][1]];\n    else if (sum < target) left++;\n    else right--;\n  }\n  return [];\n}"
        }
      }
    ]
  },
  "sort-colors": {
    "statement": "Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red (0), white (1), and blue (2).",
    "examples": [
      {
        "input": "nums = [2,0,2,1,1,0]",
        "output": "[0,0,1,1,2,2]"
      },
      {
        "input": "nums = [2,0,1]",
        "output": "[0,1,2]"
      }
    ],
    "constraints": [
      "n == nums.length",
      "1 <= n <= 300",
      "nums[i] is either 0, 1, or 2."
    ],
    "betterApproach": {
      "intuition": "Count the occurrences of 0s, 1s, and 2s in a first pass, then overwrite the original array in a second pass.",
      "steps": [
        "1. Count frequencies of 0, 1, and 2 in c0, c1, c2.",
        "2. Fill first c0 indices with 0, next c1 with 1, and next c2 with 2."
      ],
      "timeComplexity": "O(2N) — Two linear passes.",
      "spaceComplexity": "O(1) — 3 counter variables.",
      "code": {
        "cpp": "class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int c0 = 0, c1 = 0, c2 = 0;\n        for (int x : nums) {\n            if (x == 0) c0++;\n            else if (x == 1) c1++;\n            else c2++;\n        }\n        int idx = 0;\n        for (int i = 0; i < c0; i++) nums[idx++] = 0;\n        for (int i = 0; i < c1; i++) nums[idx++] = 1;\n        for (int i = 0; i < c2; i++) nums[idx++] = 2;\n    }\n};",
        "java": "class Solution {\n    public void sortColors(int[] nums) {\n        int c0 = 0, c1 = 0, c2 = 0;\n        for (int x : nums) {\n            if (x == 0) c0++;\n            else if (x == 1) c1++;\n            else c2++;\n        }\n        int idx = 0;\n        for (int i = 0; i < c0; i++) nums[idx++] = 0;\n        for (int i = 0; i < c1; i++) nums[idx++] = 1;\n        for (int i = 0; i < c2; i++) nums[idx++] = 2;\n    }\n}",
        "python": "class Solution:\n    def sortColors(self, nums: list[int]) -> None:\n        c0, c1, c2 = nums.count(0), nums.count(1), nums.count(2)\n        idx = 0\n        for _ in range(c0): nums[idx] = 0; idx += 1\n        for _ in range(c1): nums[idx] = 1; idx += 1\n        for _ in range(c2): nums[idx] = 2; idx += 1",
        "typescript": "function sortColors(nums: number[]): void {\n  let c0 = 0, c1 = 0, c2 = 0;\n  for (const x of nums) {\n    if (x === 0) c0++;\n    else if (x === 1) c1++;\n    else c2++;\n  }\n  let idx = 0;\n  for (let i = 0; i < c0; i++) nums[idx++] = 0;\n  for (let i = 0; i < c1; i++) nums[idx++] = 1;\n  for (let i = 0; i < c2; i++) nums[idx++] = 2;\n}"
      }
    },
    "optimalSolution": {
      "intuition": "Dutch National Flag Algorithm (3-Pointer Approach): Maintain three pointers low, mid, high such that [0..low-1] contains 0s, [low..mid-1] contains 1s, and [high+1..n-1] contains 2s.",
      "steps": [
        "1. Initialize low = 0, mid = 0, high = n - 1.",
        "2. While mid <= high:",
        "   - If nums[mid] == 0: swap(nums[low], nums[mid]), low++, mid++.",
        "   - If nums[mid] == 1: mid++.",
        "   - If nums[mid] == 2: swap(nums[mid], nums[high]), high--."
      ],
      "timeComplexity": "O(N) — Single pass in-place 3-way partition.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int low = 0, mid = 0, high = nums.size() - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                swap(nums[low], nums[mid]);\n                low++; mid++;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                swap(nums[mid], nums[high]);\n                high--;\n            }\n        }\n    }\n};",
        "java": "class Solution {\n    public void sortColors(int[] nums) {\n        int low = 0, mid = 0, high = nums.length - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                int temp = nums[low]; nums[low] = nums[mid]; nums[mid] = temp;\n                low++; mid++;\n            } else if (nums[mid] == 1) {\n                mid++;\n            } else {\n                int temp = nums[mid]; nums[mid] = nums[high]; nums[high] = temp;\n                high--;\n            }\n        }\n    }\n}",
        "python": "class Solution:\n    def sortColors(self, nums: list[int]) -> None:\n        low, mid, high = 0, 0, len(nums) - 1\n        while mid <= high:\n            if nums[mid] == 0:\n                nums[low], nums[mid] = nums[mid], nums[low]\n                low += 1; mid += 1\n            elif nums[mid] == 1:\n                mid += 1\n            else:\n                nums[mid], nums[high] = nums[high], nums[mid]\n                high -= 1",
        "typescript": "function sortColors(nums: number[]): void {\n  let low = 0, mid = 0, high = nums.length - 1;\n  while (mid <= high) {\n    if (nums[mid] === 0) {\n      [nums[low], nums[mid]] = [nums[mid], nums[low]];\n      low++; mid++;\n    } else if (nums[mid] === 1) {\n      mid++;\n    } else {\n      [nums[mid], nums[high]] = [nums[high], nums[mid]];\n      high--;\n    }\n  }\n}"
      }
    }
  },
  "majority-element": {
    "statement": "Given an array nums of size n, return the majority element. The majority element is the element that appears more than ⌊n / 2⌋ times.",
    "examples": [
      {
        "input": "nums = [3,2,3]",
        "output": "3"
      },
      {
        "input": "nums = [2,2,1,1,1,2,2]",
        "output": "2"
      }
    ],
    "constraints": [
      "n == nums.length",
      "1 <= n <= 5 * 10^4",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "betterApproach": {
      "intuition": "Store frequencies in a hash map and return the element with count > n / 2.",
      "steps": [
        "1. Count frequencies in hash map.",
        "2. If count > n / 2, return element."
      ],
      "timeComplexity": "O(N) — Pass over array with map lookups.",
      "spaceComplexity": "O(N) — Hash map space.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        unordered_map<int, int> mpp;\n        for (int x : nums) {\n            mpp[x]++;\n            if (mpp[x] > nums.size() / 2) return x;\n        }\n        return -1;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public int majorityElement(int[] nums) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int x : nums) {\n            map.put(x, map.getOrDefault(x, 0) + 1);\n            if (map.get(x) > nums.length / 2) return x;\n        }\n        return -1;\n    }\n}",
        "python": "from collections import Counter\nclass Solution:\n    def majorityElement(self, nums: list[int]) -> int:\n        counts = Counter(nums)\n        return max(counts.keys(), key=counts.get)",
        "typescript": "function majorityElement(nums: number[]): number {\n  const map = new Map<number, number>();\n  const req = Math.floor(nums.length / 2);\n  for (const x of nums) {\n    const cnt = (map.get(x) || 0) + 1;\n    if (cnt > req) return x;\n    map.set(x, cnt);\n  }\n  return -1;\n}"
      }
    },
    "optimalSolution": {
      "intuition": "Moore's Voting Algorithm: If an element appears more than n / 2 times, its count will outweigh all other elements combined when we increment for matching elements and decrement for different elements.",
      "steps": [
        "1. Initialize count = 0, candidate = 0.",
        "2. For each num in nums: if count == 0, candidate = num; count += (num == candidate ? 1 : -1).",
        "3. Return candidate."
      ],
      "timeComplexity": "O(N) — Single linear scan.",
      "spaceComplexity": "O(1) — Two variables.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int majorityElement(vector<int>& nums) {\n        int cnt = 0, candidate = 0;\n        for (int num : nums) {\n            if (cnt == 0) {\n                candidate = num;\n                cnt = 1;\n            } else if (num == candidate) cnt++;\n            else cnt--;\n        }\n        return candidate;\n    }\n};",
        "java": "class Solution {\n    public int majorityElement(int[] nums) {\n        int count = 0, candidate = 0;\n        for (int num : nums) {\n            if (count == 0) {\n                candidate = num;\n                count = 1;\n            } else if (num == candidate) count++;\n            else count--;\n        }\n        return candidate;\n    }\n}",
        "python": "class Solution:\n    def majorityElement(self, nums: list[int]) -> int:\n        count, candidate = 0, 0\n        for num in nums:\n            if count == 0:\n                candidate = num\n                count = 1\n            elif num == candidate: count += 1\n            else: count -= 1\n        return candidate",
        "typescript": "function majorityElement(nums: number[]): number {\n  let count = 0, candidate = 0;\n  for (const num of nums) {\n    if (count === 0) {\n      candidate = num;\n      count = 1;\n    } else if (num === candidate) count++;\n    else count--;\n  }\n  return candidate;\n}"
      }
    }
  },
  "maximum-subarray": {
    "step": "Step 3.2: Arrays - Medium",
    "statement": "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    "examples": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6",
        "explanation": "The contiguous subarray [4,-1,2,1] has the largest sum = 6."
      },
      {
        "input": "nums = [1]",
        "output": "1",
        "explanation": "The single element subarray [1] has the largest sum = 1."
      },
      {
        "input": "nums = [5,4,-1,7,8]",
        "output": "23",
        "explanation": "The whole array [5,4,-1,7,8] has the largest sum = 23."
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "approaches": [
      {
        "type": "Brute Force",
        "title": "Three Nested Loops",
        "intuition": "Generate all possible subarrays using two nested loops i (start) and j (end), and compute the sum of each subarray using a third inner loop k from i to j. Maintain the maximum sum observed.",
        "steps": [
          "1. Initialize maxi = INT_MIN.",
          "2. For i from 0 to n - 1:",
          "   - For j from i to n - 1:",
          "     - sum = 0",
          "     - For k from i to j: sum += nums[k]",
          "     - maxi = max(maxi, sum)",
          "3. Return maxi."
        ],
        "timeComplexity": "O(N^3) — Three nested loops iterating all subarrays.",
        "spaceComplexity": "O(1) — No extra data structures.",
        "code": {
          "cpp": "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        int maxi = INT_MIN, n = nums.size();\n        for (int i = 0; i < n; i++) {\n            for (int j = i; j < n; j++) {\n                int sum = 0;\n                for (int k = i; k <= j; k++) sum += nums[k];\n                maxi = max(maxi, sum);\n            }\n        }\n        return maxi;\n    }\n};",
          "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        int maxi = Integer.MIN_VALUE, n = nums.length;\n        for (int i = 0; i < n; i++) {\n            for (int j = i; j < n; j++) {\n                int sum = 0;\n                for (int k = i; k <= j; k++) sum += nums[k];\n                maxi = Math.max(maxi, sum);\n            }\n        }\n        return maxi;\n    }\n}",
          "python": "class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        maxi, n = -float('inf'), len(nums)\n        for i in range(n):\n            for j in range(i, n):\n                s = sum(nums[i:j+1])\n                maxi = max(maxi, s)\n        return maxi",
          "typescript": "function maxSubArray(nums: number[]): number {\n  let maxi = -Infinity, n = nums.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = i; j < n; j++) {\n      let sum = 0;\n      for (let k = i; k <= j; k++) sum += nums[k];\n      maxi = Math.max(maxi, sum);\n    }\n  }\n  return maxi;\n}"
        }
      },
      {
        "type": "Better Approach",
        "title": "Two Nested Loops",
        "intuition": "Instead of re-summing from scratch for every subarray with a third loop, maintain a running sum inside the j loop. Each time j increments, add nums[j] to sum and update maxi.",
        "steps": [
          "1. Initialize maxi = INT_MIN.",
          "2. For i from 0 to n - 1:",
          "   - sum = 0",
          "   - For j from i to n - 1:",
          "     - sum += nums[j]",
          "     - maxi = max(maxi, sum)",
          "3. Return maxi."
        ],
        "timeComplexity": "O(N^2) — Two nested loops.",
        "spaceComplexity": "O(1) — Constant auxiliary memory.",
        "code": {
          "cpp": "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        int maxi = INT_MIN, n = nums.size();\n        for (int i = 0; i < n; i++) {\n            int sum = 0;\n            for (int j = i; j < n; j++) {\n                sum += nums[j];\n                maxi = max(maxi, sum);\n            }\n        }\n        return maxi;\n    }\n};",
          "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        int maxi = Integer.MIN_VALUE, n = nums.length;\n        for (int i = 0; i < n; i++) {\n            int sum = 0;\n            for (int j = i; j < n; j++) {\n                sum += nums[j];\n                maxi = Math.max(maxi, sum);\n            }\n        }\n        return maxi;\n    }\n}",
          "python": "class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        maxi, n = -float('inf'), len(nums)\n        for i in range(n):\n            s = 0\n            for j in range(i, n):\n                s += nums[j]\n                maxi = max(maxi, s)\n        return maxi",
          "typescript": "function maxSubArray(nums: number[]): number {\n  let maxi = -Infinity, n = nums.length;\n  for (let i = 0; i < n; i++) {\n    let sum = 0;\n    for (let j = i; j < n; j++) {\n      sum += nums[j];\n      maxi = Math.max(maxi, sum);\n    }\n  }\n  return maxi;\n}"
        }
      },
      {
        "type": "Optimal Approach",
        "title": "Kadane's Algorithm",
        "intuition": "Iterate through the array maintaining a running sum. At each element, add it to sum and update maxi = max(maxi, sum). If the running sum ever drops below 0, reset sum = 0 because carrying a negative prefix will only reduce the sum of any subsequent contiguous subarray.",
        "steps": [
          "1. Initialize maxi = LONG_MIN, sum = 0.",
          "2. For each num in nums:",
          "   - sum += num",
          "   - maxi = max(maxi, sum)",
          "   - If sum < 0: sum = 0 (reset negative prefix)",
          "3. Return maxi."
        ],
        "timeComplexity": "O(N) — Single linear scan over the array.",
        "spaceComplexity": "O(1) — Only constant extra variables are used.",
        "code": {
          "cpp": "class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        long long maxi = LONG_MIN, sum = 0;\n        for (int x : nums) {\n            sum += x;\n            if (sum > maxi) maxi = sum;\n            if (sum < 0) sum = 0;\n        }\n        return maxi;\n    }\n};",
          "java": "class Solution {\n    public int maxSubArray(int[] nums) {\n        int maxi = Integer.MIN_VALUE, sum = 0;\n        for (int x : nums) {\n            sum += x;\n            if (sum > maxi) maxi = sum;\n            if (sum < 0) sum = 0;\n        }\n        return maxi;\n    }\n}",
          "python": "class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        maxi, current_sum = -float('inf'), 0\n        for num in nums:\n            current_sum += num\n            if current_sum > maxi: maxi = current_sum\n            if current_sum < 0: current_sum = 0\n        return maxi",
          "typescript": "function maxSubArray(nums: number[]): number {\n  let maxi = -Infinity, sum = 0;\n  for (const x of nums) {\n    sum += x;\n    if (sum > maxi) maxi = sum;\n    if (sum < 0) sum = 0;\n  }\n  return maxi;\n}"
        }
      }
    ]
  },
  "best-time-to-buy-and-sell-stock": {
    "statement": "You are given an array prices where prices[i] is the price of a stock on the ith day. Return the maximum profit you can achieve from buying on one day and selling on a future day.",
    "examples": [
      {
        "input": "prices = [7,1,5,3,6,4]",
        "output": "5",
        "explanation": "Buy day 2 (1) and sell day 5 (6), profit = 5."
      }
    ],
    "constraints": [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "Maintain a running minimum buy price minPrice as you iterate. At each day i, profit = prices[i] - minPrice. Track maximum profit.",
      "steps": [
        "1. Initialize minPrice = prices[0], maxProfit = 0.",
        "2. For each price in prices: profit = price - minPrice, maxProfit = max(maxProfit, profit), minPrice = min(minPrice, price).",
        "3. Return maxProfit."
      ],
      "timeComplexity": "O(N) — Single linear pass.",
      "spaceComplexity": "O(1) — Two tracking variables.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        int minPrice = INT_MAX, maxPro = 0;\n        for (int p : prices) {\n            minPrice = min(minPrice, p);\n            maxPro = max(maxPro, p - minPrice);\n        }\n        return maxPro;\n    }\n};",
        "java": "class Solution {\n    public int maxProfit(int[] prices) {\n        int minPrice = Integer.MAX_VALUE, maxPro = 0;\n        for (int p : prices) {\n            minPrice = Math.min(minPrice, p);\n            maxPro = Math.max(maxPro, p - minPrice);\n        }\n        return maxPro;\n    }\n}",
        "python": "class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        min_price, max_pro = float('inf'), 0\n        for p in prices:\n            min_price = min(min_price, p)\n            max_pro = max(max_pro, p - min_price)\n        return max_pro",
        "typescript": "function maxProfit(prices: number[]): number {\n  let minPrice = Infinity, maxPro = 0;\n  for (const p of prices) {\n    minPrice = Math.min(minPrice, p);\n    maxPro = Math.max(maxPro, p - minPrice);\n  }\n  return maxPro;\n}"
      }
    }
  },
  "rearrange-array-elements-by-sign": {
    "statement": "Rearrange an even-length array of equal positive and negative integers so that signs alternate, starting with a positive number, preserving relative order.",
    "examples": [
      {
        "input": "nums = [3,1,-2,-5,2,-4]",
        "output": "[3,-2,1,-5,2,-4]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 2 * 10^5",
      "nums.length is even"
    ],
    "optimalSolution": {
      "intuition": "Use two index pointers: posIndex = 0 (even indices) and negIndex = 1 (odd indices). Place positives at posIndex (+2) and negatives at negIndex (+2).",
      "steps": [
        "1. Initialize ans array of size n, posIndex = 0, negIndex = 1.",
        "2. For each num in nums: if num > 0, ans[posIndex] = num, posIndex += 2; else ans[negIndex] = num, negIndex += 2.",
        "3. Return ans."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(N) — Result array.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<int> rearrangeArray(vector<int>& nums) {\n        int n = nums.size();\n        vector<int> ans(n, 0);\n        int posIndex = 0, negIndex = 1;\n        for (int x : nums) {\n            if (x > 0) { ans[posIndex] = x; posIndex += 2; }\n            else { ans[negIndex] = x; negIndex += 2; }\n        }\n        return ans;\n    }\n};",
        "java": "class Solution {\n    public int[] rearrangeArray(int[] nums) {\n        int n = nums.length;\n        int[] ans = new int[n];\n        int pos = 0, neg = 1;\n        for (int x : nums) {\n            if (x > 0) { ans[pos] = x; pos += 2; }\n            else { ans[neg] = x; neg += 2; }\n        }\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def rearrangeArray(self, nums: list[int]) -> list[int]:\n        ans = [0] * len(nums)\n        pos, neg = 0, 1\n        for x in nums:\n            if x > 0: ans[pos] = x; pos += 2\n            else: ans[neg] = x; neg += 2\n        return ans",
        "typescript": "function rearrangeArray(nums: number[]): number[] {\n  const ans = new Array(nums.length);\n  let pos = 0, neg = 1;\n  for (const x of nums) {\n    if (x > 0) { ans[pos] = x; pos += 2; }\n    else { ans[neg] = x; neg += 2; }\n  }\n  return ans;\n}"
      }
    }
  },
  "next-permutation": {
    "statement": "Find the next lexicographically greater permutation of an integer array in-place.",
    "examples": [
      {
        "input": "nums = [1,2,3]",
        "output": "[1,3,2]"
      },
      {
        "input": "nums = [3,2,1]",
        "output": "[1,2,3]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 100"
    ],
    "optimalSolution": {
      "intuition": "Striver's 3-Step Algorithm: 1. Find breakpoint from right where nums[i] < nums[i+1]. 2. Swap nums[i] with smallest greater element to its right. 3. Reverse suffix.",
      "steps": [
        "1. Find first index ind from right where nums[ind] < nums[ind+1].",
        "2. If ind == -1, reverse array and return.",
        "3. Find smallest element greater than nums[ind] from right, swap them.",
        "4. Reverse array from ind+1 to end."
      ],
      "timeComplexity": "O(N) — Linear scans + in-place reverse.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    void nextPermutation(vector<int>& nums) {\n        int ind = -1, n = nums.size();\n        for (int i = n - 2; i >= 0; i--) {\n            if (nums[i] < nums[i + 1]) { ind = i; break; }\n        }\n        if (ind == -1) { reverse(nums.begin(), nums.end()); return; }\n        for (int i = n - 1; i > ind; i--) {\n            if (nums[i] > nums[ind]) { swap(nums[i], nums[ind]); break; }\n        }\n        reverse(nums.begin() + ind + 1, nums.end());\n    }\n};",
        "java": "class Solution {\n    public void nextPermutation(int[] nums) {\n        int ind = -1, n = nums.length;\n        for (int i = n - 2; i >= 0; i--) {\n            if (nums[i] < nums[i + 1]) { ind = i; break; }\n        }\n        if (ind == -1) { reverse(nums, 0, n - 1); return; }\n        for (int i = n - 1; i > ind; i--) {\n            if (nums[i] > nums[ind]) {\n                int t = nums[i]; nums[i] = nums[ind]; nums[ind] = t;\n                break;\n            }\n        }\n        reverse(nums, ind + 1, n - 1);\n    }\n    private void reverse(int[] a, int l, int r) {\n        while (l < r) { int t = a[l]; a[l] = a[r]; a[r] = t; l++; r--; }\n    }\n}",
        "python": "class Solution:\n    def nextPermutation(self, nums: list[int]) -> None:\n        n, ind = len(nums), -1\n        for i in range(n - 2, -1, -1):\n            if nums[i] < nums[i + 1]: ind = i; break\n        if ind == -1: nums.reverse(); return\n        for i in range(n - 1, ind, -1):\n            if nums[i] > nums[ind]: nums[i], nums[ind] = nums[ind], nums[i]; break\n        nums[ind + 1:] = reversed(nums[ind + 1:])",
        "typescript": "function nextPermutation(nums: number[]): void {\n  const n = nums.length;\n  let ind = -1;\n  for (let i = n - 2; i >= 0; i--) {\n    if (nums[i] < nums[i + 1]) { ind = i; break; }\n  }\n  if (ind === -1) { nums.reverse(); return; }\n  for (let i = n - 1; i > ind; i--) {\n    if (nums[i] > nums[ind]) { [nums[i], nums[ind]] = [nums[ind], nums[i]]; break; }\n  }\n  let l = ind + 1, r = n - 1;\n  while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; }\n}"
      }
    }
  },
  "leaders-in-an-array": {
    "statement": "Given an array of integers, find all the leaders in the array. An element is a leader if it is strictly greater than or equal to all the elements to its right side.",
    "examples": [
      {
        "input": "arr = [16, 17, 4, 3, 5, 2]",
        "output": "[17, 5, 2]"
      }
    ],
    "constraints": [
      "1 <= arr.length <= 10^7"
    ],
    "optimalSolution": {
      "intuition": "Traverse from right to left while maintaining maxSoFar. If arr[i] >= maxSoFar, it is a leader.",
      "steps": [
        "1. Initialize maxSoFar = INT_MIN, ans = [].",
        "2. For i from n-1 down to 0: if arr[i] >= maxSoFar, add arr[i] and maxSoFar = arr[i].",
        "3. Reverse ans list."
      ],
      "timeComplexity": "O(N) — Single pass right to left.",
      "spaceComplexity": "O(N) — Output storage.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<int> leaders(int n, int arr[]) {\n        vector<int> ans;\n        int maxSoFar = INT_MIN;\n        for (int i = n - 1; i >= 0; i--) {\n            if (arr[i] >= maxSoFar) { ans.push_back(arr[i]); maxSoFar = arr[i]; }\n        }\n        reverse(ans.begin(), ans.end());\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    static ArrayList<Integer> leaders(int n, int arr[]) {\n        ArrayList<Integer> ans = new ArrayList<>();\n        int maxSoFar = Integer.MIN_VALUE;\n        for (int i = n - 1; i >= 0; i--) {\n            if (arr[i] >= maxSoFar) { ans.add(arr[i]); maxSoFar = arr[i]; }\n        }\n        Collections.reverse(ans);\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def leaders(self, n: int, arr: list[int]) -> list[int]:\n        ans, max_so_far = [], -float('inf')\n        for i in range(n - 1, -1, -1):\n            if arr[i] >= max_so_far: ans.append(arr[i]); max_so_far = arr[i]\n        ans.reverse()\n        return ans",
        "typescript": "function leaders(arr: number[]): number[] {\n  const ans: number[] = [];\n  let maxSoFar = -Infinity;\n  for (let i = arr.length - 1; i >= 0; i--) {\n    if (arr[i] >= maxSoFar) { ans.push(arr[i]); maxSoFar = arr[i]; }\n  }\n  return ans.reverse();\n}"
      }
    }
  },
  "longest-consecutive-sequence": {
    "statement": "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(n) time.",
    "examples": [
      {
        "input": "nums = [100,4,200,1,3,2]",
        "output": "4",
        "explanation": "Sequence is [1, 2, 3, 4]."
      }
    ],
    "constraints": [
      "0 <= nums.length <= 10^5"
    ],
    "optimalSolution": {
      "intuition": "Insert all elements into a hash set. Only count streaks starting from elements where (x - 1) is NOT in the set.",
      "steps": [
        "1. Insert all nums into unordered_set st.",
        "2. For each num in st: if (num - 1) not in st, start counting with while (st.has(num + count)).",
        "3. Track maximum streak length."
      ],
      "timeComplexity": "O(N) — Every element visited at most twice.",
      "spaceComplexity": "O(N) — Hash set.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        unordered_set<int> st(nums.begin(), nums.end());\n        int longest = 1;\n        for (int it : st) {\n            if (st.find(it - 1) == st.end()) {\n                int cnt = 1, x = it;\n                while (st.find(x + 1) != st.end()) { x++; cnt++; }\n                longest = max(longest, cnt);\n            }\n        }\n        return longest;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public int longestConsecutive(int[] nums) {\n        if (nums.length == 0) return 0;\n        Set<Integer> set = new HashSet<>();\n        for (int x : nums) set.add(x);\n        int longest = 1;\n        for (int it : set) {\n            if (!set.contains(it - 1)) {\n                int cnt = 1, x = it;\n                while (set.contains(x + 1)) { x++; cnt++; }\n                longest = Math.max(longest, cnt);\n            }\n        }\n        return longest;\n    }\n}",
        "python": "class Solution:\n    def longestConsecutive(self, nums: list[int]) -> int:\n        if not nums: return 0\n        st, longest = set(nums), 1\n        for num in st:\n            if num - 1 not in st:\n                cnt, curr = 1, num\n                while curr + 1 in st: curr += 1; cnt += 1\n                longest = max(longest, cnt)\n        return longest",
        "typescript": "function longestConsecutive(nums: number[]): number {\n  if (nums.length === 0) return 0;\n  const set = new Set(nums);\n  let longest = 1;\n  for (const num of set) {\n    if (!set.has(num - 1)) {\n      let cnt = 1, curr = num;\n      while (set.has(curr + 1)) { curr++; cnt++; }\n      longest = Math.max(longest, cnt);\n    }\n  }\n  return longest;\n}"
      }
    }
  },
  "set-matrix-zeroes": {
    "step": "Step 3.2: Arrays - Medium",
    "statement": "Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0s in-place.",
    "examples": [
      {
        "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
        "output": "[[1,0,1],[0,0,0],[1,0,1]]",
        "explanation": "Element at (1,1) is 0, so row 1 and column 1 are set to 0."
      },
      {
        "input": "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        "output": "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
        "explanation": "Elements at (0,0) and (0,3) are 0, setting row 0 and columns 0, 3 to 0."
      }
    ],
    "constraints": [
      "m == matrix.length",
      "n == matrix[0].length",
      "1 <= m, n <= 200"
    ],
    "approaches": [
      {
        "type": "Brute Force",
        "title": "Mark with Special Value (-1)",
        "intuition": "Iterate through the matrix. Whenever a 0 is found, mark all non-zero elements in its row and column with -1 (or a special value). In a second pass, convert all -1s to 0.",
        "steps": [
          "1. Traverse matrix: for every matrix[i][j] == 0, mark non-zero elements in row i and col j as -1.",
          "2. Second pass: for every element equal to -1, set it to 0."
        ],
        "timeComplexity": "O((N*M) * (N + M)) — Scanning row and column for every zero.",
        "spaceComplexity": "O(1) — In-place marker modification.",
        "code": {
          "cpp": "class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        int n = matrix.size(), m = matrix[0].size();\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (matrix[i][j] == 0) {\n                    for (int k = 0; k < m; k++) if (matrix[i][k] != 0) matrix[i][k] = -9999999;\n                    for (int k = 0; k < n; k++) if (matrix[k][j] != 0) matrix[k][j] = -9999999;\n                }\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (matrix[i][j] == -9999999) matrix[i][j] = 0;\n            }\n        }\n    }\n};",
          "java": "class Solution {\n    public void setZeroes(int[][] matrix) {\n        int n = matrix.length, m = matrix[0].length;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (matrix[i][j] == 0) {\n                    for (int k = 0; k < m; k++) if (matrix[i][k] != 0) matrix[i][k] = -9999999;\n                    for (int k = 0; k < n; k++) if (matrix[k][j] != 0) matrix[k][j] = -9999999;\n                }\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (matrix[i][j] == -9999999) matrix[i][j] = 0;\n            }\n        }\n    }\n}",
          "python": "class Solution:\n    def setZeroes(self, matrix: list[list[int]]) -> None:\n        n, m = len(matrix), len(matrix[0])\n        for i in range(n):\n            for j in range(m):\n                if matrix[i][j] == 0:\n                    for k in range(m):\n                        if matrix[i][k] != 0: matrix[i][k] = -9999999\n                    for k in range(n):\n                        if matrix[k][j] != 0: matrix[k][j] = -9999999\n        for i in range(n):\n            for j in range(m):\n                if matrix[i][j] == -9999999: matrix[i][j] = 0",
          "typescript": "function setZeroes(matrix: number[][]): void {\n  const n = matrix.length, m = matrix[0].length;\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < m; j++) {\n      if (matrix[i][j] === 0) {\n        for (let k = 0; k < m; k++) if (matrix[i][k] !== 0) matrix[i][k] = -9999999;\n        for (let k = 0; k < n; k++) if (matrix[k][j] !== 0) matrix[k][j] = -9999999;\n      }\n    }\n  }\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < m; j++) {\n      if (matrix[i][j] === -9999999) matrix[i][j] = 0;\n    }\n  }\n}"
        }
      },
      {
        "type": "Better Approach",
        "title": "Row and Column Dummy Arrays",
        "intuition": "Use two 1D dummy arrays row[n] and col[m] to track which rows and columns should be zeroed out. In pass 1, record zeroes. In pass 2, set matrix[i][j] = 0 if row[i] == 1 or col[j] == 1.",
        "steps": [
          "1. Initialize row array of size n and col array of size m with 0.",
          "2. For i from 0 to n-1 and j from 0 to m-1: if matrix[i][j] == 0, row[i] = 1, col[j] = 1.",
          "3. For i from 0 to n-1 and j from 0 to m-1: if row[i] == 1 || col[j] == 1, matrix[i][j] = 0."
        ],
        "timeComplexity": "O(2*(N*M)) — Two passes over the matrix.",
        "spaceComplexity": "O(N + M) — Extra arrays for row and column markers.",
        "code": {
          "cpp": "class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        int n = matrix.size(), m = matrix[0].size();\n        vector<int> row(n, 0), col(m, 0);\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (matrix[i][j] == 0) {\n                    row[i] = 1;\n                    col[j] = 1;\n                }\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (row[i] || col[j]) matrix[i][j] = 0;\n            }\n        }\n    }\n};",
          "java": "class Solution {\n    public void setZeroes(int[][] matrix) {\n        int n = matrix.length, m = matrix[0].length;\n        int[] row = new int[n];\n        int[] col = new int[m];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (matrix[i][j] == 0) {\n                    row[i] = 1;\n                    col[j] = 1;\n                }\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (row[i] == 1 || col[j] == 1) matrix[i][j] = 0;\n            }\n        }\n    }\n}",
          "python": "class Solution:\n    def setZeroes(self, matrix: list[list[int]]) -> None:\n        n, m = len(matrix), len(matrix[0])\n        row, col = [0] * n, [0] * m\n        for i in range(n):\n            for j in range(m):\n                if matrix[i][j] == 0:\n                    row[i] = 1\n                    col[j] = 1\n        for i in range(n):\n            for j in range(m):\n                if row[i] or col[j]:\n                    matrix[i][j] = 0",
          "typescript": "function setZeroes(matrix: number[][]): void {\n  const n = matrix.length, m = matrix[0].length;\n  const row = new Array(n).fill(0);\n  const col = new Array(m).fill(0);\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < m; j++) {\n      if (matrix[i][j] === 0) {\n        row[i] = 1;\n        col[j] = 1;\n      }\n    }\n  }\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < m; j++) {\n      if (row[i] === 1 || col[j] === 1) matrix[i][j] = 0;\n    }\n  }\n}"
        }
      },
      {
        "type": "Optimal Approach",
        "title": "In-Place First Row & Column Markers",
        "intuition": "Instead of separate dummy arrays, use the 0th row (matrix[0][..]) and 0th column (matrix[..][0]) as marker arrays. Use a separate variable col0 to track column 0.",
        "steps": [
          "1. Initialize col0 = 1.",
          "2. For i from 0 to n-1: if matrix[i][0] == 0, col0 = 0. For j from 1 to m-1: if matrix[i][j] == 0, matrix[i][0] = 0 and matrix[0][j] = 0.",
          "3. For i from 1 to n-1 and j from 1 to m-1: if matrix[i][0] == 0 || matrix[0][j] == 0, matrix[i][j] = 0.",
          "4. If matrix[0][0] == 0, set row 0 to 0.",
          "5. If col0 == 0, set col 0 to 0."
        ],
        "timeComplexity": "O(2*(N*M)) — Two passes over the matrix.",
        "spaceComplexity": "O(1) — No extra auxiliary space used.",
        "code": {
          "cpp": "class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        int n = matrix.size(), m = matrix[0].size();\n        int col0 = 1;\n        for (int i = 0; i < n; i++) {\n            if (matrix[i][0] == 0) col0 = 0;\n            for (int j = 1; j < m; j++) {\n                if (matrix[i][j] == 0) {\n                    matrix[i][0] = 0;\n                    matrix[0][j] = 0;\n                }\n            }\n        }\n        for (int i = 1; i < n; i++) {\n            for (int j = 1; j < m; j++) {\n                if (matrix[i][0] == 0 || matrix[0][j] == 0) matrix[i][j] = 0;\n            }\n        }\n        if (matrix[0][0] == 0) for (int j = 0; j < m; j++) matrix[0][j] = 0;\n        if (col0 == 0) for (int i = 0; i < n; i++) matrix[i][0] = 0;\n    }\n};",
          "java": "class Solution {\n    public void setZeroes(int[][] matrix) {\n        int n = matrix.length, m = matrix[0].length;\n        int col0 = 1;\n        for (int i = 0; i < n; i++) {\n            if (matrix[i][0] == 0) col0 = 0;\n            for (int j = 1; j < m; j++) {\n                if (matrix[i][j] == 0) {\n                    matrix[i][0] = 0;\n                    matrix[0][j] = 0;\n                }\n            }\n        }\n        for (int i = 1; i < n; i++) {\n            for (int j = 1; j < m; j++) {\n                if (matrix[i][0] == 0 || matrix[0][j] == 0) matrix[i][j] = 0;\n            }\n        }\n        if (matrix[0][0] == 0) for (int j = 0; j < m; j++) matrix[0][j] = 0;\n        if (col0 == 0) for (int i = 0; i < n; i++) matrix[i][0] = 0;\n    }\n}",
          "python": "class Solution:\n    def setZeroes(self, matrix: list[list[int]]) -> None:\n        n, m = len(matrix), len(matrix[0])\n        col0 = 1\n        for i in range(n):\n            if matrix[i][0] == 0: col0 = 0\n            for j in range(1, m):\n                if matrix[i][j] == 0:\n                    matrix[i][0] = 0\n                    matrix[0][j] = 0\n        for i in range(1, n):\n            for j in range(1, m):\n                if matrix[i][0] == 0 or matrix[0][j] == 0:\n                    matrix[i][j] = 0\n        if matrix[0][0] == 0:\n            for j in range(m): matrix[0][j] = 0\n        if col0 == 0:\n            for i in range(n): matrix[i][0] = 0",
          "typescript": "function setZeroes(matrix: number[][]): void {\n  const n = matrix.length, m = matrix[0].length;\n  let col0 = 1;\n  for (let i = 0; i < n; i++) {\n    if (matrix[i][0] === 0) col0 = 0;\n    for (let j = 1; j < m; j++) {\n      if (matrix[i][j] === 0) {\n        matrix[i][0] = 0;\n        matrix[0][j] = 0;\n      }\n    }\n  }\n  for (let i = 1; i < n; i++) {\n    for (let j = 1; j < m; j++) {\n      if (matrix[i][0] === 0 || matrix[0][j] === 0) matrix[i][j] = 0;\n    }\n  }\n  if (matrix[0][0] === 0) for (let j = 0; j < m; j++) matrix[0][j] = 0;\n  if (col0 === 0) for (let i = 0; i < n; i++) matrix[i][0] = 0;\n}"
        }
      }
    ]
  },
  "rotate-image": {
    "statement": "You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise) in-place.",
    "examples": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[[7,4,1],[8,5,2],[9,6,3]]"
      }
    ],
    "constraints": [
      "n == matrix.length == matrix[i].length",
      "1 <= n <= 20"
    ],
    "optimalSolution": {
      "intuition": "Rotate 90 degrees clockwise in two steps: 1. Transpose the matrix (swap matrix[i][j] with matrix[j][i]). 2. Reverse each row.",
      "steps": [
        "1. Transpose: For i from 0 to n-1, for j from i+1 to n-1: swap(matrix[i][j], matrix[j][i]).",
        "2. Reverse rows: For each row in matrix: reverse(row)."
      ],
      "timeComplexity": "O(N^2) — Transpose + row reversal.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        int n = matrix.size();\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) swap(matrix[i][j], matrix[j][i]);\n        }\n        for (int i = 0; i < n; i++) reverse(matrix[i].begin(), matrix[i].end());\n    }\n};",
        "java": "class Solution {\n    public void rotate(int[][] matrix) {\n        int n = matrix.length;\n        for (int i = 0; i < n; i++) {\n            for (int j = i + 1; j < n; j++) {\n                int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t;\n            }\n        }\n        for (int i = 0; i < n; i++) {\n            int l = 0, r = n - 1;\n            while (l < r) {\n                int t = matrix[i][l]; matrix[i][l] = matrix[i][r]; matrix[i][r] = t;\n                l++; r--;\n            }\n        }\n    }\n}",
        "python": "class Solution:\n    def rotate(self, matrix: list[list[int]]) -> None:\n        n = len(matrix)\n        for i in range(n):\n            for j in range(i + 1, n):\n                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n        for i in range(n):\n            matrix[i].reverse()",
        "typescript": "function rotate(matrix: number[][]): void {\n  const n = matrix.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = i + 1; j < n; j++) {\n      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];\n    }\n  }\n  for (let i = 0; i < n; i++) matrix[i].reverse();\n}"
      }
    }
  },
  "spiral-matrix": {
    "statement": "Given an m x n matrix, return all elements of the matrix in spiral order.",
    "examples": [
      {
        "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        "output": "[1,2,3,6,9,8,7,4,5]"
      }
    ],
    "constraints": [
      "m == matrix.length",
      "n == matrix[i].length",
      "1 <= m, n <= 10"
    ],
    "optimalSolution": {
      "intuition": "Maintain 4 boundary pointers: top = 0, bottom = m-1, left = 0, right = n-1. Traverse right, down, left, up in a loop while adjusting boundary limits.",
      "steps": [
        "1. Top row: from left to right, top++.",
        "2. Right column: from top to bottom, right--.",
        "3. Bottom row (if top <= bottom): from right to left, bottom--.",
        "4. Left column (if left <= right): from bottom to top, left++."
      ],
      "timeComplexity": "O(N * M) — Each matrix cell visited once.",
      "spaceComplexity": "O(1) — No extra space beyond result.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        vector<int> ans;\n        int top = 0, bottom = matrix.size() - 1;\n        int left = 0, right = matrix[0].size() - 1;\n        while (top <= bottom && left <= right) {\n            for (int i = left; i <= right; i++) ans.push_back(matrix[top][i]);\n            top++;\n            for (int i = top; i <= bottom; i++) ans.push_back(matrix[i][right]);\n            right--;\n            if (top <= bottom) {\n                for (int i = right; i >= left; i--) ans.push_back(matrix[bottom][i]);\n                bottom--;\n            }\n            if (left <= right) {\n                for (int i = bottom; i >= top; i--) ans.push_back(matrix[i][left]);\n                left++;\n            }\n        }\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        List<Integer> ans = new ArrayList<>();\n        int top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;\n        while (top <= bottom && left <= right) {\n            for (int i = left; i <= right; i++) ans.add(matrix[top][i]);\n            top++;\n            for (int i = top; i <= bottom; i++) ans.add(matrix[i][right]);\n            right--;\n            if (top <= bottom) {\n                for (int i = right; i >= left; i--) ans.add(matrix[bottom][i]);\n                bottom--;\n            }\n            if (left <= right) {\n                for (int i = bottom; i >= top; i--) ans.add(matrix[i][left]);\n                left++;\n            }\n        }\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def spiralOrder(self, matrix: list[list[int]]) -> list[int]:\n        ans = []\n        top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n        while top <= bottom and left <= right:\n            for i in range(left, right + 1): ans.append(matrix[top][i])\n            top += 1\n            for i in range(top, bottom + 1): ans.append(matrix[i][right])\n            right -= 1\n            if top <= bottom:\n                for i in range(right, left - 1, -1): ans.append(matrix[bottom][i])\n                bottom -= 1\n            if left <= right:\n                for i in range(bottom, top - 1, -1): ans.append(matrix[i][left])\n                left += 1\n        return ans",
        "typescript": "function spiralOrder(matrix: number[][]): number[] {\n  const ans: number[] = [];\n  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;\n  while (top <= bottom && left <= right) {\n    for (let i = left; i <= right; i++) ans.push(matrix[top][i]);\n    top++;\n    for (let i = top; i <= bottom; i++) ans.push(matrix[i][right]);\n    right--;\n    if (top <= bottom) {\n      for (let i = right; i >= left; i--) ans.push(matrix[bottom][i]);\n      bottom--;\n    }\n    if (left <= right) {\n      for (let i = bottom; i >= top; i--) ans.push(matrix[i][left]);\n      left++;\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "subarray-sum-equals-k": {
    "statement": "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.",
    "examples": [
      {
        "input": "nums = [1,1,1], k = 2",
        "output": "2"
      },
      {
        "input": "nums = [1,2,3], k = 3",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 2 * 10^4",
      "-1000 <= nums[i] <= 1000",
      "-10^7 <= k <= 10^7"
    ],
    "optimalSolution": {
      "intuition": "Use Prefix Sums + Hash Map. If prefixSum - k has occurred before, every occurrence corresponds to a valid subarray ending at current index.",
      "steps": [
        "1. Maintain prefixSum = 0, cnt = 0, and hash map mpp with mpp[0] = 1.",
        "2. For each num: prefixSum += num.",
        "3. remove = prefixSum - k. Add mpp[remove] to cnt if present.",
        "4. Increment mpp[prefixSum] by 1.",
        "5. Return cnt."
      ],
      "timeComplexity": "O(N) — Single pass with hash map.",
      "spaceComplexity": "O(N) — Hash map of prefix sums.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        unordered_map<int, int> mpp;\n        mpp[0] = 1;\n        int preSum = 0, cnt = 0;\n        for (int x : nums) {\n            preSum += x;\n            int remove = preSum - k;\n            cnt += mpp[remove];\n            mpp[preSum]++;\n        }\n        return cnt;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> map = new HashMap<>();\n        map.put(0, 1);\n        int preSum = 0, cnt = 0;\n        for (int x : nums) {\n            preSum += x;\n            cnt += map.getOrDefault(preSum - k, 0);\n            map.put(preSum, map.getOrDefault(preSum, 0) + 1);\n        }\n        return cnt;\n    }\n}",
        "python": "from collections import defaultdict\nclass Solution:\n    def subarraySum(self, nums: list[int], k: int) -> int:\n        mpp = defaultdict(int)\n        mpp[0] = 1\n        pre_sum, cnt = 0, 0\n        for x in nums:\n            pre_sum += x\n            cnt += mpp[pre_sum - k]\n            mpp[pre_sum] += 1\n        return cnt",
        "typescript": "function subarraySum(nums: number[], k: number): number {\n  const map = new Map<number, number>();\n  map.set(0, 1);\n  let preSum = 0, cnt = 0;\n  for (const x of nums) {\n    preSum += x;\n    cnt += map.get(preSum - k) || 0;\n    map.set(preSum, (map.get(preSum) || 0) + 1);\n  }\n  return cnt;\n}"
      }
    }
  },
  "pascals-triangle": {
    "statement": "Given an integer numRows, return the first numRows of Pascal's triangle.",
    "examples": [
      {
        "input": "numRows = 5",
        "output": "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]"
      }
    ],
    "constraints": [
      "1 <= numRows <= 30"
    ],
    "optimalSolution": {
      "intuition": "Compute row by row: In row r (1-indexed), column c is val = val * (r - c) / c.",
      "steps": [
        "1. generateRow(row): ansRow = [1], val = 1.",
        "2. For col = 1 to row - 1: val = val * (row - col) / col, push val.",
        "3. Generate all rows from 1 to numRows."
      ],
      "timeComplexity": "O(N^2) — Total N*(N+1)/2 elements.",
      "spaceComplexity": "O(1) — No extra space.",
      "code": {
        "cpp": "class Solution {\n    vector<int> generateRow(int row) {\n        long long ans = 1;\n        vector<int> ansRow = {1};\n        for (int col = 1; col < row; col++) {\n            ans = ans * (row - col) / col;\n            ansRow.push_back(ans);\n        }\n        return ansRow;\n    }\npublic:\n    vector<vector<int>> generate(int numRows) {\n        vector<vector<int>> ans;\n        for (int i = 1; i <= numRows; i++) ans.push_back(generateRow(i));\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    private List<Integer> generateRow(int row) {\n        long ans = 1;\n        List<Integer> ansRow = new ArrayList<>();\n        ansRow.add(1);\n        for (int col = 1; col < row; col++) {\n            ans = ans * (row - col) / col;\n            ansRow.add((int)ans);\n        }\n        return ansRow;\n    }\n    public List<List<Integer>> generate(int numRows) {\n        List<List<Integer>> ans = new ArrayList<>();\n        for (int i = 1; i <= numRows; i++) ans.add(generateRow(i));\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def generateRow(self, row: int) -> list[int]:\n        ans, ans_row = 1, [1]\n        for col in range(1, row):\n            ans = ans * (row - col) // col\n            ans_row.append(ans)\n        return ans_row\n    def generate(self, numRows: int) -> list[list[int]]:\n        return [self.generateRow(i) for i in range(1, numRows + 1)]",
        "typescript": "function generate(numRows: number): number[][] {\n  const ans: number[][] = [];\n  for (let r = 1; r <= numRows; r++) {\n    let val = 1;\n    const row = [1];\n    for (let c = 1; c < r; c++) {\n      val = (val * (r - c)) / c;\n      row.push(val);\n    }\n    ans.push(row);\n  }\n  return ans;\n}"
      }
    }
  },
  "majority-element-ii": {
    "statement": "Given an integer array of size n, find all elements that appear more than ⌊ n/3 ⌋ times.",
    "examples": [
      {
        "input": "nums = [3,2,3]",
        "output": "[3]"
      },
      {
        "input": "nums = [1,2]",
        "output": "[1,2]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5 * 10^4",
      "-10^9 <= nums[i] <= 10^9"
    ],
    "optimalSolution": {
      "intuition": "Extended Moore's Voting Algorithm: At most two elements can appear more than n / 3 times. Track two candidates (el1, el2) and their counts (cnt1, cnt2). Perform a verification pass at the end.",
      "steps": [
        "1. Initialize cnt1 = 0, cnt2 = 0, el1 = INT_MIN, el2 = INT_MIN.",
        "2. For each num in nums:",
        "   - If cnt1 == 0 and num != el2: el1 = num, cnt1 = 1",
        "   - Else if cnt2 == 0 and num != el1: el2 = num, cnt2 = 1",
        "   - Else if num == el1: cnt1++",
        "   - Else if num == el2: cnt2++",
        "   - Else: cnt1--, cnt2--",
        "3. Verify counts of el1 and el2 in a second pass. If count > n / 3, add to result."
      ],
      "timeComplexity": "O(2N) = O(N) — Two passes.",
      "spaceComplexity": "O(1) — Constant space.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<int> majorityElement(vector<int>& nums) {\n        int cnt1 = 0, cnt2 = 0, el1 = INT_MIN, el2 = INT_MIN;\n        for (int x : nums) {\n            if (cnt1 == 0 && x != el2) { el1 = x; cnt1 = 1; }\n            else if (cnt2 == 0 && x != el1) { el2 = x; cnt2 = 1; }\n            else if (x == el1) cnt1++;\n            else if (x == el2) cnt2++;\n            else { cnt1--; cnt2--; }\n        }\n        vector<int> ans;\n        cnt1 = 0; cnt2 = 0;\n        for (int x : nums) {\n            if (x == el1) cnt1++;\n            if (x == el2) cnt2++;\n        }\n        int req = nums.size() / 3;\n        if (cnt1 > req) ans.push_back(el1);\n        if (cnt2 > req) ans.push_back(el2);\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public List<Integer> majorityElement(int[] nums) {\n        int cnt1 = 0, cnt2 = 0, el1 = Integer.MIN_VALUE, el2 = Integer.MIN_VALUE;\n        for (int x : nums) {\n            if (cnt1 == 0 && x != el2) { el1 = x; cnt1 = 1; }\n            else if (cnt2 == 0 && x != el1) { el2 = x; cnt2 = 1; }\n            else if (x == el1) cnt1++;\n            else if (x == el2) cnt2++;\n            else { cnt1--; cnt2--; }\n        }\n        List<Integer> ans = new ArrayList<>();\n        cnt1 = 0; cnt2 = 0;\n        for (int x : nums) {\n            if (x == el1) cnt1++;\n            else if (x == el2) cnt2++;\n        }\n        if (cnt1 > nums.length / 3) ans.add(el1);\n        if (cnt2 > nums.length / 3) ans.add(el2);\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def majorityElement(self, nums: list[int]) -> list[int]:\n        cnt1, cnt2, el1, el2 = 0, 0, None, None\n        for x in nums:\n            if cnt1 == 0 and x != el2: el1, cnt1 = x, 1\n            elif cnt2 == 0 and x != el1: el2, cnt2 = x, 1\n            elif x == el1: cnt1 += 1\n            elif x == el2: cnt2 += 1\n            else: cnt1 -= 1; cnt2 -= 1\n        ans = []\n        req = len(nums) // 3\n        for el in [el1, el2]:\n            if el is not None and nums.count(el) > req:\n                ans.append(el)\n        return ans",
        "typescript": "function majorityElement(nums: number[]): number[] {\n  let cnt1 = 0, cnt2 = 0, el1: number | null = null, el2: number | null = null;\n  for (const x of nums) {\n    if (cnt1 === 0 && x !== el2) { el1 = x; cnt1 = 1; }\n    else if (cnt2 === 0 && x !== el1) { el2 = x; cnt2 = 1; }\n    else if (x === el1) cnt1++;\n    else if (x === el2) cnt2++;\n    else { cnt1--; cnt2--; }\n  }\n  const ans: number[] = [];\n  const req = Math.floor(nums.length / 3);\n  if (el1 !== null && nums.filter(x => x === el1).length > req) ans.push(el1);\n  if (el2 !== null && nums.filter(x => x === el2).length > req) ans.push(el2);\n  return ans;\n}"
      }
    }
  },
  "3sum": {
    "statement": "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that nums[i] + nums[j] + nums[k] == 0.",
    "examples": [
      {
        "input": "nums = [-1,0,1,2,-1,-4]",
        "output": "[[-1,-1,2],[-1,0,1]]"
      }
    ],
    "constraints": [
      "3 <= nums.length <= 3000"
    ],
    "optimalSolution": {
      "intuition": "Sort array. Fix nums[i] (skip dupes). Use two pointers j = i+1 and k = n-1 to find sum == 0. Skip duplicate j and k.",
      "steps": [
        "1. Sort nums.",
        "2. For i = 0 to n-1: if i > 0 && nums[i] == nums[i-1] continue.",
        "3. j = i+1, k = n-1. While j < k: sum = nums[i] + nums[j] + nums[k].",
        "   - If sum < 0: j++.",
        "   - If sum > 0: k--.",
        "   - If sum == 0: record triplet, j++, k--, skip duplicates for j and k."
      ],
      "timeComplexity": "O(N^2) — Sorting + two pointer sweep.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        vector<vector<int>> ans;\n        sort(nums.begin(), nums.end());\n        int n = nums.size();\n        for (int i = 0; i < n; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int j = i + 1, k = n - 1;\n            while (j < k) {\n                int sum = nums[i] + nums[j] + nums[k];\n                if (sum < 0) j++;\n                else if (sum > 0) k--;\n                else {\n                    ans.push_back({nums[i], nums[j], nums[k]});\n                    j++; k--;\n                    while (j < k && nums[j] == nums[j - 1]) j++;\n                    while (j < k && nums[k] == nums[k + 1]) k--;\n                }\n            }\n        }\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        List<List<Integer>> ans = new ArrayList<>();\n        Arrays.sort(nums);\n        int n = nums.length;\n        for (int i = 0; i < n; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int j = i + 1, k = n - 1;\n            while (j < k) {\n                int sum = nums[i] + nums[j] + nums[k];\n                if (sum < 0) j++;\n                else if (sum > 0) k--;\n                else {\n                    ans.add(Arrays.asList(nums[i], nums[j], nums[k]));\n                    j++; k--;\n                    while (j < k && nums[j] == nums[j - 1]) j++;\n                    while (j < k && nums[k] == nums[k + 1]) k--;\n                }\n            }\n        }\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def threeSum(self, nums: list[int]) -> list[list[int]]:\n        ans = []\n        nums.sort()\n        n = len(nums)\n        for i in range(n):\n            if i > 0 and nums[i] == nums[i - 1]: continue\n            j, k = i + 1, n - 1\n            while j < k:\n                s = nums[i] + nums[j] + nums[k]\n                if s < 0: j += 1\n                elif s > 0: k -= 1\n                else:\n                    ans.append([nums[i], nums[j], nums[k]])\n                    j += 1; k -= 1\n                    while j < k and nums[j] == nums[j - 1]: j += 1\n                    while j < k and nums[k] == nums[k + 1]: k -= 1\n        return ans",
        "typescript": "function threeSum(nums: number[]): number[][] {\n  const ans: number[][] = [];\n  nums.sort((a, b) => a - b);\n  const n = nums.length;\n  for (let i = 0; i < n; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    let j = i + 1, k = n - 1;\n    while (j < k) {\n      const sum = nums[i] + nums[j] + nums[k];\n      if (sum < 0) j++;\n      else if (sum > 0) k--;\n      else {\n        ans.push([nums[i], nums[j], nums[k]]);\n        j++; k--;\n        while (j < k && nums[j] === nums[j - 1]) j++;\n        while (j < k && nums[k] === nums[k + 1]) k--;\n      }\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "4sum": {
    "statement": "Given an array nums of n integers, return all unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that they sum to target.",
    "examples": [
      {
        "input": "nums = [1,0,-1,0,-2,2], target = 0",
        "output": "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 200"
    ],
    "optimalSolution": {
      "intuition": "Sort array. Fix two outer elements i and j (skipping dupes). Use two moving pointers k and l to find remaining sum.",
      "steps": [
        "1. Sort nums.",
        "2. For i = 0 to n-1 (skip dupes), for j = i+1 to n-1 (skip dupes):",
        "3. k = j+1, l = n-1. While k < l: sum = nums[i] + nums[j] + nums[k] + nums[l].",
        "   - Move pointers and skip duplicates when sum == target."
      ],
      "timeComplexity": "O(N^3) — Three nested pointer levels.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<vector<int>> fourSum(vector<int>& nums, int target) {\n        vector<vector<int>> ans;\n        sort(nums.begin(), nums.end());\n        int n = nums.size();\n        for (int i = 0; i < n; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            for (int j = i + 1; j < n; j++) {\n                if (j > i + 1 && nums[j] == nums[j - 1]) continue;\n                int k = j + 1, l = n - 1;\n                while (k < l) {\n                    long long sum = (long long)nums[i] + nums[j] + nums[k] + nums[l];\n                    if (sum == target) {\n                        ans.push_back({nums[i], nums[j], nums[k], nums[l]});\n                        k++; l--;\n                        while (k < l && nums[k] == nums[k - 1]) k++;\n                        while (k < l && nums[l] == nums[l + 1]) l--;\n                    } else if (sum < target) k++;\n                    else l--;\n                }\n            }\n        }\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public List<List<Integer>> fourSum(int[] nums, int target) {\n        List<List<Integer>> ans = new ArrayList<>();\n        Arrays.sort(nums);\n        int n = nums.length;\n        for (int i = 0; i < n; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            for (int j = i + 1; j < n; j++) {\n                if (j > i + 1 && nums[j] == nums[j - 1]) continue;\n                int k = j + 1, l = n - 1;\n                while (k < l) {\n                    long sum = (long)nums[i] + nums[j] + nums[k] + nums[l];\n                    if (sum == target) {\n                        ans.add(Arrays.asList(nums[i], nums[j], nums[k], nums[l]));\n                        k++; l--;\n                        while (k < l && nums[k] == nums[k - 1]) k++;\n                        while (k < l && nums[l] == nums[l + 1]) l--;\n                    } else if (sum < target) k++;\n                    else l--;\n                }\n            }\n        }\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def fourSum(self, nums: list[int], target: int) -> list[list[int]]:\n        ans = []\n        nums.sort()\n        n = len(nums)\n        for i in range(n):\n            if i > 0 and nums[i] == nums[i - 1]: continue\n            for j in range(i + 1, n):\n                if j > i + 1 and nums[j] == nums[j - 1]: continue\n                k, l = j + 1, n - 1\n                while k < l:\n                    s = nums[i] + nums[j] + nums[k] + nums[l]\n                    if s == target:\n                        ans.append([nums[i], nums[j], nums[k], nums[l]])\n                        k += 1; l -= 1\n                        while k < l and nums[k] == nums[k - 1]: k += 1\n                        while k < l and nums[l] == nums[l + 1]: l -= 1\n                    elif s < target: k += 1\n                    else: l -= 1\n        return ans",
        "typescript": "function fourSum(nums: number[], target: number): number[][] {\n  const ans: number[][] = [];\n  nums.sort((a, b) => a - b);\n  const n = nums.length;\n  for (let i = 0; i < n; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue;\n    for (let j = i + 1; j < n; j++) {\n      if (j > i + 1 && nums[j] === nums[j - 1]) continue;\n      let k = j + 1, l = n - 1;\n      while (k < l) {\n        const sum = nums[i] + nums[j] + nums[k] + nums[l];\n        if (sum === target) {\n          ans.push([nums[i], nums[j], nums[k], nums[l]]);\n          k++; l--;\n          while (k < l && nums[k] === nums[k - 1]) k++;\n          while (k < l && nums[l] === nums[l + 1]) l--;\n        } else if (sum < target) k++;\n        else l--;\n      }\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "merge-intervals": {
    "statement": "Merge all overlapping intervals in-place and return the non-overlapping intervals.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "Sort intervals by start time. Iterate through: if ans is empty or current starts after last added ends, push current. Else merge with last by updating its end.",
      "steps": [
        "1. Sort intervals by start time.",
        "2. For each interval: if ans empty or interval[0] > ans.back()[1], ans.push(interval).",
        "3. Else ans.back()[1] = max(ans.back()[1], interval[1])."
      ],
      "timeComplexity": "O(N log N + N) — Sort and single pass.",
      "spaceComplexity": "O(1) — No extra space.",
      "code": {
        "cpp": "class Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        if (intervals.empty()) return {};\n        sort(intervals.begin(), intervals.end());\n        vector<vector<int>> ans;\n        for (int i = 0; i < intervals.size(); i++) {\n            if (ans.empty() || intervals[i][0] > ans.back()[1]) ans.push_back(intervals[i]);\n            else ans.back()[1] = max(ans.back()[1], intervals[i][1]);\n        }\n        return ans;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public int[][] merge(int[][] intervals) {\n        if (intervals.length == 0) return new int[0][0];\n        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));\n        List<int[]> ans = new ArrayList<>();\n        for (int[] interval : intervals) {\n            if (ans.isEmpty() || interval[0] > ans.get(ans.size() - 1)[1]) ans.add(interval);\n            else ans.get(ans.size() - 1)[1] = Math.max(ans.get(ans.size() - 1)[1], interval[1]);\n        }\n        return ans.toArray(new int[ans.size()][]);\n    }\n}",
        "python": "class Solution:\n    def merge(self, intervals: list[list[int]]) -> list[list[int]]:\n        intervals.sort(key=lambda x: x[0])\n        ans = []\n        for interval in intervals:\n            if not ans or interval[0] > ans[-1][1]: ans.append(interval)\n            else: ans[-1][1] = max(ans[-1][1], interval[1])\n        return ans",
        "typescript": "function merge(intervals: number[][]): number[][] {\n  if (intervals.length === 0) return [];\n  intervals.sort((a, b) => a[0] - b[0]);\n  const ans: number[][] = [];\n  for (const interval of intervals) {\n    if (ans.length === 0 || interval[0] > ans[ans.length - 1][1]) ans.push(interval);\n    else ans[ans.length - 1][1] = Math.max(ans[ans.length - 1][1], interval[1]);\n  }\n  return ans;\n}"
      }
    }
  },
  "largest-element": {
    "statement": "Given an array A[] of size n. The task is to find the largest element in it.",
    "examples": [
      {
        "input": "A[] = [1, 8, 7, 56, 90]",
        "output": "90"
      },
      {
        "input": "A[] = [1, 2, 0, 3, 2, 4, 5]",
        "output": "5"
      }
    ],
    "constraints": [
      "1 <= n <= 10^5",
      "0 <= A[i] <= 10^9"
    ],
    "optimalSolution": {
      "intuition": "Maintain a variable largest initialized to the first element. Iterate through the array; whenever a greater element is found, update largest.",
      "steps": [
        "1. Set largest = arr[0].",
        "2. For i from 1 to n - 1: if arr[i] > largest, largest = arr[i].",
        "3. Return largest."
      ],
      "timeComplexity": "O(N) — Single pass scan.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "int largest(vector<int> &arr, int n) {\n    int maxVal = arr[0];\n    for (int i = 1; i < n; i++) if (arr[i] > maxVal) maxVal = arr[i];\n    return maxVal;\n}",
        "java": "class Solution {\n    public static int largest(int[] arr, int n) {\n        int maxVal = arr[0];\n        for (int i = 1; i < n; i++) if (arr[i] > maxVal) maxVal = arr[i];\n        return maxVal;\n    }\n}",
        "python": "def largest(arr, n):\n    return max(arr)",
        "typescript": "function largest(arr: number[], n: number): number {\n  let maxVal = arr[0];\n  for (let i = 1; i < n; i++) if (arr[i] > maxVal) maxVal = arr[i];\n  return maxVal;\n}"
      }
    }
  },
  "second-largest-element": {
    "statement": "Given an array of positive integers, find the second largest distinct element. If it doesn't exist, return -1.",
    "examples": [
      {
        "input": "arr = [12, 35, 1, 10, 34, 1]",
        "output": "34"
      }
    ],
    "constraints": [
      "2 <= arr.length <= 10^5"
    ],
    "optimalSolution": {
      "intuition": "Single pass tracking both largest and secondLargest. If current > largest, secondLargest = largest, largest = current. Else if current > secondLargest and current != largest, secondLargest = current.",
      "steps": [
        "1. Initialize largest = -1, secondLargest = -1.",
        "2. For each x in arr:",
        "   - If x > largest: secondLargest = largest, largest = x",
        "   - Else if x > secondLargest and x != largest: secondLargest = x",
        "3. Return secondLargest."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — Constant space.",
      "code": {
        "cpp": "int print2largest(int arr[], int n) {\n    int largest = -1, secondLargest = -1;\n    for (int i = 0; i < n; i++) {\n        if (arr[i] > largest) {\n            secondLargest = largest;\n            largest = arr[i];\n        } else if (arr[i] > secondLargest && arr[i] != largest) {\n            secondLargest = arr[i];\n        }\n    }\n    return secondLargest;\n}",
        "java": "class Solution {\n    int print2largest(int arr[], int n) {\n        int largest = -1, secondLargest = -1;\n        for (int i = 0; i < n; i++) {\n            if (arr[i] > largest) {\n                secondLargest = largest;\n                largest = arr[i];\n            } else if (arr[i] > secondLargest && arr[i] != largest) {\n                secondLargest = arr[i];\n            }\n        }\n        return secondLargest;\n    }\n}",
        "python": "def print2largest(arr, n):\n    largest, second = -1, -1\n    for x in arr:\n        if x > largest:\n            second = largest\n            largest = x\n        elif x > second and x != largest:\n            second = x\n    return second",
        "typescript": "function print2largest(arr: number[], n: number): number {\n  let largest = -1, second = -1;\n  for (let i = 0; i < n; i++) {\n    if (arr[i] > largest) {\n      second = largest;\n      largest = arr[i];\n    } else if (arr[i] > second && arr[i] !== largest) {\n      second = arr[i];\n    }\n  }\n  return second;\n}"
      }
    }
  },
  "remove-duplicates-from-sorted-array": {
    "statement": "Given an integer array nums sorted in non-decreasing order, remove duplicates in-place such that each unique element appears only once. Return the number of unique elements k.",
    "examples": [
      {
        "input": "nums = [1,1,2]",
        "output": "2, nums = [1,2,_]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 3 * 10^4"
    ],
    "optimalSolution": {
      "intuition": "Two Pointers: Maintain pointer i at the last unique element. Iterate j from 1 to n-1. If nums[j] != nums[i], increment i and set nums[i] = nums[j].",
      "steps": [
        "1. If nums.length == 0 return 0.",
        "2. i = 0.",
        "3. For j from 1 to n-1: if nums[j] != nums[i], i++, nums[i] = nums[j].",
        "4. Return i + 1."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        if (nums.empty()) return 0;\n        int i = 0;\n        for (int j = 1; j < nums.size(); j++) {\n            if (nums[j] != nums[i]) {\n                i++;\n                nums[i] = nums[j];\n            }\n        }\n        return i + 1;\n    }\n};",
        "java": "class Solution {\n    public int removeDuplicates(int[] nums) {\n        if (nums.length == 0) return 0;\n        int i = 0;\n        for (int j = 1; j < nums.length; j++) {\n            if (nums[j] != nums[i]) {\n                i++;\n                nums[i] = nums[j];\n            }\n        }\n        return i + 1;\n    }\n}",
        "python": "class Solution:\n    def removeDuplicates(self, nums: list[int]) -> int:\n        if not nums: return 0\n        i = 0\n        for j in range(1, len(nums)):\n            if nums[j] != nums[i]:\n                i += 1\n                nums[i] = nums[j]\n        return i + 1",
        "typescript": "function removeDuplicates(nums: number[]): number {\n  if (nums.length === 0) return 0;\n  let i = 0;\n  for (let j = 1; j < nums.length; j++) {\n    if (nums[j] !== nums[i]) {\n      i++;\n      nums[i] = nums[j];\n    }\n  }\n  return i + 1;\n}"
      }
    }
  },
  "move-zeroes": {
    "statement": "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements in-place.",
    "examples": [
      {
        "input": "nums = [0,1,0,3,12]",
        "output": "[1,3,12,0,0]"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "Find the first zero index j. Then iterate i from j + 1 to n - 1. Whenever nums[i] != 0, swap nums[i] and nums[j], then increment j.",
      "steps": [
        "1. Find first 0 at index j. If no 0 exists, return.",
        "2. For i from j + 1 to n - 1: if nums[i] != 0, swap(nums[i], nums[j]), j++."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    void moveZeroes(vector<int>& nums) {\n        int j = -1, n = nums.size();\n        for (int i = 0; i < n; i++) {\n            if (nums[i] == 0) { j = i; break; }\n        }\n        if (j == -1) return;\n        for (int i = j + 1; i < n; i++) {\n            if (nums[i] != 0) {\n                swap(nums[i], nums[j]);\n                j++;\n            }\n        }\n    }\n};",
        "java": "class Solution {\n    public void moveZeroes(int[] nums) {\n        int j = -1, n = nums.length;\n        for (int i = 0; i < n; i++) {\n            if (nums[i] == 0) { j = i; break; }\n        }\n        if (j == -1) return;\n        for (int i = j + 1; i < n; i++) {\n            if (nums[i] != 0) {\n                int temp = nums[i]; nums[i] = nums[j]; nums[j] = temp;\n                j++;\n            }\n        }\n    }\n}",
        "python": "class Solution:\n    def moveZeroes(self, nums: list[int]) -> None:\n        j = -1\n        for i in range(len(nums)):\n            if nums[i] == 0: j = i; break\n        if j == -1: return\n        for i in range(j + 1, len(nums)):\n            if nums[i] != 0:\n                nums[i], nums[j] = nums[j], nums[i]\n                j += 1",
        "typescript": "function moveZeroes(nums: number[]): void {\n  let j = -1, n = nums.length;\n  for (let i = 0; i < n; i++) {\n    if (nums[i] === 0) { j = i; break; }\n  }\n  if (j === -1) return;\n  for (let i = j + 1; i < n; i++) {\n    if (nums[i] !== 0) {\n      [nums[i], nums[j]] = [nums[j], nums[i]];\n      j++;\n    }\n  }\n}"
      }
    }
  },
  "missing-number": {
    "statement": "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.",
    "examples": [
      {
        "input": "nums = [3,0,1]",
        "output": "2"
      }
    ],
    "constraints": [
      "n == nums.length",
      "1 <= n <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "XOR Approach: XOR all numbers from 0 to n (xor1), and XOR all elements in nums (xor2). The missing number is xor1 ^ xor2.",
      "steps": [
        "1. XOR all numbers from 0 to n.",
        "2. XOR all elements in nums.",
        "3. Return xor1 ^ xor2."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        int xor1 = 0, xor2 = 0, n = nums.size();\n        for (int i = 0; i < n; i++) {\n            xor2 ^= nums[i];\n            xor1 ^= (i + 1);\n        }\n        return xor1 ^ xor2;\n    }\n};",
        "java": "class Solution {\n    public int missingNumber(int[] nums) {\n        int xor1 = 0, xor2 = 0, n = nums.length;\n        for (int i = 0; i < n; i++) {\n            xor2 ^= nums[i];\n            xor1 ^= (i + 1);\n        }\n        return xor1 ^ xor2;\n    }\n}",
        "python": "class Solution:\n    def missingNumber(self, nums: list[int]) -> int:\n        n = len(nums)\n        return (n * (n + 1)) // 2 - sum(nums)",
        "typescript": "function missingNumber(nums: number[]): number {\n  const n = nums.length;\n  return (n * (n + 1)) / 2 - nums.reduce((a, b) => a + b, 0);\n}"
      }
    }
  },
  "single-number": {
    "statement": "Given a non-empty array of integers nums, every element appears twice except for one. Find that single one in linear runtime and constant extra space.",
    "examples": [
      {
        "input": "nums = [2,2,1]",
        "output": "1"
      },
      {
        "input": "nums = [4,1,2,1,2]",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 3 * 10^4"
    ],
    "optimalSolution": {
      "intuition": "XOR Property: A ^ A = 0, and A ^ 0 = A. XORing all elements in the array cancels out all paired elements, leaving only the single unique number.",
      "steps": [
        "1. Initialize xorr = 0.",
        "2. For each num in nums: xorr ^= num.",
        "3. Return xorr."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — Single variable.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int xorr = 0;\n        for (int x : nums) xorr ^= x;\n        return xorr;\n    }\n};",
        "java": "class Solution {\n    public int singleNumber(int[] nums) {\n        int xorr = 0;\n        for (int x : nums) xorr ^= x;\n        return xorr;\n    }\n}",
        "python": "class Solution:\n    def singleNumber(self, nums: list[int]) -> int:\n        x = 0\n        for num in nums: x ^= num\n        return x",
        "typescript": "function singleNumber(nums: number[]): number {\n  return nums.reduce((acc, x) => acc ^ x, 0);\n}"
      }
    }
  }
};
