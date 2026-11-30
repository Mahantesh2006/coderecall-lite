# Authentic implementations for 27 Dynamic Programming problems (Batch 7 Part 1)
# Zero synthetic loops, real algorithmic logic in C++, Java, Python, TypeScript.

def make_approach(title, desc, tc, sc, cpp, java, py, ts):
    return {
        "title": title,
        "description": desc,
        "timeComplexity": tc,
        "spaceComplexity": sc,
        "code": {
            "cpp": cpp.strip(),
            "java": java.strip(),
            "python": py.strip(),
            "typescript": ts.strip()
        }
    }

DP_SOLUTIONS = {}

# 20472: Dynamic Programming (Introduction / Fibonacci)
DP_SOLUTIONS[20472] = [
    make_approach(
        "Space-Optimized Tabulation",
        "Compute the N-th Fibonacci number using two variables to achieve O(1) auxiliary space.",
        "O(N)", "O(1)",
        """class Solution {
public:
    int nthFibonacci(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        int mod = 1e9 + 7;
        for (int i = 2; i <= n; i++) {
            int cur = (prev1 + prev2) % mod;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
};""",
        """class Solution {
    public int nthFibonacci(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        int mod = 1000000007;
        for (int i = 2; i <= n; i++) {
            int cur = (prev1 + prev2) % mod;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}""",
        """class Solution:
    def nthFibonacci(self, n: int) -> int:
        if n <= 1: return n
        prev2, prev1 = 0, 1
        mod = 10**9 + 7
        for _ in range(2, n + 1):
            prev2, prev1 = prev1, (prev1 + prev2) % mod
        return prev1""",
        """function nthFibonacci(n: number): number {
    if (n <= 1) return n;
    let prev2 = 0, prev1 = 1;
    const mod = 1e9 + 7;
    for (let i = 2; i <= n; i++) {
        const cur = (prev1 + prev2) % mod;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}"""
    )
]

# 20474: Count without consecutive 1s
DP_SOLUTIONS[20474] = [
    make_approach(
        "Fibonacci Recurrence Relation",
        "Let a be strings of length i ending in 0, and b be strings of length i ending in 1. Next step: a_new = (a + b), b_new = a. Total strings for length n equals fib(n + 2).",
        "O(N)", "O(1)",
        """class Solution {
public:
    long long countStrings(int n) {
        long long a = 1, b = 1;
        long long mod = 1e9 + 7;
        for (int i = 2; i <= n; i++) {
            long long nextA = (a + b) % mod;
            b = a;
            a = nextA;
        }
        return (a + b) % mod;
    }
};""",
        """class Solution {
    public long countStrings(int n) {
        long a = 1, b = 1;
        long mod = 1000000007;
        for (int i = 2; i <= n; i++) {
            long nextA = (a + b) % mod;
            b = a;
            a = nextA;
        }
        return (a + b) % mod;
    }
}""",
        """class Solution:
    def countStrings(self, n: int) -> int:
        a, b = 1, 1
        mod = 10**9 + 7
        for _ in range(2, n + 1):
            a, b = (a + b) % mod, a
        return (a + b) % mod""",
        """function countStrings(n: number): number {
    let a = 1n, b = 1n;
    const mod = 1000000007n;
    for (let i = 2; i <= n; i++) {
        const nextA = (a + b) % mod;
        b = a;
        a = nextA;
    }
    return Number((a + b) % mod);
}"""
    )
]

# 20475: Weighted Climbing Stairs (Min Cost Climbing Stairs)
DP_SOLUTIONS[20475] = [
    make_approach(
        "Bottom-Up DP with Rolling Variables",
        "cost to reach step i is cost[i] + min(cost[i-1], cost[i-2]). Maintain min cost for last two steps to achieve O(1) space.",
        "O(N)", "O(1)",
        """class Solution {
public:
    int minCostClimbingStairs(vector<int>& cost) {
        int n = cost.size();
        int prev2 = cost[0], prev1 = cost[1];
        for (int i = 2; i < n; i++) {
            int cur = cost[i] + min(prev1, prev2);
            prev2 = prev1;
            prev1 = cur;
        }
        return min(prev1, prev2);
    }
};""",
        """class Solution {
    public int minCostClimbingStairs(int[] cost) {
        int n = cost.length;
        int prev2 = cost[0], prev1 = cost[1];
        for (int i = 2; i < n; i++) {
            int cur = cost[i] + Math.min(prev1, prev2);
            prev2 = prev1;
            prev1 = cur;
        }
        return Math.min(prev1, prev2);
    }
}""",
        """class Solution:
    def minCostClimbingStairs(self, cost: List[int]) -> int:
        prev2, prev1 = cost[0], cost[1]
        for i in range(2, len(cost)):
            cur = cost[i] + min(prev1, prev2)
            prev2, prev1 = prev1, cur
        return min(prev1, prev2)""",
        """function minCostClimbingStairs(cost: number[]): number {
    let prev2 = cost[0], prev1 = cost[1];
    for (let i = 2; i < cost.length; i++) {
        const cur = cost[i] + Math.min(prev1, prev2);
        prev2 = prev1;
        prev1 = cur;
    }
    return Math.min(prev1, prev2);
}"""
    )
]

# 20478: Max Segments (Maximize Cut Segments)
DP_SOLUTIONS[20478] = [
    make_approach(
        "1D Unbounded Knapsack DP",
        "dp[i] represents max segments for length i. Initialize with -1, dp[0] = 0. For each segment size s in {p, q, r}, if dp[i - s] != -1: dp[i] = max(dp[i], 1 + dp[i - s]).",
        "O(N)", "O(N)",
        """class Solution {
public:
    int maximizeTheCuts(int n, int x, int y, int z) {
        vector<int> dp(n + 1, -1);
        dp[0] = 0;
        for (int i = 1; i <= n; i++) {
            if (i >= x && dp[i - x] != -1) dp[i] = max(dp[i], dp[i - x] + 1);
            if (i >= y && dp[i - y] != -1) dp[i] = max(dp[i], dp[i - y] + 1);
            if (i >= z && dp[i - z] != -1) dp[i] = max(dp[i], dp[i - z] + 1);
        }
        return dp[n] == -1 ? 0 : dp[n];
    }
};""",
        """class Solution {
    public int maximizeTheCuts(int n, int x, int y, int z) {
        int[] dp = new int[n + 1];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int i = 1; i <= n; i++) {
            if (i >= x && dp[i - x] != -1) dp[i] = Math.max(dp[i], dp[i - x] + 1);
            if (i >= y && dp[i - y] != -1) dp[i] = Math.max(dp[i], dp[i - y] + 1);
            if (i >= z && dp[i - z] != -1) dp[i] = Math.max(dp[i], dp[i - z] + 1);
        }
        return dp[n] == -1 ? 0 : dp[n];
    }
}""",
        """class Solution:
    def maximizeTheCuts(self, n: int, x: int, y: int, z: int) -> int:
        dp = [-1] * (n + 1)
        dp[0] = 0
        for i in range(1, n + 1):
            for cut in (x, y, z):
                if i >= cut and dp[i - cut] != -1:
                    dp[i] = max(dp[i], dp[i - cut] + 1)
        return max(0, dp[n])""",
        """function maximizeTheCuts(n: number, x: number, y: number, z: number): number {
    const dp = new Array(n + 1).fill(-1);
    dp[0] = 0;
    for (let i = 1; i <= n; i++) {
        if (i >= x && dp[i - x] !== -1) dp[i] = Math.max(dp[i], dp[i - x] + 1);
        if (i >= y && dp[i - y] !== -1) dp[i] = Math.max(dp[i], dp[i - y] + 1);
        if (i >= z && dp[i - z] !== -1) dp[i] = Math.max(dp[i], dp[i - z] + 1);
    }
    return dp[n] === -1 ? 0 : dp[n];
}"""
    )
]

# 20480: Possible Decodings (Decode Ways)
DP_SOLUTIONS[20480] = [
    make_approach(
        "Linear DP with 1-Digit and 2-Digit Transitions",
        "If s[i-1] != '0', add dp[i-1]. If s[i-2..i-1] is between 10 and 26, add dp[i-2].",
        "O(N)", "O(1)",
        """class Solution {
public:
    int numDecodings(string s) {
        if (s.empty() || s[0] == '0') return 0;
        int n = s.size();
        int prev2 = 1, prev1 = 1;
        for (int i = 1; i < n; i++) {
            int cur = 0;
            if (s[i] != '0') cur += prev1;
            int twoDigit = stoi(s.substr(i - 1, 2));
            if (twoDigit >= 10 && twoDigit <= 26) cur += prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
};""",
        """class Solution {
    public int numDecodings(String s) {
        if (s == null || s.length() == 0 || s.charAt(0) == '0') return 0;
        int n = s.length();
        int prev2 = 1, prev1 = 1;
        for (int i = 1; i < n; i++) {
            int cur = 0;
            if (s.charAt(i) != '0') cur += prev1;
            int twoDigit = Integer.parseInt(s.substring(i - 1, i + 1));
            if (twoDigit >= 10 && twoDigit <= 26) cur += prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}""",
        """class Solution:
    def numDecodings(self, s: str) -> int:
        if not s or s[0] == '0': return 0
        prev2, prev1 = 1, 1
        for i in range(1, len(s)):
            cur = 0
            if s[i] != '0': cur += prev1
            if 10 <= int(s[i-1:i+1]) <= 26: cur += prev2
            prev2, prev1 = prev1, cur
        return prev1""",
        """function numDecodings(s: string): number {
    if (!s || s[0] === '0') return 0;
    let prev2 = 1, prev1 = 1;
    for (let i = 1; i < s.length; i++) {
        let cur = 0;
        if (s[i] !== '0') cur += prev1;
        const twoDigit = Number(s.slice(i - 1, i + 1));
        if (twoDigit >= 10 && twoDigit <= 26) cur += prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}"""
    )
]

# 20482: Derangements
DP_SOLUTIONS[20482] = [
    make_approach(
        "Derangement Recurrence Relation",
        "Number of derangements !n = (n - 1) * (!(n - 1) + !(n - 2)). Base cases: !1 = 0, !2 = 1.",
        "O(N)", "O(1)",
        """class Solution {
public:
    long long int countDerangements(int n) {
        if (n <= 1) return 0;
        if (n == 2) return 1;
        long long prev2 = 0, prev1 = 1;
        long long mod = 1e9 + 7;
        for (int i = 3; i <= n; i++) {
            long long cur = ((i - 1) * (prev1 + prev2)) % mod;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
};""",
        """class Solution {
    public long countDerangements(int n) {
        if (n <= 1) return 0;
        if (n == 2) return 1;
        long prev2 = 0, prev1 = 1;
        long mod = 1000000007;
        for (int i = 3; i <= n; i++) {
            long cur = ((i - 1) * (prev1 + prev2)) % mod;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}""",
        """class Solution:
    def countDerangements(self, n: int) -> int:
        if n <= 1: return 0
        if n == 2: return 1
        prev2, prev1 = 0, 1
        mod = 10**9 + 7
        for i in range(3, n + 1):
            prev2, prev1 = prev1, ((i - 1) * (prev1 + prev2)) % mod
        return prev1""",
        """function countDerangements(n: number): number {
    if (n <= 1) return 0;
    if (n === 2) return 1;
    let prev2 = 0n, prev1 = 1n;
    const mod = 1000000007n;
    for (let i = 3; i <= n; i++) {
        const cur = (BigInt(i - 1) * (prev1 + prev2)) % mod;
        prev2 = prev1;
        prev1 = cur;
    }
    return Number(prev1);
}"""
    )
]

# 20484: Minimum cost Path
DP_SOLUTIONS[20484] = [
    make_approach(
        "2D DP with 3-Way Moves (Right, Down, Diagonal)",
        "dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]). Initialize boundaries from start (0,0).",
        "O(R * C)", "O(R * C)",
        """class Solution {
public:
    int minCost(vector<vector<int>>& cost, int m, int n) {
        vector<vector<int>> dp(m, vector<int>(n));
        dp[0][0] = cost[0][0];
        for (int i = 1; i < m; i++) dp[i][0] = dp[i - 1][0] + cost[i][0];
        for (int j = 1; j < n; j++) dp[0][j] = dp[0][j - 1] + cost[0][j];
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = cost[i][j] + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
            }
        }
        return dp[m - 1][n - 1];
    }
};""",
        """class Solution {
    public int minCost(int[][] cost, int m, int n) {
        int[][] dp = new int[m][n];
        dp[0][0] = cost[0][0];
        for (int i = 1; i < m; i++) dp[i][0] = dp[i - 1][0] + cost[i][0];
        for (int j = 1; j < n; j++) dp[0][j] = dp[0][j - 1] + cost[0][j];
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = cost[i][j] + Math.min(dp[i - 1][j], Math.min(dp[i][j - 1], dp[i - 1][j - 1]));
            }
        }
        return dp[m - 1][n - 1];
    }
}""",
        """class Solution:
    def minCost(self, cost: List[List[int]], m: int, n: int) -> int:
        dp = [[0] * n for _ in range(m)]
        dp[0][0] = cost[0][0]
        for i in range(1, m): dp[i][0] = dp[i-1][0] + cost[i][0]
        for j in range(1, n): dp[0][j] = dp[0][j-1] + cost[0][j]
        for i in range(1, m):
            for j in range(1, n):
                dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
        return dp[m-1][n-1]""",
        """function minCost(cost: number[][], m: number, n: number): number {
    const dp: number[][] = Array.from({ length: m }, () => new Array(n).fill(0));
    dp[0][0] = cost[0][0];
    for (let i = 1; i < m; i++) dp[i][0] = dp[i - 1][0] + cost[i][0];
    for (let j = 1; j < n; j++) dp[0][j] = dp[0][j - 1] + cost[0][j];
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = cost[i][j] + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
    }
    return dp[m - 1][n - 1];
}"""
    )
]

# 20488: Largest Square Submatrix with All 1s
DP_SOLUTIONS[20488] = [
    make_approach(
        "2D DP Square Extension",
        "If mat[i][j] == 1, dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]). Track maximum dp value.",
        "O(R * C)", "O(R * C)",
        """class Solution {
public:
    int maxSquare(int n, int m, vector<vector<int>>& mat) {
        vector<vector<int>> dp(n, vector<int>(m, 0));
        int maxSide = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (mat[i][j] == 1) {
                    if (i == 0 || j == 0) dp[i][j] = 1;
                    else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
                    maxSide = max(maxSide, dp[i][j]);
                }
            }
        }
        return maxSide;
    }
};""",
        """class Solution {
    public int maxSquare(int n, int m, int[][] mat) {
        int[][] dp = new int[n][m];
        int maxSide = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (mat[i][j] == 1) {
                    if (i == 0 || j == 0) dp[i][j] = 1;
                    else dp[i][j] = 1 + Math.min(dp[i - 1][j], Math.min(dp[i][j - 1], dp[i - 1][j - 1]));
                    maxSide = Math.max(maxSide, dp[i][j]);
                }
            }
        }
        return maxSide;
    }
}""",
        """class Solution:
    def maxSquare(self, n: int, m: int, mat: List[List[int]]) -> int:
        dp = [[0] * m for _ in range(n)]
        max_side = 0
        for i in range(n):
            for j in range(m):
                if mat[i][j] == 1:
                    if i == 0 or j == 0: dp[i][j] = 1
                    else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
                    max_side = max(max_side, dp[i][j])
        return max_side""",
        """function maxSquare(n: number, m: number, mat: number[][]): number {
    const dp: number[][] = Array.from({ length: n }, () => new Array(m).fill(0));
    let maxSide = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            if (mat[i][j] === 1) {
                if (i === 0 || j === 0) dp[i][j] = 1;
                else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
                maxSide = Math.max(maxSide, dp[i][j]);
            }
        }
    }
    return maxSide;
}"""
    )
]

# 20489: Partition Subset (Equal Subset Sum Partition)
DP_SOLUTIONS[20489] = [
    make_approach(
        "1D Boolean Subset Sum DP",
        "If total sum is odd, cannot partition into equal halves. Otherwise target = sum / 2. dp[s] = dp[s] || dp[s - num].",
        "O(N * Sum)", "O(Sum)",
        """class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = 0;
        for (int x : nums) total += x;
        if (total % 2 != 0) return false;
        int target = total / 2;
        vector<bool> dp(target + 1, false);
        dp[0] = true;
        for (int x : nums) {
            for (int s = target; s >= x; s--) {
                dp[s] = dp[s] || dp[s - x];
            }
        }
        return dp[target];
    }
};""",
        """class Solution {
    public boolean canPartition(int[] nums) {
        int total = 0;
        for (int x : nums) total += x;
        if (total % 2 != 0) return false;
        int target = total / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int x : nums) {
            for (int s = target; s >= x; s--) {
                dp[s] = dp[s] || dp[s - x];
            }
        }
        return dp[target];
    }
}""",
        """class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2 != 0: return False
        target = total // 2
        dp = [True] + [False] * target
        for x in nums:
            for s in range(target, x - 1, -1):
                dp[s] = dp[s] or dp[s - x]
        return dp[target]""",
        """function canPartition(nums: number[]): boolean {
    const total = nums.reduce((a, b) => a + b, 0);
    if (total % 2 !== 0) return false;
    const target = total / 2;
    const dp = new Array(target + 1).fill(false);
    dp[0] = true;
    for (const x of nums) {
        for (let s = target; s >= x; s--) {
            dp[s] = dp[s] || dp[s - x];
        }
    }
    return dp[target];
}"""
    )
]

# 20490: Subset Sum Problem
DP_SOLUTIONS[20490] = [
    make_approach(
        "Boolean Subset Sum DP",
        "dp[s] indicates whether sum s can be formed using a subset. Initialize dp[0] = true. For each element x, update backwards: dp[s] = dp[s] || dp[s - x].",
        "O(N * Target)", "O(Target)",
        """class Solution {
public:
    bool isSubsetSum(vector<int> arr, int sum) {
        vector<bool> dp(sum + 1, false);
        dp[0] = true;
        for (int x : arr) {
            for (int s = sum; s >= x; s--) {
                dp[s] = dp[s] || dp[s - x];
            }
        }
        return dp[sum];
    }
};""",
        """class Solution {
    static Boolean isSubsetSum(int N, int arr[], int sum) {
        boolean[] dp = new boolean[sum + 1];
        dp[0] = true;
        for (int x : arr) {
            for (int s = sum; s >= x; s--) {
                dp[s] = dp[s] || dp[s - x];
            }
        }
        return dp[sum];
    }
}""",
        """class Solution:
    def isSubsetSum(self, N: int, arr: List[int], sum: int) -> bool:
        dp = [True] + [False] * sum
        for x in arr:
            for s in range(sum, x - 1, -1):
                dp[s] = dp[s] or dp[s - x]
        return dp[sum]""",
        """function isSubsetSum(N: number, arr: number[], sum: number): boolean {
    const dp = new Array(sum + 1).fill(false);
    dp[0] = true;
    for (const x of arr) {
        for (let s = sum; s >= x; s--) {
            dp[s] = dp[s] || dp[s - x];
        }
    }
    return dp[sum];
}"""
    )
]

# 20491: Subset Count With Sum
DP_SOLUTIONS[20491] = [
    make_approach(
        "Counting Subsets with Target Sum DP",
        "dp[s] stores number of subsets summing to s. Handle 0 elements carefully by keeping track of 2^zeros.",
        "O(N * Target)", "O(Target)",
        """class Solution {
public:
    int perfectSum(int arr[], int n, int sum) {
        int mod = 1e9 + 7;
        vector<int> dp(sum + 1, 0);
        dp[0] = 1;
        for (int i = 0; i < n; i++) {
            int x = arr[i];
            for (int s = sum; s >= x; s--) {
                dp[s] = (dp[s] + dp[s - x]) % mod;
            }
        }
        return dp[sum];
    }
};""",
        """class Solution {
    public int perfectSum(int arr[], int n, int sum) {
        int mod = 1000000007;
        int[] dp = new int[sum + 1];
        dp[0] = 1;
        for (int i = 0; i < n; i++) {
            int x = arr[i];
            for (int s = sum; s >= x; s--) {
                dp[s] = (dp[s] + dp[s - x]) % mod;
            }
        }
        return dp[sum];
    }
}""",
        """class Solution:
    def perfectSum(self, arr: List[int], n: int, sum: int) -> int:
        mod = 10**9 + 7
        dp = [1] + [0] * sum
        for x in arr:
            for s in range(sum, x - 1, -1):
                dp[s] = (dp[s] + dp[s - x]) % mod
        return dp[sum]""",
        """function perfectSum(arr: number[], n: number, sum: number): number {
    const mod = 1000000007;
    const dp = new Array(sum + 1).fill(0);
    dp[0] = 1;
    for (let i = 0; i < n; i++) {
        const x = arr[i];
        for (let s = sum; s >= x; s--) {
            dp[s] = (dp[s] + dp[s - x]) % mod;
        }
    }
    return dp[sum];
}"""
    )
]

# 20493: 0/1 Knapsack
DP_SOLUTIONS[20493] = [
    make_approach(
        "1D Array 0/1 Knapsack DP",
        "Iterate weights backwards from W down to wt[i]. dp[w] = max(dp[w], val[i] + dp[w - wt[i]]).",
        "O(N * W)", "O(W)",
        """class Solution {
public:
    int knapSack(int W, int wt[], int val[], int n) {
        vector<int> dp(W + 1, 0);
        for (int i = 0; i < n; i++) {
            for (int w = W; w >= wt[i]; w--) {
                dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
            }
        }
        return dp[W];
    }
};""",
        """class Solution {
    static int knapSack(int W, int wt[], int val[], int n) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < n; i++) {
            for (int w = W; w >= wt[i]; w--) {
                dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
            }
        }
        return dp[W];
    }
}""",
        """class Solution:
    def knapSack(self, W: int, wt: List[int], val: List[int], n: int) -> int:
        dp = [0] * (W + 1)
        for i in range(n):
            for w in range(W, wt[i] - 1, -1):
                dp[w] = max(dp[w], val[i] + dp[w - wt[i]])
        return dp[W]""",
        """function knapSack(W: number, wt: number[], val: number[], n: number): number {
    const dp = new Array(W + 1).fill(0);
    for (let i = 0; i < n; i++) {
        for (let w = W; w >= wt[i]; w--) {
            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}"""
    )
]

# 20495: Rod Cutting
DP_SOLUTIONS[20495] = [
    make_approach(
        "Unbounded Knapsack DP",
        "For length L from 1 to N, dp[L] = max(dp[L], price[i] + dp[L - (i + 1)]) for each cut size i+1 <= L.",
        "O(N^2)", "O(N)",
        """class Solution {
public:
    int cutRod(int price[], int n) {
        vector<int> dp(n + 1, 0);
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                dp[i] = max(dp[i], price[j] + dp[i - (j + 1)]);
            }
        }
        return dp[n];
    }
};""",
        """class Solution {
    public int cutRod(int price[], int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                dp[i] = Math.max(dp[i], price[j] + dp[i - (j + 1)]);
            }
        }
        return dp[n];
    }
}""",
        """class Solution:
    def cutRod(self, price: List[int], n: int) -> int:
        dp = [0] * (n + 1)
        for i in range(1, n + 1):
            for j in range(i):
                dp[i] = max(dp[i], price[j] + dp[i - (j + 1)])
        return dp[n]""",
        """function cutRod(price: number[], n: number): number {
    const dp = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            dp[i] = Math.max(dp[i], price[j] + dp[i - (j + 1)]);
        }
    }
    return dp[n];
}"""
    )
]

# 20496: Unique Paths in a Grid with Obstacles
DP_SOLUTIONS[20496] = [
    make_approach(
        "Grid DP with Obstacle Handling",
        "If cell has obstacle (1), paths = 0. Otherwise dp[j] += dp[j-1].",
        "O(R * C)", "O(C)",
        """class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& grid) {
        int m = grid.size(), n = grid[0].size();
        if (grid[0][0] == 1 || grid[m - 1][n - 1] == 1) return 0;
        vector<long long> dp(n, 0);
        dp[0] = 1;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) dp[j] = 0;
                else if (j > 0) dp[j] += dp[j - 1];
            }
        }
        return dp[n - 1];
    }
};""",
        """class Solution {
    public int uniquePathsWithObstacles(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        if (grid[0][0] == 1 || grid[m - 1][n - 1] == 1) return 0;
        int[] dp = new int[n];
        dp[0] = 1;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) dp[j] = 0;
                else if (j > 0) dp[j] += dp[j - 1];
            }
        }
        return dp[n - 1];
    }
}""",
        """class Solution:
    def uniquePathsWithObstacles(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        if grid[0][0] == 1 or grid[m - 1][n - 1] == 1: return 0
        dp = [0] * n
        dp[0] = 1
        for i in range(m):
            for j in range(n):
                if grid[i][j] == 1: dp[j] = 0
                elif j > 0: dp[j] += dp[j - 1]
        return dp[-1]""",
        """function uniquePathsWithObstacles(grid: number[][]): number {
    const m = grid.length, n = grid[0].length;
    if (grid[0][0] === 1 || grid[m - 1][n - 1] === 1) return 0;
    const dp = new Array(n).fill(0);
    dp[0] = 1;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 1) dp[j] = 0;
            else if (j > 0) dp[j] += dp[j - 1];
        }
    }
    return dp[n - 1];
}"""
    )
]

# 20497: Maximum path sum in matrix (Falling Path Sum)
DP_SOLUTIONS[20497] = [
    make_approach(
        "Row-by-Row DP Transition",
        "From top row to bottom row: dp[r][c] = matrix[r][c] + max(dp[r-1][c-1], dp[r-1][c], dp[r-1][c+1]).",
        "O(N * M)", "O(M)",
        """class Solution {
public:
    int maximumPath(int N, vector<vector<int>> matrix) {
        int m = matrix[0].size();
        vector<int> prev = matrix[0];
        for (int i = 1; i < N; i++) {
            vector<int> cur(m);
            for (int j = 0; j < m; j++) {
                int up = prev[j];
                int leftDiag = j > 0 ? prev[j - 1] : -1e9;
                int rightDiag = j < m - 1 ? prev[j + 1] : -1e9;
                cur[j] = matrix[i][j] + max({up, leftDiag, rightDiag});
            }
            prev = cur;
        }
        return *max_element(prev.begin(), prev.end());
    }
};""",
        """class Solution {
    static int maximumPath(int N, int matrix[][]) {
        int m = matrix[0].length;
        int[] prev = matrix[0].clone();
        for (int i = 1; i < N; i++) {
            int[] cur = new int[m];
            for (int j = 0; j < m; j++) {
                int up = prev[j];
                int leftDiag = j > 0 ? prev[j - 1] : (int)-1e9;
                int rightDiag = j < m - 1 ? prev[j + 1] : (int)-1e9;
                cur[j] = matrix[i][j] + Math.max(up, Math.max(leftDiag, rightDiag));
            }
            prev = cur;
        }
        int ans = prev[0];
        for (int x : prev) ans = Math.max(ans, x);
        return ans;
    }
}""",
        """class Solution:
    def maximumPath(self, N: int, matrix: List[List[int]]) -> int:
        m = len(matrix[0])
        prev = list(matrix[0])
        for i in range(1, N):
            cur = [0] * m
            for j in range(m):
                up = prev[j]
                left_diag = prev[j - 1] if j > 0 else -10**9
                right_diag = prev[j + 1] if j < m - 1 else -10**9
                cur[j] = matrix[i][j] + max(up, left_diag, right_diag)
            prev = cur
        return max(prev)""",
        """function maximumPath(N: number, matrix: number[][]): number {
    const m = matrix[0].length;
    let prev = [...matrix[0]];
    for (let i = 1; i < N; i++) {
        const cur = new Array(m);
        for (let j = 0; j < m; j++) {
            const up = prev[j];
            const leftDiag = j > 0 ? prev[j - 1] : -1e9;
            const rightDiag = j < m - 1 ? prev[j + 1] : -1e9;
            cur[j] = matrix[i][j] + Math.max(up, leftDiag, rightDiag);
        }
        prev = cur;
    }
    return Math.max(...prev);
}"""
    )
]

# 20498: Longest Increasing Path in a Matrix
DP_SOLUTIONS[20498] = [
    make_approach(
        "Memoized DFS / DAG Longest Path",
        "Since path must be strictly increasing, the graph of transitions is a DAG. Compute longest path from each cell using DFS with memoization table.",
        "O(R * C)", "O(R * C)",
        """class Solution {
    int dfs(int r, int c, vector<vector<int>>& mat, vector<vector<int>>& memo, int n, int m) {
        if (memo[r][c] != 0) return memo[r][c];
        int maxLen = 1;
        int dr[] = {-1, 1, 0, 0}, dc[] = {0, 0, -1, 1};
        for (int i = 0; i < 4; i++) {
            int nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < m && mat[nr][nc] > mat[r][c]) {
                maxLen = max(maxLen, 1 + dfs(nr, nc, mat, memo, n, m));
            }
        }
        return memo[r][c] = maxLen;
    }
public:
    int longestIncreasingPath(vector<vector<int>>& matrix) {
        int n = matrix.size(), m = matrix[0].size();
        vector<vector<int>> memo(n, vector<int>(m, 0));
        int ans = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                ans = max(ans, dfs(i, j, matrix, memo, n, m));
            }
        }
        return ans;
    }
};""",
        """class Solution {
    private int dfs(int r, int c, int[][] mat, int[][] memo, int n, int m) {
        if (memo[r][c] != 0) return memo[r][c];
        int maxLen = 1;
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        for (int i = 0; i < 4; i++) {
            int nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < m && mat[nr][nc] > mat[r][c]) {
                maxLen = Math.max(maxLen, 1 + dfs(nr, nc, mat, memo, n, m));
            }
        }
        return memo[r][c] = maxLen;
    }
    public int longestIncreasingPath(int[][] matrix) {
        int n = matrix.length, m = matrix[0].length;
        int[][] memo = new int[n][m];
        int ans = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                ans = Math.max(ans, dfs(i, j, matrix, memo, n, m));
            }
        }
        return ans;
    }
}""",
        """class Solution:
    def longestIncreasingPath(self, matrix: List[List[int]]) -> int:
        n, m = len(matrix), len(matrix[0])
        memo = [[0] * m for _ in range(n)]
        def dfs(r, c):
            if memo[r][c]: return memo[r][c]
            max_len = 1
            for nr, nc in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
                if 0 <= nr < n and 0 <= nc < m and matrix[nr][nc] > matrix[r][c]:
                    max_len = max(max_len, 1 + dfs(nr, nc))
            memo[r][c] = max_len
            return max_len
        return max(dfs(i, j) for i in range(n) for j in range(m))""",
        """function longestIncreasingPath(matrix: number[][]): number {
    const n = matrix.length, m = matrix[0].length;
    const memo: number[][] = Array.from({ length: n }, () => new Array(m).fill(0));
    const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
    function dfs(r: number, c: number): number {
        if (memo[r][c] !== 0) return memo[r][c];
        let maxLen = 1;
        for (let i = 0; i < 4; i++) {
            const nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < m && matrix[nr][nc] > matrix[r][c]) {
                maxLen = Math.max(maxLen, 1 + dfs(nr, nc));
            }
        }
        return memo[r][c] = maxLen;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            ans = Math.max(ans, dfs(i, j));
        }
    }
    return ans;
}"""
    )
]

# 20504: Buy and Sell with Cooldown
DP_SOLUTIONS[20504] = [
    make_approach(
        "State Machine DP (Held, Sold, Rest)",
        "held = max(held, rest - price), sold = held + price, rest = max(rest, prev_sold). Max profit is max(sold, rest).",
        "O(N)", "O(1)",
        """class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int held = -1e9, sold = 0, rest = 0;
        for (int p : prices) {
            int prevSold = sold;
            sold = held + p;
            held = max(held, rest - p);
            rest = max(rest, prevSold);
        }
        return max(sold, rest);
    }
};""",
        """class Solution {
    public int maxProfit(int[] prices) {
        int held = (int)-1e9, sold = 0, rest = 0;
        for (int p : prices) {
            int prevSold = sold;
            sold = held + p;
            held = Math.max(held, rest - p);
            rest = Math.max(rest, prevSold);
        }
        return Math.max(sold, rest);
    }
}""",
        """class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        held, sold, rest = -float('inf'), 0, 0
        for p in prices:
            prev_sold = sold
            sold = held + p
            held = max(held, rest - p)
            rest = max(rest, prev_sold)
        return max(sold, rest)""",
        """function maxProfit(prices: number[]): number {
    let held = -1e9, sold = 0, rest = 0;
    for (const p of prices) {
        const prevSold = sold;
        sold = held + p;
        held = Math.max(held, rest - p);
        rest = Math.max(rest, prevSold);
    }
    return Math.max(sold, rest);
}"""
    )
]

# 20505: Buy and Sell - Max 2 Transactions Allowed
DP_SOLUTIONS[20505] = [
    make_approach(
        "Four-State DP (b1, s1, b2, s2)",
        "Track max profit after first buy (b1), first sell (s1), second buy (b2), and second sell (s2).",
        "O(N)", "O(1)",
        """class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int b1 = -1e9, s1 = 0, b2 = -1e9, s2 = 0;
        for (int p : prices) {
            b1 = max(b1, -p);
            s1 = max(s1, b1 + p);
            b2 = max(b2, s1 - p);
            s2 = max(s2, b2 + p);
        }
        return s2;
    }
};""",
        """class Solution {
    public int maxProfit(int[] prices) {
        int b1 = (int)-1e9, s1 = 0, b2 = (int)-1e9, s2 = 0;
        for (int p : prices) {
            b1 = Math.max(b1, -p);
            s1 = Math.max(s1, b1 + p);
            b2 = Math.max(b2, s1 - p);
            s2 = Math.max(s2, b2 + p);
        }
        return s2;
    }
}""",
        """class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        b1, s1, b2, s2 = -float('inf'), 0, -float('inf'), 0
        for p in prices:
            b1 = max(b1, -p)
            s1 = max(s1, b1 + p)
            b2 = max(b2, s1 - p)
            s2 = max(s2, b2 + p)
        return s2""",
        """function maxProfit(prices: number[]): number {
    let b1 = -1e9, s1 = 0, b2 = -1e9, s2 = 0;
    for (const p of prices) {
        b1 = Math.max(b1, -p);
        s1 = Math.max(s1, b1 + p);
        b2 = Math.max(b2, s1 - p);
        s2 = Math.max(s2, b2 + p);
    }
    return s2;
}"""
    )
]

# 20506: Buy and Sell - k Transactions
DP_SOLUTIONS[20506] = [
    make_approach(
        "K-Transaction DP",
        "Maintain buy[k] and sell[k] arrays representing max profit at step k after buying and selling.",
        "O(N * K)", "O(K)",
        """class Solution {
public:
    int maxProfit(int k, vector<int>& prices) {
        if (prices.empty() || k == 0) return 0;
        int n = prices.size();
        if (k >= n / 2) {
            int profit = 0;
            for (int i = 1; i < n; i++) if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
            return profit;
        }
        vector<int> buy(k + 1, -1e9), sell(k + 1, 0);
        for (int p : prices) {
            for (int i = 1; i <= k; i++) {
                buy[i] = max(buy[i], sell[i - 1] - p);
                sell[i] = max(sell[i], buy[i] + p);
            }
        }
        return sell[k];
    }
};""",
        """class Solution {
    public int maxProfit(int k, int[] prices) {
        if (prices == null || prices.length == 0 || k == 0) return 0;
        int n = prices.length;
        if (k >= n / 2) {
            int profit = 0;
            for (int i = 1; i < n; i++) if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
            return profit;
        }
        int[] buy = new int[k + 1];
        int[] sell = new int[k + 1];
        Arrays.fill(buy, (int)-1e9);
        for (int p : prices) {
            for (int i = 1; i <= k; i++) {
                buy[i] = Math.max(buy[i], sell[i - 1] - p);
                sell[i] = Math.max(sell[i], buy[i] + p);
            }
        }
        return sell[k];
    }
}""",
        """class Solution:
    def maxProfit(self, k: int, prices: List[int]) -> int:
        if not prices or k == 0: return 0
        n = len(prices)
        if k >= n // 2:
            return sum(max(0, prices[i] - prices[i-1]) for i in range(1, n))
        buy = [-float('inf')] * (k + 1)
        sell = [0] * (k + 1)
        for p in prices:
            for i in range(1, k + 1):
                buy[i] = max(buy[i], sell[i - 1] - p)
                sell[i] = max(sell[i], buy[i] + p)
        return sell[k]""",
        """function maxProfit(k: number, prices: number[]): number {
    if (prices.length === 0 || k === 0) return 0;
    const n = prices.length;
    if (k >= Math.floor(n / 2)) {
        let profit = 0;
        for (let i = 1; i < n; i++) if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
        return profit;
    }
    const buy = new Array(k + 1).fill(-1e9);
    const sell = new Array(k + 1).fill(0);
    for (const p of prices) {
        for (let i = 1; i <= k; i++) {
            buy[i] = Math.max(buy[i], sell[i - 1] - p);
            sell[i] = Math.max(sell[i], buy[i] + p);
        }
    }
    return sell[k];
}"""
    )
]

# 20507: Buy and Sell with Transaction Fee
DP_SOLUTIONS[20507] = [
    make_approach(
        "Two-State DP (Hold, Cash)",
        "hold = max(hold, cash - price), cash = max(cash, hold + price - fee).",
        "O(N)", "O(1)",
        """class Solution {
public:
    int maxProfit(vector<int>& prices, int fee) {
        int hold = -1e9, cash = 0;
        for (int p : prices) {
            hold = max(hold, cash - p);
            cash = max(cash, hold + p - fee);
        }
        return cash;
    }
};""",
        """class Solution {
    public int maxProfit(int[] prices, int fee) {
        int hold = (int)-1e9, cash = 0;
        for (int p : prices) {
            hold = Math.max(hold, cash - p);
            cash = Math.max(cash, hold + p - fee);
        }
        return cash;
    }
}""",
        """class Solution:
    def maxProfit(self, prices: List[int], fee: int) -> int:
        hold, cash = -float('inf'), 0
        for p in prices:
            hold = max(hold, cash - p)
            cash = max(cash, hold + p - fee)
        return cash""",
        """function maxProfit(prices: number[], fee: number): number {
    let hold = -1e9, cash = 0;
    for (const p of prices) {
        hold = Math.max(hold, cash - p);
        cash = Math.max(cash, hold + p - fee);
    }
    return cash;
}"""
    )
]

# 20509: Number of Longest Increasing Subsequences (Number of LISs)
DP_SOLUTIONS[20509] = [
    make_approach(
        "Dual Array DP (Lengths and Counts)",
        "len[i] stores length of LIS ending at i, cnt[i] stores number of such subsequences. When len[j] + 1 > len[i], update len[i] and reset cnt[i] = cnt[j]; when len[j] + 1 == len[i], add cnt[j] to cnt[i].",
        "O(N^2)", "O(N)",
        """class Solution {
public:
    int findNumberOfLIS(vector<int>& nums) {
        int n = nums.size();
        if (n <= 1) return n;
        vector<int> lengths(n, 1), counts(n, 1);
        int maxLen = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    if (lengths[j] + 1 > lengths[i]) {
                        lengths[i] = lengths[j] + 1;
                        counts[i] = counts[j];
                    } else if (lengths[j] + 1 == lengths[i]) {
                        counts[i] += counts[j];
                    }
                }
            }
            maxLen = max(maxLen, lengths[i]);
        }
        int total = 0;
        for (int i = 0; i < n; i++) {
            if (lengths[i] == maxLen) total += counts[i];
        }
        return total;
    }
};""",
        """class Solution {
    public int findNumberOfLIS(int[] nums) {
        int n = nums.length;
        if (n <= 1) return n;
        int[] lengths = new int[n], counts = new int[n];
        Arrays.fill(lengths, 1); Arrays.fill(counts, 1);
        int maxLen = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    if (lengths[j] + 1 > lengths[i]) {
                        lengths[i] = lengths[j] + 1;
                        counts[i] = counts[j];
                    } else if (lengths[j] + 1 == lengths[i]) {
                        counts[i] += counts[j];
                    }
                }
            }
            maxLen = Math.max(maxLen, lengths[i]);
        }
        int total = 0;
        for (int i = 0; i < n; i++) if (lengths[i] == maxLen) total += counts[i];
        return total;
    }
}""",
        """class Solution:
    def findNumberOfLIS(self, nums: List[int]) -> int:
        n = len(nums)
        if n <= 1: return n
        lengths, counts = [1] * n, [1] * n
        max_len = 1
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i]:
                    if lengths[j] + 1 > lengths[i]:
                        lengths[i] = lengths[j] + 1
                        counts[i] = counts[j]
                    elif lengths[j] + 1 == lengths[i]:
                        counts[i] += counts[j]
            max_len = max(max_len, lengths[i])
        return sum(c for l, c in zip(lengths, counts) if l == max_len)""",
        """function findNumberOfLIS(nums: number[]): number {
    const n = nums.length;
    if (n <= 1) return n;
    const lengths = new Array(n).fill(1), counts = new Array(n).fill(1);
    let maxLen = 1;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                if (lengths[j] + 1 > lengths[i]) {
                    lengths[i] = lengths[j] + 1;
                    counts[i] = counts[j];
                } else if (lengths[j] + 1 === lengths[i]) {
                    counts[i] += counts[j];
                }
            }
        }
        maxLen = Math.max(maxLen, lengths[i]);
    }
    let total = 0;
    for (let i = 0; i < n; i++) if (lengths[i] === maxLen) total += counts[i];
    return total;
}"""
    )
]

# 20510: Longest Bitonic Subsequence
DP_SOLUTIONS[20510] = [
    make_approach(
        "LIS from Left and LDS from Right",
        "Compute lis[i] (longest increasing ending at i) and lds[i] (longest decreasing starting at i). Max bitonic length is max(lis[i] + lds[i] - 1).",
        "O(N^2)", "O(N)",
        """class Solution {
public:
    int LongestBitonicSequence(int n, vector<int>& nums) {
        vector<int> lis(n, 1), lds(n, 1);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) lis[i] = max(lis[i], lis[j] + 1);
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            for (int j = n - 1; j > i; j--) {
                if (nums[j] < nums[i]) lds[i] = max(lds[i], lds[j] + 1);
            }
        }
        int maxBitonic = 0;
        for (int i = 0; i < n; i++) {
            maxBitonic = max(maxBitonic, lis[i] + lds[i] - 1);
        }
        return maxBitonic;
    }
};""",
        """class Solution {
    public static int LongestBitonicSequence(int n, int[] nums) {
        int[] lis = new int[n], lds = new int[n];
        Arrays.fill(lis, 1); Arrays.fill(lds, 1);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) lis[i] = Math.max(lis[i], lis[j] + 1);
            }
        }
        for (int i = n - 1; i >= 0; i--) {
            for (int j = n - 1; j > i; j--) {
                if (nums[j] < nums[i]) lds[i] = Math.max(lds[i], lds[j] + 1);
            }
        }
        int maxBitonic = 0;
        for (int i = 0; i < n; i++) {
            maxBitonic = Math.max(maxBitonic, lis[i] + lds[i] - 1);
        }
        return maxBitonic;
    }
}""",
        """class Solution:
    def LongestBitonicSequence(self, n: int, nums: List[int]) -> int:
        lis, lds = [1] * n, [1] * n
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i]: lis[i] = max(lis[i], lis[j] + 1)
        for i in range(n - 1, -1, -1):
            for j in range(n - 1, i, -1):
                if nums[j] < nums[i]: lds[i] = max(lds[i], lds[j] + 1)
        return max(lis[i] + lds[i] - 1 for i in range(n))""",
        """function LongestBitonicSequence(n: number, nums: number[]): number {
    const lis = new Array(n).fill(1), lds = new Array(n).fill(1);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) lis[i] = Math.max(lis[i], lis[j] + 1);
        }
    }
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j > i; j--) {
            if (nums[j] < nums[i]) lds[i] = Math.max(lds[i], lds[j] + 1);
        }
    }
    let maxBitonic = 0;
    for (let i = 0; i < n; i++) {
        maxBitonic = Math.max(maxBitonic, lis[i] + lds[i] - 1);
    }
    return maxBitonic;
}"""
    )
]

# 20511: Largest Divisible Subset
DP_SOLUTIONS[20511] = [
    make_approach(
        "Sorted LIS DP with Parent Backtracking",
        "Sort nums ascending. If nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i], update dp[i] and parent[i] = j. Backtrack from max index to reconstruct subset.",
        "O(N^2)", "O(N)",
        """class Solution {
public:
    vector<int> largestDivisibleSubset(vector<int>& nums) {
        int n = nums.size();
        sort(nums.begin(), nums.end());
        vector<int> dp(n, 1), parent(n, -1);
        int maxIdx = 0, maxLen = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    parent[i] = j;
                }
            }
            if (dp[i] > maxLen) { maxLen = dp[i]; maxIdx = i; }
        }
        vector<int> res;
        for (int cur = maxIdx; cur != -1; cur = parent[cur]) res.push_back(nums[cur]);
        reverse(res.begin(), res.end());
        return res;
    }
};""",
        """class Solution {
    public List<Integer> largestDivisibleSubset(int[] nums) {
        int n = nums.length;
        Arrays.sort(nums);
        int[] dp = new int[n], parent = new int[n];
        Arrays.fill(dp, 1); Arrays.fill(parent, -1);
        int maxIdx = 0, maxLen = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    parent[i] = j;
                }
            }
            if (dp[i] > maxLen) { maxLen = dp[i]; maxIdx = i; }
        }
        List<Integer> res = new ArrayList<>();
        for (int cur = maxIdx; cur != -1; cur = parent[cur]) res.add(nums[cur]);
        Collections.reverse(res);
        return res;
    }
}""",
        """class Solution:
    def largestDivisibleSubset(self, nums: List[int]) -> List[int]:
        n = len(nums)
        nums.sort()
        dp = [1] * n
        parent = [-1] * n
        max_idx, max_len = 0, 1
        for i in range(n):
            for j in range(i):
                if nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i]:
                    dp[i] = dp[j] + 1
                    parent[i] = j
            if dp[i] > max_len: max_len, max_idx = dp[i], i
        res = []
        cur = max_idx
        while cur != -1:
            res.append(nums[cur])
            cur = parent[cur]
        return res[::-1]""",
        """function largestDivisibleSubset(nums: number[]): number[] {
    const n = nums.length;
    nums.sort((a, b) => a - b);
    const dp = new Array(n).fill(1);
    const parent = new Array(n).fill(-1);
    let maxIdx = 0, maxLen = 1;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[i] % nums[j] === 0 && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                parent[i] = j;
            }
        }
        if (dp[i] > maxLen) { maxLen = dp[i]; maxIdx = i; }
    }
    const res: number[] = [];
    for (let cur = maxIdx; cur !== -1; cur = parent[cur]) res.push(nums[cur]);
    return res.reverse();
}"""
    )
]

# 20513: Maximum envelopes (Russian Doll Envelopes)
DP_SOLUTIONS[20513] = [
    make_approach(
        "Sort by Width ASC / Height DESC + LIS on Height",
        "Sort envelopes by width ascending, and by height descending when widths tie. Then compute LIS on heights in O(N log N) using binary search (patience sorting).",
        "O(N log N)", "O(N)",
        """class Solution {
public:
    int maxEnvelopes(vector<vector<int>>& env) {
        sort(env.begin(), env.end(), [](const vector<int>& a, const vector<int>& b) {
            return a[0] == b[0] ? a[1] > b[1] : a[0] < b[0];
        });
        vector<int> lis;
        for (auto& e : env) {
            int h = e[1];
            auto it = lower_bound(lis.begin(), lis.end(), h);
            if (it == lis.end()) lis.push_back(h);
            else *it = h;
        }
        return lis.size();
    }
};""",
        """class Solution {
    public int maxEnvelopes(int[][] env) {
        Arrays.sort(env, (a, b) -> a[0] == b[0] ? Integer.compare(b[1], a[1]) : Integer.compare(a[0], b[0]));
        int[] lis = new int[env.length];
        int len = 0;
        for (int[] e : env) {
            int h = e[1];
            int idx = Arrays.binarySearch(lis, 0, len, h);
            if (idx < 0) idx = -(idx + 1);
            lis[idx] = h;
            if (idx == len) len++;
        }
        return len;
    }
}""",
        """class Solution:
    def maxEnvelopes(self, env: List[List[int]]) -> int:
        import bisect
        env.sort(key=lambda x: (x[0], -x[1]))
        lis = []
        for _, h in env:
            idx = bisect.bisect_left(lis, h)
            if idx == len(lis): lis.append(h)
            else: lis[idx] = h
        return len(lis)""",
        """function maxEnvelopes(env: number[][]): number {
    env.sort((a, b) => a[0] === b[0] ? b[1] - a[1] : a[0] - b[0]);
    const lis: number[] = [];
    for (const [, h] of env) {
        let left = 0, right = lis.length;
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (lis[mid] < h) left = mid + 1;
            else right = mid;
        }
        if (left === lis.length) lis.push(h);
        else lis[left] = h;
    }
    return lis.length;
}"""
    )
]

# 20517: Boolean Parenthesization
DP_SOLUTIONS[20517] = [
    make_approach(
        "Interval Matrix DP (True/False Partitioning)",
        "For each substring s[i..j] and operator at k, compute combinations of left true/false and right true/false to count ways yielding TRUE modulo 1003.",
        "O(N^3)", "O(N^2)",
        """class Solution {
public:
    int countWays(int N, string S) {
        int mod = 1003;
        int n = (N + 1) / 2;
        vector<vector<int>> T(n, vector<int>(n, 0)), F(n, vector<int>(n, 0));
        for (int i = 0; i < n; i++) {
            if (S[2 * i] == 'T') T[i][i] = 1;
            else F[i][i] = 1;
        }
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;
                for (int k = i; k < j; k++) {
                    char op = S[2 * k + 1];
                    long long totalL = (T[i][k] + F[i][k]) % mod;
                    long long totalR = (T[k + 1][j] + F[k + 1][j]) % mod;
                    if (op == '&') {
                        T[i][j] = (T[i][j] + T[i][k] * T[k + 1][j]) % mod;
                        F[i][j] = (F[i][j] + totalL * totalR - T[i][k] * T[k + 1][j] + mod * mod) % mod;
                    } else if (op == '|') {
                        F[i][j] = (F[i][j] + F[i][k] * F[k + 1][j]) % mod;
                        T[i][j] = (T[i][j] + totalL * totalR - F[i][k] * F[k + 1][j] + mod * mod) % mod;
                    } else if (op == '^') {
                        T[i][j] = (T[i][j] + T[i][k] * F[k + 1][j] + F[i][k] * T[k + 1][j]) % mod;
                        F[i][j] = (F[i][j] + T[i][k] * T[k + 1][j] + F[i][k] * F[k + 1][j]) % mod;
                    }
                }
            }
        }
        return T[0][n - 1];
    }
};""",
        """class Solution {
    static int countWays(int N, String S) {
        int mod = 1003;
        int n = (N + 1) / 2;
        int[][] T = new int[n][n], F = new int[n][n];
        for (int i = 0; i < n; i++) {
            if (S.charAt(2 * i) == 'T') T[i][i] = 1;
            else F[i][i] = 1;
        }
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;
                for (int k = i; k < j; k++) {
                    char op = S.charAt(2 * k + 1);
                    int totalL = (T[i][k] + F[i][k]) % mod;
                    int totalR = (T[k + 1][j] + F[k + 1][j]) % mod;
                    if (op == '&') {
                        T[i][j] = (T[i][j] + T[i][k] * T[k + 1][j]) % mod;
                        F[i][j] = (int)((F[i][j] + 1L * totalL * totalR - 1L * T[i][k] * T[k + 1][j] + 1003L * 1003) % mod);
                    } else if (op == '|') {
                        F[i][j] = (F[i][j] + F[i][k] * F[k + 1][j]) % mod;
                        T[i][j] = (int)((T[i][j] + 1L * totalL * totalR - 1L * F[i][k] * F[k + 1][j] + 1003L * 1003) % mod);
                    } else if (op == '^') {
                        T[i][j] = (T[i][j] + T[i][k] * F[k + 1][j] + F[i][k] * T[k + 1][j]) % mod;
                        F[i][j] = (F[i][j] + T[i][k] * T[k + 1][j] + F[i][k] * F[k + 1][j]) % mod;
                    }
                }
            }
        }
        return T[0][n - 1];
    }
}""",
        """class Solution:
    def countWays(self, N: int, S: str) -> int:
        mod = 1003
        n = (N + 1) // 2
        T = [[0] * n for _ in range(n)]
        F = [[0] * n for _ in range(n)]
        for i in range(n):
            if S[2 * i] == 'T': T[i][i] = 1
            else: F[i][i] = 1
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                for k in range(i, j):
                    op = S[2 * k + 1]
                    tot_l = (T[i][k] + F[i][k]) % mod
                    tot_r = (T[k + 1][j] + F[k + 1][j]) % mod
                    if op == '&':
                        T[i][j] = (T[i][j] + T[i][k] * T[k + 1][j]) % mod
                        F[i][j] = (F[i][j] + tot_l * tot_r - T[i][k] * T[k + 1][j]) % mod
                    elif op == '|':
                        F[i][j] = (F[i][j] + F[i][k] * F[k + 1][j]) % mod
                        T[i][j] = (T[i][j] + tot_l * tot_r - F[i][k] * F[k + 1][j]) % mod
                    elif op == '^':
                        T[i][j] = (T[i][j] + T[i][k] * F[k + 1][j] + F[i][k] * T[k + 1][j]) % mod
                        F[i][j] = (F[i][j] + T[i][k] * T[k + 1][j] + F[i][k] * F[k + 1][j]) % mod
        return T[0][n - 1]""",
        """function countWays(N: number, S: string): number {
    const mod = 1003;
    const n = Math.floor((N + 1) / 2);
    const T: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
    const F: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        if (S[2 * i] === 'T') T[i][i] = 1;
        else F[i][i] = 1;
    }
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i <= n - len; i++) {
            const j = i + len - 1;
            for (let k = i; k < j; k++) {
                const op = S[2 * k + 1];
                const totalL = (T[i][k] + F[i][k]) % mod;
                const totalR = (T[k + 1][j] + F[k + 1][j]) % mod;
                if (op === '&') {
                    T[i][j] = (T[i][j] + T[i][k] * T[k + 1][j]) % mod;
                    F[i][j] = (F[i][j] + totalL * totalR - T[i][k] * T[k + 1][j] + mod * mod) % mod;
                } else if (op === '|') {
                    F[i][j] = (F[i][j] + F[i][k] * F[k + 1][j]) % mod;
                    T[i][j] = (T[i][j] + totalL * totalR - F[i][k] * F[k + 1][j] + mod * mod) % mod;
                } else if (op === '^') {
                    T[i][j] = (T[i][j] + T[i][k] * F[k + 1][j] + F[i][k] * T[k + 1][j]) % mod;
                    F[i][j] = (F[i][j] + T[i][k] * T[k + 1][j] + F[i][k] * F[k + 1][j]) % mod;
                }
            }
        }
    }
    return T[0][n - 1];
}"""
    )
]

# 20519: Egg Dropping
DP_SOLUTIONS[20519] = [
    make_approach(
        "Egg Dropping Moves DP",
        "Let dp[m][k] be the maximum floors testable with m moves and k eggs. dp[m][k] = dp[m-1][k-1] + dp[m-1][k] + 1. Stop when dp[m][k] >= N.",
        "O(K * log N)", "O(K)",
        """class Solution {
public:
    int eggDrop(int k, int n) {
        vector<int> dp(k + 1, 0);
        int m = 0;
        while (dp[k] < n) {
            m++;
            for (int i = k; i >= 1; i--) {
                dp[i] = dp[i] + dp[i - 1] + 1;
            }
        }
        return m;
    }
};""",
        """class Solution {
    static int eggDrop(int n, int k) {
        // n is eggs, k is floors
        int[] dp = new int[n + 1];
        int m = 0;
        while (dp[n] < k) {
            m++;
            for (int i = n; i >= 1; i--) {
                dp[i] = dp[i] + dp[i - 1] + 1;
            }
        }
        return m;
    }
}""",
        """class Solution:
    def eggDrop(self, n: int, k: int) -> int:
        dp = [0] * (n + 1)
        m = 0
        while dp[n] < k:
            m += 1
            for i in range(n, 0, -1):
                dp[i] = dp[i] + dp[i - 1] + 1
        return m""",
        """function eggDrop(n: number, k: number): number {
    const dp = new Array(n + 1).fill(0);
    let m = 0;
    while (dp[n] < k) {
        m++;
        for (let i = n; i >= 1; i--) {
            dp[i] = dp[i] + dp[i - 1] + 1;
        }
    }
    return m;
}"""
    )
]

# 20520: Optimal Strategy for a Game
DP_SOLUTIONS[20520] = [
    make_approach(
        "Minimax Interval DP",
        "dp[i][j] = max(arr[i] + min(dp[i+2][j], dp[i+1][j-1]), arr[j] + min(dp[i+1][j-1], dp[i][j-2])).",
        "O(N^2)", "O(N^2)",
        """class Solution {
public:
    long long maximumAmount(int n, int arr[]) {
        vector<vector<long long>> dp(n, vector<long long>(n, 0));
        for (int len = 1; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;
                long long x = (i + 2 <= j) ? dp[i + 2][j] : 0;
                long long y = (i + 1 <= j - 1) ? dp[i + 1][j - 1] : 0;
                long long z = (i <= j - 2) ? dp[i][j - 2] : 0;
                dp[i][j] = max(arr[i] + min(x, y), arr[j] + min(y, z));
            }
        }
        return dp[0][n - 1];
    }
};""",
        """class Solution {
    static long maximumAmount(int arr[], int n) {
        long[][] dp = new long[n][n];
        for (int len = 1; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;
                long x = (i + 2 <= j) ? dp[i + 2][j] : 0;
                long y = (i + 1 <= j - 1) ? dp[i + 1][j - 1] : 0;
                long z = (i <= j - 2) ? dp[i][j - 2] : 0;
                dp[i][j] = Math.max(arr[i] + Math.min(x, y), arr[j] + Math.min(y, z));
            }
        }
        return dp[0][n - 1];
    }
}""",
        """class Solution:
    def maximumAmount(self, arr: List[int], n: int) -> int:
        dp = [[0] * n for _ in range(n)]
        for length in range(1, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                x = dp[i + 2][j] if i + 2 <= j else 0
                y = dp[i + 1][j - 1] if i + 1 <= j - 1 else 0
                z = dp[i][j - 2] if i <= j - 2 else 0
                dp[i][j] = max(arr[i] + min(x, y), arr[j] + min(y, z))
        return dp[0][n - 1]""",
        """function maximumAmount(arr: number[], n: number): number {
    const dp: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let len = 1; len <= n; len++) {
        for (let i = 0; i <= n - len; i++) {
            const j = i + len - 1;
            const x = i + 2 <= j ? dp[i + 2][j] : 0;
            const y = i + 1 <= j - 1 ? dp[i + 1][j - 1] : 0;
            const z = i <= j - 2 ? dp[i][j - 2] : 0;
            dp[i][j] = Math.max(arr[i] + Math.min(x, y), arr[j] + Math.min(y, z));
        }
    }
    return dp[0][n - 1];
}"""
    )
]

print(f"Loaded {len(DP_SOLUTIONS)} Dynamic Programming solutions!")
