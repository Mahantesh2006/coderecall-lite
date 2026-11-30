# Authentic implementations for 38 Binary Tree problems (Batch 5 Part 1)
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

TREE_SOLUTIONS = {}

# Helper node definitions comment
NODE_DEF = """/*
struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};
*/"""

# 20351: Binary Tree (Introduction / Tree Traversals)
TREE_SOLUTIONS[20351] = [
    make_approach(
        "Standard Tree Representation and DFS Traversal",
        "Represent binary tree nodes with data, left, and right pointers. Traverse recursively to demonstrate node visits.",
        "O(N)", "O(H)",
        """struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
public:
    void traverse(TreeNode* root, vector<int>& res) {
        if (!root) return;
        res.push_back(root->val);
        traverse(root->left, res);
        traverse(root->right, res);
    }
};""",
        """class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) { val = x; }
}

class Solution {
    public void traverse(TreeNode root, List<Integer> res) {
        if (root == null) return;
        res.add(root.val);
        traverse(root.left, res);
        traverse(root.right, res);
    }
}""",
        """class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Solution:
    def traverse(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if not node: return
            res.append(node.val)
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return res""",
        """class TreeNode {
    val: number;
    left: TreeNode | null = null;
    right: TreeNode | null = null;
    constructor(val = 0) { this.val = val; }
}

function traverse(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null) {
        if (!node) return;
        res.push(node.val);
        dfs(node.left);
        dfs(node.right);
    }
    dfs(root);
    return res;
}"""
    )
]

# 20352: Inorder Traversal
TREE_SOLUTIONS[20352] = [
    make_approach(
        "Recursive Inorder Traversal",
        "Traverse left subtree, visit current node, then traverse right subtree (Left, Root, Right).",
        "O(N)", "O(H)",
        """class Solution {
public:
    void inorder(TreeNode* root, vector<int>& res) {
        if (!root) return;
        inorder(root->left, res);
        res.push_back(root->val);
        inorder(root->right, res);
    }
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> res;
        inorder(root, res);
        return res;
    }
};""",
        """class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, res);
        return res;
    }
    private void dfs(TreeNode root, List<Integer> res) {
        if (root == null) return;
        dfs(root.left, res);
        res.add(root.val);
        dfs(root.right, res);
    }
}""",
        """class Solution:
    def inorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if not node: return
            dfs(node.left)
            res.append(node.val)
            dfs(node.right)
        dfs(root)
        return res""",
        """function inorderTraversal(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null) {
        if (!node) return;
        dfs(node.left);
        res.push(node.val);
        dfs(node.right);
    }
    dfs(root);
    return res;
}"""
    )
]

# 20353: Preorder Traversal
TREE_SOLUTIONS[20353] = [
    make_approach(
        "Recursive Preorder Traversal",
        "Visit current node, traverse left subtree, then traverse right subtree (Root, Left, Right).",
        "O(N)", "O(H)",
        """class Solution {
public:
    void preorder(TreeNode* root, vector<int>& res) {
        if (!root) return;
        res.push_back(root->val);
        preorder(root->left, res);
        preorder(root->right, res);
    }
    vector<int> preorderTraversal(TreeNode* root) {
        vector<int> res;
        preorder(root, res);
        return res;
    }
};""",
        """class Solution {
    public List<Integer> preorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, res);
        return res;
    }
    private void dfs(TreeNode root, List<Integer> res) {
        if (root == null) return;
        res.add(root.val);
        dfs(root.left, res);
        dfs(root.right, res);
    }
}""",
        """class Solution:
    def preorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if not node: return
            res.append(node.val)
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return res""",
        """function preorderTraversal(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null) {
        if (!node) return;
        res.push(node.val);
        dfs(node.left);
        dfs(node.right);
    }
    dfs(root);
    return res;
}"""
    )
]

# 20354: Postorder Traversal
TREE_SOLUTIONS[20354] = [
    make_approach(
        "Recursive Postorder Traversal",
        "Traverse left subtree, traverse right subtree, then visit current node (Left, Right, Root).",
        "O(N)", "O(H)",
        """class Solution {
public:
    void postorder(TreeNode* root, vector<int>& res) {
        if (!root) return;
        postorder(root->left, res);
        postorder(root->right, res);
        res.push_back(root->val);
    }
    vector<int> postorderTraversal(TreeNode* root) {
        vector<int> res;
        postorder(root, res);
        return res;
    }
};""",
        """class Solution {
    public List<Integer> postorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, res);
        return res;
    }
    private void dfs(TreeNode root, List<Integer> res) {
        if (root == null) return;
        dfs(root.left, res);
        dfs(root.right, res);
        res.add(root.val);
    }
}""",
        """class Solution:
    def postorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if not node: return
            dfs(node.left)
            dfs(node.right)
            res.append(node.val)
        dfs(root)
        return res""",
        """function postorderTraversal(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null) {
        if (!node) return;
        dfs(node.left);
        dfs(node.right);
        res.push(node.val);
    }
    dfs(root);
    return res;
}"""
    )
]

# 20355: Level Order Traversal
TREE_SOLUTIONS[20355] = [
    make_approach(
        "Breadth-First Search (BFS) using Queue",
        "Maintain a queue of nodes level by level. For each level, record values of all nodes and enqueue their children.",
        "O(N)", "O(N)",
        """class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> res;
        if (!root) return res;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            int sz = q.size();
            vector<int> level;
            for (int i = 0; i < sz; i++) {
                TreeNode* curr = q.front(); q.pop();
                level.push_back(curr->val);
                if (curr->left) q.push(curr->left);
                if (curr->right) q.push(curr->right);
            }
            res.push_back(level);
        }
        return res;
    }
};""",
        """class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < sz; i++) {
                TreeNode curr = q.poll();
                level.add(curr.val);
                if (curr.left != null) q.offer(curr.left);
                if (curr.right != null) q.offer(curr.right);
            }
            res.add(level);
        }
        return res;
    }
}""",
        """class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root: return []
        res = []
        q = collections.deque([root])
        while q:
            level = []
            for _ in range(len(q)):
                node = q.popleft()
                level.append(node.val)
                if node.left: q.append(node.left)
                if node.right: q.append(node.right)
            res.append(level)
        return res""",
        """function levelOrder(root: TreeNode | null): number[][] {
    if (!root) return [];
    const res: number[][] = [];
    const q: TreeNode[] = [root];
    while (q.length > 0) {
        const sz = q.length;
        const level: number[] = [];
        for (let i = 0; i < sz; i++) {
            const curr = q.shift()!;
            level.push(curr.val);
            if (curr.left) q.push(curr.left);
            if (curr.right) q.push(curr.right);
        }
        res.push(level);
    }
    return res;
}"""
    )
]

# 20356: Size of Tree
TREE_SOLUTIONS[20356] = [
    make_approach(
        "Recursive Node Counting",
        "Size of tree = 1 + size(left_child) + size(right_child). Base case: empty tree size is 0.",
        "O(N)", "O(H)",
        """class Solution {
public:
    int getSize(TreeNode* root) {
        if (!root) return 0;
        return 1 + getSize(root->left) + getSize(root->right);
    }
};""",
        """class Solution {
    public int getSize(TreeNode root) {
        if (root == null) return 0;
        return 1 + getSize(root.left) + getSize(root.right);
    }
}""",
        """class Solution:
    def getSize(self, root: Optional[TreeNode]) -> int:
        if not root: return 0
        return 1 + self.getSize(root.left) + self.getSize(root.right)""",
        """function getSize(root: TreeNode | null): number {
    if (!root) return 0;
    return 1 + getSize(root.left) + getSize(root.right);
}"""
    )
]

# 20357: Depth of Tree (Height)
TREE_SOLUTIONS[20357] = [
    make_approach(
        "Maximum Depth via Recursion",
        "Max depth is 1 + max(depth of left subtree, depth of right subtree).",
        "O(N)", "O(H)",
        """class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        return 1 + max(maxDepth(root->left), maxDepth(root->right));
    }
};""",
        """class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}""",
        """class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root: return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))""",
        """function maxDepth(root: TreeNode | null): number {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}"""
    )
]

# 20358: Max Width
TREE_SOLUTIONS[20358] = [
    make_approach(
        "BFS with 0-based Indexing",
        "Assign 0-based index to each node. In each level, width = rightmost_idx - leftmost_idx + 1. Prevent overflow by normalizing indices relative to the first index in the level.",
        "O(N)", "O(N)",
        """class Solution {
public:
    int widthOfBinaryTree(TreeNode* root) {
        if (!root) return 0;
        long long max_width = 0;
        queue<pair<TreeNode*, unsigned long long>> q;
        q.push({root, 0});
        while (!q.empty()) {
            int sz = q.size();
            unsigned long long min_idx = q.front().second;
            unsigned long long first = 0, last = 0;
            for (int i = 0; i < sz; i++) {
                auto [node, idx] = q.front(); q.pop();
                unsigned long long cur_idx = idx - min_idx;
                if (i == 0) first = cur_idx;
                if (i == sz - 1) last = cur_idx;
                if (node->left) q.push({node->left, 2 * cur_idx + 1});
                if (node->right) q.push({node->right, 2 * cur_idx + 2});
            }
            max_width = max(max_width, (long long)(last - first + 1));
        }
        return (int)max_width;
    }
};""",
        """class Solution {
    public int widthOfBinaryTree(TreeNode root) {
        if (root == null) return 0;
        long maxWidth = 0;
        Queue<Pair<TreeNode, Long>> q = new LinkedList<>();
        q.offer(new Pair<>(root, 0L));
        while (!q.isEmpty()) {
            int sz = q.size();
            long minIdx = q.peek().getValue();
            long first = 0, last = 0;
            for (int i = 0; i < sz; i++) {
                Pair<TreeNode, Long> p = q.poll();
                TreeNode node = p.getKey();
                long curIdx = p.getValue() - minIdx;
                if (i == 0) first = curIdx;
                if (i == sz - 1) last = curIdx;
                if (node.left != null) q.offer(new Pair<>(node.left, 2 * curIdx + 1));
                if (node.right != null) q.offer(new Pair<>(node.right, 2 * curIdx + 2));
            }
            maxWidth = Math.max(maxWidth, last - first + 1);
        }
        return (int)maxWidth;
    }
}""",
        """class Solution:
    def widthOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        if not root: return 0
        max_width = 0
        q = collections.deque([(root, 0)])
        while q:
            sz = len(q)
            _, min_idx = q[0]
            first, last = 0, 0
            for i in range(sz):
                node, idx = q.popleft()
                cur_idx = idx - min_idx
                if i == 0: first = cur_idx
                if i == sz - 1: last = cur_idx
                if node.left: q.append((node.left, 2 * cur_idx + 1))
                if node.right: q.append((node.right, 2 * cur_idx + 2))
            max_width = max(max_width, last - first + 1)
        return max_width""",
        """function widthOfBinaryTree(root: TreeNode | null): number {
    if (!root) return 0;
    let maxWidth = 0n;
    const q: [TreeNode, bigint][] = [[root, 0n]];
    while (q.length > 0) {
        const sz = q.length;
        const minIdx = q[0][1];
        let first = 0n, last = 0n;
        for (let i = 0; i < sz; i++) {
            const [node, idx] = q.shift()!;
            const curIdx = idx - minIdx;
            if (i === 0) first = curIdx;
            if (i === sz - 1) last = curIdx;
            if (node.left) q.push([node.left, 2n * curIdx + 1n]);
            if (node.right) q.push([node.right, 2n * curIdx + 2n]);
        }
        const width = last - first + 1n;
        if (width > maxWidth) maxWidth = width;
    }
    return Number(maxWidth);
}"""
    )
]

# 20359: Balance Check
TREE_SOLUTIONS[20359] = [
    make_approach(
        "Bottom-Up Height Checking",
        "Compute height of each subtree. If abs(height(left) - height(right)) > 1 or any child is unbalanced, return -1 early.",
        "O(N)", "O(H)",
        """class Solution {
public:
    int checkHeight(TreeNode* root) {
        if (!root) return 0;
        int lh = checkHeight(root->left);
        if (lh == -1) return -1;
        int rh = checkHeight(root->right);
        if (rh == -1) return -1;
        if (abs(lh - rh) > 1) return -1;
        return 1 + max(lh, rh);
    }
    bool isBalanced(TreeNode* root) {
        return checkHeight(root) != -1;
    }
};""",
        """class Solution {
    public boolean isBalanced(TreeNode root) {
        return checkHeight(root) != -1;
    }
    private int checkHeight(TreeNode root) {
        if (root == null) return 0;
        int lh = checkHeight(root.left);
        if (lh == -1) return -1;
        int rh = checkHeight(root.right);
        if (rh == -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }
}""",
        """class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        def check(node):
            if not node: return 0
            lh = check(node.left)
            if lh == -1: return -1
            rh = check(node.right)
            if rh == -1: return -1
            if abs(lh - rh) > 1: return -1
            return 1 + max(lh, rh)
        return check(root) != -1""",
        """function isBalanced(root: TreeNode | null): boolean {
    function check(node: TreeNode | null): number {
        if (!node) return 0;
        const lh = check(node.left);
        if (lh === -1) return -1;
        const rh = check(node.right);
        if (rh === -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }
    return check(root) !== -1;
}"""
    )
]

# 20360: Identical Trees
TREE_SOLUTIONS[20360] = [
    make_approach(
        "Simultaneous Recursive Traversal",
        "Two trees are identical if both roots are null, or both are non-null with equal values and their left and right subtrees are identical.",
        "O(N)", "O(H)",
        """class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p && !q) return true;
        if (!p || !q) return false;
        return (p->val == q->val) && isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
    }
};""",
        """class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null) return false;
        return (p.val == q.val) && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }
}""",
        """class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if not p and not q: return True
        if not p or not q: return False
        return (p.val == q.val) and self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)""",
        """function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
    if (!p && !q) return true;
    if (!p || !q) return false;
    return (p.val === q.val) && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}"""
    )
]

# 20361: Mirror Tree (Check if two trees are mirrors)
TREE_SOLUTIONS[20361] = [
    make_approach(
        "Mirror Comparison",
        "Two trees are mirrors of each other if their roots are equal and left subtree of tree1 is a mirror of right subtree of tree2 and vice versa.",
        "O(N)", "O(H)",
        """class Solution {
public:
    bool areMirror(TreeNode* a, TreeNode* b) {
        if (!a && !b) return true;
        if (!a || !b) return false;
        return (a->val == b->val) && areMirror(a->left, b->right) && areMirror(a->right, b->left);
    }
};""",
        """class Solution {
    public boolean areMirror(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null) return false;
        return (a.val == b.val) && areMirror(a.left, b.right) && areMirror(a.right, b.left);
    }
}""",
        """class Solution:
    def areMirror(self, a: Optional[TreeNode], b: Optional[TreeNode]) -> bool:
        if not a and not b: return True
        if not a or not b: return False
        return (a.val == b.val) and self.areMirror(a.left, b.right) and self.areMirror(a.right, b.left)""",
        """function areMirror(a: TreeNode | null, b: TreeNode | null): boolean {
    if (!a && !b) return true;
    if (!a || !b) return false;
    return (a.val === b.val) && areMirror(a.left, b.right) && areMirror(a.right, b.left);
}"""
    )
]

# 20362: Sum Tree
TREE_SOLUTIONS[20362] = [
    make_approach(
        "Bottom-Up Sum Check",
        "Return the subtree sum if the subtree satisfies the Sum Tree property (node.val == left_sum + right_sum for non-leaf), else return -1.",
        "O(N)", "O(H)",
        """class Solution {
public:
    int checkSumTree(TreeNode* root) {
        if (!root) return 0;
        if (!root->left && !root->right) return root->val;
        int l = checkSumTree(root->left);
        if (l == -1) return -1;
        int r = checkSumTree(root->right);
        if (r == -1) return -1;
        if (root->val != l + r) return -1;
        return root->val + l + r;
    }
    bool isSumTree(TreeNode* root) {
        return checkSumTree(root) != -1;
    }
};""",
        """class Solution {
    public boolean isSumTree(TreeNode root) {
        return checkSumTree(root) != -1;
    }
    private int checkSumTree(TreeNode root) {
        if (root == null) return 0;
        if (root.left == null && root.right == null) return root.val;
        int l = checkSumTree(root.left);
        if (l == -1) return -1;
        int r = checkSumTree(root.right);
        if (r == -1) return -1;
        if (root.val != l + r) return -1;
        return root.val + l + r;
    }
}""",
        """class Solution:
    def isSumTree(self, root: Optional[TreeNode]) -> bool:
        def check(node):
            if not node: return 0
            if not node.left and not node.right: return node.val
            l = check(node.left)
            if l == -1: return -1
            r = check(node.right)
            if r == -1: return -1
            if node.val != l + r: return -1
            return node.val + l + r
        return check(root) != -1""",
        """function isSumTree(root: TreeNode | null): boolean {
    function check(node: TreeNode | null): number {
        if (!node) return 0;
        if (!node.left && !node.right) return node.val;
        const l = check(node.left);
        if (l === -1) return -1;
        const r = check(node.right);
        if (r === -1) return -1;
        if (node.val !== l + r) return -1;
        return node.val + l + r;
    }
    return check(root) !== -1;
}"""
    )
]

# 20363: Left View
TREE_SOLUTIONS[20363] = [
    make_approach(
        "DFS Preorder with Level Tracking",
        "Traverse Root -> Left -> Right. Record the first node encountered at each depth.",
        "O(N)", "O(H)",
        """class Solution {
public:
    void dfs(TreeNode* root, int level, vector<int>& res) {
        if (!root) return;
        if (level == res.size()) res.push_back(root->val);
        dfs(root->left, level + 1, res);
        dfs(root->right, level + 1, res);
    }
    vector<int> leftView(TreeNode* root) {
        vector<int> res;
        dfs(root, 0, res);
        return res;
    }
};""",
        """class Solution {
    public List<Integer> leftView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, 0, res);
        return res;
    }
    private void dfs(TreeNode root, int level, List<Integer> res) {
        if (root == null) return;
        if (level == res.size()) res.add(root.val);
        dfs(root.left, level + 1, res);
        dfs(root.right, level + 1, res);
    }
}""",
        """class Solution:
    def leftView(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node, level):
            if not node: return
            if level == len(res): res.append(node.val)
            dfs(node.left, level + 1)
            dfs(node.right, level + 1)
        dfs(root, 0)
        return res""",
        """function leftView(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null, level: number) {
        if (!node) return;
        if (level === res.length) res.push(node.val);
        dfs(node.left, level + 1);
        dfs(node.right, level + 1);
    }
    dfs(root, 0);
    return res;
}"""
    )
]

# 20364: Right View
TREE_SOLUTIONS[20364] = [
    make_approach(
        "DFS Reverse Preorder (Root -> Right -> Left)",
        "Traverse Root -> Right -> Left. Record the first node encountered at each depth.",
        "O(N)", "O(H)",
        """class Solution {
public:
    void dfs(TreeNode* root, int level, vector<int>& res) {
        if (!root) return;
        if (level == res.size()) res.push_back(root->val);
        dfs(root->right, level + 1, res);
        dfs(root->left, level + 1, res);
    }
    vector<int> rightSideView(TreeNode* root) {
        vector<int> res;
        dfs(root, 0, res);
        return res;
    }
};""",
        """class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, 0, res);
        return res;
    }
    private void dfs(TreeNode root, int level, List<Integer> res) {
        if (root == null) return;
        if (level == res.size()) res.add(root.val);
        dfs(root.right, level + 1, res);
        dfs(root.left, level + 1, res);
    }
}""",
        """class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node, level):
            if not node: return
            if level == len(res): res.append(node.val)
            dfs(node.right, level + 1)
            dfs(node.left, level + 1)
        dfs(root, 0)
        return res""",
        """function rightSideView(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null, level: number) {
        if (!node) return;
        if (level === res.length) res.push(node.val);
        dfs(node.right, level + 1);
        dfs(node.left, level + 1);
    }
    dfs(root, 0);
    return res;
}"""
    )
]

# 20365: Path Sum (Root to Leaf)
TREE_SOLUTIONS[20365] = [
    make_approach(
        "Recursive Path Sum Check",
        "Subtract node value from target at each step. If a leaf node is reached and remaining target == node.val, a valid path exists.",
        "O(N)", "O(H)",
        """class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (!root) return false;
        if (!root->left && !root->right) return targetSum == root->val;
        return hasPathSum(root->left, targetSum - root->val) || hasPathSum(root->right, targetSum - root->val);
    }
};""",
        """class Solution {
    public boolean hasPathSum(TreeNode root, int targetSum) {
        if (root == null) return false;
        if (root.left == null && root.right == null) return targetSum == root.val;
        return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val);
    }
}""",
        """class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root: return False
        if not root.left and not root.right: return targetSum == root.val
        return self.hasPathSum(root.left, targetSum - root.val) or self.hasPathSum(root.right, targetSum - root.val)""",
        """function hasPathSum(root: TreeNode | null, targetSum: number): boolean {
    if (!root) return false;
    if (!root.left && !root.right) return targetSum === root.val;
    return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val);
}"""
    )
]

# 20366: Max Path Sum (Between any two nodes)
TREE_SOLUTIONS[20366] = [
    make_approach(
        "Postorder Tree DP",
        "At each node, compute max gain from left and right child (clamped to 0). Update global max with node.val + left_gain + right_gain, and return node.val + max(left_gain, right_gain) to parent.",
        "O(N)", "O(H)",
        """class Solution {
public:
    int maxPathSum(TreeNode* root) {
        int max_sum = INT_MIN;
        maxGain(root, max_sum);
        return max_sum;
    }
private:
    int maxGain(TreeNode* node, int& max_sum) {
        if (!node) return 0;
        int l = max(0, maxGain(node->left, max_sum));
        int r = max(0, maxGain(node->right, max_sum));
        max_sum = max(max_sum, node->val + l + r);
        return node->val + max(l, r);
    }
};""",
        """class Solution {
    private int maxSum = Integer.MIN_VALUE;
    public int maxPathSum(TreeNode root) {
        maxGain(root);
        return maxSum;
    }
    private int maxGain(TreeNode node) {
        if (node == null) return 0;
        int l = Math.max(0, maxGain(node.left));
        int r = Math.max(0, maxGain(node.right));
        maxSum = Math.max(maxSum, node.val + l + r);
        return node.val + Math.max(l, r);
    }
}""",
        """class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        max_sum = -float('inf')
        def max_gain(node):
            nonlocal max_sum
            if not node: return 0
            l = max(0, max_gain(node.left))
            r = max(0, max_gain(node.right))
            max_sum = max(max_sum, node.val + l + r)
            return node.val + max(l, r)
        max_gain(root)
        return max_sum""",
        """function maxPathSum(root: TreeNode | null): number {
    let maxSum = -Infinity;
    function maxGain(node: TreeNode | null): number {
        if (!node) return 0;
        const l = Math.max(0, maxGain(node.left));
        const r = Math.max(0, maxGain(node.right));
        maxSum = Math.max(maxSum, node.val + l + r);
        return node.val + Math.max(l, r);
    }
    maxGain(root);
    return maxSum;
}"""
    )
]

# 20367: Serialize and Deserialize
TREE_SOLUTIONS[20367] = [
    make_approach(
        "Preorder DFS with Delimiters",
        "Serialize by preorder traversal with '#' for null and ',' as delimiter. Deserialize by reading tokens with a queue or pointer.",
        "O(N)", "O(N)",
        """class Codec {
public:
    string serialize(TreeNode* root) {
        if (!root) return "#,";
        return to_string(root->val) + "," + serialize(root->left) + serialize(root->right);
    }
    TreeNode* deserialize(string data) {
        stringstream ss(data);
        return build(ss);
    }
private:
    TreeNode* build(stringstream& ss) {
        string token;
        if (!getline(ss, token, ',')) return nullptr;
        if (token == "#" || token.empty()) return nullptr;
        TreeNode* root = new TreeNode(stoi(token));
        root->left = build(ss);
        root->right = build(ss);
        return root;
    }
};""",
        """public class Codec {
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        buildString(root, sb);
        return sb.toString();
    }
    private void buildString(TreeNode node, StringBuilder sb) {
        if (node == null) { sb.append("#,"); return; }
        sb.append(node.val).append(",");
        buildString(node.left, sb);
        buildString(node.right, sb);
    }
    public TreeNode deserialize(String data) {
        Queue<String> nodes = new LinkedList<>(Arrays.asList(data.split(",")));
        return buildTree(nodes);
    }
    private TreeNode buildTree(Queue<String> nodes) {
        String val = nodes.poll();
        if (val.equals("#")) return null;
        TreeNode node = new TreeNode(Integer.parseInt(val));
        node.left = buildTree(nodes);
        node.right = buildTree(nodes);
        return node;
    }
}""",
        """class Codec:
    def serialize(self, root):
        vals = []
        def dfs(node):
            if not node:
                vals.append("#")
                return
            vals.append(str(node.val))
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return ",".join(vals)

    def deserialize(self, data):
        vals = collections.deque(data.split(","))
        def build():
            val = vals.popleft()
            if val == "#": return None
            node = TreeNode(int(val))
            node.left = build()
            node.right = build()
            return node
        return build()""",
        """class Codec {
    serialize(root: TreeNode | null): string {
        const vals: string[] = [];
        function dfs(node: TreeNode | null) {
            if (!node) { vals.push("#"); return; }
            vals.push(String(node.val));
            dfs(node.left);
            dfs(node.right);
        }
        dfs(root);
        return vals.join(",");
    }
    deserialize(data: string): TreeNode | null {
        const vals = data.split(",");
        let idx = 0;
        function build(): TreeNode | null {
            if (idx >= vals.length || vals[idx] === "#") { idx++; return null; }
            const node = new TreeNode(Number(vals[idx++]));
            node.left = build();
            node.right = build();
            return node;
        }
        return build();
    }
}"""
    )
]

# 20368: Iterative Inorder
TREE_SOLUTIONS[20368] = [
    make_approach(
        "Iterative Inorder with Explicit Stack",
        "Push all left children onto stack until null. Pop top, process it, then move to right child.",
        "O(N)", "O(H)",
        """class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> res;
        stack<TreeNode*> st;
        TreeNode* curr = root;
        while (curr || !st.empty()) {
            while (curr) {
                st.push(curr);
                curr = curr->left;
            }
            curr = st.top(); st.pop();
            res.push_back(curr->val);
            curr = curr->right;
        }
        return res;
    }
};""",
        """class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Stack<TreeNode> st = new Stack<>();
        TreeNode curr = root;
        while (curr != null || !st.isEmpty()) {
            while (curr != null) {
                st.push(curr);
                curr = curr.left;
            }
            curr = st.pop();
            res.add(curr.val);
            curr = curr.right;
        }
        return res;
    }
}""",
        """class Solution:
    def inorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res, st = [], []
        curr = root
        while curr or st:
            while curr:
                st.append(curr)
                curr = curr.left
            curr = st.pop()
            res.append(curr.val)
            curr = curr.right
        return res""",
        """function inorderTraversal(root: TreeNode | null): number[] {
    const res: number[] = [];
    const st: TreeNode[] = [];
    let curr = root;
    while (curr || st.length > 0) {
        while (curr) {
            st.push(curr);
            curr = curr.left;
        }
        curr = st.pop()!;
        res.push(curr.val);
        curr = curr.right;
    }
    return res;
}"""
    )
]

# 20369: Iterative Preorder
TREE_SOLUTIONS[20369] = [
    make_approach(
        "Iterative Preorder with Stack",
        "Push root. Pop node, add to result, then push its right child followed by left child onto the stack.",
        "O(N)", "O(H)",
        """class Solution {
public:
    vector<int> preorderTraversal(TreeNode* root) {
        vector<int> res;
        if (!root) return res;
        stack<TreeNode*> st;
        st.push(root);
        while (!st.empty()) {
            TreeNode* curr = st.top(); st.pop();
            res.push_back(curr->val);
            if (curr->right) st.push(curr->right);
            if (curr->left) st.push(curr->left);
        }
        return res;
    }
};""",
        """class Solution {
    public List<Integer> preorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Stack<TreeNode> st = new Stack<>();
        st.push(root);
        while (!st.isEmpty()) {
            TreeNode curr = st.pop();
            res.add(curr.val);
            if (curr.right != null) st.push(curr.right);
            if (curr.left != null) st.push(curr.left);
        }
        return res;
    }
}""",
        """class Solution:
    def preorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        if not root: return []
        res, st = [], [root]
        while st:
            curr = st.pop()
            res.append(curr.val)
            if curr.right: st.append(curr.right)
            if curr.left: st.append(curr.left)
        return res""",
        """function preorderTraversal(root: TreeNode | null): number[] {
    if (!root) return [];
    const res: number[] = [];
    const st: TreeNode[] = [root];
    while (st.length > 0) {
        const curr = st.pop()!;
        res.push(curr.val);
        if (curr.right) st.push(curr.right);
        if (curr.left) st.push(curr.left);
    }
    return res;
}"""
    )
]

# 20370: Iterative Postorder
TREE_SOLUTIONS[20370] = [
    make_approach(
        "Iterative Postorder using Two Stacks",
        "Traverse Root -> Right -> Left using stack 1 and push visited nodes to stack 2. Pop stack 2 to get Left -> Right -> Root.",
        "O(N)", "O(N)",
        """class Solution {
public:
    vector<int> postorderTraversal(TreeNode* root) {
        vector<int> res;
        if (!root) return res;
        stack<TreeNode*> s1, s2;
        s1.push(root);
        while (!s1.empty()) {
            TreeNode* curr = s1.top(); s1.pop();
            s2.push(curr);
            if (curr->left) s1.push(curr->left);
            if (curr->right) s1.push(curr->right);
        }
        while (!s2.empty()) {
            res.push_back(s2.top()->val);
            s2.pop();
        }
        return res;
    }
};""",
        """class Solution {
    public List<Integer> postorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Stack<TreeNode> s1 = new Stack<>(), s2 = new Stack<>();
        s1.push(root);
        while (!s1.isEmpty()) {
            TreeNode curr = s1.pop();
            s2.push(curr);
            if (curr.left != null) s1.push(curr.left);
            if (curr.right != null) s1.push(curr.right);
        }
        while (!s2.isEmpty()) {
            res.add(s2.pop().val);
        }
        return res;
    }
}""",
        """class Solution:
    def postorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        if not root: return []
        s1, s2 = [root], []
        while s1:
            curr = s1.pop()
            s2.append(curr.val)
            if curr.left: s1.append(curr.left)
            if curr.right: s1.append(curr.right)
        return s2[::-1]""",
        """function postorderTraversal(root: TreeNode | null): number[] {
    if (!root) return [];
    const s1: TreeNode[] = [root];
    const s2: number[] = [];
    while (s1.length > 0) {
        const curr = s1.pop()!;
        s2.push(curr.val);
        if (curr.left) s1.push(curr.left);
        if (curr.right) s1.push(curr.right);
    }
    return s2.reverse();
}"""
    )
]

# 20371: Morris Inorder
TREE_SOLUTIONS[20371] = [
    make_approach(
        "Morris Inorder Traversal (O(1) Auxiliary Space)",
        "Thread binary tree: if left child exists, find inorder predecessor. Connect predecessor's right to current node. If already connected, restore null, visit current, and move to right child.",
        "O(N)", "O(1)",
        """class Solution {
public:
    vector<int> morrisInorder(TreeNode* root) {
        vector<int> res;
        TreeNode* curr = root;
        while (curr) {
            if (!curr->left) {
                res.push_back(curr->val);
                curr = curr->right;
            } else {
                TreeNode* prev = curr->left;
                while (prev->right && prev->right != curr) prev = prev->right;
                if (!prev->right) {
                    prev->right = curr;
                    curr = curr->left;
                } else {
                    prev->right = nullptr;
                    res.push_back(curr->val);
                    curr = curr->right;
                }
            }
        }
        return res;
    }
};""",
        """class Solution {
    public List<Integer> morrisInorder(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left == null) {
                res.add(curr.val);
                curr = curr.right;
            } else {
                TreeNode prev = curr.left;
                while (prev.right != null && prev.right != curr) prev = prev.right;
                if (prev.right == null) {
                    prev.right = curr;
                    curr = curr.left;
                } else {
                    prev.right = null;
                    res.add(curr.val);
                    curr = curr.right;
                }
            }
        }
        return res;
    }
}""",
        """class Solution:
    def morrisInorder(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        curr = root
        while curr:
            if not curr.left:
                res.append(curr.val)
                curr = curr.right
            else:
                prev = curr.left
                while prev.right and prev.right != curr:
                    prev = prev.right
                if not prev.right:
                    prev.right = curr
                    curr = curr.left
                else:
                    prev.right = None
                    res.append(curr.val)
                    curr = curr.right
        return res""",
        """function morrisInorder(root: TreeNode | null): number[] {
    const res: number[] = [];
    let curr = root;
    while (curr) {
        if (!curr.left) {
            res.push(curr.val);
            curr = curr.right;
        } else {
            let prev = curr.left;
            while (prev.right && prev.right !== curr) prev = prev.right;
            if (!prev.right) {
                prev.right = curr;
                curr = curr.left;
            } else {
                prev.right = null;
                res.push(curr.val);
                curr = curr.right;
            }
        }
    }
    return res;
}"""
    )
]

# 20372: Longest Sum (Sum of nodes on the longest path from root to leaf)
TREE_SOLUTIONS[20372] = [
    make_approach(
        "DFS Depth and Path Sum Comparison",
        "Traverse root-to-leaf paths tracking both path length (depth) and path sum. If depth > max_depth, update max_depth and max_sum; if depth == max_depth, update max_sum = max(max_sum, sum).",
        "O(N)", "O(H)",
        """class Solution {
public:
    int sumOfLongRootToLeafPath(TreeNode* root) {
        int maxLen = 0, maxSum = 0;
        dfs(root, 0, 0, maxLen, maxSum);
        return maxSum;
    }
private:
    void dfs(TreeNode* node, int len, int sum, int& maxLen, int& maxSum) {
        if (!node) return;
        sum += node->val;
        len += 1;
        if (!node->left && !node->right) {
            if (len > maxLen) {
                maxLen = len;
                maxSum = sum;
            } else if (len == maxLen) {
                maxSum = max(maxSum, sum);
            }
            return;
        }
        dfs(node->left, len, sum, maxLen, maxSum);
        dfs(node->right, len, sum, maxLen, maxSum);
    }
};""",
        """class Solution {
    private int maxLen = 0, maxSum = 0;
    public int sumOfLongRootToLeafPath(TreeNode root) {
        dfs(root, 0, 0);
        return maxSum;
    }
    private void dfs(TreeNode node, int len, int sum) {
        if (node == null) return;
        sum += node.val;
        len += 1;
        if (node.left == null && node.right == null) {
            if (len > maxLen) {
                maxLen = len;
                maxSum = sum;
            } else if (len == maxLen) {
                maxSum = Math.max(maxSum, sum);
            }
            return;
        }
        dfs(node.left, len, sum);
        dfs(node.right, len, sum);
    }
}""",
        """class Solution:
    def sumOfLongRootToLeafPath(self, root: Optional[TreeNode]) -> int:
        max_len, max_sum = 0, 0
        def dfs(node, length, total):
            nonlocal max_len, max_sum
            if not node: return
            total += node.val
            length += 1
            if not node.left and not node.right:
                if length > max_len:
                    max_len, max_sum = length, total
                elif length == max_len:
                    max_sum = max(max_sum, total)
                return
            dfs(node.left, length, total)
            dfs(node.right, length, total)
        dfs(root, 0, 0)
        return max_sum""",
        """function sumOfLongRootToLeafPath(root: TreeNode | null): number {
    let maxLen = 0, maxSum = 0;
    function dfs(node: TreeNode | null, len: number, sum: number) {
        if (!node) return;
        sum += node.val;
        len += 1;
        if (!node.left && !node.right) {
            if (len > maxLen) {
                maxLen = len;
                maxSum = sum;
            } else if (len == maxLen) {
                maxSum = Math.max(maxSum, sum);
            }
            return;
        }
        dfs(node.left, len, sum);
        dfs(node.right, len, sum);
    }
    dfs(root, 0, 0);
    return maxSum;
}"""
    )
]

# 20373: Diameter of Binary Tree
TREE_SOLUTIONS[20373] = [
    make_approach(
        "Bottom-Up Height and Diameter Calculation",
        "At each node, diameter through current node is left_height + right_height. Return 1 + max(left_height, right_height) to parent.",
        "O(N)", "O(H)",
        """class Solution {
public:
    int diameterOfBinaryTree(TreeNode* root) {
        int diameter = 0;
        height(root, diameter);
        return diameter;
    }
private:
    int height(TreeNode* node, int& diameter) {
        if (!node) return 0;
        int lh = height(node->left, diameter);
        int rh = height(node->right, diameter);
        diameter = max(diameter, lh + rh);
        return 1 + max(lh, rh);
    }
};""",
        """class Solution {
    private int diameter = 0;
    public int diameterOfBinaryTree(TreeNode root) {
        height(root);
        return diameter;
    }
    private int height(TreeNode node) {
        if (node == null) return 0;
        int lh = height(node.left);
        int rh = height(node.right);
        diameter = Math.max(diameter, lh + rh);
        return 1 + Math.max(lh, rh);
    }
}""",
        """class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        diameter = 0
        def height(node):
            nonlocal diameter
            if not node: return 0
            lh = height(node.left)
            rh = height(node.right)
            diameter = max(diameter, lh + rh)
            return 1 + max(lh, rh)
        height(root)
        return diameter""",
        """function diameterOfBinaryTree(root: TreeNode | null): number {
    let diameter = 0;
    function height(node: TreeNode | null): number {
        if (!node) return 0;
        const lh = height(node.left);
        const rh = height(node.right);
        diameter = Math.max(diameter, lh + rh);
        return 1 + Math.max(lh, rh);
    }
    height(root);
    return diameter;
}"""
    )
]

# 20375: Tree from Preorder and Inorder
TREE_SOLUTIONS[20375] = [
    make_approach(
        "Hash Map and Recursive Range Construction",
        "Preorder gives root node. Inorder gives left and right subtree elements split by root. Map inorder indices to O(1) lookups and construct subtrees recursively.",
        "O(N)", "O(N)",
        """class Solution {
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        unordered_map<int, int> inMap;
        for (int i = 0; i < inorder.size(); i++) inMap[inorder[i]] = i;
        int preIdx = 0;
        return build(preorder, 0, inorder.size() - 1, preIdx, inMap);
    }
private:
    TreeNode* build(vector<int>& preorder, int inStart, int inEnd, int& preIdx, unordered_map<int, int>& inMap) {
        if (inStart > inEnd) return nullptr;
        int val = preorder[preIdx++];
        TreeNode* root = new TreeNode(val);
        int mid = inMap[val];
        root->left = build(preorder, inStart, mid - 1, preIdx, inMap);
        root->right = build(preorder, mid + 1, inEnd, preIdx, inMap);
        return root;
    }
};""",
        """class Solution {
    private int preIdx = 0;
    public TreeNode buildTree(int[] preorder, int[] inorder) {
        Map<Integer, Integer> inMap = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) inMap.put(inorder[i], i);
        return build(preorder, 0, inorder.length - 1, inMap);
    }
    private TreeNode build(int[] preorder, int inStart, int inEnd, Map<Integer, Integer> inMap) {
        if (inStart > inEnd) return null;
        int val = preorder[preIdx++];
        TreeNode root = new TreeNode(val);
        int mid = inMap.get(val);
        root.left = build(preorder, inStart, mid - 1, inMap);
        root.right = build(preorder, mid + 1, inEnd, inMap);
        return root;
    }
}""",
        """class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        in_map = {val: i for i, val in enumerate(inorder)}
        pre_idx = 0
        def build(in_start, in_end):
            nonlocal pre_idx
            if in_start > in_end: return None
            val = preorder[pre_idx]
            pre_idx += 1
            root = TreeNode(val)
            mid = in_map[val]
            root.left = build(in_start, mid - 1)
            root.right = build(mid + 1, in_end)
            return root
        return build(0, len(inorder) - 1)""",
        """function buildTree(preorder: number[], inorder: number[]): TreeNode | null {
    const inMap = new Map<number, number>();
    inorder.forEach((val, idx) => inMap.set(val, idx));
    let preIdx = 0;
    function build(inStart: number, inEnd: number): TreeNode | null {
        if (inStart > inEnd) return null;
        const val = preorder[preIdx++];
        const root = new TreeNode(val);
        const mid = inMap.get(val)!;
        root.left = build(inStart, mid - 1);
        root.right = build(mid + 1, inEnd);
        return root;
    }
    return build(0, inorder.length - 1);
}"""
    )
]

# 20376: Leaf at Same Level
TREE_SOLUTIONS[20376] = [
    make_approach(
        "Depth Comparison of Leaf Nodes",
        "Traverse tree tracking depth. When first leaf is found, record its depth. For all subsequent leaves, verify that depth matches the recorded leaf level.",
        "O(N)", "O(H)",
        """class Solution {
public:
    bool check(TreeNode* root) {
        int leafLevel = 0;
        return dfs(root, 1, leafLevel);
    }
private:
    bool dfs(TreeNode* node, int level, int& leafLevel) {
        if (!node) return true;
        if (!node->left && !node->right) {
            if (leafLevel == 0) { leafLevel = level; return true; }
            return level == leafLevel;
        }
        return dfs(node->left, level + 1, leafLevel) && dfs(node->right, level + 1, leafLevel);
    }
};""",
        """class Solution {
    private int leafLevel = 0;
    public boolean check(TreeNode root) {
        return dfs(root, 1);
    }
    private boolean dfs(TreeNode node, int level) {
        if (node == null) return true;
        if (node.left == null && node.right == null) {
            if (leafLevel == 0) { leafLevel = level; return true; }
            return level == leafLevel;
        }
        return dfs(node.left, level + 1) && dfs(node.right, level + 1);
    }
}""",
        """class Solution:
    def check(self, root: Optional[TreeNode]) -> bool:
        leaf_level = 0
        def dfs(node, level):
            nonlocal leaf_level
            if not node: return True
            if not node.left and not node.right:
                if leaf_level == 0: leaf_level = level; return True
                return level == leaf_level
            return dfs(node.left, level + 1) and dfs(node.right, level + 1)
        return dfs(root, 1)""",
        """function checkLeavesLevel(root: TreeNode | null): boolean {
    let leafLevel = 0;
    function dfs(node: TreeNode | null, level: number): boolean {
        if (!node) return true;
        if (!node.left && !node.right) {
            if (leafLevel === 0) { leafLevel = level; return true; }
            return level === leafLevel;
        }
        return dfs(node.left, level + 1) && dfs(node.right, level + 1);
    }
    return dfs(root, 1);
}"""
    )
]

# 20377: Connect at Same Level (Populate next right pointers)
TREE_SOLUTIONS[20377] = [
    make_approach(
        "Level Order BFS with Next Pointers",
        "Traverse level by level. In each level, set current node's nextRight pointer to the next node in queue, or null for the last node.",
        "O(N)", "O(N)",
        """struct Node {
    int data;
    Node* left; Node* right; Node* nextRight;
};

class Solution {
public:
    void connect(Node* root) {
        if (!root) return;
        queue<Node*> q;
        q.push(root);
        while (!q.empty()) {
            int sz = q.size();
            Node* prev = nullptr;
            for (int i = 0; i < sz; i++) {
                Node* curr = q.front(); q.pop();
                if (prev) prev->nextRight = curr;
                prev = curr;
                if (curr->left) q.push(curr->left);
                if (curr->right) q.push(curr->right);
            }
            prev->nextRight = nullptr;
        }
    }
};""",
        """class Solution {
    public void connect(Node root) {
        if (root == null) return;
        Queue<Node> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int sz = q.size();
            Node prev = null;
            for (int i = 0; i < sz; i++) {
                Node curr = q.poll();
                if (prev != null) prev.nextRight = curr;
                prev = curr;
                if (curr.left != null) q.offer(curr.left);
                if (curr.right != null) q.offer(curr.right);
            }
            prev.nextRight = null;
        }
    }
}""",
        """class Solution:
    def connect(self, root: 'Optional[Node]') -> 'Optional[Node]':
        if not root: return None
        q = collections.deque([root])
        while q:
            sz = len(q)
            prev = None
            for _ in range(sz):
                curr = q.popleft()
                if prev: prev.nextRight = curr
                prev = curr
                if curr.left: q.append(curr.left)
                if curr.right: q.append(curr.right)
            prev.nextRight = None
        return root""",
        """function connect(root: any): any {
    if (!root) return null;
    const q: any[] = [root];
    while (q.length > 0) {
        const sz = q.length;
        let prev: any = null;
        for (let i = 0; i < sz; i++) {
            const curr = q.shift();
            if (prev) prev.nextRight = curr;
            prev = curr;
            if (curr.left) q.push(curr.left);
            if (curr.right) q.push(curr.right);
        }
        prev.nextRight = null;
    }
    return root;
}"""
    )
]

# 20378: Nodes without siblings
TREE_SOLUTIONS[20378] = [
    make_approach(
        "DFS Single-Child Detection",
        "Traverse tree. Whenever a node has only a left child, record left child. Whenever it has only a right child, record right child. Sort result if required.",
        "O(N log N)", "O(H)",
        """class Solution {
public:
    void dfs(TreeNode* node, vector<int>& res) {
        if (!node) return;
        if (node->left && !node->right) res.push_back(node->left->val);
        if (!node->left && node->right) res.push_back(node->right->val);
        dfs(node->left, res);
        dfs(node->right, res);
    }
    vector<int> noSibling(TreeNode* root) {
        vector<int> res;
        dfs(root, res);
        if (res.empty()) return {-1};
        sort(res.begin(), res.end());
        return res;
    }
};""",
        """class Solution {
    public ArrayList<Integer> noSibling(TreeNode root) {
        ArrayList<Integer> res = new ArrayList<>();
        dfs(root, res);
        if (res.isEmpty()) { res.add(-1); return res; }
        Collections.sort(res);
        return res;
    }
    private void dfs(TreeNode node, ArrayList<Integer> res) {
        if (node == null) return;
        if (node.left != null && node.right == null) res.add(node.left.val);
        if (node.left == null && node.right != null) res.add(node.right.val);
        dfs(node.left, res);
        dfs(node.right, res);
    }
}""",
        """class Solution:
    def noSibling(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if not node: return
            if node.left and not node.right: res.append(node.left.val)
            if not node.left and node.right: res.append(node.right.val)
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        if not res: return [-1]
        return sorted(res)""",
        """function noSibling(root: TreeNode | null): number[] {
    const res: number[] = [];
    function dfs(node: TreeNode | null) {
        if (!node) return;
        if (node.left && !node.right) res.push(node.left.val);
        if (!node.left && node.right) res.push(node.right.val);
        dfs(node.left);
        dfs(node.right);
    }
    dfs(root);
    if (res.length === 0) return [-1];
    return res.sort((a, b) => a - b);
}"""
    )
]

# 20379: Invert Tree
TREE_SOLUTIONS[20379] = [
    make_approach(
        "Recursive Pointer Swap",
        "Swap left and right pointers of root, then recursively invert left and right subtrees.",
        "O(N)", "O(H)",
        """class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        swap(root->left, root->right);
        invertTree(root->left);
        invertTree(root->right);
        return root;
    }
};""",
        """class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;
        invertTree(root.left);
        invertTree(root.right);
        return root;
    }
}""",
        """class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        if not root: return None
        root.left, root.right = root.right, root.left
        self.invertTree(root.left)
        self.invertTree(root.right)
        return root""",
        """function invertTree(root: TreeNode | null): TreeNode | null {
    if (!root) return null;
    const temp = root.left;
    root.left = root.right;
    root.right = temp;
    invertTree(root.left);
    invertTree(root.right);
    return root;
}"""
    )
]

# 20380: Flatten Tree (Flatten to Linked List)
TREE_SOLUTIONS[20380] = [
    make_approach(
        "Morris-like In-Place Flattening",
        "For each node with a left child, find the rightmost node of the left subtree. Attach current right subtree to rightmost node, move left subtree to right, and set left to null.",
        "O(N)", "O(1)",
        """class Solution {
public:
    void flatten(TreeNode* root) {
        TreeNode* curr = root;
        while (curr) {
            if (curr->left) {
                TreeNode* prev = curr->left;
                while (prev->right) prev = prev->right;
                prev->right = curr->right;
                curr->right = curr->left;
                curr->left = nullptr;
            }
            curr = curr->right;
        }
    }
};""",
        """class Solution {
    public void flatten(TreeNode root) {
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left != null) {
                TreeNode prev = curr.left;
                while (prev.right != null) prev = prev.right;
                prev.right = curr.right;
                curr.right = curr.left;
                curr.left = null;
            }
            curr = curr.right;
        }
    }
}""",
        """class Solution:
    def flatten(self, root: Optional[TreeNode]) -> None:
        curr = root
        while curr:
            if curr.left:
                prev = curr.left
                while prev.right: prev = prev.right
                prev.right = curr.right
                curr.right = curr.left
                curr.left = None
            curr = curr.right""",
        """function flatten(root: TreeNode | null): void {
    let curr = root;
    while (curr) {
        if (curr.left) {
            let prev = curr.left;
            while (prev.right) prev = prev.right;
            prev.right = curr.right;
            curr.right = curr.left;
            curr.left = null;
        }
        curr = curr.right;
    }
}"""
    )
]

# 20381: Max Diff Node & Ancestor
TREE_SOLUTIONS[20381] = [
    make_approach(
        "Min/Max Tracking along Root-to-Leaf Path",
        "Maintain current minimum and maximum values along path from root to current node. At each node, diff = max(node.val - cur_min, cur_max - node.val).",
        "O(N)", "O(H)",
        """class Solution {
public:
    int maxAncestorDiff(TreeNode* root) {
        return dfs(root, root->val, root->val);
    }
private:
    int dfs(TreeNode* node, int curMin, int curMax) {
        if (!node) return curMax - curMin;
        curMin = min(curMin, node->val);
        curMax = max(curMax, node->val);
        return max(dfs(node->left, curMin, curMax), dfs(node->right, curMin, curMax));
    }
};""",
        """class Solution {
    public int maxAncestorDiff(TreeNode root) {
        return dfs(root, root.val, root.val);
    }
    private int dfs(TreeNode node, int curMin, int curMax) {
        if (node == null) return curMax - curMin;
        curMin = Math.min(curMin, node.val);
        curMax = Math.max(curMax, node.val);
        return Math.max(dfs(node.left, curMin, curMax), dfs(node.right, curMin, curMax));
    }
}""",
        """class Solution:
    def maxAncestorDiff(self, root: Optional[TreeNode]) -> int:
        def dfs(node, cur_min, cur_max):
            if not node: return cur_max - cur_min
            cur_min = min(cur_min, node.val)
            cur_max = max(cur_max, node.val)
            return max(dfs(node.left, cur_min, cur_max), dfs(node.right, cur_min, cur_max))
        return dfs(root, root.val, root.val)""",
        """function maxAncestorDiff(root: TreeNode | null): number {
    if (!root) return 0;
    function dfs(node: TreeNode | null, curMin: number, curMax: number): number {
        if (!node) return curMax - curMin;
        curMin = Math.min(curMin, node.val);
        curMax = Math.max(curMax, node.val);
        return Math.max(dfs(node.left, curMin, curMax), dfs(node.right, curMin, curMax));
    }
    return dfs(root, root.val, root.val);
}"""
    )
]

# 20382: Vertical Traversal
TREE_SOLUTIONS[20382] = [
    make_approach(
        "BFS with Coordinates (col, row)",
        "Assign coordinates (col, row) where root is (0,0). Collect nodes into map of col -> row -> multiset, then assemble column-wise sorted by row and value.",
        "O(N log N)", "O(N)",
        """class Solution {
public:
    vector<vector<int>> verticalTraversal(TreeNode* root) {
        map<int, map<int, multiset<int>>> nodes;
        queue<pair<TreeNode*, pair<int, int>>> q;
        q.push({root, {0, 0}});
        while (!q.empty()) {
            auto [node, pos] = q.front(); q.pop();
            int x = pos.first, y = pos.second;
            nodes[x][y].insert(node->val);
            if (node->left) q.push({node->left, {x - 1, y + 1}});
            if (node->right) q.push({node->right, {x + 1, y + 1}});
        }
        vector<vector<int>> res;
        for (auto& [x, col] : nodes) {
            vector<int> colVals;
            for (auto& [y, vals] : col) {
                colVals.insert(colVals.end(), vals.begin(), vals.end());
            }
            res.push_back(colVals);
        }
        return res;
    }
};""",
        """class Solution {
    public List<List<Integer>> verticalTraversal(TreeNode root) {
        TreeMap<Integer, TreeMap<Integer, PriorityQueue<Integer>>> map = new TreeMap<>();
        Queue<Object[]> q = new LinkedList<>();
        q.offer(new Object[]{root, 0, 0});
        while (!q.isEmpty()) {
            Object[] cur = q.poll();
            TreeNode node = (TreeNode) cur[0];
            int x = (int) cur[1], y = (int) cur[2];
            map.putIfAbsent(x, new TreeMap<>());
            map.get(x).putIfAbsent(y, new PriorityQueue<>());
            map.get(x).get(y).offer(node.val);
            if (node.left != null) q.offer(new Object[]{node.left, x - 1, y + 1});
            if (node.right != null) q.offer(new Object[]{node.right, x + 1, y + 1});
        }
        List<List<Integer>> res = new ArrayList<>();
        for (TreeMap<Integer, PriorityQueue<Integer>> col : map.values()) {
            List<Integer> list = new ArrayList<>();
            for (PriorityQueue<Integer> pq : col.values()) {
                while (!pq.isEmpty()) list.add(pq.poll());
            }
            res.add(list);
        }
        return res;
    }
}""",
        """class Solution:
    def verticalTraversal(self, root: Optional[TreeNode]) -> List[List[int]]:
        node_map = collections.defaultdict(list)
        q = collections.deque([(root, 0, 0)])
        while q:
            node, col, row = q.popleft()
            node_map[col].append((row, node.val))
            if node.left: q.append((node.left, col - 1, row + 1))
            if node.right: q.append((node.right, col + 1, row + 1))
        res = []
        for col in sorted(node_map.keys()):
            items = sorted(node_map[col], key=lambda x: (x[0], x[1]))
            res.append([val for _, val in items])
        return res""",
        """function verticalTraversal(root: TreeNode | null): number[][] {
    if (!root) return [];
    const map = new Map<number, [number, number][]>();
    const q: [TreeNode, number, number][] = [[root, 0, 0]];
    while (q.length > 0) {
        const [node, col, row] = q.shift()!;
        if (!map.has(col)) map.set(col, []);
        map.get(col)!.push([row, node.val]);
        if (node.left) q.push([node.left, col - 1, row + 1]);
        if (node.right) q.push([node.right, col + 1, row + 1]);
    }
    const sortedCols = Array.from(map.keys()).sort((a, b) => a - b);
    return sortedCols.map(col => {
        const list = map.get(col)!;
        list.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
        return list.map(item => item[1]);
    });
}"""
    )
]

# 20383: Bottom View
TREE_SOLUTIONS[20383] = [
    make_approach(
        "BFS with Horizontal Distance (Overwriting)",
        "Queue pairs (node, hd). For each node, store/overwrite node.val in map at hd. Since BFS visits top levels first, last value stored at hd is bottom-most node.",
        "O(N log N)", "O(N)",
        """class Solution {
public:
    vector<int> bottomView(TreeNode* root) {
        vector<int> res;
        if (!root) return res;
        map<int, int> bottomNodes;
        queue<pair<TreeNode*, int>> q;
        q.push({root, 0});
        while (!q.empty()) {
            auto [node, hd] = q.front(); q.pop();
            bottomNodes[hd] = node->val;
            if (node->left) q.push({node->left, hd - 1});
            if (node->right) q.push({node->right, hd + 1});
        }
        for (auto& [hd, val] : bottomNodes) res.push_back(val);
        return res;
    }
};""",
        """class Solution {
    public ArrayList<Integer> bottomView(TreeNode root) {
        ArrayList<Integer> res = new ArrayList<>();
        if (root == null) return res;
        TreeMap<Integer, Integer> map = new TreeMap<>();
        Queue<Pair<TreeNode, Integer>> q = new LinkedList<>();
        q.offer(new Pair<>(root, 0));
        while (!q.isEmpty()) {
            Pair<TreeNode, Integer> p = q.poll();
            TreeNode node = p.getKey();
            int hd = p.getValue();
            map.put(hd, node.val);
            if (node.left != null) q.offer(new Pair<>(node.left, hd - 1));
            if (node.right != null) q.offer(new Pair<>(node.right, hd + 1));
        }
        for (int val : map.values()) res.add(val);
        return res;
    }
}""",
        """class Solution:
    def bottomView(self, root: Optional[TreeNode]) -> List[int]:
        if not root: return []
        bottom_map = {}
        q = collections.deque([(root, 0)])
        while q:
            node, hd = q.popleft()
            bottom_map[hd] = node.val
            if node.left: q.append((node.left, hd - 1))
            if node.right: q.append((node.right, hd + 1))
        return [bottom_map[hd] for hd in sorted(bottom_map.keys())]""",
        """function bottomView(root: TreeNode | null): number[] {
    if (!root) return [];
    const map = new Map<number, number>();
    const q: [TreeNode, number][] = [[root, 0]];
    while (q.length > 0) {
        const [node, hd] = q.shift()!;
        map.set(hd, node.val);
        if (node.left) q.push([node.left, hd - 1]);
        if (node.right) q.push([node.right, hd + 1]);
    }
    const sortedHds = Array.from(map.keys()).sort((a, b) => a - b);
    return sortedHds.map(hd => map.get(hd)!);
}"""
    )
]

# 20384: Top View
TREE_SOLUTIONS[20384] = [
    make_approach(
        "BFS with Horizontal Distance (First-Seen Only)",
        "Queue pairs (node, hd). If hd has not been recorded in map yet, record node.val as top view at hd.",
        "O(N log N)", "O(N)",
        """class Solution {
public:
    vector<int> topView(TreeNode* root) {
        vector<int> res;
        if (!root) return res;
        map<int, int> topNodes;
        queue<pair<TreeNode*, int>> q;
        q.push({root, 0});
        while (!q.empty()) {
            auto [node, hd] = q.front(); q.pop();
            if (topNodes.find(hd) == topNodes.end()) topNodes[hd] = node->val;
            if (node->left) q.push({node->left, hd - 1});
            if (node->right) q.push({node->right, hd + 1});
        }
        for (auto& [hd, val] : topNodes) res.push_back(val);
        return res;
    }
};""",
        """class Solution {
    public ArrayList<Integer> topView(TreeNode root) {
        ArrayList<Integer> res = new ArrayList<>();
        if (root == null) return res;
        TreeMap<Integer, Integer> map = new TreeMap<>();
        Queue<Pair<TreeNode, Integer>> q = new LinkedList<>();
        q.offer(new Pair<>(root, 0));
        while (!q.isEmpty()) {
            Pair<TreeNode, Integer> p = q.poll();
            TreeNode node = p.getKey();
            int hd = p.getValue();
            if (!map.containsKey(hd)) map.put(hd, node.val);
            if (node.left != null) q.offer(new Pair<>(node.left, hd - 1));
            if (node.right != null) q.offer(new Pair<>(node.right, hd + 1));
        }
        for (int val : map.values()) res.add(val);
        return res;
    }
}""",
        """class Solution:
    def topView(self, root: Optional[TreeNode]) -> List[int]:
        if not root: return []
        top_map = {}
        q = collections.deque([(root, 0)])
        while q:
            node, hd = q.popleft()
            if hd not in top_map: top_map[hd] = node.val
            if node.left: q.append((node.left, hd - 1))
            if node.right: q.append((node.right, hd + 1))
        return [top_map[hd] for hd in sorted(top_map.keys())]""",
        """function topView(root: TreeNode | null): number[] {
    if (!root) return [];
    const map = new Map<number, number>();
    const q: [TreeNode, number][] = [[root, 0]];
    while (q.length > 0) {
        const [node, hd] = q.shift()!;
        if (!map.has(hd)) map.set(hd, node.val);
        if (node.left) q.push([node.left, hd - 1]);
        if (node.right) q.push([node.right, hd + 1]);
    }
    const sortedHds = Array.from(map.keys()).sort((a, b) => a - b);
    return sortedHds.map(hd => map.get(hd)!);
}"""
    )
]

# 20386: Spiral Level Order (Zigzag)
TREE_SOLUTIONS[20386] = [
    make_approach(
        "Zigzag Level Order Traversal",
        "Traverse level by level. Reverse the order of elements for odd indexed levels before adding to the result list.",
        "O(N)", "O(N)",
        """class Solution {
public:
    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
        vector<vector<int>> res;
        if (!root) return res;
        queue<TreeNode*> q;
        q.push(root);
        bool leftToRight = true;
        while (!q.empty()) {
            int sz = q.size();
            vector<int> level(sz);
            for (int i = 0; i < sz; i++) {
                TreeNode* curr = q.front(); q.pop();
                int idx = leftToRight ? i : (sz - 1 - i);
                level[idx] = curr->val;
                if (curr->left) q.push(curr->left);
                if (curr->right) q.push(curr->right);
            }
            res.push_back(level);
            leftToRight = !leftToRight;
        }
        return res;
    }
};""",
        """class Solution {
    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        boolean leftToRight = true;
        while (!q.isEmpty()) {
            int sz = q.size();
            Integer[] level = new Integer[sz];
            for (int i = 0; i < sz; i++) {
                TreeNode curr = q.poll();
                int idx = leftToRight ? i : (sz - 1 - i);
                level[idx] = curr.val;
                if (curr.left != null) q.offer(curr.left);
                if (curr.right != null) q.offer(curr.right);
            }
            res.add(Arrays.asList(level));
            leftToRight = !leftToRight;
        }
        return res;
    }
}""",
        """class Solution:
    def zigzagLevelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root: return []
        res = []
        q = collections.deque([root])
        left_to_right = True
        while q:
            sz = len(q)
            level = [0] * sz
            for i in range(sz):
                node = q.popleft()
                idx = i if left_to_right else (sz - 1 - i)
                level[idx] = node.val
                if node.left: q.append(node.left)
                if node.right: q.append(node.right)
            res.append(level)
            left_to_right = not left_to_right
        return res""",
        """function zigzagLevelOrder(root: TreeNode | null): number[][] {
    if (!root) return [];
    const res: number[][] = [];
    const q: TreeNode[] = [root];
    let leftToRight = true;
    while (q.length > 0) {
        const sz = q.length;
        const level = new Array<number>(sz);
        for (let i = 0; i < sz; i++) {
            const curr = q.shift()!;
            const idx = leftToRight ? i : (sz - 1 - i);
            level[idx] = curr.val;
            if (curr.left) q.push(curr.left);
            if (curr.right) q.push(curr.right);
        }
        res.push(level);
        leftToRight = !leftToRight;
    }
    return res;
}"""
    )
]

# 20387: LCA (Lowest Common Ancestor in Binary Tree)
TREE_SOLUTIONS[20387] = [
    make_approach(
        "Recursive Lowest Common Ancestor",
        "If current node is null, p, or q, return current node. Recursively search left and right subtrees. If both return non-null, root is LCA; else return non-null child.",
        "O(N)", "O(H)",
        """class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) return root;
        TreeNode* left = lowestCommonAncestor(root->left, p, q);
        TreeNode* right = lowestCommonAncestor(root->right, p, q);
        if (left && right) return root;
        return left ? left : right;
    }
};""",
        """class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}""",
        """class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        if not root or root == p or root == q: return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left and right: return root
        return left if left else right""",
        """function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
    if (!root || root === p || root === q) return root;
    const left = lowestCommonAncestor(root.left, p, q);
    const right = lowestCommonAncestor(root.right, p, q);
    if (left && right) return root;
    return left ? left : right;
}"""
    )
]

# 20388: Distance K (All Nodes Distance K in Binary Tree)
TREE_SOLUTIONS[20388] = [
    make_approach(
        "Parent Pointers Map + BFS from Target",
        "Build parent pointer map using DFS/BFS. Then perform BFS starting at target node, traversing left, right, and parent up to distance K.",
        "O(N)", "O(N)",
        """class Solution {
public:
    vector<int> distanceK(TreeNode* root, TreeNode* target, int k) {
        unordered_map<TreeNode*, TreeNode*> parent;
        queue<TreeNode*> q;
        q.push(root);
        while (!q.empty()) {
            TreeNode* curr = q.front(); q.pop();
            if (curr->left) { parent[curr->left] = curr; q.push(curr->left); }
            if (curr->right) { parent[curr->right] = curr; q.push(curr->right); }
        }
        unordered_set<TreeNode*> visited;
        q.push(target);
        visited.insert(target);
        int dist = 0;
        while (!q.empty()) {
            if (dist == k) break;
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                TreeNode* curr = q.front(); q.pop();
                if (curr->left && !visited.count(curr->left)) {
                    visited.insert(curr->left); q.push(curr->left);
                }
                if (curr->right && !visited.count(curr->right)) {
                    visited.insert(curr->right); q.push(curr->right);
                }
                if (parent.count(curr) && !visited.count(parent[curr])) {
                    visited.insert(parent[curr]); q.push(parent[curr]);
                }
            }
            dist++;
        }
        vector<int> res;
        while (!q.empty()) { res.push_back(q.front()->val); q.pop(); }
        return res;
    }
};""",
        """class Solution {
    public List<Integer> distanceK(TreeNode root, TreeNode target, int k) {
        Map<TreeNode, TreeNode> parent = new HashMap<>();
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            TreeNode curr = q.poll();
            if (curr.left != null) { parent.put(curr.left, curr); q.offer(curr.left); }
            if (curr.right != null) { parent.put(curr.right, curr); q.offer(curr.right); }
        }
        Set<TreeNode> visited = new HashSet<>();
        q.offer(target);
        visited.add(target);
        int dist = 0;
        while (!q.isEmpty()) {
            if (dist == k) break;
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                TreeNode curr = q.poll();
                if (curr.left != null && visited.add(curr.left)) q.offer(curr.left);
                if (curr.right != null && visited.add(curr.right)) q.offer(curr.right);
                if (parent.containsKey(curr) && visited.add(parent.get(curr))) q.offer(parent.get(curr));
            }
            dist++;
        }
        List<Integer> res = new ArrayList<>();
        while (!q.isEmpty()) res.add(q.poll().val);
        return res;
    }
}""",
        """class Solution:
    def distanceK(self, root: TreeNode, target: TreeNode, k: int) -> List[int]:
        parent = {}
        q = collections.deque([root])
        while q:
            curr = q.popleft()
            if curr.left: parent[curr.left] = curr; q.append(curr.left)
            if curr.right: parent[curr.right] = curr; q.append(curr.right)
        visited = {target}
        q = collections.deque([target])
        dist = 0
        while q:
            if dist == k: break
            for _ in range(len(q)):
                curr = q.popleft()
                for neighbor in (curr.left, curr.right, parent.get(curr)):
                    if neighbor and neighbor not in visited:
                        visited.add(neighbor)
                        q.append(neighbor)
            dist += 1
        return [node.val for node in q]""",
        """function distanceK(root: TreeNode | null, target: TreeNode | null, k: number): number[] {
    if (!root || !target) return [];
    const parent = new Map<TreeNode, TreeNode>();
    const q: TreeNode[] = [root];
    while (q.length > 0) {
        const curr = q.shift()!;
        if (curr.left) { parent.set(curr.left, curr); q.push(curr.left); }
        if (curr.right) { parent.set(curr.right, curr); q.push(curr.right); }
    }
    const visited = new Set<TreeNode>([target]);
    const bq: TreeNode[] = [target];
    let dist = 0;
    while (bq.length > 0) {
        if (dist === k) break;
        const sz = bq.length;
        for (let i = 0; i < sz; i++) {
            const curr = bq.shift()!;
            for (const neighbor of [curr.left, curr.right, parent.get(curr)]) {
                if (neighbor && !visited.has(neighbor)) {
                    visited.add(neighbor);
                    bq.push(neighbor);
                }
            }
        }
        dist++;
    }
    return bq.map(node => node.val);
}"""
    )
]

# 20389: Distributed Candies (Coins in Binary Tree)
TREE_SOLUTIONS[20389] = [
    make_approach(
        "Postorder Coin Balance Calculation",
        "At each node, balance = node.val + left_balance + right_balance - 1. Moves needed = abs(left_balance) + abs(right_balance). Return balance to parent.",
        "O(N)", "O(H)",
        """class Solution {
public:
    int distributeCoins(TreeNode* root) {
        int moves = 0;
        dfs(root, moves);
        return moves;
    }
private:
    int dfs(TreeNode* node, int& moves) {
        if (!node) return 0;
        int l = dfs(node->left, moves);
        int r = dfs(node->right, moves);
        moves += abs(l) + abs(r);
        return node->val + l + r - 1;
    }
};""",
        """class Solution {
    private int moves = 0;
    public int distributeCoins(TreeNode root) {
        dfs(root);
        return moves;
    }
    private int dfs(TreeNode node) {
        if (node == null) return 0;
        int l = dfs(node.left);
        int r = dfs(node.right);
        moves += Math.abs(l) + Math.abs(r);
        return node.val + l + r - 1;
    }
}""",
        """class Solution:
    def distributeCoins(self, root: Optional[TreeNode]) -> int:
        moves = 0
        def dfs(node):
            nonlocal moves
            if not node: return 0
            l = dfs(node.left)
            r = dfs(node.right)
            moves += abs(l) + abs(r)
            return node.val + l + r - 1
        dfs(root)
        return moves""",
        """function distributeCoins(root: TreeNode | null): number {
    let moves = 0;
    function dfs(node: TreeNode | null): number {
        if (!node) return 0;
        const l = dfs(node.left);
        const r = dfs(node.right);
        moves += Math.abs(l) + Math.abs(r);
        return node.val + l + r - 1;
    }
    dfs(root);
    return moves;
}"""
    )
]

# 20390: Subtree of Another Tree
TREE_SOLUTIONS[20390] = [
    make_approach(
        "DFS Subtree Match",
        "At each node of root, check if isSameTree(root, subRoot). If not, recursively check root.left or root.right.",
        "O(N * M)", "O(H)",
        """class Solution {
public:
    bool isSame(TreeNode* a, TreeNode* b) {
        if (!a && !b) return true;
        if (!a || !b) return false;
        return (a->val == b->val) && isSame(a->left, b->left) && isSame(a->right, b->right);
    }
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!root) return false;
        if (isSame(root, subRoot)) return true;
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);
    }
};""",
        """class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (root == null) return false;
        if (isSame(root, subRoot)) return true;
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
    }
    private boolean isSame(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null) return false;
        return (a.val == b.val) && isSame(a.left, b.left) && isSame(a.right, b.right);
    }
}""",
        """class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        if not root: return False
        if self.isSame(root, subRoot): return True
        return self.isSubtree(root.left, subRoot) or self.isSubtree(root.right, subRoot)

    def isSame(self, a, b):
        if not a and not b: return True
        if not a or not b: return False
        return (a.val == b.val) and self.isSame(a.left, b.left) and self.isSame(a.right, b.right)""",
        """function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
    if (!root) return false;
    function isSame(a: TreeNode | null, b: TreeNode | null): boolean {
        if (!a && !b) return true;
        if (!a || !b) return false;
        return (a.val === b.val) && isSame(a.left, b.left) && isSame(a.right, b.right);
    }
    if (isSame(root, subRoot)) return true;
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}"""
    )
]

print(f"Loaded {len(TREE_SOLUTIONS)} Binary Tree solutions!")
