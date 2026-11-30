import { StriverProblemData } from './types';

export const BINARY_SEARCH_SOLUTIONS: Record<string, StriverProblemData> = {
  "binary-search": {
    "statement": "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.",
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4",
        "explanation": "9 exists in nums and its index is 4"
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1",
        "explanation": "2 does not exist in nums so return -1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "-10^4 < nums[i], target < 10^4",
      "All integers in nums are unique and sorted in ascending order."
    ],
    "optimalSolution": {
      "intuition": "Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. If nums[mid] == target, return mid. If nums[mid] < target, search right (low = mid + 1). Else search left (high = mid - 1).",
      "steps": [
        "1. Initialize low = 0, high = nums.length - 1.",
        "2. While low <= high:",
        "   - mid = low + (high - low) / 2",
        "   - If nums[mid] == target: return mid",
        "   - Else if nums[mid] < target: low = mid + 1",
        "   - Else: high = mid - 1",
        "3. Return -1 if not found."
      ],
      "timeComplexity": "O(log N) — Halving search space at each step.",
      "spaceComplexity": "O(1) — Iterative solution requires constant space.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int low = 0, high = nums.size() - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] == target) return mid;\n            else if (nums[mid] < target) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n};",
        "java": "class Solution {\n    public int search(int[] nums, int target) {\n        int low = 0, high = nums.length - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] == target) return mid;\n            else if (nums[mid] < target) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n}",
        "python": "class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        low, high = 0, len(nums) - 1\n        while low <= high:\n            mid = (low + high) // 2\n            if nums[mid] == target: return mid\n            elif nums[mid] < target: low = mid + 1\n            else: high = mid - 1\n        return -1",
        "typescript": "function search(nums: number[], target: number): number {\n  let low = 0, high = nums.length - 1;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    if (nums[mid] === target) return mid;\n    else if (nums[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}"
      }
    }
  },
  "implement-lower-bound": {
    "statement": "Given a sorted array arr and a number x, find the lower bound of x. Lower bound is the smallest index ind such that arr[ind] >= x. If all elements are smaller, return n.",
    "examples": [
      {
        "input": "arr = [1, 2, 8, 10, 11, 12, 19], x = 5",
        "output": "2",
        "explanation": "arr[2] = 8 is the smallest element >= 5."
      }
    ],
    "constraints": [
      "1 <= arr.length <= 10^5"
    ],
    "optimalSolution": {
      "intuition": "If arr[mid] >= x, mid is a candidate answer and we can search for an even smaller index on the left (high = mid - 1). Otherwise, search right (low = mid + 1).",
      "steps": [
        "1. Initialize low = 0, high = n - 1, ans = n.",
        "2. While low <= high: mid = low + (high - low) / 2.",
        "   - If arr[mid] >= x: ans = mid, high = mid - 1.",
        "   - Else: low = mid + 1.",
        "3. Return ans."
      ],
      "timeComplexity": "O(log N) — Binary search.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "int lowerBound(vector<int> arr, int n, int x) {\n    int low = 0, high = n - 1, ans = n;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] >= x) {\n            ans = mid;\n            high = mid - 1;\n        } else {\n            low = mid + 1;\n        }\n    }\n    return ans;\n}",
        "java": "public class Solution {\n    public static int lowerBound(int []arr, int n, int x) {\n        int low = 0, high = n - 1, ans = n;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (arr[mid] >= x) {\n                ans = mid;\n                high = mid - 1;\n            } else {\n                low = mid + 1;\n            }\n        }\n        return ans;\n    }\n}",
        "python": "def lowerBound(arr: list[int], n: int, x: int) -> int:\n    low, high, ans = 0, n - 1, n\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] >= x:\n            ans = mid\n            high = mid - 1\n        else:\n            low = mid + 1\n    return ans",
        "typescript": "function lowerBound(arr: number[], n: number, x: number): number {\n  let low = 0, high = n - 1, ans = n;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    if (arr[mid] >= x) {\n      ans = mid;\n      high = mid - 1;\n    } else {\n      low = mid + 1;\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "search-insert-position": {
    "statement": "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.",
    "examples": [
      {
        "input": "nums = [1,3,5,6], target = 5",
        "output": "2"
      },
      {
        "input": "nums = [1,3,5,6], target = 2",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4"
    ],
    "optimalSolution": {
      "intuition": "The search insert position is equivalent to the Lower Bound of the target in the sorted array: the smallest index where nums[index] >= target.",
      "steps": [
        "1. Initialize low = 0, high = nums.length - 1, ans = nums.length.",
        "2. While low <= high: mid = (low + high) / 2.",
        "   - If nums[mid] >= target: ans = mid, high = mid - 1.",
        "   - Else: low = mid + 1.",
        "3. Return ans."
      ],
      "timeComplexity": "O(log N) — Binary search.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int searchInsert(vector<int>& nums, int target) {\n        int low = 0, high = nums.size() - 1, ans = nums.size();\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] >= target) {\n                ans = mid;\n                high = mid - 1;\n            } else {\n                low = mid + 1;\n            }\n        }\n        return ans;\n    }\n};",
        "java": "class Solution {\n    public int searchInsert(int[] nums, int target) {\n        int low = 0, high = nums.length - 1, ans = nums.length;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] >= target) {\n                ans = mid;\n                high = mid - 1;\n            } else {\n                low = mid + 1;\n            }\n        }\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def searchInsert(self, nums: list[int], target: int) -> int:\n        low, high, ans = 0, len(nums) - 1, len(nums)\n        while low <= high:\n            mid = (low + high) // 2\n            if nums[mid] >= target:\n                ans = mid\n                high = mid - 1\n            else:\n                low = mid + 1\n        return ans",
        "typescript": "function searchInsert(nums: number[], target: number): number {\n  let low = 0, high = nums.length - 1, ans = nums.length;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    if (nums[mid] >= target) {\n      ans = mid;\n      high = mid - 1;\n    } else {\n      low = mid + 1;\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "search-in-rotated-sorted-array": {
    "statement": "Given the sorted array nums of distinct values, possibly rotated at an unknown pivot index, and an integer target, return the index of target if it is in nums, or -1 if it is not.",
    "examples": [
      {
        "input": "nums = [4,5,6,7,0,1,2], target = 0",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5000"
    ],
    "optimalSolution": {
      "intuition": "In a rotated sorted array, at least one half (left or right) is ALWAYS sorted at any mid. Identify which half is sorted, check if target lies within its bounds, and discard the other half.",
      "steps": [
        "1. Initialize low = 0, high = nums.size() - 1.",
        "2. While low <= high: mid = (low + high) / 2.",
        "   - If nums[mid] == target: return mid.",
        "   - If left half sorted (nums[low] <= nums[mid]):",
        "     - If nums[low] <= target <= nums[mid]: high = mid - 1.",
        "     - Else: low = mid + 1.",
        "   - Else:",
        "     - If nums[mid] <= target <= nums[high]: low = mid + 1.",
        "     - Else: high = mid - 1.",
        "3. Return -1."
      ],
      "timeComplexity": "O(log N) — Binary search.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        int low = 0, high = nums.size() - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[low] <= nums[mid]) {\n                if (nums[low] <= target && target <= nums[mid]) high = mid - 1;\n                else low = mid + 1;\n            } else {\n                if (nums[mid] <= target && target <= nums[high]) low = mid + 1;\n                else high = mid - 1;\n            }\n        }\n        return -1;\n    }\n};",
        "java": "class Solution {\n    public int search(int[] nums, int target) {\n        int low = 0, high = nums.length - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[low] <= nums[mid]) {\n                if (nums[low] <= target && target <= nums[mid]) high = mid - 1;\n                else low = mid + 1;\n            } else {\n                if (nums[mid] <= target && target <= nums[high]) low = mid + 1;\n                else high = mid - 1;\n            }\n        }\n        return -1;\n    }\n}",
        "python": "class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        low, high = 0, len(nums) - 1\n        while low <= high:\n            mid = (low + high) // 2\n            if nums[mid] == target: return mid\n            if nums[low] <= nums[mid]:\n                if nums[low] <= target <= nums[mid]: high = mid - 1\n                else: low = mid + 1\n            else:\n                if nums[mid] <= target <= nums[high]: low = mid + 1\n                else: high = mid - 1\n        return -1",
        "typescript": "function search(nums: number[], target: number): number {\n  let low = 0, high = nums.length - 1;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[low] <= nums[mid]) {\n      if (nums[low] <= target && target <= nums[mid]) high = mid - 1;\n      else low = mid + 1;\n    } else {\n      if (nums[mid] <= target && target <= nums[high]) low = mid + 1;\n      else high = mid - 1;\n    }\n  }\n  return -1;\n}"
      }
    }
  },
  "find-minimum-in-rotated-sorted-array": {
    "statement": "Given the sorted rotated array nums of unique elements, return the minimum element of this array in O(log n) time.",
    "examples": [
      {
        "input": "nums = [3,4,5,1,2]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 5000"
    ],
    "optimalSolution": {
      "intuition": "At any mid, if the left half is sorted (nums[low] <= nums[mid]), the minimum in that sorted half is nums[low]. Update ans and eliminate left half. Else if right half is sorted, nums[mid] is minimum in right half, update ans and eliminate right half.",
      "steps": [
        "1. Initialize low = 0, high = nums.size() - 1, ans = INT_MAX.",
        "2. While low <= high: mid = (low + high) / 2.",
        "   - If whole subarray [low..high] is already sorted: ans = min(ans, nums[low]); break.",
        "   - If left is sorted: ans = min(ans, nums[low]), low = mid + 1.",
        "   - Else: ans = min(ans, nums[mid]), high = mid - 1.",
        "3. Return ans."
      ],
      "timeComplexity": "O(log N) — Binary search.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        int low = 0, high = nums.size() - 1, ans = INT_MAX;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[low] <= nums[high]) {\n                ans = min(ans, nums[low]);\n                break;\n            }\n            if (nums[low] <= nums[mid]) {\n                ans = min(ans, nums[low]);\n                low = mid + 1;\n            } else {\n                ans = min(ans, nums[mid]);\n                high = mid - 1;\n            }\n        }\n        return ans;\n    }\n};",
        "java": "class Solution {\n    public int findMin(int[] nums) {\n        int low = 0, high = nums.length - 1, ans = Integer.MAX_VALUE;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[low] <= nums[high]) {\n                ans = Math.min(ans, nums[low]);\n                break;\n            }\n            if (nums[low] <= nums[mid]) {\n                ans = Math.min(ans, nums[low]);\n                low = mid + 1;\n            } else {\n                ans = Math.min(ans, nums[mid]);\n                high = mid - 1;\n            }\n        }\n        return ans;\n    }\n}",
        "python": "class Solution:\n    def findMin(self, nums: list[int]) -> int:\n        low, high, ans = 0, len(nums) - 1, float('inf')\n        while low <= high:\n            if nums[low] <= nums[high]:\n                ans = min(ans, nums[low])\n                break\n            mid = (low + high) // 2\n            if nums[low] <= nums[mid]:\n                ans = min(ans, nums[low])\n                low = mid + 1\n            else:\n                ans = min(ans, nums[mid])\n                high = mid - 1\n        return ans",
        "typescript": "function findMin(nums: number[]): number {\n  let low = 0, high = nums.length - 1, ans = Infinity;\n  while (low <= high) {\n    if (nums[low] <= nums[high]) {\n      ans = Math.min(ans, nums[low]);\n      break;\n    }\n    const mid = Math.floor(low + (high - low) / 2);\n    if (nums[low] <= nums[mid]) {\n      ans = Math.min(ans, nums[low]);\n      low = mid + 1;\n    } else {\n      ans = Math.min(ans, nums[mid]);\n      high = mid - 1;\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "find-peak-element": {
    "statement": "A peak element is an element that is strictly greater than its neighbors. Given a 0-indexed integer array nums, find a peak element, and return its index.",
    "examples": [
      {
        "input": "nums = [1,2,3,1]",
        "output": "2",
        "explanation": "3 is a peak element and its index is 2."
      }
    ],
    "constraints": [
      "1 <= nums.length <= 1000"
    ],
    "optimalSolution": {
      "intuition": "Check boundary conditions at 0 and n-1. In [1..n-2], if nums[mid] > nums[mid-1] && nums[mid] > nums[mid+1], return mid. If nums[mid] > nums[mid-1], peak is on the right (low = mid + 1). Else search left.",
      "steps": [
        "1. If n == 1 return 0. If nums[0] > nums[1] return 0. If nums[n-1] > nums[n-2] return n-1.",
        "2. Binary search on [1..n-2]: mid = (low + high) / 2.",
        "   - If nums[mid] > nums[mid-1] && nums[mid] > nums[mid+1]: return mid.",
        "   - If nums[mid] > nums[mid-1]: low = mid + 1.",
        "   - Else: high = mid - 1."
      ],
      "timeComplexity": "O(log N) — Binary search.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int findPeakElement(vector<int>& nums) {\n        int n = nums.size();\n        if (n == 1) return 0;\n        if (nums[0] > nums[1]) return 0;\n        if (nums[n - 1] > nums[n - 2]) return n - 1;\n        int low = 1, high = n - 2;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] > nums[mid - 1] && nums[mid] > nums[mid + 1]) return mid;\n            else if (nums[mid] > nums[mid - 1]) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n};",
        "java": "class Solution {\n    public int findPeakElement(int[] nums) {\n        int n = nums.length;\n        if (n == 1) return 0;\n        if (nums[0] > nums[1]) return 0;\n        if (nums[n - 1] > nums[n - 2]) return n - 1;\n        int low = 1, high = n - 2;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            if (nums[mid] > nums[mid - 1] && nums[mid] > nums[mid + 1]) return mid;\n            else if (nums[mid] > nums[mid - 1]) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n}",
        "python": "class Solution:\n    def findPeakElement(self, nums: list[int]) -> int:\n        n = len(nums)\n        if n == 1: return 0\n        if nums[0] > nums[1]: return 0\n        if nums[n - 1] > nums[n - 2]: return n - 1\n        low, high = 1, n - 2\n        while low <= high:\n            mid = (low + high) // 2\n            if nums[mid] > nums[mid - 1] and nums[mid] > nums[mid + 1]: return mid\n            elif nums[mid] > nums[mid - 1]: low = mid + 1\n            else: high = mid - 1\n        return -1",
        "typescript": "function findPeakElement(nums: number[]): number {\n  const n = nums.length;\n  if (n === 1) return 0;\n  if (nums[0] > nums[1]) return 0;\n  if (nums[n - 1] > nums[n - 2]) return n - 1;\n  let low = 1, high = n - 2;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    if (nums[mid] > nums[mid - 1] && nums[mid] > nums[mid + 1]) return mid;\n    else if (nums[mid] > nums[mid - 1]) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}"
      }
    }
  },
  "koko-eating-bananas": {
    "statement": "Return the minimum integer eating speed k such that Koko can eat all the bananas within h hours.",
    "examples": [
      {
        "input": "piles = [3,6,7,11], h = 8",
        "output": "4"
      }
    ],
    "constraints": [
      "1 <= piles.length <= 10^4",
      "piles.length <= h <= 10^9"
    ],
    "optimalSolution": {
      "intuition": "Binary Search on Answers: Minimum speed is 1, maximum is max(piles). If total hours to finish at speed mid is <= h, mid is valid (try smaller speed with high = mid - 1), else low = mid + 1.",
      "steps": [
        "1. low = 1, high = max(piles), ans = high.",
        "2. While low <= high: mid = (low + high) / 2.",
        "   - Calculate total hours needed at speed mid: sum(ceil(p / mid)).",
        "   - If total <= h: ans = mid, high = mid - 1.",
        "   - Else: low = mid + 1.",
        "3. Return ans."
      ],
      "timeComplexity": "O(N * log(max(piles))) — Binary search on answer space.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "class Solution {\n    long long calculateTotalHours(vector<int>& piles, int hourly) {\n        long long totalH = 0;\n        for (int p : piles) totalH += ceil((double)p / (double)hourly);\n        return totalH;\n    }\npublic:\n    int minEatingSpeed(vector<int>& piles, int h) {\n        int low = 1, high = *max_element(piles.begin(), piles.end()), ans = high;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            long long totalH = calculateTotalHours(piles, mid);\n            if (totalH <= h) {\n                ans = mid;\n                high = mid - 1;\n            } else {\n                low = mid + 1;\n            }\n        }\n        return ans;\n    }\n};",
        "java": "class Solution {\n    private long calculateTotalHours(int[] piles, int hourly) {\n        long totalH = 0;\n        for (int p : piles) totalH += (int)Math.ceil((double)p / (double)hourly);\n        return totalH;\n    }\n    public int minEatingSpeed(int[] piles, int h) {\n        int low = 1, high = 0;\n        for (int p : piles) high = Math.max(high, p);\n        int ans = high;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            long totalH = calculateTotalHours(piles, mid);\n            if (totalH <= h) {\n                ans = mid;\n                high = mid - 1;\n            } else {\n                low = mid + 1;\n            }\n        }\n        return ans;\n    }\n}",
        "python": "import math\nclass Solution:\n    def minEatingSpeed(self, piles: list[int], h: int) -> int:\n        low, high, ans = 1, max(piles), max(piles)\n        while low <= high:\n            mid = (low + high) // 2\n            total_h = sum(math.ceil(p / mid) for p in piles)\n            if total_h <= h:\n                ans = mid\n                high = mid - 1\n            else:\n                low = mid + 1\n        return ans",
        "typescript": "function minEatingSpeed(piles: number[], h: number): number {\n  let low = 1, high = Math.max(...piles), ans = high;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    let totalH = 0;\n    for (const p of piles) totalH += Math.ceil(p / mid);\n    if (totalH <= h) {\n      ans = mid;\n      high = mid - 1;\n    } else {\n      low = mid + 1;\n    }\n  }\n  return ans;\n}"
      }
    }
  },
  "search-a-2d-matrix": {
    "statement": "Given an m x n integer matrix with sorted rows and strict row-to-row ordering, return true if target is present.",
    "examples": [
      {
        "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
        "output": "true"
      }
    ],
    "constraints": [
      "m == matrix.length",
      "n == matrix[i].length",
      "1 <= m, n <= 100"
    ],
    "optimalSolution": {
      "intuition": "Flatten 2D matrix into a virtual 1D array of size m * n. Binary search with mapping: row = mid / n, col = mid % n.",
      "steps": [
        "1. Set low = 0, high = m * n - 1.",
        "2. While low <= high: mid = (low + high) / 2, r = mid / n, c = mid % n.",
        "   - If matrix[r][c] == target: return true.",
        "   - Else if matrix[r][c] < target: low = mid + 1.",
        "   - Else: high = mid - 1.",
        "3. Return false."
      ],
      "timeComplexity": "O(log(M * N)) — Binary search.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    bool searchMatrix(vector<vector<int>>& matrix, int target) {\n        if (matrix.empty()) return false;\n        int m = matrix.size(), n = matrix[0].size();\n        int low = 0, high = m * n - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            int row = mid / n, col = mid % n;\n            if (matrix[row][col] == target) return true;\n            else if (matrix[row][col] < target) low = mid + 1;\n            else high = mid - 1;\n        }\n        return false;\n    }\n};",
        "java": "class Solution {\n    public boolean searchMatrix(int[][] matrix, int target) {\n        int m = matrix.length, n = matrix[0].length;\n        int low = 0, high = m * n - 1;\n        while (low <= high) {\n            int mid = low + (high - low) / 2;\n            int row = mid / n, col = mid % n;\n            if (matrix[row][col] == target) return true;\n            else if (matrix[row][col] < target) low = mid + 1;\n            else high = mid - 1;\n        }\n        return false;\n    }\n}",
        "python": "class Solution:\n    def searchMatrix(self, matrix: list[list[int]], target: int) -> bool:\n        m, n = len(matrix), len(matrix[0])\n        low, high = 0, m * n - 1\n        while low <= high:\n            mid = (low + high) // 2\n            r, c = mid // n, mid % n\n            if matrix[r][c] == target: return True\n            elif matrix[r][c] < target: low = mid + 1\n            else: high = mid - 1\n        return False",
        "typescript": "function searchMatrix(matrix: number[][], target: number): boolean {\n  const m = matrix.length, n = matrix[0].length;\n  let low = 0, high = m * n - 1;\n  while (low <= high) {\n    const mid = Math.floor(low + (high - low) / 2);\n    const r = Math.floor(mid / n), c = mid % n;\n    if (matrix[r][c] === target) return true;\n    else if (matrix[r][c] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return false;\n}"
      }
    }
  }
};
