import { StriverProblemData } from '../striverSolutionsLibrary';

export const GRAPHS_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'graph-representation-c': {
    step: 'Step 15.1',
    statement: 'Demonstrate the standard Graph Representations in C++ (Adjacency Matrix `int adj[V][V]` vs Adjacency List `vector<int> adj[V]` or `vector<vector<int>>`).',
    examples: [
      { input: 'V = 5, E = 6 edges', output: 'Adjacency Matrix: O(V^2) space | Adjacency List: O(2E) space for undirected, O(E) for directed.' }
    ],
    constraints: ['1 <= V <= 10^5, 1 <= E <= 10^5'],
    optimalSolution: {
      title: 'Adjacency List Representation',
      intuition: 'Adjacency Matrix takes O(V^2) space, causing Memory Limit Exceeded for V >= 10^4. Adjacency List stores only existing edges taking O(V + 2E) space.',
      steps: [
        '1. Initialize vector<int> adj[n + 1].',
        '2. For each edge (u, v): adj[u].push_back(v), adj[v].push_back(u) (for undirected).',
        '3. For weighted graphs, store pairs: vector<pair<int, int>> adj[n + 1].'
      ],
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + 2E)',
      code: {
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n = 5, m = 6; // n vertices, m edges
    vector<vector<int>> adj(n + 1);
    vector<pair<int, int>> edges = {{1, 2}, {1, 3}, {2, 4}, {3, 4}, {3, 5}, {4, 5}};
    for (auto& [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u); // Undirected graph
    }
    return 0;
}`,
        java: `import java.util.*;

public class GraphRep {
    public static void main(String[] args) {
        int n = 5;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        int[][] edges = {{1, 2}, {1, 3}, {2, 4}, {3, 4}, {3, 5}, {4, 5}};
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
    }
}`,
        python: `def build_graph(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return adj`,
        typescript: `function buildGraph(n: number, edges: [number, number][]): number[][] {
    const adj: number[][] = Array.from({ length: n + 1 }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    return adj;
}`
      }
    }
  },

  'rotting-oranges': {
    step: 'Step 15.2',
    statement: 'Given an `m x n` grid where 0 is empty, 1 is fresh orange, and 2 is rotten orange, determine the minimum minutes until no cell has a fresh orange. If impossible, return -1.',
    examples: [
      { input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4' },
      { input: 'grid = [[2,1,1],[0,1,1],[1,0,1]]', output: '-1' }
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 10'],
    optimalSolution: {
      title: 'Multi-Source BFS',
      intuition: 'All initially rotten oranges rot their adjacent fresh neighbors simultaneously in parallel. Push all initially rotten oranges into a BFS queue at t=0.',
      steps: [
        '1. Count fresh oranges. Push all (r, c, 0) for cells with value 2 into queue.',
        '2. While queue is not empty: pop (r, c, t), maxTime = t. For 4 neighbors: if fresh, mark rotten, push (nr, nc, t + 1), freshCount--.',
        '3. Return freshCount == 0 ? maxTime : -1.'
      ],
      timeComplexity: 'O(M * N)',
      spaceComplexity: 'O(M * N) queue',
      code: {
        cpp: `class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int m = grid.size(), n = grid[0].size();
        queue<pair<pair<int, int>, int>> q;
        int fresh = 0;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 2) q.push({{i, j}, 0});
                else if (grid[i][j] == 1) fresh++;
            }
        }
        int tm = 0, cnt = 0;
        int drow[] = {-1, 0, +1, 0};
        int dcol[] = {0, +1, 0, -1};
        while (!q.empty()) {
            int r = q.front().first.first;
            int c = q.front().first.second;
            int t = q.front().second;
            tm = max(tm, t);
            q.pop();
            for (int i = 0; i < 4; i++) {
                int nrow = r + drow[i], ncol = c + dcol[i];
                if (nrow >= 0 && nrow < m && ncol >= 0 && ncol < n && grid[nrow][ncol] == 1) {
                    grid[nrow][ncol] = 2;
                    q.push({{nrow, ncol}, t + 1});
                    cnt++;
                }
            }
        }
        return cnt == fresh ? tm : -1;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int orangesRotting(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        Queue<int[]> q = new LinkedList<>();
        int fresh = 0;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 2) q.offer(new int[]{i, j, 0});
                else if (grid[i][j] == 1) fresh++;
            }
        }
        int tm = 0, cnt = 0;
        int[] drow = {-1, 0, 1, 0}, dcol = {0, 1, 0, -1};
        while (!q.isEmpty()) {
            int[] cell = q.poll();
            int r = cell[0], c = cell[1], t = cell[2];
            tm = Math.max(tm, t);
            for (int i = 0; i < 4; i++) {
                int nr = r + drow[i], nc = c + dcol[i];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    q.offer(new int[]{nr, nc, t + 1});
                    cnt++;
                }
            }
        }
        return cnt == fresh ? tm : -1;
    }
}`,
        python: `from collections import deque

class Solution:
    def orangesRotting(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        q = deque()
        fresh = 0
        for i in range(m):
            for j in range(n):
                if grid[i][j] == 2: q.append((i, j, 0))
                elif grid[i][j] == 1: fresh += 1
        tm = 0
        cnt = 0
        while q:
            r, c, t = q.popleft()
            tm = max(tm, t)
            for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    q.append((nr, nc, t + 1))
                    cnt += 1
        return tm if cnt == fresh else -1`,
        typescript: `function orangesRotting(grid: number[][]): number {
    const m = grid.length, n = grid[0].length;
    const q: [number, number, number][] = [];
    let fresh = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 2) q.push([i, j, 0]);
            else if (grid[i][j] === 1) fresh++;
        }
    }
    let tm = 0, cnt = 0;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    while (q.length > 0) {
        const [r, c, t] = q.shift()!;
        tm = Math.max(tm, t);
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1) {
                grid[nr][nc] = 2;
                q.push([nr, nc, t + 1]);
                cnt++;
            }
        }
    }
    return cnt === fresh ? tm : -1;
}`
      }
    }
  },

  'djisktra-s-algorithm': {
    step: 'Step 15.4',
    statement: 'Given a weighted, undirected and connected graph of `V` vertices and an adjacency list `adj`, find the shortest distance of all vertices from the source vertex `S` using Dijkstra\'s Algorithm.',
    examples: [
      { input: 'V = 3, E = 3, adj = [[[1, 1], [2, 6]], [[2, 3], [0, 1]], [[1, 3], [0, 6]]], S = 2', output: '[4, 3, 0]', explanation: 'Shortest distance from vertex 2 to 0 is 4 (2->1->0), to 1 is 3 (2->1), to 2 is 0.' }
    ],
    constraints: ['1 <= V <= 1000', '0 <= S < V', 'Weights >= 0'],
    optimalSolution: {
      title: 'Min-Heap (Priority Queue) Dijkstra',
      intuition: 'Greedily select the unvisited vertex with the minimum known distance. Relax all its outgoing edges.',
      steps: [
        '1. Initialize dist[0..V-1] = INF, dist[S] = 0.',
        '2. Push (0, S) into min-heap priority_queue.',
        '3. While pq is not empty:',
        '   a. Pop (d, u). If d > dist[u] continue.',
        '   b. For each neighbor (v, weight): if dist[u] + weight < dist[v], dist[v] = dist[u] + weight, push (dist[v], v).',
        '4. Return dist array.'
      ],
      timeComplexity: 'O(E log V)',
      spaceComplexity: 'O(V + E)',
      code: {
        cpp: `vector<int> dijkstra(int V, vector<vector<int>> adj[], int S) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(V, 1e9);
    dist[S] = 0;
    pq.push({0, S});
    while (!pq.empty()) {
        auto [d, node] = pq.top();
        pq.pop();
        if (d > dist[node]) continue;
        for (auto& edge : adj[node]) {
            int adjNode = edge[0];
            int wt = edge[1];
            if (d + wt < dist[adjNode]) {
                dist[adjNode] = d + wt;
                pq.push({dist[adjNode], adjNode});
            }
        }
    }
    return dist;
}`,
        java: `import java.util.*;

class Pair {
    int node, dist;
    Pair(int node, int dist) { this.node = node; this.dist = dist; }
}

public class Solution {
    public static int[] dijkstra(int V, ArrayList<ArrayList<ArrayList<Integer>>> adj, int S) {
        PriorityQueue<Pair> pq = new PriorityQueue<>((a, b) -> a.dist - b.dist);
        int[] dist = new int[V];
        Arrays.fill(dist, (int) 1e9);
        dist[S] = 0;
        pq.offer(new Pair(S, 0));
        while (!pq.isEmpty()) {
            Pair p = pq.poll();
            int u = p.node, d = p.dist;
            if (d > dist[u]) continue;
            for (ArrayList<Integer> edge : adj.get(u)) {
                int v = edge.get(0), wt = edge.get(1);
                if (d + wt < dist[v]) {
                    dist[v] = d + wt;
                    pq.offer(new Pair(v, dist[v]));
                }
            }
        }
        return dist;
    }
}`,
        python: `import heapq

def dijkstra(V: int, adj: list[list[list[int]]], S: int) -> list[int]:
    dist = [float('inf')] * V
    dist[S] = 0
    pq = [(0, S)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, wt in adj[u]:
            if d + wt < dist[v]:
                dist[v] = d + wt
                heapq.heappush(pq, (dist[v], v))
    return dist`,
        typescript: `function dijkstra(V: number, adj: [number, number][][], S: number): number[] {
    const dist = new Array(V).fill(Infinity);
    dist[S] = 0;
    const pq: [number, number][] = [[0, S]]; // [dist, node]
    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift()!;
        if (d > dist[u]) continue;
        for (const [v, wt] of adj[u]) {
            if (d + wt < dist[v]) {
                dist[v] = d + wt;
                pq.push([dist[v], v]);
            }
        }
    }
    return dist;
}`
      }
    }
  },

  'bellman-ford-algorithm': {
    step: 'Step 15.4',
    statement: 'Given a weighted, directed graph with `V` vertices and `edges` (which may contain negative weights), find shortest paths from source `S`. Detect negative weight cycles by returning `[-1]`.',
    examples: [
      { input: 'V = 3, edges = [[0,1,5],[1,0,3],[1,2,-1],[2,0,1]], S = 2', output: '[1, 6, 0]' }
    ],
    constraints: ['1 <= V <= 500', '-1000 <= weight <= 1000'],
    optimalSolution: {
      title: 'Bellman-Ford Algorithm (Relax all edges V-1 times)',
      intuition: 'Shortest path without cycles has at most V-1 edges. Relax all edges V-1 times. A subsequent V-th relaxation that reduces any distance indicates a negative weight cycle.',
      steps: [
        '1. Initialize dist[0..V-1] = 1e8, dist[S] = 0.',
        '2. For i from 1 to V-1: for each edge (u, v, wt): if dist[u] != 1e8 && dist[u] + wt < dist[v]: dist[v] = dist[u] + wt.',
        '3. For each edge: if dist[u] != 1e8 && dist[u] + wt < dist[v]: return {-1} (negative cycle).',
        '4. Return dist.'
      ],
      timeComplexity: 'O(V * E)',
      spaceComplexity: 'O(V)',
      code: {
        cpp: `vector<int> bellmanFord(int V, vector<vector<int>>& edges, int S) {
    vector<int> dist(V, 1e8);
    dist[S] = 0;
    for (int i = 0; i < V - 1; i++) {
        for (auto& edge : edges) {
            int u = edge[0], v = edge[1], wt = edge[2];
            if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                dist[v] = dist[u] + wt;
            }
        }
    }
    // N-th relaxation to detect negative cycle
    for (auto& edge : edges) {
        int u = edge[0], v = edge[1], wt = edge[2];
        if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
            return {-1};
        }
    }
    return dist;
}`,
        java: `import java.util.*;

public class Solution {
    public static int[] bellmanFord(int V, int[][] edges, int S) {
        int[] dist = new int[V];
        Arrays.fill(dist, (int) 1e8);
        dist[S] = 0;
        for (int i = 0; i < V - 1; i++) {
            for (int[] edge : edges) {
                int u = edge[0], v = edge[1], wt = edge[2];
                if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                    dist[v] = dist[u] + wt;
                }
            }
        }
        for (int[] edge : edges) {
            int u = edge[0], v = edge[1], wt = edge[2];
            if (dist[u] != 1e8 && dist[u] + wt < dist[v]) {
                return new int[]{-1};
            }
        }
        return dist;
    }
}`,
        python: `def bellman_ford(V: int, edges: list[list[int]], S: int) -> list[int]:
    dist = [int(1e8)] * V
    dist[S] = 0
    for _ in range(V - 1):
        for u, v, wt in edges:
            if dist[u] != 1e8 and dist[u] + wt < dist[v]:
                dist[v] = dist[u] + wt
    for u, v, wt in edges:
        if dist[u] != 1e8 and dist[u] + wt < dist[v]:
            return [-1]
    return dist`,
        typescript: `function bellmanFord(V: number, edges: number[][], S: number): number[] {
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
}`
      }
    }
  },

  'disjoint-set': {
    step: 'Step 15.5',
    statement: 'Implement the Disjoint Set Union (DSU) data structure with Path Compression and Union by Rank / Size supporting near-O(1) `findUPar(u)` and `unionBySize(u, v)`.',
    examples: [
      { input: 'DSU(7), union(1, 2), union(2, 3), isSame(1, 3)', output: 'true' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: 'Disjoint Set with Path Compression and Union by Size',
      intuition: 'Path compression flattens tree during find. Union by size attaches smaller tree under root of larger tree, keeping maximum tree depth logarithmic and amortized time O(alpha(N)).',
      steps: [
        '1. parent[i] = i, size[i] = 1.',
        '2. findUPar(node): if node == parent[node] return node, else return parent[node] = findUPar(parent[node]).',
        '3. unionBySize(u, v): ulp_u = findUPar(u), ulp_v = findUPar(v). If same, already connected. Else attach smaller to larger.'
      ],
      timeComplexity: 'O(4 alpha) = O(1) amortized per operation',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class DisjointSet {
    vector<int> rank, parent, size;
public:
    DisjointSet(int n) {
        rank.resize(n + 1, 0);
        parent.resize(n + 1);
        size.resize(n + 1, 1);
        for (int i = 0; i <= n; i++) parent[i] = i;
    }
    int findUPar(int node) {
        if (node == parent[node]) return node;
        return parent[node] = findUPar(parent[node]); // Path Compression
    }
    void unionBySize(int u, int v) {
        int ulp_u = findUPar(u), ulp_v = findUPar(v);
        if (ulp_u == ulp_v) return;
        if (size[ulp_u] < size[ulp_v]) {
            parent[ulp_u] = ulp_v;
            size[ulp_v] += size[ulp_u];
        } else {
            parent[ulp_v] = ulp_u;
            size[ulp_u] += size[ulp_v];
        }
    }
};`,
        java: `public class DisjointSet {
    private int[] parent, size;
    public DisjointSet(int n) {
        parent = new int[n + 1];
        size = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
    }
    public int findUPar(int node) {
        if (node == parent[node]) return node;
        return parent[node] = findUPar(parent[node]);
    }
    public void unionBySize(int u, int v) {
        int ulp_u = findUPar(u), ulp_v = findUPar(v);
        if (ulp_u == ulp_v) return;
        if (size[ulp_u] < size[ulp_v]) {
            parent[ulp_u] = ulp_v;
            size[ulp_v] += size[ulp_u];
        } else {
            parent[ulp_v] = ulp_u;
            size[ulp_u] += size[ulp_v];
        }
    }
}`,
        python: `class DisjointSet:
    def __init__(self, n: int):
        self.parent = list(range(n + 1))
        self.size = [1] * (n + 1)

    def find_u_par(self, node: int) -> int:
        if node == self.parent[node]:
            return node
        self.parent[node] = self.find_u_par(self.parent[node])
        return self.parent[node]

    def union_by_size(self, u: int, v: int) -> None:
        ulp_u, ulp_v = self.find_u_par(u), self.find_u_par(v)
        if ulp_u == ulp_v: return
        if self.size[ulp_u] < self.size[ulp_v]:
            self.parent[ulp_u] = ulp_v
            self.size[ulp_v] += self.size[ulp_u]
        else:
            self.parent[ulp_v] = ulp_u
            self.size[ulp_u] += self.size[ulp_v]`,
        typescript: `class DisjointSet {
    private parent: number[];
    private size: number[];
    constructor(n: number) {
        this.parent = Array.from({ length: n + 1 }, (_, i) => i);
        this.size = new Array(n + 1).fill(1);
    }
    findUPar(node: number): number {
        if (node === this.parent[node]) return node;
        return this.parent[node] = this.findUPar(this.parent[node]);
    }
    unionBySize(u: number, v: number): void {
        const ulp_u = this.findUPar(u);
        const ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.size[ulp_u] < this.size[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
            this.size[ulp_v] += this.size[ulp_u];
        } else {
            this.parent[ulp_v] = ulp_u;
            this.size[ulp_u] += this.size[ulp_v];
        }
    }
}`
      }
    }
  }
};
