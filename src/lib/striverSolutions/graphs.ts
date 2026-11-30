import { StriverProblemData } from './types';

export const GRAPH_SOLUTIONS: Record<string, StriverProblemData> = {
  "number-of-provinces": {
    "statement": "There are n cities. You are given an n x n matrix isConnected where isConnected[i][j] = 1 if city i and city j are directly connected. Return total number of provinces.",
    "examples": [
      {
        "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= n <= 200"
    ],
    "optimalSolution": {
      "intuition": "Find the number of connected components in an undirected graph using DFS/BFS with a visited array.",
      "steps": [
        "1. Maintain visited array of size n initialized to 0, count = 0.",
        "2. For each node i from 0 to n-1:",
        "   - If not visited: count++, call dfs(i) to mark all nodes in the component.",
        "3. Return count."
      ],
      "timeComplexity": "O(N^2) — Inspecting adjacency matrix.",
      "spaceComplexity": "O(N) — Visited array and recursion stack.",
      "code": {
        "cpp": "class Solution {\n    void dfs(int node, vector<vector<int>>& isConnected, vector<int>& vis) {\n        vis[node] = 1;\n        for (int j = 0; j < isConnected.size(); j++) {\n            if (isConnected[node][j] == 1 && !vis[j]) {\n                dfs(j, isConnected, vis);\n            }\n        }\n    }\npublic:\n    int findCircleNum(vector<vector<int>>& isConnected) {\n        int n = isConnected.size(), cnt = 0;\n        vector<int> vis(n, 0);\n        for (int i = 0; i < n; i++) {\n            if (!vis[i]) {\n                cnt++;\n                dfs(i, isConnected, vis);\n            }\n        }\n        return cnt;\n    }\n};",
        "java": "class Solution {\n    private void dfs(int node, int[][] isConnected, boolean[] vis) {\n        vis[node] = true;\n        for (int j = 0; j < isConnected.length; j++) {\n            if (isConnected[node][j] == 1 && !vis[j]) {\n                dfs(j, isConnected, vis);\n            }\n        }\n    }\n    public int findCircleNum(int[][] isConnected) {\n        int n = isConnected.length, cnt = 0;\n        boolean[] vis = new boolean[n];\n        for (int i = 0; i < n; i++) {\n            if (!vis[i]) {\n                cnt++;\n                dfs(i, isConnected, vis);\n            }\n        }\n        return cnt;\n    }\n}",
        "python": "class Solution:\n    def findCircleNum(self, isConnected: list[list[int]]) -> int:\n        n, vis, cnt = len(isConnected), set(), 0\n        def dfs(node):\n            vis.add(node)\n            for j in range(n):\n                if isConnected[node][j] == 1 and j not in vis:\n                    dfs(j)\n        for i in range(n):\n            if i not in vis:\n                cnt += 1\n                dfs(i)\n        return cnt",
        "typescript": "function findCircleNum(isConnected: number[][]): number {\n  const n = isConnected.length;\n  const vis = new Array(n).fill(false);\n  let cnt = 0;\n  function dfs(node: number) {\n    vis[node] = true;\n    for (let j = 0; j < n; j++) {\n      if (isConnected[node][j] === 1 && !vis[j]) dfs(j);\n    }\n  }\n  for (let i = 0; i < n; i++) {\n    if (!vis[i]) {\n      cnt++;\n      dfs(i);\n    }\n  }\n  return cnt;\n}"
      }
    }
  },
  "rotting-oranges": {
    "statement": "You are given an m x n grid containing values 0 (empty), 1 (fresh orange), 2 (rotten orange). Every minute, fresh oranges 4-directionally adjacent to rotten ones become rotten. Return minimum minutes until no fresh oranges remain, or -1.",
    "examples": [
      {
        "input": "grid = [[2,1,1],[1,1,0],[0,1,1]]",
        "output": "4"
      }
    ],
    "constraints": [
      "m == grid.length",
      "n == grid[i].length",
      "1 <= m, n <= 10"
    ],
    "optimalSolution": {
      "intuition": "Multi-Source BFS: Push all initially rotten oranges into a queue with time 0. Count fresh oranges. Pop from queue and rot adjacent fresh oranges, incrementing time. If all fresh oranges are rotted, return time, else -1.",
      "steps": [
        "1. Initialize queue q with all (r, c, 0) for grid[r][c] == 2, count fresh oranges.",
        "2. While q is not empty: pop (r, c, t), maxTime = max(maxTime, t).",
        "   - For each 4 neighbors: if valid and fresh, mark rotten, push (nr, nc, t + 1), freshCount--.",
        "3. If freshCount == 0 return maxTime, else return -1."
      ],
      "timeComplexity": "O(N * M) — Standard BFS on grid.",
      "spaceComplexity": "O(N * M) — BFS queue.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        int n = grid.size(), m = grid[0].size();\n        queue<pair<pair<int, int>, int>> q;\n        int fresh = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (grid[i][j] == 2) q.push({{i, j}, 0});\n                else if (grid[i][j] == 1) fresh++;\n            }\n        }\n        int tm = 0, cnt = 0;\n        int drow[] = {-1, 0, 1, 0}, dcol[] = {0, 1, 0, -1};\n        while (!q.empty()) {\n            int r = q.front().first.first, c = q.front().first.second, t = q.front().second;\n            q.pop();\n            tm = max(tm, t);\n            for (int i = 0; i < 4; i++) {\n                int nrow = r + drow[i], ncol = c + dcol[i];\n                if (nrow >= 0 && nrow < n && ncol >= 0 && ncol < m && grid[nrow][ncol] == 1) {\n                    grid[nrow][ncol] = 2;\n                    q.push({{nrow, ncol}, t + 1});\n                    cnt++;\n                }\n            }\n        }\n        return cnt == fresh ? tm : -1;\n    }\n};",
        "java": "import java.util.*;\nclass Solution {\n    public int orangesRotting(int[][] grid) {\n        int n = grid.length, m = grid[0].length;\n        Queue<int[]> q = new LinkedList<>();\n        int fresh = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (grid[i][j] == 2) q.offer(new int[]{i, j, 0});\n                else if (grid[i][j] == 1) fresh++;\n            }\n        }\n        int tm = 0, rotted = 0;\n        int[] dr = {-1, 0, 1, 0}, dc = {0, 1, 0, -1};\n        while (!q.isEmpty()) {\n            int[] cell = q.poll();\n            int r = cell[0], c = cell[1], t = cell[2];\n            tm = Math.max(tm, t);\n            for (int i = 0; i < 4; i++) {\n                int nr = r + dr[i], nc = c + dc[i];\n                if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] == 1) {\n                    grid[nr][nc] = 2;\n                    q.offer(new int[]{nr, nc, t + 1});\n                    rotted++;\n                }\n            }\n        }\n        return rotted == fresh ? tm : -1;\n    }\n}",
        "python": "from collections import deque\nclass Solution:\n    def orangesRotting(self, grid: list[list[int]]) -> int:\n        n, m = len(grid), len(grid[0])\n        q, fresh = deque(), 0\n        for r in range(n):\n            for c in range(m):\n                if grid[r][c] == 2: q.append((r, c, 0))\n                elif grid[r][c] == 1: fresh += 1\n        time, rotted = 0, 0\n        while q:\n            r, c, t = q.popleft()\n            time = max(time, t)\n            for dr, dc in [(-1,0), (1,0), (0,-1), (0,1)]:\n                nr, nc = r + dr, c + dc\n                if 0 <= nr < n and 0 <= nc < m and grid[nr][nc] == 1:\n                    grid[nr][nc] = 2\n                    q.append((nr, nc, t + 1))\n                    rotted += 1\n        return time if rotted == fresh else -1",
        "typescript": "function orangesRotting(grid: number[][]): number {\n  const n = grid.length, m = grid[0].length;\n  const q: [number, number, number][] = [];\n  let fresh = 0;\n  for (let r = 0; r < n; r++) {\n    for (let c = 0; c < m; c++) {\n      if (grid[r][c] === 2) q.push([r, c, 0]);\n      else if (grid[r][c] === 1) fresh++;\n    }\n  }\n  let tm = 0, rotted = 0;\n  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];\n  while (q.length > 0) {\n    const [r, c, t] = q.shift()!;\n    tm = Math.max(tm, t);\n    for (const [dr, dc] of dirs) {\n      const nr = r + dr, nc = c + dc;\n      if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] === 1) {\n        grid[nr][nc] = 2;\n        q.push([nr, nc, t + 1]);\n        rotted++;\n      }\n    }\n  }\n  return rotted === fresh ? tm : -1;\n}"
      }
    }
  }
};
