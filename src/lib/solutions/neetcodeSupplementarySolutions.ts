import { StriverProblemData } from '../striverSolutions/types';

export const NEETCODE_SUPPLEMENTARY_SOLUTIONS: Record<string, StriverProblemData> = {
  'car-fleet': {
    statement: 'There are n cars at given miles away from the starting mile 0, traveling to arrive at the destination mile target. You are given two integer arrays position and speed, both of length n, where position[i] is the starting mile of the ith car and speed[i] is the speed of the ith car in miles per hour. A car can never pass another car ahead of it, but it can catch up to it and drive bumper to bumper at the same speed. The faster car will slow down to match the slower car\'s speed. The distance between these two cars is ignored (they are assumed to have the same position). A car fleet is some non-empty set of cars driving at the same position and same speed. A single car is also a car fleet. Return the number of car fleets that will arrive at the destination.',
    examples: [
      {
        input: 'target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]',
        output: '3',
        explanation: 'The cars starting at 10 and 8 become a fleet, meeting each other at 12. The car starting at 0 does not catch up to any other car, so it is a fleet by itself. The cars starting at 5 and 3 become a fleet, meeting each other at 6. So there are 3 fleets.'
      },
      {
        input: 'target = 10, position = [3], speed = [3]',
        output: '1',
        explanation: 'There is only one car, so there is only 1 fleet.'
      },
      {
        input: 'target = 100, position = [0,2,4], speed = [4,2,1]',
        output: '1',
        explanation: 'The cars starting at 0 and 2 catch up to the car at 4, all arriving at target together as 1 fleet.'
      }
    ],
    constraints: ['n == position.length == speed.length', '1 <= n <= 10^5', '0 <= position[i] < target <= 10^6', 'All values of position are unique.', '0 < speed[i] <= 10^6'],
    optimalSolution: {
      title: 'Monotonic Stack / Sort by Position Descending',
      intuition: 'Sort cars by their starting position in descending order (closest to target first). Calculate the time required for each car to reach the destination: (target - position[i]) / speed[i]. If a car behind takes less than or equal time compared to the car in front, it will catch up and merge into the same fleet.',
      steps: [
        '1. Combine position and speed into pairs and sort by position in descending order.',
        '2. Compute arrival time for each car: (target - pos) / speed.',
        '3. Use a monotonic stack to maintain fleet lead arrival times.',
        '4. If current car takes longer than stack top, it forms a new fleet; otherwise it merges into the existing fleet ahead.',
        '5. Return stack size as total fleets.'
      ],
      timeComplexity: 'O(N log N) due to sorting',
      spaceComplexity: 'O(N) for pairs and stack',
      code: {
        cpp: `class Solution {
public:
    int carFleet(int target, vector<int>& position, vector<int>& speed) {
        int n = position.size();
        vector<pair<int, double>> cars(n);
        for (int i = 0; i < n; i++) {
            cars[i] = {position[i], (double)(target - position[i]) / speed[i]};
        }
        sort(cars.rbegin(), cars.rend());
        int fleets = 0;
        double maxTime = 0.0;
        for (const auto& car : cars) {
            if (car.second > maxTime) {
                maxTime = car.second;
                fleets++;
            }
        }
        return fleets;
    }
};`,
        java: `class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        int n = position.length;
        double[][] cars = new double[n][2];
        for (int i = 0; i < n; i++) {
            cars[i][0] = position[i];
            cars[i][1] = (double)(target - position[i]) / speed[i];
        }
        Arrays.sort(cars, (a, b) -> Double.compare(b[0], a[0]));
        int fleets = 0;
        double maxTime = 0.0;
        for (double[] car : cars) {
            if (car[1] > maxTime) {
                maxTime = car[1];
                fleets++;
            }
        }
        return fleets;
    }
}`,
        python: `class Solution:
    def carFleet(self, target: int, position: list[int], speed: list[int]) -> int:
        pair = sorted(zip(position, speed), reverse=True)
        fleets = 0
        max_time = 0.0
        for p, s in pair:
            time = (target - p) / s
            if time > max_time:
                max_time = time
                fleets += 1
        return fleets`,
        typescript: `function carFleet(target: number, position: number[], speed: number[]): number {
    const cars = position.map((p, i) => ({ pos: p, time: (target - p) / speed[i] }));
    cars.sort((a, b) => b.pos - a.pos);
    let fleets = 0;
    let maxTime = 0;
    for (const car of cars) {
        if (car.time > maxTime) {
            maxTime = car.time;
            fleets++;
        }
    }
    return fleets;
};`
      }
    }
  },

  'time-based-key-value-store': {
    statement: 'Design a time-based key-value data structure that can store multiple values for the same key at different time stamps and retrieve the key\'s value at a certain timestamp. Implement the TimeMap class:\n- TimeMap() Initializes the object of the data structure.\n- void set(String key, String value, int timestamp) Stores the key with the value value at the given time timestamp.\n- String get(String key, int timestamp) Returns a value such that set was called previously, with timestamp_prev <= timestamp. If there are multiple such values, it returns the value associated with the largest timestamp_prev. If there are no values, it returns "".',
    examples: [
      {
        input: '["TimeMap", "set", "get", "get", "set", "get", "get"]\n[[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5]]',
        output: '[null, null, "bar", "bar", null, "bar2", "bar2"]',
        explanation: 'TimeMap timeMap = new TimeMap();\ntimeMap.set("foo", "bar", 1);  // store key "foo" and value "bar" along with timestamp = 1.\ntimeMap.get("foo", 1);         // return "bar"\ntimeMap.get("foo", 3);         // return "bar", since there is no value at timestamp 3 and timestamp 2, previous value at 1 is "bar".\ntimeMap.set("foo", "bar2", 4); // store key "foo" and value "bar2" along with timestamp = 4.\ntimeMap.get("foo", 4);         // return "bar2"\ntimeMap.get("foo", 5);         // return "bar2"'
      }
    ],
    constraints: ['1 <= key.length, value.length <= 100', 'key and value consist of lowercase English letters and digits.', '1 <= timestamp <= 10^7', 'All the timestamps timestamp of set are strictly increasing.', 'At most 2 * 10^5 calls will be made to set and get.'],
    optimalSolution: {
      title: 'Hash Map + Binary Search on Timestamps',
      intuition: 'Store a list of (timestamp, value) pairs for each key in a Hash Map. Since timestamps in `set` are strictly increasing, each list is naturally sorted. To answer `get`, perform binary search (upper bound) to find the largest timestamp <= the queried timestamp in O(log K) time.',
      steps: [
        '1. Use an unordered map mapping key -> vector<pair<int, string>>.',
        '2. On set(key, val, time): append (time, val) to the list for key.',
        '3. On get(key, time): if key does not exist, return "".',
        '4. Binary search over the list for the rightmost pair with timestamp <= query timestamp.',
        '5. Return the value if found, or "" otherwise.'
      ],
      timeComplexity: 'set: O(1), get: O(log K) where K is number of set operations for key',
      spaceComplexity: 'O(N) total stored entries',
      code: {
        cpp: `class TimeMap {
    unordered_map<string, vector<pair<int, string>>> store;
public:
    TimeMap() {}
    void set(string key, string value, int timestamp) {
        store[key].push_back({timestamp, value});
    }
    string get(string key, int timestamp) {
        if (!store.count(key)) return "";
        const auto& list = store[key];
        int l = 0, r = list.size() - 1;
        string res = "";
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (list[mid].first <= timestamp) {
                res = list[mid].second;
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return res;
    }
};`,
        java: `class TimeMap {
    private Map<String, List<Pair<Integer, String>>> map;
    public TimeMap() {
        map = new HashMap<>();
    }
    public void set(String key, String value, int timestamp) {
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Pair<>(timestamp, value));
    }
    public String get(String key, int timestamp) {
        if (!map.containsKey(key)) return "";
        List<Pair<Integer, String>> list = map.get(key);
        int l = 0, r = list.size() - 1;
        String res = "";
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (list.get(mid).getKey() <= timestamp) {
                res = list.get(mid).getValue();
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return res;
    }
}`,
        python: `class TimeMap:
    def __init__(self):
        self.store = collections.defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.store[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        if key not in self.store:
            return ""
        values = self.store[key]
        l, r = 0, len(values) - 1
        res = ""
        while l <= r:
            mid = (l + r) // 2
            if values[mid][0] <= timestamp:
                res = values[mid][1]
                l = mid + 1
            else:
                r = mid - 1
        return res`,
        typescript: `class TimeMap {
    private store: Map<string, [number, string][]>;
    constructor() {
        this.store = new Map();
    }
    set(key: string, value: string, timestamp: number): void {
        if (!this.store.has(key)) this.store.set(key, []);
        this.store.get(key)!.push([timestamp, value]);
    }
    get(key: string, timestamp: number): string {
        const list = this.store.get(key);
        if (!list) return "";
        let l = 0, r = list.length - 1, res = "";
        while (l <= r) {
            const mid = Math.floor((l + r) / 2);
            if (list[mid][0] <= timestamp) {
                res = list[mid][1];
                l = mid + 1;
            } else {
                r = mid - 1;
            }
        }
        return res;
    }
};`
      }
    }
  },

  'count-good-nodes-in-binary-tree': {
    statement: 'Given a binary tree root, a node X in the tree is named good if in the path from root to X there are no nodes with a value greater than X. Return the number of good nodes in the binary tree.',
    examples: [
      {
        input: 'root = [3,1,4,3,null,1,5]',
        output: '4',
        explanation: 'Nodes in blue are good:\nRoot Node (3) is always a good node.\nNode 4 -> (3,4) is the maximum value in the path so far.\nNode 5 -> (3,4,5) is the maximum value in the path so far.\nNode 3 -> (3,1,3) is the maximum value in the path so far.'
      },
      {
        input: 'root = [3,3,null,4,2]',
        output: '3',
        explanation: 'Node 2 -> (3, 3, 2) is not good, because "3" is higher than it.'
      },
      {
        input: 'root = [1]',
        output: '1',
        explanation: 'Root is always good.'
      }
    ],
    constraints: ['The number of nodes in the binary tree is in the range [1, 10^5].', 'Each node\'s value is between [-10^4, 10^4].'],
    optimalSolution: {
      title: 'Depth-First Search with Running Maximum',
      intuition: 'Traverse the tree recursively while tracking the maximum value seen along the path from root to current node. If node.val >= maxSoFar, it is a good node, so increment count and update maxSoFar.',
      steps: [
        '1. Define recursive dfs(node, maxSoFar).',
        '2. Base case: if node is null, return 0.',
        '3. If node.val >= maxSoFar, goodCount = 1; else 0.',
        '4. Recurse left and right with max(maxSoFar, node.val).',
        '5. Return goodCount + leftGood + rightGood.'
      ],
      timeComplexity: 'O(N) visits each node once',
      spaceComplexity: 'O(H) recursion stack where H is tree height',
      code: {
        cpp: `class Solution {
public:
    int goodNodes(TreeNode* root, int maxVal = -1e9) {
        if (!root) return 0;
        int count = root->val >= maxVal ? 1 : 0;
        maxVal = max(maxVal, root->val);
        return count + goodNodes(root->left, maxVal) + goodNodes(root->right, maxVal);
    }
};`,
        java: `class Solution {
    public int goodNodes(TreeNode root) {
        return dfs(root, Integer.MIN_VALUE);
    }
    private int dfs(TreeNode node, int maxVal) {
        if (node == null) return 0;
        int count = node.val >= maxVal ? 1 : 0;
        maxVal = Math.max(maxVal, node.val);
        return count + dfs(node.left, maxVal) + dfs(node.right, maxVal);
    }
}`,
        python: `class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        def dfs(node, max_val):
            if not node:
                return 0
            count = 1 if node.val >= max_val else 0
            max_val = max(max_val, node.val)
            return count + dfs(node.left, max_val) + dfs(node.right, max_val)
        return dfs(root, root.val)`,
        typescript: `function goodNodes(root: TreeNode | null, maxVal = -Infinity): number {
    if (!root) return 0;
    const count = root.val >= maxVal ? 1 : 0;
    const nextMax = Math.max(maxVal, root.val);
    return count + goodNodes(root.left, nextMax) + goodNodes(root.right, nextMax);
};`
      }
    }
  },

  'design-add-and-search-words-data-structure': {
    statement: 'Design a data structure that supports adding new words and finding if a string matches any previously added string. Implement the WordDictionary class:\n- WordDictionary() Initializes the object.\n- void addWord(word) Adds word to the data structure, it can be matched later.\n- bool search(word) Returns true if there is any string in the data structure that matches word or false otherwise. word may contain dots \'.\' where dots can be matched with any letter.',
    examples: [
      {
        input: '["WordDictionary","addWord","addWord","addWord","search","search","search","search"]\n[[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]',
        output: '[null,null,null,null,false,true,true,true]',
        explanation: 'WordDictionary wordDictionary = new WordDictionary();\nwordDictionary.addWord("bad");\nwordDictionary.addWord("dad");\nwordDictionary.addWord("mad");\nwordDictionary.search("pad"); // return False\nwordDictionary.search("bad"); // return True\nwordDictionary.search(".ad"); // return True\nwordDictionary.search("b.."); // return True'
      }
    ],
    constraints: ['1 <= word.length <= 25', 'word in addWord consists of lowercase English letters.', 'word in search consist of \'.\' or lowercase English letters.', 'There will be at most 2 dots in word for search queries.', 'At most 10^4 calls will be made to addWord and search.'],
    optimalSolution: {
      title: 'Trie with Backtracking for Wildcard Search',
      intuition: 'Store inserted words in a standard 26-ary prefix tree (Trie). For `search(word)`, traverse Trie level by level. If the character is a standard letter, move to that child. If \'.\', branch into all existing non-null children and return true if any path matches.',
      steps: [
        '1. Build TrieNode with children array of size 26 and isEnd boolean.',
        '2. addWord iterates through letters creating child nodes and marks isEnd.',
        '3. search uses a recursive helper dfs(node, word, index).',
        '4. If char is \'.\', try all valid non-null children. If exact letter, move to that specific child.',
        '5. Base case: when index == word.length, return node.isEnd.'
      ],
      timeComplexity: 'addWord: O(M), search: O(M) for exact match, up to O(26^D * M) where D is number of dots',
      spaceComplexity: 'O(N * M) Trie storage',
      code: {
        cpp: `struct TrieNode {
    TrieNode* children[26] = {};
    bool isEnd = false;
};

class WordDictionary {
    TrieNode* root;
    bool searchInNode(string& word, int idx, TrieNode* node) {
        if (!node) return false;
        if (idx == word.size()) return node->isEnd;
        char c = word[idx];
        if (c != '.') {
            return searchInNode(word, idx + 1, node->children[c - 'a']);
        }
        for (int i = 0; i < 26; i++) {
            if (node->children[i] && searchInNode(word, idx + 1, node->children[i]))
                return true;
        }
        return false;
    }
public:
    WordDictionary() { root = new TrieNode(); }
    void addWord(string word) {
        TrieNode* cur = root;
        for (char c : word) {
            if (!cur->children[c - 'a']) cur->children[c - 'a'] = new TrieNode();
            cur = cur->children[c - 'a'];
        }
        cur->isEnd = true;
    }
    bool search(string word) {
        return searchInNode(word, 0, root);
    }
};`,
        java: `class WordDictionary {
    private static class Node {
        Node[] children = new Node[26];
        boolean isEnd;
    }
    private Node root;
    public WordDictionary() { root = new Node(); }
    public void addWord(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            if (cur.children[c - 'a'] == null) cur.children[c - 'a'] = new Node();
            cur = cur.children[c - 'a'];
        }
        cur.isEnd = true;
    }
    public boolean search(String word) {
        return dfs(word, 0, root);
    }
    private boolean dfs(String word, int idx, Node node) {
        if (node == null) return false;
        if (idx == word.length()) return node.isEnd;
        char c = word.charAt(idx);
        if (c != '.') return dfs(word, idx + 1, node.children[c - 'a']);
        for (int i = 0; i < 26; i++) {
            if (node.children[i] != null && dfs(word, idx + 1, node.children[i])) return true;
        }
        return false;
    }
}`,
        python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word: str) -> None:
        cur = self.root
        for c in word:
            if c not in cur.children:
                cur.children[c] = TrieNode()
            cur = cur.children[c]
        cur.is_end = True

    def search(self, word: str) -> bool:
        def dfs(idx, node):
            if idx == len(word):
                return node.is_end
            c = word[idx]
            if c != '.':
                if c not in node.children:
                    return False
                return dfs(idx + 1, node.children[c])
            for child in node.children.values():
                if dfs(idx + 1, child):
                    return True
            return False
        return dfs(0, self.root)`,
        typescript: `class WordDictionary {
    private root = { children: new Map<string, any>(), isEnd: false };
    addWord(word: string): void {
        let cur = this.root;
        for (const c of word) {
            if (!cur.children.has(c)) cur.children.set(c, { children: new Map(), isEnd: false });
            cur = cur.children.get(c);
        }
        cur.isEnd = true;
    }
    search(word: string): boolean {
        const dfs = (idx: number, node: any): boolean => {
            if (idx === word.length) return node.isEnd;
            const c = word[idx];
            if (c !== '.') {
                const next = node.children.get(c);
                return next ? dfs(idx + 1, next) : false;
            }
            for (const child of node.children.values()) {
                if (dfs(idx + 1, child)) return true;
            }
            return false;
        };
        return dfs(0, this.root);
    }
};`
      }
    }
  },

  'last-stone-weight': {
    statement: 'You are given an array of integers stones where stones[i] is the weight of the ith stone. We are playing a game with the stones. On each turn, we choose the heaviest two stones and smash them together. Suppose the heaviest two stones have weights x and y with x <= y. The result of this smash is:\n- If x == y, both stones are destroyed.\n- If x != y, the stone of weight x is destroyed, and the stone of weight y has new weight y - x.\nAt the end of the game, there is at most one stone left. Return the weight of the last remaining stone. If there are no stones left, return 0.',
    examples: [
      {
        input: 'stones = [2,7,4,1,8,1]',
        output: '1',
        explanation: 'We combine 7 and 8 to get 1 so the array converts to [2,4,1,1,1] then, we combine 2 and 4 to get 2 so the array converts to [2,1,1,1] then, we combine 2 and 1 to get 1 so the array converts to [1,1,1] then, we combine 1 and 1 to get 0 so the array converts to [1] then that\'s the value of the last stone.'
      },
      {
        input: 'stones = [1]',
        output: '1',
        explanation: 'There is only 1 stone, weight is 1.'
      }
    ],
    constraints: ['1 <= stones.length <= 30', '1 <= stones[i] <= 1000'],
    optimalSolution: {
      title: 'Max-Heap / Priority Queue Simulation',
      intuition: 'Use a max-heap to efficiently extract the two heaviest stones in O(log N) time per round. If they have unequal weights, push the difference back into the heap. Repeat until <= 1 stone remains.',
      steps: [
        '1. Insert all stone weights into a Max-Heap.',
        '2. While heap.size() > 1: pop top two stones y (largest) and x (second largest).',
        '3. If y > x, push y - x back into the heap.',
        '4. Return heap.top() if not empty, otherwise 0.'
      ],
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N) for the heap',
      code: {
        cpp: `class Solution {
public:
    int lastStoneWeight(vector<int>& stones) {
        priority_queue<int> pq(stones.begin(), stones.end());
        while (pq.size() > 1) {
            int y = pq.top(); pq.pop();
            int x = pq.top(); pq.pop();
            if (y > x) pq.push(y - x);
        }
        return pq.empty() ? 0 : pq.top();
    }
};`,
        java: `class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> b - a);
        for (int s : stones) pq.add(s);
        while (pq.size() > 1) {
            int y = pq.poll();
            int x = pq.poll();
            if (y > x) pq.add(y - x);
        }
        return pq.isEmpty() ? 0 : pq.peek();
    }
}`,
        python: `import heapq

class Solution:
    def lastStoneWeight(self, stones: list[int]) -> int:
        pq = [-s for s in stones]
        heapq.heapify(pq)
        while len(pq) > 1:
            y = -heapq.heappop(pq)
            x = -heapq.heappop(pq)
            if y > x:
                heapq.heappush(pq, -(y - x))
        return -pq[0] if pq else 0`,
        typescript: `function lastStoneWeight(stones: number[]): number {
    while (stones.length > 1) {
        stones.sort((a, b) => b - a);
        const y = stones.shift()!;
        const x = stones.shift()!;
        if (y > x) stones.push(y - x);
    }
    return stones.length === 1 ? stones[0] : 0;
};`
      }
    }
  },

  'k-closest-points-to-origin': {
    statement: 'Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0). The distance between two points on the X-Y plane is the Euclidean distance (i.e., sqrt((x1 - x2)^2 + (y1 - y2)^2)). You may return the answer in any order. The answer is guaranteed to be unique (except for the order that it is in).',
    examples: [
      {
        input: 'points = [[1,3],[-2,2]], k = 1',
        output: '[[-2,2]]',
        explanation: 'The distance between (1, 3) and origin is sqrt(10). The distance between (-2, 2) and origin is sqrt(8). Since sqrt(8) < sqrt(10), (-2, 2) is closer to the origin. We only want the closest k = 1 points from the origin, so the answer is [[-2,2]].'
      },
      {
        input: 'points = [[3,3],[5,-1],[-2,4]], k = 2',
        output: '[[3,3],[-2,4]]',
        explanation: 'The answer [[-2,4],[3,3]] would also be accepted.'
      }
    ],
    constraints: ['1 <= k <= points.length <= 10^4', '-10^4 <= xi, yi <= 10^4'],
    optimalSolution: {
      title: 'Max-Heap of Size K / QuickSelect',
      intuition: 'Maintain a max-heap of size K keyed on squared distance x^2 + y^2. For each point, if heap size exceeds K, pop the maximum distance point. After processing all points, the heap holds the K closest points to origin.',
      steps: [
        '1. Initialize a max-heap storing {x^2 + y^2, point}.',
        '2. For each point: calculate distance d = x*x + y*y.',
        '3. Push into max-heap. If heap.size() > k, pop top.',
        '4. Extract remaining points into the result array and return.'
      ],
      timeComplexity: 'O(N log K)',
      spaceComplexity: 'O(K) auxiliary space',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
        priority_queue<pair<int, vector<int>>> pq;
        for (const auto& p : points) {
            int dist = p[0]*p[0] + p[1]*p[1];
            pq.push({dist, p});
            if (pq.size() > k) pq.pop();
        }
        vector<vector<int>> res;
        while (!pq.empty()) {
            res.push_back(pq.top().second);
            pq.pop();
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[][] kClosest(int[][] points, int k) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> (b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1]));
        for (int[] p : points) {
            pq.add(p);
            if (pq.size() > k) pq.poll();
        }
        int[][] res = new int[k][2];
        for (int i = 0; i < k; i++) res[i] = pq.poll();
        return res;
    }
}`,
        python: `import heapq

class Solution:
    def kClosest(self, points: list[list[int]], k: int) -> list[list[int]]:
        pq = []
        for x, y in points:
            dist = -(x*x + y*y)
            heapq.heappush(pq, (dist, [x, y]))
            if len(pq) > k:
                heapq.heappop(pq)
        return [p for d, p in pq]`,
        typescript: `function kClosest(points: number[][], k: number): number[][] {
    points.sort((a, b) => (a[0]**2 + a[1]**2) - (b[0]**2 + b[1]**2));
    return points.slice(0, k);
};`
      }
    }
  },

  'clone-graph': {
    statement: 'Given a reference of a node in a connected undirected graph. Return a deep copy (clone) of the graph. Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors.',
    examples: [
      {
        input: 'adjList = [[2,4],[1,3],[2,4],[1,3]]',
        output: '[[2,4],[1,3],[2,4],[1,3]]',
        explanation: 'There are 4 nodes in the graph. 1st node (val = 1)\'s neighbors are 2nd node (val = 2) and 4th node (val = 4). 2nd node (val = 2)\'s neighbors are 1st node (val = 1) and 3rd node (val = 3). 3rd node (val = 3)\'s neighbors are 2nd node (val = 2) and 4th node (val = 4). 4th node (val = 4)\'s neighbors are 1st node (val = 1) and 3rd node (val = 3).'
      },
      {
        input: 'adjList = [[]]',
        output: '[[]]',
        explanation: 'Graph has one node with no neighbors.'
      },
      {
        input: 'adjList = []',
        output: '[]',
        explanation: 'Graph is empty.'
      }
    ],
    constraints: ['The number of nodes in the graph is in the range [0, 100].', '1 <= Node.val <= 100', 'Node.val is unique for each node.', 'There are no repeated edges and no self-loops in the graph.'],
    optimalSolution: {
      title: 'DFS / BFS with Hash Map (Old Node -> New Node)',
      intuition: 'Maintain a hash map mapping each original node to its newly created clone. Traverse the graph using DFS or BFS. If a neighbor hasn\'t been cloned yet, instantiate it and recurse. Then attach the cloned neighbor to the cloned node\'s neighbor list.',
      steps: [
        '1. If input node is null, return null.',
        '2. If node is already in map, return map[node].',
        '3. Create new Node(node.val) and put into map.',
        '4. For each neighbor in node.neighbors: clonedNode.neighbors.push(cloneGraph(neighbor)).',
        '5. Return the cloned root node.'
      ],
      timeComplexity: 'O(V + E) visits every vertex and edge once',
      spaceComplexity: 'O(V) for the visited hash map and recursion stack',
      code: {
        cpp: `class Solution {
    unordered_map<Node*, Node*> visited;
public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;
        if (visited.count(node)) return visited[node];
        Node* clone = new Node(node->val);
        visited[node] = clone;
        for (Node* neighbor : node->neighbors) {
            clone->neighbors.push_back(cloneGraph(neighbor));
        }
        return clone;
    }
};`,
        java: `class Solution {
    private Map<Node, Node> visited = new HashMap<>();
    public Node cloneGraph(Node node) {
        if (node == null) return null;
        if (visited.containsKey(node)) return visited.get(node);
        Node clone = new Node(node.val);
        visited.put(node, clone);
        for (Node neighbor : node.neighbors) {
            clone.neighbors.add(cloneGraph(neighbor));
        }
        return clone;
    }
}`,
        python: `class Solution:
    def cloneGraph(self, node: 'Node') -> 'Node':
        if not node:
            return None
        visited = {}
        def dfs(cur):
            if cur in visited:
                return visited[cur]
            clone = Node(cur.val)
            visited[cur] = clone
            for nei in cur.neighbors:
                clone.neighbors.append(dfs(nei))
            return clone
        return dfs(node)`,
        typescript: `function cloneGraph(node: _Node | null): _Node | null {
    if (!node) return null;
    const visited = new Map<_Node, _Node>();
    const dfs = (cur: _Node): _Node => {
        if (visited.has(cur)) return visited.get(cur)!;
        const clone = new _Node(cur.val);
        visited.set(cur, clone);
        for (const nei of cur.neighbors) {
            clone.neighbors.push(dfs(nei));
        }
        return clone;
    };
    return dfs(node);
};`
      }
    }
  },

  'max-area-of-island': {
    statement: 'You are given an m x n binary matrix grid. An island is a group of 1\'s (representing land) connected 4-directionally (horizontal or vertical.) You may assume all four edges of the grid are surrounded by water. The area of an island is the number of cells with a value 1 in the island. Return the maximum area of an island in grid. If there is no island, return 0.',
    examples: [
      {
        input: 'grid = [[0,0,1,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,1,1,0,1,0,0,0,0,0,0,0,0],[0,1,0,0,1,1,0,0,1,0,1,0,0],[0,1,0,0,1,1,0,0,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,0]]',
        output: '6',
        explanation: 'The answer is not 11, because the island must be connected 4-directionally. Max island area is 6.'
      },
      {
        input: 'grid = [[0,0,0,0,0,0,0,0]]',
        output: '0',
        explanation: 'No islands exist in the grid.'
      }
    ],
    constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 50', 'grid[i][j] is either 0 or 1.'],
    optimalSolution: {
      title: 'DFS Flood Fill / Connected Components',
      intuition: 'Iterate through every cell in the grid. When encountering a cell with value 1, trigger a DFS flood fill that marks visited cells as 0 and sums the size of the 4-directionally connected component. Track and return the maximum area found.',
      steps: [
        '1. Initialize maxArea = 0.',
        '2. For r from 0 to m-1, and c from 0 to n-1: if grid[r][c] == 1, area = dfs(r, c); maxArea = max(maxArea, area).',
        '3. dfs(r, c) boundary check: if out of bounds or grid[r][c] == 0, return 0.',
        '4. Mark grid[r][c] = 0 (in-place visited).',
        '5. Return 1 + dfs(r+1,c) + dfs(r-1,c) + dfs(r,c+1) + dfs(r,c-1).'
      ],
      timeComplexity: 'O(M * N) visits each cell constant times',
      spaceComplexity: 'O(M * N) call stack in worst-case snake island',
      code: {
        cpp: `class Solution {
    int dfs(vector<vector<int>>& grid, int r, int c) {
        if (r < 0 || r >= grid.size() || c < 0 || c >= grid[0].size() || grid[r][c] == 0)
            return 0;
        grid[r][c] = 0;
        return 1 + dfs(grid, r + 1, c) + dfs(grid, r - 1, c) + dfs(grid, r, c + 1) + dfs(grid, r, c - 1);
    }
public:
    int maxAreaOfIsland(vector<vector<int>>& grid) {
        int maxArea = 0;
        for (int r = 0; r < grid.size(); r++) {
            for (int c = 0; c < grid[0].size(); c++) {
                if (grid[r][c] == 1) maxArea = max(maxArea, dfs(grid, r, c));
            }
        }
        return maxArea;
    }
};`,
        java: `class Solution {
    public int maxAreaOfIsland(int[][] grid) {
        int maxArea = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == 1) maxArea = Math.max(maxArea, dfs(grid, r, c));
            }
        }
        return maxArea;
    }
    private int dfs(int[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] == 0) return 0;
        grid[r][c] = 0;
        return 1 + dfs(grid, r + 1, c) + dfs(grid, r - 1, c) + dfs(grid, r, c + 1) + dfs(grid, r, c - 1);
    }
}`,
        python: `class Solution:
    def maxAreaOfIsland(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        def dfs(r, c):
            if r < 0 or r >= m or c < 0 or c >= n or grid[r][c] == 0:
                return 0
            grid[r][c] = 0
            return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)
        
        max_area = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 1:
                    max_area = max(max_area, dfs(r, c))
        return max_area`,
        typescript: `function maxAreaOfIsland(grid: number[][]): number {
    const m = grid.length, n = grid[0].length;
    const dfs = (r: number, c: number): number => {
        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] === 0) return 0;
        grid[r][c] = 0;
        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
    };
    let maxArea = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) maxArea = Math.max(maxArea, dfs(r, c));
        }
    }
    return maxArea;
};`
      }
    }
  },

  'pacific-atlantic-water-flow': {
    statement: 'There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. The Pacific Ocean touches the island\'s left and top edges, and the Atlantic Ocean touches the island\'s right and bottom edges. The island is partitioned into a grid of square cells with heights heights[r][c]. Rain water can flow to neighboring cells directly north, south, east, and west if the neighboring cell\'s height is less than or equal to the current cell\'s height. Water can flow from any cell adjacent to an ocean into the ocean. Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rain water can flow from cell (ri, ci) to both the Pacific and Atlantic oceans.',
    examples: [
      {
        input: 'heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]',
        output: '[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]',
        explanation: 'The water can flow to both Pacific and Atlantic from the marked cells.'
      },
      {
        input: 'heights = [[1]]',
        output: '[[0,0]]',
        explanation: 'The water can flow from the only cell to both oceans.'
      }
    ],
    constraints: ['m == heights.length', 'n == heights[r].length', '1 <= m, n <= 200', '0 <= heights[r][c] <= 10^5'],
    optimalSolution: {
      title: 'Reverse Multi-Source DFS from Ocean Borders',
      intuition: 'Instead of searching outward from every cell towards the oceans (which takes O((M*N)^2)), search inward from the ocean boundaries! Water flows down, so reverse the flow: move from lower/equal height to higher height. Run one DFS from Pacific borders and one from Atlantic borders. Cells visited by both searches can reach both oceans.',
      steps: [
        '1. Initialize two boolean matrices: pacific[m][n] and atlantic[m][n].',
        '2. Run DFS starting from Pacific borders: top row and left column.',
        '3. Run DFS starting from Atlantic borders: bottom row and right column.',
        '4. In DFS, only transition to adjacent cells if neighborHeight >= currentHeight.',
        '5. Collect all coordinates where pacific[r][c] && atlantic[r][c] == true.'
      ],
      timeComplexity: 'O(M * N)',
      spaceComplexity: 'O(M * N) for visited matrices and recursion',
      code: {
        cpp: `class Solution {
    int m, n;
    int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
    void dfs(int r, int c, vector<vector<int>>& h, vector<vector<bool>>& ocean) {
        ocean[r][c] = true;
        for (auto& d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !ocean[nr][nc] && h[nr][nc] >= h[r][c]) {
                dfs(nr, nc, h, ocean);
            }
        }
    }
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        m = heights.size(); n = heights[0].size();
        vector<vector<bool>> pac(m, vector<bool>(n, false)), atl(m, vector<bool>(n, false));
        for (int i = 0; i < m; i++) { dfs(i, 0, heights, pac); dfs(i, n - 1, heights, atl); }
        for (int j = 0; j < n; j++) { dfs(0, j, heights, pac); dfs(m - 1, j, heights, atl); }
        vector<vector<int>> res;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (pac[i][j] && atl[i][j]) res.push_back({i, j});
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    private int m, n;
    private int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        m = heights.length; n = heights[0].length;
        boolean[][] pac = new boolean[m][n], atl = new boolean[m][n];
        for (int i = 0; i < m; i++) { dfs(i, 0, heights, pac); dfs(i, n - 1, heights, atl); }
        for (int j = 0; j < n; j++) { dfs(0, j, heights, pac); dfs(m - 1, j, heights, atl); }
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (pac[i][j] && atl[i][j]) res.add(Arrays.asList(i, j));
            }
        }
        return res;
    }
    private void dfs(int r, int c, int[][] h, boolean[][] ocean) {
        ocean[r][c] = true;
        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !ocean[nr][nc] && h[nr][nc] >= h[r][c]) {
                dfs(nr, nc, h, ocean);
            }
        }
    }
}`,
        python: `class Solution:
    def pacificAtlantic(self, heights: list[list[int]]) -> list[list[int]]:
        m, n = len(heights), len(heights[0])
        pac, atl = set(), set()
        
        def dfs(r, c, visit):
            visit.add((r, c))
            for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in visit and heights[nr][nc] >= heights[r][c]:
                    dfs(nr, nc, visit)
                    
        for i in range(m):
            dfs(i, 0, pac)
            dfs(i, n - 1, atl)
        for j in range(n):
            dfs(0, j, pac)
            dfs(m - 1, j, atl)
            
        return [[r, c] for r, c in (pac & atl)]`,
        typescript: `function pacificAtlantic(heights: number[][]): number[][] {
    const m = heights.length, n = heights[0].length;
    const pac: boolean[][] = Array.from({ length: m }, () => Array(n).fill(false));
    const atl: boolean[][] = Array.from({ length: m }, () => Array(n).fill(false));
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    const dfs = (r: number, c: number, ocean: boolean[][]) => {
        ocean[r][c] = true;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !ocean[nr][nc] && heights[nr][nc] >= heights[r][c]) {
                dfs(nr, nc, ocean);
            }
        }
    };
    for (let i = 0; i < m; i++) { dfs(i, 0, pac); dfs(i, n - 1, atl); }
    for (let j = 0; j < n; j++) { dfs(0, j, pac); dfs(m - 1, j, atl); }
    const res: number[][] = [];
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (pac[i][j] && atl[i][j]) res.push([i, j]);
        }
    }
    return res;
};`
      }
    }
  },

  'walls-and-gates': {
    statement: 'You are given an m x n grid rooms initialized with these three possible values:\n- -1 A wall or an obstacle.\n- 0 A gate.\n- INF (2147483647) An empty room.\nFill each empty room with the distance to its nearest gate. If it is impossible to reach a gate, it should be filled with INF.',
    examples: [
      {
        input: 'rooms = [[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]',
        output: '[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]',
        explanation: 'The 2D grid is updated in-place with shortest distances to nearest gates.'
      }
    ],
    constraints: ['m == rooms.length', 'n == rooms[i].length', '1 <= m, n <= 250', 'rooms[i][j] is -1, 0, or 2^31 - 1.'],
    optimalSolution: {
      title: 'Multi-Source Breadth-First Search (BFS)',
      intuition: 'Queue all gates (0s) simultaneously and perform level-by-level BFS. Each step pushes out by distance 1. The first time an empty room is visited from any gate, that distance is guaranteed to be minimal.',
      steps: [
        '1. Find all cells with rooms[r][c] == 0 and enqueue them into queue with distance 0.',
        '2. Pop (r, c) from queue.',
        '3. For each 4-directional neighbor (nr, nc): if rooms[nr][nc] == INF (unvisited empty room), set rooms[nr][nc] = rooms[r][c] + 1 and enqueue (nr, nc).',
        '4. Repeat until queue is empty.'
      ],
      timeComplexity: 'O(M * N)',
      spaceComplexity: 'O(M * N) queue capacity',
      code: {
        cpp: `class Solution {
public:
    void wallsAndGates(vector<vector<int>>& rooms) {
        int m = rooms.size(), n = rooms[0].size();
        queue<pair<int, int>> q;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (rooms[i][j] == 0) q.push({i, j});
            }
        }
        int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.empty()) {
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && rooms[nr][nc] == 2147483647) {
                    rooms[nr][nc] = rooms[r][c] + 1;
                    q.push({nr, nc});
                }
            }
        }
    }
};`,
        java: `class Solution {
    public void wallsAndGates(int[][] rooms) {
        int m = rooms.length, n = rooms[0].length;
        Queue<int[]> q = new LinkedList<>();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (rooms[i][j] == 0) q.add(new int[]{i, j});
            }
        }
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty()) {
            int[] cell = q.poll();
            int r = cell[0], c = cell[1];
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && rooms[nr][nc] == Integer.MAX_VALUE) {
                    rooms[nr][nc] = rooms[r][c] + 1;
                    q.add(new int[]{nr, nc});
                }
            }
        }
    }
}`,
        python: `from collections import deque

class Solution:
    def wallsAndGates(self, rooms: list[list[int]]) -> None:
        m, n = len(rooms), len(rooms[0])
        q = deque()
        for r in range(m):
            for c in range(n):
                if rooms[r][c] == 0:
                    q.append((r, c))
                    
        dirs = [(1,0),(-1,0),(0,1),(0,-1)]
        while q:
            r, c = q.popleft()
            for dr, dc in dirs:
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and rooms[nr][nc] == 2147483647:
                    rooms[nr][nc] = rooms[r][c] + 1
                    q.append((nr, nc))`,
        typescript: `function wallsAndGates(rooms: number[][]): void {
    const m = rooms.length, n = rooms[0].length;
    const q: [number, number][] = [];
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (rooms[i][j] === 0) q.push([i, j]);
        }
    }
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    let head = 0;
    while (head < q.length) {
        const [r, c] = q[head++];
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && rooms[nr][nc] === 2147483647) {
                rooms[nr][nc] = rooms[r][c] + 1;
                q.push([nr, nc]);
            }
        }
    }
};`
      }
    }
  },

  'redundant-connection': {
    statement: 'In this problem, a tree is an undirected graph that is connected and has no cycles. You are given a graph that started as a tree with n nodes labeled from 1 to n, with one additional edge added. The added edge has two different vertices chosen from 1 to n, and was not an edge that already existed. The graph is represented as an array edges of length n where edges[i] = [ai, bi] indicates that there is an edge between nodes ai and bi in the graph. Return an edge that can be removed so that the resulting graph is a tree of n nodes. If there are multiple answers, return the answer that occurs last in the input.',
    examples: [
      {
        input: 'edges = [[1,2],[1,3],[2,3]]',
        output: '[2,3]',
        explanation: 'Removing edge [2,3] leaves a valid connected tree.'
      },
      {
        input: 'edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]',
        output: '[1,4]',
        explanation: 'Removing edge [1,4] breaks the cycle and restores tree connectivity.'
      }
    ],
    constraints: ['n == edges.length', '3 <= n <= 1000', 'edges[i].length == 2', '1 <= ai < bi <= edges.length', 'ai != bi', 'There are no repeated edges.'],
    optimalSolution: {
      title: 'Disjoint Set Union (DSU) / Union-Find with Path Compression',
      intuition: 'A tree with n vertices has exactly n - 1 edges. The extra edge creates a single cycle. Iterate through the edges: for edge (u, v), check if find(u) == find(v). If they already share the same root representative, adding this edge forms a cycle, so this edge is redundant!',
      steps: [
        '1. Initialize DSU parent array parent[i] = i and rank array rank[i] = 1 for nodes 1..n.',
        '2. For each edge [u, v] in edges:',
        '3. Find root(u) and root(v) using path compression.',
        '4. If root(u) == root(v), return [u, v] immediately as the redundant cycle edge.',
        '5. Otherwise union by rank.',
        '6. Return empty vector if no cycle found.'
      ],
      timeComplexity: 'O(N * α(N)) ≈ O(N)',
      spaceComplexity: 'O(N) for parent and rank arrays',
      code: {
        cpp: `class Solution {
    vector<int> parent;
    int findRoot(int i) {
        if (parent[i] == i) return i;
        return parent[i] = findRoot(parent[i]);
    }
public:
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        int n = edges.size();
        parent.resize(n + 1);
        iota(parent.begin(), parent.end(), 0);
        for (const auto& e : edges) {
            int rootU = findRoot(e[0]), rootV = findRoot(e[1]);
            if (rootU == rootV) return e;
            parent[rootU] = rootV;
        }
        return {};
    }
};`,
        java: `class Solution {
    private int[] parent;
    private int find(int i) {
        if (parent[i] == i) return i;
        return parent[i] = find(parent[i]);
    }
    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
        parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        for (int[] e : edges) {
            int rootU = find(e[0]), rootV = find(e[1]);
            if (rootU == rootV) return e;
            parent[rootU] = rootV;
        }
        return new int[]{};
    }
}`,
        python: `class Solution:
    def findRedundantConnection(self, edges: list[list[int]]) -> list[int]:
        parent = list(range(len(edges) + 1))
        def find(i):
            if parent[i] == i:
                return i
            parent[i] = find(parent[i])
            return parent[i]
            
        for u, v in edges:
            ru, rv = find(u), find(v)
            if ru == rv:
                return [u, v]
            parent[ru] = rv
        return []`,
        typescript: `function findRedundantConnection(edges: number[][]): number[] {
    const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
    const find = (i: number): number => {
        if (parent[i] === i) return i;
        return parent[i] = find(parent[i]);
    };
    for (const [u, v] of edges) {
        const ru = find(u), rv = find(v);
        if (ru === rv) return [u, v];
        parent[ru] = rv;
    }
    return [];
};`
      }
    }
  },

  'number-of-connected-components-in-an-undirected-graph': {
    statement: 'You have a graph of n nodes. You are given an integer n and an array edges where edges[i] = [ai, bi] indicates that there is an edge between ai and bi in the graph. Return the number of connected components in the graph.',
    examples: [
      {
        input: 'n = 5, edges = [[0,1],[1,2],[3,4]]',
        output: '2',
        explanation: 'Components are {0, 1, 2} and {3, 4}, total 2.'
      },
      {
        input: 'n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]',
        output: '1',
        explanation: 'All nodes are connected into 1 single component.'
      }
    ],
    constraints: ['1 <= n <= 2000', '1 <= edges.length <= 5000', 'edges[i].length == 2', '0 <= ai <= bi < n', 'ai != bi', 'There are no repeated edges.'],
    optimalSolution: {
      title: 'Disjoint Set Union (DSU) / Connected Components Count',
      intuition: 'Initialize number of components to n. For every edge (u, v), if find(u) != find(v), union them and decrement components by 1. Return remaining component count.',
      steps: [
        '1. Initialize count = n, parent[i] = i for i in 0..n-1.',
        '2. For each edge (u, v): find roots ru and rv.',
        '3. If ru != rv: parent[ru] = rv; count--.',
        '4. Return count.'
      ],
      timeComplexity: 'O(E * α(V))',
      spaceComplexity: 'O(V) for DSU structures',
      code: {
        cpp: `class Solution {
    vector<int> parent;
    int findRoot(int i) {
        return parent[i] == i ? i : parent[i] = findRoot(parent[i]);
    }
public:
    int countComponents(int n, vector<vector<int>>& edges) {
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        int comps = n;
        for (const auto& e : edges) {
            int ru = findRoot(e[0]), rv = findRoot(e[1]);
            if (ru != rv) {
                parent[ru] = rv;
                comps--;
            }
        }
        return comps;
    }
};`,
        java: `class Solution {
    private int[] parent;
    private int find(int i) {
        return parent[i] == i ? i : (parent[i] = find(parent[i]));
    }
    public int countComponents(int n, int[][] edges) {
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int comps = n;
        for (int[] e : edges) {
            int ru = find(e[0]), rv = find(e[1]);
            if (ru != rv) {
                parent[ru] = rv;
                comps--;
            }
        }
        return comps;
    }
}`,
        python: `class Solution:
    def countComponents(self, n: int, edges: list[list[int]]) -> int:
        parent = list(range(n))
        def find(i):
            if parent[i] == i:
                return i
            parent[i] = find(parent[i])
            return parent[i]
            
        comps = n
        for u, v in edges:
            ru, rv = find(u), find(v)
            if ru != rv:
                parent[ru] = rv
                comps -= 1
        return comps`,
        typescript: `function countComponents(n: number, edges: number[][]): number {
    const parent = Array.from({ length: n }, (_, i) => i);
    const find = (i: number): number => parent[i] === i ? i : parent[i] = find(parent[i]);
    let comps = n;
    for (const [u, v] of edges) {
        const ru = find(u), rv = find(v);
        if (ru !== rv) {
            parent[ru] = rv;
            comps--;
        }
    }
    return comps;
};`
      }
    }
  },

  'graph-valid-tree': {
    statement: 'You have a graph of n nodes labeled from 0 to n - 1. You are given an integer n and a list of edges where edges[i] = [ai, bi] indicates that there is an undirected edge between nodes ai and bi in the graph. Return true if the edges of the given graph make up a valid tree, and false otherwise.',
    examples: [
      {
        input: 'n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]',
        output: 'false',
        explanation: 'There is a cycle between 1, 2, and 3.'
      },
      {
        input: 'n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]',
        output: 'true',
        explanation: 'The graph is connected and has no cycles, making it a valid tree.'
      }
    ],
    constraints: ['1 <= n <= 2000', '0 <= edges.length <= 5000', 'edges[i].length == 2', '0 <= ai, bi < n', 'ai != bi', 'There are no self-loops or repeated edges.'],
    optimalSolution: {
      title: 'Graph Properties Check + DSU Cycle Detection',
      intuition: 'A graph of n nodes is a valid tree if and only if:\n1. It contains exactly n - 1 edges.\n2. It has no cycles (is fully connected).\nIf edges.length != n - 1, return false immediately. Then check for cycles using Union-Find.',
      steps: [
        '1. If edges.length != n - 1, return false immediately.',
        '2. Initialize DSU parent array of size n.',
        '3. For each edge (u, v): if find(u) == find(v), a cycle exists, return false.',
        '4. Otherwise union u and v.',
        '5. Return true if all edges process without cycles.'
      ],
      timeComplexity: 'O(N * α(N))',
      spaceComplexity: 'O(N) parent array',
      code: {
        cpp: `class Solution {
    vector<int> parent;
    int find(int i) { return parent[i] == i ? i : parent[i] = find(parent[i]); }
public:
    bool validTree(int n, vector<vector<int>>& edges) {
        if (edges.size() != n - 1) return false;
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        for (const auto& e : edges) {
            int ru = find(e[0]), rv = find(e[1]);
            if (ru == rv) return false;
            parent[ru] = rv;
        }
        return true;
    }
};`,
        java: `class Solution {
    private int[] parent;
    private int find(int i) { return parent[i] == i ? i : (parent[i] = find(parent[i])); }
    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) return false;
        parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int[] e : edges) {
            int ru = find(e[0]), rv = find(e[1]);
            if (ru == rv) return false;
            parent[ru] = rv;
        }
        return true;
    }
}`,
        python: `class Solution:
    def validTree(self, n: int, edges: list[list[int]]) -> bool:
        if len(edges) != n - 1:
            return False
        parent = list(range(n))
        def find(i):
            if parent[i] == i:
                return i
            parent[i] = find(parent[i])
            return parent[i]
            
        for u, v in edges:
            ru, rv = find(u), find(v)
            if ru == rv:
                return False
            parent[ru] = rv
        return True`,
        typescript: `function validTree(n: number, edges: number[][]): boolean {
    if (edges.length !== n - 1) return false;
    const parent = Array.from({ length: n }, (_, i) => i);
    const find = (i: number): number => parent[i] === i ? i : parent[i] = find(parent[i]);
    for (const [u, v] of edges) {
        const ru = find(u), rv = find(v);
        if (ru === rv) return false;
        parent[ru] = rv;
    }
    return true;
};`
      }
    }
  },

  'min-cost-to-connect-all-points': {
    statement: 'You are given an array points representing integer coordinates of some points on a 2D-plane, where points[i] = [xi, yi]. The cost of connecting two points [xi, yi] and [xj, yj] is the manhattan distance between them: |xi - xj| + |yi - yj|, where |val| denotes the absolute value of val. Return the minimum cost to make all points connected. All points are connected if there is exactly one simple path between any two points.',
    examples: [
      {
        input: 'points = [[0,0],[2,2],[3,10],[5,2],[7,0]]',
        output: '20',
        explanation: 'Connect points using Manhattan edges with weights 4, 3, 7, 6 to form Minimum Spanning Tree of cost 20.'
      },
      {
        input: 'points = [[3,12],[-2,5],[-4,1]]',
        output: '18',
        explanation: 'Minimum spanning tree connects all 3 points with total cost 18.'
      }
    ],
    constraints: ['1 <= points.length <= 1000', '-10^6 <= xi, yi <= 10^6', 'All pairs (xi, yi) are distinct.'],
    optimalSolution: {
      title: 'Prim\'s Algorithm / Min-Heap MST',
      intuition: 'Model this as a complete graph with Manhattan distance as edge weights. Use Prim\'s algorithm: start from point 0, maintain a min-heap of {cost, nextNode}, and greedily add the cheapest edge connecting an unvisited vertex to the growing MST.',
      steps: [
        '1. Initialize visited array of size n, minCost = 0, connectedEdges = 0.',
        '2. Min-Heap pq stores {weight, node}. Push {0, 0}.',
        '3. While connectedEdges < n:',
        '4. Pop cheapest {cost, u}. If already visited, continue.',
        '5. Mark visited[u] = true, minCost += cost, connectedEdges++.',
        '6. For all v from 0 to n-1: if !visited[v], push {|x_u - x_v| + |y_u - y_v|, v}.',
        '7. Return minCost.'
      ],
      timeComplexity: 'O(N^2 log N) with Min-Heap, or O(N^2) with array-based Prim\'s',
      spaceComplexity: 'O(N) for visited and distance tracking',
      code: {
        cpp: `class Solution {
public:
    int minCostConnectPoints(vector<vector<int>>& points) {
        int n = points.size();
        vector<int> minDist(n, 1e9);
        vector<bool> inMST(n, false);
        minDist[0] = 0;
        int totalCost = 0;
        for (int i = 0; i < n; i++) {
            int u = -1;
            for (int j = 0; j < n; j++) {
                if (!inMST[j] && (u == -1 || minDist[j] < minDist[u])) u = j;
            }
            inMST[u] = true;
            totalCost += minDist[u];
            for (int v = 0; v < n; v++) {
                if (!inMST[v]) {
                    int dist = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1]);
                    minDist[v] = min(minDist[v], dist);
                }
            }
        }
        return totalCost;
    }
};`,
        java: `class Solution {
    public int minCostConnectPoints(int[][] points) {
        int n = points.length;
        int[] minDist = new int[n];
        Arrays.fill(minDist, Integer.MAX_VALUE);
        boolean[] inMST = new boolean[n];
        minDist[0] = 0;
        int totalCost = 0;
        for (int i = 0; i < n; i++) {
            int u = -1;
            for (int j = 0; j < n; j++) {
                if (!inMST[j] && (u == -1 || minDist[j] < minDist[u])) u = j;
            }
            inMST[u] = true;
            totalCost += minDist[u];
            for (int v = 0; v < n; v++) {
                if (!inMST[v]) {
                    int dist = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                    minDist[v] = Math.min(minDist[v], dist);
                }
            }
        }
        return totalCost;
    }
}`,
        python: `class Solution:
    def minCostConnectPoints(self, points: list[list[int]]) -> int:
        n = len(points)
        min_dist = [float('inf')] * n
        min_dist[0] = 0
        in_mst = [False] * n
        total_cost = 0
        for _ in range(n):
            u = -1
            for j in range(n):
                if not in_mst[j] and (u == -1 or min_dist[j] < min_dist[u]):
                    u = j
            in_mst[u] = True
            total_cost += min_dist[u]
            for v in range(n):
                if not in_mst[v]:
                    dist = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                    if dist < min_dist[v]:
                        min_dist[v] = dist
        return total_cost`,
        typescript: `function minCostConnectPoints(points: number[][]): number {
    const n = points.length;
    const minDist = new Array(n).fill(Infinity);
    const inMST = new Array(n).fill(false);
    minDist[0] = 0;
    let totalCost = 0;
    for (let i = 0; i < n; i++) {
        let u = -1;
        for (let j = 0; j < n; j++) {
            if (!inMST[j] && (u === -1 || minDist[j] < minDist[u])) u = j;
        }
        inMST[u] = true;
        totalCost += minDist[u];
        for (let v = 0; v < n; v++) {
            if (!inMST[v]) {
                const dist = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                minDist[v] = Math.min(minDist[v], dist);
            }
        }
    }
    return totalCost;
};`
      }
    }
  },

  'reconstruct-itinerary': {
    statement: 'You are given a list of airline tickets where tickets[i] = [fromi, toi] represent the departure and the arrival airports of one flight. Reconstruct the itinerary in order and return it. All of the tickets belong to a man who departs from "JFK", thus, the itinerary must begin with "JFK". If there are multiple valid itineraries, you should return the itinerary that has the smallest lexical order when read as a single string. You may assume all tickets form at least one valid itinerary. You must use all the tickets once and only once.',
    examples: [
      {
        input: 'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
        output: '["JFK","MUC","LHR","SFO","SJC"]',
        explanation: 'All tickets are used in sequence starting from JFK.'
      },
      {
        input: 'tickets = [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]',
        output: '["JFK","ATL","JFK","SFO","ATL","SFO"]',
        explanation: 'Another possible reconstruction is ["JFK","SFO","ATL","JFK","ATL","SFO"] but it is larger in lexical order.'
      }
    ],
    constraints: ['1 <= tickets.length <= 300', 'tickets[i].length == 2', 'fromi.length == 3', 'toi.length == 3', 'fromi and toi consist of uppercase English letters.', 'fromi != toi'],
    optimalSolution: {
      title: 'Hierholzer\'s Eulerian Path Algorithm (Post-Order DFS)',
      intuition: 'This problem asks for an Eulerian path in a directed graph starting at "JFK". Use Hierholzer\'s algorithm with min-heaps or sorted adjacency lists for lexicographical order. Traverse greedily until stuck, then backtrack and prepend the vertex to the itinerary.',
      steps: [
        '1. Build adjacency list where each source maps to a min-heap or reverse-sorted list of destinations.',
        '2. Define recursive dfs(airport):',
        '3. While outgoing edges exist from airport: pop the smallest destination and call dfs(dest).',
        '4. Append airport to result list.',
        '5. After dfs("JFK") completes, reverse the result list to get chronological order.'
      ],
      timeComplexity: 'O(E log E) due to sorting destinations',
      spaceComplexity: 'O(E) graph storage and recursion depth',
      code: {
        cpp: `class Solution {
    unordered_map<string, priority_queue<string, vector<string>, greater<string>>> graph;
    vector<string> route;
    void dfs(string airport) {
        auto& dests = graph[airport];
        while (!dests.empty()) {
            string next = dests.top(); dests.pop();
            dfs(next);
        }
        route.push_back(airport);
    }
public:
    vector<string> findItinerary(vector<vector<string>>& tickets) {
        for (const auto& t : tickets) graph[t[0]].push(t[1]);
        dfs("JFK");
        reverse(route.begin(), route.end());
        return route;
    }
};`,
        java: `class Solution {
    private Map<String, PriorityQueue<String>> graph = new HashMap<>();
    private List<String> route = new LinkedList<>();
    public List<String> findItinerary(List<List<String>> tickets) {
        for (List<String> t : tickets) {
            graph.computeIfAbsent(t.get(0), k -> new PriorityQueue<>()).add(t.get(1));
        }
        dfs("JFK");
        return route;
    }
    private void dfs(String airport) {
        PriorityQueue<String> dests = graph.get(airport);
        while (dests != null && !dests.isEmpty()) {
            dfs(dests.poll());
        }
        route.add(0, airport);
    }
}`,
        python: `import collections

class Solution:
    def findItinerary(self, tickets: list[list[int]]) -> list[str]:
        graph = collections.defaultdict(list)
        for src, dst in sorted(tickets, reverse=True):
            graph[src].append(dst)
            
        route = []
        def dfs(airport):
            while graph[airport]:
                dfs(graph[airport].pop())
            route.append(airport)
            
        dfs("JFK")
        return route[::-1]`,
        typescript: `function findItinerary(tickets: string[][]): string[] {
    const graph = new Map<string, string[]>();
    for (const [src, dst] of tickets) {
        if (!graph.has(src)) graph.set(src, []);
        graph.get(src)!.push(dst);
    }
    for (const [k, v] of graph.entries()) v.sort();
    const route: string[] = [];
    const dfs = (airport: string) => {
        const dests = graph.get(airport);
        while (dests && dests.length > 0) {
            dfs(dests.shift()!);
        }
        route.push(airport);
    };
    dfs("JFK");
    return route.reverse();
};`
      }
    }
  },

  'palindromic-substrings': {
    statement: 'Given a string s, return the number of palindromic substrings in it. A string is a palindrome when it reads the same backward as forward. A substring is a contiguous sequence of characters within the string.',
    examples: [
      {
        input: 's = "abc"',
        output: '3',
        explanation: 'Three palindromic substrings: "a", "b", "c".'
      },
      {
        input: 's = "aaa"',
        output: '6',
        explanation: 'Six palindromic substrings: "a", "a", "a", "aa", "aa", "aaa".'
      }
    ],
    constraints: ['1 <= s.length <= 1000', 's consists of lowercase English letters.'],
    optimalSolution: {
      title: 'Expand Around Center',
      intuition: 'Each palindrome has a center. For a string of length N, there are 2N - 1 possible centers: N single-character centers (odd length) and N - 1 two-character centers (even length). Expand outward from each center while characters match and increment count.',
      steps: [
        '1. Initialize count = 0.',
        '2. Define helper expand(l, r) that increments count and expands l--, r++ as long as s[l] == s[r].',
        '3. For i from 0 to n-1: expand(i, i) for odd palindromes, expand(i, i+1) for even palindromes.',
        '4. Return total count.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1) auxiliary space',
      code: {
        cpp: `class Solution {
    int countAround(const string& s, int l, int r) {
        int cnt = 0;
        while (l >= 0 && r < s.size() && s[l] == s[r]) {
            cnt++; l--; r++;
        }
        return cnt;
    }
public:
    int countSubstrings(string s) {
        int total = 0;
        for (int i = 0; i < s.size(); i++) {
            total += countAround(s, i, i) + countAround(s, i, i + 1);
        }
        return total;
    }
};`,
        java: `class Solution {
    public int countSubstrings(String s) {
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            total += expand(s, i, i) + expand(s, i, i + 1);
        }
        return total;
    }
    private int expand(String s, int l, int r) {
        int cnt = 0;
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
            cnt++; l--; r++;
        }
        return cnt;
    }
}`,
        python: `class Solution:
    def countSubstrings(self, s: str) -> int:
        def expand(l, r):
            cnt = 0
            while l >= 0 and r < len(s) and s[l] == s[r]:
                cnt += 1
                l -= 1
                r += 1
            return cnt
            
        return sum(expand(i, i) + expand(i, i + 1) for i in range(len(s)))`,
        typescript: `function countSubstrings(s: string): number {
    const expand = (l: number, r: number): number => {
        let cnt = 0;
        while (l >= 0 && r < s.length && s[l] === s[r]) {
            cnt++; l--; r++;
        }
        return cnt;
    };
    let total = 0;
    for (let i = 0; i < s.length; i++) {
        total += expand(i, i) + expand(i, i + 1);
    }
    return total;
};`
      }
    }
  },

  'coin-change-ii': {
    statement: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the number of combinations that make up that amount. If that amount of money cannot be made up by any combination of the coins, return 0. You may assume that you have an infinite number of each kind of coin. The answer is guaranteed to fit into a signed 32-bit integer.',
    examples: [
      {
        input: 'amount = 5, coins = [1,2,5]',
        output: '4',
        explanation: 'There are four ways to make up the amount:\n5=5\n5=2+2+1\n5=2+1+1+1\n5=1+1+1+1+1'
      },
      {
        input: 'amount = 3, coins = [2]',
        output: '0',
        explanation: 'The amount of 3 cannot be made up just with coins of 2.'
      },
      {
        input: 'amount = 10, coins = [10]',
        output: '1',
        explanation: '10=10 is the only combination.'
      }
    ],
    constraints: ['1 <= coins.length <= 300', '1 <= coins[i] <= 5000', 'All the values of coins are unique.', '0 <= amount <= 5000'],
    optimalSolution: {
      title: 'Unbounded Knapsack 1D DP',
      intuition: 'Let dp[a] be the number of combinations to form amount a. Outer loop over each coin and inner loop from coin value up to amount. Iterating over coins first ensures every combination is counted in non-decreasing order of coins, preventing duplicate permutations.',
      steps: [
        '1. Initialize dp array of size amount + 1 with 0s.',
        '2. Base case: dp[0] = 1 (1 way to make amount 0 by choosing no coins).',
        '3. For each coin in coins:',
        '4. For a from coin to amount: dp[a] += dp[a - coin].',
        '5. Return dp[amount].'
      ],
      timeComplexity: 'O(N * amount) where N is number of coin denominations',
      spaceComplexity: 'O(amount) 1D space',
      code: {
        cpp: `class Solution {
public:
    int change(int amount, vector<int>& coins) {
        vector<unsigned int> dp(amount + 1, 0);
        dp[0] = 1;
        for (int c : coins) {
            for (int a = c; a <= amount; a++) {
                dp[a] += dp[a - c];
            }
        }
        return dp[amount];
    }
};`,
        java: `class Solution {
    public int change(int amount, int[] coins) {
        int[] dp = new int[amount + 1];
        dp[0] = 1;
        for (int c : coins) {
            for (int a = c; a <= amount; a++) {
                dp[a] += dp[a - c];
            }
        }
        return dp[amount];
    }
}`,
        python: `class Solution:
    def change(self, amount: int, coins: list[int]) -> int:
        dp = [0] * (amount + 1)
        dp[0] = 1
        for c in coins:
            for a in range(c, amount + 1):
                dp[a] += dp[a - c]
        return dp[amount]`,
        typescript: `function change(amount: number, coins: number[]): number {
    const dp = new Array(amount + 1).fill(0);
    dp[0] = 1;
    for (const c of coins) {
        for (let a = c; a <= amount; a++) {
            dp[a] += dp[a - c];
        }
    }
    return dp[amount];
};`
      }
    }
  },

  'interleaving-string': {
    statement: 'Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2. An interleaving of two strings s and t is a configuration where s and t are divided into n and m substrings respectively, such that:\n- s = s1 + s2 + ... + sn\n- t = t1 + t2 + ... + tm\n- |n - m| <= 1\n- The interleaving is s1 + t1 + s2 + t2 + ... or t1 + s1 + t2 + s2 + ...',
    examples: [
      {
        input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"',
        output: 'true',
        explanation: 's1 = "aa" + "bc" + "c", s2 = "dbbc" + "a". Interleaving forms "aadbbcbcac".'
      },
      {
        input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbbaccc"',
        output: 'false',
        explanation: 'Notice that s3 cannot be formed by interleaving s1 and s2.'
      }
    ],
    constraints: ['0 <= s1.length, s2.length <= 100', '0 <= s3.length <= 200', 's1, s2, and s3 consist of lowercase English letters.'],
    optimalSolution: {
      title: '2D / 1D Dynamic Programming',
      intuition: 'Let dp[i][j] represent whether s1[0..i-1] and s2[0..j-1] can interleave to form s3[0..i+j-1]. The transition is true if:\n- s1[i-1] == s3[i+j-1] and dp[i-1][j] is true, OR\n- s2[j-1] == s3[i+j-1] and dp[i][j-1] is true.',
      steps: [
        '1. If len(s1) + len(s2) != len(s3), return false immediately.',
        '2. Initialize dp table of size (len(s1) + 1) x (len(s2) + 1) with false.',
        '3. Base case: dp[0][0] = true.',
        '4. Fill first row and column matching prefixes.',
        '5. For i from 1 to len(s1) and j from 1 to len(s2): check transitions from s1[i-1] and s2[j-1].',
        '6. Return dp[len(s1)][len(s2)].'
      ],
      timeComplexity: 'O(M * N)',
      spaceComplexity: 'O(N) optimized to 1D',
      code: {
        cpp: `class Solution {
public:
    bool isInterleave(string s1, string s2, string s3) {
        int m = s1.size(), n = s2.size();
        if (m + n != s3.size()) return false;
        vector<bool> dp(n + 1, false);
        dp[0] = true;
        for (int j = 1; j <= n; j++) dp[j] = dp[j - 1] && (s2[j - 1] == s3[j - 1]);
        for (int i = 1; i <= m; i++) {
            dp[0] = dp[0] && (s1[i - 1] == s3[i - 1]);
            for (int j = 1; j <= n; j++) {
                dp[j] = (dp[j] && s1[i - 1] == s3[i + j - 1]) || (dp[j - 1] && s2[j - 1] == s3[i + j - 1]);
            }
        }
        return dp[n];
    }
};`,
        java: `class Solution {
    public boolean isInterleave(String s1, String s2, String s3) {
        int m = s1.length(), n = s2.length();
        if (m + n != s3.length()) return false;
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int j = 1; j <= n; j++) dp[j] = dp[j - 1] && s2.charAt(j - 1) == s3.charAt(j - 1);
        for (int i = 1; i <= m; i++) {
            dp[0] = dp[0] && s1.charAt(i - 1) == s3.charAt(i - 1);
            for (int j = 1; j <= n; j++) {
                dp[j] = (dp[j] && s1.charAt(i - 1) == s3.charAt(i + j - 1)) || (dp[j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1));
            }
        }
        return dp[n];
    }
}`,
        python: `class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        m, n = len(s1), len(s2)
        if m + n != len(s3):
            return False
        dp = [False] * (n + 1)
        dp[0] = True
        for j in range(1, n + 1):
            dp[j] = dp[j - 1] and s2[j - 1] == s3[j - 1]
        for i in range(1, m + 1):
            dp[0] = dp[0] and s1[i - 1] == s3[i - 1]
            for j in range(1, n + 1):
                dp[j] = (dp[j] and s1[i - 1] == s3[i + j - 1]) or (dp[j - 1] and s2[j - 1] == s3[i + j - 1])
        return dp[n]`,
        typescript: `function isInterleave(s1: string, s2: string, s3: string): boolean {
    const m = s1.length, n = s2.length;
    if (m + n !== s3.length) return false;
    const dp = new Array(n + 1).fill(false);
    dp[0] = true;
    for (let j = 1; j <= n; j++) dp[j] = dp[j - 1] && s2[j - 1] === s3[j - 1];
    for (let i = 1; i <= m; i++) {
        dp[0] = dp[0] && s1[i - 1] === s3[i - 1];
        for (let j = 1; j <= n; j++) {
            dp[j] = (dp[j] && s1[i - 1] === s3[i + j - 1]) || (dp[j - 1] && s2[j - 1] === s3[i + j - 1]);
        }
    }
    return dp[n];
};`
      }
    }
  },

  'regular-expression-matching': {
    statement: 'Given an input string s and a pattern p, implement regular expression matching with support for \'.\' and \'*\' where:\n- \'.\' Matches any single character.\n- \'*\' Matches zero or more of the preceding element.\nThe matching should cover the entire input string (not partial).',
    examples: [
      {
        input: 's = "aa", p = "a"',
        output: 'false',
        explanation: '"a" does not match the entire string "aa".'
      },
      {
        input: 's = "aa", p = "a*"',
        output: 'true',
        explanation: '\'*\' means zero or more of the preceding element, \'a\'. Therefore, by repeating \'a\' once, it becomes "aa".'
      },
      {
        input: 's = "ab", p = ".*"',
        output: 'true',
        explanation: '".*" means "zero or more (*) of any character (.)".'
      }
    ],
    constraints: ['1 <= s.length <= 20', '1 <= p.length <= 20', 's contains only lowercase English letters.', 'p contains only lowercase English letters, \'.\', and \'*\'.', 'It is guaranteed for each appearance of the character \'*\', there will be a previous valid character to match.'],
    optimalSolution: {
      title: '2D Dynamic Programming / Memoized Recursion',
      intuition: 'Let dp[i][j] be whether s[i..] matches p[j..]. If p[j+1] is \'*\', we have two choices:\n1. Zero occurrences: dp[i][j+2]\n2. One or more occurrences (if s[i] matches p[j]): dp[i+1][j].\nIf no \'*\', simply check if first character matches and recurse dp[i+1][j+1].',
      steps: [
        '1. Initialize dp[m+1][n+1] with false.',
        '2. Base case: dp[m][n] = true (empty string matches empty pattern).',
        '3. Handle trailing patterns with \'*\': dp[m][j] = dp[m][j+2] when p[j+1] == \'*\'.',
        '4. Nested loops from i = m-1 down to 0, and j = n-1 down to 0.',
        '5. If p[j+1] == \'*\': dp[i][j] = dp[i][j+2] || (firstMatch && dp[i+1][j]).',
        '6. Else: dp[i][j] = firstMatch && dp[i+1][j+1].',
        '7. Return dp[0][0].'
      ],
      timeComplexity: 'O(M * N)',
      spaceComplexity: 'O(M * N)',
      code: {
        cpp: `class Solution {
public:
    bool isMatch(string s, string p) {
        int m = s.size(), n = p.size();
        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));
        dp[m][n] = true;
        for (int j = n - 2; j >= 0; j -= 2) {
            if (p[j + 1] == '*') dp[m][j] = true;
            else break;
        }
        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                bool firstMatch = (p[j] == '.' || s[i] == p[j]);
                if (j + 1 < n && p[j + 1] == '*') {
                    dp[i][j] = dp[i][j + 2] || (firstMatch && dp[i + 1][j]);
                } else {
                    dp[i][j] = firstMatch && dp[i + 1][j + 1];
                }
            }
        }
        return dp[0][0];
    }
};`,
        java: `class Solution {
    public boolean isMatch(String s, String p) {
        int m = s.length(), n = p.length();
        boolean[][] dp = new boolean[m + 1][n + 1];
        dp[m][n] = true;
        for (int j = n - 2; j >= 0; j -= 2) {
            if (p.charAt(j + 1) == '*') dp[m][j] = true;
            else break;
        }
        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                boolean firstMatch = p.charAt(j) == '.' || s.charAt(i) == p.charAt(j);
                if (j + 1 < n && p.charAt(j + 1) == '*') {
                    dp[i][j] = dp[i][j + 2] || (firstMatch && dp[i + 1][j]);
                } else {
                    dp[i][j] = firstMatch && dp[i + 1][j + 1];
                }
            }
        }
        return dp[0][0];
    }
}`,
        python: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[m][n] = True
        for j in range(n - 2, -1, -2):
            if p[j + 1] == '*':
                dp[m][j] = True
            else:
                break
                
        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                first_match = p[j] in {s[i], '.'}
                if j + 1 < n and p[j + 1] == '*':
                    dp[i][j] = dp[i][j + 2] or (first_match and dp[i + 1][j])
                else:
                    dp[i][j] = first_match and dp[i + 1][j + 1]
        return dp[0][0]`,
        typescript: `function isMatch(s: string, p: string): boolean {
    const m = s.length, n = p.length;
    const dp: boolean[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
    dp[m][n] = true;
    for (let j = n - 2; j >= 0; j -= 2) {
        if (p[j + 1] === '*') dp[m][j] = true;
        else break;
    }
    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            const firstMatch = p[j] === '.' || s[i] === p[j];
            if (j + 1 < n && p[j + 1] === '*') {
                dp[i][j] = dp[i][j + 2] || (firstMatch && dp[i + 1][j]);
            } else {
                dp[i][j] = firstMatch && dp[i + 1][j + 1];
            }
        }
    }
    return dp[0][0];
};`
      }
    }
  },

  'merge-triplets-to-form-target-triplet': {
    statement: 'A triplet is an array of three integers. You are given a 2D integer array triplets, where triplets[i] = [ai, bi, ci] describes the ith triplet. You are also given an integer array target = [x, y, z] that describes the triplet you want to obtain. To obtain target, you may apply the following operation any number of times (possibly zero): Choose two indices i and j (i != j) and update triplets[j] to become [max(ai, aj), max(bi, bj), max(ci, cj)]. Return true if it is possible to obtain the target triplet [x, y, z] as an element of triplets, or false otherwise.',
    examples: [
      {
        input: 'triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]',
        output: 'true',
        explanation: 'Perform operation using first and third triplet: [max(2,1), max(5,7), max(3,5)] = [2,7,5] = target.'
      },
      {
        input: 'triplets = [[3,4,5],[4,5,6]], target = [3,2,5]',
        output: 'false',
        explanation: 'Impossible to obtain target.'
      }
    ],
    constraints: ['1 <= triplets.length <= 10^5', 'triplets[i].length == target.length == 3', '1 <= ai, bi, ci, x, y, z <= 1000'],
    optimalSolution: {
      title: 'Greedy Element Filtering',
      intuition: 'Any triplet that has ANY element strictly greater than the corresponding element in target can NEVER be used, because the max operation is non-decreasing. For all valid triplets (where a <= x, b <= y, c <= z), check if we can individually hit each of the 3 target values.',
      steps: [
        '1. Maintain boolean flags foundX = false, foundY = false, foundZ = false.',
        '2. For each triplet [a, b, c]:',
        '3. If a > target[0] || b > target[1] || c > target[2], skip it.',
        '4. If a == target[0] foundX = true; if b == target[1] foundY = true; if c == target[2] foundZ = true.',
        '5. Return foundX && foundY && foundZ.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool mergeTriplets(vector<vector<int>>& triplets, vector<int>& target) {
        bool f0 = false, f1 = false, f2 = false;
        for (const auto& t : triplets) {
            if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {
                if (t[0] == target[0]) f0 = true;
                if (t[1] == target[1]) f1 = true;
                if (t[2] == target[2]) f2 = true;
            }
        }
        return f0 && f1 && f2;
    }
};`,
        java: `class Solution {
    public boolean mergeTriplets(int[][] triplets, int[] target) {
        boolean f0 = false, f1 = false, f2 = false;
        for (int[] t : triplets) {
            if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {
                if (t[0] == target[0]) f0 = true;
                if (t[1] == target[1]) f1 = true;
                if (t[2] == target[2]) f2 = true;
            }
        }
        return f0 && f1 && f2;
    }
}`,
        python: `class Solution:
    def mergeTriplets(self, triplets: list[list[int]], target: list[int]) -> bool:
        found = [False, False, False]
        for a, b, c in triplets:
            if a <= target[0] and b <= target[1] and c <= target[2]:
                if a == target[0]: found[0] = True
                if b == target[1]: found[1] = True
                if c == target[2]: found[2] = True
        return all(found)`,
        typescript: `function mergeTriplets(triplets: number[][], target: number[]): boolean {
    let f0 = false, f1 = false, f2 = false;
    for (const [a, b, c] of triplets) {
        if (a <= target[0] && b <= target[1] && c <= target[2]) {
            if (a === target[0]) f0 = true;
            if (b === target[1]) f1 = true;
            if (c === target[2]) f2 = true;
        }
    }
    return f0 && f1 && f2;
};`
      }
    }
  },

  'partition-labels': {
    statement: 'You are given a string s. We want to partition the string into as many parts as possible so that each letter appears in at most one part. Note that the partition is done so that after concatenating all the parts in order, the resultant string should be s. Return a list of integers representing the size of these parts.',
    examples: [
      {
        input: 's = "ababcbacadefegdehijhklij"',
        output: '[9,7,8]',
        explanation: 'The partition is "ababcbaca", "defegde", "hijhklij". Each letter appears in at most one part. A partition like "ababcbacadefegde", "hijhklij" is invalid, because it splits s into less parts.'
      },
      {
        input: 's = "eccbbbbdec"',
        output: '[10]',
        explanation: 'The partition is "eccbbbbdec".'
      }
    ],
    constraints: ['1 <= s.length <= 500', 's consists of lowercase English letters.'],
    optimalSolution: {
      title: 'Greedy Two Pointers with Last Occurrence Map',
      intuition: 'Record the last index of each character in s. Traverse s, continuously expanding the required partition end to max(end, last[s[i]]). When i reaches end, a valid partition boundary is found! Record the partition size and reset the start pointer.',
      steps: [
        '1. Build last occurrence array last[26] where last[s[i] - \'a\'] = i.',
        '2. Initialize start = 0, end = 0.',
        '3. For i from 0 to s.length - 1:',
        '4. end = max(end, last[s[i] - \'a\']).',
        '5. If i == end: add (end - start + 1) to result, start = i + 1.',
        '6. Return result array.'
      ],
      timeComplexity: 'O(N) 2 passes over s',
      spaceComplexity: 'O(1) 26 characters',
      code: {
        cpp: `class Solution {
public:
    vector<int> partitionLabels(string s) {
        int last[26] = {};
        for (int i = 0; i < s.size(); i++) last[s[i] - 'a'] = i;
        vector<int> res;
        int start = 0, end = 0;
        for (int i = 0; i < s.size(); i++) {
            end = max(end, last[s[i] - 'a']);
            if (i == end) {
                res.push_back(end - start + 1);
                start = i + 1;
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    public List<Integer> partitionLabels(String s) {
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        List<Integer> res = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) {
                res.add(end - start + 1);
                start = i + 1;
            }
        }
        return res;
    }
}`,
        python: `class Solution:
    def partitionLabels(self, s: str) -> list[int]:
        last = {c: i for i, c in enumerate(s)}
        start, end = 0, 0
        res = []
        for i, c in enumerate(s):
            end = max(end, last[c])
            if i == end:
                res.append(end - start + 1)
                start = i + 1
        return res`,
        typescript: `function partitionLabels(s: string): number[] {
    const last = new Map<string, number>();
    for (let i = 0; i < s.length; i++) last.set(s[i], i);
    const res: number[] = [];
    let start = 0, end = 0;
    for (let i = 0; i < s.length; i++) {
        end = Math.max(end, last.get(s[i])!);
        if (i === end) {
            res.push(end - start + 1);
            start = i + 1;
        }
    }
    return res;
};`
      }
    }
  },

  'meeting-rooms-ii': {
    statement: 'Given an array of meeting time intervals intervals where intervals[i] = [starti, endi], return the minimum number of conference rooms required.',
    examples: [
      {
        input: 'intervals = [[0,30],[5,10],[15,20]]',
        output: '2',
        explanation: 'Room 1: [0, 30]\nRoom 2: [5, 10], [15, 20]\nTotal rooms = 2.'
      },
      {
        input: 'intervals = [[7,10],[2,4]]',
        output: '1',
        explanation: 'No overlapping intervals, 1 room suffices.'
      }
    ],
    constraints: ['1 <= intervals.length <= 10^4', '0 <= starti < endi <= 10^6'],
    optimalSolution: {
      title: 'Min-Heap or Chronological Two Pointers',
      intuition: 'Separate start and end times into two sorted arrays. When a meeting starts before the earliest ending meeting finishes, we must allocate a new room. Otherwise, a room freed up, so advance the end pointer.',
      steps: [
        '1. Extract start times and end times into separate arrays starts and ends.',
        '2. Sort both arrays in ascending order.',
        '3. Use two pointers s = 0, e = 0 and tracks rooms = 0.',
        '4. While s < intervals.length: if starts[s] < ends[e], rooms++, s++; else e++, s++.',
        '5. Return rooms.'
      ],
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        int n = intervals.size();
        vector<int> starts(n), ends(n);
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        sort(starts.begin(), starts.end());
        sort(ends.begin(), ends.end());
        int rooms = 0, e = 0;
        for (int s = 0; s < n; s++) {
            if (starts[s] < ends[e]) rooms++;
            else e++;
        }
        return rooms;
    }
};`,
        java: `class Solution {
    public int minMeetingRooms(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int rooms = 0, e = 0;
        for (int s = 0; s < n; s++) {
            if (starts[s] < ends[e]) rooms++;
            else e++;
        }
        return rooms;
    }
}`,
        python: `class Solution:
    def minMeetingRooms(self, intervals: list[list[int]]) -> int:
        starts = sorted(i[0] for i in intervals)
        ends = sorted(i[1] for i in intervals)
        rooms, e = 0, 0
        for s in starts:
            if s < ends[e]:
                rooms += 1
            else:
                e += 1
        return rooms`,
        typescript: `function minMeetingRooms(intervals: number[][]): number {
    const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
    const ends = intervals.map(i => i[1]).sort((a, b) => a - b);
    let rooms = 0, e = 0;
    for (let s = 0; s < intervals.length; s++) {
        if (starts[s] < ends[e]) rooms++;
        else e++;
    }
    return rooms;
};`
      }
    }
  },

  'minimum-interval-to-include-each-query': {
    statement: 'You are given a 2D integer array intervals, where intervals[i] = [lefti, righti] describes the ith interval starting at lefti and ending at righti (inclusive). The size of an interval is defined as the number of integers it contains, or more formally righti - lefti + 1. You are also given an integer array queries. The answer to the jth query is the size of the smallest interval i such that lefti <= queries[j] <= righti. If no such interval exists, the answer is -1. Return an array ans containing the answers to the queries.',
    examples: [
      {
        input: 'intervals = [[1,4],[2,4],[3,6],[4,4]], queries = [2,3,4,5]',
        output: '[3,3,1,4]',
        explanation: 'Query 2: interval [2,4] has size 3.\nQuery 3: interval [2,4] has size 3.\nQuery 4: interval [4,4] has size 1.\nQuery 5: interval [3,6] has size 4.'
      },
      {
        input: 'intervals = [[2,3],[2,5],[1,8],[20,25]], queries = [2,19,5,22]',
        output: '[2,-1,4,6]'
      }
    ],
    constraints: ['1 <= intervals.length <= 10^5', '1 <= queries.length <= 10^5', 'intervals[i].length == 2', '1 <= lefti <= righti <= 10^7', '1 <= queries[j] <= 10^7'],
    optimalSolution: {
      title: 'Offline Queries with Min-Heap (Sweep-line)',
      intuition: 'Sort both intervals and queries. As query q advances, add all intervals with left <= q into a min-heap ordered by interval length (right - left + 1). Evict intervals from the heap whose right < q. The top of the heap is the smallest valid interval covering q.',
      steps: [
        '1. Sort intervals by left start time.',
        '2. Sort queries with their original indices: sortedQueries = sorted(zip(queries, range(Q))).',
        '3. Min-heap stores pairs (size, right).',
        '4. For each (q, idx): push intervals with left <= q into heap; pop expired intervals where right < q.',
        '5. Record heap.top().size into res[idx] (or -1 if heap empty).'
      ],
      timeComplexity: 'O(N log N + Q log Q)',
      spaceComplexity: 'O(N + Q)',
      code: {
        cpp: `class Solution {
public:
    vector<int> minInterval(vector<vector<int>>& intervals, vector<int>& queries) {
        sort(intervals.begin(), intervals.end());
        int q = queries.size();
        vector<pair<int, int>> sortedQ(q);
        for (int i = 0; i < q; i++) sortedQ[i] = {queries[i], i};
        sort(sortedQ.begin(), sortedQ.end());
        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
        vector<int> res(q, -1);
        int i = 0, n = intervals.size();
        for (const auto& [query, origIdx] : sortedQ) {
            while (i < n && intervals[i][0] <= query) {
                pq.push({intervals[i][1] - intervals[i][0] + 1, intervals[i][1]});
                i++;
            }
            while (!pq.empty() && pq.top().second < query) pq.pop();
            if (!pq.empty()) res[origIdx] = pq.top().first;
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[] minInterval(int[][] intervals, int[] queries) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
        int q = queries.length;
        int[][] sortedQ = new int[q][2];
        for (int i = 0; i < q; i++) { sortedQ[i][0] = queries[i]; sortedQ[i][1] = i; }
        Arrays.sort(sortedQ, (a, b) -> a[0] - b[0]);
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        int[] res = new int[q];
        Arrays.fill(res, -1);
        int i = 0, n = intervals.length;
        for (int[] query : sortedQ) {
            int qVal = query[0], idx = query[1];
            while (i < n && intervals[i][0] <= qVal) {
                pq.add(new int[]{intervals[i][1] - intervals[i][0] + 1, intervals[i][1]});
                i++;
            }
            while (!pq.isEmpty() && pq.peek()[1] < qVal) pq.poll();
            if (!pq.isEmpty()) res[idx] = pq.peek()[0];
        }
        return res;
    }
}`,
        python: `import heapq

class Solution:
    def minInterval(self, intervals: list[list[int]], queries: list[int]) -> list[int]:
        intervals.sort()
        sorted_q = sorted((q, i) for i, q in enumerate(queries))
        pq = []
        res = [-1] * len(queries)
        i = 0
        for q, idx in sorted_q:
            while i < len(intervals) and intervals[i][0] <= q:
                l, r = intervals[i]
                heapq.heappush(pq, (r - l + 1, r))
                i += 1
            while pq and pq[0][1] < q:
                heapq.heappop(pq)
            if pq:
                res[idx] = pq[0][0]
        return res`,
        typescript: `function minInterval(intervals: number[][], queries: number[]): number[] {
    intervals.sort((a, b) => a[0] - b[0]);
    const sortedQ = queries.map((q, i) => [q, i]).sort((a, b) => a[0] - b[0]);
    const res = new Array(queries.length).fill(-1);
    let i = 0;
    // Simple priority queue or sorted array simulation for TS
    const list: [number, number][] = [];
    for (const [q, idx] of sortedQ) {
        while (i < intervals.length && intervals[i][0] <= q) {
            const size = intervals[i][1] - intervals[i][0] + 1;
            list.push([size, intervals[i][1]]);
            i++;
        }
        let minSize = -1;
        for (let j = 0; j < list.length; j++) {
            if (list[j][1] >= q) {
                if (minSize === -1 || list[j][0] < minSize) minSize = list[j][0];
            }
        }
        res[idx] = minSize;
    }
    return res;
};`
      }
    }
  },

  'happy-number': {
    statement: 'Write an algorithm to determine if a number n is happy. A happy number is a number defined by the following process:\n- Starting with any positive integer, replace the number by the sum of the squares of its digits.\n- Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.\n- Those numbers for which this process ends in 1 are happy.\nReturn true if n is a happy number, and false otherwise.',
    examples: [
      {
        input: 'n = 19',
        output: 'true',
        explanation: '1^2 + 9^2 = 82\n8^2 + 2^2 = 68\n6^2 + 8^2 = 100\n1^2 + 0^2 + 0^2 = 1'
      },
      {
        input: 'n = 2',
        output: 'false',
        explanation: '2 enters a cycle and never reaches 1.'
      }
    ],
    constraints: ['1 <= n <= 2^31 - 1'],
    optimalSolution: {
      title: 'Floyd\'s Cycle-Finding Algorithm (Tortoise and Hare)',
      intuition: 'The sequence of sum of squares either reaches 1 or falls into an infinite cycle. This is identical to detecting a cycle in a linked list! Use slow and fast pointers: slow computes 1 step, fast computes 2 steps. If fast reaches 1, n is happy; if slow == fast != 1, a cycle is detected.',
      steps: [
        '1. Define helper getNext(num) that sums square of digits.',
        '2. Initialize slow = n, fast = getNext(n).',
        '3. While fast != 1 and slow != fast: slow = getNext(slow); fast = getNext(getNext(fast)).',
        '4. Return fast == 1.'
      ],
      timeComplexity: 'O(log N)',
      spaceComplexity: 'O(1) auxiliary space',
      code: {
        cpp: `class Solution {
    int getNext(int n) {
        int sum = 0;
        while (n > 0) {
            int d = n % 10;
            sum += d * d;
            n /= 10;
        }
        return sum;
    }
public:
    bool isHappy(int n) {
        int slow = n, fast = getNext(n);
        while (fast != 1 && slow != fast) {
            slow = getNext(slow);
            fast = getNext(getNext(fast));
        }
        return fast == 1;
    }
};`,
        java: `class Solution {
    private int getNext(int n) {
        int sum = 0;
        while (n > 0) {
            int d = n % 10;
            sum += d * d;
            n /= 10;
        }
        return sum;
    }
    public boolean isHappy(int n) {
        int slow = n, fast = getNext(n);
        while (fast != 1 && slow != fast) {
            slow = getNext(slow);
            fast = getNext(getNext(fast));
        }
        return fast == 1;
    }
}`,
        python: `class Solution:
    def isHappy(self, n: int) -> bool:
        def get_next(num):
            total = 0
            while num > 0:
                d = num % 10
                total += d * d
                num //= 10
            return total
            
        slow = n
        fast = get_next(n)
        while fast != 1 and slow != fast:
            slow = get_next(slow)
            fast = get_next(get_next(fast))
        return fast == 1`,
        typescript: `function isHappy(n: number): boolean {
    const getNext = (num: number): number => {
        let sum = 0;
        while (num > 0) {
            const d = num % 10;
            sum += d * d;
            num = Math.floor(num / 10);
        }
        return sum;
    };
    let slow = n, fast = getNext(n);
    while (fast !== 1 && slow !== fast) {
        slow = getNext(slow);
        fast = getNext(getNext(fast));
    }
    return fast === 1;
};`
      }
    }
  },

  'detect-squares': {
    statement: 'You are given a stream of points on the X-Y plane. Design an algorithm that:\n- Adds new points from the stream into a data structure. Duplicate points are allowed and should be treated as different points.\n- Given a query point, counts the number of ways to choose three points from the data structure such that the three points and the query point form an axis-aligned square with positive area.\nImplement the DetectSquares class:\n- DetectSquares() Initializes the object.\n- void add(int[] point) Adds point = [x, y] to the data structure.\n- int count(int[] point) Counts ways to form axis-aligned squares with positive area.',
    examples: [
      {
        input: '["DetectSquares", "add", "add", "add", "count", "count", "add", "count"]\n[[], [[3, 10]], [[11, 2]], [[3, 2]], [[11, 10]], [[14, 8]], [[11, 2]], [[11, 10]]]',
        output: '[null, null, null, null, 1, 0, null, 2]',
        explanation: 'DetectSquares detectSquares = new DetectSquares();\ndetectSquares.add([3, 10]);\ndetectSquares.add([11, 2]);\ndetectSquares.add([3, 2]);\ndetectSquares.count([11, 10]); // returns 1\ndetectSquares.count([14, 8]);  // returns 0\ndetectSquares.add([11, 2]);    // adding duplicate point\ndetectSquares.count([11, 10]); // returns 2'
      }
    ],
    constraints: ['point.length == 2', '0 <= x, y <= 1000', 'At most 3000 calls in total will be made to add and count.'],
    optimalSolution: {
      title: 'Diagonal Point Search with Frequency Map',
      intuition: 'Store points in a frequency map or 2D count array. For a query point (qx, qy), iterate over all existing diagonal points (px, py) such that |qx - px| == |qy - py| > 0. The other two square corners are uniquely determined: (qx, py) and (px, qy). Multiply the counts of the three corners.',
      steps: [
        '1. Maintain pointsCount[1001][1001] and a list of unique points.',
        '2. add(point): increment pointsCount[x][y] and add to points list.',
        '3. count([qx, qy]): iterate over all stored points (px, py).',
        '4. If |qx - px| == |qy - py| and |qx - px| > 0:',
        '5. Total ways += pointsCount[qx][py] * pointsCount[px][qy].',
        '6. Return total ways.'
      ],
      timeComplexity: 'add: O(1), count: O(P) where P is number of unique points stored',
      spaceComplexity: 'O(P) or O(1001 x 1001)',
      code: {
        cpp: `class DetectSquares {
    int counts[1001][1001] = {};
    vector<pair<int, int>> pts;
public:
    DetectSquares() {}
    void add(vector<int> point) {
        counts[point[0]][point[1]]++;
        pts.push_back({point[0], point[1]});
    }
    int count(vector<int> point) {
        int qx = point[0], qy = point[1];
        int ans = 0;
        for (const auto& [px, py] : pts) {
            if (abs(qx - px) == abs(qy - py) && qx != px) {
                ans += counts[qx][py] * counts[px][qy];
            }
        }
        return ans;
    }
};`,
        java: `class DetectSquares {
    private int[][] counts = new int[1001][1001];
    private List<int[]> pts = new ArrayList<>();
    public DetectSquares() {}
    public void add(int[] point) {
        counts[point[0]][point[1]]++;
        pts.add(point);
    }
    public int count(int[] point) {
        int qx = point[0], qy = point[1];
        int ans = 0;
        for (int[] p : pts) {
            int px = p[0], py = p[1];
            if (Math.abs(qx - px) == Math.abs(qy - py) && qx != px) {
                ans += counts[qx][py] * counts[px][qy];
            }
        }
        return ans;
    }
}`,
        python: `import collections

class DetectSquares:
    def __init__(self):
        self.counts = collections.defaultdict(int)
        self.pts = []

    def add(self, point: list[int]) -> None:
        self.counts[tuple(point)] += 1
        self.pts.append(point)

    def count(self, point: list[int]) -> int:
        qx, qy = point
        ans = 0
        for px, py in self.pts:
            if abs(qx - px) == abs(qy - py) and qx != px:
                ans += self.counts[(qx, py)] * self.counts[(px, qy)]
        return ans`,
        typescript: `class DetectSquares {
    private counts = new Map<string, number>();
    private pts: [number, number][] = [];
    add(point: number[]): void {
        const key = \`\${point[0]},\${point[1]}\`;
        this.counts.set(key, (this.counts.get(key) || 0) + 1);
        this.pts.push([point[0], point[1]]);
    }
    count(point: number[]): number {
        const [qx, qy] = point;
        let ans = 0;
        for (const [px, py] of this.pts) {
            if (Math.abs(qx - px) === Math.abs(qy - py) && qx !== px) {
                const c1 = this.counts.get(\`\${qx},\${py}\`) || 0;
                const c2 = this.counts.get(\`\${px},\${qy}\`) || 0;
                ans += c1 * c2;
            }
        }
        return ans;
    }
};`
      }
    }
  },

  'reverse-bits': {
    statement: 'Reverse bits of a given 32 bits unsigned integer.',
    examples: [
      {
        input: 'n = 00000010100101000001111010011100',
        output: '964176192 (00111001011110000010100101000000)',
        explanation: 'The input binary string reversed represents 964176192 in base-10.'
      }
    ],
    constraints: ['The input must be a binary string of length 32.'],
    optimalSolution: {
      title: 'Bit Manipulation with Bitwise Shift',
      intuition: 'Iterate through all 32 bit positions. In each iteration, left-shift the result by 1 and OR it with the lowest bit of n (n & 1), then right-shift n by 1.',
      steps: [
        '1. Initialize result = 0.',
        '2. Loop 32 times: result = (result << 1) | (n & 1); n >>= 1.',
        '3. Return result as unsigned 32-bit integer.'
      ],
      timeComplexity: 'O(1) exactly 32 operations',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        uint32_t res = 0;
        for (int i = 0; i < 32; i++) {
            res = (res << 1) | (n & 1);
            n >>= 1;
        }
        return res;
    }
};`,
        java: `public class Solution {
    public int reverseBits(int n) {
        int res = 0;
        for (int i = 0; i < 32; i++) {
            res = (res << 1) | (n & 1);
            n >>>= 1;
        }
        return res;
    }
}`,
        python: `class Solution:
    def reverseBits(self, n: int) -> int:
        res = 0
        for _ in range(32):
            res = (res << 1) | (n & 1)
            n >>= 1
        return res`,
        typescript: `function reverseBits(n: number): number {
    let res = 0;
    for (let i = 0; i < 32; i++) {
        res = (res * 2) + (n & 1);
        n = Math.floor(n / 2);
    }
    return res;
};`
      }
    }
  },

  'length-of-last-word': {
    statement: 'Given a string s consisting of words and spaces, return the length of the last word in the string. A word is a maximal substring consisting of non-space characters only.',
    examples: [
      {
        input: 's = "Hello World"',
        output: '5',
        explanation: 'The last word is "World" with length 5.'
      },
      {
        input: 's = "   fly me   to   the moon  "',
        output: '4',
        explanation: 'The last word is "moon" with length 4.'
      },
      {
        input: 's = "luffy is still joyboy"',
        output: '6',
        explanation: 'The last word is "joyboy" with length 6.'
      }
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of only English letters and spaces \' \'.', 'There will be at least one word in s.'],
    optimalSolution: {
      title: 'Backward Scan',
      intuition: 'Scan backwards from the end of the string. Skip any trailing whitespace, then count characters until the next space or the start of the string.',
      steps: [
        '1. Set i = s.length - 1 and length = 0.',
        '2. Skip trailing spaces: while i >= 0 and s[i] == \' \': i--.',
        '3. Count word characters: while i >= 0 and s[i] != \' \': length++, i--.',
        '4. Return length.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLastWord(string s) {
        int i = s.size() - 1, len = 0;
        while (i >= 0 && s[i] == ' ') i--;
        while (i >= 0 && s[i] != ' ') { len++; i--; }
        return len;
    }
};`,
        java: `class Solution {
    public int lengthOfLastWord(String s) {
        int i = s.length() - 1, len = 0;
        while (i >= 0 && s.charAt(i) == ' ') i--;
        while (i >= 0 && s.charAt(i) != ' ') { len++; i--; }
        return len;
    }
}`,
        python: `class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        return len(s.rstrip().split()[-1])`,
        typescript: `function lengthOfLastWord(s: string): number {
    const trimmed = s.trimEnd();
    return trimmed.length - trimmed.lastIndexOf(' ') - 1;
};`
      }
    }
  },

  'minimum-size-subarray-sum': {
    statement: 'Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.',
    examples: [
      {
        input: 'target = 7, nums = [2,3,1,2,4,3]',
        output: '2',
        explanation: 'The subarray [4,3] has the minimal length under the problem constraints.'
      },
      {
        input: 'target = 4, nums = [1,4,4]',
        output: '1',
        explanation: 'Subarray [4] has length 1 >= target.'
      },
      {
        input: 'target = 11, nums = [1,1,1,1,1,1,1,1]',
        output: '0',
        explanation: 'No subarray sum reaches 11.'
      }
    ],
    constraints: ['1 <= target <= 10^9', '1 <= nums.length <= 10^5', '1 <= nums[i] <= 10^4'],
    optimalSolution: {
      title: 'Sliding Window / Two Pointers',
      intuition: 'Maintain a running sum in a sliding window [left, right]. Expand right pointer adding nums[right]. Whenever sum >= target, update the minimum window length minLen = min(minLen, right - left + 1) and contract left pointer by subtracting nums[left] until sum < target.',
      steps: [
        '1. Initialize left = 0, sum = 0, minLen = infinity.',
        '2. For right from 0 to nums.length - 1: sum += nums[right].',
        '3. While sum >= target: minLen = min(minLen, right - left + 1); sum -= nums[left++];',
        '4. Return minLen == infinity ? 0 : minLen.'
      ],
      timeComplexity: 'O(N) each element added and removed at most once',
      spaceComplexity: 'O(1) auxiliary space',
      code: {
        cpp: `class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int left = 0, sum = 0, minLen = 1e9;
        for (int right = 0; right < nums.size(); right++) {
            sum += nums[right];
            while (sum >= target) {
                minLen = min(minLen, right - left + 1);
                sum -= nums[left++];
            }
        }
        return minLen == 1e9 ? 0 : minLen;
    }
};`,
        java: `class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];
            while (sum >= target) {
                minLen = Math.min(minLen, right - left + 1);
                sum -= nums[left++];
            }
        }
        return minLen == Integer.MAX_VALUE ? 0 : minLen;
    }
}`,
        python: `class Solution:
    def minSubArrayLen(self, target: int, nums: list[int]) -> int:
        left, total, min_len = 0, 0, float('inf')
        for right in range(len(nums)):
            total += nums[right]
            while total >= target:
                min_len = min(min_len, right - left + 1)
                total -= nums[left]
                left += 1
        return 0 if min_len == float('inf') else min_len`,
        typescript: `function minSubArrayLen(target: number, nums: number[]): number {
    let left = 0, sum = 0, minLen = Infinity;
    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];
        while (sum >= target) {
            minLen = Math.min(minLen, right - left + 1);
            sum -= nums[left++];
        }
    }
    return minLen === Infinity ? 0 : minLen;
};`
      }
    }
  },

  'simplify-path': {
    statement: 'Given an absolute path for a Unix-style file system, which begins with a slash \'/\', transform this path into its simplified canonical path. In a Unix-style file system, a period \'.\' refers to the current directory, a double period \'..\' refers to the directory up a level, and any multiple consecutive slashes (i.e. \'//\') are treated as a single slash \'/\'. Return the simplified canonical path.',
    examples: [
      {
        input: 'path = "/home/"',
        output: '"/home"',
        explanation: 'Note that there is no trailing slash after the last directory name.'
      },
      {
        input: 'path = "/../"',
        output: '"/"',
        explanation: 'Going one level up from the root directory is a no-op, as the root level is the highest level you can go.'
      },
      {
        input: 'path = "/home//foo/"',
        output: '"/home/foo"',
        explanation: 'In the canonical path, multiple consecutive slashes are replaced by a single one.'
      }
    ],
    constraints: ['1 <= path.length <= 3000', 'path consists of English letters, digits, period \'.\', slash \'/\' or \'_\'.', 'path is a valid absolute Unix path.'],
    optimalSolution: {
      title: 'Stack Simulation with Delimiter Split',
      intuition: 'Split the path by \'/\'. Each token is evaluated:\n- Empty or \'.\': ignore (current directory / multiple slashes).\n- \'..\': pop from stack if stack is not empty (move up a level).\n- Any other directory name: push onto stack.\nFinally, join stack items with \'/\' prefixed by a single leading \'/\'.',
      steps: [
        '1. Split path by \'/\' into directory tokens.',
        '2. Initialize stack of directory names.',
        '3. For each token: if token == ".." && !stack.empty(), pop; else if token != "" && token != ".", push.',
        '4. Join elements with \'/\' preceded by \'/\'. If stack empty, return "/".'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    string simplifyPath(string path) {
        stringstream ss(path);
        string part;
        vector<string> st;
        while (getline(ss, part, '/')) {
            if (part == "" || part == ".") continue;
            if (part == "..") {
                if (!st.empty()) st.pop_back();
            } else {
                st.push_back(part);
            }
        }
        string res = "";
        for (const string& s : st) res += "/" + s;
        return res.empty() ? "/" : res;
    }
};`,
        java: `class Solution {
    public String simplifyPath(String path) {
        Deque<String> st = new ArrayDeque<>();
        for (String part : path.split("/")) {
            if (part.isEmpty() || part.equals(".")) continue;
            if (part.equals("..")) {
                if (!st.isEmpty()) st.pollLast();
            } else {
                st.addLast(part);
            }
        }
        return "/" + String.join("/", st);
    }
}`,
        python: `class Solution:
    def simplifyPath(self, path: str) -> str:
        st = []
        for part in path.split('/'):
            if part in {'', '.'}:
                continue
            if part == '..':
                if st:
                    st.pop()
            else:
                st.append(part)
        return '/' + '/'.join(st)`,
        typescript: `function simplifyPath(path: string): string {
    const st: string[] = [];
    for (const part of path.split('/')) {
        if (!part || part === '.') continue;
        if (part === '..') {
            if (st.length > 0) st.pop();
        } else {
            st.push(part);
        }
    }
    return '/' + st.join('/');
};`
      }
    }
  },

  'minimum-depth-of-binary-tree': {
    statement: 'Given a binary tree, find its minimum depth. The minimum depth is the number of nodes along the shortest path from the root node down to the nearest leaf node. Note: A leaf is a node with no children.',
    examples: [
      {
        input: 'root = [3,9,20,null,null,15,7]',
        output: '2',
        explanation: 'The shortest path is 3 -> 9 with depth 2.'
      },
      {
        input: 'root = [2,null,3,null,4,null,5,null,6]',
        output: '5',
        explanation: 'Path to leaf is 2 -> 3 -> 4 -> 5 -> 6 with depth 5.'
      }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^5].', '-1000 <= Node.val <= 1000'],
    optimalSolution: {
      title: 'Breadth-First Search (Level-Order Traversal)',
      intuition: 'BFS traverses the tree level by level. The first leaf node encountered (left == null && right == null) is guaranteed to be at the minimum depth!',
      steps: [
        '1. If root is null, return 0.',
        '2. Initialize queue with (root, depth = 1).',
        '3. Pop node: if node.left == null && node.right == null, return depth immediately.',
        '4. Push non-null children with depth + 1.',
        '5. Return depth.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    int minDepth(TreeNode* root) {
        if (!root) return 0;
        queue<pair<TreeNode*, int>> q;
        q.push({root, 1});
        while (!q.empty()) {
            auto [node, depth] = q.front(); q.pop();
            if (!node->left && !node->right) return depth;
            if (node->left) q.push({node->left, depth + 1});
            if (node->right) q.push({node->right, depth + 1});
        }
        return 0;
    }
};`,
        java: `class Solution {
    public int minDepth(TreeNode root) {
        if (root == null) return 0;
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        int depth = 1;
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                TreeNode cur = q.poll();
                if (cur.left == null && cur.right == null) return depth;
                if (cur.left != null) q.add(cur.left);
                if (cur.right != null) q.add(cur.right);
            }
            depth++;
        }
        return depth;
    }
}`,
        python: `from collections import deque

class Solution:
    def minDepth(self, root: TreeNode) -> int:
        if not root:
            return 0
        q = deque([(root, 1)])
        while q:
            node, depth = q.popleft()
            if not node.left and not node.right:
                return depth
            if node.left:
                q.append((node.left, depth + 1))
            if node.right:
                q.append((node.right, depth + 1))
        return 0`,
        typescript: `function minDepth(root: TreeNode | null): number {
    if (!root) return 0;
    const q: [TreeNode, number][] = [[root, 1]];
    let head = 0;
    while (head < q.length) {
        const [node, depth] = q[head++];
        if (!node.left && !node.right) return depth;
        if (node.left) q.push([node.left, depth + 1]);
        if (node.right) q.push([node.right, depth + 1]);
    }
    return 0;
};`
      }
    }
  },

  'convert-sorted-array-to-binary-search-tree': {
    statement: 'Given an integer array nums where the elements are sorted in ascending order, convert it to a height-balanced binary search tree. A height-balanced binary tree is a binary tree in which the depth of the two subtrees of every node never differs by more than one.',
    examples: [
      {
        input: 'nums = [-10,-3,0,5,9]',
        output: '[0,-3,9,-10,null,5]',
        explanation: '[0,-10,5,null,-3,null,9] is also accepted.'
      },
      {
        input: 'nums = [1,3]',
        output: '[3,1]',
        explanation: '[1,null,3] and [3,1] are both height-balanced BSTs.'
      }
    ],
    constraints: ['1 <= nums.length <= 10^4', '-10^4 <= nums[i] <= 10^4', 'nums is sorted in a strictly increasing order.'],
    optimalSolution: {
      title: 'Divide and Conquer (Middle Element as Subtree Root)',
      intuition: 'Since nums is sorted, picking the middle element nums[mid] as the root guarantees that approximately half the elements go into the left subtree and half into the right subtree. Recursively build left subtree from nums[0..mid-1] and right subtree from nums[mid+1..end].',
      steps: [
        '1. Define recursive build(left, right).',
        '2. Base case: if left > right, return null.',
        '3. mid = left + (right - left) / 2.',
        '4. root = new TreeNode(nums[mid]).',
        '5. root.left = build(left, mid - 1); root.right = build(mid + 1, right).',
        '6. Return root.'
      ],
      timeComplexity: 'O(N) visits each element once',
      spaceComplexity: 'O(log N) recursion stack',
      code: {
        cpp: `class Solution {
    TreeNode* build(const vector<int>& nums, int l, int r) {
        if (l > r) return nullptr;
        int mid = l + (r - l) / 2;
        TreeNode* root = new TreeNode(nums[mid]);
        root->left = build(nums, l, mid - 1);
        root->right = build(nums, mid + 1, r);
        return root;
    }
public:
    TreeNode* sortedArrayToBST(vector<int>& nums) {
        return build(nums, 0, nums.size() - 1);
    }
};`,
        java: `class Solution {
    public TreeNode sortedArrayToBST(int[] nums) {
        return build(nums, 0, nums.length - 1);
    }
    private TreeNode build(int[] nums, int l, int r) {
        if (l > r) return null;
        int mid = l + (r - l) / 2;
        TreeNode root = new TreeNode(nums[mid]);
        root.left = build(nums, l, mid - 1);
        root.right = build(nums, mid + 1, r);
        return root;
    }
}`,
        python: `class Solution:
    def sortedArrayToBST(self, nums: list[int]) -> TreeNode:
        def build(l, r):
            if l > r:
                return None
            mid = (l + r) // 2
            root = TreeNode(nums[mid])
            root.left = build(l, mid - 1)
            root.right = build(mid + 1, r)
            return root
        return build(0, len(nums) - 1)`,
        typescript: `function sortedArrayToBST(nums: number[]): TreeNode | null {
    const build = (l: number, r: number): TreeNode | null => {
        if (l > r) return null;
        const mid = Math.floor((l + r) / 2);
        const root = new TreeNode(nums[mid]);
        root.left = build(l, mid - 1);
        root.right = build(mid + 1, r);
        return root;
    };
    return build(0, nums.length - 1);
};`
      }
    }
  }
};
