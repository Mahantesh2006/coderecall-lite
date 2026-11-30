import { StriverProblemData } from '../striverSolutionsLibrary';

export const DP_SOLUTIONS: Record<string, StriverProblemData> = {
  'climbing-stairs': {
    statement: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    examples: [
      { input: 'n = 2', output: '2', explanation: 'There are two ways: 1 step + 1 step, or 2 steps.' },
      { input: 'n = 3', output: '3', explanation: 'There are three ways: 1+1+1, 1+2, or 2+1.' }
    ],
    constraints: ['1 <= n <= 45'],
    bruteForce: {
      intuition: 'Recursion: From step n, you could have reached from step (n - 1) or step (n - 2). Total ways f(n) = f(n - 1) + f(n - 2) with base cases f(0) = 1, f(1) = 1.',
      steps: [
        '1. If n <= 1, return 1.',
        '2. Recursively return climbStairs(n - 1) + climbStairs(n - 2).'
      ],
      timeComplexity: 'O(2^N) — Exponential branch tree.',
      spaceComplexity: 'O(N) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 1) return 1;
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
};`,
        java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 1) return 1;
        return climbStairs(n - 1) + climbStairs(n - 2);
    }
}`,
        python: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 1:
            return 1
        return self.climbStairs(n - 1) + self.climbStairs(n - 2)`,
        typescript: `function climbStairs(n: number): number {
  if (n <= 1) return 1;
  return climbStairs(n - 1) + climbStairs(n - 2);
}`
      }
    },
    optimalSolution: {
      intuition: 'Space-Optimized DP (Fibonacci Sequence / Striver TakeUForward): We only need the previous two values `prev2 = 1` and `prev1 = 1`. In each iteration from 2 to n, `cur = prev1 + prev2`, then shift variables.',
      steps: [
        '1. Initialize `prev2 = 1, prev1 = 1`.',
        '2. For i from 2 to n: `cur = prev1 + prev2`, `prev2 = prev1`, `prev1 = cur`.',
        '3. Return `prev1`.'
      ],
      timeComplexity: 'O(N) — Single linear loop.',
      spaceComplexity: 'O(1) — Only 2 variables.',
      code: {
        cpp: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 1) return 1;
        int prev2 = 1, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
};`,
        java: `class Solution {
    public int climbStairs(int n) {
        if (n <= 1) return 1;
        int prev2 = 1, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
        python: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 1:
            return 1
        prev2, prev1 = 1, 1
        for _ in range(2, n + 1):
            cur = prev1 + prev2
            prev2, prev1 = prev1, cur
        return prev1`,
        typescript: `function climbStairs(n: number): number {
  if (n <= 1) return 1;
  let prev2 = 1, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`
      }
    }
  },

  'house-robber': {
    statement: 'You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Return the maximum amount of money you can rob tonight without alerting the police.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: '4', explanation: 'Rob house 1 (money = 1) and house 3 (money = 3). Total = 1 + 3 = 4.' },
      { input: 'nums = [2,7,9,3,1]', output: '12', explanation: 'Rob house 1 (2), house 3 (9), house 5 (1). Total = 2 + 9 + 1 = 12.' }
    ],
    constraints: [
      '1 <= nums.length <= 100',
      '0 <= nums[i] <= 400'
    ],
    optimalSolution: {
      intuition: 'Pick vs Non-Pick DP (Striver TakeUForward): At house i, either: 1. Pick house i: gain `nums[i] + dp[i - 2]`. 2. Do not pick house i: gain `dp[i - 1]`. State transition: `dp[i] = max(nums[i] + dp[i - 2], dp[i - 1])`. Space optimized to 2 variables.',
      steps: [
        '1. If n == 1 return nums[0].',
        '2. `prev2 = 0`, `prev1 = nums[0]`.',
        '3. For i from 1 to n - 1: `pick = nums[i] + prev2`, `notPick = prev1`, `cur = max(pick, notPick)`, `prev2 = prev1`, `prev1 = cur`.',
        '4. Return `prev1`.'
      ],
      timeComplexity: 'O(N) — Single loop through houses.',
      spaceComplexity: 'O(1) — Two state variables.',
      code: {
        cpp: `class Solution {
public:
    int rob(vector<int>& nums) {
        int n = nums.size();
        if (n == 0) return 0;
        int prev2 = 0, prev1 = nums[0];
        
        for (int i = 1; i < n; i++) {
            int pick = nums[i] + prev2;
            int notPick = prev1;
            int cur = max(pick, notPick);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
};`,
        java: `class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 0) return 0;
        int prev2 = 0, prev1 = nums[0];
        
        for (int i = 1; i < n; i++) {
            int pick = nums[i] + prev2;
            int notPick = prev1;
            int cur = Math.max(pick, notPick);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
        python: `class Solution:
    def rob(self, nums: list[int]) -> int:
        prev2, prev1 = 0, 0
        for num in nums:
            cur = max(num + prev2, prev1)
            prev2 = prev1
            prev1 = cur
        return prev1`,
        typescript: `function rob(nums: number[]): number {
  let prev2 = 0, prev1 = 0;
  for (const num of nums) {
    const cur = Math.max(num + prev2, prev1);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`
      }
    }
  },

  'coin-change': {
    statement: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.',
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
      { input: 'coins = [2], amount = 3', output: '-1' },
      { input: 'coins = [1], amount = 0', output: '0' }
    ],
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 2^31 - 1',
      '0 <= amount <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Unbounded Knapsack 1D DP: Let `dp[a]` be the minimum coins to make amount `a`. Initialize `dp[0] = 0` and all other entries to infinity. For each amount from 1 to `amount`, try every coin `c <= a`: `dp[a] = min(dp[a], 1 + dp[a - c])`.',
      steps: [
        '1. Initialize array `dp` of size `amount + 1` filled with `amount + 1`.',
        '2. `dp[0] = 0`.',
        '3. Loop `a` from 1 to `amount`:',
        '   - For each coin `c` in `coins`:',
        '       - If `a >= c`: `dp[a] = min(dp[a], 1 + dp[a - c])`.',
        '4. Return `dp[amount] > amount ? -1 : dp[amount]`.'
      ],
      timeComplexity: 'O(Amount * Coins.length) — DP state space.',
      spaceComplexity: 'O(Amount) — 1D DP table.',
      code: {
        cpp: `class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (a - c >= 0) {
                    dp[a] = min(dp[a], 1 + dp[a - c]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int max = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, max);
        dp[0] = 0;
        
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (a - c >= 0) {
                    dp[a] = Math.min(dp[a], 1 + dp[a - c]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
        python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        dp = [float('inf')] * (amount + 1)
        dp[0] = 0
        
        for a in range(1, amount + 1):
            for c in coins:
                if a - c >= 0:
                    dp[a] = min(dp[a], 1 + dp[a - c])
                    
        return dp[amount] if dp[amount] != float('inf') else -1`,
        typescript: `function coinChange(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a - c >= 0) {
        dp[a] = Math.min(dp[a], 1 + dp[a - c]);
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}`
      }
    }
  },

  'longest-increasing-subsequence': {
    statement: 'Given an integer array nums, return the length of the longest strictly increasing subsequence.',
    examples: [
      { input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', explanation: 'The longest increasing subsequence is [2,3,7,101], therefore the length is 4.' },
      { input: 'nums = [0,1,0,3,2,3]', output: '4' },
      { input: 'nums = [7,7,7,7,7,7,7]', output: '1' }
    ],
    constraints: [
      '1 <= nums.length <= 2500',
      '-10^4 <= nums[i] <= 10^4'
    ],
    betterApproach: {
      intuition: '1D DP: Let `dp[i]` be the length of LIS ending at index `i`. For each index `i`, check all `j < i`: if `nums[j] < nums[i]`, `dp[i] = max(dp[i], 1 + dp[j])`.',
      steps: [
        '1. Initialize `dp` array of size n filled with 1.',
        '2. Loop i from 0 to n - 1, loop j from 0 to i - 1.',
        '3. If nums[j] < nums[i], `dp[i] = max(dp[i], 1 + dp[j])`.',
        '4. Return max element in dp.'
      ],
      timeComplexity: 'O(N^2) — Nested loops.',
      spaceComplexity: 'O(N) — DP array.',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        int n = nums.size();
        vector<int> dp(n, 1);
        int maxi = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    dp[i] = max(dp[i], 1 + dp[j]);
                }
            }
            maxi = max(maxi, dp[i]);
        }
        return maxi;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public int lengthOfLIS(int[] nums) {
        int n = nums.length;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        int maxi = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    dp[i] = Math.max(dp[i], 1 + dp[j]);
                }
            }
            maxi = Math.max(maxi, dp[i]);
        }
        return maxi;
    }
}`,
        python: `class Solution:
    def lengthOfLIS(self, nums: list[int]) -> int:
        n = len(nums)
        dp = [1] * n
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i]:
                    dp[i] = max(dp[i], 1 + dp[j])
        return max(dp)`,
        typescript: `function lengthOfLIS(nums: number[]): number {
  const n = nums.length;
  const dp = new Array(n).fill(1);
  let maxi = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        dp[i] = Math.max(dp[i], 1 + dp[j]);
      }
    }
    maxi = Math.max(maxi, dp[i]);
  }
  return maxi;
}`
      }
    },
    optimalSolution: {
      intuition: 'Patience Sorting + Binary Search (Striver TakeUForward): Maintain an active tail array `temp`. For each `x` in `nums`, find the lower bound index `idx` of `x` in `temp` (first element >= x). If `idx == temp.size()`, append `x`. Otherwise, overwrite `temp[idx] = x`. The length of `temp` is the length of LIS.',
      steps: [
        '1. Initialize vector `temp`.',
        '2. For each number x in nums:',
        '   - Find iterator / index `it = lower_bound(temp.begin(), temp.end(), x)`.',
        '   - If `it == temp.end()`, push x to `temp`.',
        '   - Else overwrite `*it = x`.',
        '3. Return `temp.size()`.'
      ],
      timeComplexity: 'O(N log N) — Binary search per element.',
      spaceComplexity: 'O(N) — Auxiliary tail array.',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> temp;
        for (int x : nums) {
            auto it = lower_bound(temp.begin(), temp.end(), x);
            if (it == temp.end()) {
                temp.push_back(x);
            } else {
                *it = x;
            }
        }
        return temp.size();
    }
};`,
        java: `import java.util.*;

class Solution {
    public int lengthOfLIS(int[] nums) {
        List<Integer> temp = new ArrayList<>();
        for (int x : nums) {
            int idx = Collections.binarySearch(temp, x);
            if (idx < 0) idx = -(idx + 1);
            if (idx == temp.size()) {
                temp.add(x);
            } else {
                temp.set(idx, x);
            }
        }
        return temp.size();
    }
}`,
        python: `import bisect

class Solution:
    def lengthOfLIS(self, nums: list[int]) -> int:
        temp = []
        for x in nums:
            idx = bisect.bisect_left(temp, x)
            if idx == len(temp):
                temp.append(x)
            else:
                temp[idx] = x
        return len(temp)`,
        typescript: `function lengthOfLIS(nums: number[]): number {
  const temp: number[] = [];
  for (const x of nums) {
    let low = 0, high = temp.length - 1;
    let idx = temp.length;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (temp[mid] >= x) {
        idx = mid;
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
    if (idx === temp.length) {
      temp.push(x);
    } else {
      temp[idx] = x;
    }
  }
  return temp.length;
}`
      }
    }
  }
};
