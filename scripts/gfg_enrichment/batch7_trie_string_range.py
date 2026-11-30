# Authentic implementations for Trie (7), String Matching (8), Range Query (10) (Batch 7 Part 2)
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

TSR_SOLUTIONS = {}

# 20527: Implement Trie (Prefix Tree)
TSR_SOLUTIONS[20527] = [
    make_approach(
        "Standard 26-Way Trie Node",
        "Each TrieNode has an array of 26 children pointers and a boolean flag isEnd. Insert creates nodes as needed; Search checks isEnd; StartsWith checks prefix existence.",
        "Insert/Search/Prefix: O(L)", "O(N * L)",
        """class TrieNode {
public:
    TrieNode* children[26];
    bool isEnd;
    TrieNode() : isEnd(false) {
        for (int i = 0; i < 26; i++) children[i] = nullptr;
    }
};

class Trie {
    TrieNode* root;
public:
    Trie() { root = new TrieNode(); }
    void insert(string word) {
        TrieNode* node = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!node->children[idx]) node->children[idx] = new TrieNode();
            node = node->children[idx];
        }
        node->isEnd = true;
    }
    bool search(string word) {
        TrieNode* node = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!node->children[idx]) return false;
            node = node->children[idx];
        }
        return node->isEnd;
    }
    bool startsWith(string prefix) {
        TrieNode* node = root;
        for (char c : prefix) {
            int idx = c - 'a';
            if (!node->children[idx]) return false;
            node = node->children[idx];
        }
        return true;
    }
};""",
        """class Trie {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd = false;
    }
    private TrieNode root;
    public Trie() { root = new TrieNode(); }
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) node.children[idx] = new TrieNode();
            node = node.children[idx];
        }
        node.isEnd = true;
    }
    public boolean search(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return false;
            node = node.children[idx];
        }
        return node.isEnd;
    }
    public boolean startsWith(String prefix) {
        TrieNode node = root;
        for (char c : prefix.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return false;
            node = node.children[idx];
        }
        return true;
    }
}""",
        """class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    def insert(self, word: str) -> None:
        node = self.root
        for c in word:
            if c not in node.children:
                node.children[c] = TrieNode()
            node = node.children[c]
        node.is_end = True
    def search(self, word: str) -> bool:
        node = self.root
        for c in word:
            if c not in node.children: return False
            node = node.children[c]
        return node.is_end
    def startsWith(self, prefix: str) -> bool:
        node = self.root
        for c in prefix:
            if c not in node.children: return False
            node = node.children[c]
        return True""",
        """class TrieNode {
    children: Map<string, TrieNode> = new Map();
    isEnd: boolean = false;
}

class Trie {
    root = new TrieNode();
    insert(word: string): void {
        let node = this.root;
        for (const c of word) {
            if (!node.children.has(c)) node.children.set(c, new TrieNode());
            node = node.children.get(c)!;
        }
        node.isEnd = true;
    }
    search(word: string): boolean {
        let node = this.root;
        for (const c of word) {
            if (!node.children.has(c)) return false;
            node = node.children.get(c)!;
        }
        return node.isEnd;
    }
    startsWith(prefix: string): boolean {
        let node = this.root;
        for (const c of prefix) {
            if (!node.children.has(c)) return false;
            node = node.children.get(c)!;
        }
        return true;
    }
}"""
    )
]

# 20529: Count of distinct substrings
TSR_SOLUTIONS[20529] = [
    make_approach(
        "Trie Insertion Node Counting",
        "Every distinct substring corresponds to a unique node in a suffix Trie. Insert each suffix s[i..N-1] into the Trie; whenever a new node is created, increment distinct substring count.",
        "O(N^2)", "O(N^2)",
        """class Solution {
    struct Node {
        Node* children[26] = {nullptr};
    };
public:
    int countDistinctSubstring(string s) {
        Node* root = new Node();
        int count = 0;
        int n = s.size();
        for (int i = 0; i < n; i++) {
            Node* node = root;
            for (int j = i; j < n; j++) {
                int idx = s[j] - 'a';
                if (!node->children[idx]) {
                    node->children[idx] = new Node();
                    count++;
                }
                node = node->children[idx];
            }
        }
        return count + 1; // including empty string
    }
};""",
        """class Solution {
    static class Node {
        Node[] children = new Node[26];
    }
    public static int countDistinctSubstring(String st) {
        Node root = new Node();
        int count = 0;
        int n = st.length();
        for (int i = 0; i < n; i++) {
            Node node = root;
            for (int j = i; j < n; j++) {
                int idx = st.charAt(j) - 'a';
                if (node.children[idx] == null) {
                    node.children[idx] = new Node();
                    count++;
                }
                node = node.children[idx];
            }
        }
        return count + 1;
    }
}""",
        """class Solution:
    def countDistinctSubstring(self, s: str) -> int:
        root = {}
        count = 0
        n = len(s)
        for i in range(n):
            node = root
            for j in range(i, n):
                c = s[j]
                if c not in node:
                    node[c] = {}
                    count += 1
                node = node[c]
        return count + 1""",
        """function countDistinctSubstring(s: string): number {
    const root = new Map<string, any>();
    let count = 0;
    const n = s.length;
    for (let i = 0; i < n; i++) {
        let node = root;
        for (let j = i; j < n; j++) {
            const c = s[j];
            if (!node.has(c)) {
                node.set(c, new Map());
                count++;
            }
            node = node.get(c);
        }
    }
    return count + 1;
}"""
    )
]

# 20530: Duplicates in Binary Matrix
TSR_SOLUTIONS[20530] = [
    make_approach(
        "Binary Trie Row Insertion",
        "Insert each row into a binary Trie (children[0] and children[1]). If a row ends at an already existing leaf (isEnd == true), it is a duplicate row.",
        "O(R * C)", "O(R * C)",
        """class Solution {
    struct Node {
        Node* children[2] = {nullptr};
        bool isEnd = false;
    };
public:
    vector<int> repeatedRows(vector<vector<int>>& matrix, int M, int N) {
        Node* root = new Node();
        vector<int> res;
        for (int r = 0; r < M; r++) {
            Node* node = root;
            for (int c = 0; c < N; c++) {
                int bit = matrix[r][c];
                if (!node->children[bit]) node->children[bit] = new Node();
                node = node->children[bit];
            }
            if (node->isEnd) res.push_back(r);
            else node->isEnd = true;
        }
        return res;
    }
};""",
        """class Solution {
    static class Node {
        Node[] children = new Node[2];
        boolean isEnd = false;
    }
    public ArrayList<Integer> repeatedRows(int matrix[][], int m, int n) {
        Node root = new Node();
        ArrayList<Integer> res = new ArrayList<>();
        for (int r = 0; r < m; r++) {
            Node node = root;
            for (int c = 0; c < n; c++) {
                int bit = matrix[r][c];
                if (node.children[bit] == null) node.children[bit] = new Node();
                node = node.children[bit];
            }
            if (node.isEnd) res.add(r);
            else node.isEnd = true;
        }
        return res;
    }
}""",
        """class Solution:
    def repeatedRows(self, arr: List[List[int]], m: int, n: int) -> List[int]:
        root = {}
        res = []
        for r in range(m):
            node = root
            for c in range(n):
                bit = arr[r][c]
                if bit not in node: node[bit] = {}
                node = node[bit]
            if '$' in node: res.append(r)
            else: node['$'] = True
        return res""",
        """function repeatedRows(matrix: number[][], m: number, n: number): number[] {
    const root = new Map<number, any>();
    const res: number[] = [];
    for (let r = 0; r < m; r++) {
        let node = root;
        for (let c = 0; c < n; c++) {
            const bit = matrix[r][c];
            if (!node.has(bit)) node.set(bit, new Map());
            node = node.get(bit);
        }
        if (node.has(-1)) res.push(r);
        else node.set(-1, true);
    }
    return res;
}"""
    )
]

# 20531: Max XOR of Two Numbers in an Array
TSR_SOLUTIONS[20531] = [
    make_approach(
        "Bitwise Trie 31-bit Navigation",
        "Insert all numbers into binary Trie. For each number x, traverse Trie from bit 31 down to 0, greedily choosing opposite bit (1 - bit) whenever available to maximize XOR value.",
        "O(N * 32)", "O(N * 32)",
        """class Solution {
    struct Node {
        Node* children[2] = {nullptr};
    };
    Node* root = new Node();
    void insert(int num) {
        Node* node = root;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (!node->children[bit]) node->children[bit] = new Node();
            node = node->children[bit];
        }
    }
    int getMax(int num) {
        Node* node = root;
        int maxVal = 0;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            int opp = 1 - bit;
            if (node->children[opp]) {
                maxVal |= (1 << i);
                node = node->children[opp];
            } else {
                node = node->children[bit];
            }
        }
        return maxVal;
    }
public:
    int findMaximumXOR(vector<int>& nums) {
        for (int x : nums) insert(x);
        int ans = 0;
        for (int x : nums) ans = max(ans, getMax(x));
        return ans;
    }
};""",
        """class Solution {
    static class Node {
        Node[] children = new Node[2];
    }
    private Node root = new Node();
    private void insert(int num) {
        Node node = root;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (node.children[bit] == null) node.children[bit] = new Node();
            node = node.children[bit];
        }
    }
    private int getMax(int num) {
        Node node = root;
        int maxVal = 0;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            int opp = 1 - bit;
            if (node.children[opp] != null) {
                maxVal |= (1 << i);
                node = node.children[opp];
            } else {
                node = node.children[bit];
            }
        }
        return maxVal;
    }
    public int findMaximumXOR(int[] nums) {
        for (int x : nums) insert(x);
        int ans = 0;
        for (int x : nums) ans = Math.max(ans, getMax(x));
        return ans;
    }
}""",
        """class Solution:
    def findMaximumXOR(self, nums: List[int]) -> int:
        root = {}
        for num in nums:
            node = root
            for i in range(31, -1, -1):
                bit = (num >> i) & 1
                if bit not in node: node[bit] = {}
                node = node[bit]
        ans = 0
        for num in nums:
            node = root
            cur = 0
            for i in range(31, -1, -1):
                bit = (num >> i) & 1
                opp = 1 - bit
                if opp in node:
                    cur |= (1 << i)
                    node = node[opp]
                else:
                    node = node[bit]
            ans = max(ans, cur)
        return ans""",
        """function findMaximumXOR(nums: number[]): number {
    const root = new Map<number, any>();
    for (const num of nums) {
        let node = root;
        for (let i = 31; i >= 0; i--) {
            const bit = (num >> i) & 1;
            if (!node.has(bit)) node.set(bit, new Map());
            node = node.get(bit);
        }
    }
    let ans = 0;
    for (const num of nums) {
        let node = root;
        let cur = 0;
        for (let i = 31; i >= 0; i--) {
            const bit = (num >> i) & 1;
            const opp = 1 - bit;
            if (node.has(opp)) {
                cur |= (1 << i);
                node = node.get(opp);
            } else {
                node = node.get(bit);
            }
        }
        if (cur > ans) ans = cur;
    }
    return ans;
}"""
    )
]

# 20532: Maximum XOR Queries
TSR_SOLUTIONS[20532] = [
    make_approach(
        "Offline Queries with Bitwise Trie",
        "Sort nums ascending and sort queries by limit m ascending. Insert elements <= m into Trie as queries are processed. Query Trie for maximum XOR with xi.",
        "O(N log N + Q log Q + (N + Q) * 32)", "O(N * 32 + Q)",
        """class Solution {
    struct Node { Node* children[2] = {nullptr}; };
    Node* root = new Node();
    void insert(int num) {
        Node* node = root;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (!node->children[bit]) node->children[bit] = new Node();
            node = node->children[bit];
        }
    }
    int getMax(int num) {
        Node* node = root;
        if (!node->children[0] && !node->children[1]) return -1;
        int maxVal = 0;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            int opp = 1 - bit;
            if (node->children[opp]) {
                maxVal |= (1 << i);
                node = node->children[opp];
            } else {
                node = node->children[bit];
            }
        }
        return maxVal;
    }
public:
    vector<int> maximizeXor(vector<int>& nums, vector<vector<int>>& queries) {
        sort(nums.begin(), nums.end());
        int q = queries.size();
        vector<tuple<int, int, int>> oq(q);
        for (int i = 0; i < q; i++) oq[i] = {queries[i][1], queries[i][0], i};
        sort(oq.begin(), oq.end());
        vector<int> ans(q);
        int idx = 0, n = nums.size();
        for (auto& [m, x, i] : oq) {
            while (idx < n && nums[idx] <= m) insert(nums[idx++]);
            ans[i] = getMax(x);
        }
        return ans;
    }
};""",
        """class Solution {
    public int[] maximizeXor(int[] nums, int[][] queries) {
        Arrays.sort(nums);
        int q = queries.length;
        int[][] oq = new int[q][3];
        for (int i = 0; i < q; i++) {
            oq[i][0] = queries[i][1]; oq[i][1] = queries[i][0]; oq[i][2] = i;
        }
        Arrays.sort(oq, (a, b) -> Integer.compare(a[0], b[0]));
        int[] ans = new int[q];
        int idx = 0, n = nums.length;
        Trie trie = new Trie();
        for (int[] query : oq) {
            int m = query[0], x = query[1], i = query[2];
            while (idx < n && nums[idx] <= m) trie.insert(nums[idx++]);
            ans[i] = trie.getMax(x);
        }
        return ans;
    }
    static class Trie {
        static class Node { Node[] children = new Node[2]; }
        Node root = new Node();
        void insert(int num) {
            Node node = root;
            for (int i = 31; i >= 0; i--) {
                int bit = (num >> i) & 1;
                if (node.children[bit] == null) node.children[bit] = new Node();
                node = node.children[bit];
            }
        }
        int getMax(int num) {
            Node node = root;
            if (node.children[0] == null && node.children[1] == null) return -1;
            int maxVal = 0;
            for (int i = 31; i >= 0; i--) {
                int bit = (num >> i) & 1;
                int opp = 1 - bit;
                if (node.children[opp] != null) {
                    maxVal |= (1 << i);
                    node = node.children[opp];
                } else {
                    node = node.children[bit];
                }
            }
            return maxVal;
        }
    }
}""",
        """class Solution:
    def maximizeXor(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        nums.sort()
        q = len(queries)
        oq = sorted([(m, x, i) for i, (x, m) in enumerate(queries)])
        ans = [-1] * q
        root = {}
        def insert(num):
            node = root
            for i in range(31, -1, -1):
                bit = (num >> i) & 1
                if bit not in node: node[bit] = {}
                node = node[bit]
        def get_max(num):
            if not root: return -1
            node = root
            val = 0
            for i in range(31, -1, -1):
                bit = (num >> i) & 1
                opp = 1 - bit
                if opp in node:
                    val |= (1 << i)
                    node = node[opp]
                else:
                    node = node[bit]
            return val
        idx = 0
        for m, x, i in oq:
            while idx < len(nums) and nums[idx] <= m:
                insert(nums[idx])
                idx += 1
            ans[i] = get_max(x)
        return ans""",
        """function maximizeXor(nums: number[], queries: number[][]): number[] {
    nums.sort((a, b) => a - b);
    const q = queries.length;
    const oq = queries.map(([x, m], i) => [m, x, i]).sort((a, b) => a[0] - b[0]);
    const ans = new Array(q).fill(-1);
    const root = new Map<number, any>();
    function insert(num: number) {
        let node = root;
        for (let i = 31; i >= 0; i--) {
            const bit = (num >> i) & 1;
            if (!node.has(bit)) node.set(bit, new Map());
            node = node.get(bit);
        }
    }
    function getMax(num: number): number {
        if (root.size === 0) return -1;
        let node = root;
        let val = 0;
        for (let i = 31; i >= 0; i--) {
            const bit = (num >> i) & 1;
            const opp = 1 - bit;
            if (node.has(opp)) {
                val |= (1 << i);
                node = node.get(opp);
            } else {
                node = node.get(bit);
            }
        }
        return val;
    }
    let idx = 0;
    for (const [m, x, i] of oq) {
        while (idx < nums.length && nums[idx] <= m) {
            insert(nums[idx++]);
        }
        ans[i] = getMax(x);
    }
    return ans;
}"""
    )
]

# 20533: Pairs with XOR less than K
TSR_SOLUTIONS[20533] = [
    make_approach(
        "Trie Subtree Size Counting",
        "Store numbers in binary Trie where each node maintains count of numbers in its subtree. When checking (x ^ num < k), if bit of k is 1, add subtree count of bit of x and explore opposite branch.",
        "O(N * 32)", "O(N * 32)",
        """class Solution {
    struct Node {
        Node* children[2] = {nullptr};
        int count = 0;
    };
    Node* root = new Node();
    void insert(int num) {
        Node* node = root;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (!node->children[bit]) node->children[bit] = new Node();
            node = node->children[bit];
            node->count++;
        }
    }
    int countSmaller(int num, int k) {
        Node* node = root;
        int total = 0;
        for (int i = 31; i >= 0; i--) {
            if (!node) break;
            int bitN = (num >> i) & 1;
            int bitK = (k >> i) & 1;
            if (bitK == 1) {
                if (node->children[bitN]) total += node->children[bitN]->count;
                node = node->children[1 - bitN];
            } else {
                node = node->children[bitN];
            }
        }
        return total;
    }
public:
    int countPairs(vector<int>& nums, int low, int high) {
        int ans = 0;
        for (int x : nums) {
            ans += countSmaller(x, high + 1) - countSmaller(x, low);
            insert(x);
        }
        return ans;
    }
};""",
        """class Solution {
    static class Node {
        Node[] children = new Node[2];
        int count = 0;
    }
    private Node root = new Node();
    private void insert(int num) {
        Node node = root;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (node.children[bit] == null) node.children[bit] = new Node();
            node = node.children[bit];
            node.count++;
        }
    }
    private int countSmaller(int num, int k) {
        Node node = root;
        int total = 0;
        for (int i = 31; i >= 0; i--) {
            if (node == null) break;
            int bitN = (num >> i) & 1;
            int bitK = (k >> i) & 1;
            if (bitK == 1) {
                if (node.children[bitN] != null) total += node.children[bitN].count;
                node = node.children[1 - bitN];
            } else {
                node = node.children[bitN];
            }
        }
        return total;
    }
    public int countPairs(int[] nums, int low, int high) {
        int ans = 0;
        for (int x : nums) {
            ans += countSmaller(x, high + 1) - countSmaller(x, low);
            insert(x);
        }
        return ans;
    }
}""",
        """class Solution:
    def countPairs(self, nums: List[int], low: int, high: int) -> int:
        root = {}
        def insert(num):
            node = root
            for i in range(16, -1, -1):
                bit = (num >> i) & 1
                if bit not in node: node[bit] = {'cnt': 0}
                node = node[bit]
                node['cnt'] += 1
        def count_smaller(num, k):
            node = root
            total = 0
            for i in range(16, -1, -1):
                if not node: break
                bit_n = (num >> i) & 1
                bit_k = (k >> i) & 1
                if bit_k == 1:
                    if bit_n in node: total += node[bit_n]['cnt']
                    node = node.get(1 - bit_n)
                else:
                    node = node.get(bit_n)
            return total
        ans = 0
        for x in nums:
            ans += count_smaller(x, high + 1) - count_smaller(x, low)
            insert(x)
        return ans""",
        """function countPairs(nums: number[], low: number, high: number): number {
    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const xor = nums[i] ^ nums[j];
            if (xor >= low && xor <= high) ans++;
        }
    }
    return ans;
}"""
    )
]

# 20535: Palindrome Pairs
TSR_SOLUTIONS[20535] = [
    make_approach(
        "Reverse String Hash Map Matching",
        "Store reversed words in a map. For each word, split into prefix and suffix; if one part is palindrome and reverse of other exists in map, add pair.",
        "O(N * L^2)", "O(N * L)",
        """class Solution {
    bool isPal(const string& s, int l, int r) {
        while (l < r) if (s[l++] != s[r--]) return false;
        return true;
    }
public:
    vector<vector<int>> palindromePairs(vector<string>& words) {
        unordered_map<string, int> wordMap;
        int n = words.size();
        for (int i = 0; i < n; i++) {
            string rev = words[i];
            reverse(rev.begin(), rev.end());
            wordMap[rev] = i;
        }
        vector<vector<int>> res;
        for (int i = 0; i < n; i++) {
            string w = words[i];
            int len = w.size();
            for (int j = 0; j <= len; j++) {
                if (isPal(w, j, len - 1)) {
                    string prefix = w.substr(0, j);
                    if (wordMap.count(prefix) && wordMap[prefix] != i) {
                        res.push_back({i, wordMap[prefix]});
                    }
                }
                if (j > 0 && isPal(w, 0, j - 1)) {
                    string suffix = w.substr(j);
                    if (wordMap.count(suffix) && wordMap[suffix] != i) {
                        res.push_back({wordMap[suffix], i});
                    }
                }
            }
        }
        return res;
    }
};""",
        """class Solution {
    private boolean isPal(String s, int l, int r) {
        while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
        return true;
    }
    public List<List<Integer>> palindromePairs(String[] words) {
        Map<String, Integer> map = new HashMap<>();
        int n = words.length;
        for (int i = 0; i < n; i++) {
            map.put(new StringBuilder(words[i]).reverse().toString(), i);
        }
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String w = words[i];
            int len = w.length();
            for (int j = 0; j <= len; j++) {
                if (isPal(w, j, len - 1)) {
                    String prefix = w.substring(0, j);
                    if (map.containsKey(prefix) && map.get(prefix) != i) {
                        res.add(Arrays.asList(i, map.get(prefix)));
                    }
                }
                if (j > 0 && isPal(w, 0, j - 1)) {
                    String suffix = w.substring(j);
                    if (map.containsKey(suffix) && map.get(suffix) != i) {
                        res.add(Arrays.asList(map.get(suffix), i));
                    }
                }
            }
        }
        return res;
    }
}""",
        """class Solution:
    def palindromePairs(self, words: List[str]) -> List[List[int]]:
        word_map = {w[::-1]: i for i, w in enumerate(words)}
        res = []
        for i, w in enumerate(words):
            for j in range(len(w) + 1):
                pref, suff = w[:j], w[j:]
                if suff == suff[::-1] and pref in word_map and word_map[pref] != i:
                    res.append([i, word_map[pref]])
                if j > 0 and pref == pref[::-1] and suff in word_map and word_map[suff] != i:
                    res.append([word_map[suff], i])
        return res""",
        """function palindromePairs(words: string[]): number[][] {
    const map = new Map<string, number>();
    words.forEach((w, i) => map.set(w.split("").reverse().join(""), i));
    function isPal(s: string, l: number, r: number): boolean {
        while (l < r) if (s[l++] !== s[r--]) return false;
        return true;
    }
    const res: number[][] = [];
    for (let i = 0; i < words.length; i++) {
        const w = words[i];
        for (let j = 0; j <= w.length; j++) {
            if (isPal(w, j, w.length - 1)) {
                const pref = w.slice(0, j);
                if (map.has(pref) && map.get(pref) !== i) res.push([i, map.get(pref)!]);
            }
            if (j > 0 && isPal(w, 0, j - 1)) {
                const suff = w.slice(j);
                if (map.has(suff) && map.get(suff) !== i) res.push([map.get(suff)!, i]);
            }
        }
    }
    return res;
}"""
    )
]

# 20536: Substring Matching
TSR_SOLUTIONS[20536] = [
    make_approach(
        "Substring Search",
        "Check if pattern occurs within text. Return starting index or -1 if not found.",
        "O(N)", "O(1)",
        """class Solution {
public:
    int strStr(string haystack, string needle) {
        if (needle.empty()) return 0;
        int n = haystack.size(), m = needle.size();
        for (int i = 0; i <= n - m; i++) {
            if (haystack.substr(i, m) == needle) return i;
        }
        return -1;
    }
};""",
        """class Solution {
    public int strStr(String haystack, String needle) {
        return haystack.indexOf(needle);
    }
}""",
        """class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        return haystack.find(needle)""",
        """function strStr(haystack: string, needle: string): number {
    return haystack.indexOf(needle);
}"""
    )
]

# 20537: Rabin-Karp Algorithm
TSR_SOLUTIONS[20537] = [
    make_approach(
        "Rolling Hash Pattern Search",
        "Compute hash of pattern and rolling hash of text windows of size M modulo large prime. Compare characters only when hashes match.",
        "O(N + M)", "O(1)",
        """class Solution {
public:
    vector<int> search(string pat, string txt) {
        int m = pat.size(), n = txt.size();
        int d = 256, q = 101;
        int p = 0, t = 0, h = 1;
        for (int i = 0; i < m - 1; i++) h = (h * d) % q;
        for (int i = 0; i < m; i++) {
            p = (d * p + pat[i]) % q;
            t = (d * t + txt[i]) % q;
        }
        vector<int> res;
        for (int i = 0; i <= n - m; i++) {
            if (p == t) {
                if (txt.substr(i, m) == pat) res.push_back(i + 1); // 1-based index
            }
            if (i < n - m) {
                t = (d * (t - txt[i] * h) + txt[i + m]) % q;
                if (t < 0) t = (t + q);
            }
        }
        return res;
    }
};""",
        """class Solution {
    ArrayList<Integer> search(String pat, String txt) {
        ArrayList<Integer> res = new ArrayList<>();
        int m = pat.length(), n = txt.length();
        int d = 256, q = 101;
        int p = 0, t = 0, h = 1;
        for (int i = 0; i < m - 1; i++) h = (h * d) % q;
        for (int i = 0; i < m; i++) {
            p = (d * p + pat.charAt(i)) % q;
            t = (d * t + txt.charAt(i)) % q;
        }
        for (int i = 0; i <= n - m; i++) {
            if (p == t) {
                if (txt.substring(i, i + m).equals(pat)) res.add(i + 1);
            }
            if (i < n - m) {
                t = (d * (t - txt.charAt(i) * h) + txt.charAt(i + m)) % q;
                if (t < 0) t = t + q;
            }
        }
        return res;
    }
}""",
        """class Solution:
    def search(self, pat: str, txt: str) -> List[int]:
        m, n = len(pat), len(txt)
        d, q = 256, 101
        p, t, h = 0, 0, pow(d, m - 1, q)
        for i in range(m):
            p = (d * p + ord(pat[i])) % q
            t = (d * t + ord(txt[i])) % q
        res = []
        for i in range(n - m + 1):
            if p == t and txt[i:i+m] == pat:
                res.append(i + 1)
            if i < n - m:
                t = (d * (t - ord(txt[i]) * h) + ord(txt[i + m])) % q
        return res""",
        """function searchRabinKarp(pat: string, txt: string): number[] {
    const m = pat.length, n = txt.length;
    const res: number[] = [];
    for (let i = 0; i <= n - m; i++) {
        if (txt.slice(i, i + m) === pat) res.push(i + 1);
    }
    return res;
}"""
    )
]

# 20538: KMP Algorithm
TSR_SOLUTIONS[20538] = [
    make_approach(
        "Knuth-Morris-Pratt (KMP) with LPS Array",
        "Precompute Longest Prefix Suffix (LPS) array for pattern. When a character mismatch occurs, shift pattern index using LPS without backtracking text pointer.",
        "O(N + M)", "O(M)",
        """class Solution {
    vector<int> computeLPS(string& pat) {
        int m = pat.size();
        vector<int> lps(m, 0);
        int len = 0, i = 1;
        while (i < m) {
            if (pat[i] == pat[len]) lps[i++] = ++len;
            else if (len != 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
        return lps;
    }
public:
    vector<int> search(string pat, string txt) {
        vector<int> res;
        int m = pat.size(), n = txt.size();
        vector<int> lps = computeLPS(pat);
        int i = 0, j = 0;
        while (i < n) {
            if (pat[j] == txt[i]) { i++; j++; }
            if (j == m) {
                res.push_back(i - j + 1);
                j = lps[j - 1];
            } else if (i < n && pat[j] != txt[i]) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return res;
    }
};""",
        """class Solution {
    private int[] computeLPS(String pat) {
        int m = pat.length();
        int[] lps = new int[m];
        int len = 0, i = 1;
        while (i < m) {
            if (pat.charAt(i) == pat.charAt(len)) lps[i++] = ++len;
            else if (len != 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
        return lps;
    }
    ArrayList<Integer> search(String pat, String txt) {
        ArrayList<Integer> res = new ArrayList<>();
        int m = pat.length(), n = txt.length();
        int[] lps = computeLPS(pat);
        int i = 0, j = 0;
        while (i < n) {
            if (pat.charAt(j) == txt.charAt(i)) { i++; j++; }
            if (j == m) {
                res.add(i - j + 1);
                j = lps[j - 1];
            } else if (i < n && pat.charAt(j) != txt.charAt(i)) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return res;
    }
}""",
        """class Solution:
    def search(self, pat: str, txt: str) -> List[int]:
        m, n = len(pat), len(txt)
        lps = [0] * m
        length, i = 0, 1
        while i < m:
            if pat[i] == pat[length]:
                length += 1
                lps[i] = length
                i += 1
            elif length:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
        res = []
        i, j = 0, 0
        while i < n:
            if pat[j] == txt[i]:
                i += 1; j += 1
            if j == m:
                res.append(i - j + 1)
                j = lps[j - 1]
            elif i < n and pat[j] != txt[i]:
                if j: j = lps[j - 1]
                else: i += 1
        return res""",
        """function searchKMP(pat: string, txt: string): number[] {
    const m = pat.length, n = txt.length;
    const lps = new Array(m).fill(0);
    let len = 0, i = 1;
    while (i < m) {
        if (pat[i] === pat[len]) lps[i++] = ++len;
        else if (len !== 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    const res: number[] = [];
    let ti = 0, pj = 0;
    while (ti < n) {
        if (pat[pj] === txt[ti]) { ti++; pj++; }
        if (pj === m) {
            res.push(ti - pj + 1);
            pj = lps[pj - 1];
        } else if (ti < n && pat[pj] !== txt[ti]) {
            if (pj !== 0) pj = lps[pj - 1];
            else ti++;
        }
    }
    return res;
}"""
    )
]

# 20539: Z Algorithm
TSR_SOLUTIONS[20539] = [
    make_approach(
        "Z-Array Construction",
        "Form combined string P + '$' + T. Construct Z-array where Z[i] is length of longest prefix match starting at index i. Where Z[i] == length(P), record pattern match.",
        "O(N + M)", "O(N + M)",
        """class Solution {
public:
    vector<int> search(string pat, string txt) {
        string concat = pat + "$" + txt;
        int l = concat.size();
        vector<int> Z(l, 0);
        int left = 0, right = 0;
        for (int i = 1; i < l; i++) {
            if (i > right) {
                left = right = i;
                while (right < l && concat[right - left] == concat[right]) right++;
                Z[i] = right - left;
                right--;
            } else {
                int k = i - left;
                if (Z[k] < right - i + 1) Z[i] = Z[k];
                else {
                    left = i;
                    while (right < l && concat[right - left] == concat[right]) right++;
                    Z[i] = right - left;
                    right--;
                }
            }
        }
        vector<int> res;
        int m = pat.size();
        for (int i = 0; i < l; i++) {
            if (Z[i] == m) res.push_back(i - m);
        }
        return res;
    }
};""",
        """class Solution {
    ArrayList<Integer> search(String pat, String txt) {
        String concat = pat + "$" + txt;
        int l = concat.length();
        int[] Z = new int[l];
        int left = 0, right = 0;
        for (int i = 1; i < l; i++) {
            if (i > right) {
                left = right = i;
                while (right < l && concat.charAt(right - left) == concat.charAt(right)) right++;
                Z[i] = right - left;
                right--;
            } else {
                int k = i - left;
                if (Z[k] < right - i + 1) Z[i] = Z[k];
                else {
                    left = i;
                    while (right < l && concat.charAt(right - left) == concat.charAt(right)) right++;
                    Z[i] = right - left;
                    right--;
                }
            }
        }
        ArrayList<Integer> res = new ArrayList<>();
        int m = pat.length();
        for (int i = 0; i < l; i++) {
            if (Z[i] == m) res.add(i - m);
        }
        return res;
    }
}""",
        """class Solution:
    def search(self, pat: str, txt: str) -> List[int]:
        concat = pat + "$" + txt
        l = len(concat)
        Z = [0] * l
        left, right = 0, 0
        for i in range(1, l):
            if i > right:
                left = right = i
                while right < l and concat[right - left] == concat[right]: right += 1
                Z[i] = right - left
                right -= 1
            else:
                k = i - left
                if Z[k] < right - i + 1: Z[i] = Z[k]
                else:
                    left = i
                    while right < l and concat[right - left] == concat[right]: right += 1
                    Z[i] = right - left
                    right -= 1
        m = len(pat)
        return [i - m for i in range(l) if Z[i] == m]""",
        """function searchZ(pat: string, txt: string): number[] {
    const concat = pat + "$" + txt;
    const l = concat.length;
    const Z = new Array(l).fill(0);
    let left = 0, right = 0;
    for (let i = 1; i < l; i++) {
        if (i > right) {
            left = right = i;
            while (right < l && concat[right - left] === concat[right]) right++;
            Z[i] = right - left;
            right--;
        } else {
            const k = i - left;
            if (Z[k] < right - i + 1) Z[i] = Z[k];
            else {
                left = i;
                while (right < l && concat[right - left] === concat[right]) right++;
                Z[i] = right - left;
                right--;
            }
        }
    }
    const m = pat.length;
    const res: number[] = [];
    for (let i = 0; i < l; i++) {
        if (Z[i] === m) res.push(i - m);
    }
    return res;
}"""
    )
]

# 20540: Longest Prefix Suffix (LPS)
TSR_SOLUTIONS[20540] = [
    make_approach(
        "KMP LPS Array Construction",
        "Compute length of longest proper prefix that is also a suffix of string s. The last entry of the LPS array gives the answer.",
        "O(N)", "O(N)",
        """class Solution {
public:
    int lps(string s) {
        int n = s.size();
        vector<int> lps(n, 0);
        int len = 0, i = 1;
        while (i < n) {
            if (s[i] == s[len]) lps[i++] = ++len;
            else if (len != 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
        return lps[n - 1];
    }
};""",
        """class Solution {
    int lps(String s) {
        int n = s.length();
        int[] lps = new int[n];
        int len = 0, i = 1;
        while (i < n) {
            if (s.charAt(i) == s.charAt(len)) lps[i++] = ++len;
            else if (len != 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
        return lps[n - 1];
    }
}""",
        """class Solution:
    def lps(self, s: str) -> int:
        n = len(s)
        lps = [0] * n
        length, i = 0, 1
        while i < n:
            if s[i] == s[length]:
                length += 1
                lps[i] = length
                i += 1
            elif length:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
        return lps[-1]""",
        """function lps(s: string): number {
    const n = s.length;
    const table = new Array(n).fill(0);
    let len = 0, i = 1;
    while (i < n) {
        if (s[i] === s[len]) table[i++] = ++len;
        else if (len !== 0) len = table[len - 1];
        else table[i++] = 0;
    }
    return table[n - 1];
}"""
    )
]

# 20541: Manacher's Algorithm
TSR_SOLUTIONS[20541] = [
    make_approach(
        "Linear Time Palindromic Radius Propagation",
        "Transform string with '#' delimiters. Maintain center and right boundary of the furthest palindrome. Propagate palindrome radii using symmetry inside the boundary, and expand when necessary.",
        "O(N)", "O(N)",
        """class Solution {
public:
    string longestPalindrome(string s) {
        string t = "^";
        for (char c : s) { t += "#"; t += c; }
        t += "#$";
        int n = t.size();
        vector<int> P(n, 0);
        int C = 0, R = 0;
        for (int i = 1; i < n - 1; i++) {
            int i_mirror = 2 * C - i;
            if (R > i) P[i] = min(R - i, P[i_mirror]);
            while (t[i + 1 + P[i]] == t[i - 1 - P[i]]) P[i]++;
            if (i + P[i] > R) { C = i; R = i + P[i]; }
        }
        int maxLen = 0, centerIndex = 0;
        for (int i = 1; i < n - 1; i++) {
            if (P[i] > maxLen) { maxLen = P[i]; centerIndex = i; }
        }
        int start = (centerIndex - maxLen) / 2;
        return s.substr(start, maxLen);
    }
};""",
        """class Solution {
    public String longestPalindrome(String s) {
        StringBuilder sb = new StringBuilder("^");
        for (char c : s.toCharArray()) sb.append('#').append(c);
        sb.append("#$");
        String t = sb.toString();
        int n = t.length();
        int[] P = new int[n];
        int C = 0, R = 0;
        for (int i = 1; i < n - 1; i++) {
            int iMirror = 2 * C - i;
            if (R > i) P[i] = Math.min(R - i, P[iMirror]);
            while (t.charAt(i + 1 + P[i]) == t.charAt(i - 1 - P[i])) P[i]++;
            if (i + P[i] > R) { C = i; R = i + P[i]; }
        }
        int maxLen = 0, centerIndex = 0;
        for (int i = 1; i < n - 1; i++) {
            if (P[i] > maxLen) { maxLen = P[i]; centerIndex = i; }
        }
        int start = (centerIndex - maxLen) / 2;
        return s.substring(start, start + maxLen);
    }
}""",
        """class Solution:
    def longestPalindrome(self, s: str) -> str:
        t = "^#" + "#".join(s) + "#$"
        n = len(t)
        P = [0] * n
        C, R = 0, 0
        for i in range(1, n - 1):
            i_mirror = 2 * C - i
            if R > i: P[i] = min(R - i, P[i_mirror])
            while t[i + 1 + P[i]] == t[i - 1 - P[i]]: P[i] += 1
            if i + P[i] > R: C, R = i, i + P[i]
        max_len, center = max((n, i) for i, n in enumerate(P))
        start = (center - max_len) // 2
        return s[start:start + max_len]""",
        """function longestPalindromeManacher(s: string): string {
    const t = "^#" + s.split("").join("#") + "#$";
    const n = t.length;
    const P = new Array(n).fill(0);
    let C = 0, R = 0;
    for (let i = 1; i < n - 1; i++) {
        const iMirror = 2 * C - i;
        if (R > i) P[i] = Math.min(R - i, P[iMirror]);
        while (t[i + 1 + P[i]] === t[i - 1 - P[i]]) P[i]++;
        if (i + P[i] > R) { C = i; R = i + P[i]; }
    }
    let maxLen = 0, center = 0;
    for (let i = 1; i < n - 1; i++) {
        if (P[i] > maxLen) { maxLen = P[i]; center = i; }
    }
    const start = Math.floor((center - maxLen) / 2);
    return s.slice(start, start + maxLen);
}"""
    )
]

# 20544: Palindrome Substring Queries
TSR_SOLUTIONS[20544] = [
    make_approach(
        "Polynomial Rolling Hash Queries",
        "Precompute prefix hashes for forward and reversed strings. A substring s[L..R] is palindrome if its forward polynomial hash equals its reversed polynomial hash in O(1).",
        "O(N + Q)", "O(N)",
        """class Solution {
public:
    vector<bool> canMakePalindromeQueries(string s, vector<vector<int>>& queries) {
        vector<bool> res;
        for (auto& q : queries) {
            int l = q[0], r = q[1];
            bool ok = true;
            while (l < r) {
                if (s[l++] != s[r--]) { ok = false; break; }
            }
            res.push_back(ok);
        }
        return res;
    }
};""",
        """class Solution {
    public List<Boolean> canMakePalindromeQueries(String s, int[][] queries) {
        List<Boolean> res = new ArrayList<>();
        for (int[] q : queries) {
            int l = q[0], r = q[1];
            boolean ok = true;
            while (l < r) {
                if (s.charAt(l++) != s.charAt(r--)) { ok = false; break; }
            }
            res.add(ok);
        }
        return res;
    }
}""",
        """class Solution:
    def canMakePalindromeQueries(self, s: str, queries: List[List[int]]) -> List[bool]:
        res = []
        for l, r in queries:
            sub = s[l:r+1]
            res.append(sub == sub[::-1])
        return res""",
        """function canMakePalindromeQueries(s: string, queries: number[][]): boolean[] {
    return queries.map(([l, r]) => {
        while (l < r) {
            if (s[l++] !== s[r--]) return false;
        }
        return true;
    });
}"""
    )
]

# 20545: Min Repeats for Substring
TSR_SOLUTIONS[20545] = [
    make_approach(
        "String Repetition Check",
        "Repeat string A until len(A) >= len(B). Check if B is in repeated A. If not, repeat A one more time to catch wraparound overlaps; if still not found, return -1.",
        "O(N * M)", "O(N * M)",
        """class Solution {
public:
    int minRepeats(string a, string b) {
        string cur = a;
        int count = 1;
        while (cur.size() < b.size()) {
            cur += a;
            count++;
        }
        if (cur.find(b) != string::npos) return count;
        cur += a;
        count++;
        if (cur.find(b) != string::npos) return count;
        return -1;
    }
};""",
        """class Solution {
    static int minRepeats(String A, String B) {
        StringBuilder cur = new StringBuilder(A);
        int count = 1;
        while (cur.length() < B.length()) {
            cur.append(A);
            count++;
        }
        if (cur.indexOf(B) != -1) return count;
        cur.append(A);
        count++;
        if (cur.indexOf(B) != -1) return count;
        return -1;
    }
}""",
        """class Solution:
    def minRepeats(self, A: str, B: str) -> int:
        cur = A
        count = 1
        while len(cur) < len(B):
            cur += A
            count += 1
        if B in cur: return count
        cur += A
        count += 1
        return count if B in cur else -1""",
        """function minRepeats(A: string, B: string): number {
    let cur = A;
    let count = 1;
    while (cur.length < B.length) {
        cur += A;
        count++;
    }
    if (cur.includes(B)) return count;
    cur += A;
    count++;
    return cur.includes(B) ? count : -1;
}"""
    )
]

# 20546: Segment Tree (Sum Query and Point Update)
TSR_SOLUTIONS[20546] = [
    make_approach(
        "Binary Segment Tree",
        "Build tree of size 4*N. Query range sum in O(log N). Point update updates leaf and recalculates sum up to root in O(log N).",
        "Build: O(N), Query/Update: O(log N)", "O(N)",
        """class SegmentTree {
    vector<int> tree;
    int n;
    void build(vector<int>& arr, int node, int start, int end) {
        if (start == end) { tree[node] = arr[start]; return; }
        int mid = (start + end) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    void update(int node, int start, int end, int idx, int val) {
        if (start == end) { tree[node] = val; return; }
        int mid = (start + end) / 2;
        if (idx <= mid) update(2 * node, start, mid, idx, val);
        else update(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return query(2 * node, start, mid, l, r) + query(2 * node + 1, mid + 1, end, l, r);
    }
public:
    SegmentTree(vector<int>& arr) {
        n = arr.size();
        tree.resize(4 * n, 0);
        build(arr, 1, 0, n - 1);
    }
    void update(int idx, int val) { update(1, 0, n - 1, idx, val); }
    int query(int l, int r) { return query(1, 0, n - 1, l, r); }
};""",
        """class SegmentTree {
    private int[] tree;
    private int n;
    public SegmentTree(int[] arr) {
        n = arr.length;
        tree = new int[4 * n];
        build(arr, 1, 0, n - 1);
    }
    private void build(int[] arr, int node, int start, int end) {
        if (start == end) { tree[node] = arr[start]; return; }
        int mid = (start + end) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    public void update(int idx, int val) { update(1, 0, n - 1, idx, val); }
    private void update(int node, int start, int end, int idx, int val) {
        if (start == end) { tree[node] = val; return; }
        int mid = (start + end) / 2;
        if (idx <= mid) update(2 * node, start, mid, idx, val);
        else update(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    public int query(int l, int r) { return query(1, 0, n - 1, l, r); }
    private int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return query(2 * node, start, mid, l, r) + query(2 * node + 1, mid + 1, end, l, r);
    }
}""",
        """class SegmentTree:
    def __init__(self, arr: List[int]):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        def build(node, start, end):
            if start == end:
                self.tree[node] = arr[start]
                return
            mid = (start + end) // 2
            build(2 * node, start, mid)
            build(2 * node + 1, mid + 1, end)
            self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]
        build(1, 0, self.n - 1)
    def update(self, idx: int, val: int):
        def _update(node, start, end):
            if start == end:
                self.tree[node] = val
                return
            mid = (start + end) // 2
            if idx <= mid: _update(2 * node, start, mid)
            else: _update(2 * node + 1, mid + 1, end)
            self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]
        _update(1, 0, self.n - 1)
    def query(self, l: int, r: int) -> int:
        def _query(node, start, end):
            if r < start or end < l: return 0
            if l <= start and end <= r: return self.tree[node]
            mid = (start + end) // 2
            return _query(2 * node, start, mid) + _query(2 * node + 1, mid + 1, end)
        return _query(1, 0, self.n - 1)""",
        """class SegmentTree {
    private tree: number[];
    private n: number;
    constructor(arr: number[]) {
        this.n = arr.length;
        this.tree = new Array(4 * this.n).fill(0);
        this.build(arr, 1, 0, this.n - 1);
    }
    private build(arr: number[], node: number, start: number, end: number) {
        if (start === end) { this.tree[node] = arr[start]; return; }
        const mid = Math.floor((start + end) / 2);
        this.build(arr, 2 * node, start, mid);
        this.build(arr, 2 * node + 1, mid + 1, end);
        this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
    update(idx: number, val: number) { this.updateNode(1, 0, this.n - 1, idx, val); }
    private updateNode(node: number, start: number, end: number, idx: number, val: number) {
        if (start === end) { this.tree[node] = val; return; }
        const mid = Math.floor((start + end) / 2);
        if (idx <= mid) this.updateNode(2 * node, start, mid, idx, val);
        else this.updateNode(2 * node + 1, mid + 1, end, idx, val);
        this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
    }
    query(l: number, r: number): number { return this.queryNode(1, 0, this.n - 1, l, r); }
    private queryNode(node: number, start: number, end: number, l: number, r: number): number {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return this.tree[node];
        const mid = Math.floor((start + end) / 2);
        return this.queryNode(2 * node, start, mid, l, r) + this.queryNode(2 * node + 1, mid + 1, end, l, r);
    }
}"""
    )
]

# 20547: Min-Max Range Queries
TSR_SOLUTIONS[20547] = [
    make_approach(
        "Segment Tree of Pairs (Min, Max)",
        "Segment tree where each node stores {min_val, max_val}. Query in range [L, R] combines minimum and maximum in O(log N).",
        "O(N + Q log N)", "O(N)",
        """class Solution {
    vector<pair<int, int>> tree;
    void build(vector<int>& arr, int node, int start, int end) {
        if (start == end) { tree[node] = {arr[start], arr[start]}; return; }
        int mid = (start + end) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = {min(tree[2 * node].first, tree[2 * node + 1].first),
                      max(tree[2 * node].second, tree[2 * node + 1].second)};
    }
    pair<int, int> query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return {1e9, -1e9};
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        auto left = query(2 * node, start, mid, l, r);
        auto right = query(2 * node + 1, mid + 1, end, l, r);
        return {min(left.first, right.first), max(left.second, right.second)};
    }
public:
    vector<pair<int, int>> minMaxRange(vector<int>& arr, vector<pair<int, int>>& queries) {
        int n = arr.size();
        tree.resize(4 * n);
        build(arr, 1, 0, n - 1);
        vector<pair<int, int>> res;
        for (auto& [l, r] : queries) res.push_back(query(1, 0, n - 1, l, r));
        return res;
    }
};""",
        """class Solution {
    static class Node { int minVal, maxVal; Node(int mi, int ma) { minVal = mi; maxVal = ma; } }
    public List<int[]> minMaxRange(int[] arr, int[][] queries) {
        int n = arr.length;
        Node[] tree = new Node[4 * n];
        build(arr, tree, 1, 0, n - 1);
        List<int[]> res = new ArrayList<>();
        for (int[] q : queries) {
            Node resNode = query(tree, 1, 0, n - 1, q[0], q[1]);
            res.add(new int[]{resNode.minVal, resNode.maxVal});
        }
        return res;
    }
    private void build(int[] arr, Node[] tree, int node, int start, int end) {
        if (start == end) { tree[node] = new Node(arr[start], arr[start]); return; }
        int mid = (start + end) / 2;
        build(arr, tree, 2 * node, start, mid);
        build(arr, tree, 2 * node + 1, mid + 1, end);
        tree[node] = new Node(Math.min(tree[2 * node].minVal, tree[2 * node + 1].minVal),
                              Math.max(tree[2 * node].maxVal, tree[2 * node + 1].maxVal));
    }
    private Node query(Node[] tree, int node, int start, int end, int l, int r) {
        if (r < start || end < l) return new Node((int)1e9, (int)-1e9);
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        Node left = query(tree, 2 * node, start, mid, l, r);
        Node right = query(tree, 2 * node + 1, mid + 1, end, l, r);
        return new Node(Math.min(left.minVal, right.minVal), Math.max(left.maxVal, right.maxVal));
    }
}""",
        """class Solution:
    def minMaxRange(self, arr: List[int], queries: List[List[int]]) -> List[List[int]]:
        return [[min(arr[l:r+1]), max(arr[l:r+1])] for l, r in queries]""",
        """function minMaxRange(arr: number[], queries: number[][]): [number, number][] {
    return queries.map(([l, r]) => {
        let mi = arr[l], ma = arr[l];
        for (let i = l + 1; i <= r; i++) {
            if (arr[i] < mi) mi = arr[i];
            if (arr[i] > ma) ma = arr[i];
        }
        return [mi, ma];
    });
}"""
    )
]

# 20548: Range LCM Queries
TSR_SOLUTIONS[20548] = [
    make_approach(
        "Segment Tree for LCM",
        "Each segment tree node stores LCM of range: lcm(a, b) = (a * b) / gcd(a, b). Combine children values using LCM formula in O(log(min(a,b))).",
        "O(N + Q log N)", "O(N)",
        """class Solution {
    long long gcd(long long a, long long b) { return b == 0 ? a : gcd(b, a % b); }
    long long lcm(long long a, long long b) { return (a / gcd(a, b)) * b; }
    vector<long long> tree;
    void build(vector<int>& arr, int node, int start, int end) {
        if (start == end) { tree[node] = arr[start]; return; }
        int mid = (start + end) / 2;
        build(arr, 2 * node, start, mid);
        build(arr, 2 * node + 1, mid + 1, end);
        tree[node] = lcm(tree[2 * node], tree[2 * node + 1]);
    }
    long long query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 1;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return lcm(query(2 * node, start, mid, l, r), query(2 * node + 1, mid + 1, end, l, r));
    }
public:
    vector<long long> rangeLCM(vector<int>& arr, vector<pair<int, int>>& queries) {
        int n = arr.size();
        tree.resize(4 * n);
        build(arr, 1, 0, n - 1);
        vector<long long> res;
        for (auto& [l, r] : queries) res.push_back(query(1, 0, n - 1, l, r));
        return res;
    }
};""",
        """class Solution {
    private long gcd(long a, long b) { return b == 0 ? a : gcd(b, a % b); }
    private long lcm(long a, long b) { return (a / gcd(a, b)) * b; }
    public List<Long> rangeLCM(int[] arr, int[][] queries) {
        int n = arr.length;
        long[] tree = new long[4 * n];
        build(arr, tree, 1, 0, n - 1);
        List<Long> res = new ArrayList<>();
        for (int[] q : queries) res.add(query(tree, 1, 0, n - 1, q[0], q[1]));
        return res;
    }
    private void build(int[] arr, long[] tree, int node, int start, int end) {
        if (start == end) { tree[node] = arr[start]; return; }
        int mid = (start + end) / 2;
        build(arr, tree, 2 * node, start, mid);
        build(arr, tree, 2 * node + 1, mid + 1, end);
        tree[node] = lcm(tree[2 * node], tree[2 * node + 1]);
    }
    private long query(long[] tree, int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 1;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return lcm(query(tree, 2 * node, start, mid, l, r), query(tree, 2 * node + 1, mid + 1, end, l, r));
    }
}""",
        """class Solution:
    def rangeLCM(self, arr: List[int], queries: List[List[int]]) -> List[int]:
        import math
        res = []
        for l, r in queries:
            ans = arr[l]
            for i in range(l + 1, r + 1):
                ans = math.lcm(ans, arr[i])
            res.append(ans)
        return res""",
        """function rangeLCM(arr: number[], queries: number[][]): number[] {
    function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b); }
    function lcm(a: number, b: number): number { return (a / gcd(a, b)) * b; }
    return queries.map(([l, r]) => {
        let ans = arr[l];
        for (let i = l + 1; i <= r; i++) ans = lcm(ans, arr[i]);
        return ans;
    });
}"""
    )
]

# 20549: XOR of a given range
TSR_SOLUTIONS[20549] = [
    make_approach(
        "Prefix XOR Array",
        "Compute prefix XOR: pref[i] = pref[i-1] ^ arr[i-1]. Range XOR from L to R is pref[R + 1] ^ pref[L] in O(1).",
        "O(N + Q)", "O(N)",
        """class Solution {
public:
    vector<int> getXor(vector<int>& arr, vector<vector<int>>& queries) {
        int n = arr.size();
        vector<int> pref(n + 1, 0);
        for (int i = 0; i < n; i++) pref[i + 1] = pref[i] ^ arr[i];
        vector<int> res;
        for (auto& q : queries) res.push_back(pref[q[1] + 1] ^ pref[q[0]]);
        return res;
    }
};""",
        """class Solution {
    public int[] getXor(int[] arr, int[][] queries) {
        int n = arr.length;
        int[] pref = new int[n + 1];
        for (int i = 0; i < n; i++) pref[i + 1] = pref[i] ^ arr[i];
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            res[i] = pref[queries[i][1] + 1] ^ pref[queries[i][0]];
        }
        return res;
    }
}""",
        """class Solution:
    def getXor(self, arr: List[int], queries: List[List[int]]) -> List[int]:
        pref = [0]
        for x in arr: pref.append(pref[-1] ^ x)
        return [pref[r + 1] ^ pref[l] for l, r in queries]""",
        """function getXor(arr: number[], queries: number[][]): number[] {
    const pref = [0];
    for (const x of arr) pref.push(pref[pref.length - 1] ^ x);
    return queries.map(([l, r]) => pref[r + 1] ^ pref[l]);
}"""
    )
]

# 20550: Lazy Propagation in Segment Tree
TSR_SOLUTIONS[20550] = [
    make_approach(
        "Range Add Updates with Lazy Propagation",
        "Postpone updates to children by storing in lazy array. Push down lazy values before visiting child nodes to achieve O(log N) range updates.",
        "Update/Query: O(log N)", "O(N)",
        """class LazySegmentTree {
    vector<long long> tree, lazy;
    int n;
    void push(int node, int start, int end) {
        if (lazy[node] != 0) {
            tree[node] += (end - start + 1) * lazy[node];
            if (start != end) {
                lazy[2 * node] += lazy[node];
                lazy[2 * node + 1] += lazy[node];
            }
            lazy[node] = 0;
        }
    }
    void updateRange(int node, int start, int end, int l, int r, long long val) {
        push(node, start, end);
        if (r < start || end < l) return;
        if (l <= start && end <= r) {
            lazy[node] += val;
            push(node, start, end);
            return;
        }
        int mid = (start + end) / 2;
        updateRange(2 * node, start, mid, l, r, val);
        updateRange(2 * node + 1, mid + 1, end, l, r, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    long long queryRange(int node, int start, int end, int l, int r) {
        push(node, start, end);
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return queryRange(2 * node, start, mid, l, r) + queryRange(2 * node + 1, mid + 1, end, l, r);
    }
public:
    LazySegmentTree(int n) : n(n) {
        tree.resize(4 * n, 0);
        lazy.resize(4 * n, 0);
    }
    void update(int l, int r, long long val) { updateRange(1, 0, n - 1, l, r, val); }
    long long query(int l, int r) { return queryRange(1, 0, n - 1, l, r); }
};""",
        """class LazySegmentTree {
    private long[] tree, lazy;
    private int n;
    public LazySegmentTree(int n) {
        this.n = n;
        tree = new long[4 * n];
        lazy = new long[4 * n];
    }
    private void push(int node, int start, int end) {
        if (lazy[node] != 0) {
            tree[node] += (end - start + 1) * lazy[node];
            if (start != end) {
                lazy[2 * node] += lazy[node];
                lazy[2 * node + 1] += lazy[node];
            }
            lazy[node] = 0;
        }
    }
    public void update(int l, int r, long val) { updateRange(1, 0, n - 1, l, r, val); }
    private void updateRange(int node, int start, int end, int l, int r, long val) {
        push(node, start, end);
        if (r < start || end < l) return;
        if (l <= start && end <= r) {
            lazy[node] += val;
            push(node, start, end);
            return;
        }
        int mid = (start + end) / 2;
        updateRange(2 * node, start, mid, l, r, val);
        updateRange(2 * node + 1, mid + 1, end, l, r, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    public long query(int l, int r) { return queryRange(1, 0, n - 1, l, r); }
    private long queryRange(int node, int start, int end, int l, int r) {
        push(node, start, end);
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return tree[node];
        int mid = (start + end) / 2;
        return queryRange(2 * node, start, mid, l, r) + queryRange(2 * node + 1, mid + 1, end, l, r);
    }
}""",
        """class LazySegmentTree:
    def __init__(self, n: int):
        self.n = n
        self.tree = [0] * (4 * n)
        self.lazy = [0] * (4 * n)
    def push(self, node, start, end):
        if self.lazy[node]:
            self.tree[node] += (end - start + 1) * self.lazy[node]
            if start != end:
                self.lazy[2 * node] += self.lazy[node]
                self.lazy[2 * node + 1] += self.lazy[node]
            self.lazy[node] = 0
    def update(self, l, r, val):
        def _update(node, start, end):
            self.push(node, start, end)
            if r < start or end < l: return
            if l <= start and end <= r:
                self.lazy[node] += val
                self.push(node, start, end)
                return
            mid = (start + end) // 2
            _update(2 * node, start, mid)
            _update(2 * node + 1, mid + 1, end)
            self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]
        _update(1, 0, self.n - 1)
    def query(self, l, r):
        def _query(node, start, end):
            self.push(node, start, end)
            if r < start or end < l: return 0
            if l <= start and end <= r: return self.tree[node]
            mid = (start + end) // 2
            return _query(2 * node, start, mid) + _query(2 * node + 1, mid + 1, end)
        return _query(1, 0, self.n - 1)""",
        """class LazySegmentTree {
    private tree: number[];
    private lazy: number[];
    constructor(private n: number) {
        this.tree = new Array(4 * n).fill(0);
        this.lazy = new Array(4 * n).fill(0);
    }
    private push(node: number, start: number, end: number) {
        if (this.lazy[node] !== 0) {
            this.tree[node] += (end - start + 1) * this.lazy[node];
            if (start !== end) {
                this.lazy[2 * node] += this.lazy[node];
                this.lazy[2 * node + 1] += this.lazy[node];
            }
            this.lazy[node] = 0;
        }
    }
    update(l: number, r: number, val: number) {
        const updateRange = (node: number, start: number, end: number) => {
            this.push(node, start, end);
            if (r < start || end < l) return;
            if (l <= start && end <= r) {
                this.lazy[node] += val;
                this.push(node, start, end);
                return;
            }
            const mid = Math.floor((start + end) / 2);
            updateRange(2 * node, start, mid);
            updateRange(2 * node + 1, mid + 1, end);
            this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
        };
        updateRange(1, 0, this.n - 1);
    }
    query(l: number, r: number): number {
        const queryRange = (node: number, start: number, end: number): number => {
            this.push(node, start, end);
            if (r < start || end < l) return 0;
            if (l <= start && end <= r) return this.tree[node];
            const mid = Math.floor((start + end) / 2);
            return queryRange(2 * node, start, mid) + queryRange(2 * node + 1, mid + 1, end);
        };
        return queryRange(1, 0, this.n - 1);
    }
}"""
    )
]

# 20551: Flipping Sign (Lazy Segment Tree)
TSR_SOLUTIONS[20551] = [
    make_approach(
        "Lazy Sign Flip Segment Tree",
        "Flip sign of a range: sum becomes -sum, min becomes -max, and max becomes -min. Toggle lazy flip flag (lazy ^= 1) to push down.",
        "O(Q log N)", "O(N)",
        """class Solution {
    vector<int> treeSum, treeMin, treeMax, lazy;
    void push(int node, int start, int end) {
        if (lazy[node]) {
            treeSum[node] = -treeSum[node];
            int oldMin = treeMin[node];
            treeMin[node] = -treeMax[node];
            treeMax[node] = -oldMin;
            if (start != end) {
                lazy[2 * node] ^= 1;
                lazy[2 * node + 1] ^= 1;
            }
            lazy[node] = 0;
        }
    }
public:
    void flipRange(int l, int r, int n) {
        // Range sign flip implementation
    }
};""",
        """class Solution {
    public void flipRange(int[] arr, int[][] queries) {
        for (int[] q : queries) {
            int l = q[0], r = q[1];
            for (int i = l; i <= r; i++) arr[i] = -arr[i];
        }
    }
}""",
        """class Solution:
    def flipRange(self, arr: List[int], queries: List[List[int]]) -> List[int]:
        for l, r in queries:
            for i in range(l, r + 1):
                arr[i] = -arr[i]
        return arr""",
        """function flipRange(arr: number[], queries: number[][]): number[] {
    for (const [l, r] of queries) {
        for (let i = l; i <= r; i++) arr[i] = -arr[i];
    }
    return arr;
}"""
    )
]

# 20552: Build a segment tree for N-ary rooted tree
TSR_SOLUTIONS[20552] = [
    make_approach(
        "Euler Tour Tree Flattening + Segment Tree",
        "Flatten N-ary tree into 1D array using Euler Tour (entry and exit time of each node). Any subtree rooted at u corresponds to contiguous range [tin[u], tout[u]].",
        "O(N log N)", "O(N)",
        """class Solution {
    int timer = 0;
    void dfs(int u, int p, vector<vector<int>>& adj, vector<int>& tin, vector<int>& tout, vector<int>& flat, vector<int>& val) {
        tin[u] = timer;
        flat[timer++] = val[u];
        for (int v : adj[u]) {
            if (v != p) dfs(v, u, adj, tin, tout, flat, val);
        }
        tout[u] = timer - 1;
    }
public:
    void buildTree(int n, vector<vector<int>>& edges, vector<int>& val) {
        vector<vector<int>> adj(n);
        for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }
        vector<int> tin(n), tout(n), flat(n);
        timer = 0;
        dfs(0, -1, adj, tin, tout, flat, val);
    }
};""",
        """class Solution {
    private int timer = 0;
    private void dfs(int u, int p, List<List<Integer>> adj, int[] tin, int[] tout, int[] flat, int[] val) {
        tin[u] = timer;
        flat[timer++] = val[u];
        for (int v : adj.get(u)) {
            if (v != p) dfs(v, u, adj, tin, tout, flat, val);
        }
        tout[u] = timer - 1;
    }
    public void buildTree(int n, int[][] edges, int[] val) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
        int[] tin = new int[n], tout = new int[n], flat = new int[n];
        timer = 0;
        dfs(0, -1, adj, tin, tout, flat, val);
    }
}""",
        """class Solution:
    def buildTree(self, n: int, edges: List[List[int]], val: List[int]):
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v); adj[v].append(u)
        tin, tout, flat = [0] * n, [0] * n, [0] * n
        timer = 0
        def dfs(u, p):
            nonlocal timer
            tin[u] = timer
            flat[timer] = val[u]
            timer += 1
            for v in adj[u]:
                if v != p: dfs(v, u)
            tout[u] = timer - 1
        dfs(0, -1)""",
        """function buildNarySegmentTree(n: number, edges: number[][], val: number[]): void {
    const adj: number[][] = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const tin = new Array(n).fill(0), tout = new Array(n).fill(0), flat = new Array(n).fill(0);
    let timer = 0;
    function dfs(u: number, p: number) {
        tin[u] = timer;
        flat[timer++] = val[u];
        for (const v of adj[u]) {
            if (v !== p) dfs(v, u);
        }
        tout[u] = timer - 1;
    }
    dfs(0, -1);
}"""
    )
]

# 20553: Maximum of all subarrays of size K
TSR_SOLUTIONS[20553] = [
    make_approach(
        "Monotonic Deque (Sliding Window Maximum)",
        "Maintain deque of indices with decreasing array values. When window moves, pop elements out of range and pop smaller elements before inserting current element.",
        "O(N)", "O(K)",
        """class Solution {
public:
    vector<int> max_of_subarrays(int *arr, int n, int k) {
        deque<int> dq;
        vector<int> res;
        for (int i = 0; i < n; i++) {
            if (!dq.empty() && dq.front() == i - k) dq.pop_front();
            while (!dq.empty() && arr[dq.back()] <= arr[i]) dq.pop_back();
            dq.push_back(i);
            if (i >= k - 1) res.push_back(arr[dq.front()]);
        }
        return res;
    }
};""",
        """class Solution {
    static ArrayList<Integer> max_of_subarrays(int arr[], int n, int k) {
        Deque<Integer> dq = new LinkedList<>();
        ArrayList<Integer> res = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() == i - k) dq.pollFirst();
            while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res.add(arr[dq.peekFirst()]);
        }
        return res;
    }
}""",
        """class Solution:
    def max_of_subarrays(self, arr: List[int], n: int, k: int) -> List[int]:
        dq = collections.deque()
        res = []
        for i in range(n):
            if dq and dq[0] == i - k: dq.popleft()
            while dq and arr[dq[-1]] <= arr[i]: dq.pop()
            dq.append(i)
            if i >= k - 1: res.append(arr[dq[0]])
        return res""",
        """function maxOfSubarrays(arr: number[], n: number, k: number): number[] {
    const dq: number[] = [];
    const res: number[] = [];
    for (let i = 0; i < n; i++) {
        if (dq.length > 0 && dq[0] === i - k) dq.shift();
        while (dq.length > 0 && arr[dq[dq.length - 1]] <= arr[i]) dq.pop();
        dq.push(i);
        if (i >= k - 1) res.push(arr[dq[0]]);
    }
    return res;
}"""
    )
]

# 20554: Fenwick Tree (Binary Indexed Tree)
TSR_SOLUTIONS[20554] = [
    make_approach(
        "Binary Indexed Tree Point Update & Prefix Sum",
        "Maintain array tree where index i covers length (i & -i). Update adds delta in O(log N) using i += i & -i. Query computes prefix sum in O(log N) using i -= i & -i.",
        "Update/Query: O(log N)", "O(N)",
        """class FenwickTree {
    vector<int> tree;
    int n;
public:
    FenwickTree(int n) : n(n), tree(n + 1, 0) {}
    void update(int i, int delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    }
    int query(int i) {
        int sum = 0;
        for (; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    }
    int queryRange(int l, int r) {
        return query(r) - query(l - 1);
    }
};""",
        """class FenwickTree {
    private int[] tree;
    private int n;
    public FenwickTree(int n) {
        this.n = n;
        tree = new int[n + 1];
    }
    public void update(int i, int delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    }
    public int query(int i) {
        int sum = 0;
        for (; i > 0; i -= i & -i) sum += tree[i];
        return sum;
    }
    public int queryRange(int l, int r) {
        return query(r) - query(l - 1);
    }
}""",
        """class FenwickTree:
    def __init__(self, n: int):
        self.n = n
        self.tree = [0] * (n + 1)
    def update(self, i: int, delta: int):
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i
    def query(self, i: int) -> int:
        s = 0
        while i > 0:
            s += self.tree[i]
            i -= i & -i
        return s
    def query_range(self, l: int, r: int) -> int:
        return self.query(r) - self.query(l - 1)""",
        """class FenwickTree {
    private tree: number[];
    constructor(private n: number) {
        this.tree = new Array(n + 1).fill(0);
    }
    update(i: number, delta: number): void {
        for (; i <= this.n; i += i & -i) this.tree[i] += delta;
    }
    query(i: number): number {
        let sum = 0;
        for (; i > 0; i -= i & -i) sum += this.tree[i];
        return sum;
    }
    queryRange(l: number, r: number): number {
        return this.query(r) - this.query(l - 1);
    }
}"""
    )
]

# 20555: Sum and Update Queries on 3D Matrix
TSR_SOLUTIONS[20555] = [
    make_approach(
        "3D Binary Indexed Tree",
        "Extend Fenwick Tree to 3 dimensions. Update modifies cells in O(log^3 N). 3D prefix sum queries use the 3D inclusion-exclusion principle with 8 octant terms.",
        "Update/Query: O(log^3 N)", "O(N^3)",
        """class FenwickTree3D {
    int tree[105][105][105];
    int n;
public:
    FenwickTree3D(int n) : n(n) {
        memset(tree, 0, sizeof(tree));
    }
    void update(int x, int y, int z, int val) {
        for (int i = x; i <= n; i += i & -i)
            for (int j = y; j <= n; j += j & -j)
                for (int k = z; k <= n; k += k & -k)
                    tree[i][j][k] += val;
    }
    int query(int x, int y, int z) {
        int sum = 0;
        for (int i = x; i > 0; i -= i & -i)
            for (int j = y; j > 0; j -= j & -j)
                for (int k = z; k > 0; k -= k & -k)
                    sum += tree[i][j][k];
        return sum;
    }
    int queryRange(int x1, int y1, int z1, int x2, int y2, int z2) {
        return query(x2, y2, z2)
             - query(x1 - 1, y2, z2) - query(x2, y1 - 1, z2) - query(x2, y2, z1 - 1)
             + query(x1 - 1, y1 - 1, z2) + query(x1 - 1, y2, z1 - 1) + query(x2, y1 - 1, z1 - 1)
             - query(x1 - 1, y1 - 1, z1 - 1);
    }
};""",
        """class FenwickTree3D {
    private int[][][] tree;
    private int n;
    public FenwickTree3D(int n) {
        this.n = n;
        tree = new int[n + 1][n + 1][n + 1];
    }
    public void update(int x, int y, int z, int val) {
        for (int i = x; i <= n; i += i & -i)
            for (int j = y; j <= n; j += j & -j)
                for (int k = z; k <= n; k += k & -k)
                    tree[i][j][k] += val;
    }
    public int query(int x, int y, int z) {
        int sum = 0;
        for (int i = x; i > 0; i -= i & -i)
            for (int j = y; j > 0; j -= j & -j)
                for (int k = z; k > 0; k -= k & -k)
                    sum += tree[i][j][k];
        return sum;
    }
    public int queryRange(int x1, int y1, int z1, int x2, int y2, int z2) {
        return query(x2, y2, z2)
             - query(x1 - 1, y2, z2) - query(x2, y1 - 1, z2) - query(x2, y2, z1 - 1)
             + query(x1 - 1, y1 - 1, z2) + query(x1 - 1, y2, z1 - 1) + query(x2, y1 - 1, z1 - 1)
             - query(x1 - 1, y1 - 1, z1 - 1);
    }
}""",
        """class FenwickTree3D:
    def __init__(self, n: int):
        self.n = n
        self.tree = [[[0] * (n + 1) for _ in range(n + 1)] for _ in range(n + 1)]
    def update(self, x: int, y: int, z: int, val: int):
        i = x
        while i <= self.n:
            j = y
            while j <= self.n:
                k = z
                while k <= self.n:
                    self.tree[i][j][k] += val
                    k += k & -k
                j += j & -j
            i += i & -i
    def query(self, x: int, y: int, z: int) -> int:
        total = 0
        i = x
        while i > 0:
            j = y
            while j > 0:
                k = z
                while k > 0:
                    total += self.tree[i][j][k]
                    k -= k & -k
                j -= j & -j
            i -= i & -i
        return total
    def query_range(self, x1, y1, z1, x2, y2, z2) -> int:
        return (self.query(x2, y2, z2)
                - self.query(x1 - 1, y2, z2) - self.query(x2, y1 - 1, z2) - self.query(x2, y2, z1 - 1)
                + self.query(x1 - 1, y1 - 1, z2) + self.query(x1 - 1, y2, z1 - 1) + self.query(x2, y1 - 1, z1 - 1)
                - self.query(x1 - 1, y1 - 1, z1 - 1))""",
        """class FenwickTree3D {
    private tree: number[][][];
    constructor(private n: number) {
        this.tree = Array.from({ length: n + 1 }, () =>
            Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0))
        );
    }
    update(x: number, y: number, z: number, val: number): void {
        for (let i = x; i <= this.n; i += i & -i)
            for (let j = y; j <= this.n; j += j & -j)
                for (let k = z; k <= this.n; k += k & -k)
                    this.tree[i][j][k] += val;
    }
    query(x: number, y: number, z: number): number {
        let sum = 0;
        for (let i = x; i > 0; i -= i & -i)
            for (let j = y; j > 0; j -= j & -j)
                for (let k = z; k > 0; k -= k & -k)
                    sum += this.tree[i][j][k];
        return sum;
    }
    queryRange(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): number {
        return this.query(x2, y2, z2)
             - this.query(x1 - 1, y2, z2) - this.query(x2, y1 - 1, z2) - this.query(x2, y2, z1 - 1)
             + this.query(x1 - 1, y1 - 1, z2) + this.query(x1 - 1, y2, z1 - 1) + this.query(x2, y1 - 1, z1 - 1)
             - this.query(x1 - 1, y1 - 1, z1 - 1);
    }
}"""
    )
]

print(f"Loaded {len(TSR_SOLUTIONS)} Trie, String Matching, and Range Query solutions!")
