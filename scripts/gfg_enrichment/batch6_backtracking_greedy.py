# Authentic implementations for Backtracking (5) and Greedy (12) problems (Batch 6 Part 1)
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

BT_GREEDY_SOLUTIONS = {}

# 20270: Backtracking (Rat in a Maze)
BT_GREEDY_SOLUTIONS[20270] = [
    make_approach(
        "Backtracking DFS with Path Tracking",
        "From (0,0), explore directions (D, L, R, U) in lexicographical order. Mark visited cells to avoid cycles and backtrack upon dead ends.",
        "O(4^(N^2))", "O(N^2)",
        """class Solution {
    void dfs(int r, int c, vector<vector<int>>& mat, int n, string path, vector<string>& res) {
        if (r < 0 || c < 0 || r >= n || c >= n || mat[r][c] == 0) return;
        if (r == n - 1 && c == n - 1) { res.push_back(path); return; }
        mat[r][c] = 0;
        dfs(r + 1, c, mat, n, path + "D", res);
        dfs(r, c - 1, mat, n, path + "L", res);
        dfs(r, c + 1, mat, n, path + "R", res);
        dfs(r - 1, c, mat, n, path + "U", res);
        mat[r][c] = 1;
    }
public:
    vector<string> findPath(vector<vector<int>>& mat) {
        vector<string> res;
        int n = mat.size();
        if (mat[0][0] == 0 || mat[n - 1][n - 1] == 0) return res;
        dfs(0, 0, mat, n, "", res);
        return res;
    }
};""",
        """class Solution {
    private void dfs(int r, int c, int[][] mat, int n, String path, ArrayList<String> res) {
        if (r < 0 || c < 0 || r >= n || c >= n || mat[r][c] == 0) return;
        if (r == n - 1 && c == n - 1) { res.add(path); return; }
        mat[r][c] = 0;
        dfs(r + 1, c, mat, n, path + "D", res);
        dfs(r, c - 1, mat, n, path + "L", res);
        dfs(r, c + 1, mat, n, path + "R", res);
        dfs(r - 1, c, mat, n, path + "U", res);
        mat[r][c] = 1;
    }
    public ArrayList<String> findPath(int[][] mat) {
        ArrayList<String> res = new ArrayList<>();
        int n = mat.length;
        if (mat[0][0] == 0 || mat[n - 1][n - 1] == 0) return res;
        dfs(0, 0, mat, n, "", res);
        return res;
    }
}""",
        """class Solution:
    def findPath(self, mat: List[List[int]]) -> List[str]:
        n = len(mat)
        if mat[0][0] == 0 or mat[n - 1][n - 1] == 0: return []
        res = []
        def dfs(r, c, path):
            if r < 0 or c < 0 or r >= n or c >= n or mat[r][c] == 0: return
            if r == n - 1 and c == n - 1:
                res.append(path)
                return
            mat[r][c] = 0
            dfs(r + 1, c, path + 'D')
            dfs(r, c - 1, path + 'L')
            dfs(r, c + 1, path + 'R')
            dfs(r - 1, c, path + 'U')
            mat[r][c] = 1
        dfs(0, 0, "")
        return res""",
        """function findPath(mat: number[][]): string[] {
    const n = mat.length;
    if (mat[0][0] === 0 || mat[n - 1][n - 1] === 0) return [];
    const res: string[] = [];
    function dfs(r: number, c: number, path: string) {
        if (r < 0 || c < 0 || r >= n || c >= n || mat[r][c] === 0) return;
        if (r === n - 1 && c === n - 1) { res.push(path); return; }
        mat[r][c] = 0;
        dfs(r + 1, c, path + "D");
        dfs(r, c - 1, path + "L");
        dfs(r, c + 1, path + "R");
        dfs(r - 1, c, path + "U");
        mat[r][c] = 1;
    }
    dfs(0, 0, "");
    return res;
}"""
    )
]

# 20274: N Queen Problem
BT_GREEDY_SOLUTIONS[20274] = [
    make_approach(
        "Column and Diagonal Hashing Backtracking",
        "Place queens row by row. Track occupied columns, main diagonals (r - c), and anti-diagonals (r + c) using hash sets or boolean arrays in O(1).",
        "O(N!)", "O(N)",
        """class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> res;
        vector<string> board(n, string(n, '.'));
        vector<bool> cols(n, false), d1(2 * n, false), d2(2 * n, false);
        dfs(0, n, board, cols, d1, d2, res);
        return res;
    }
private:
    void dfs(int r, int n, vector<string>& b, vector<bool>& c, vector<bool>& d1, vector<bool>& d2, vector<vector<string>>& res) {
        if (r == n) { res.push_back(b); return; }
        for (int col = 0; col < n; col++) {
            if (c[col] || d1[r - col + n] || d2[r + col]) continue;
            b[r][col] = 'Q';
            c[col] = d1[r - col + n] = d2[r + col] = true;
            dfs(r + 1, n, b, c, d1, d2, res);
            b[r][col] = '.';
            c[col] = d1[r - col + n] = d2[r + col] = false;
        }
    }
};""",
        """class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        boolean[] cols = new boolean[n], d1 = new boolean[2 * n], d2 = new boolean[2 * n];
        dfs(0, n, board, cols, d1, d2, res);
        return res;
    }
    private void dfs(int r, int n, char[][] b, boolean[] c, boolean[] d1, boolean[] d2, List<List<String>> res) {
        if (r == n) {
            List<String> cur = new ArrayList<>();
            for (char[] row : b) cur.add(new String(row));
            res.add(cur);
            return;
        }
        for (int col = 0; col < n; col++) {
            if (c[col] || d1[r - col + n] || d2[r + col]) continue;
            b[r][col] = 'Q';
            c[col] = d1[r - col + n] = d2[r + col] = true;
            dfs(r + 1, n, b, c, d1, d2, res);
            b[r][col] = '.';
            c[col] = d1[r - col + n] = d2[r + col] = false;
        }
    }
}""",
        """class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        res = []
        board = [["."] * n for _ in range(n)]
        cols, d1, d2 = set(), set(), set()
        def dfs(r):
            if r == n:
                res.append(["".join(row) for row in board])
                return
            for c in range(n):
                if c in cols or (r - c) in d1 or (r + c) in d2: continue
                board[r][c] = "Q"
                cols.add(c); d1.add(r - c); d2.add(r + c)
                dfs(r + 1)
                board[r][c] = "."
                cols.remove(c); d1.remove(r - c); d2.remove(r + c)
        dfs(0)
        return res""",
        """function solveNQueens(n: number): string[][] {
    const res: string[][] = [];
    const board: string[][] = Array.from({ length: n }, () => new Array(n).fill('.'));
    const cols = new Set<number>(), d1 = new Set<number>(), d2 = new Set<number>();
    function dfs(r: number) {
        if (r === n) {
            res.push(board.map(row => row.join("")));
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
            board[r][c] = 'Q';
            cols.add(c); d1.add(r - c); d2.add(r + c);
            dfs(r + 1);
            board[r][c] = '.';
            cols.delete(c); d1.delete(r - c); d2.delete(r + c);
        }
    }
    dfs(0);
    return res;
}"""
    )
]

# 20277: Knight's Tour
BT_GREEDY_SOLUTIONS[20277] = [
    make_approach(
        "Backtracking Knight Moves",
        "Place knight moves numbered 0 through N^2 - 1. From current cell (r, c), try all 8 valid L-shaped knight moves.",
        "O(8^(N^2))", "O(N^2)",
        """class Solution {
    int dx[8] = {2, 1, -1, -2, -2, -1, 1, 2};
    int dy[8] = {1, 2, 2, 1, -1, -2, -2, -1};
    bool solve(int r, int c, int move, int n, vector<vector<int>>& board) {
        if (move == n * n) return true;
        for (int i = 0; i < 8; i++) {
            int nr = r + dx[i], nc = c + dy[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < n && board[nr][nc] == -1) {
                board[nr][nc] = move;
                if (solve(nr, nc, move + 1, n, board)) return true;
                board[nr][nc] = -1;
            }
        }
        return false;
    }
public:
    vector<vector<int>> knightTour(int n) {
        vector<vector<int>> board(n, vector<int>(n, -1));
        board[0][0] = 0;
        solve(0, 0, 1, n, board);
        return board;
    }
};""",
        """class Solution {
    private static final int[] dx = {2, 1, -1, -2, -2, -1, 1, 2};
    private static final int[] dy = {1, 2, 2, 1, -1, -2, -2, -1};
    public int[][] knightTour(int n) {
        int[][] board = new int[n][n];
        for (int[] row : board) Arrays.fill(row, -1);
        board[0][0] = 0;
        solve(0, 0, 1, n, board);
        return board;
    }
    private boolean solve(int r, int c, int move, int n, int[][] board) {
        if (move == n * n) return true;
        for (int i = 0; i < 8; i++) {
            int nr = r + dx[i], nc = c + dy[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < n && board[nr][nc] == -1) {
                board[nr][nc] = move;
                if (solve(nr, nc, move + 1, n, board)) return true;
                board[nr][nc] = -1;
            }
        }
        return false;
    }
}""",
        """class Solution:
    def knightTour(self, n: int) -> List[List[int]]:
        board = [[-1] * n for _ in range(n)]
        board[0][0] = 0
        moves = [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)]
        def solve(r, c, move):
            if move == n * n: return True
            for dr, dc in moves:
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and board[nr][nc] == -1:
                    board[nr][nc] = move
                    if solve(nr, nc, move + 1): return True
                    board[nr][nc] = -1
            return False
        solve(0, 0, 1)
        return board""",
        """function knightTour(n: number): number[][] {
    const board: number[][] = Array.from({ length: n }, () => new Array(n).fill(-1));
    board[0][0] = 0;
    const dx = [2, 1, -1, -2, -2, -1, 1, 2];
    const dy = [1, 2, 2, 1, -1, -2, -2, -1];
    function solve(r: number, c: number, move: number): boolean {
        if (move === n * n) return true;
        for (let i = 0; i < 8; i++) {
            const nr = r + dx[i], nc = c + dy[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < n && board[nr][nc] === -1) {
                board[nr][nc] = move;
                if (solve(nr, nc, move + 1)) return true;
                board[nr][nc] = -1;
            }
        }
        return false;
    }
    solve(0, 0, 1);
    return board;
}"""
    )
]

# 20278: Palindromic Partitions
BT_GREEDY_SOLUTIONS[20278] = [
    make_approach(
        "Backtracking with Palindrome Substring Check",
        "Partition string at each index if prefix s[start..end] is palindrome. Recurse for the remainder of the string and backtrack.",
        "O(N * 2^N)", "O(N)",
        """class Solution {
    bool isPalindrome(const string& s, int l, int r) {
        while (l < r) {
            if (s[l++] != s[r--]) return false;
        }
        return true;
    }
    void dfs(int start, const string& s, vector<string>& path, vector<vector<string>>& res) {
        if (start == s.size()) { res.push_back(path); return; }
        for (int end = start; end < s.size(); end++) {
            if (isPalindrome(s, start, end)) {
                path.push_back(s.substr(start, end - start + 1));
                dfs(end + 1, s, path, res);
                path.pop_back();
            }
        }
    }
public:
    vector<vector<string>> partition(string s) {
        vector<vector<string>> res;
        vector<string> path;
        dfs(0, s, path, res);
        return res;
    }
};""",
        """class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> res = new ArrayList<>();
        dfs(0, s, new ArrayList<>(), res);
        return res;
    }
    private void dfs(int start, String s, List<String> path, List<List<String>> res) {
        if (start == s.length()) { res.add(new ArrayList<>(path)); return; }
        for (int end = start; end < s.length(); end++) {
            if (isPalindrome(s, start, end)) {
                path.add(s.substring(start, end + 1));
                dfs(end + 1, s, path, res);
                path.remove(path.size() - 1);
            }
        }
    }
    private boolean isPalindrome(String s, int l, int r) {
        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
        return true;
    }
}""",
        """class Solution:
    def partition(self, s: str) -> List[List[str]]:
        res = []
        def dfs(start, path):
            if start == len(s):
                res.append(list(path))
                return
            for end in range(start, len(s)):
                sub = s[start:end + 1]
                if sub == sub[::-1]:
                    path.append(sub)
                    dfs(end + 1, path)
                    path.pop()
        dfs(0, [])
        return res""",
        """function partition(s: string): string[][] {
    const res: string[][] = [];
    function isPalindrome(str: string, l: number, r: number): boolean {
        while (l < r) if (str[l++] !== str[r--]) return false;
        return true;
    }
    function dfs(start: number, path: string[]) {
        if (start === s.length) { res.push([...path]); return; }
        for (let end = start; end < s.length; end++) {
            if (isPalindrome(s, start, end)) {
                path.push(s.slice(start, end + 1));
                dfs(end + 1, path);
                path.pop();
            }
        }
    }
    dfs(0, []);
    return res;
}"""
    )
]

# 20279: M-Coloring Problem
BT_GREEDY_SOLUTIONS[20279] = [
    make_approach(
        "Backtracking Vertex Coloring",
        "Color vertices one by one from 0 to V-1. For each vertex, try colors 1 to M that are not used by any adjacent neighbor.",
        "O(M^V)", "O(V)",
        """class Solution {
    bool isSafe(int u, int c, int n, bool graph[101][101], vector<int>& color) {
        for (int v = 0; v < n; v++) {
            if (graph[u][v] && color[v] == c) return false;
        }
        return true;
    }
    bool solve(int u, int m, int n, bool graph[101][101], vector<int>& color) {
        if (u == n) return true;
        for (int c = 1; c <= m; c++) {
            if (isSafe(u, c, n, graph, color)) {
                color[u] = c;
                if (solve(u + 1, m, n, graph, color)) return true;
                color[u] = 0;
            }
        }
        return false;
    }
public:
    bool graphColoring(bool graph[101][101], int m, int n) {
        vector<int> color(n, 0);
        return solve(0, m, n, graph, color);
    }
};""",
        """class Solution {
    private boolean isSafe(int u, int c, int n, boolean[][] graph, int[] color) {
        for (int v = 0; v < n; v++) {
            if (graph[u][v] && color[v] == c) return false;
        }
        return true;
    }
    private boolean solve(int u, int m, int n, boolean[][] graph, int[] color) {
        if (u == n) return true;
        for (int c = 1; c <= m; c++) {
            if (isSafe(u, c, n, graph, color)) {
                color[u] = c;
                if (solve(u + 1, m, n, graph, color)) return true;
                color[u] = 0;
            }
        }
        return false;
    }
    public boolean graphColoring(boolean[][] graph, int m, int n) {
        int[] color = new int[n];
        return solve(0, m, n, graph, color);
    }
}""",
        """class Solution:
    def graphColoring(self, graph: List[List[int]], m: int, n: int) -> bool:
        color = [0] * n
        def is_safe(u, c):
            for v in range(n):
                if graph[u][v] and color[v] == c: return False
            return True
        def solve(u):
            if u == n: return True
            for c in range(1, m + 1):
                if is_safe(u, c):
                    color[u] = c
                    if solve(u + 1): return True
                    color[u] = 0
            return False
        return solve(0)""",
        """function graphColoring(graph: boolean[][], m: number, n: number): boolean {
    const color = new Array(n).fill(0);
    function isSafe(u: number, c: number): boolean {
        for (let v = 0; v < n; v++) {
            if (graph[u][v] && color[v] === c) return false;
        }
        return true;
    }
    function solve(u: number): boolean {
        if (u === n) return true;
        for (let c = 1; c <= m; c++) {
            if (isSafe(u, c)) {
                color[u] = c;
                if (solve(u + 1)) return true;
                color[u] = 0;
            }
        }
        return false;
    }
    return solve(0);
}"""
    )
]

# 20454: Greedy (Fractional Knapsack)
BT_GREEDY_SOLUTIONS[20454] = [
    make_approach(
        "Value-to-Weight Ratio Greedy Selection",
        "Sort items descending by value-to-weight ratio. Greedily take as much of each item as fits within the remaining capacity W.",
        "O(N log N)", "O(1)",
        """struct Item { int value, weight; };

class Solution {
public:
    double fractionalKnapsack(int w, vector<Item>& arr, int n) {
        sort(arr.begin(), arr.end(), [](const Item& a, const Item& b) {
            return (double)a.value / a.weight > (double)b.value / b.weight;
        });
        double totalVal = 0.0;
        int curWeight = 0;
        for (int i = 0; i < n; i++) {
            if (curWeight + arr[i].weight <= w) {
                curWeight += arr[i].weight;
                totalVal += arr[i].value;
            } else {
                int remain = w - curWeight;
                totalVal += arr[i].value * ((double)remain / arr[i].weight);
                break;
            }
        }
        return totalVal;
    }
};""",
        """class Item { int value, weight; Item(int v, int w) { value = v; weight = w; } }

class Solution {
    public double fractionalKnapsack(int w, Item[] arr, int n) {
        Arrays.sort(arr, (a, b) -> Double.compare((double)b.value / b.weight, (double)a.value / a.weight));
        double totalVal = 0.0;
        int curWeight = 0;
        for (int i = 0; i < n; i++) {
            if (curWeight + arr[i].weight <= w) {
                curWeight += arr[i].weight;
                totalVal += arr[i].value;
            } else {
                int remain = w - curWeight;
                totalVal += arr[i].value * ((double)remain / arr[i].weight);
                break;
            }
        }
        return totalVal;
    }
}""",
        """class Solution:
    def fractionalKnapsack(self, w: int, arr: List[Tuple[int, int]], n: int) -> float:
        # arr contains (value, weight)
        items = sorted(arr, key=lambda x: x[0] / x[1], reverse=True)
        total_val = 0.0
        cur_weight = 0
        for val, wt in items:
            if cur_weight + wt <= w:
                cur_weight += wt
                total_val += val
            else:
                remain = w - cur_weight
                total_val += val * (remain / wt)
                break
        return total_val""",
        """function fractionalKnapsack(w: number, arr: { value: number; weight: number }[], n: number): number {
    arr.sort((a, b) => b.value / b.weight - a.value / a.weight);
    let totalVal = 0, curWeight = 0;
    for (let i = 0; i < n; i++) {
        if (curWeight + arr[i].weight <= w) {
            curWeight += arr[i].weight;
            totalVal += arr[i].value;
        } else {
            const remain = w - curWeight;
            totalVal += arr[i].value * (remain / arr[i].weight);
            break;
        }
    }
    return totalVal;
}"""
    )
]

# 20458: Smallest Subset Greater Sum
BT_GREEDY_SOLUTIONS[20458] = [
    make_approach(
        "Greedy Largest Elements First",
        "Sort array descending. Greedily add largest elements to subset until subset sum strictly exceeds remaining sum.",
        "O(N log N)", "O(1)",
        """class Solution {
public:
    int minSubset(vector<int>& arr, int n) {
        long long totalSum = 0;
        for (int x : arr) totalSum += x;
        sort(arr.rbegin(), arr.rend());
        long long curSum = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            curSum += arr[i];
            totalSum -= arr[i];
            count++;
            if (curSum > totalSum) break;
        }
        return count;
    }
};""",
        """class Solution {
    public int minSubset(int[] arr, int n) {
        long totalSum = 0;
        for (int x : arr) totalSum += x;
        Arrays.sort(arr);
        long curSum = 0;
        int count = 0;
        for (int i = n - 1; i >= 0; i--) {
            curSum += arr[i];
            totalSum -= arr[i];
            count++;
            if (curSum > totalSum) break;
        }
        return count;
    }
}""",
        """class Solution:
    def minSubset(self, arr: List[int], n: int) -> int:
        total_sum = sum(arr)
        arr.sort(reverse=True)
        cur_sum, count = 0, 0
        for x in arr:
            cur_sum += x
            total_sum -= x
            count += 1
            if cur_sum > total_sum: break
        return count""",
        """function minSubset(arr: number[], n: number): number {
    let totalSum = arr.reduce((a, b) => a + b, 0);
    arr.sort((a, b) => b - a);
    let curSum = 0, count = 0;
    for (let i = 0; i < n; i++) {
        curSum += arr[i];
        totalSum -= arr[i];
        count++;
        if (curSum > totalSum) break;
    }
    return count;
}"""
    )
]

# 20459: Min Notes with Given Sum
BT_GREEDY_SOLUTIONS[20459] = [
    make_approach(
        "Greedy Currency Denomination Allocation",
        "Iterate through sorted currency notes descending (2000, 500, 200, 100, 50, 20, 10, 5, 2, 1). Greedily use as many notes of each denomination as possible.",
        "O(D)", "O(1)",
        """class Solution {
public:
    int minNotes(int amount) {
        vector<int> notes = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};
        int count = 0;
        for (int n : notes) {
            if (amount >= n) {
                count += amount / n;
                amount %= n;
            }
        }
        return count;
    }
};""",
        """class Solution {
    public int minNotes(int amount) {
        int[] notes = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};
        int count = 0;
        for (int n : notes) {
            if (amount >= n) {
                count += amount / n;
                amount %= n;
            }
        }
        return count;
    }
}""",
        """class Solution:
    def minNotes(self, amount: int) -> int:
        notes = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1]
        count = 0
        for n in notes:
            if amount >= n:
                count += amount // n
                amount %= n
        return count""",
        """function minNotes(amount: number): number {
    const notes = [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
    let count = 0;
    for (const n of notes) {
        if (amount >= n) {
            count += Math.floor(amount / n);
            amount %= n;
        }
    }
    return count;
}"""
    )
]

# 20460: Activity Selection
BT_GREEDY_SOLUTIONS[20460] = [
    make_approach(
        "Greedy Earliest Finish Time Selection",
        "Sort activities by finish time ascending. Greedily pick the first activity. For subsequent activities, pick if its start time >= finish time of previous picked activity.",
        "O(N log N)", "O(1)",
        """class Solution {
public:
    int activitySelection(vector<int>& start, vector<int>& end, int n) {
        vector<pair<int, int>> acts(n);
        for (int i = 0; i < n; i++) acts[i] = {end[i], start[i]};
        sort(acts.begin(), acts.end());
        int count = 1, lastEnd = acts[0].first;
        for (int i = 1; i < n; i++) {
            if (acts[i].second > lastEnd) {
                count++;
                lastEnd = acts[i].first;
            }
        }
        return count;
    }
};""",
        """class Solution {
    public int activitySelection(int[] start, int[] end, int n) {
        int[][] acts = new int[n][2];
        for (int i = 0; i < n; i++) { acts[i][0] = end[i]; acts[i][1] = start[i]; }
        Arrays.sort(acts, (a, b) -> Integer.compare(a[0], b[0]));
        int count = 1, lastEnd = acts[0][0];
        for (int i = 1; i < n; i++) {
            if (acts[i][1] > lastEnd) {
                count++;
                lastEnd = acts[i][0];
            }
        }
        return count;
    }
}""",
        """class Solution:
    def activitySelection(self, start: List[int], end: List[int], n: int) -> int:
        acts = sorted(zip(end, start))
        count = 1
        last_end = acts[0][0]
        for e, s in acts[1:]:
            if s > last_end:
                count += 1
                last_end = e
        return count""",
        """function activitySelection(start: number[], end: number[], n: number): number {
    const acts = start.map((s, i) => [end[i], s]);
    acts.sort((a, b) => a[0] - b[0]);
    let count = 1, lastEnd = acts[0][0];
    for (let i = 1; i < n; i++) {
        if (acts[i][1] > lastEnd) {
            count++;
            lastEnd = acts[i][0];
        }
    }
    return count;
}"""
    )
]

# 20461: Huffman Coding
BT_GREEDY_SOLUTIONS[20461] = [
    make_approach(
        "Min-Heap Tree Construction and Preorder Traversal",
        "Insert all character frequencies into min-heap. Repeatedly pop two minimum frequency nodes, merge under a parent node with sum frequency, and reinsert. Perform preorder traversal to generate Huffman codes.",
        "O(N log N)", "O(N)",
        """struct Node {
    char data; int freq;
    Node *left, *right;
    Node(char d, int f) : data(d), freq(f), left(nullptr), right(nullptr) {}
};
struct Compare { bool operator()(Node* l, Node* r) { return l->freq > r->freq; } };

class Solution {
    void preorder(Node* root, string code, vector<string>& res) {
        if (!root) return;
        if (!root->left && !root->right) { res.push_back(code); return; }
        preorder(root->left, code + "0", res);
        preorder(root->right, code + "1", res);
    }
public:
    vector<string> huffmanCodes(string S, vector<int> f, int N) {
        priority_queue<Node*, vector<Node*>, Compare> pq;
        for (int i = 0; i < N; i++) pq.push(new Node(S[i], f[i]));
        while (pq.size() > 1) {
            Node* l = pq.top(); pq.pop();
            Node* r = pq.top(); pq.pop();
            Node* parent = new Node('$', l->freq + r->freq);
            parent->left = l; parent->right = r;
            pq.push(parent);
        }
        vector<string> res;
        preorder(pq.top(), "", res);
        return res;
    }
};""",
        """class Solution {
    static class Node {
        char data; int freq; Node left, right;
        Node(char d, int f) { data = d; freq = f; }
    }
    public ArrayList<String> huffmanCodes(String S, int[] f, int N) {
        PriorityQueue<Node> pq = new PriorityQueue<>((a, b) -> a.freq == b.freq ? 1 : Integer.compare(a.freq, b.freq));
        for (int i = 0; i < N; i++) pq.offer(new Node(S.charAt(i), f[i]));
        while (pq.size() > 1) {
            Node l = pq.poll(), r = pq.poll();
            Node parent = new Node('$', l.freq + r.freq);
            parent.left = l; parent.right = r;
            pq.offer(parent);
        }
        ArrayList<String> res = new ArrayList<>();
        preorder(pq.peek(), "", res);
        return res;
    }
    private void preorder(Node root, String code, ArrayList<String> res) {
        if (root == null) return;
        if (root.left == null && root.right == null) { res.add(code); return; }
        preorder(root.left, code + "0", res);
        preorder(root.right, code + "1", res);
    }
}""",
        """class Solution:
    def huffmanCodes(self, S: str, f: List[int], N: int) -> List[str]:
        import heapq
        # (freq, order, node)
        heap = []
        for i in range(N):
            heapq.heappush(heap, (f[i], i, S[i], None, None))
        count = N
        while len(heap) > 1:
            f1, _, c1, l1, r1 = heapq.heappop(heap)
            f2, _, c2, l2, r2 = heapq.heappop(heap)
            left_node = (f1, c1, l1, r1)
            right_node = (f2, c2, l2, r2)
            heapq.heappush(heap, (f1 + f2, count, '$', left_node, right_node))
            count += 1
        res = []
        def dfs(node, code):
            freq, char, left, right = node
            if not left and not right:
                res.append(code)
                return
            if left: dfs(left, code + "0")
            if right: dfs(right, code + "1")
        dfs((heap[0][0], heap[0][2], heap[0][3], heap[0][4]), "")
        return res""",
        """function huffmanCodes(S: string, f: number[], N: number): string[] {
    class Node {
        constructor(public char: string, public freq: number, public left: Node | null = null, public right: Node | null = null) {}
    }
    const nodes: Node[] = [];
    for (let i = 0; i < N; i++) nodes.push(new Node(S[i], f[i]));
    while (nodes.length > 1) {
        nodes.sort((a, b) => a.freq - b.freq);
        const l = nodes.shift()!;
        const r = nodes.shift()!;
        nodes.push(new Node('$', l.freq + r.freq, l, r));
    }
    const res: string[] = [];
    function preorder(node: Node | null, code: string) {
        if (!node) return;
        if (!node.left && !node.right) { res.push(code); return; }
        preorder(node.left, code + "0");
        preorder(node.right, code + "1");
    }
    preorder(nodes[0], "");
    return res;
}"""
    )
]

# 20463: Job Sequencing Problem
BT_GREEDY_SOLUTIONS[20463] = [
    make_approach(
        "Greedy Profit Order with Latest Available Slot Allocation",
        "Sort jobs descending by profit. For each job, find the latest available time slot <= its deadline. If found, schedule the job and add profit.",
        "O(N * max_deadline)", "O(max_deadline)",
        """struct Job { int id, dead, profit; };

class Solution {
public:
    vector<int> JobScheduling(Job arr[], int n) {
        sort(arr, arr + n, [](const Job& a, const Job& b) { return a.profit > b.profit; });
        int maxDead = 0;
        for (int i = 0; i < n; i++) maxDead = max(maxDead, arr[i].dead);
        vector<int> slot(maxDead + 1, -1);
        int countJobs = 0, totalProfit = 0;
        for (int i = 0; i < n; i++) {
            for (int j = arr[i].dead; j > 0; j--) {
                if (slot[j] == -1) {
                    slot[j] = arr[i].id;
                    countJobs++;
                    totalProfit += arr[i].profit;
                    break;
                }
            }
        }
        return {countJobs, totalProfit};
    }
};""",
        """class Job { int id, dead, profit; }

class Solution {
    int[] JobScheduling(Job arr[], int n) {
        Arrays.sort(arr, (a, b) -> Integer.compare(b.profit, a.profit));
        int maxDead = 0;
        for (Job j : arr) maxDead = Math.max(maxDead, j.dead);
        int[] slot = new int[maxDead + 1];
        Arrays.fill(slot, -1);
        int count = 0, profit = 0;
        for (int i = 0; i < n; i++) {
            for (int j = arr[i].dead; j > 0; j--) {
                if (slot[j] == -1) {
                    slot[j] = arr[i].id;
                    count++;
                    profit += arr[i].profit;
                    break;
                }
            }
        }
        return new int[]{count, profit};
    }
}""",
        """class Solution:
    def JobScheduling(self, Jobs, n):
        # Jobs is list of [id, deadline, profit]
        jobs = sorted(Jobs, key=lambda x: x[2], reverse=True)
        max_dead = max(j[1] for j in jobs)
        slot = [-1] * (max_dead + 1)
        count, profit = 0, 0
        for j in jobs:
            for s in range(j[1], 0, -1):
                if slot[s] == -1:
                    slot[s] = j[0]
                    count += 1
                    profit += j[2]
                    break
        return [count, profit]""",
        """function jobScheduling(arr: { id: number; dead: number; profit: number }[], n: number): [number, number] {
    arr.sort((a, b) => b.profit - a.profit);
    let maxDead = 0;
    for (const j of arr) if (j.dead > maxDead) maxDead = j.dead;
    const slot = new Array(maxDead + 1).fill(-1);
    let count = 0, profit = 0;
    for (let i = 0; i < n; i++) {
        for (let j = arr[i].dead; j > 0; j--) {
            if (slot[j] === -1) {
                slot[j] = arr[i].id;
                count++;
                profit += arr[i].profit;
                break;
            }
        }
    }
    return [count, profit];
}"""
    )
]

# 20466: Stable Marriage (Gale-Shapley Algorithm)
BT_GREEDY_SOLUTIONS[20466] = [
    make_approach(
        "Gale-Shapley Stable Matching",
        "While free men exist, each free man proposes to his highest preferred woman he hasn't proposed to yet. The woman accepts if free or prefers him over current partner.",
        "O(N^2)", "O(N^2)",
        """class Solution {
public:
    vector<int> stableMarriage(int n, vector<vector<int>>& prefer) {
        vector<int> wPartner(n, -1);
        vector<bool> mFree(n, true);
        int freeCount = n;
        vector<vector<int>> wRank(n, vector<int>(n));
        for (int w = 0; w < n; w++) {
            for (int i = 0; i < n; i++) {
                wRank[w][prefer[n + w][i]] = i;
            }
        }
        while (freeCount > 0) {
            int m;
            for (m = 0; m < n; m++) if (mFree[m]) break;
            for (int i = 0; i < n && mFree[m]; i++) {
                int w = prefer[m][i];
                if (wPartner[w] == -1) {
                    wPartner[w] = m;
                    mFree[m] = false;
                    freeCount--;
                } else {
                    int m1 = wPartner[w];
                    if (wRank[w][m] < wRank[w][m1]) {
                        wPartner[w] = m;
                        mFree[m] = false;
                        mFree[m1] = true;
                    }
                }
            }
        }
        vector<int> res(n);
        for (int w = 0; w < n; w++) res[wPartner[w]] = w;
        return res;
    }
};""",
        """class Solution {
    public int[] stableMarriage(int n, int[][] prefer) {
        int[] wPartner = new int[n];
        Arrays.fill(wPartner, -1);
        boolean[] mFree = new boolean[n];
        Arrays.fill(mFree, true);
        int freeCount = n;
        int[][] wRank = new int[n][n];
        for (int w = 0; w < n; w++) {
            for (int i = 0; i < n; i++) wRank[w][prefer[n + w][i]] = i;
        }
        while (freeCount > 0) {
            int m = 0;
            while (m < n && !mFree[m]) m++;
            for (int i = 0; i < n && mFree[m]; i++) {
                int w = prefer[m][i];
                if (wPartner[w] == -1) {
                    wPartner[w] = m; mFree[m] = false; freeCount--;
                } else {
                    int m1 = wPartner[w];
                    if (wRank[w][m] < wRank[w][m1]) {
                        wPartner[w] = m; mFree[m] = false; mFree[m1] = true;
                    }
                }
            }
        }
        int[] res = new int[n];
        for (int w = 0; w < n; w++) res[wPartner[w]] = w;
        return res;
    }
}""",
        """class Solution:
    def stableMarriage(self, n: int, prefer: List[List[int]]) -> List[int]:
        w_partner = [-1] * n
        m_free = [True] * n
        free_count = n
        w_rank = [[0] * n for _ in range(n)]
        for w in range(n):
            for i in range(n):
                w_rank[w][prefer[n + w][i]] = i
        while free_count > 0:
            m = m_free.index(True)
            for w in prefer[m]:
                if not m_free[m]: break
                if w_partner[w] == -1:
                    w_partner[w] = m
                    m_free[m] = False
                    free_count -= 1
                else:
                    m1 = w_partner[w]
                    if w_rank[w][m] < w_rank[w][m1]:
                        w_partner[w] = m
                        m_free[m] = False
                        m_free[m1] = True
        res = [0] * n
        for w in range(n): res[w_partner[w]] = w
        return res""",
        """function stableMarriage(n: number, prefer: number[][]): number[] {
    const wPartner = new Array(n).fill(-1);
    const mFree = new Array(n).fill(true);
    let freeCount = n;
    const wRank: number[][] = Array.from({ length: n }, () => new Array(n));
    for (let w = 0; w < n; w++) {
        for (let i = 0; i < n; i++) wRank[w][prefer[n + w][i]] = i;
    }
    while (freeCount > 0) {
        let m = 0;
        while (m < n && !mFree[m]) m++;
        for (let i = 0; i < n && mFree[m]; i++) {
            const w = prefer[m][i];
            if (wPartner[w] === -1) {
                wPartner[w] = m; mFree[m] = false; freeCount--;
            } else {
                const m1 = wPartner[w];
                if (wRank[w][m] < wRank[w][m1]) {
                    wPartner[w] = m; mFree[m] = false; mFree[m1] = true;
                }
            }
        }
    }
    const res = new Array(n);
    for (let w = 0; w < n; w++) res[wPartner[w]] = w;
    return res;
}"""
    )
]

# 20467: Minimize the Max Height Diff (Minimize Difference between Heights)
BT_GREEDY_SOLUTIONS[20467] = [
    make_approach(
        "Greedy Sort and Adjacent Boundary Testing",
        "Sort heights. Initial ans = arr[n-1] - arr[0]. For each index i, consider adding k to arr[0..i] and subtracting k from arr[i+1..n-1]. Calculate max - min and take minimum.",
        "O(N log N)", "O(1)",
        """class Solution {
public:
    int getMinDiff(vector<int>& arr, int n, int k) {
        sort(arr.begin(), arr.end());
        int ans = arr[n - 1] - arr[0];
        int smallest = arr[0] + k, largest = arr[n - 1] - k;
        for (int i = 0; i < n - 1; i++) {
            int mi = min(smallest, arr[i + 1] - k);
            int ma = max(largest, arr[i] + k);
            if (mi < 0) continue;
            ans = min(ans, ma - mi);
        }
        return ans;
    }
};""",
        """class Solution {
    public int getMinDiff(int[] arr, int n, int k) {
        Arrays.sort(arr);
        int ans = arr[n - 1] - arr[0];
        int smallest = arr[0] + k, largest = arr[n - 1] - k;
        for (int i = 0; i < n - 1; i++) {
            int mi = Math.min(smallest, arr[i + 1] - k);
            int ma = Math.max(largest, arr[i] + k);
            if (mi < 0) continue;
            ans = Math.min(ans, ma - mi);
        }
        return ans;
    }
}""",
        """class Solution:
    def getMinDiff(self, arr: List[int], n: int, k: int) -> int:
        arr.sort()
        ans = arr[-1] - arr[0]
        smallest, largest = arr[0] + k, arr[-1] - k
        for i in range(n - 1):
            mi = min(smallest, arr[i + 1] - k)
            ma = max(largest, arr[i] + k)
            if mi < 0: continue
            ans = min(ans, ma - mi)
        return ans""",
        """function getMinDiff(arr: number[], n: number, k: number): number {
    arr.sort((a, b) => a - b);
    let ans = arr[n - 1] - arr[0];
    const smallest = arr[0] + k, largest = arr[n - 1] - k;
    for (let i = 0; i < n - 1; i++) {
        const mi = Math.min(smallest, arr[i + 1] - k);
        const ma = Math.max(largest, arr[i] + k);
        if (mi < 0) continue;
        ans = Math.min(ans, ma - mi);
    }
    return ans;
}"""
    )
]

# 20468: No two adjacent are same (Rearrange string)
BT_GREEDY_SOLUTIONS[20468] = [
    make_approach(
        "Max Heap Greedy Interleaving",
        "Count frequency of each character. Push frequencies into max-heap. Pop top character, append to result, and hold back until the next step to prevent adjacent duplicates.",
        "O(N log K)", "O(K)",
        """class Solution {
public:
    string reorganizeString(string s) {
        unordered_map<char, int> count;
        for (char c : s) count[c]++;
        priority_queue<pair<int, char>> pq;
        for (auto& [c, f] : count) pq.push({f, c});
        string res = "";
        pair<int, char> prev = {0, '#'};
        while (!pq.empty()) {
            auto [f, c] = pq.top(); pq.pop();
            res += c;
            if (prev.first > 0) pq.push(prev);
            prev = {f - 1, c};
        }
        return res.size() == s.size() ? res : "";
    }
};""",
        """class Solution {
    public String reorganizeString(String s) {
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(b[0], a[0]));
        for (int i = 0; i < 26; i++) {
            if (count[i] > 0) pq.offer(new int[]{count[i], i});
        }
        StringBuilder sb = new StringBuilder();
        int[] prev = new int[]{0, -1};
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            sb.append((char)('a' + cur[1]));
            if (prev[0] > 0) pq.offer(prev);
            prev = new int[]{cur[0] - 1, cur[1]};
        }
        return sb.length() == s.length() ? sb.toString() : "";
    }
}""",
        """class Solution:
    def reorganizeString(self, s: str) -> str:
        import collections, heapq
        counts = collections.Counter(s)
        pq = [(-f, c) for c, f in counts.items()]
        heapq.heapify(pq)
        res = []
        prev_f, prev_c = 0, ""
        while pq:
            f, c = heapq.heappop(pq)
            res.append(c)
            if prev_f < 0: heapq.heappush(pq, (prev_f, prev_c))
            prev_f, prev_c = f + 1, c
        return "".join(res) if len(res) == len(s) else "" """,
        """function reorganizeString(s: string): string {
    const map = new Map<string, number>();
    for (const c of s) map.set(c, (map.get(c) || 0) + 1);
    const sorted = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
    if (sorted[0][1] > Math.ceil(s.length / 2)) return "";
    const res = new Array(s.length);
    let idx = 0;
    for (const [c, f] of sorted) {
        for (let i = 0; i < f; i++) {
            if (idx >= s.length) idx = 1;
            res[idx] = c;
            idx += 2;
        }
    }
    return res.join("");
}"""
    )
]

# 20469: Minimize cash flow
BT_GREEDY_SOLUTIONS[20469] = [
    make_approach(
        "Greedy Net Amount Settlement",
        "Compute net balance for each person (credits - debits). Repeatedly find person with maximum debit and person with maximum credit, settle the minimum of the two amounts, and update balances.",
        "O(N^2)", "O(N)",
        """class Solution {
    int getMin(vector<int>& amount, int n) {
        int minIdx = 0;
        for (int i = 1; i < n; i++) if (amount[i] < amount[minIdx]) minIdx = i;
        return minIdx;
    }
    int getMax(vector<int>& amount, int n) {
        int maxIdx = 0;
        for (int i = 1; i < n; i++) if (amount[i] > amount[maxIdx]) maxIdx = i;
        return maxIdx;
    }
    void settle(vector<int>& amount, int n, vector<vector<int>>& res) {
        int mxDebit = getMin(amount, n), mxCredit = getMax(amount, n);
        if (amount[mxDebit] == 0 && amount[mxCredit] == 0) return;
        int minVal = min(-amount[mxDebit], amount[mxCredit]);
        amount[mxCredit] -= minVal;
        amount[mxDebit] += minVal;
        res[mxDebit][mxCredit] = minVal;
        settle(amount, n, res);
    }
public:
    vector<vector<int>> minCashFlow(vector<vector<int>>& graph, int n) {
        vector<int> amount(n, 0);
        for (int p = 0; p < n; p++) {
            for (int i = 0; i < n; i++) {
                amount[p] += (graph[i][p] - graph[p][i]);
            }
        }
        vector<vector<int>> res(n, vector<int>(n, 0));
        settle(amount, n, res);
        return res;
    }
};""",
        """class Solution {
    private int getMin(int[] amount, int n) {
        int minIdx = 0;
        for (int i = 1; i < n; i++) if (amount[i] < amount[minIdx]) minIdx = i;
        return minIdx;
    }
    private int getMax(int[] amount, int n) {
        int maxIdx = 0;
        for (int i = 1; i < n; i++) if (amount[i] > amount[maxIdx]) maxIdx = i;
        return maxIdx;
    }
    private void settle(int[] amount, int n, int[][] res) {
        int mxDebit = getMin(amount, n), mxCredit = getMax(amount, n);
        if (amount[mxDebit] == 0 && amount[mxCredit] == 0) return;
        int minVal = Math.min(-amount[mxDebit], amount[mxCredit]);
        amount[mxCredit] -= minVal;
        amount[mxDebit] += minVal;
        res[mxDebit][mxCredit] = minVal;
        settle(amount, n, res);
    }
    public int[][] minCashFlow(int[][] graph, int n) {
        int[] amount = new int[n];
        for (int p = 0; p < n; p++) {
            for (int i = 0; i < n; i++) amount[p] += (graph[i][p] - graph[p][i]);
        }
        int[][] res = new int[n][n];
        settle(amount, n, res);
        return res;
    }
}""",
        """class Solution:
    def minCashFlow(self, graph: List[List[int]], n: int) -> List[List[int]]:
        amount = [0] * n
        for p in range(n):
            for i in range(n):
                amount[p] += (graph[i][p] - graph[p][i])
        res = [[0] * n for _ in range(n)]
        def settle():
            mx_debit = amount.index(min(amount))
            mx_credit = amount.index(max(amount))
            if amount[mx_debit] == 0 and amount[mx_credit] == 0: return
            min_val = min(-amount[mx_debit], amount[mx_credit])
            amount[mx_credit] -= min_val
            amount[mx_debit] += min_val
            res[mx_debit][mx_credit] = min_val
            settle()
        settle()
        return res""",
        """function minCashFlow(graph: number[][], n: number): number[][] {
    const amount = new Array(n).fill(0);
    for (let p = 0; p < n; p++) {
        for (let i = 0; i < n; i++) amount[p] += (graph[i][p] - graph[p][i]);
    }
    const res: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
    function settle() {
        let minIdx = 0, maxIdx = 0;
        for (let i = 1; i < n; i++) {
            if (amount[i] < amount[minIdx]) minIdx = i;
            if (amount[i] > amount[maxIdx]) maxIdx = i;
        }
        if (amount[minIdx] === 0 && amount[maxIdx] === 0) return;
        const minVal = Math.min(-amount[minIdx], amount[maxIdx]);
        amount[maxIdx] -= minVal;
        amount[minIdx] += minVal;
        res[minIdx][maxIdx] = minVal;
        settle();
    }
    settle();
    return res;
}"""
    )
]

# 20470: Min time to finish all jobs with given constraints
BT_GREEDY_SOLUTIONS[20470] = [
    make_approach(
        "Binary Search on Answer with Greedy Check",
        "Binary search for the minimum time limit T in range [max(job_times), sum(job_times)]. In the check function, greedily allocate jobs to assignees without exceeding limit T.",
        "O(N log(Sum))", "O(1)",
        """class Solution {
    bool isPossible(int T, int k, vector<int>& job, int n) {
        int assignees = 1, curSum = 0;
        for (int i = 0; i < n; i++) {
            if (job[i] > T) return false;
            if (curSum + job[i] > T) {
                assignees++;
                curSum = job[i];
            } else {
                curSum += job[i];
            }
        }
        return assignees <= k;
    }
public:
    int findMinTime(int k, int t, vector<int>& job, int n) {
        int low = 0, high = 0;
        for (int x : job) { low = max(low, x); high += x; }
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (isPossible(mid, k, job, n)) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans * t;
    }
};""",
        """class Solution {
    private boolean isPossible(int T, int k, int[] job, int n) {
        int assignees = 1, curSum = 0;
        for (int i = 0; i < n; i++) {
            if (job[i] > T) return false;
            if (curSum + job[i] > T) {
                assignees++; curSum = job[i];
            } else {
                curSum += job[i];
            }
        }
        return assignees <= k;
    }
    public int findMinTime(int k, int t, int[] job, int n) {
        int low = 0, high = 0;
        for (int x : job) { low = Math.max(low, x); high += x; }
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (isPossible(mid, k, job, n)) {
                ans = mid; high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans * t;
    }
}""",
        """class Solution:
    def findMinTime(self, k: int, t: int, job: List[int], n: int) -> int:
        def is_possible(T):
            assignees, cur_sum = 1, 0
            for j in job:
                if j > T: return False
                if cur_sum + j > T:
                    assignees += 1
                    cur_sum = j
                else:
                    cur_sum += j
            return assignees <= k
        low, high = max(job), sum(job)
        ans = high
        while low <= high:
            mid = (low + high) // 2
            if is_possible(mid):
                ans = mid
                high = mid - 1
            else:
                low = mid + 1
        return ans * t""",
        """function findMinTime(k: number, t: number, job: number[], n: number): number {
    function isPossible(T: number): boolean {
        let assignees = 1, curSum = 0;
        for (let i = 0; i < n; i++) {
            if (job[i] > T) return false;
            if (curSum + job[i] > T) {
                assignees++;
                curSum = job[i];
            } else {
                curSum += job[i];
            }
        }
        return assignees <= k;
    }
    let low = Math.max(...job), high = job.reduce((a, b) => a + b, 0);
    let ans = high;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (isPossible(mid)) {
            ans = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans * t;
}"""
    )
]

# 20471: Min Cost to cut into squares (Board/Chocolate Cutting)
BT_GREEDY_SOLUTIONS[20471] = [
    make_approach(
        "Greedy Cut by Highest Cost",
        "Sort horizontal and vertical cut costs descending. Always pick the highest cost cut first. Multiply cut cost by current number of pieces in the opposite dimension and increment pieces.",
        "O(M log M + N log N)", "O(1)",
        """class Solution {
public:
    int minimumCostOfBreaking(vector<int>& X, vector<int>& Y, int M, int N) {
        sort(X.rbegin(), X.rend());
        sort(Y.rbegin(), Y.rend());
        int hPieces = 1, vPieces = 1;
        int i = 0, j = 0, totalCost = 0;
        while (i < X.size() && j < Y.size()) {
            if (X[i] >= Y[j]) {
                totalCost += X[i] * vPieces;
                hPieces++;
                i++;
            } else {
                totalCost += Y[j] * hPieces;
                vPieces++;
                j++;
            }
        }
        while (i < X.size()) totalCost += X[i++] * vPieces;
        while (j < Y.size()) totalCost += Y[j++] * hPieces;
        return totalCost;
    }
};""",
        """class Solution {
    public int minimumCostOfBreaking(int[] X, int[] Y, int M, int N) {
        Arrays.sort(X);
        Arrays.sort(Y);
        int hPieces = 1, vPieces = 1;
        int i = X.length - 1, j = Y.length - 1, totalCost = 0;
        while (i >= 0 && j >= 0) {
            if (X[i] >= Y[j]) {
                totalCost += X[i] * vPieces;
                hPieces++;
                i--;
            } else {
                totalCost += Y[j] * hPieces;
                vPieces++;
                j--;
            }
        }
        while (i >= 0) totalCost += X[i--] * vPieces;
        while (j >= 0) totalCost += Y[j--] * hPieces;
        return totalCost;
    }
}""",
        """class Solution:
    def minimumCostOfBreaking(self, X: List[int], Y: List[int], M: int, N: int) -> int:
        X.sort(reverse=True)
        Y.sort(reverse=True)
        h_pieces, v_pieces = 1, 1
        i, j, total_cost = 0, 0, 0
        while i < len(X) and j < len(Y):
            if X[i] >= Y[j]:
                total_cost += X[i] * v_pieces
                h_pieces += 1
                i += 1
            else:
                total_cost += Y[j] * h_pieces
                v_pieces += 1
                j += 1
        while i < len(X):
            total_cost += X[i] * v_pieces
            i += 1
        while j < len(Y):
            total_cost += Y[j] * h_pieces
            j += 1
        return total_cost""",
        """function minimumCostOfBreaking(X: number[], Y: number[], M: number, N: number): number {
    X.sort((a, b) => b - a);
    Y.sort((a, b) => b - a);
    let hPieces = 1, vPieces = 1;
    let i = 0, j = 0, totalCost = 0;
    while (i < X.length && j < Y.length) {
        if (X[i] >= Y[j]) {
            totalCost += X[i] * vPieces;
            hPieces++;
            i++;
        } else {
            totalCost += Y[j] * hPieces;
            vPieces++;
            j++;
        }
    }
    while (i < X.length) totalCost += X[i++] * vPieces;
    while (j < Y.length) totalCost += Y[j++] * hPieces;
    return totalCost;
}"""
    )
]

print(f"Loaded {len(BT_GREEDY_SOLUTIONS)} Backtracking and Greedy solutions!")
