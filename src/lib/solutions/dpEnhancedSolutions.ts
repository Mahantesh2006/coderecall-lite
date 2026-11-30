import { StriverProblemData } from '../striverSolutionsLibrary';

export const DP_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'frog-jump': {
    step: 'Step 16.1',
    statement: 'A frog is on the 1st step of an `N` stairs staircase. The frog wants to reach the `N-th` stair. `height[i]` is the height of the `(i+1)-th` stair. If frog jumps from `i-th` to `j-th` stair, energy lost is `|height[i-1] - height[j-1]|`. Frog can jump either 1 or 2 steps. Find the minimum total energy.',
    examples: [
      { input: 'height = [10, 20, 30, 10]', output: '20', explanation: '10 -> 20 (cost 10) -> 10 (cost 10) = 20.' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: 'Space-Optimized Dynamic Programming',
      intuition: '`dp[i] = min(dp[i - 1] + |h[i] - h[i - 1]|, dp[i - 2] + |h[i] - h[i - 2]|)`. Only previous two values are needed.',
      steps: [
        '1. prev = 0, prev2 = 0.',
        '2. For i from 1 to n-1:',
        '   a. jumpOne = prev + abs(height[i] - height[i - 1]).',
        '   b. jumpTwo = (i > 1) ? prev2 + abs(height[i] - height[i - 2]) : INF.',
        '   c. curr = min(jumpOne, jumpTwo), prev2 = prev, prev = curr.',
        '3. Return prev.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int frogJump(int n, vector<int>& heights) {
    int prev = 0, prev2 = 0;
    for (int i = 1; i < n; i++) {
        int jumpOne = prev + abs(heights[i] - heights[i - 1]);
        int jumpTwo = INT_MAX;
        if (i > 1) jumpTwo = prev2 + abs(heights[i] - heights[i - 2]);
        int curr = min(jumpOne, jumpTwo);
        prev2 = prev;
        prev = curr;
    }
    return prev;
}`,
        java: `public class Solution {
    public static int frogJump(int n, int[] heights) {
        int prev = 0, prev2 = 0;
        for (int i = 1; i < n; i++) {
            int jumpOne = prev + Math.abs(heights[i] - heights[i - 1]);
            int jumpTwo = Integer.MAX_VALUE;
            if (i > 1) jumpTwo = prev2 + Math.abs(heights[i] - heights[i - 2]);
            int curr = Math.min(jumpOne, jumpTwo);
            prev2 = prev;
            prev = curr;
        }
        return prev;
    }
}`,
        python: `def frog_jump(n: int, heights: list[int]) -> int:
    prev, prev2 = 0, 0
    for i in range(1, n):
        jump_one = prev + abs(heights[i] - heights[i - 1])
        jump_two = prev2 + abs(heights[i] - heights[i - 2]) if i > 1 else float('inf')
        curr = min(jump_one, jump_two)
        prev2, prev = prev, curr
    return prev`,
        typescript: `function frogJump(n: number, heights: number[]): number {
    let prev = 0, prev2 = 0;
    for (let i = 1; i < n; i++) {
        const jumpOne = prev + Math.abs(heights[i] - heights[i - 1]);
        const jumpTwo = i > 1 ? prev2 + Math.abs(heights[i] - heights[i - 2]) : Infinity;
        const curr = Math.min(jumpOne, jumpTwo);
        prev2 = prev;
        prev = curr;
    }
    return prev;
}`
      }
    }
  },

  'frog-jump-with-k-distances': {
    step: 'Step 16.1',
    statement: 'The frog can jump up to `K` steps at a time (from 1 step up to `K` steps). Find the minimum total energy to reach the last step.',
    examples: [
      { input: 'heights = [10, 30, 40, 50, 20], k = 3', output: '30' }
    ],
    constraints: ['1 <= N <= 10^5', '1 <= K <= 100'],
    optimalSolution: {
      title: 'Tabulation DP over K Previous Steps',
      intuition: '`dp[i] = min(dp[i - j] + |h[i] - h[i - j]|)` for all `1 <= j <= K` where `i - j >= 0`.',
      steps: [
        '1. dp[0] = 0.',
        '2. For i from 1 to n-1: minCost = INF, for j from 1 to min(i, k): minCost = min(minCost, dp[i - j] + abs(heights[i] - heights[i - j])), dp[i] = minCost.',
        '3. Return dp[n - 1].'
      ],
      timeComplexity: 'O(N * K)',
      spaceComplexity: 'O(N) or O(K)',
      code: {
        cpp: `int frogJumpK(int n, int k, vector<int>& heights) {
    vector<int> dp(n, 0);
    dp[0] = 0;
    for (int i = 1; i < n; i++) {
        int minSteps = INT_MAX;
        for (int j = 1; j <= k; j++) {
            if (i - j >= 0) {
                int jump = dp[i - j] + abs(heights[i] - heights[i - j]);
                minSteps = min(minSteps, jump);
            }
        }
        dp[i] = minSteps;
    }
    return dp[n - 1];
}`,
        java: `public class Solution {
    public static int frogJumpK(int n, int k, int[] heights) {
        int[] dp = new int[n];
        dp[0] = 0;
        for (int i = 1; i < n; i++) {
            int minSteps = Integer.MAX_VALUE;
            for (int j = 1; j <= k; j++) {
                if (i - j >= 0) {
                    int jump = dp[i - j] + Math.abs(heights[i] - heights[i - j]);
                    minSteps = Math.min(minSteps, jump);
                }
            }
            dp[i] = minSteps;
        }
        return dp[n - 1];
    }
}`,
        python: `def frog_jump_k(n: int, k: int, heights: list[int]) -> int:
    dp = [0] * n
    for i in range(1, n):
        dp[i] = min(dp[i - j] + abs(heights[i] - heights[i - j]) for j in range(1, min(i, k) + 1))
    return dp[n - 1]`,
        typescript: `function frogJumpK(n: number, k: number, heights: number[]): number {
    const dp = new Array(n).fill(0);
    for (let i = 1; i < n; i++) {
        let minSteps = Infinity;
        for (let j = 1; j <= k && i - j >= 0; j++) {
            minSteps = Math.min(minSteps, dp[i - j] + Math.abs(heights[i] - heights[i - j]));
        }
        dp[i] = minSteps;
    }
    return dp[n - 1];
}`
      }
    }
  },

  'ninja-s-training': {
    step: 'Step 16.2',
    statement: 'A Ninja trains across `N` days with 3 activities per day (Running, Stealth, Fighting). The Ninja cannot perform the same activity on two consecutive days. Given an `N x 3` matrix `points`, find maximum points.',
    examples: [
      { input: 'points = [[10, 40, 70], [20, 50, 80], [30, 60, 90]]', output: '210', explanation: 'Day 1: 70 (task 2), Day 2: 50 (task 1), Day 3: 90 (task 2) = 210.' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: '2D DP with Space Optimization',
      intuition: '`prev[last]` stores the maximum points earned up to previous day given that task `last` (0, 1, 2, or 3 for none) was performed on that day.',
      steps: [
        '1. Initialize prev[4] with day 0 maximums.',
        '2. For day 1 to N-1: for last from 0 to 3: temp[last] = max over all task != last of (points[day][task] + prev[task]), prev = temp.',
        '3. Return prev[3].'
      ],
      timeComplexity: 'O(N * 4 * 3) = O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int ninjaTraining(int n, vector<vector<int>>& points) {
    vector<int> prev(4, 0);
    prev[0] = max(points[0][1], points[0][2]);
    prev[1] = max(points[0][0], points[0][2]);
    prev[2] = max(points[0][0], points[0][1]);
    prev[3] = max({points[0][0], points[0][1], points[0][2]});

    for (int day = 1; day < n; day++) {
        vector<int> temp(4, 0);
        for (int last = 0; last < 4; last++) {
            for (int task = 0; task < 3; task++) {
                if (task != last) {
                    temp[last] = max(temp[last], points[day][task] + prev[task]);
                }
            }
        }
        prev = temp;
    }
    return prev[3];
}`,
        java: `public class Solution {
    public static int ninjaTraining(int n, int[][] points) {
        int[] prev = new int[4];
        prev[0] = Math.max(points[0][1], points[0][2]);
        prev[1] = Math.max(points[0][0], points[0][2]);
        prev[2] = Math.max(points[0][0], points[0][1]);
        prev[3] = Math.max(points[0][0], Math.max(points[0][1], points[0][2]));

        for (int day = 1; day < n; day++) {
            int[] temp = new int[4];
            for (int last = 0; last < 4; last++) {
                for (int task = 0; task < 3; task++) {
                    if (task != last) {
                        temp[last] = Math.max(temp[last], points[day][task] + prev[task]);
                    }
                }
            }
            prev = temp;
        }
        return prev[3];
    }
}`,
        python: `def ninja_training(n: int, points: list[list[int]]) -> int:
    prev = [0] * 4
    prev[0] = max(points[0][1], points[0][2])
    prev[1] = max(points[0][0], points[0][2])
    prev[2] = max(points[0][0], points[0][1])
    prev[3] = max(points[0])

    for day in range(1, n):
        temp = [0] * 4
        for last in range(4):
            for task in range(3):
                if task != last:
                    temp[last] = max(temp[last], points[day][task] + prev[task])
        prev = temp
    return prev[3]`,
        typescript: `function ninjaTraining(n: number, points: number[][]): number {
    let prev = [
        Math.max(points[0][1], points[0][2]),
        Math.max(points[0][0], points[0][2]),
        Math.max(points[0][0], points[0][1]),
        Math.max(points[0][0], points[0][1], points[0][2])
    ];
    for (let day = 1; day < n; day++) {
        const temp = [0, 0, 0, 0];
        for (let last = 0; last < 4; last++) {
            for (let task = 0; task < 3; task++) {
                if (task !== last) {
                    temp[last] = Math.max(temp[last], points[day][task] + prev[task]);
                }
            }
        }
        prev = temp;
    }
    return prev[3];
}`
      }
    }
  },

  'subset-sum-equal-to-target-dp-14': {
    step: 'Step 16.3',
    statement: 'Given an array of positive integers `arr` and target `k`, return true if there exists a subset with sum equal to `k`.',
    examples: [
      { input: 'arr = [1, 2, 3, 4], k = 4', output: 'true', explanation: 'Subset [1, 3] or [4] sums to 4.' }
    ],
    constraints: ['1 <= arr.length <= 1000', '1 <= k <= 1000'],
    optimalSolution: {
      title: '0/1 Knapsack Boolean DP with 1D Array Optimization',
      intuition: '`dp[target]` is true if target sum can be formed using elements considered so far. Traverse target backwards to avoid reusing current element.',
      steps: [
        '1. dp array of size k + 1 filled with false, dp[0] = true.',
        '2. If arr[0] <= k: dp[arr[0]] = true.',
        '3. For each element num from index 1 to n-1: for target from k down to num: dp[target] = dp[target] || dp[target - num].',
        '4. Return dp[k].'
      ],
      timeComplexity: 'O(N * K)',
      spaceComplexity: 'O(K)',
      code: {
        cpp: `bool subsetSumToK(int n, int k, vector<int>& arr) {
    vector<bool> prev(k + 1, false);
    prev[0] = true;
    if (arr[0] <= k) prev[arr[0]] = true;

    for (int i = 1; i < n; i++) {
        vector<bool> curr(k + 1, false);
        curr[0] = true;
        for (int target = 1; target <= k; target++) {
            bool notTake = prev[target];
            bool take = (arr[i] <= target) ? prev[target - arr[i]] : false;
            curr[target] = take || notTake;
        }
        prev = curr;
    }
    return prev[k];
}`,
        java: `public class Solution {
    public static boolean subsetSumToK(int n, int k, int[] arr) {
        boolean[] prev = new boolean[k + 1];
        prev[0] = true;
        if (arr[0] <= k) prev[arr[0]] = true;

        for (int i = 1; i < n; i++) {
            boolean[] curr = new boolean[k + 1];
            curr[0] = true;
            for (int target = 1; target <= k; target++) {
                boolean notTake = prev[target];
                boolean take = (arr[i] <= target) ? prev[target - arr[i]] : false;
                curr[target] = take || notTake;
            }
            prev = curr;
        }
        return prev[k];
    }
}`,
        python: `def subset_sum_to_k(n: int, k: int, arr: list[int]) -> bool:
    dp = [False] * (k + 1)
    dp[0] = True
    if arr[0] <= k: dp[arr[0]] = True
    for i in range(1, n):
        for target in range(k, arr[i] - 1, -1):
            dp[target] = dp[target] or dp[target - arr[i]]
    return dp[k]`,
        typescript: `function subsetSumToK(n: number, k: number, arr: number[]): boolean {
    const dp = new Array(k + 1).fill(false);
    dp[0] = true;
    if (arr[0] <= k) dp[arr[0]] = true;
    for (let i = 1; i < n; i++) {
        for (let target = k; target >= arr[i]; target--) {
            dp[target] = dp[target] || dp[target - arr[i]];
        }
    }
    return dp[k];
}`
      }
    }
  },

  'longest-common-subsequence': {
    step: 'Step 16.4',
    statement: 'Given two strings `text1` and `text2`, return the length of their longest common subsequence (LCS).',
    examples: [
      { input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: 'The longest common subsequence is "ace".' }
    ],
    constraints: ['1 <= text1.length, text2.length <= 1000'],
    optimalSolution: {
      title: '2D DP with Space Optimization (Row-by-Row)',
      intuition: 'If `text1[i-1] == text2[j-1]`: `dp[i][j] = 1 + dp[i-1][j-1]`. Else: `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`.',
      steps: [
        '1. prev and curr arrays of size m + 1 initialized to 0.',
        '2. For i from 1 to n: for j from 1 to m: if text1[i-1] == text2[j-1] curr[j] = 1 + prev[j-1] else curr[j] = max(prev[j], curr[j-1]).',
        '3. prev = curr. Return prev[m].'
      ],
      timeComplexity: 'O(N * M)',
      spaceComplexity: 'O(M)',
      code: {
        cpp: `class Solution {
public:
    int longestCommonSubsequence(string text1, string text2) {
        int n = text1.size(), m = text2.size();
        vector<int> prev(m + 1, 0), curr(m + 1, 0);
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                if (text1[i - 1] == text2[j - 1]) {
                    curr[j] = 1 + prev[j - 1];
                } else {
                    curr[j] = max(prev[j], curr[j - 1]);
                }
            }
            prev = curr;
        }
        return prev[m];
    }
};`,
        java: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int n = text1.length(), m = text2.length();
        int[] prev = new int[m + 1], curr = new int[m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    curr[j] = 1 + prev[j - 1];
                } else {
                    curr[j] = Math.max(prev[j], curr[j - 1]);
                }
            }
            System.arraycopy(curr, 0, prev, 0, m + 1);
        }
        return prev[m];
    }
}`,
        python: `class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        n, m = len(text1), len(text2)
        prev = [0] * (m + 1)
        for i in range(1, n + 1):
            curr = [0] * (m + 1)
            for j in range(1, m + 1):
                if text1[i - 1] == text2[j - 1]:
                    curr[j] = 1 + prev[j - 1]
                else:
                    curr[j] = max(prev[j], curr[j - 1])
            prev = curr
        return prev[m]`,
        typescript: `function longestCommonSubsequence(text1: string, text2: string): number {
    const n = text1.length, m = text2.length;
    let prev = new Array(m + 1).fill(0);
    for (let i = 1; i <= n; i++) {
        const curr = new Array(m + 1).fill(0);
        for (let j = 1; j <= m; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                curr[j] = 1 + prev[j - 1];
            } else {
                curr[j] = Math.max(prev[j], curr[j - 1]);
            }
        }
        prev = curr;
    }
    return prev[m];
}`
      }
    }
  },

  'matrix-chain-multiplication': {
    step: 'Step 16.7',
    statement: 'Given a sequence of matrices `arr` where the `i-th` matrix has dimension `arr[i-1] x arr[i]`, find the minimum number of scalar multiplications needed to multiply the chain.',
    examples: [
      { input: 'arr = [10, 20, 30, 40, 50]', output: '38000', explanation: 'Optimal parenthesization minimizes total arithmetic multiplication operations.' }
    ],
    constraints: ['2 <= N <= 100', '1 <= arr[i] <= 500'],
    optimalSolution: {
      title: 'Partition DP (Interval DP over Subarrays)',
      intuition: '`dp[i][j]` is min cost to multiply matrices from `i` to `j`. Try all split points `k` from `i` to `j-1`: `cost = dp[i][k] + dp[k+1][j] + arr[i-1]*arr[k]*arr[j]`.',
      steps: [
        '1. Initialize dp[N][N] with 0.',
        '2. For length len from 2 to N-1:',
        '   a. For i from 1 to N - len: j = i + len - 1, dp[i][j] = INF.',
        '   b. For k from i to j-1: steps = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j], dp[i][j] = min(dp[i][j], steps).',
        '3. Return dp[1][N - 1].'
      ],
      timeComplexity: 'O(N^3)',
      spaceComplexity: 'O(N^2)',
      code: {
        cpp: `int matrixMultiplication(vector<int>& arr, int N) {
    vector<vector<int>> dp(N, vector<int>(N, 0));
    for (int i = N - 1; i >= 1; i--) {
        for (int j = i + 1; j < N; j++) {
            int mini = 1e9;
            for (int k = i; k < j; k++) {
                int steps = arr[i - 1] * arr[k] * arr[j] + dp[i][k] + dp[k + 1][j];
                mini = min(mini, steps);
            }
            dp[i][j] = mini;
        }
    }
    return dp[1][N - 1];
}`,
        java: `public class Solution {
    public static int matrixMultiplication(int[] arr, int N) {
        int[][] dp = new int[N][N];
        for (int i = N - 1; i >= 1; i--) {
            for (int j = i + 1; j < N; j++) {
                int mini = (int) 1e9;
                for (int k = i; k < j; k++) {
                    int steps = arr[i - 1] * arr[k] * arr[j] + dp[i][k] + dp[k + 1][j];
                    mini = Math.min(mini, steps);
                }
                dp[i][j] = mini;
            }
        }
        return dp[1][N - 1];
    }
}`,
        python: `def matrix_multiplication(arr: list[int], N: int) -> int:
    dp = [[0] * N for _ in range(N)]
    for i in range(N - 1, 0, -1):
        for j in range(i + 1, N):
            mini = float('inf')
            for k in range(i, j):
                steps = arr[i - 1] * arr[k] * arr[j] + dp[i][k] + dp[k + 1][j]
                mini = min(mini, steps)
            dp[i][j] = mini
    return dp[1][N - 1]`,
        typescript: `function matrixMultiplication(arr: number[], N: number): number {
    const dp: number[][] = Array.from({ length: N }, () => Array(N).fill(0));
    for (let i = N - 1; i >= 1; i--) {
        for (let j = i + 1; j < N; j++) {
            let mini = 1e9;
            for (let k = i; k < j; k++) {
                const steps = arr[i - 1] * arr[k] * arr[j] + dp[i][k] + dp[k + 1][j];
                mini = Math.min(mini, steps);
            }
            dp[i][j] = mini;
        }
    }
    return dp[1][N - 1];
}`
      }
    }
  }
};
