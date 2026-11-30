import { StriverProblemData } from '../striverSolutionsLibrary';

export const BINARY_SEARCH_SOLUTIONS: Record<string, StriverProblemData> = {
  'binary-search': {
    statement: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.',
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists in nums and its index is 4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explanation: '2 does not exist in nums so return -1' }
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.'
    ],
    bruteForce: {
      intuition: 'Linear search through the array from start to finish comparing each element with target.',
      steps: [
        '1. Loop i from 0 to n - 1.',
        '2. If nums[i] == target, return i.',
        '3. If loop finishes, return -1.'
      ],
      timeComplexity: 'O(N) — Linear traversal.',
      spaceComplexity: 'O(1) — No extra space.',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        for i, val in enumerate(nums):
            if val == target:
                return i
        return -1`,
        typescript: `function search(nums: number[], target: number): number {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i;
  }
  return -1;
}`
      }
    },
    optimalSolution: {
      intuition: 'Classic Binary Search: Initialize low = 0, high = n - 1. Calculate mid = low + (high - low) / 2. If nums[mid] == target, return mid. If nums[mid] < target, search right half (low = mid + 1). Else search left half (high = mid - 1).',
      steps: [
        '1. Initialize low = 0, high = nums.size() - 1.',
        '2. While low <= high:',
        '   - mid = low + (high - low) / 2.',
        '   - If nums[mid] == target: return mid.',
        '   - Else if nums[mid] < target: low = mid + 1.',
        '   - Else: high = mid - 1.',
        '3. Return -1 if not found.'
      ],
      timeComplexity: 'O(log N) — Search space is halved on each iteration.',
      spaceComplexity: 'O(1) — Constant auxiliary memory.',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int low = 0, high = nums.size() - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        low, high = 0, len(nums) - 1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                low = mid + 1
            else:
                high = mid - 1
        return -1`,
        typescript: `function search(nums: number[], target: number): number {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`
      }
    }
  },

  'search-a-2d-matrix': {
    statement: 'You are given an m x n integer matrix matrix with the following two properties: Each row is sorted in non-decreasing order. The first integer of each row is greater than the last integer of the previous row. Given an integer target, return true if target is in matrix or false otherwise. You must write a solution in O(log(m * n)) time complexity.',
    examples: [
      { input: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3', output: 'true' },
      { input: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13', output: 'false' }
    ],
    constraints: [
      'm == matrix.length',
      'n == matrix[i].length',
      '1 <= m, n <= 100',
      '-10^4 <= matrix[i][j], target <= 10^4'
    ],
    betterApproach: {
      intuition: 'Binary Search the Row then Binary Search the Column: First perform binary search on the first element of each row to locate the target row. Then perform binary search within that specific row.',
      steps: [
        '1. Binary search on row indices `0` to `m-1` using `matrix[r][0]` and `matrix[r][n-1]` to find target row.',
        '2. Binary search on column indices `0` to `n-1` in that row.',
        '3. Return true if found, else false.'
      ],
      timeComplexity: 'O(log m + log n) = O(log(m * n))',
      spaceComplexity: 'O(1) — Constant memory.',
      code: {
        cpp: `class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int m = matrix.size(), n = matrix[0].size();
        int top = 0, bot = m - 1;
        while (top <= bot) {
            int row = top + (bot - top) / 2;
            if (target > matrix[row][n - 1]) top = row + 1;
            else if (target < matrix[row][0]) bot = row - 1;
            else {
                int l = 0, r = n - 1;
                while (l <= r) {
                    int mid = l + (r - l) / 2;
                    if (matrix[row][mid] == target) return true;
                    else if (matrix[row][mid] < target) l = mid + 1;
                    else r = mid - 1;
                }
                return false;
            }
        }
        return false;
    }
};`,
        java: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int m = matrix.length, n = matrix[0].length;
        int top = 0, bot = m - 1;
        while (top <= bot) {
            int row = top + (bot - top) / 2;
            if (target > matrix[row][n - 1]) top = row + 1;
            else if (target < matrix[row][0]) bot = row - 1;
            else {
                int l = 0, r = n - 1;
                while (l <= r) {
                    int mid = l + (r - l) / 2;
                    if (matrix[row][mid] == target) return true;
                    else if (matrix[row][mid] < target) l = mid + 1;
                    else r = mid - 1;
                }
                return false;
            }
        }
        return false;
    }
}`,
        python: `class Solution:
    def searchMatrix(self, matrix: list[list[int]], target: int) -> bool:
        m, n = len(matrix), len(matrix[0])
        top, bot = 0, m - 1
        while top <= bot:
            row = (top + bot) // 2
            if target > matrix[row][-1]:
                top = row + 1
            elif target < matrix[row][0]:
                bot = row - 1
            else:
                l, r = 0, n - 1
                while l <= r:
                    mid = (l + r) // 2
                    if matrix[row][mid] == target:
                        return True
                    elif matrix[row][mid] < target:
                        l = mid + 1
                    else:
                        r = mid - 1
                return False
        return False`,
        typescript: `function searchMatrix(matrix: number[][], target: number): boolean {
  const m = matrix.length, n = matrix[0].length;
  let top = 0, bot = m - 1;
  while (top <= bot) {
    const row = Math.floor(top + (bot - top) / 2);
    if (target > matrix[row][n - 1]) top = row + 1;
    else if (target < matrix[row][0]) bot = row - 1;
    else {
      let l = 0, r = n - 1;
      while (l <= r) {
        const mid = Math.floor(l + (r - l) / 2);
        if (matrix[row][mid] === target) return true;
        else if (matrix[row][mid] < target) l = mid + 1;
        else r = mid - 1;
      }
      return false;
    }
  }
  return false;
}`
      }
    },
    optimalSolution: {
      intuition: 'Virtual 1D Array Binary Search: Treat the 2D matrix of size m x n as a single flattened 1D sorted array of length `m * n`. A 1D index `mid` maps to 2D coordinates `row = mid / n` and `col = mid % n`. Perform standard binary search directly.',
      steps: [
        '1. Let `low = 0`, `high = m * n - 1`.',
        '2. While `low <= high`:',
        '   - `mid = low + (high - low) / 2`.',
        '   - `val = matrix[mid / n][mid % n]`.',
        '   - If `val == target`: return true.',
        '   - Else if `val < target`: `low = mid + 1`.',
        '   - Else: `high = mid - 1`.',
        '3. Return false.'
      ],
      timeComplexity: 'O(log(M * N)) — Standard binary search over M * N elements.',
      spaceComplexity: 'O(1) — Constant extra space.',
      code: {
        cpp: `class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int m = matrix.size(), n = matrix[0].size();
        int low = 0, high = m * n - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int val = matrix[mid / n][mid % n];
            if (val == target) return true;
            else if (val < target) low = mid + 1;
            else high = mid - 1;
        }
        return false;
    }
};`,
        java: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int m = matrix.length, n = matrix[0].length;
        int low = 0, high = m * n - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int val = matrix[mid / n][mid % n];
            if (val == target) return true;
            else if (val < target) low = mid + 1;
            else high = mid - 1;
        }
        return false;
    }
}`,
        python: `class Solution:
    def searchMatrix(self, matrix: list[list[int]], target: int) -> bool:
        m, n = len(matrix), len(matrix[0])
        low, high = 0, m * n - 1
        while low <= high:
            mid = (low + high) // 2
            val = matrix[mid // n][mid % n]
            if val == target:
                return True
            elif val < target:
                low = mid + 1
            else:
                high = mid - 1
        return False`,
        typescript: `function searchMatrix(matrix: number[][], target: number): boolean {
  const m = matrix.length, n = matrix[0].length;
  let low = 0, high = m * n - 1;
  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);
    const val = matrix[Math.floor(mid / n)][mid % n];
    if (val === target) return true;
    else if (val < target) low = mid + 1;
    else high = mid - 1;
  }
  return false;
}`
      }
    }
  },

  'koko-eating-bananas': {
    statement: 'Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. The guards have gone and will come back in h hours. Koko can decide her bananas-per-hour eating speed of k. Each hour, she chooses some pile of bananas and eats k bananas from that pile. If the pile has less than k bananas, she eats all of them instead and will not eat any more bananas during this hour. Return the minimum integer k such that she can eat all the bananas within h hours.',
    examples: [
      { input: 'piles = [3,6,7,11], h = 8', output: '4' },
      { input: 'piles = [30,11,23,4,20], h = 5', output: '30' },
      { input: 'piles = [30,11,23,4,20], h = 6', output: '23' }
    ],
    constraints: [
      '1 <= piles.length <= 10^4',
      'piles.length <= h <= 10^9',
      '1 <= piles[i] <= 10^9'
    ],
    optimalSolution: {
      intuition: 'Binary Search on Answer Range: The minimum eating speed is 1 and the maximum needed speed is `max(piles)`. Since the total time required decreases monotonically as speed `k` increases, binary search for the minimum `k` that allows finishing within `h` hours.',
      steps: [
        '1. Find maximum pile size `maxPile = max(piles)`. Set `low = 1`, `high = maxPile`, `ans = maxPile`.',
        '2. While `low <= high`:',
        '   - `mid = low + (high - low) / 2`.',
        '   - Calculate total hours needed at speed `mid`: `hours = sum(ceil(pile / mid)) = sum((pile + mid - 1) / mid)`.',
        '   - If `hours <= h`: possible solution, `ans = mid`, try smaller speed (`high = mid - 1`).',
        '   - Else: too slow (`low = mid + 1`).',
        '3. Return `ans`.'
      ],
      timeComplexity: 'O(N * log(max(piles))) — Binary search across range [1, max(piles)] with linear verification.',
      spaceComplexity: 'O(1) — Constant memory.',
      code: {
        cpp: `class Solution {
    long long calculateTotalHours(const vector<int>& piles, int speed) {
        long long totalHours = 0;
        for (int pile : piles) {
            totalHours += (pile + speed - 1LL) / speed;
        }
        return totalHours;
    }
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int low = 1, high = *max_element(piles.begin(), piles.end());
        int ans = high;
        
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long long hours = calculateTotalHours(piles, mid);
            if (hours <= h) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }
};`,
        java: `class Solution {
    private long calculateTotalHours(int[] piles, int speed) {
        long totalHours = 0;
        for (int pile : piles) {
            totalHours += (pile + speed - 1L) / speed;
        }
        return totalHours;
    }

    public int minEatingSpeed(int[] piles, int h) {
        int low = 1, high = 0;
        for (int p : piles) high = Math.max(high, p);
        int ans = high;
        
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long hours = calculateTotalHours(piles, mid);
            if (hours <= h) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }
}`,
        python: `import math

class Solution:
    def minEatingSpeed(self, piles: list[int], h: int) -> int:
        low, high = 1, max(piles)
        ans = high
        
        while low <= high:
            mid = (low + high) // 2
            hours = sum(math.ceil(p / mid) for p in piles)
            if hours <= h:
                ans = mid
                high = mid - 1
            else:
                low = mid + 1
        return ans`,
        typescript: `function minEatingSpeed(piles: number[], h: number): number {
  let low = 1, high = Math.max(...piles);
  let ans = high;
  
  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);
    let hours = 0;
    for (const pile of piles) {
      hours += Math.ceil(pile / mid);
    }
    if (hours <= h) {
      ans = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return ans;
}`
      }
    }
  },

  'find-minimum-in-rotated-sorted-array': {
    statement: 'Suppose an array of length n sorted in ascending order is rotated between 1 and n times. Given the sorted rotated array nums of unique elements, return the minimum element of this array. You must write an algorithm that runs in O(log n) time.',
    examples: [
      { input: 'nums = [3,4,5,1,2]', output: '1', explanation: 'The original array was [1,2,3,4,5] rotated 3 times.' },
      { input: 'nums = [4,5,6,7,0,1,2]', output: '0', explanation: 'The original array was [0,1,2,4,5,6,7] and it was rotated 4 times.' },
      { input: 'nums = [11,13,15,17]', output: '11' }
    ],
    constraints: [
      'n == nums.length',
      '1 <= n <= 5000',
      '-5000 <= nums[i] <= 5000',
      'All the integers of nums are unique.',
      'nums is sorted and rotated between 1 and n times.'
    ],
    optimalSolution: {
      intuition: 'Binary Search (Eliminate Sorted Halves): At any `mid`, at least one half of the array `[low..mid]` or `[mid..high]` is normally sorted. If `nums[low] <= nums[high]`, the entire search space is sorted, so `nums[low]` is a candidate minimum. Otherwise, if `nums[low] <= nums[mid]`, left half is sorted, so record `nums[low]` and search right (`low = mid + 1`). Else right half is sorted, record `nums[mid]` and search left (`high = mid - 1`).',
      steps: [
        '1. Initialize `low = 0`, `high = n - 1`, `ans = INT_MAX`.',
        '2. While `low <= high`:',
        '   - If `nums[low] <= nums[high]`: `ans = min(ans, nums[low])`, break.',
        '   - `mid = low + (high - low) / 2`.',
        '   - If `nums[low] <= nums[mid]`: `ans = min(ans, nums[low])`, `low = mid + 1`.',
        '   - Else: `ans = min(ans, nums[mid])`, `high = mid - 1`.',
        '3. Return `ans`.'
      ],
      timeComplexity: 'O(log N) — Half of array discarded each iteration.',
      spaceComplexity: 'O(1) — Constant memory.',
      code: {
        cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        int low = 0, high = nums.size() - 1;
        int ans = INT_MAX;
        
        while (low <= high) {
            if (nums[low] <= nums[high]) {
                ans = min(ans, nums[low]);
                break;
            }
            int mid = low + (high - low) / 2;
            if (nums[low] <= nums[mid]) {
                ans = min(ans, nums[low]);
                low = mid + 1;
            } else {
                ans = min(ans, nums[mid]);
                high = mid - 1;
            }
        }
        return ans;
    }
};`,
        java: `class Solution {
    public int findMin(int[] nums) {
        int low = 0, high = nums.length - 1;
        int ans = Integer.MAX_VALUE;
        
        while (low <= high) {
            if (nums[low] <= nums[high]) {
                ans = Math.min(ans, nums[low]);
                break;
            }
            int mid = low + (high - low) / 2;
            if (nums[low] <= nums[mid]) {
                ans = Math.min(ans, nums[low]);
                low = mid + 1;
            } else {
                ans = Math.min(ans, nums[mid]);
                high = mid - 1;
            }
        }
        return ans;
    }
}`,
        python: `class Solution:
    def findMin(self, nums: list[int]) -> int:
        low, high = 0, len(nums) - 1
        ans = float('inf')
        
        while low <= high:
            if nums[low] <= nums[high]:
                ans = min(ans, nums[low])
                break
            mid = (low + high) // 2
            if nums[low] <= nums[mid]:
                ans = min(ans, nums[low])
                low = mid + 1
            else:
                ans = min(ans, nums[mid])
                high = mid - 1
        return ans`,
        typescript: `function findMin(nums: number[]): number {
  let low = 0, high = nums.length - 1;
  let ans = Infinity;
  
  while (low <= high) {
    if (nums[low] <= nums[high]) {
      ans = Math.min(ans, nums[low]);
      break;
    }
    const mid = Math.floor(low + (high - low) / 2);
    if (nums[low] <= nums[mid]) {
      ans = Math.min(ans, nums[low]);
      low = mid + 1;
    } else {
      ans = Math.min(ans, nums[mid]);
      high = mid - 1;
    }
  }
  return ans;
}`
      }
    }
  },

  'search-in-rotated-sorted-array': {
    statement: 'Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums. You must write an algorithm with O(log n) runtime complexity.',
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
      { input: 'nums = [1], target = 0', output: '-1' }
    ],
    constraints: [
      '1 <= nums.length <= 5000',
      '-10^4 <= nums[i] <= 10^4',
      'All values of nums are unique.',
      'nums is an ascending array that is possibly rotated.',
      '-10^4 <= target <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Identify Sorted Half: At every step `mid`, either the left half `[low..mid]` is sorted or the right half `[mid..high]` is sorted. Check if target lies within the sorted half\'s boundaries. If it does, eliminate the other half; if it doesn\'t, search the opposite half.',
      steps: [
        '1. Initialize `low = 0`, `high = n - 1`.',
        '2. While `low <= high`:',
        '   - `mid = low + (high - low) / 2`.',
        '   - If `nums[mid] == target`: return `mid`.',
        '   - If left half is sorted (`nums[low] <= nums[mid]`):',
        '       - If `nums[low] <= target && target < nums[mid]`: search left (`high = mid - 1`).',
        '       - Else: search right (`low = mid + 1`).',
        '   - Else (right half is sorted):',
        '       - If `nums[mid] < target && target <= nums[high]`: search right (`low = mid + 1`).',
        '       - Else: search left (`high = mid - 1`).',
        '3. Return -1.'
      ],
      timeComplexity: 'O(log N) — Half of search space eliminated per step.',
      spaceComplexity: 'O(1) — Constant space.',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int low = 0, high = nums.size() - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            
            // Left half is sorted
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) {
                    high = mid - 1;
                } else {
                    low = mid + 1;
                }
            }
            // Right half is sorted
            else {
                if (nums[mid] < target && target <= nums[high]) {
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) {
                    high = mid - 1;
                } else {
                    low = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[high]) {
                    low = mid + 1;
                } else {
                    high = mid - 1;
                }
            }
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        low, high = 0, len(nums) - 1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] == target:
                return mid
            if nums[low] <= nums[mid]:
                if nums[low] <= target < nums[mid]:
                    high = mid - 1
                else:
                    low = mid + 1
            else:
                if nums[mid] < target <= nums[high]:
                    low = mid + 1
                else:
                    high = mid - 1
        return -1`,
        typescript: `function search(nums: number[], target: number): number {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor(low + (high - low) / 2);
    if (nums[mid] === target) return mid;
    if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } else {
      if (nums[mid] < target && target <= nums[high]) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
  }
  return -1;
}`
      }
    }
  },

  'median-of-two-sorted-arrays': {
    statement: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).',
    examples: [
      { input: 'nums1 = [1,3], nums2 = [2]', output: '2.00000', explanation: 'merged array = [1,2,3] and median is 2.' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.50000', explanation: 'merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.' }
    ],
    constraints: [
      'nums1.length == m',
      'nums2.length == n',
      '0 <= m <= 1000',
      '0 <= n <= 1000',
      '1 <= m + n <= 2000',
      '-10^6 <= nums1[i], nums2[i] <= 10^6'
    ],
    optimalSolution: {
      intuition: 'Binary Search on Partition (Striver TakeUForward): Binary search for partition `cut1` in the smaller array such that the left half contains `(n1 + n2 + 1) / 2` elements. A valid partition satisfies `l1 <= r2` and `l2 <= r1`. The median is computed directly from boundary values.',
      steps: [
        '1. If `nums1.size() > nums2.size()`, swap arrays so `nums1` is the shorter array.',
        '2. `n1 = nums1.size(), n2 = nums2.size()`. Set `low = 0, high = n1`.',
        '3. While `low <= high`:',
        '   - `cut1 = (low + high) / 2`, `cut2 = (n1 + n2 + 1) / 2 - cut1`.',
        '   - `l1 = (cut1 == 0) ? INT_MIN : nums1[cut1 - 1]`.',
        '   - `l2 = (cut2 == 0) ? INT_MIN : nums2[cut2 - 1]`.',
        '   - `r1 = (cut1 == n1) ? INT_MAX : nums1[cut1]`.',
        '   - `r2 = (cut2 == n2) ? INT_MAX : nums2[cut2]`.',
        '   - If `l1 <= r2 && l2 <= r1`:',
        '       - If `(n1 + n2) % 2 == 1`: return `max(l1, l2)`.',
        '       - Else: return `(max(l1, l2) + min(r1, r2)) / 2.0`.',
        '   - Else if `l1 > r2`: `high = cut1 - 1`.',
        '   - Else: `low = cut1 + 1`.',
        '4. Return 0.0.'
      ],
      timeComplexity: 'O(log(min(M, N))) — Binary search on the shorter array.',
      spaceComplexity: 'O(1) — Constant extra space.',
      code: {
        cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        if (nums1.size() > nums2.size()) return findMedianSortedArrays(nums2, nums1);
        int n1 = nums1.size(), n2 = nums2.size();
        int low = 0, high = n1;
        
        while (low <= high) {
            int cut1 = (low + high) >> 1;
            int cut2 = (n1 + n2 + 1) / 2 - cut1;
            
            int l1 = (cut1 == 0) ? INT_MIN : nums1[cut1 - 1];
            int l2 = (cut2 == 0) ? INT_MIN : nums2[cut2 - 1];
            int r1 = (cut1 == n1) ? INT_MAX : nums1[cut1];
            int r2 = (cut2 == n2) ? INT_MAX : nums2[cut2];
            
            if (l1 <= r2 && l2 <= r1) {
                if ((n1 + n2) % 2 == 1) return max(l1, l2);
                return (max(l1, l2) + min(r1, r2)) / 2.0;
            } else if (l1 > r2) {
                high = cut1 - 1;
            } else {
                low = cut1 + 1;
            }
        }
        return 0.0;
    }
};`,
        java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
        int n1 = nums1.length, n2 = nums2.length;
        int low = 0, high = n1;
        
        while (low <= high) {
            int cut1 = (low + high) / 2;
            int cut2 = (n1 + n2 + 1) / 2 - cut1;
            
            int l1 = (cut1 == 0) ? Integer.MIN_VALUE : nums1[cut1 - 1];
            int l2 = (cut2 == 0) ? Integer.MIN_VALUE : nums2[cut2 - 1];
            int r1 = (cut1 == n1) ? Integer.MAX_VALUE : nums1[cut1];
            int r2 = (cut2 == n2) ? Integer.MAX_VALUE : nums2[cut2];
            
            if (l1 <= r2 && l2 <= r1) {
                if ((n1 + n2) % 2 == 1) return Math.max(l1, l2);
                return (Math.max(l1, l2) + Math.min(r1, r2)) / 2.0;
            } else if (l1 > r2) {
                high = cut1 - 1;
            } else {
                low = cut1 + 1;
            }
        }
        return 0.0;
    }
}`,
        python: `class Solution:
    def findMedianSortedArrays(self, nums1: list[int], nums2: list[int]) -> float:
        if len(nums1) > len(nums2):
            return self.findMedianSortedArrays(nums2, nums1)
            
        n1, n2 = len(nums1), len(nums2)
        low, high = 0, n1
        
        while low <= high:
            cut1 = (low + high) // 2
            cut2 = (n1 + n2 + 1) // 2 - cut1
            
            l1 = float('-inf') if cut1 == 0 else nums1[cut1 - 1]
            l2 = float('-inf') if cut2 == 0 else nums2[cut2 - 1]
            r1 = float('inf') if cut1 == n1 else nums1[cut1]
            r2 = float('inf') if cut2 == n2 else nums2[cut2]
            
            if l1 <= r2 and l2 <= r1:
                if (n1 + n2) % 2 == 1:
                    return float(max(l1, l2))
                return (max(l1, l2) + min(r1, r2)) / 2.0
            elif l1 > r2:
                high = cut1 - 1
            else:
                low = cut1 + 1
        return 0.0`,
        typescript: `function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
  const n1 = nums1.length, n2 = nums2.length;
  let low = 0, high = n1;
  
  while (low <= high) {
    const cut1 = Math.floor((low + high) / 2);
    const cut2 = Math.floor((n1 + n2 + 1) / 2) - cut1;
    
    const l1 = cut1 === 0 ? -Infinity : nums1[cut1 - 1];
    const l2 = cut2 === 0 ? -Infinity : nums2[cut2 - 1];
    const r1 = cut1 === n1 ? Infinity : nums1[cut1];
    const r2 = cut2 === n2 ? Infinity : nums2[cut2];
    
    if (l1 <= r2 && l2 <= r1) {
      if ((n1 + n2) % 2 === 1) return Math.max(l1, l2);
      return (Math.max(l1, l2) + Math.min(r1, r2)) / 2.0;
    } else if (l1 > r2) {
      high = cut1 - 1;
    } else {
      low = cut1 + 1;
    }
  }
  return 0.0;
}`
      }
    }
  }
};
