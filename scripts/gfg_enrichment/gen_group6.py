import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

g6_defs = {
    # ---------------- BACKTRACKING (5) ----------------
    20270: {
        "statement": "Backtracking is an algorithmic technique for solving problems recursively by trying to build a solution incrementally, piece by piece, and abandoning candidates (\"backtracking\") as soon as it is determined that they cannot lead to a valid full solution.",
        "examples": [{"input": "Maze problem with start (0, 0) and goal (N-1, N-1)", "output": "Path matrix of 1s marking valid path", "explanation": "Dead ends are backtracked until a valid route reaches the destination."}],
        "title": "State-Space Tree Pruning",
        "intuition": "Explore possibilities depth-first. When constraints are violated, undo the latest decision and branch to the next candidate.",
        "steps": ["1. Base case: check if goal is reached.", "2. Iterate through choices: check if choice is safe.", "3. Apply choice, recurse, then undo choice (backtrack)."]
    },
    20274: {
        "statement": "The n-queens puzzle is the problem of placing n non-attacking queens on an n x n chessboard such that no two queens attack each other (no two queens share the same row, column, or diagonal). Return all distinct solutions.",
        "examples": [{"input": "n = 4", "output": "[[ \".Q..\", \"...Q\", \"Q...\", \"..Q.\" ], [ \"..Q.\", \"Q...\", \"...Q\", \".Q..\" ]]", "explanation": "There exist two distinct solutions to the 4-queens problem."}],
        "title": "Column and Diagonal Bitmask Backtracking",
        "intuition": "Place queens row by row. Track occupied columns, left diagonals (row - col + n), and right diagonals (row + col) to test placement safety in O(1).",
        "steps": ["1. solve(row): if row == n, record board.", "2. For col from 0 to n-1: if col and diagonals are free:", "3. Place queen, mark sets, solve(row + 1), unmark sets (backtrack)."]
    },
    20277: {
        "statement": "Given an N x N chessboard, find a sequence of moves for a Knight such that the Knight visits every square of the board exactly once. Return the board matrix filled with move numbers 0 to N*N - 1, or -1 if no tour exists.",
        "examples": [{"input": "N = 8", "output": "8x8 grid filled with moves 0 to 63", "explanation": "A complete knight's tour visiting every chessboard cell exactly once."}],
        "title": "Warnsdorff's Heuristic Backtracking",
        "intuition": "Greedily choose the next move with the lowest accessibility degree (fewest onward unvisited moves). Backtrack if a dead end is reached.",
        "steps": ["1. Initialize board with -1; start at (0, 0) with move 0.", "2. From (r, c), evaluate all 8 knight moves.", "3. Order candidate moves by ascending degree (Warnsdorff's rule).", "4. Recurse; backtrack if blocked."]
    },
    20278: {
        "statement": "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.",
        "examples": [{"input": "s = \"aab\"", "output": "[[\"a\", \"a\", \"b\"], [\"aa\", \"b\"]]", "explanation": "Both partitions consist entirely of palindrome substrings."}],
        "title": "Prefix Palindrome Splitting DFS",
        "intuition": "Try all prefixes s[start..end]. If prefix is a palindrome, add to current path and recurse on remaining suffix s[end+1..n].",
        "steps": ["1. backtrack(start, path): if start == s.length: add path to results; return.", "2. For end from start to s.length - 1: if isPalindrome(s, start, end):", "3. path.push(s[start..end]); backtrack(end + 1, path); path.pop()."]
    },
    20279: {
        "statement": "Given an undirected graph and an integer m, determine if the graph can be colored with at most m colors such that no two adjacent vertices of the graph are colored with the same color (M-Coloring Problem).",
        "examples": [{"input": "graph = [[0, 1, 1, 1], [1, 0, 1, 0], [1, 1, 0, 1], [1, 0, 1, 0]], m = 3", "output": "true", "explanation": "The graph can be colored with 3 colors."}],
        "title": "Vertex Coloring Safety Backtracking",
        "intuition": "Assign colors vertex by vertex. For each vertex, try colors 1 to m. If a color does not conflict with adjacent neighbors, assign it and recurse.",
        "steps": ["1. colorVertex(v): if v == V return true.", "2. For c from 1 to m: if isSafe(v, c): color[v] = c; if colorVertex(v + 1) return true; color[v] = 0.", "3. Return false if no color works."]
    },

    # ---------------- GRAPH (27) ----------------
    20422: {
        "statement": "A Graph is a non-linear data structure consisting of vertices (nodes) and edges connecting pairs of vertices. Implement graph representations: Adjacency Matrix for dense graphs and Adjacency List for sparse graphs.",
        "examples": [{"input": "V = 4, edges = [[0, 1], [0, 2], [1, 2], [2, 3]]", "output": "adj = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]}", "explanation": "Adjacency list representation using an array of vectors."}],
        "title": "Adjacency List and Matrix Representations",
        "intuition": "Adjacency lists use O(V + E) space and allow O(deg(V)) neighbor iteration, optimal for sparse real-world graphs.",
        "steps": ["1. Array of lists adj[V].", "2. For each edge (u, v): adj[u].push_back(v); if undirected adj[v].push_back(u).", "3. Iterate neighbors efficiently in O(degree)."]
    },
    20423: {
        "statement": "Given a directed or undirected graph, perform Breadth First Search (BFS) starting from a given source vertex and return the traversal order of all reachable vertices.",
        "examples": [{"input": "V = 5, adj = [[1, 2, 3], [], [4], [], []]", "output": "[0, 1, 2, 3, 4]", "explanation": "BFS visits vertices level by level."}],
        "title": "Queue-Based Radial Wavefront BFS",
        "intuition": "Enqueue source and mark visited. Repeatedly pop front vertex, record it, and enqueue all its unvisited neighbors.",
        "steps": ["1. Queue stores vertices; visited array prevents cycles.", "2. Push source, mark visited[source] = true.", "3. While queue not empty: u = pop(); for v in adj[u]: if !visited[v]: mark visited, push v."]
    },
    20424: {
        "statement": "Given an undirected or directed graph, perform Depth First Search (DFS) starting from vertex 0 and return the traversal order of the vertices.",
        "examples": [{"input": "V = 5, adj = [[1, 2, 4], [0], [0], [4], [0, 3]]", "output": "[0, 1, 2, 4, 3]", "explanation": "DFS explores as deep as possible along each branch before backtracking."}],
        "title": "Recursive Call Stack DFS",
        "intuition": "Visit vertex, mark visited, then recursively visit all its unvisited neighbors.",
        "steps": ["1. dfs(u): mark visited[u] = true; ans.push_back(u).", "2. For v in adj[u]: if !visited[v] dfs(v).", "3. Return ans."]
    },
    20426: {
        "statement": "Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically (or diagonally in 8-directional variants).",
        "examples": [{"input": "grid = [[\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]", "output": "2", "explanation": "Two distinct islands."}],
        "title": "Connected Component Flood Fill DFS",
        "intuition": "Traverse grid. Whenever an unvisited land cell '1' is encountered, increment island count and flood-fill (sink) the entire island using DFS.",
        "steps": ["1. For each cell (r, c): if grid[r][c] == '1': count++, dfs(r, c).", "2. dfs(r, c): mark visited/sink cell; recurse on neighbors.", "3. Return count."]
    },
    20427: {
        "statement": "Given an undirected graph with V vertices and an edge list, find and return all connected components of the graph.",
        "examples": [{"input": "V = 7, edges = [[0, 1], [1, 2], [3, 4]]", "output": "[[0, 1, 2], [3, 4], [5], [6]]", "explanation": "4 disconnected components in the graph."}],
        "title": "Disjoint Component DFS Traversal",
        "intuition": "Iterate through all vertices from 0 to V - 1. For any unvisited vertex, launch DFS to collect all vertices in its connected component.",
        "steps": ["1. Maintain global visited array.", "2. For i from 0 to V-1: if !visited[i]: component = []; dfs(i, component); add component to results.", "3. Return results."]
    },
    20428: {
        "statement": "Given an undirected graph with V vertices and E edges, determine whether the graph contains any cycle.",
        "examples": [{"input": "V = 5, edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]]", "output": "true", "explanation": "Edges [1, 2], [2, 3], [3, 4], [4, 1] form a cycle."}],
        "title": "Parent Tracking DFS / BFS Cycle Detection",
        "intuition": "In an undirected graph, a cycle exists if a neighbor is already visited and is not the immediate parent of the current node.",
        "steps": ["1. dfs(u, parent): mark visited[u] = true.", "2. For v in adj[u]: if !visited[v]: if dfs(v, u) return true; else if v != parent return true.", "3. Run for all components."]
    },
    20429: {
        "statement": "Given a directed graph with V vertices and E edges, determine whether the graph contains a directed cycle.",
        "examples": [{"input": "V = 4, edges = [[0, 1], [1, 2], [2, 3], [3, 1]]", "output": "true", "explanation": "Edges 1 -> 2 -> 3 -> 1 form a directed cycle."}],
        "title": "Recursion Call Stack DFS (Three-Color)",
        "intuition": "A directed graph has a cycle if and only if a back-edge points to an ancestor currently present in the active recursion call stack.",
        "steps": ["1. Maintain visited array and inStack array.", "2. dfs(u): visited[u] = inStack[u] = true.", "3. For v in adj[u]: if !visited[v] and dfs(v) return true; else if inStack[v] return true.", "4. inStack[u] = false (backtrack)."]
    },
    20430: {
        "statement": "There is an undirected graph with n nodes. A graph is bipartite if the nodes can be partitioned into two independent sets A and B such that every edge connects a node in A and a node in B. Determine if graph is bipartite.",
        "examples": [{"input": "graph = [[1, 3], [0, 2], [1, 3], [0, 2]]", "output": "true", "explanation": "Nodes can be partitioned into {0, 2} and {1, 3}."}],
        "title": "Two-Coloring BFS / Odd Cycle Test",
        "intuition": "A graph is bipartite if and only if it contains no odd-length cycles. Color nodes with 0 and 1; if any adjacent node has the same color, it is not bipartite.",
        "steps": ["1. Initialize color array with -1.", "2. For each uncolored node: color = 0, launch BFS.", "3. For neighbor v: if uncolored, color[v] = 1 - color[u]; if color[v] == color[u] return false.", "4. Return true."]
    },
    20432: {
        "statement": "Given a string s that may contain unmatched parentheses, remove the minimum number of invalid parentheses to make the input string valid. Return all unique valid strings.",
        "examples": [{"input": "s = \"()())()\"", "output": "[\"(())()\", \"()()()\"]", "explanation": "Removing one ')' yields two unique valid expressions."}],
        "title": "Level-by-Level BFS String Pruning",
        "intuition": "Use BFS to explore strings level by level by removing 1 parenthesis at a time. The first level containing any valid strings is guaranteed to have minimum removals.",
        "steps": ["1. Queue starts with s, visited set prevents duplicate strings.", "2. For current level: if any string is valid, collect all valid strings at this level and stop exploring deeper.", "3. Otherwise generate all strings by removing one parenthesis and enqueue."]
    },
    20433: {
        "statement": "Given a Directed Acyclic Graph (DAG) with V vertices and E edges, return a topological sort of the graph. A topological sort is a linear ordering of vertices such that for every directed edge u -> v, vertex u comes before v in the ordering.",
        "examples": [{"input": "V = 6, edges = [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]]", "output": "[5, 4, 2, 3, 1, 0]", "explanation": "Valid linear topological ordering."}],
        "title": "Kahn's Algorithm (BFS In-Degree Reduction)",
        "intuition": "Compute in-degree for all vertices. Enqueue all vertices with in-degree 0. When popping a vertex, decrement in-degree of its neighbors and enqueue any neighbor reaching in-degree 0.",
        "steps": ["1. Compute in-degrees of all vertices.", "2. Queue holds vertices with in-degree 0.", "3. While queue not empty: pop u, append to result; for v in adj[u]: in_degree[v]--; if in_degree[v] == 0 push v."]
    },
    20434: {
        "statement": "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take bi first if you want to take ai. Return true if you can finish all courses, or false otherwise.",
        "examples": [{"input": "numCourses = 2, prerequisites = [[1, 0]]", "output": "true", "explanation": "Take course 0, then course 1."}],
        "title": "Cycle Detection in Course Dependency DAG",
        "intuition": "Model courses as vertices and prerequisites as directed edges. If the graph contains a directed cycle, it is impossible to finish all courses (use Kahn's algorithm count == numCourses).",
        "steps": ["1. Build adjacency list and in-degree array.", "2. Run Kahn's algorithm.", "3. If count of processed courses == numCourses return true, else false."]
    },
    20435: {
        "statement": "There are a total of numCourses courses labeled from 0 to numCourses - 1. Given prerequisite pairs [ai, bi], return the ordering of courses you should take to finish all courses. If it is impossible, return an empty array.",
        "examples": [{"input": "numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]", "output": "[0, 2, 1, 3]", "explanation": "Take 0 first, then 1 and 2, finally 3."}],
        "title": "Topological Order Generation",
        "intuition": "Kahn's BFS algorithm produces a valid course schedule in topological order. If the order contains fewer than numCourses, a dependency deadlock exists.",
        "steps": ["1. Calculate in-degrees for all courses.", "2. Enqueue all courses with in-degree 0.", "3. Collect courses in order; if result.length == numCourses return result; else return []."]
    },
    20437: {
        "statement": "Given a weighted directed or undirected graph with non-negative edge weights and a source vertex, find the shortest path distances from the source vertex to all other vertices.",
        "examples": [{"input": "V = 3, edges = [[0, 1, 1], [1, 2, 3], [0, 2, 6]], source = 0", "output": "[0, 1, 4]", "explanation": "Shortest distances from 0: to 0 is 0, to 1 is 1, to 2 is 1 + 3 = 4."}],
        "title": "Dijkstra's Algorithm with Min-Priority Queue",
        "intuition": "Greedily relax the unvisited vertex with the smallest tentative distance using a min-heap.",
        "steps": ["1. dist = [inf]*V, dist[source] = 0.", "2. Min-heap pq stores (d, u).", "3. Pop min (d, u). If d > dist[u] continue.", "4. For neighbor (v, weight): if dist[u] + weight < dist[v]: dist[v] = dist[u] + weight, push (dist[v], v)."]
    },
    20438: {
        "statement": "The problem is to find the shortest distances between every pair of vertices in a given edge-weighted directed graph. The graph is represented as an adjacency matrix of size n*n.",
        "examples": [{"input": "matrix = [[0, 2, -1], [1, 0, 3], [-1, -1, 0]]", "output": "[[0, 2, 5], [1, 0, 3], [-1, -1, 0]]", "explanation": "All-pairs shortest paths computed."}],
        "title": "Floyd-Warshall Dynamic Programming",
        "intuition": "Iterate through every intermediate vertex k. For every pair (i, j), dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).",
        "steps": ["1. For k from 0 to n-1 (intermediate node):", "2. For i from 0 to n-1:", "3. For j from 0 to n-1: if dist[i][k] and dist[k][j] valid: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])."]
    },
    20439: {
        "statement": "Given a weighted directed graph with V vertices and an edge list with arbitrary weights (including negative weights), find the shortest distance from source vertex to all other vertices, or detect if a negative weight cycle exists.",
        "examples": [{"input": "V = 3, edges = [[0, 1, 2], [1, 2, -1], [0, 2, 4]], source = 0", "output": "[0, 2, 1]", "explanation": "Shortest distance from 0 to 2 is 0 -> 1 -> 2 = 1."}],
        "title": "Bellman-Ford V-1 Edge Relaxations",
        "intuition": "A shortest path contains at most V - 1 edges. Relax all edges V - 1 times. A V-th relaxation that still reduces any distance indicates a negative cycle.",
        "steps": ["1. dist = [inf]*V, dist[src] = 0.", "2. Repeat V - 1 times: for each edge (u, v, w): if dist[u] + w < dist[v]: dist[v] = dist[u] + w.", "3. Check V-th iteration: if any edge can still relax, negative cycle exists."]
    },
    20440: {
        "statement": "Given a directed graph representing virus transmission network with infection times on edges, find the minimum time needed for all reachable nodes to become infected from the source node.",
        "examples": [{"input": "edges = [[0, 1, 2], [0, 2, 5], [1, 2, 1]], source = 0", "output": "3", "explanation": "Node 1 infected at time 2; node 2 infected via node 1 at time 2 + 1 = 3."}],
        "title": "Dijkstra Max Latency Span",
        "intuition": "Run Dijkstra's algorithm from infection source. The total infection time is the maximum shortest-path distance among all reachable nodes.",
        "steps": ["1. Compute shortest path to all nodes using Dijkstra.", "2. Return maximum distance among reachable nodes.", "3. If any node unreachable, return -1."]
    },
    20441: {
        "statement": "Given an undirected graph with vertices connected by both straight edges and curved edges, find the shortest path from start to end by using at most one curved edge.",
        "examples": [{"input": "straight_edges, curved_edges, a = 1, b = 4", "output": "Shortest distance using at most 1 curved edge", "explanation": "Evaluates using straight paths and one bridge curved edge."}],
        "title": "Bidirectional Dijkstra Bridge Evaluation",
        "intuition": "Run Dijkstra from start node (distA) and from destination node (distB) on straight edges only. Then for each curved edge (u, v, w), test distA[u] + w + distB[v].",
        "steps": ["1. distA = dijkstra(start), distB = dijkstra(end) on straight edges.", "2. min_dist = distA[end].", "3. For curved edge (u, v, w): min_dist = min(min_dist, distA[u] + w + distB[v], distA[v] + w + distB[u]).", "4. Return min_dist."]
    },
    20442: {
        "statement": "Given a 2D grid of size n x m where each cell has a non-negative cost, find the minimum cost to reach the bottom-right cell (n-1, m-1) starting from the top-left cell (0, 0) moving in all 4 directions (up, down, left, right).",
        "examples": [{"input": "grid = [[31, 100, 65], [12, 18, 10], [99, 80, 5]]", "output": "82", "explanation": "Path: 31 -> 12 -> 18 -> 10 -> 5 = 82."}],
        "title": "2D Grid Dijkstra Min-Priority Queue",
        "intuition": "Because movements are allowed in all 4 directions with non-negative costs, standard Dijkstra on the grid graph computes the minimum cost path.",
        "steps": ["1. dist matrix initialized to infinity, dist[0][0] = grid[0][0].", "2. Min-heap stores (cost, r, c).", "3. Relax 4 adjacent directions; return dist[n-1][m-1]."]
    },
    20443: {
        "statement": "Given an undirected, unweighted graph with V vertices, find the length of the shortest cycle (girth) in the graph. Return -1 if the graph is acyclic.",
        "examples": [{"input": "V = 5, edges = [[0, 1], [1, 2], [2, 0], [0, 3], [3, 4], [4, 0]]", "output": "3", "explanation": "Cycle 0 - 1 - 2 - 0 has length 3."}],
        "title": "All-Vertex BFS Girth Search",
        "intuition": "For each vertex v, run BFS. When a back-edge to an already visited node u is found (where u != parent), cycle length is dist[curr] + dist[u] + 1.",
        "steps": ["1. For each vertex i from 0 to V - 1: launch BFS.", "2. Track distance from source i.", "3. When an edge to an already visited node != parent is found: min_cycle = min(min_cycle, dist[curr] + dist[neighbor] + 1).", "4. Return min_cycle."]
    },
    20444: {
        "statement": "Given an m x n binary matrix mat, return the distance of the nearest 1 for each cell. The distance between two adjacent cells is 1.",
        "examples": [{"input": "mat = [[0,0,0],[0,1,0],[0,0,0]]", "output": "[[2,1,2],[1,0,1],[2,1,2]]", "explanation": "Distances to nearest cell with value 1."}],
        "title": "Multi-Source BFS from All 1s",
        "intuition": "Enqueue all cells containing 1 simultaneously as distance 0. Run BFS outward into adjacent cells, updating distances monotonically.",
        "steps": ["1. Queue holds all coordinates with mat[r][c] == 1; dist array initialized to -1.", "2. Set dist[r][c] = 0 for all 1s.", "3. BFS expands to unvisited neighbors: dist[nr][nc] = dist[r][c] + 1, push neighbor."]
    },
    20445: {
        "statement": "You have a lock with 4 circular wheels, each with 10 slots: '0'-'9'. Given deadends and a target, find the minimum total number of turns required to open the lock from '0000', or -1 if impossible.",
        "examples": [{"input": "deadends = [\"0201\",\"0101\",\"0102\",\"1212\",\"2002\"], target = \"0202\"", "output": "6", "explanation": "A sequence of 6 turns avoids all deadends and unlocks the target."}],
        "title": "State-Space Shortest Path BFS",
        "intuition": "Each 4-digit code is a graph node with 8 neighbors (turning each of the 4 wheels +1 or -1). Standard BFS finds shortest transformation path.",
        "steps": ["1. Set dead contains deadends.", "2. Queue holds (\"0000\", 0); visited set prevents loops.", "3. For current state: generate 8 next combinations; if target reached return steps; enqueue valid unvisited states."]
    },
    20447: {
        "statement": "Given a weighted, undirected, and connected graph of V vertices and E edges, find the sum of weights of the edges in a Minimum Spanning Tree (MST) using Prim's algorithm.",
        "examples": [{"input": "V = 3, edges = [[0, 1, 5], [1, 2, 10], [0, 2, 1]]", "output": "6", "explanation": "Edges (0, 2) weight 1 and (0, 1) weight 5 form MST with sum 6."}],
        "title": "Prim's Algorithm Min-Cut Priority Queue",
        "intuition": "Grow MST vertex by vertex. From current MST component, always pick the minimum weight cut-edge crossing to an unvisited vertex using a min-heap.",
        "steps": ["1. Min-heap stores (weight, u).", "2. Start with (0, 0); inMST array tracks vertices.", "3. While heap not empty: pop min weight edge; if u in MST continue; mark inMST[u] = true, sum += weight.", "4. Push all edges to unvisited neighbors into heap."]
    },
    20449: {
        "statement": "Given a weighted and undirected connected graph with V vertices, find the sum of weights of the edges in a Minimum Spanning Tree (MST) using Kruskal's algorithm.",
        "examples": [{"input": "V = 4, edges = [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]", "output": "19", "explanation": "MST edges: (2, 3)=4, (0, 3)=5, (0, 1)=10. Total weight = 19."}],
        "title": "Kruskal's Algorithm with Disjoint Set Union (DSU)",
        "intuition": "Sort all edges ascending by weight. Greedily add edges that connect different components using DSU (union-by-rank and path compression).",
        "steps": ["1. Sort all edges ascending by weight.", "2. Initialize DSU for V vertices.", "3. For each edge (u, v, w): if find(u) != find(v): union(u, v), mst_weight += w.", "4. Return mst_weight."]
    },
    20450: {
        "statement": "Given an undirected graph with V vertices and E edges, detect whether the graph contains a cycle using Disjoint Set Union (DSU).",
        "examples": [{"input": "V = 3, edges = [[0, 1], [1, 2], [2, 0]]", "output": "true", "explanation": "Edge (2, 0) connects vertices that already share the same root in DSU (cycle)."}],
        "title": "DSU Same Component Edge Detection",
        "intuition": "For each edge (u, v), find roots of u and v in DSU. If find(u) == find(v), adding this edge creates a cycle; otherwise union(u, v).",
        "steps": ["1. Initialize DSU parent array.", "2. For edge (u, v): root_u = find(u), root_v = find(v).", "3. If root_u == root_v return true; else union(root_u, root_v).", "4. Return false."]
    },
    20451: {
        "statement": "Given an undirected, unweighted connected graph, find the total number of spanning trees that can be formed using Kirchhoff's Matrix Tree Theorem.",
        "examples": [{"input": "Complete graph K3 (triangle)", "output": "3", "explanation": "A triangle has 3 spanning trees (removing any one edge)."}],
        "title": "Kirchhoff's Matrix Tree Theorem",
        "intuition": "Construct Laplacian matrix L = D - A (Degree matrix - Adjacency matrix). The number of spanning trees equals any cofactor of L.",
        "steps": ["1. Build Laplacian matrix L = D - A.", "2. Delete any one row and corresponding column.", "3. Compute the determinant of the resulting (V-1) x (V-1) submatrix."]
    },
    20452: {
        "statement": "Given a set of n jobs where each job has a deadline and profit, find the maximum profit and number of jobs done using Disjoint Set Union (DSU).",
        "examples": [{"input": "Jobs = [(1, 4, 20), (2, 1, 10), (3, 1, 40), (4, 1, 30)]", "output": "Jobs: 2, Profit: 60", "explanation": "Schedule job 3 at slot 1, job 1 at slot 4 (profit 40 + 20 = 60)."}],
        "title": "DSU Parent Slot Allocation",
        "intuition": "Sort jobs by profit descending. Use DSU where find(d) gives the latest available slot <= d. Once allocated, union slot with slot - 1.",
        "steps": ["1. Sort jobs descending by profit.", "2. DSU parent array tracks latest available time slot.", "3. For each job: available = find(deadline); if available > 0: schedule job, union(available, available - 1)."]
    },
    20453: {
        "statement": "Given an undirected graph with V vertices, find the number of connected components using Disjoint Set Union (DSU).",
        "examples": [{"input": "V = 5, edges = [[0, 1], [1, 2], [3, 4]]", "output": "2", "explanation": "Component {0, 1, 2} and component {3, 4} (total 2)."}],
        "title": "DSU Component Merging Counter",
        "intuition": "Start with V independent components. For each edge, if endpoints have different roots, union them and decrement component count by 1.",
        "steps": ["1. components = V.", "2. For edge (u, v): if union(u, v): components--.", "3. Return components."]
    },

    # ---------------- GREEDY (13) ----------------
    20454: {
        "statement": "A Greedy Algorithm is an algorithmic paradigm that builds up a solution piece by piece, always choosing the next piece that offers the most immediate and local benefit (locally optimal choice), hoping this leads to a globally optimal solution.",
        "examples": [{"input": "Coin change with denominations [25, 10, 5, 1] for 30", "output": "25 + 5 (2 coins)", "explanation": "Always picking largest feasible coin yields optimal count for canonical systems."}],
        "title": "Locally Optimal Choice Strategy",
        "intuition": "Proves global optimality via greedy choice property and optimal substructure without backtracking.",
        "steps": ["1. Sort candidates by greedy criteria (e.g. finish time, cost ratio).", "2. Traverse sequentially, adding elements that preserve feasibility.", "3. Construct solution."]
    },
    20457: {
        "statement": "Given prices of n candies, calculate the minimum and maximum amount of money needed to buy all candies if buying 1 candy allows taking up to k candies of any cost for free.",
        "examples": [{"input": "candies = [3, 2, 1, 4], k = 2", "output": "Min: 3, Max: 7", "explanation": "Min cost: Buy 1 (free 4, 3), buy 2 (free rest) -> 1 + 2 = 3. Max cost: Buy 4, buy 3 -> 4 + 3 = 7."}],
        "title": "Sorted Extremes Greedy Pairing",
        "intuition": "Sort candies. For minimum cost, buy cheapest from left and take k most expensive from right for free. For maximum cost, reverse strategy.",
        "steps": ["1. Sort prices ascending.", "2. Min cost: buy left pointer, decrement right by k.", "3. Max cost: buy right pointer, increment left by k."]
    },
    20458: {
        "statement": "Given an array of integers arr, find the minimum size of a subset such that the sum of its elements is strictly greater than the sum of all remaining elements in the array.",
        "examples": [{"input": "arr = [4, 3, 1, 0, 2]", "output": "2", "explanation": "Subset [4, 3] has sum 7 > remaining (1 + 0 + 2 = 3), size 2."}],
        "title": "Largest Element Accumulation",
        "intuition": "Sort array descending. Greedily pick the largest elements until their running sum exceeds total_sum - running_sum.",
        "steps": ["1. Sort descending, total = sum(arr).", "2. subset_sum = 0, count = 0.", "3. For x in arr: subset_sum += x, count++; if subset_sum > total - subset_sum return count."]
    },
    20459: {
        "statement": "Given an amount V, find the minimum number of currency notes and values of notes needed to sum up to V using standard Indian currency denominations [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1].",
        "examples": [{"input": "V = 800", "output": "500 + 200 + 100 (3 notes)", "explanation": "Greedy choice of largest denominations yields minimal note count."}],
        "title": "Largest Denomination Greedy Reduction",
        "intuition": "Because Indian currency is a canonical coin system, greedily selecting the largest possible note <= remaining amount yields minimal notes.",
        "steps": ["1. For note in denominations: count += V / note; V %= note.", "2. Return count."]
    },
    20460: {
        "statement": "Given n activities with their start and finish times, select the maximum number of activities that can be performed by a single person, assuming that a person can only work on a single activity at a time.",
        "examples": [{"input": "start = [1, 3, 0, 5, 8, 5], finish = [2, 4, 6, 7, 9, 9]", "output": "4", "explanation": "Activities (1, 2), (3, 4), (5, 7), (8, 9) can be scheduled."}],
        "title": "Earliest Finish Time Greedy Selection",
        "intuition": "Sort activities by finish time ascending. Always pick the activity that finishes earliest, leaving maximum remaining time for subsequent activities.",
        "steps": ["1. Sort activities by finish time.", "2. Pick first activity; last_finish = finish[0].", "3. For each next activity: if start >= last_finish: count++, last_finish = finish.", "4. Return count."]
    },
    20461: {
        "statement": "Given an alphabet of characters and their frequencies, build a Huffman Tree and generate optimal prefix-free binary codes for each character.",
        "examples": [{"input": "chars = ['a', 'b', 'c', 'd'], freq = [5, 9, 12, 13]", "output": "Prefix-free variable length binary codes", "explanation": "Frequently occurring characters receive shorter binary encodings."}],
        "title": "Huffman Coding Optimal Prefix Tree",
        "intuition": "Insert all character frequencies into a min-heap. Repeatedly pop the two lowest-frequency trees, combine them under a new parent node, and reinsert.",
        "steps": ["1. Min-heap of tree nodes ordered by frequency.", "2. Pop two lowest frequency nodes, make parent with sum frequency, push back.", "3. Repeat until single root remains; traverse tree to generate 0/1 prefix codes."]
    },
    20463: {
        "statement": "Given a set of n jobs where each job has a deadline and profit, find the maximum profit earned by scheduling jobs within their deadlines. Each job takes 1 unit of time.",
        "examples": [{"input": "Jobs = [(1, 4, 20), (2, 1, 10), (3, 1, 40), (4, 1, 30)]", "output": "2 jobs, Max Profit: 60", "explanation": "Schedule job 3 at t=1 and job 1 at t=4."}],
        "title": "Latest Feasible Time Slot Scheduling",
        "intuition": "Sort jobs by profit descending. For each job, schedule it at the latest available slot <= its deadline to leave earlier slots for tighter deadlines.",
        "steps": ["1. Sort jobs by profit descending.", "2. Boolean array slots of size max_deadline initialized to false.", "3. For each job: search slot from min(n, deadline) down to 1; if free: occupy slot, add profit, break."]
    },
    20466: {
        "statement": "Given n men and n women with mutual preference rankings, find a stable marriage matching (no two people of opposite sex who would both rather have each other than their current partners) using the Gale-Shapley algorithm.",
        "examples": [{"input": "Men and women preference ranking matrices", "output": "Set of n stable couples", "explanation": "Gale-Shapley algorithm guarantees a stable matching for all participants."}],
        "title": "Gale-Shapley Deferred Acceptance",
        "intuition": "While an unengaged man exists, he proposes to his highest-ranked woman who hasn't rejected him. A woman accepts if unengaged or if she prefers him to her current partner.",
        "steps": ["1. All men and women initially free.", "2. Free man proposes to top unproposed woman.", "3. Woman accepts if better than current fiancé; rejected man becomes free.", "4. Terminate when all engaged."]
    },
    20467: {
        "statement": "Given heights of n towers and an integer k, either increase or decrease the height of every tower by k (each tower's height must remain non-negative). Find the minimum possible difference between the maximum and minimum tower heights after the modifications.",
        "examples": [{"input": "arr = [1, 5, 8, 10], k = 2", "output": "5", "explanation": "Modified heights: [3, 7, 6, 8], max is 8, min is 3, difference is 5."}],
        "title": "Partition Point Min-Max Extremes",
        "intuition": "Sort heights. For index i, increase elements up to i by k, and decrease elements from i+1 by k. The candidate min is min(arr[0] + k, arr[i+1] - k) and max is max(arr[n-1] - k, arr[i] + k).",
        "steps": ["1. Sort arr.", "2. Initial ans = arr[n-1] - arr[0].", "3. For i from 0 to n-2: smallest = min(arr[0] + k, arr[i+1] - k); largest = max(arr[n-1] - k, arr[i] + k); if smallest >= 0 ans = min(ans, largest - smallest).", "4. Return ans."]
    },
    20468: {
        "statement": "Given a string s, rearrange the characters of s so that any two adjacent characters are not the same. Return any possible rearrangement, or \"\" if impossible.",
        "examples": [{"input": "s = \"aab\"", "output": "\"aba\"", "explanation": "Adjacent characters are distinct."}],
        "title": "Max-Heap Frequency Alternation",
        "intuition": "If max character frequency > (n + 1) / 2, impossible. Otherwise, place most frequent characters at alternating even indices, then fill odd indices.",
        "steps": ["1. Count frequencies; if max_freq > (n + 1) / 2 return \"\".", "2. Priority queue of (freq, char).", "3. Pop top two characters, append to result, decrement frequencies, push back if > 0."]
    },
    20469: {
        "statement": "Given a set of friends who have borrowed money from each other, minimize the total cash flow among all friends to settle all debts.",
        "examples": [{"input": "Friend 0 owes Friend 1 $10, Friend 1 owes Friend 2 $5", "output": "Friend 0 pays $5 to Friend 2, $5 to Friend 1", "explanation": "Net debt balances settled in minimal transactions."}],
        "title": "Net Balance Greedy Debt Settlement",
        "intuition": "Compute net balance for each person (credits - debits). Greedily settle the maximum debtor with the maximum creditor in a single transaction.",
        "steps": ["1. Compute net amounts net[i] for all people.", "2. Find max debtor (min negative net) and max creditor (max positive net).", "3. Settle min(abs(debt), credit) directly between them; update balances and recurse."]
    },
    20470: {
        "statement": "Given an array of job times and k workers, assign all jobs to workers such that the maximum total working time assigned to any worker is minimized. Any worker can only be assigned contiguous (or arbitrary) jobs.",
        "examples": [{"input": "jobs = [3, 2, 4], k = 2", "output": "5", "explanation": "Worker 1: [3, 2] (time 5), Worker 2: [4] (time 4). Max time is 5."}],
        "title": "Binary Search on Workload Capacity",
        "intuition": "Binary search workload capacity in range [max(jobs), sum(jobs)]. Greedily check if jobs can be assigned to <= k workers within that capacity.",
        "steps": ["1. low = max(jobs), high = sum(jobs).", "2. Test if capacity mid can assign all jobs to <= k workers.", "3. If feasible high = mid - 1; else low = mid + 1.", "4. Return low."]
    },
    20471: {
        "statement": "A board of size m x n needs to be cut into 1x1 squares. Given cutting costs for horizontal cuts and vertical cuts, find the minimum total cost to cut the entire board.",
        "examples": [{"input": "X = [2, 1, 3, 1, 4] (vertical), Y = [4, 1, 2] (horizontal)", "output": "42", "explanation": "Greedy choice on most expensive cuts minimizes total multiplication cost."}],
        "title": "Greedy Most Expensive Cut Priority",
        "intuition": "A cut multiplies across all existing perpendicular pieces. Therefore, always execute the most expensive cut first so it multiplies across fewer pieces.",
        "steps": ["1. Sort horizontal and vertical cut costs descending.", "2. Maintain horizontal_pieces = 1, vertical_pieces = 1.", "3. Greedily pick largest cost: if vertical, cost += X[i] * horizontal_pieces, vertical_pieces++; else cost += Y[j] * vertical_pieces, horizontal_pieces++."]
    }
}

updated_count = 0
for pid, d in g6_defs.items():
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

print(f"Applied Group 6 enrichments to {updated_count} problems successfully!")
