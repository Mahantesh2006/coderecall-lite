import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

g7_defs = {
    # ---------------- DYNAMIC PROGRAMMING (30) ----------------
    20472: {
        "statement": "Dynamic Programming (DP) is an algorithmic optimization technique that solves complex problems by breaking them down into simpler subproblems, solving each subproblem once, and storing their solutions (memoization or tabulation) to avoid redundant recalculation.",
        "examples": [{"input": "Fibonacci sequence: fib(5)", "output": "5", "explanation": "fib(5) = fib(4) + fib(3) computed in O(N) by memoizing overlapping subproblems."}],
        "title": "Optimal Substructure and Overlapping Subproblems",
        "intuition": "Identify state transitions. Store computed states in a table to reduce exponential recursion O(2^N) to polynomial time O(N) or O(N^2).",
        "steps": ["1. Define DP state array dp[i].", "2. Establish recurrence relation from base cases.", "3. Fill table iteratively (bottom-up) or with memoization (top-down)."]
    },
    20474: {
        "statement": "Given a positive integer n, count the number of binary strings of length n that do not contain consecutive 1s.",
        "examples": [{"input": "n = 3", "output": "5", "explanation": "5 valid strings of length 3: \"000\", \"001\", \"010\", \"100\", \"101\"."}],
        "title": "Fibonacci State Transition DP",
        "intuition": "Let a[i] be strings ending in 0 (a[i] = a[i-1] + b[i-1]) and b[i] ending in 1 (b[i] = a[i-1]). Total equals Fibonacci(n + 2).",
        "steps": ["1. a[1] = 1 (ends with 0), b[1] = 1 (ends with 1).", "2. For i from 2 to n: a[i] = a[i-1] + b[i-1], b[i] = a[i-1].", "3. Return a[n] + b[n]."]
    },
    20475: {
        "statement": "You are given an integer array cost where cost[i] is the cost of ith step on a staircase. Once you pay the cost, you can either climb one or two steps. Return the minimum cost to reach the top of the floor, starting at index 0 or index 1.",
        "examples": [{"input": "cost = [10, 15, 20]", "output": "15", "explanation": "Start at index 1, pay 15 and climb two steps to the top."}],
        "title": "Min Cost Step Recurrence",
        "intuition": "dp[i] = cost[i] + min(dp[i-1], dp[i-2]). Minimum cost to reach top is min(dp[n-1], dp[n-2]).",
        "steps": ["1. dp[0] = cost[0], dp[1] = cost[1].", "2. For i from 2 to n-1: dp[i] = cost[i] + min(dp[i-1], dp[i-2]).", "3. Return min(dp[n-1], dp[n-2])."]
    },
    20478: {
        "statement": "Given an integer n denoting the length of a line segment and lengths p, q, and r, find the maximum number of segments you can cut the line into such that each segment has length p, q, or r.",
        "examples": [{"input": "n = 4, p = 2, q = 1, r = 1", "output": "4", "explanation": "Cut into 4 segments of length 1 each."}],
        "title": "Unbounded Coin-Change Max DP",
        "intuition": "dp[i] is max cuts for length i. dp[i] = 1 + max(dp[i - p], dp[i - q], dp[i - r]) for valid non-negative previous states.",
        "steps": ["1. dp array of size n + 1 initialized to -1, dp[0] = 0.", "2. For i from 1 to n: check if (i-p >= 0 and dp[i-p] != -1), etc.", "3. dp[i] = 1 + max of valid transitions.", "4. Return max(0, dp[n])."]
    },
    20480: {
        "statement": "A message containing letters from A-Z is being encoded to numbers using the mapping 'A' -> 1, 'B' -> 2, ... 'Z' -> 26. Given a string s containing only digits, return the number of ways to decode it.",
        "examples": [{"input": "s = \"12\"", "output": "2", "explanation": "Decoded as \"AB\" (1 2) or \"L\" (12)."}],
        "title": "1-Digit and 2-Digit Valid Transition DP",
        "intuition": "dp[i] is decodings for prefix of length i. Add dp[i-1] if single digit s[i-1] != '0'. Add dp[i-2] if two digits 10 <= s[i-2..i-1] <= 26.",
        "steps": ["1. dp[0] = 1, dp[1] = s[0] == '0' ? 0 : 1.", "2. For i from 2 to n: if s[i-1] != '0' dp[i] += dp[i-1].", "3. If 10 <= int(s[i-2..i-1]) <= 26: dp[i] += dp[i-2].", "4. Return dp[n]."]
    },
    20482: {
        "statement": "A Derangement is a permutation of n elements such that no element appears in its original position. Given n, find the total number of derangements of n elements modulo 10^9 + 7.",
        "examples": [{"input": "n = 3", "output": "2", "explanation": "For [1, 2, 3], derangements are [2, 3, 1] and [3, 1, 2]."}],
        "title": "Subproblem Derangement Recurrence",
        "intuition": "Element 1 can be placed in n - 1 positions. If swapped with element i, leaves D(n-2) derangements. Otherwise, leaves D(n-1) derangements: D(n) = (n - 1) * (D(n-1) + D(n-2)).",
        "steps": ["1. Base cases: D(1) = 0, D(2) = 1.", "2. For i from 3 to n: D(i) = (i - 1) * (D(i-1) + D(i-2)) % MOD.", "3. Return D(n)."]
    },
    20484: {
        "statement": "Given a cost matrix cost[][] and a destination (m, n), find the minimum cost to reach (m, n) from (0, 0). From cell (i, j), you can only move to (i+1, j), (i, j+1), or (i+1, j+1).",
        "examples": [{"input": "cost = [[1, 2, 3], [4, 8, 2], [1, 5, 3]], dest = (2, 2)", "output": "8", "explanation": "Path (0,0) -> (0,1) -> (1,2) -> (2,2) with cost 1 + 2 + 2 + 3 = 8."}],
        "title": "3-Directional Grid Minimum Cost DP",
        "intuition": "dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).",
        "steps": ["1. dp[0][0] = cost[0][0].", "2. Initialize first row and first column.", "3. Fill cells: dp[i][j] = cost[i][j] + min(top, left, diagonal).", "4. Return dp[m][n]."]
    },
    20487: {
        "statement": "Given two strings s and t, return the number of distinct subsequences of s which equals t modulo 10^9 + 7.",
        "examples": [{"input": "s = \"rabbbit\", t = \"rabbit\"", "output": "3", "explanation": "There are 3 ways to form \"rabbit\" from \"rabbbit\"."}],
        "title": "2D String Subsequence Matching DP",
        "intuition": "dp[i][j] is count of matches for s[0..i-1] and t[0..j-1]. If s[i-1] == t[j-1], dp[i][j] = dp[i-1][j-1] + dp[i-1][j]; else dp[i][j] = dp[i-1][j].",
        "steps": ["1. dp[i][0] = 1 for all i.", "2. For i from 1 to m: for j from 1 to n: if s[i-1] == t[j-1] dp[i][j] = dp[i-1][j-1] + dp[i-1][j] else dp[i][j] = dp[i-1][j].", "3. Return dp[m][n]."]
    },
    20488: {
        "statement": "Given an m x n binary matrix filled with 0s and 1s, find the largest square submatrix containing only 1s and return its area.",
        "examples": [{"input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]", "output": "4", "explanation": "Maximum square of size 2x2 has area 4."}],
        "title": "2D Min-Neighbor Square Extension DP",
        "intuition": "dp[i][j] is side length of max square with bottom-right corner at (i, j). If cell is '1', dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).",
        "steps": ["1. Initialize dp matrix with 0.", "2. If matrix[i][j] == '1': dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).", "3. Track max side length; return max_side * max_side."]
    },
    20489: {
        "statement": "Given an integer array nums, return true if the array can be partitioned into two subsets such that the sum of elements in both subsets is equal.",
        "examples": [{"input": "nums = [1, 5, 11, 5]", "output": "true", "explanation": "[1, 5, 5] and [11] both sum to 11."}],
        "title": "Subset Sum Target Half DP",
        "intuition": "If total sum is odd, impossible. Otherwise target = sum / 2. Problem reduces to finding if a subset with sum target exists.",
        "steps": ["1. total = sum(nums). If total % 2 != 0 return false.", "2. target = total / 2.", "3. dp[j] = dp[j] || dp[j - num] for j from target down to num.", "4. Return dp[target]."]
    },
    20490: {
        "statement": "Given an array of positive integers arr and an integer sum, determine if there is a subset of the given array with sum equal to given sum.",
        "examples": [{"input": "arr = [3, 34, 4, 12, 5, 2], sum = 9", "output": "true", "explanation": "Subset [4, 5] sums to 9."}],
        "title": "0/1 Knapsack Boolean Feasibility DP",
        "intuition": "dp[j] indicates whether sum j can be formed. For each element num, update dp[j] = dp[j] || dp[j - num] backward from sum to num.",
        "steps": ["1. dp boolean array of size sum + 1, dp[0] = true.", "2. For num in arr: for j from sum down to num: dp[j] = dp[j] || dp[j - num].", "3. Return dp[sum]."]
    },
    20491: {
        "statement": "Given an array arr of non-negative integers and an integer target, count the number of subsets with sum equal to target modulo 10^9 + 7.",
        "examples": [{"input": "arr = [1, 2, 3, 3], target = 6", "output": "3", "explanation": "Subsets [1, 2, 3], [1, 2, 3], and [3, 3] sum to 6."}],
        "title": "Subset Sum Frequency DP",
        "intuition": "dp[j] is number of subsets summing to j. For each num, dp[j] = (dp[j] + dp[j - num]) % MOD.",
        "steps": ["1. dp[0] = 1.", "2. For num in arr: for j from target down to num: dp[j] = (dp[j] + dp[j - num]) % MOD.", "3. Return dp[target]."]
    },
    20493: {
        "statement": "Given weights and values of n items, put these items in a knapsack of capacity W to get the maximum total value in the knapsack. Each item can be taken at most once (0/1 Knapsack).",
        "examples": [{"input": "W = 4, val = [1, 2, 3], wt = [4, 5, 1]", "output": "3", "explanation": "Take item 3 (wt 1, val 3)."}],
        "title": "Classic 0/1 Knapsack Dynamic Programming",
        "intuition": "dp[w] = max value with capacity w. For each item (weight, val), update dp[w] = max(dp[w], dp[w - weight] + val) in reverse direction.",
        "steps": ["1. dp array of size W + 1 initialized to 0.", "2. For each item (wt, val): for w from W down to wt: dp[w] = max(dp[w], dp[w - wt] + val).", "3. Return dp[W]."]
    },
    20495: {
        "statement": "Given a rod of length n inches and an array of prices that contains prices of all pieces of size smaller than n, find the maximum value obtainable by cutting up the rod and selling the pieces.",
        "examples": [{"input": "price = [1, 5, 8, 9, 10, 17, 17, 20], n = 8", "output": "22", "explanation": "Cut into two pieces of length 2 and 6 (cost 5 + 17 = 22)."}],
        "title": "Unbounded Knapsack Rod Cutting DP",
        "intuition": "dp[i] is max profit for rod length i. dp[i] = max(price[j - 1] + dp[i - j]) for all cut lengths j from 1 to i.",
        "steps": ["1. dp array of size n + 1 initialized to 0.", "2. For i from 1 to n: for j from 1 to i: dp[i] = max(dp[i], price[j-1] + dp[i - j]).", "3. Return dp[n]."]
    },
    20496: {
        "statement": "You are given an m x n integer array grid. There is a robot initially at the top-left corner (grid[0][0]). An obstacle is marked as 1 and an open space as 0. Return the number of possible unique paths to the bottom-right corner.",
        "examples": [{"input": "grid = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]", "output": "2", "explanation": "There are 2 unique paths avoiding the obstacle at center."}],
        "title": "Grid Paths with Obstacle Pruning DP",
        "intuition": "dp[i][j] is unique paths to (i, j). If cell is an obstacle, dp[i][j] = 0; otherwise dp[i][j] = dp[i-1][j] + dp[i][j-1].",
        "steps": ["1. If start or end is 1, return 0.", "2. dp[0][0] = 1.", "3. For each cell: if grid[i][j] == 1 dp[i][j] = 0 else dp[i][j] = (i>0?dp[i-1][j]:0) + (j>0?dp[i][j-1]:0).", "4. Return dp[m-1][n-1]."]
    },
    20497: {
        "statement": "Given an n x m matrix of integers, find the maximum path sum in matrix starting from any cell in the first row and ending at any cell in the last row, moving down, down-left, or down-right.",
        "examples": [{"input": "mat = [[1, 2, 3], [9, 8, 7], [4, 5, 6]]", "output": "17", "explanation": "Path 3 -> 8 -> 6 has max sum 17."}],
        "title": "Downward Max Path DP",
        "intuition": "dp[i][j] = mat[i][j] + max(dp[i-1][j-1], dp[i-1][j], dp[i-1][j+1]). Answer is max of last row.",
        "steps": ["1. Copy first row into dp.", "2. For each row from 1 to n-1: dp[i][j] = mat[i][j] + max(top-left, top, top-right).", "3. Return max element in dp[n-1]."]
    },
    20498: {
        "statement": "Given an m x n integers matrix, return the length of the longest increasing path in matrix. From each cell, you can move in four directions: up, down, left, or right.",
        "examples": [{"input": "matrix = [[9, 9, 4], [6, 6, 8], [2, 1, 1]]", "output": "4", "explanation": "The longest increasing path is [1, 2, 6, 9], length 4."}],
        "title": "DFS with Memoization on DAG",
        "intuition": "Because the path must strictly increase, no cycles are possible (it forms a DAG). Memoize the longest path starting from each cell.",
        "steps": ["1. memo[r][c] initialized to 0.", "2. dfs(r, c): if memo[r][c] != 0 return memo[r][c].", "3. Explore 4 neighbors: if matrix[nr][nc] > matrix[r][c], path = 1 + dfs(nr, nc).", "4. memo[r][c] = max(paths); return memo[r][c]."]
    },
    20504: {
        "statement": "You are given an array prices where prices[i] is the price of a given stock on the ith day. Find the maximum profit you can achieve with unlimited transactions, with the condition that after you sell your stock, you cannot buy stock on the next day (cooldown 1 day).",
        "examples": [{"input": "prices = [1, 2, 3, 0, 2]", "output": "3", "explanation": "Transactions: buy, sell, cooldown, buy, sell (profit = 1 + 2 = 3)."}],
        "title": "State Machine DP (Hold, Sold, Rest)",
        "intuition": "Maintain three states: hold (bought stock), sold (just sold today), and rest (cooldown/empty).",
        "steps": ["1. hold = -prices[0], sold = 0, rest = 0.", "2. For price in prices[1:]:", "3. prev_hold = hold; hold = max(hold, rest - price); rest = max(rest, sold); sold = prev_hold + price.", "4. Return max(sold, rest)."]
    },
    20505: {
        "statement": "Given stock prices for n days, find the maximum profit you can achieve with at most two transactions. You may not engage in multiple transactions simultaneously.",
        "examples": [{"input": "prices = [3, 3, 5, 0, 0, 3, 1, 4]", "output": "6", "explanation": "Buy day 4 (0), sell day 6 (3), buy day 7 (1), sell day 8 (4). Total = 3 + 3 = 6."}],
        "title": "Two-Transaction Finite States DP",
        "intuition": "Track 4 variables: buy1 (max profit after 1st buy), sell1 (after 1st sell), buy2 (after 2nd buy), and sell2 (after 2nd sell).",
        "steps": ["1. buy1 = -prices[0], sell1 = 0, buy2 = -prices[0], sell2 = 0.", "2. For p in prices: buy1 = max(buy1, -p); sell1 = max(sell1, buy1 + p); buy2 = max(buy2, sell1 - p); sell2 = max(sell2, buy2 + p).", "3. Return sell2."]
    },
    20506: {
        "statement": "You are given an integer array prices and an integer k. Find the maximum profit you can achieve with at most k transactions.",
        "examples": [{"input": "k = 2, prices = [2, 4, 1]", "output": "2", "explanation": "Buy day 1 (2), sell day 2 (4). Profit = 2."}],
        "title": "K-Transaction State Array DP",
        "intuition": "dp[t][d] is max profit with at most t transactions up to day d. Maintain max_diff = max(max_diff, dp[t-1][d] - prices[d]).",
        "steps": ["1. If 2*k >= n, sum all positive price differences.", "2. buy = [-inf]*k, sell = [0]*k.", "3. For p in prices: for t in range(k): buy[t] = max(buy[t], (sell[t-1] if t>0 else 0) - p); sell[t] = max(sell[t], buy[t] + p).", "4. Return sell[k-1]."]
    },
    20507: {
        "statement": "You are given an array prices where prices[i] is the price of a stock on day i, and an integer fee representing a transaction fee. Find the maximum profit with unlimited transactions paying fee once per complete transaction.",
        "examples": [{"input": "prices = [1, 3, 2, 8, 4, 9], fee = 2", "output": "8", "explanation": "Buy 1, sell 8 (profit 8-1-2 = 5); buy 4, sell 9 (profit 9-4-2 = 3). Total = 8."}],
        "title": "Hold and Cash State DP with Fee",
        "intuition": "hold = max(hold, cash - price). cash = max(cash, hold + price - fee).",
        "steps": ["1. hold = -prices[0], cash = 0.", "2. For p in prices[1:]: hold = max(hold, cash - p); cash = max(cash, hold + p - fee).", "3. Return cash."]
    },
    20509: {
        "statement": "Given an integer array nums, return the number of longest increasing subsequences.",
        "examples": [{"input": "nums = [1, 3, 5, 4, 7]", "output": "2", "explanation": "The two LIS are [1, 3, 4, 7] and [1, 3, 5, 7]."}],
        "title": "Dual DP Array (Length and Count)",
        "intuition": "Maintain len[i] (length of LIS ending at i) and count[i] (number of LIS of that length ending at i).",
        "steps": ["1. len = [1]*n, count = [1]*n.", "2. For i from 0 to n-1: for j from 0 to i-1: if nums[j] < nums[i]:", "3. If len[j] + 1 > len[i]: len[i] = len[j] + 1, count[i] = count[j]; else if len[j] + 1 == len[i]: count[i] += count[j].", "4. Sum counts for all i with len[i] == max_len."]
    },
    20510: {
        "statement": "Given an array of integers arr, find the length of the longest bitonic subsequence. A bitonic sequence first strictly increases, then strictly decreases.",
        "examples": [{"input": "arr = [1, 2, 5, 3, 2]", "output": "5", "explanation": "The entire array is bitonic (increases 1->2->5, decreases 5->3->2)."}],
        "title": "LIS Forward and Backward Combined",
        "intuition": "Compute LIS from left to right (lis[i]) and LDS from right to left (lds[i]). The max bitonic length is max(lis[i] + lds[i] - 1).",
        "steps": ["1. Compute lis[i] for all i.", "2. Compute lds[i] from right to left.", "3. Return max(lis[i] + lds[i] - 1)."]
    },
    20511: {
        "statement": "Given a set of distinct positive integers nums, return the largest subset answer such that every pair (answer[i], answer[j]) of elements in this subset satisfies answer[i] % answer[j] == 0 or answer[j] % answer[i] == 0.",
        "examples": [{"input": "nums = [1, 2, 3]", "output": "[1, 2] (or [1, 3])", "explanation": "In [1, 2], 2 % 1 == 0."}],
        "title": "Divisibility Chain LIS Variant",
        "intuition": "Sort nums. If nums[i] % nums[j] == 0, then nums[i] can extend any valid subset ending at nums[j]. Reconstruct subset using parent pointers.",
        "steps": ["1. Sort nums.", "2. dp[i] = 1 + max(dp[j]) for j < i where nums[i] % nums[j] == 0; parent[i] tracks predecessor.", "3. Trace back from index with max dp value."]
    },
    20513: {
        "statement": "You are given a 2D array of integers envelopes where envelopes[i] = [wi, hi] represents the width and height of an envelope. Return the maximum number of envelopes you can Russian doll (put inside one another).",
        "examples": [{"input": "envelopes = [[5, 4], [6, 4], [6, 7], [2, 3]]", "output": "3", "explanation": "[2, 3] => [5, 4] => [6, 7]."}],
        "title": "Width Sort Ascending, Height Descending LIS",
        "intuition": "Sort envelopes by width ascending; on width tie, sort height descending. Then find LIS on heights in O(N log N) using patience sorting.",
        "steps": ["1. Sort envelopes: w ascending, h descending on ties.", "2. Extract heights.", "3. Find LIS on heights using binary search lower_bound."]
    },
    20515: {
        "statement": "Given a wooden stick of length n and an array cuts where cuts[i] denotes a position you should perform a cut at, find the minimum total cost of the cuts. The cost of one cut is the length of the stick being cut.",
        "examples": [{"input": "n = 7, cuts = [1, 3, 4, 5]", "output": "16", "explanation": "Optimal order of cuts gives minimum cost 16."}],
        "title": "Interval Dynamic Programming (Matrix Chain Style)",
        "intuition": "Add 0 and n to cuts and sort. dp[i][j] = (cuts[j] - cuts[i]) + min(dp[i][k] + dp[k][j]) for all k between i and j.",
        "steps": ["1. cuts = [0] + sorted(cuts) + [n].", "2. dp[i][j] initialized to 0.", "3. For len from 2 to m: for i from 0 to m - len: j = i + len; dp[i][j] = cost + min(dp[i][k] + dp[k][j]).", "4. Return dp[0][m-1]."]
    },
    20517: {
        "statement": "Given a boolean expression with symbols 'T', 'F' and operators '&', '|', '^', count the number of ways we can parenthesize the expression so that the value of expression evaluates to true.",
        "examples": [{"input": "symbols = \"T|T&F^T\"", "output": "4", "explanation": "4 distinct parenthesizations evaluate to true."}],
        "title": "Interval DP with True and False Counts",
        "intuition": "Maintain T[i][j] and F[i][j] for number of ways subexpression i..j evaluates to True or False. Split at every operator k and apply truth tables.",
        "steps": ["1. T[i][i] = 1 if symbol is 'T' else 0; F[i][i] = 1 if 'F' else 0.", "2. For length from 2 to n: iterate i and j, split at operator k.", "3. Combine T and F counts based on operator (&, |, ^).", "4. Return T[0][n-1]."]
    },
    20518: {
        "statement": "Given an integer array arr, partition the array into contiguous subarrays of length at most k. After partitioning, each subarray has their values changed to become the maximum value of that subarray. Return the largest sum of the given array after partitioning.",
        "examples": [{"input": "arr = [1, 15, 7, 9, 2, 5, 10], k = 3", "output": "84", "explanation": "[15, 15, 15, 9, 10, 10, 10] sums to 84."}],
        "title": "1D Linear DP with Window Max",
        "intuition": "dp[i] is max sum for prefix arr[0..i-1]. Try all partition sizes len from 1 to k ending at i: dp[i] = max(dp[i], dp[i - len] + max_val * len).",
        "steps": ["1. dp array of size n + 1 initialized to 0.", "2. For i from 1 to n: track cur_max for window len from 1 to min(i, k).", "3. dp[i] = max(dp[i], dp[i - len] + cur_max * len).", "4. Return dp[n]."]
    },
    20519: {
        "statement": "You are given k identical eggs and you have access to a building with n floors. Find the minimum number of attempts you need in the worst case to determine the critical floor f below which eggs do not break.",
        "examples": [{"input": "k = 2, n = 6", "output": "3", "explanation": "Drop egg 1 at floor 3, then 2, etc. (3 attempts)."}],
        "title": "Egg Drop DP with Binary Search Optimization",
        "intuition": "dp(k, n) = 1 + min(max(dp(k - 1, x - 1), dp(k, n - x))) for floor x from 1 to n. Optimize floor search using binary search in O(k * n log n).",
        "steps": ["1. If n == 0 or n == 1 return n; if k == 1 return n.", "2. Binary search for optimal floor x where break_cost == no_break_cost.", "3. Memoize states (k, n)."]
    },
    20520: {
        "statement": "You are given an array of scores arr of even length. Two players take turns picking either the first or the last element of the array. The chosen value is added to that player's score. Return the maximum possible score Player 1 can guarantee.",
        "examples": [{"input": "arr = [8, 15, 3, 7]", "output": "22", "explanation": "Player 1 picks 7, Player 2 picks 8, Player 1 picks 15. Total = 7 + 15 = 22."}],
        "title": "Minimax Interval Game DP",
        "intuition": "If Player 1 picks arr[i], Player 2 leaves min(dp[i+2][j], dp[i+1][j-1]). If Player 1 picks arr[j], Player 2 leaves min(dp[i+1][j-1], dp[i][j-2]).",
        "steps": ["1. dp[i][j] is max score for sub-array i..j.", "2. dp[i][j] = max(arr[i] + min(dp[i+2][j], dp[i+1][j-1]), arr[j] + min(dp[i+1][j-1], dp[i][j-2])).", "3. Return dp[0][n-1]."]
    },

    # ---------------- TRIE (8) ----------------
    20527: {
        "statement": "A Trie (Prefix Tree) is a tree-like data structure used to store and retrieve keys in a dataset of strings. Implement insert(word), search(word), and startsWith(prefix) in O(L) time where L is word length.",
        "examples": [{"input": "insert(\"apple\"), search(\"apple\"), search(\"app\"), startsWith(\"app\")", "output": "search(\"apple\") -> true, search(\"app\") -> false, startsWith(\"app\") -> true", "explanation": "Standard Trie operations."}],
        "title": "Trie Prefix Tree Implementation",
        "intuition": "Each node contains an array of 26 child pointers and an isEndOfWord flag. Characters determine child branches.",
        "steps": ["1. Node has children[26] and isEnd flag.", "2. insert: traverse/create nodes, set isEnd on last node.", "3. search: traverse nodes; return true if path exists and isEnd is set.", "4. startsWith: traverse nodes; return true if path exists."]
    },
    20529: {
        "statement": "Given a string s of length n, find the total count of distinct substrings of s using a Trie.",
        "examples": [{"input": "s = \"ababa\"", "output": "10", "explanation": "Distinct substrings are \"a\", \"b\", \"ab\", \"ba\", \"aba\", \"bab\", \"abab\", \"baba\", \"ababa\", \"\" (10 total)."}],
        "title": "Trie Node Insertion Counter",
        "intuition": "Every distinct substring corresponds to a unique node in a Trie created by inserting all suffixes of s. The count of distinct substrings equals total nodes created.",
        "steps": ["1. Initialize root.", "2. For each suffix s[i..n-1]: insert into Trie; increment count whenever a new node is allocated.", "3. Return total node count."]
    },
    20530: {
        "statement": "Given a binary matrix of size m x n consisting of only 0s and 1s, find all duplicate rows and return their row indices in 0-based order.",
        "examples": [{"input": "mat = [[1, 0, 0], [1, 0, 0], [0, 0, 0], [1, 0, 0]]", "output": "[1, 3]", "explanation": "Rows 1 and 3 are duplicates of row 0."}],
        "title": "Binary Trie Row Insertion",
        "intuition": "Insert each row as a binary string into a 2-child Trie. If a row reaches an already existing end-of-row node, it is a duplicate.",
        "steps": ["1. Binary Trie has children[2] (0 and 1).", "2. For each row: traverse/insert row into Trie.", "3. If row path already marked isEnd: record row index as duplicate; else mark isEnd."]
    },
    20531: {
        "statement": "Given an integer array nums, return the maximum result of nums[i] XOR nums[j], where 0 <= i <= j < n, in O(N) time.",
        "examples": [{"input": "nums = [3, 10, 5, 25, 2, 8]", "output": "28", "explanation": "Maximum result is 5 ^ 25 = 28."}],
        "title": "Bitwise Trie Opposite Bit Greedy Traversal",
        "intuition": "Insert binary representation of each number into a 0/1 Trie. For each number, greedily branch to the opposite bit (1 - bit) to maximize XOR contribution.",
        "steps": ["1. Insert all 32-bit integers into binary Trie.", "2. For each x: traverse Trie from MSB down to 0, greedily choosing opposite bit if child exists.", "3. Accumulate and track max XOR."]
    },
    20532: {
        "statement": "You are given an array nums of non-negative integers and an array queries where queries[i] = [xi, mi]. The answer to the ith query is the maximum bitwise XOR value of xi with any element of nums that does not exceed mi. Return -1 if no such element exists.",
        "examples": [{"input": "nums = [0, 1, 2, 3, 4], queries = [[3, 1], [1, 3], [5, 6]]", "output": "[3, 3, 7]", "explanation": "Evaluated offline with elements <= mi."}],
        "title": "Offline Sorted Queries with Bitwise Trie",
        "intuition": "Sort nums ascending. Sort queries by mi ascending. Incrementally insert elements <= mi into Trie, then query max XOR with xi.",
        "steps": ["1. Sort nums and sort queries by threshold mi (preserving query indices).", "2. For each query: insert all nums <= mi into Trie.", "3. If Trie is empty return -1; else query max XOR with xi."]
    },
    20533: {
        "statement": "Given an array of integers arr and an integer k, count the number of pairs (i, j) with i < j such that (arr[i] ^ arr[j]) < k.",
        "examples": [{"input": "arr = [4, 1, 2], k = 3", "output": "2", "explanation": "(4^1)=5, (4^2)=6, (1^2)=3 (pairs with XOR < 3)."}],
        "title": "Trie Subtree Size Bit Branching",
        "intuition": "Maintain count of numbers in each Trie subtree. When inspecting bits of k, if bit of k is 1, all numbers matching arr[i]'s bit yield XOR 0 < 1 (add entire subtree size).",
        "steps": ["1. For each number: count pairs with XOR < k using Trie.", "2. If k's bit is 1: add count of branch with same bit; branch to opposite bit.", "3. Insert number into Trie."]
    },
    20534: {
        "statement": "Design a search suggestions system. Given an array of strings products and a search word, return a list of lists of the top three lexicographically smallest product words with each typed prefix of searchWord.",
        "examples": [{"input": "products = [\"mobile\",\"mouse\",\"moneypot\",\"monitor\",\"mousepad\"], searchWord = \"mouse\"", "output": "[[\"mobile\",\"moneypot\",\"monitor\"], [\"mobile\",\"moneypot\",\"monitor\"], [\"mouse\",\"mousepad\"], [\"mouse\",\"mousepad\"], [\"mouse\",\"mousepad\"]]", "explanation": "Top 3 suggestions shown at each typed character."}],
        "title": "Sorted Products Trie Prefix Storage",
        "intuition": "Sort products lexicographically. In each Trie node along a word's path, store at most 3 product indices.",
        "steps": ["1. Sort products lexicographically.", "2. Insert each product into Trie, adding product to node's suggestion list (up to 3 items).", "3. For each char of searchWord: traverse to child and append its suggestions list."]
    },
    20535: {
        "statement": "Given a list of unique words, return all pairs of distinct indices (i, j) in the given list, so that the concatenation of the two words words[i] + words[j] is a palindrome.",
        "examples": [{"input": "words = [\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]", "output": "[[0, 1], [1, 0], [3, 2], [2, 4]]", "explanation": "\"abcd\" + \"dcba\" = \"abcddcba\" is a palindrome."}],
        "title": "Reversed Word Trie with Palindrome Suffix Checks",
        "intuition": "Insert reversed words into a Trie. Match prefix of word in Trie; if remaining part of word or Trie branch is a palindrome, a palindrome pair is formed.",
        "steps": ["1. Insert reversed words into Trie, storing word index and list of indices where suffix is a palindrome.", "2. For each word: search Trie matching characters.", "3. Check palindrome conditions and collect index pairs."]
    },

    # ---------------- STRING MATCHING (9) ----------------
    20536: {
        "statement": "Given two strings s1 and s2, determine if s2 is a substring of s1. If yes, return the index of the first occurrence of s2 in s1, else return -1.",
        "examples": [{"input": "s1 = \"GeeksForGeeks\", s2 = \"For\"", "output": "5", "explanation": "\"For\" starts at index 5 in \"GeeksForGeeks\"."}],
        "title": "Substring Pattern Matching Fundamentals",
        "intuition": "Compare characters sequentially or use linear pattern matching algorithms (KMP / Rabin-Karp) in O(N + M) time.",
        "steps": ["1. If s2 is empty, return 0.", "2. Loop i from 0 to n - m: check if s1[i..i+m-1] == s2.", "3. Return i if match, else -1."]
    },
    20537: {
        "statement": "Given a text string txt and a pattern string pat, find all occurrences of pat in txt using the Rabin-Karp algorithm with rolling hash.",
        "examples": [{"input": "txt = \"GEEKS FOR GEEKS\", pat = \"GEEK\"", "output": "[0, 10]", "explanation": "Pattern found at index 0 and index 10."}],
        "title": "Rabin-Karp Rolling Hash Matching",
        "intuition": "Compute polynomial rolling hash of pat and sliding window of txt. When hash values match, verify characters to handle hash collisions.",
        "steps": ["1. Compute hash of pat and first window of txt.", "2. Slide window: update hash in O(1) by removing outgoing char and adding incoming char.", "3. On hash match, verify exact characters."]
    },
    20538: {
        "statement": "Given a text string txt and a pattern pat, find all occurrences of pat in txt using the Knuth-Morris-Pratt (KMP) algorithm in O(N + M) time.",
        "examples": [{"input": "txt = \"AABAACAADAABAABA\", pat = \"AABA\"", "output": "[0, 9, 12]", "explanation": "\"AABA\" appears at indices 0, 9, and 12."}],
        "title": "Knuth-Morris-Pratt (KMP) LPS Array",
        "intuition": "Precompute the Longest Prefix Suffix (LPS) array for pat. On mismatch, use LPS to skip redundant character comparisons without backtracking text pointer.",
        "steps": ["1. Compute LPS array for pat in O(M).", "2. i = 0 (txt), j = 0 (pat).", "3. If chars match: i++, j++. If j == M: match found, j = lps[j-1].", "4. On mismatch: if j > 0 j = lps[j-1] else i++."]
    },
    20539: {
        "statement": "Given a text string txt and pattern pat, find all occurrences of pat in txt in linear time O(N + M) using the Z-Algorithm.",
        "examples": [{"input": "txt = \"baabaa\", pat = \"aab\"", "output": "[1]", "explanation": "\"aab\" occurs at index 1."}],
        "title": "Z-Algorithm Linear Z-Box Matching",
        "intuition": "Construct combined string S = pat + '$' + txt. Compute Z-array where Z[i] is the length of the longest common prefix between S and suffix starting at i.",
        "steps": ["1. S = pat + '$' + txt.", "2. Compute Z-array maintaining [L, R] window.", "3. For each index in txt part: if Z[i] == pat.length, pattern occurrence found."]
    },
    20540: {
        "statement": "Given a string s, find the length of the longest proper prefix of s that is also a suffix of s. Note that the prefix and suffix cannot be the entire string.",
        "examples": [{"input": "s = \"abab\"", "output": "2", "explanation": "\"ab\" is both a prefix and a suffix of \"abab\"."}],
        "title": "LPS Precomputation Array",
        "intuition": "Compute the KMP Longest Proper Prefix which is also Suffix (LPS) array. The last value lps[n-1] is the required answer.",
        "steps": ["1. lps[0] = 0, len = 0, i = 1.", "2. While i < n: if s[i] == s[len]: len++; lps[i] = len; i++;", "3. Else: if len > 0 len = lps[len - 1] else lps[i] = 0, i++.", "4. Return lps[n-1]."]
    },
    20541: {
        "statement": "Given a string s, find the longest palindromic substring in s in strictly O(N) time and O(N) space using Manacher's Algorithm.",
        "examples": [{"input": "s = \"babad\"", "output": "\"bab\" (or \"aba\")", "explanation": "\"bab\" is a longest palindromic substring."}],
        "title": "Manacher's Algorithm O(N) Palindrome Radii",
        "intuition": "Transform string by inserting '#' between characters. Maintain center C and right boundary R of furthest palindrome to copy radii using symmetry.",
        "steps": ["1. Pad string with '#'.", "2. P[i] stores palindrome radius around i.", "3. If i < R, P[i] = min(R - i, P[2*C - i]); expand beyond boundary.", "4. Update C and R when i + P[i] > R; return longest substring."]
    },
    20542: {
        "statement": "Given two arrays a and b, check whether b is a contiguous subarray of a. If yes, return the starting index in a, else return -1.",
        "examples": [{"input": "a = [1, 2, 3, 4, 5], b = [3, 4]", "output": "2", "explanation": "Subarray [3, 4] starts at index 2."}],
        "title": "KMP Array Matching",
        "intuition": "Apply KMP pattern matching directly on integer arrays treating numbers as characters.",
        "steps": ["1. Build LPS array for subarray b.", "2. Match elements of a and b using KMP pointers.", "3. Return match index or -1."]
    },
    20544: {
        "statement": "Given a string s and q range queries [L, R], determine for each query whether the substring s[L..R] is a palindrome in O(1) query time.",
        "examples": [{"input": "s = \"abaaba\", queries = [[0, 2], [1, 3]]", "output": "[true, false]", "explanation": "s[0..2] = \"aba\" (palindrome); s[1..3] = \"baa\" (not palindrome)."}],
        "title": "Forward and Reverse Polynomial Rolling Hash",
        "intuition": "Precompute forward prefix hashes and reverse suffix hashes. A substring s[L..R] is a palindrome if its forward hash matches its reversed hash.",
        "steps": ["1. Precompute forward hashes and powers of base modulo P.", "2. Precompute backward hashes.", "3. For each query [L, R]: compute forward_hash(L, R) and reverse_hash(L, R); return hash1 == hash2."]
    },
    20545: {
        "statement": "Given two strings a and b, return the minimum number of times you should repeat string a so that string b is a substring of it. If it is impossible, return -1.",
        "examples": [{"input": "a = \"abcd\", b = \"cdabcdab\"", "output": "3", "explanation": "Repeating a 3 times gives \"abcdabcdabcd\", which contains b."}],
        "title": "String Multiplication Boundary Check",
        "intuition": "Repeat a until its length is >= b.length. Check if b is a substring. If not, append one more copy of a and check again. If still not found, return -1.",
        "steps": ["1. Repeat a until len(repeated) >= len(b); count = repetitions.", "2. If b in repeated return count.", "3. If b in (repeated + a) return count + 1.", "4. Return -1."]
    },

    # ---------------- RANGE QUERY (10) ----------------
    20546: {
        "statement": "A Segment Tree is a binary tree data structure used for storing intervals or segments. It allows querying range sums, range minimums, or range maximums in O(log N) time and updating point elements in O(log N) time.",
        "examples": [{"input": "arr = [1, 3, 5, 7, 9, 11], query(1, 3)", "output": "15", "explanation": "Sum of elements from index 1 to 3: 3 + 5 + 7 = 15."}],
        "title": "Segment Tree Divide and Conquer Architecture",
        "intuition": "Each node represents an interval [L, R]. Root represents [0, N-1]. Query decomposes into at most 2 * log N canonical segment intervals.",
        "steps": ["1. Build tree: tree[node] = tree[2*node] + tree[2*node+1].", "2. Query: return overlap sum; recurse on left and right children.", "3. Point update: update leaf and recompute ancestors."]
    },
    20547: {
        "statement": "Given an array arr of n integers, implement a data structure to answer range minimum and range maximum queries [L, R] in O(log N) time.",
        "examples": [{"input": "arr = [1, 8, 5, 9, 6, 14, 2, 4], query(1, 5)", "output": "Min: 5, Max: 14", "explanation": "In range [1..5], minimum is 5 and maximum is 14."}],
        "title": "Dual Min-Max Segment Tree",
        "intuition": "Each segment tree node stores pair (min_val, max_val). Combine children as min(l.min, r.min) and max(l.max, r.max).",
        "steps": ["1. Build tree storing (min, max) pairs.", "2. Query range [L, R]: combine min and max from overlapping child segments.", "3. Return (range_min, range_max)."]
    },
    20548: {
        "statement": "Given an array of integers arr and q range queries [L, R], find the Least Common Multiple (LCM) of all elements in the range [L, R] modulo 10^9 + 7.",
        "examples": [{"input": "arr = [2, 3, 4, 6], query(0, 2)", "output": "12", "explanation": "LCM(2, 3, 4) = 12."}],
        "title": "Segment Tree Range LCM",
        "intuition": "LCM is associative: LCM(a, b, c) = LCM(LCM(a, b), c). Build segment tree where tree[node] = LCM(tree[left], tree[right]).",
        "steps": ["1. Helper lcm(a, b) = (a * b) / gcd(a, b).", "2. Build segment tree storing LCM at each segment node.", "3. Query range [L, R] by combining LCM across overlapping segments."]
    },
    20549: {
        "statement": "Given an array arr of n integers and q queries [L, R], find the XOR sum of all elements in the range [L, R] in O(log N) query time.",
        "examples": [{"input": "arr = [1, 3, 5, 7, 9, 11], query(1, 3)", "output": "1", "explanation": "3 ^ 5 ^ 7 = 1."}],
        "title": "Segment Tree Range XOR",
        "intuition": "Build segment tree where tree[node] = tree[2*node] ^ tree[2*node+1]. Point updates and range queries execute in O(log N).",
        "steps": ["1. Build tree with XOR combination.", "2. Query returns XOR of child segments overlapping [L, R].", "3. Point update modifies leaf and recalculates XOR up to root."]
    },
    20550: {
        "statement": "Implement Lazy Propagation in a Segment Tree to perform range addition updates [L, R, val] in O(log N) time and range sum queries [L, R] in O(log N) time.",
        "examples": [{"input": "update(0, 3, +5), query(1, 2)", "output": "Sum of updated range returned in O(log N)", "explanation": "Updates deferred to children until queried."}],
        "title": "Deferred Lazy Propagation Tagging",
        "intuition": "Store pending updates in a lazy array. When visiting a node, push its pending lazy update down to its children before processing.",
        "steps": ["1. If lazy[node] != 0: apply to tree[node] and push to children; clear lazy[node].", "2. If fully in update range: apply update, tag lazy on children, return.", "3. Recurse on partially overlapping children."]
    },
    20551: {
        "statement": "Given an array of integers, implement range sign flip queries [L, R] (multiply all elements in range by -1) and range sum queries in O(log N) time using lazy propagation.",
        "examples": [{"input": "arr = [1, 2, 3, 4], flip(1, 2), query(0, 3)", "output": "Sum after flipping: 1 + (-2) + (-3) + 4 = 0", "explanation": "Sign flip applied in O(log N) via lazy tag."}],
        "title": "Lazy Boolean Parity Inversion",
        "intuition": "Flipping signs twice cancels out. The lazy tag is a boolean flipped. When applying, tree[node] = -tree[node] and toggle children's lazy tags.",
        "steps": ["1. Push down lazy flips: if lazy[node]: tree[node] = -tree[node]; toggle children's lazy tags; lazy[node] = false.", "2. Update range: toggle lazy tag.", "3. Return combined range sum."]
    },
    20552: {
        "statement": "Given an N-ary rooted tree where each node has a value, flatten the tree into a 1D array using Euler Tour (DFS in/out times) and build a Segment Tree to query subtree sums in O(log N) time.",
        "examples": [{"input": "Rooted tree with node values, subtree_sum_query(u)", "output": "Sum of all values in subtree rooted at u", "explanation": "Subtree maps to a contiguous interval [tin[u], tout[u]]."}],
        "title": "Euler Tour Flattening and Segment Tree",
        "intuition": "Flatten tree via DFS entry and exit timestamps. Subtree of u corresponds to contiguous range [tin[u], tout[u]] in the flattened array.",
        "steps": ["1. Run DFS recording tin[u] and tout[u].", "2. Build Segment Tree on Euler tour array.", "3. Query subtree u as range query [tin[u], tout[u]]."]
    },
    20553: {
        "statement": "Given an array arr of n integers and a window size k, find the maximum of all contiguous subarrays of size k using a Segment Tree.",
        "examples": [{"input": "arr = [1, 3, -1, -3, 5, 3, 6, 7], k = 3", "output": "[3, 3, 5, 5, 6, 7]", "explanation": "Max of each sliding window of size 3."}],
        "title": "Segment Tree Range Maximum Queries",
        "intuition": "Build a Range Maximum Segment Tree on arr in O(N). For each window [i, i + k - 1], query max in O(log N).",
        "steps": ["1. Build max segment tree on arr.", "2. For i from 0 to n - k: query max in range [i, i + k - 1].", "3. Collect results."]
    },
    20554: {
        "statement": "Implement a Binary Indexed Tree (BIT) / Fenwick Tree to support point updates update(idx, delta) in O(log N) time and prefix sum queries query(idx) in O(log N) time with O(N) space.",
        "examples": [{"input": "update(2, 5), query(3)", "output": "Prefix sum up to index 3 computed in O(log N)", "explanation": "Fenwick Tree uses lowest set bit (i & -i) navigation."}],
        "title": "Fenwick Tree Lowest Set Bit Navigation",
        "intuition": "Each index i is responsible for range (i - (i & -i), i]. Point update advances by adding LSB: i += (i & -i). Prefix sum descends by stripping LSB: i -= (i & -i).",
        "steps": ["1. update(i, delta): while i <= n: tree[i] += delta; i += (i & -i).", "2. query(i): sum = 0; while i > 0: sum += tree[i]; i -= (i & -i); return sum.", "3. Range sum [L, R] = query(R) - query(L - 1)."]
    },
    20555: {
        "statement": "Implement a 3D Fenwick Tree (Binary Indexed Tree) to perform point update queries and 3D subvolume sum queries [x1..x2, y1..y2, z1..z2] in O(log^3 N) time.",
        "examples": [{"input": "update(1, 1, 1, +5), query(1, 1, 1, 2, 2, 2)", "output": "5", "explanation": "3D prefix sum and update evaluated in O(log^3 N)."}],
        "title": "3D Binary Indexed Tree Inclusion-Exclusion",
        "intuition": "Nested 3-loop LSB traversal along x, y, and z axes. Volume query uses 3D inclusion-exclusion principle with 8 octant corner terms.",
        "steps": ["1. update(x, y, z, val): triple nested loop using (i += i & -i).", "2. query(x, y, z): triple nested loop using (i -= i & -i).", "3. Evaluate 3D subvolume sum using 8 inclusion-exclusion query calls."]
    }
}

updated_count = 0
for pid, d in g7_defs.items():
    spid = str(pid)
    if spid in gfg:
        entry = gfg[spid]
        entry["statement"] = d["statement"]
        entry["examples"] = d["examples"]
        if entry.get("approaches"):
            app = entry["approaches"][0]
            app["name"] = f"1. {d['title']}"
            app["title"] = d["title"]
            app["intuition"] = d["intuition"]
            app["algorithmSteps"] = d["steps"]
        
        for key in list(gfg.keys()):
            if gfg[key].get("id") == pid or key == entry.get("articleUrl") or key == entry.get("slug"):
                gfg[key] = entry
        updated_count += 1

with open('./src/data/gfgAuthenticArticles.json', 'w', encoding='utf-8') as f:
    json.dump(gfg, f, indent=2, ensure_ascii=False)

print(f"Applied Group 7 enrichments to {updated_count} problems successfully!")
