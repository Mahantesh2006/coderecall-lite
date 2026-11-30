# Authentic implementations for 25 Graph problems (Batch 6 Part 2)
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

GRAPH_SOLUTIONS = {}

# 20422: Graph Representation
GRAPH_SOLUTIONS[20422] = [
    make_approach(
        "Adjacency List Construction",
        "Construct an adjacency list representation from an edge list. For each edge (u, v), add v to adj[u] and u to adj[v] for undirected graphs.",
        "O(V + E)", "O(V + E)",
        """class Solution {
public:
    vector<vector<int>> printGraph(int V, vector<pair<int,int>>& edges) {
        vector<vector<int>> adj(V);
        for (auto& [u, v] : edges) {
            adj[u].push_back(v);
            adj[v].push_back(u);
        }
        return adj;
    }
};""",
        """class Solution {
    public List<List<Integer>> printGraph(int V, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        return adj;
    }
}""",
        """class Solution:
    def printGraph(self, V: int, edges: List[List[int]]) -> List[List[int]]:
        adj = [[] for _ in range(V)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        return adj""",
        """function printGraph(V: number, edges: number[][]): number[][] {
    const adj: number[][] = Array.from({ length: V }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    return adj;
}"""
    )
]

# 20423: BFS
GRAPH_SOLUTIONS[20423] = [
    make_approach(
        "Queue-based BFS Traversal",
        "Maintain visited array and a queue. Start at node 0, enqueue it, and mark visited. Repeatedly dequeue, record node, and enqueue unvisited adjacent neighbors.",
        "O(V + E)", "O(V)",
        """class Solution {
public:
    vector<int> bfsOfGraph(int V, vector<int> adj[]) {
        vector<int> bfs;
        vector<bool> vis(V, false);
        queue<int> q;
        q.push(0);
        vis[0] = true;
        while (!q.empty()) {
            int node = q.front(); q.pop();
            bfs.push_back(node);
            for (int neighbor : adj[node]) {
                if (!vis[neighbor]) {
                    vis[neighbor] = true;
                    q.push(neighbor);
                }
            }
        }
        return bfs;
    }
};""",
        """class Solution {
    public ArrayList<Integer> bfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) {
        ArrayList<Integer> bfs = new ArrayList<>();
        boolean[] vis = new boolean[V];
        Queue<Integer> q = new LinkedList<>();
        q.offer(0);
        vis[0] = true;
        while (!q.isEmpty()) {
            int node = q.poll();
            bfs.add(node);
            for (int neighbor : adj.get(node)) {
                if (!vis[neighbor]) {
                    vis[neighbor] = true;
                    q.offer(neighbor);
                }
            }
        }
        return bfs;
    }
}""",
        """class Solution:
    def bfsOfGraph(self, V: int, adj: List[List[int]]) -> List[int]:
        bfs = []
        vis = [False] * V
        q = collections.deque([0])
        vis[0] = True
        while q:
            node = q.popleft()
            bfs.append(node)
            for neighbor in adj[node]:
                if not vis[neighbor]:
                    vis[neighbor] = True
                    q.append(neighbor)
        return bfs""",
        """function bfsOfGraph(V: number, adj: number[][]): number[] {
    const bfs: number[] = [];
    const vis = new Array(V).fill(false);
    const q: number[] = [0];
    vis[0] = true;
    while (q.length > 0) {
        const node = q.shift()!;
        bfs.push(node);
        for (const neighbor of adj[node]) {
            if (!vis[neighbor]) {
                vis[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
    return bfs;
}"""
    )
]

# 20424: DFS
GRAPH_SOLUTIONS[20424] = [
    make_approach(
        "Recursive DFS Traversal",
        "Mark current node as visited and append to traversal. Recursively visit all unvisited neighbors.",
        "O(V + E)", "O(V)",
        """class Solution {
    void dfs(int node, vector<int> adj[], vector<bool>& vis, vector<int>& res) {
        vis[node] = true;
        res.push_back(node);
        for (int neighbor : adj[node]) {
            if (!vis[neighbor]) dfs(neighbor, adj, vis, res);
        }
    }
public:
    vector<int> dfsOfGraph(int V, vector<int> adj[]) {
        vector<int> res;
        vector<bool> vis(V, false);
        dfs(0, adj, vis, res);
        return res;
    }
};""",
        """class Solution {
    private void dfs(int node, ArrayList<ArrayList<Integer>> adj, boolean[] vis, ArrayList<Integer> res) {
        vis[node] = true;
        res.add(node);
        for (int neighbor : adj.get(node)) {
            if (!vis[neighbor]) dfs(neighbor, adj, vis, res);
        }
    }
    public ArrayList<Integer> dfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) {
        ArrayList<Integer> res = new ArrayList<>();
        boolean[] vis = new boolean[V];
        dfs(0, adj, vis, res);
        return res;
    }
}""",
        """class Solution:
    def dfsOfGraph(self, V: int, adj: List[List[int]]) -> List[int]:
        res = []
        vis = [False] * V
        def dfs(node):
            vis[node] = True
            res.append(node)
            for neighbor in adj[node]:
                if not vis[neighbor]: dfs(neighbor)
        dfs(0)
        return res""",
        """function dfsOfGraph(V: number, adj: number[][]): number[] {
    const res: number[] = [];
    const vis = new Array(V).fill(false);
    function dfs(node: number) {
        vis[node] = true;
        res.push(node);
        for (const neighbor of adj[node]) {
            if (!vis[neighbor]) dfs(neighbor);
        }
    }
    dfs(0);
    return res;
}"""
    )
]

# 20426: Islands (Number of Islands)
GRAPH_SOLUTIONS[20426] = [
    make_approach(
        "Flood Fill DFS on 2D Grid",
        "Traverse each cell of the grid. When an unvisited land cell ('1') is encountered, increment island count and flood fill all 8 (or 4) adjacent land cells to '0'.",
        "O(R * C)", "O(R * C)",
        """class Solution {
    void dfs(int r, int c, vector<vector<char>>& grid, int n, int m) {
        grid[r][c] = '0';
        for (int dr = -1; dr <= 1; dr++) {
            for (int dc = -1; dc <= 1; dc++) {
                int nr = r + dr, nc = c + dc;
                if (nr >= 0 && nc >= 0 && nr < n && nc < m && grid[nr][nc] == '1') {
                    dfs(nr, nc, grid, n, m);
                }
            }
        }
    }
public:
    int numIslands(vector<vector<char>>& grid) {
        int n = grid.size(), m = grid[0].size();
        int count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(i, j, grid, n, m);
                }
            }
        }
        return count;
    }
};""",
        """class Solution {
    private void dfs(int r, int c, char[][] grid, int n, int m) {
        grid[r][c] = '0';
        for (int dr = -1; dr <= 1; dr++) {
            for (int dc = -1; dc <= 1; dc++) {
                int nr = r + dr, nc = c + dc;
                if (nr >= 0 && nc >= 0 && nr < n && nc < m && grid[nr][nc] == '1') {
                    dfs(nr, nc, grid, n, m);
                }
            }
        }
    }
    public int numIslands(char[][] grid) {
        int n = grid.length, m = grid[0].length;
        int count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(i, j, grid, n, m);
                }
            }
        }
        return count;
    }
}""",
        """class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        n, m = len(grid), len(grid[0])
        count = 0
        def dfs(r, c):
            grid[r][c] = '0'
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] == '1':
                        dfs(nr, nc)
        for i in range(n):
            for j in range(m):
                if grid[i][j] == '1':
                    count += 1
                    dfs(i, j)
        return count""",
        """function numIslands(grid: string[][]): number {
    const n = grid.length, m = grid[0].length;
    let count = 0;
    function dfs(r: number, c: number) {
        grid[r][c] = '0';
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nc >= 0 && nr < n && nc < m && grid[nr][nc] === '1') {
                    dfs(nr, nc);
                }
            }
        }
    }
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            if (grid[i][j] === '1') {
                count++;
                dfs(i, j);
            }
        }
    }
    return count;
}"""
    )
]

# 20427: Connected Components in an Undirected Graph
GRAPH_SOLUTIONS[20427] = [
    make_approach(
        "DFS Component Traversal",
        "Maintain visited array. Iterate from 0 to V-1. If a vertex is unvisited, run DFS to collect all reachable vertices in that connected component.",
        "O(V + E)", "O(V + E)",
        """class Solution {
    void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis, vector<int>& comp) {
        vis[u] = true;
        comp.push_back(u);
        for (int v : adj[u]) {
            if (!vis[v]) dfs(v, adj, vis, comp);
        }
    }
public:
    vector<vector<int>> connectedcomponents(int v, vector<vector<int>>& edges) {
        vector<vector<int>> adj(v);
        for (auto& e : edges) {
            adj[e[0]].push_back(e[1]);
            adj[e[1]].push_back(e[0]);
        }
        vector<bool> vis(v, false);
        vector<vector<int>> res;
        for (int i = 0; i < v; i++) {
            if (!vis[i]) {
                vector<int> comp;
                dfs(i, adj, vis, comp);
                sort(comp.begin(), comp.end());
                res.push_back(comp);
            }
        }
        return res;
    }
};""",
        """class Solution {
    private void dfs(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> comp) {
        vis[u] = true;
        comp.add(u);
        for (int v : adj.get(u)) {
            if (!vis[v]) dfs(v, adj, vis, comp);
        }
    }
    public ArrayList<ArrayList<Integer>> connectedcomponents(int v, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < v; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        boolean[] vis = new boolean[v];
        ArrayList<ArrayList<Integer>> res = new ArrayList<>();
        for (int i = 0; i < v; i++) {
            if (!vis[i]) {
                ArrayList<Integer> comp = new ArrayList<>();
                dfs(i, adj, vis, comp);
                Collections.sort(comp);
                res.add(comp);
            }
        }
        return res;
    }
}""",
        """class Solution:
    def connectedcomponents(self, v: int, edges: List[List[int]]) -> List[List[int]]:
        adj = [[] for _ in range(v)]
        for u, w in edges:
            adj[u].append(w)
            adj[w].append(u)
        vis = [False] * v
        res = []
        for i in range(v):
            if not vis[i]:
                comp = []
                def dfs(node):
                    vis[node] = True
                    comp.append(node)
                    for neighbor in adj[node]:
                        if not vis[neighbor]: dfs(neighbor)
                dfs(i)
                res.append(sorted(comp))
        return res""",
        """function connectedcomponents(v: number, edges: number[][]): number[][] {
    const adj: number[][] = Array.from({ length: v }, () => []);
    for (const [u, w] of edges) {
        adj[u].push(w);
        adj[w].push(u);
    }
    const vis = new Array(v).fill(false);
    const res: number[][] = [];
    for (let i = 0; i < v; i++) {
        if (!vis[i]) {
            const comp: number[] = [];
            function dfs(node: number) {
                vis[node] = true;
                comp.push(node);
                for (const neighbor of adj[node]) {
                    if (!vis[neighbor]) dfs(neighbor);
                }
            }
            dfs(i);
            res.push(comp.sort((a, b) => a - b));
        }
    }
    return res;
}"""
    )
]

# 20428: Cycle in an Undirected graph
GRAPH_SOLUTIONS[20428] = [
    make_approach(
        "DFS Cycle Detection with Parent Tracking",
        "For each vertex, run DFS tracking parent. If a visited neighbor is reached that is NOT the parent of the current node, a cycle exists.",
        "O(V + E)", "O(V)",
        """class Solution {
    bool dfs(int node, int parent, vector<int> adj[], vector<bool>& vis) {
        vis[node] = true;
        for (int neighbor : adj[node]) {
            if (!vis[neighbor]) {
                if (dfs(neighbor, node, adj, vis)) return true;
            } else if (neighbor != parent) {
                return true;
            }
        }
        return false;
    }
public:
    bool isCycle(int V, vector<int> adj[]) {
        vector<bool> vis(V, false);
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1, adj, vis)) return true;
            }
        }
        return false;
    }
};""",
        """class Solution {
    private boolean dfs(int node, int parent, ArrayList<ArrayList<Integer>> adj, boolean[] vis) {
        vis[node] = true;
        for (int neighbor : adj.get(node)) {
            if (!vis[neighbor]) {
                if (dfs(neighbor, node, adj, vis)) return true;
            } else if (neighbor != parent) {
                return true;
            }
        }
        return false;
    }
    public boolean isCycle(int V, ArrayList<ArrayList<Integer>> adj) {
        boolean[] vis = new boolean[V];
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, -1, adj, vis)) return true;
            }
        }
        return false;
    }
}""",
        """class Solution:
    def isCycle(self, V: int, adj: List[List[int]]) -> bool:
        vis = [False] * V
        def dfs(node, parent):
            vis[node] = True
            for neighbor in adj[node]:
                if not vis[neighbor]:
                    if dfs(neighbor, node): return True
                elif neighbor != parent:
                    return True
            return False
        for i in range(V):
            if not vis[i]:
                if dfs(i, -1): return True
        return False""",
        """function isCycle(V: number, adj: number[][]): boolean {
    const vis = new Array(V).fill(false);
    function dfs(node: number, parent: number): boolean {
        vis[node] = true;
        for (const neighbor of adj[node]) {
            if (!vis[neighbor]) {
                if (dfs(neighbor, node)) return true;
            } else if (neighbor !== parent) {
                return true;
            }
        }
        return false;
    }
    for (let i = 0; i < V; i++) {
        if (!vis[i]) {
            if (dfs(i, -1)) return true;
        }
    }
    return false;
}"""
    )
]

# 20429: Cycle in a Directed Graph
GRAPH_SOLUTIONS[20429] = [
    make_approach(
        "DFS Recursion Stack Tracking",
        "Maintain visited and pathVisited (recursion stack) arrays. If an adjacent neighbor is already in the current pathVisited stack, a back-edge and directed cycle is detected.",
        "O(V + E)", "O(V)",
        """class Solution {
    bool dfs(int node, vector<int> adj[], vector<bool>& vis, vector<bool>& pathVis) {
        vis[node] = true;
        pathVis[node] = true;
        for (int neighbor : adj[node]) {
            if (!vis[neighbor]) {
                if (dfs(neighbor, adj, vis, pathVis)) return true;
            } else if (pathVis[neighbor]) {
                return true;
            }
        }
        pathVis[node] = false;
        return false;
    }
public:
    bool isCyclic(int V, vector<int> adj[]) {
        vector<bool> vis(V, false), pathVis(V, false);
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, adj, vis, pathVis)) return true;
            }
        }
        return false;
    }
};""",
        """class Solution {
    private boolean dfs(int node, ArrayList<ArrayList<Integer>> adj, boolean[] vis, boolean[] pathVis) {
        vis[node] = true;
        pathVis[node] = true;
        for (int neighbor : adj.get(node)) {
            if (!vis[neighbor]) {
                if (dfs(neighbor, adj, vis, pathVis)) return true;
            } else if (pathVis[neighbor]) {
                return true;
            }
        }
        pathVis[node] = false;
        return false;
    }
    public boolean isCyclic(int V, ArrayList<ArrayList<Integer>> adj) {
        boolean[] vis = new boolean[V], pathVis = new boolean[V];
        for (int i = 0; i < V; i++) {
            if (!vis[i]) {
                if (dfs(i, adj, vis, pathVis)) return true;
            }
        }
        return false;
    }
}""",
        """class Solution:
    def isCyclic(self, V: int, adj: List[List[int]]) -> bool:
        vis = [False] * V
        path_vis = [False] * V
        def dfs(node):
            vis[node] = True
            path_vis[node] = True
            for neighbor in adj[node]:
                if not vis[neighbor]:
                    if dfs(neighbor): return True
                elif path_vis[neighbor]:
                    return True
            path_vis[node] = False
            return False
        for i in range(V):
            if not vis[i]:
                if dfs(i): return True
        return False""",
        """function isCyclic(V: number, adj: number[][]): boolean {
    const vis = new Array(V).fill(false);
    const pathVis = new Array(V).fill(false);
    function dfs(node: number): boolean {
        vis[node] = true;
        pathVis[node] = true;
        for (const neighbor of adj[node]) {
            if (!vis[neighbor]) {
                if (dfs(neighbor)) return true;
            } else if (pathVis[neighbor]) {
                return true;
            }
        }
        pathVis[node] = false;
        return false;
    }
    for (let i = 0; i < V; i++) {
        if (!vis[i]) {
            if (dfs(i)) return true;
        }
    }
    return false;
}"""
    )
]

# 20430: Bipartite Graph
GRAPH_SOLUTIONS[20430] = [
    make_approach(
        "BFS 2-Coloring Check",
        "Color vertices with two colors (0 and 1). For every uncolored component, color start vertex 0 and assign opposite color to neighbors. If any neighbor already has the same color, graph is not bipartite.",
        "O(V + E)", "O(V)",
        """class Solution {
    bool check(int start, int V, vector<int> adj[], vector<int>& color) {
        queue<int> q;
        q.push(start);
        color[start] = 0;
        while (!q.empty()) {
            int node = q.front(); q.pop();
            for (int neighbor : adj[node]) {
                if (color[neighbor] == -1) {
                    color[neighbor] = 1 - color[node];
                    q.push(neighbor);
                } else if (color[neighbor] == color[node]) {
                    return false;
                }
            }
        }
        return true;
    }
public:
    bool isBipartite(int V, vector<int> adj[]) {
        vector<int> color(V, -1);
        for (int i = 0; i < V; i++) {
            if (color[i] == -1) {
                if (!check(i, V, adj, color)) return false;
            }
        }
        return true;
    }
};""",
        """class Solution {
    private boolean check(int start, ArrayList<ArrayList<Integer>> adj, int[] color) {
        Queue<Integer> q = new LinkedList<>();
        q.offer(start);
        color[start] = 0;
        while (!q.isEmpty()) {
            int node = q.poll();
            for (int neighbor : adj.get(node)) {
                if (color[neighbor] == -1) {
                    color[neighbor] = 1 - color[node];
                    q.offer(neighbor);
                } else if (color[neighbor] == color[node]) {
                    return false;
                }
            }
        }
        return true;
    }
    public boolean isBipartite(int V, ArrayList<ArrayList<Integer>> adj) {
        int[] color = new int[V];
        Arrays.fill(color, -1);
        for (int i = 0; i < V; i++) {
            if (color[i] == -1) {
                if (!check(i, adj, color)) return false;
            }
        }
        return true;
    }
}""",
        """class Solution:
    def isBipartite(self, V: int, adj: List[List[int]]) -> bool:
        color = [-1] * V
        for i in range(V):
            if color[i] == -1:
                q = collections.deque([i])
                color[i] = 0
                while q:
                    node = q.popleft()
                    for neighbor in adj[node]:
                        if color[neighbor] == -1:
                            color[neighbor] = 1 - color[node]
                            q.append(neighbor)
                        elif color[neighbor] == color[node]:
                            return False
        return True""",
        """function isBipartite(V: number, adj: number[][]): boolean {
    const color = new Array(V).fill(-1);
    for (let i = 0; i < V; i++) {
        if (color[i] === -1) {
            const q: number[] = [i];
            color[i] = 0;
            while (q.length > 0) {
                const node = q.shift()!;
                for (const neighbor of adj[node]) {
                    if (color[neighbor] === -1) {
                        color[neighbor] = 1 - color[node];
                        q.push(neighbor);
                    } else if (color[neighbor] === color[node]) {
                        return false;
                    }
                }
            }
        }
    }
    return true;
}"""
    )
]

# 20432: Remove Invalid Parentheses
GRAPH_SOLUTIONS[20432] = [
    make_approach(
        "BFS Level by Level State Search",
        "Generate states by removing 1 parenthesis at each step. At the first level where valid strings are found, collect all valid strings and stop BFS expansion to guarantee minimum removals.",
        "O(2^N)", "O(2^N)",
        """class Solution {
    bool isValid(const string& s) {
        int count = 0;
        for (char c : s) {
            if (c == '(') count++;
            else if (c == ')') {
                if (--count < 0) return false;
            }
        }
        return count == 0;
    }
public:
    vector<string> removeInvalidParentheses(string s) {
        vector<string> res;
        unordered_set<string> visited;
        queue<string> q;
        q.push(s);
        visited.insert(s);
        bool found = false;
        while (!q.empty()) {
            string curr = q.front(); q.pop();
            if (isValid(curr)) {
                res.push_back(curr);
                found = true;
            }
            if (found) continue;
            for (int i = 0; i < curr.size(); i++) {
                if (curr[i] != '(' && curr[i] != ')') continue;
                string nextStr = curr.substr(0, i) + curr.substr(i + 1);
                if (!visited.count(nextStr)) {
                    visited.insert(nextStr);
                    q.push(nextStr);
                }
            }
        }
        return res;
    }
};""",
        """class Solution {
    private boolean isValid(String s) {
        int count = 0;
        for (char c : s.toCharArray()) {
            if (c == '(') count++;
            else if (c == ')') {
                if (--count < 0) return false;
            }
        }
        return count == 0;
    }
    public List<String> removeInvalidParentheses(String s) {
        List<String> res = new ArrayList<>();
        Set<String> visited = new HashSet<>();
        Queue<String> q = new LinkedList<>();
        q.offer(s);
        visited.add(s);
        boolean found = false;
        while (!q.isEmpty()) {
            String curr = q.poll();
            if (isValid(curr)) {
                res.add(curr);
                found = true;
            }
            if (found) continue;
            for (int i = 0; i < curr.length(); i++) {
                char c = curr.charAt(i);
                if (c != '(' && c != ')') continue;
                String nextStr = curr.substring(0, i) + curr.substring(i + 1);
                if (visited.add(nextStr)) q.offer(nextStr);
            }
        }
        return res;
    }
}""",
        """class Solution:
    def removeInvalidParentheses(self, s: str) -> List[str]:
        def is_valid(string):
            cnt = 0
            for c in string:
                if c == '(': cnt += 1
                elif c == ')':
                    cnt -= 1
                    if cnt < 0: return False
            return cnt == 0
        res = []
        visited = {s}
        q = collections.deque([s])
        found = False
        while q:
            curr = q.popleft()
            if is_valid(curr):
                res.append(curr)
                found = True
            if found: continue
            for i in range(len(curr)):
                if curr[i] not in '()': continue
                next_str = curr[:i] + curr[i+1:]
                if next_str not in visited:
                    visited.add(next_str)
                    q.append(next_str)
        return res""",
        """function removeInvalidParentheses(s: string): string[] {
    function isValid(str: string): boolean {
        let count = 0;
        for (const c of str) {
            if (c === '(') count++;
            else if (c === ')') {
                if (--count < 0) return false;
            }
        }
        return count === 0;
    }
    const res: string[] = [];
    const visited = new Set<string>([s]);
    const q: string[] = [s];
    let found = false;
    while (q.length > 0) {
        const curr = q.shift()!;
        if (isValid(curr)) {
            res.push(curr);
            found = true;
        }
        if (found) continue;
        for (let i = 0; i < curr.length; i++) {
            if (curr[i] !== '(' && curr[i] !== ')') continue;
            const nextStr = curr.slice(0, i) + curr.slice(i + 1);
            if (!visited.has(nextStr)) {
                visited.add(nextStr);
                q.push(nextStr);
            }
        }
    }
    return res;
}"""
    )
]

# 20434: Course Schedule I (Topological Sort / Cycle Detection)
GRAPH_SOLUTIONS[20434] = [
    make_approach(
        "Kahn's Algorithm (BFS In-Degree)",
        "Compute in-degrees for all courses. Enqueue all courses with in-degree 0. Repeatedly dequeue, reduce in-degree of dependent courses, and enqueue courses whose in-degree becomes 0. If processed count == N, all courses can be finished.",
        "O(V + E)", "O(V + E)",
        """class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses);
        vector<int> inDegree(numCourses, 0);
        for (auto& p : prerequisites) {
            adj[p[1]].push_back(p[0]);
            inDegree[p[0]]++;
        }
        queue<int> q;
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) q.push(i);
        }
        int count = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            count++;
            for (int v : adj[u]) {
                if (--inDegree[v] == 0) q.push(v);
            }
        }
        return count == numCourses;
    }
};""",
        """class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        int[] inDegree = new int[numCourses];
        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            inDegree[p[0]]++;
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) q.offer(i);
        }
        int count = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            count++;
            for (int v : adj.get(u)) {
                if (--inDegree[v] == 0) q.offer(v);
            }
        }
        return count == numCourses;
    }
}""",
        """class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        adj = [[] for _ in range(numCourses)]
        in_degree = [0] * numCourses
        for course, pre in prerequisites:
            adj[pre].append(course)
            in_degree[course] += 1
        q = collections.deque([i for i in range(numCourses) if in_degree[i] == 0])
        count = 0
        while q:
            u = q.popleft()
            count += 1
            for v in adj[u]:
                in_degree[v] -= 1
                if in_degree[v] == 0: q.append(v)
        return count == numCourses""",
        """function canFinish(numCourses: number, prerequisites: number[][]): boolean {
    const adj: number[][] = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);
    for (const [course, pre] of prerequisites) {
        adj[pre].push(course);
        inDegree[course]++;
    }
    const q: number[] = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) q.push(i);
    }
    let count = 0;
    while (q.length > 0) {
        const u = q.shift()!;
        count++;
        for (const v of adj[u]) {
            if (--inDegree[v] === 0) q.push(v);
        }
    }
    return count === numCourses;
}"""
    )
]

# 20437: Dijkstra Algorithm
GRAPH_SOLUTIONS[20437] = [
    make_approach(
        "Priority Queue Single-Source Shortest Path",
        "Initialize distances with infinity, dist[S] = 0. Use min-heap storing (distance, node). For each popped (d, u), relax outgoing edges (u, v, wt) and push updated distances.",
        "O((V + E) log V)", "O(V)",
        """class Solution {
public:
    vector<int> dijkstra(int V, vector<vector<int>> adj[], int S) {
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
        vector<int> dist(V, 1e9);
        dist[S] = 0;
        pq.push({0, S});
        while (!pq.empty()) {
            auto [d, u] = pq.top(); pq.pop();
            if (d > dist[u]) continue;
            for (auto& edge : adj[u]) {
                int v = edge[0], wt = edge[1];
                if (dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                    pq.push({dist[v], v});
                }
            }
        }
        return dist;
    }
};""",
        """class Solution {
    public int[] dijkstra(int V, ArrayList<ArrayList<ArrayList<Integer>>> adj, int S) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        int[] dist = new int[V];
        Arrays.fill(dist, (int) 1e9);
        dist[S] = 0;
        pq.offer(new int[]{0, S});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (ArrayList<Integer> edge : adj.get(u)) {
                int v = edge.get(0), wt = edge.get(1);
                if (dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                    pq.offer(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }
}""",
        """class Solution:
    def dijkstra(self, V: int, adj: List[List[List[int]]], S: int) -> List[int]:
        import heapq
        dist = [float('inf')] * V
        dist[S] = 0
        pq = [(0, S)]
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]: continue
            for v, wt in adj[u]:
                if dist[u] + wt < dist[v]:
                    dist[v] = dist[u] + wt
                    heapq.heappush(pq, (dist[v], v))
        return dist""",
        """function dijkstra(V: number, adj: number[][][], S: number): number[] {
    const dist = new Array(V).fill(Infinity);
    dist[S] = 0;
    const visited = new Set<number>();
    for (let i = 0; i < V; i++) {
        let u = -1;
        for (let j = 0; j < V; j++) {
            if (!visited.has(j) && (u === -1 || dist[j] < dist[u])) u = j;
        }
        if (u === -1 || dist[u] === Infinity) break;
        visited.add(u);
        for (const [v, wt] of adj[u]) {
            if (dist[u] + wt < dist[v]) dist[v] = dist[u] + wt;
        }
    }
    return dist;
}"""
    )
]

# 20438: Floyd Warshall
GRAPH_SOLUTIONS[20438] = [
    make_approach(
        "All-Pairs Shortest Path Dynamic Programming",
        "Let matrix[i][j] denote shortest distance from i to j using intermediate vertices {0..k-1}. In iteration k, update matrix[i][j] = min(matrix[i][j], matrix[i][k] + matrix[k][j]).",
        "O(V^3)", "O(1)",
        """class Solution {
public:
    void shortest_distance(vector<vector<int>>& matrix) {
        int n = matrix.size();
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    if (matrix[i][k] == -1 || matrix[k][j] == -1) continue;
                    if (matrix[i][j] == -1 || matrix[i][k] + matrix[k][j] < matrix[i][j]) {
                        matrix[i][j] = matrix[i][k] + matrix[k][j];
                    }
                }
            }
        }
    }
};""",
        """class Solution {
    public void shortest_distance(int[][] matrix) {
        int n = matrix.length;
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    if (matrix[i][k] == -1 || matrix[k][j] == -1) continue;
                    if (matrix[i][j] == -1 || matrix[i][k] + matrix[k][j] < matrix[i][j]) {
                        matrix[i][j] = matrix[i][k] + matrix[k][j];
                    }
                }
            }
        }
    }
}""",
        """class Solution:
    def shortest_distance(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        for k in range(n):
            for i in range(n):
                for j in range(n):
                    if matrix[i][k] == -1 or matrix[k][j] == -1: continue
                    if matrix[i][j] == -1 or matrix[i][k] + matrix[k][j] < matrix[i][j]:
                        matrix[i][j] = matrix[i][k] + matrix[k][j]""",
        """function shortestDistance(matrix: number[][]): void {
    const n = matrix.length;
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (matrix[i][k] === -1 || matrix[k][j] === -1) continue;
                if (matrix[i][j] === -1 || matrix[i][k] + matrix[k][j] < matrix[i][j]) {
                    matrix[i][j] = matrix[i][k] + matrix[k][j];
                }
            }
        }
    }
}"""
    )
]

# 20439: Bellman-Ford
GRAPH_SOLUTIONS[20439] = [
    make_approach(
        "V-1 Edge Relaxations and Negative Cycle Check",
        "Relax all edges V-1 times. Perform a V-th relaxation: if any edge can still be shortened, a negative-weight cycle is reachable from the source.",
        "O(V * E)", "O(V)",
        """class Solution {
public:
    vector<int> bellman_ford(int V, vector<vector<int>>& edges, int S) {
        vector<int> dist(V, 1e8);
        dist[S] = 0;
        for (int i = 0; i < V - 1; i++) {
            for (auto& e : edges) {
                int u = e[0], v = e[1], wt = e[2];
                if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                }
            }
        }
        for (auto& e : edges) {
            int u = e[0], v = e[1], wt = e[2];
            if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                return {-1};
            }
        }
        return dist;
    }
};""",
        """class Solution {
    static int[] bellman_ford(int V, ArrayList<ArrayList<Integer>> edges, int S) {
        int[] dist = new int[V];
        Arrays.fill(dist, (int) 1e8);
        dist[S] = 0;
        for (int i = 0; i < V - 1; i++) {
            for (ArrayList<Integer> e : edges) {
                int u = e.get(0), v = e.get(1), wt = e.get(2);
                if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                }
            }
        }
        for (ArrayList<Integer> e : edges) {
            int u = e.get(0), v = e.get(1), wt = e.get(2);
            if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                return new int[]{-1};
            }
        }
        return dist;
    }
}""",
        """class Solution:
    def bellman_ford(self, V: int, edges: List[List[int]], S: int) -> List[int]:
        dist = [10**8] * V
        dist[S] = 0
        for _ in range(V - 1):
            for u, v, wt in edges:
                if dist[u] != 10**8 and dist[u] + wt < dist[v]:
                    dist[v] = dist[u] + wt
        for u, v, wt in edges:
            if dist[u] != 10**8 and dist[u] + wt < dist[v]:
                return [-1]
        return dist""",
        """function bellmanFord(V: number, edges: number[][], S: number): number[] {
    const dist = new Array(V).fill(1e8);
    dist[S] = 0;
    for (let i = 0; i < V - 1; i++) {
        for (const [u, v, wt] of edges) {
            if (dist[u] !== 1e8 && dist[u] + wt < dist[v]) {
                dist[v] = dist[u] + wt;
            }
        }
    }
    for (const [u, v, wt] of edges) {
        if (dist[u] !== 1e8 && dist[u] + wt < dist[v]) {
            return [-1];
        }
    }
    return dist;
}"""
    )
]

# 20440: Minimizing Infection Time in a Directed Graph
GRAPH_SOLUTIONS[20440] = [
    make_approach(
        "Multi-Source BFS Infection Propagation",
        "Initialize queue with all initially infected nodes at time 0. Spread infection to adjacent nodes along directed edges. The total infection time is the max time taken to reach any node, or -1 if some nodes remain uninfected.",
        "O(V + E)", "O(V)",
        """class Solution {
public:
    int minInfectionTime(int n, vector<vector<int>>& edges, vector<int>& infected) {
        vector<vector<int>> adj(n);
        for (auto& e : edges) adj[e[0]].push_back(e[1]);
        queue<int> q;
        vector<int> time(n, -1);
        for (int u : infected) {
            time[u] = 0;
            q.push(u);
        }
        int maxTime = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (time[v] == -1) {
                    time[v] = time[u] + 1;
                    maxTime = max(maxTime, time[v]);
                    q.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) if (time[i] == -1) return -1;
        return maxTime;
    }
};""",
        """class Solution {
    public int minInfectionTime(int n, int[][] edges, int[] infected) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(e[1]);
        Queue<Integer> q = new LinkedList<>();
        int[] time = new int[n];
        Arrays.fill(time, -1);
        for (int u : infected) {
            time[u] = 0;
            q.offer(u);
        }
        int maxTime = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (time[v] == -1) {
                    time[v] = time[u] + 1;
                    maxTime = Math.max(maxTime, time[v]);
                    q.offer(v);
                }
            }
        }
        for (int t : time) if (t == -1) return -1;
        return maxTime;
    }
}""",
        """class Solution:
    def minInfectionTime(self, n: int, edges: List[List[int]], infected: List[int]) -> int:
        adj = [[] for _ in range(n)]
        for u, v in edges: adj[u].append(v)
        time = [-1] * n
        q = collections.deque()
        for u in infected:
            time[u] = 0
            q.append(u)
        max_time = 0
        while q:
            u = q.popleft()
            for v in adj[u]:
                if time[v] == -1:
                    time[v] = time[u] + 1
                    max_time = max(max_time, time[v])
                    q.append(v)
        return max_time if all(t != -1 for t in time) else -1""",
        """function minInfectionTime(n: number, edges: number[][], infected: number[]): number {
    const adj: number[][] = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) adj[u].push(v);
    const time = new Array(n).fill(-1);
    const q: number[] = [];
    for (const u of infected) {
        time[u] = 0;
        q.push(u);
    }
    let maxTime = 0;
    while (q.length > 0) {
        const u = q.shift()!;
        for (const v of adj[u]) {
            if (time[v] === -1) {
                time[v] = time[u] + 1;
                maxTime = Math.max(maxTime, time[v]);
                q.push(v);
            }
        }
    }
    return time.every(t => t !== -1) ? maxTime : -1;
}"""
    )
]

# 20441: Shortest path with one curved edge in an undirected Graph
GRAPH_SOLUTIONS[20441] = [
    make_approach(
        "Two-Way Dijkstra with Curved Edge Testing",
        "Run Dijkstra from source node a to get distA. Run Dijkstra from destination node b to get distB. For each curved edge (u, v, c_wt), check paths distA[u] + c_wt + distB[v] and distA[v] + c_wt + distB[u]. Minimum is answer.",
        "O(E log V)", "O(V + E)",
        """class Solution {
    vector<int> dijkstra(int n, int src, vector<vector<pair<int, int>>>& adj) {
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
        vector<int> dist(n + 1, 1e9);
        dist[src] = 0;
        pq.push({0, src});
        while (!pq.empty()) {
            auto [d, u] = pq.top(); pq.pop();
            if (d > dist[u]) continue;
            for (auto& [v, wt] : adj[u]) {
                if (dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                    pq.push({dist[v], v});
                }
            }
        }
        return dist;
    }
public:
    int shortestPath(int n, int m, int a, int b, vector<vector<int>>& edges) {
        vector<vector<pair<int, int>>> adj(n + 1);
        for (auto& e : edges) {
            adj[e[0]].push_back({e[1], e[2]});
            adj[e[1]].push_back({e[0], e[2]});
        }
        vector<int> distA = dijkstra(n, a, adj);
        vector<int> distB = dijkstra(n, b, adj);
        int ans = distA[b];
        for (auto& e : edges) {
            int u = e[0], v = e[1], c_wt = e[3];
            ans = min(ans, distA[u] + c_wt + distB[v]);
            ans = min(ans, distA[v] + c_wt + distB[u]);
        }
        return ans >= 1e9 ? -1 : ans;
    }
};""",
        """class Solution {
    private static int[] dijkstra(int n, int src, List<List<int[]>> adj) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> Integer.compare(x[0], y[0]));
        int[] dist = new int[n + 1];
        Arrays.fill(dist, (int) 1e9);
        dist[src] = 0;
        pq.offer(new int[]{0, src});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], wt = edge[1];
                if (dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                    pq.offer(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }
    public int shortestPath(int n, int m, int a, int b, ArrayList<ArrayList<Integer>> edges) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (ArrayList<Integer> e : edges) {
            adj.get(e.get(0)).add(new int[]{e.get(1), e.get(2)});
            adj.get(e.get(1)).add(new int[]{e.get(0), e.get(2)});
        }
        int[] distA = dijkstra(n, a, adj);
        int[] distB = dijkstra(n, b, adj);
        int ans = distA[b];
        for (ArrayList<Integer> e : edges) {
            int u = e.get(0), v = e.get(1), c_wt = e.get(3);
            ans = Math.min(ans, distA[u] + c_wt + distB[v]);
            ans = Math.min(ans, distA[v] + c_wt + distB[u]);
        }
        return ans >= 1e9 ? -1 : ans;
    }
}""",
        """class Solution:
    def shortestPath(self, n: int, m: int, a: int, b: int, edges: List[List[int]]) -> int:
        import heapq
        adj = [[] for _ in range(n + 1)]
        for u, v, w1, w2 in edges:
            adj[u].append((v, w1))
            adj[v].append((u, w1))
        def dijkstra(src):
            dist = [float('inf')] * (n + 1)
            dist[src] = 0
            pq = [(0, src)]
            while pq:
                d, u = heapq.heappop(pq)
                if d > dist[u]: continue
                for v, wt in adj[u]:
                    if dist[u] + wt < dist[v]:
                        dist[v] = dist[u] + wt
                        heapq.heappush(pq, (dist[v], v))
            return dist
        distA = dijkstra(a)
        distB = dijkstra(b)
        ans = distA[b]
        for u, v, w1, w2 in edges:
            ans = min(ans, distA[u] + w2 + distB[v], distA[v] + w2 + distB[u])
        return ans if ans < float('inf') else -1""",
        """function shortestPath(n: number, m: number, a: number, b: number, edges: number[][]): number {
    const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
    for (const [u, v, w1] of edges) {
        adj[u].push([v, w1]);
        adj[v].push([u, w1]);
    }
    function dijkstra(src: number): number[] {
        const dist = new Array(n + 1).fill(1e9);
        dist[src] = 0;
        const visited = new Set<number>();
        for (let i = 0; i <= n; i++) {
            let u = -1;
            for (let j = 1; j <= n; j++) {
                if (!visited.has(j) && (u === -1 || dist[j] < dist[u])) u = j;
            }
            if (u === -1 || dist[u] === 1e9) break;
            visited.add(u);
            for (const [v, wt] of adj[u]) {
                if (dist[u] + wt < dist[v]) dist[v] = dist[u] + wt;
            }
        }
        return dist;
    }
    const distA = dijkstra(a);
    const distB = dijkstra(b);
    let ans = distA[b];
    for (const [u, v, , w2] of edges) {
        ans = Math.min(ans, distA[u] + w2 + distB[v], distA[v] + w2 + distB[u]);
    }
    return ans >= 1e9 ? -1 : ans;
}"""
    )
]

# 20442: Minimum Cost Path
GRAPH_SOLUTIONS[20442] = [
    make_approach(
        "2D Grid Dijkstra with 4-Way Moves",
        "Treat each grid cell (r, c) as a node with weight grid[r][c]. Use priority queue to find shortest path from (0,0) to (N-1, N-1) with 4-directional moves.",
        "O(N^2 log N)", "O(N^2)",
        """class Solution {
public:
    int minimumCostPath(vector<vector<int>>& grid) {
        int n = grid.size();
        vector<vector<int>> dist(n, vector<int>(n, 1e9));
        priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> pq;
        dist[0][0] = grid[0][0];
        pq.push({grid[0][0], 0, 0});
        int dr[] = {-1, 1, 0, 0}, dc[] = {0, 0, -1, 1};
        while (!pq.empty()) {
            auto [d, r, c] = pq.top(); pq.pop();
            if (r == n - 1 && c == n - 1) return d;
            if (d > dist[r][c]) continue;
            for (int i = 0; i < 4; i++) {
                int nr = r + dr[i], nc = c + dc[i];
                if (nr >= 0 && nc >= 0 && nr < n && nc < n) {
                    if (dist[r][c] + grid[nr][nc] < dist[nr][nc]) {
                        dist[nr][nc] = dist[r][c] + grid[nr][nc];
                        pq.push({dist[nr][nc], nr, nc});
                    }
                }
            }
        }
        return dist[n - 1][n - 1];
    }
};""",
        """class Solution {
    public int minimumCostPath(int[][] grid) {
        int n = grid.length;
        int[][] dist = new int[n][n];
        for (int[] row : dist) Arrays.fill(row, (int) 1e9);
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        dist[0][0] = grid[0][0];
        pq.offer(new int[]{grid[0][0], 0, 0});
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], r = cur[1], c = cur[2];
            if (r == n - 1 && c == n - 1) return d;
            if (d > dist[r][c]) continue;
            for (int i = 0; i < 4; i++) {
                int nr = r + dr[i], nc = c + dc[i];
                if (nr >= 0 && nc >= 0 && nr < n && nc < n) {
                    if (dist[r][c] + grid[nr][nc] < dist[nr][nc]) {
                        dist[nr][nc] = dist[r][c] + grid[nr][nc];
                        pq.offer(new int[]{dist[nr][nc], nr, nc});
                    }
                }
            }
        }
        return dist[n - 1][n - 1];
    }
}""",
        """class Solution:
    def minimumCostPath(self, grid: List[List[int]]) -> int:
        import heapq
        n = len(grid)
        dist = [[float('inf')] * n for _ in range(n)]
        dist[0][0] = grid[0][0]
        pq = [(grid[0][0], 0, 0)]
        while pq:
            d, r, c = heapq.heappop(pq)
            if r == n - 1 and c == n - 1: return d
            if d > dist[r][c]: continue
            for nr, nc in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
                if 0 <= nr < n and 0 <= nc < n:
                    if dist[r][c] + grid[nr][nc] < dist[nr][nc]:
                        dist[nr][nc] = dist[r][c] + grid[nr][nc]
                        heapq.heappush(pq, (dist[nr][nc], nr, nc))
        return dist[n - 1][n - 1]""",
        """function minimumCostPath(grid: number[][]): number {
    const n = grid.length;
    const dist: number[][] = Array.from({ length: n }, () => new Array(n).fill(1e9));
    dist[0][0] = grid[0][0];
    const visited = new Set<string>();
    const pq: [number, number, number][] = [[grid[0][0], 0, 0]];
    const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, r, c] = pq.shift()!;
        if (r === n - 1 && c === n - 1) return d;
        const key = `${r},${c}`;
        if (visited.has(key)) continue;
        visited.add(key);
        for (let i = 0; i < 4; i++) {
            const nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < n) {
                if (dist[r][c] + grid[nr][nc] < dist[nr][nc]) {
                    dist[nr][nc] = dist[r][c] + grid[nr][nc];
                    pq.push([dist[nr][nc], nr, nc]);
                }
            }
        }
    }
    return dist[n - 1][n - 1];
}"""
    )
]

# 20443: Shortest cycle in an undirected graph
GRAPH_SOLUTIONS[20443] = [
    make_approach(
        "BFS from Every Vertex",
        "Run BFS from every vertex v to detect the shortest cycle containing v. When an already-visited neighbor u != parent is reached, cycle length is dist[curr] + dist[u] + 1.",
        "O(V * (V + E))", "O(V)",
        """class Solution {
public:
    int shortestCycle(int n, vector<vector<int>>& edges) {
        vector<vector<int>> adj(n);
        for (auto& e : edges) {
            adj[e[0]].push_back(e[1]);
            adj[e[1]].push_back(e[0]);
        }
        int minCycle = 1e9;
        for (int i = 0; i < n; i++) {
            vector<int> dist(n, 1e9);
            vector<int> parent(n, -1);
            queue<int> q;
            dist[i] = 0;
            q.push(i);
            while (!q.empty()) {
                int u = q.front(); q.pop();
                for (int v : adj[u]) {
                    if (dist[v] == 1e9) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.push(v);
                    } else if (parent[u] != v) {
                        minCycle = min(minCycle, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return minCycle >= 1e9 ? -1 : minCycle;
    }
};""",
        """class Solution {
    public int shortestCycle(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int minCycle = (int) 1e9;
        for (int i = 0; i < n; i++) {
            int[] dist = new int[n];
            int[] parent = new int[n];
            Arrays.fill(dist, (int) 1e9);
            Arrays.fill(parent, -1);
            Queue<Integer> q = new LinkedList<>();
            dist[i] = 0;
            q.offer(i);
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj.get(u)) {
                    if (dist[v] == (int) 1e9) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.offer(v);
                    } else if (parent[u] != v) {
                        minCycle = Math.min(minCycle, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return minCycle >= (int) 1e9 ? -1 : minCycle;
    }
}""",
        """class Solution:
    def shortestCycle(self, n: int, edges: List[List[int]]) -> int:
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        min_cycle = float('inf')
        for i in range(n):
            dist = [float('inf')] * n
            parent = [-1] * n
            dist[i] = 0
            q = collections.deque([i])
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if dist[v] == float('inf'):
                        dist[v] = dist[u] + 1
                        parent[v] = u
                        q.append(v)
                    elif parent[u] != v:
                        min_cycle = min(min_cycle, dist[u] + dist[v] + 1)
        return min_cycle if min_cycle < float('inf') else -1""",
        """function shortestCycle(n: number, edges: number[][]): number {
    const adj: number[][] = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    let minCycle = 1e9;
    for (let i = 0; i < n; i++) {
        const dist = new Array(n).fill(1e9);
        const parent = new Array(n).fill(-1);
        dist[i] = 0;
        const q: number[] = [i];
        while (q.length > 0) {
            const u = q.shift()!;
            for (const v of adj[u]) {
                if (dist[v] === 1e9) {
                    dist[v] = dist[u] + 1;
                    parent[v] = u;
                    q.push(v);
                } else if (parent[u] !== v) {
                    minCycle = Math.min(minCycle, dist[u] + dist[v] + 1);
                }
            }
        }
    }
    return minCycle >= 1e9 ? -1 : minCycle;
}"""
    )
]

# 20444: Distance of nearest 1
GRAPH_SOLUTIONS[20444] = [
    make_approach(
        "Multi-source BFS from all 1s",
        "Initialize queue with all cells containing 1 at distance 0. Perform BFS outwards in 4 directions to determine nearest distance for each cell.",
        "O(N * M)", "O(N * M)",
        """class Solution {
public:
    vector<vector<int>> nearest(vector<vector<int>>& grid) {
        int n = grid.size(), m = grid[0].size();
        vector<vector<int>> dist(n, vector<int>(m, -1));
        queue<pair<int, int>> q;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (grid[i][j] == 1) {
                    dist[i][j] = 0;
                    q.push({i, j});
                }
            }
        }
        int dr[] = {-1, 1, 0, 0}, dc[] = {0, 0, -1, 1};
        while (!q.empty()) {
            auto [r, c] = q.front(); q.pop();
            for (int i = 0; i < 4; i++) {
                int nr = r + dr[i], nc = c + dc[i];
                if (nr >= 0 && nc >= 0 && nr < n && nc < m && dist[nr][nc] == -1) {
                    dist[nr][nc] = dist[r][c] + 1;
                    q.push({nr, nc});
                }
            }
        }
        return dist;
    }
};""",
        """class Solution {
    public int[][] nearest(int[][] grid) {
        int n = grid.length, m = grid[0].length;
        int[][] dist = new int[n][m];
        for (int[] row : dist) Arrays.fill(row, -1);
        Queue<int[]> q = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (grid[i][j] == 1) {
                    dist[i][j] = 0;
                    q.offer(new int[]{i, j});
                }
            }
        }
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1];
            for (int i = 0; i < 4; i++) {
                int nr = r + dr[i], nc = c + dc[i];
                if (nr >= 0 && nc >= 0 && nr < n && nc < m && dist[nr][nc] == -1) {
                    dist[nr][nc] = dist[r][c] + 1;
                    q.offer(new int[]{nr, nc});
                }
            }
        }
        return dist;
    }
}""",
        """class Solution:
    def nearest(self, grid: List[List[int]]) -> List[List[int]]:
        n, m = len(grid), len(grid[0])
        dist = [[-1] * m for _ in range(n)]
        q = collections.deque()
        for i in range(n):
            for j in range(m):
                if grid[i][j] == 1:
                    dist[i][j] = 0
                    q.append((i, j))
        while q:
            r, c = q.popleft()
            for nr, nc in ((r-1,c), (r+1,c), (r,c-1), (r,c+1)):
                if 0 <= nr < n and 0 <= nc < m and dist[nr][nc] == -1:
                    dist[nr][nc] = dist[r][c] + 1
                    q.append((nr, nc))
        return dist""",
        """function nearest(grid: number[][]): number[][] {
    const n = grid.length, m = grid[0].length;
    const dist: number[][] = Array.from({ length: n }, () => new Array(m).fill(-1));
    const q: [number, number][] = [];
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            if (grid[i][j] === 1) {
                dist[i][j] = 0;
                q.push([i, j]);
            }
        }
    }
    const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
    while (q.length > 0) {
        const [r, c] = q.shift()!;
        for (let i = 0; i < 4; i++) {
            const nr = r + dr[i], nc = c + dc[i];
            if (nr >= 0 && nc >= 0 && nr < n && nc < m && dist[nr][nc] === -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push([nr, nc]);
            }
        }
    }
    return dist;
}"""
    )
]

# 20445: Unlock the Lock
GRAPH_SOLUTIONS[20445] = [
    make_approach(
        "BFS Shortest Path on Lock Wheels",
        "Model 4-digit combinations as graph states. Enqueue '0000' at distance 0. For each state, rotate each of the 4 wheels by +1 or -1 modulo 10 (avoiding deadends) until target is reached.",
        "O(10^4)", "O(10^4)",
        """class Solution {
public:
    int openLock(vector<string>& deadends, string target) {
        unordered_set<string> dead(deadends.begin(), deadends.end());
        if (dead.count("0000")) return -1;
        if (target == "0000") return 0;
        queue<pair<string, int>> q;
        q.push({"0000", 0});
        dead.insert("0000");
        while (!q.empty()) {
            auto [s, steps] = q.front(); q.pop();
            if (s == target) return steps;
            for (int i = 0; i < 4; i++) {
                char orig = s[i];
                for (int diff : {-1, 1}) {
                    s[i] = (orig - '0' + diff + 10) % 10 + '0';
                    if (!dead.count(s)) {
                        dead.insert(s);
                        q.push({s, steps + 1});
                    }
                }
                s[i] = orig;
            }
        }
        return -1;
    }
};""",
        """class Solution {
    public int openLock(String[] deadends, String target) {
        Set<String> dead = new HashSet<>(Arrays.asList(deadends));
        if (dead.contains("0000")) return -1;
        if (target.equals("0000")) return 0;
        Queue<String> q = new LinkedList<>();
        q.offer("0000");
        dead.add("0000");
        int steps = 0;
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int k = 0; k < sz; k++) {
                String s = q.poll();
                if (s.equals(target)) return steps;
                for (int i = 0; i < 4; i++) {
                    char[] ch = s.toCharArray();
                    char orig = ch[i];
                    for (int diff : new int[]{-1, 1}) {
                        ch[i] = (char) (((orig - '0' + diff + 10) % 10) + '0');
                        String next = new String(ch);
                        if (dead.add(next)) q.offer(next);
                    }
                }
            }
            steps++;
        }
        return -1;
    }
}""",
        """class Solution:
    def openLock(self, deadends: List[str], target: str) -> int:
        dead = set(deadends)
        if "0000" in dead: return -1
        if target == "0000": return 0
        q = collections.deque([("0000", 0)])
        dead.add("0000")
        while q:
            s, steps = q.popleft()
            if s == target: return steps
            for i in range(4):
                digit = int(s[i])
                for diff in (-1, 1):
                    new_digit = (digit + diff) % 10
                    next_s = s[:i] + str(new_digit) + s[i+1:]
                    if next_s not in dead:
                        dead.add(next_s)
                        q.append((next_s, steps + 1))
        return -1""",
        """function openLock(deadends: string[], target: string): number {
    const dead = new Set<string>(deadends);
    if (dead.has("0000")) return -1;
    if (target === "0000") return 0;
    const q: [string, number][] = [["0000", 0]];
    dead.add("0000");
    while (q.length > 0) {
        const [s, steps] = q.shift()!;
        if (s === target) return steps;
        for (let i = 0; i < 4; i++) {
            const digit = Number(s[i]);
            for (const diff of [-1, 1]) {
                const newDigit = (digit + diff + 10) % 10;
                const nextS = s.slice(0, i) + newDigit + s.slice(i + 1);
                if (!dead.has(nextS)) {
                    dead.add(nextS);
                    q.push([nextS, steps + 1]);
                }
            }
        }
    }
    return -1;
}"""
    )
]

# 20447: Prim's Algorithm
GRAPH_SOLUTIONS[20447] = [
    make_approach(
        "Prim's Minimum Spanning Tree via Priority Queue",
        "Maintain visited set and priority queue of (edge_weight, node). Start at node 0. Pop min edge; if node unvisited, add weight to MST total and push all its incident edges to unvisited neighbors.",
        "O(E log V)", "O(V)",
        """class Solution {
public:
    int spanningTree(int V, vector<vector<int>> adj[]) {
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
        vector<bool> vis(V, false);
        pq.push({0, 0});
        int totalWeight = 0;
        while (!pq.empty()) {
            auto [wt, u] = pq.top(); pq.pop();
            if (vis[u]) continue;
            vis[u] = true;
            totalWeight += wt;
            for (auto& edge : adj[u]) {
                int v = edge[0], w = edge[1];
                if (!vis[v]) pq.push({w, v});
            }
        }
        return totalWeight;
    }
};""",
        """class Solution {
    static int spanningTree(int V, int E, List<List<int[]>> adj) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        boolean[] vis = new boolean[V];
        pq.offer(new int[]{0, 0});
        int totalWeight = 0;
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int wt = cur[0], u = cur[1];
            if (vis[u]) continue;
            vis[u] = true;
            totalWeight += wt;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (!vis[v]) pq.offer(new int[]{w, v});
            }
        }
        return totalWeight;
    }
}""",
        """class Solution:
    def spanningTree(self, V: int, adj: List[List[List[int]]]) -> int:
        import heapq
        vis = [False] * V
        pq = [(0, 0)]
        total_wt = 0
        while pq:
            wt, u = heapq.heappop(pq)
            if vis[u]: continue
            vis[u] = True
            total_wt += wt
            for v, w in adj[u]:
                if not vis[v]: heapq.heappush(pq, (w, v))
        return total_wt""",
        """function spanningTree(V: number, adj: number[][][]): number {
    const vis = new Array(V).fill(false);
    const pq: [number, number][] = [[0, 0]];
    let totalWt = 0;
    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [wt, u] = pq.shift()!;
        if (vis[u]) continue;
        vis[u] = true;
        totalWt += wt;
        for (const [v, w] of adj[u]) {
            if (!vis[v]) pq.push([w, v]);
        }
    }
    return totalWt;
}"""
    )
]

# 20449: Kruskal's Algorithm
GRAPH_SOLUTIONS[20449] = [
    make_approach(
        "Kruskal's MST with Disjoint Set Union",
        "Sort all edges by weight ascending. Iterate through edges and connect components using DSU. If endpoints u and v are in different components, union them and add weight to MST.",
        "O(E log E)", "O(V)",
        """class DSU {
    vector<int> parent, rank;
public:
    DSU(int n) : parent(n), rank(n, 0) { iota(parent.begin(), parent.end(), 0); }
    int find(int i) { return parent[i] == i ? i : parent[i] = find(parent[i]); }
    bool unite(int i, int j) {
        int rootI = find(i), rootJ = find(j);
        if (rootI == rootJ) return false;
        if (rank[rootI] < rank[rootJ]) swap(rootI, rootJ);
        parent[rootJ] = rootI;
        if (rank[rootI] == rank[rootJ]) rank[rootI]++;
        return true;
    }
};

class Solution {
public:
    int kruskalMST(int V, vector<vector<int>>& edges) {
        // edges: [u, v, wt]
        sort(edges.begin(), edges.end(), [](const vector<int>& a, const vector<int>& b) {
            return a[2] < b[2];
        });
        DSU dsu(V);
        int totalWeight = 0, count = 0;
        for (auto& e : edges) {
            if (dsu.unite(e[0], e[1])) {
                totalWeight += e[2];
                if (++count == V - 1) break;
            }
        }
        return totalWeight;
    }
};""",
        """class Solution {
    static class DSU {
        int[] parent, rank;
        DSU(int n) {
            parent = new int[n]; rank = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        int find(int i) { return parent[i] == i ? i : (parent[i] = find(parent[i])); }
        boolean unite(int i, int j) {
            int rootI = find(i), rootJ = find(j);
            if (rootI == rootJ) return false;
            if (rank[rootI] < rank[rootJ]) { int t = rootI; rootI = rootJ; rootJ = t; }
            parent[rootJ] = rootI;
            if (rank[rootI] == rank[rootJ]) rank[rootI]++;
            return true;
        }
    }
    public int kruskalMST(int V, int[][] edges) {
        Arrays.sort(edges, (a, b) -> Integer.compare(a[2], b[2]));
        DSU dsu = new DSU(V);
        int totalWeight = 0, count = 0;
        for (int[] e : edges) {
            if (dsu.unite(e[0], e[1])) {
                totalWeight += e[2];
                if (++count == V - 1) break;
            }
        }
        return totalWeight;
    }
}""",
        """class Solution:
    def kruskalMST(self, V: int, edges: List[List[int]]) -> int:
        parent = list(range(V))
        rank = [0] * V
        def find(i):
            if parent[i] == i: return i
            parent[i] = find(parent[i])
            return parent[i]
        def unite(i, j):
            ri, rj = find(i), find(j)
            if ri == rj: return False
            if rank[ri] < rank[rj]: ri, rj = rj, ri
            parent[rj] = ri
            if rank[ri] == rank[rj]: rank[ri] += 1
            return True
        edges.sort(key=lambda x: x[2])
        total_wt, count = 0, 0
        for u, v, wt in edges:
            if unite(u, v):
                total_wt += wt
                count += 1
                if count == V - 1: break
        return total_wt""",
        """function kruskalMST(V: number, edges: number[][]): number {
    const parent = Array.from({ length: V }, (_, i) => i);
    const rank = new Array(V).fill(0);
    function find(i: number): number {
        return parent[i] === i ? i : (parent[i] = find(parent[i]));
    }
    function unite(i: number, j: number): boolean {
        let ri = find(i), rj = find(j);
        if (ri === rj) return false;
        if (rank[ri] < rank[rj]) { const t = ri; ri = rj; rj = t; }
        parent[rj] = ri;
        if (rank[ri] === rank[rj]) rank[ri]++;
        return true;
    }
    edges.sort((a, b) => a[2] - b[2]);
    let totalWt = 0, count = 0;
    for (const [u, v, wt] of edges) {
        if (unite(u, v)) {
            totalWt += wt;
            if (++count === V - 1) break;
        }
    }
    return totalWt;
}"""
    )
]

# 20450: Detect Cycle using DSU
GRAPH_SOLUTIONS[20450] = [
    make_approach(
        "Union-Find Cycle Detection in Undirected Graph",
        "Iterate over all edges. For each edge (u, v), find roots of u and v. If find(u) == find(v), adding edge creates a cycle. Otherwise union u and v.",
        "O(E * alpha(V))", "O(V)",
        """class Solution {
    int find(int i, vector<int>& parent) {
        return parent[i] == i ? i : parent[i] = find(parent[i], parent);
    }
public:
    int detectCycle(int V, vector<int> adj[]) {
        vector<int> parent(V);
        iota(parent.begin(), parent.end(), 0);
        for (int u = 0; u < V; u++) {
            for (int v : adj[u]) {
                if (u < v) {
                    int rootU = find(u, parent), rootV = find(v, parent);
                    if (rootU == rootV) return 1;
                    parent[rootU] = rootV;
                }
            }
        }
        return 0;
    }
};""",
        """class Solution {
    private int find(int i, int[] parent) {
        return parent[i] == i ? i : (parent[i] = find(parent[i], parent));
    }
    public int detectCycle(int V, ArrayList<ArrayList<Integer>> adj) {
        int[] parent = new int[V];
        for (int i = 0; i < V; i++) parent[i] = i;
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                if (u < v) {
                    int rootU = find(u, parent), rootV = find(v, parent);
                    if (rootU == rootV) return 1;
                    parent[rootU] = rootV;
                }
            }
        }
        return 0;
    }
}""",
        """class Solution:
    def detectCycle(self, V: int, adj: List[List[int]]) -> int:
        parent = list(range(V))
        def find(i):
            if parent[i] == i: return i
            parent[i] = find(parent[i])
            return parent[i]
        for u in range(V):
            for v in adj[u]:
                if u < v:
                    ru, rv = find(u), find(v)
                    if ru == rv: return 1
                    parent[ru] = rv
        return 0""",
        """function detectCycle(V: number, adj: number[][]): number {
    const parent = Array.from({ length: V }, (_, i) => i);
    function find(i: number): number {
        return parent[i] === i ? i : (parent[i] = find(parent[i]));
    }
    for (let u = 0; u < V; u++) {
        for (const v of adj[u]) {
            if (u < v) {
                const ru = find(u), rv = find(v);
                if (ru === rv) return 1;
                parent[ru] = rv;
            }
        }
    }
    return 0;
}"""
    )
]

# 20451: Total Spanning Trees
GRAPH_SOLUTIONS[20451] = [
    make_approach(
        "Kirchhoff's Matrix Tree Theorem",
        "Construct Laplacian matrix L = D - A, where D is degree matrix and A is adjacency matrix. Total spanning trees equals the determinant of any cofactor of L (submatrix obtained by removing one row and column).",
        "O(V^3)", "O(V^2)",
        """class Solution {
    int determinant(vector<vector<int>>& mat, int n) {
        if (n == 1) return mat[0][0];
        int det = 0, sign = 1;
        vector<vector<int>> sub(n - 1, vector<int>(n - 1));
        for (int f = 0; f < n; f++) {
            int subi = 0;
            for (int i = 1; i < n; i++) {
                int subj = 0;
                for (int j = 0; j < n; j++) {
                    if (j == f) continue;
                    sub[subi][subj++] = mat[i][j];
                }
                subi++;
            }
            det += sign * mat[0][f] * determinant(sub, n - 1);
            sign = -sign;
        }
        return det;
    }
public:
    int countSpanningTrees(vector<vector<int>>& graph, int n, int m) {
        vector<vector<int>> L(n, vector<int>(n, 0));
        for (int i = 0; i < n; i++) {
            int deg = 0;
            for (int j = 0; j < n; j++) {
                if (graph[i][j]) { deg++; L[i][j] = -1; }
            }
            L[i][i] = deg;
        }
        vector<vector<int>> sub(n - 1, vector<int>(n - 1));
        for (int i = 1; i < n; i++) {
            for (int j = 1; j < n; j++) sub[i - 1][j - 1] = L[i][j];
        }
        return determinant(sub, n - 1);
    }
};""",
        """class Solution {
    private int determinant(int[][] mat, int n) {
        if (n == 1) return mat[0][0];
        int det = 0, sign = 1;
        int[][] sub = new int[n - 1][n - 1];
        for (int f = 0; f < n; f++) {
            int subi = 0;
            for (int i = 1; i < n; i++) {
                int subj = 0;
                for (int j = 0; j < n; j++) {
                    if (j == f) continue;
                    sub[subi][subj++] = mat[i][j];
                }
                subi++;
            }
            det += sign * mat[0][f] * determinant(sub, n - 1);
            sign = -sign;
        }
        return det;
    }
    public int countSpanningTrees(int[][] graph, int n, int m) {
        int[][] L = new int[n][n];
        for (int i = 0; i < n; i++) {
            int deg = 0;
            for (int j = 0; j < n; j++) {
                if (graph[i][j] == 1) { deg++; L[i][j] = -1; }
            }
            L[i][i] = deg;
        }
        int[][] sub = new int[n - 1][n - 1];
        for (int i = 1; i < n; i++) {
            for (int j = 1; j < n; j++) sub[i - 1][j - 1] = L[i][j];
        }
        return determinant(sub, n - 1);
    }
}""",
        """class Solution:
    def countSpanningTrees(self, graph: List[List[int]], n: int, m: int) -> int:
        L = [[0] * n for _ in range(n)]
        for i in range(n):
            deg = 0
            for j in range(n):
                if graph[i][j]:
                    deg += 1
                    L[i][j] = -1
            L[i][i] = deg
        sub = [row[1:] for row in L[1:]]
        def det(mat):
            sz = len(mat)
            if sz == 1: return mat[0][0]
            total, sign = 0, 1
            for f in range(sz):
                minor = [[mat[i][j] for j in range(sz) if j != f] for i in range(1, sz)]
                total += sign * mat[0][f] * det(minor)
                sign = -sign
            return total
        return det(sub)""",
        """function countSpanningTrees(graph: number[][], n: number, m: number): number {
    const L: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        let deg = 0;
        for (let j = 0; j < n; j++) {
            if (graph[i][j] === 1) { deg++; L[i][j] = -1; }
        }
        L[i][i] = deg;
    }
    const sub: number[][] = [];
    for (let i = 1; i < n; i++) sub.push(L[i].slice(1));
    function det(mat: number[][]): number {
        const sz = mat.length;
        if (sz === 1) return mat[0][0];
        let total = 0, sign = 1;
        for (let f = 0; f < sz; f++) {
            const minor: number[][] = [];
            for (let i = 1; i < sz; i++) {
                minor.push(mat[i].filter((_, j) => j !== f));
            }
            total += sign * mat[0][f] * det(minor);
            sign = -sign;
        }
        return total;
    }
    return det(sub);
}"""
    )
]

# 20452: Job Sequencing using Disjoint Set
GRAPH_SOLUTIONS[20452] = [
    make_approach(
        "Disjoint Set Slot Allocation in O(alpha(N))",
        "Initialize DSU where parent[i] points to the latest available slot <= i. For each sorted job, find root = find(job.dead). If root > 0, schedule job at root and union root with root - 1.",
        "O(N log N + N * alpha(max_dead))", "O(max_dead)",
        """struct Job { int id, dead, profit; };

class Solution {
    int find(int i, vector<int>& parent) {
        return parent[i] == i ? i : parent[i] = find(parent[i], parent);
    }
public:
    vector<int> JobScheduling(Job arr[], int n) {
        sort(arr, arr + n, [](const Job& a, const Job& b) { return a.profit > b.profit; });
        int maxDead = 0;
        for (int i = 0; i < n; i++) maxDead = max(maxDead, arr[i].dead);
        vector<int> parent(maxDead + 1);
        iota(parent.begin(), parent.end(), 0);
        int count = 0, totalProfit = 0;
        for (int i = 0; i < n; i++) {
            int slot = find(arr[i].dead, parent);
            if (slot > 0) {
                count++;
                totalProfit += arr[i].profit;
                parent[slot] = find(slot - 1, parent);
            }
        }
        return {count, totalProfit};
    }
};""",
        """class Solution {
    private int find(int i, int[] parent) {
        return parent[i] == i ? i : (parent[i] = find(parent[i], parent));
    }
    public int[] JobScheduling(Job[] arr, int n) {
        Arrays.sort(arr, (a, b) -> Integer.compare(b.profit, a.profit));
        int maxDead = 0;
        for (Job j : arr) maxDead = Math.max(maxDead, j.dead);
        int[] parent = new int[maxDead + 1];
        for (int i = 0; i <= maxDead; i++) parent[i] = i;
        int count = 0, totalProfit = 0;
        for (int i = 0; i < n; i++) {
            int slot = find(arr[i].dead, parent);
            if (slot > 0) {
                count++;
                totalProfit += arr[i].profit;
                parent[slot] = find(slot - 1, parent);
            }
        }
        return new int[]{count, totalProfit};
    }
}""",
        """class Solution:
    def JobScheduling(self, Jobs, n):
        jobs = sorted(Jobs, key=lambda x: x[2], reverse=True)
        max_dead = max(j[1] for j in jobs)
        parent = list(range(max_dead + 1))
        def find(i):
            if parent[i] == i: return i
            parent[i] = find(parent[i])
            return parent[i]
        count, total_profit = 0, 0
        for j in jobs:
            slot = find(j[1])
            if slot > 0:
                count += 1
                total_profit += j[2]
                parent[slot] = find(slot - 1)
        return [count, total_profit]""",
        """function jobSchedulingDSU(arr: { id: number; dead: number; profit: number }[], n: number): [number, number] {
    arr.sort((a, b) => b.profit - a.profit);
    let maxDead = 0;
    for (const j of arr) if (j.dead > maxDead) maxDead = j.dead;
    const parent = Array.from({ length: maxDead + 1 }, (_, i) => i);
    function find(i: number): number {
        return parent[i] === i ? i : (parent[i] = find(parent[i]));
    }
    let count = 0, totalProfit = 0;
    for (let i = 0; i < n; i++) {
        const slot = find(arr[i].dead);
        if (slot > 0) {
            count++;
            totalProfit += arr[i].profit;
            parent[slot] = find(slot - 1);
        }
    }
    return [count, totalProfit];
}"""
    )
]

# 20453: Number of connected components of a graph using disjoint set union
GRAPH_SOLUTIONS[20453] = [
    make_approach(
        "Disjoint Set Union Component Counting",
        "Initialize count = V. For each edge (u, v), find roots. If roots differ, union them and decrement count by 1.",
        "O(V + E * alpha(V))", "O(V)",
        """class Solution {
    int find(int i, vector<int>& parent) {
        return parent[i] == i ? i : parent[i] = find(parent[i], parent);
    }
public:
    int countComponents(int n, vector<vector<int>>& edges) {
        vector<int> parent(n);
        iota(parent.begin(), parent.end(), 0);
        int components = n;
        for (auto& e : edges) {
            int rootU = find(e[0], parent), rootV = find(e[1], parent);
            if (rootU != rootV) {
                parent[rootU] = rootV;
                components--;
            }
        }
        return components;
    }
};""",
        """class Solution {
    private int find(int i, int[] parent) {
        return parent[i] == i ? i : (parent[i] = find(parent[i], parent));
    }
    public int countComponents(int n, int[][] edges) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int components = n;
        for (int[] e : edges) {
            int rootU = find(e[0], parent), rootV = find(e[1], parent);
            if (rootU != rootV) {
                parent[rootU] = rootV;
                components--;
            }
        }
        return components;
    }
}""",
        """class Solution:
    def countComponents(self, n: int, edges: List[List[int]]) -> int:
        parent = list(range(n))
        def find(i):
            if parent[i] == i: return i
            parent[i] = find(parent[i])
            return parent[i]
        components = n
        for u, v in edges:
            ru, rv = find(u), find(v)
            if ru != rv:
                parent[ru] = rv
                components -= 1
        return components""",
        """function countComponents(n: number, edges: number[][]): number {
    const parent = Array.from({ length: n }, (_, i) => i);
    function find(i: number): number {
        return parent[i] === i ? i : (parent[i] = find(parent[i]));
    }
    let components = n;
    for (const [u, v] of edges) {
        const ru = find(u), rv = find(v);
        if (ru !== rv) {
            parent[ru] = rv;
            components--;
        }
    }
    return components;
}"""
    )
]

print(f"Loaded {len(GRAPH_SOLUTIONS)} Graph solutions!")
