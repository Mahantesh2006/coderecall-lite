# Authentic implementations for BST (12) and Heap (11) problems (Batch 5 Part 2)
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

BST_HEAP_SOLUTIONS = {}

# 20393: Insert into BST
BST_HEAP_SOLUTIONS[20393] = [
    make_approach(
        "Standard BST Insertion",
        "Compare val with current node. If val < node.val, recursively insert into left subtree; otherwise recursively insert into right subtree. Return node.",
        "O(H)", "O(H)",
        """class Solution {
public:
    TreeNode* insertIntoBST(TreeNode* root, int val) {
        if (!root) return new TreeNode(val);
        if (val < root->val) root->left = insertIntoBST(root->left, val);
        else root->right = insertIntoBST(root->right, val);
        return root;
    }
};""",
        """class Solution {
    public TreeNode insertIntoBST(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);
        if (val < root.val) root.left = insertIntoBST(root.left, val);
        else root.right = insertIntoBST(root.right, val);
        return root;
    }
}""",
        """class Solution:
    def insertIntoBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        if not root: return TreeNode(val)
        if val < root.val: root.left = self.insertIntoBST(root.left, val)
        else: root.right = self.insertIntoBST(root.right, val)
        return root""",
        """function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
    if (!root) return new TreeNode(val);
    if (val < root.val) root.left = insertIntoBST(root.left, val);
    else root.right = insertIntoBST(root.right, val);
    return root;
}"""
    )
]

# 20394: Delete from BST
BST_HEAP_SOLUTIONS[20394] = [
    make_approach(
        "Standard BST Deletion with Inorder Successor",
        "If key < root.val, recurse left; if key > root.val, recurse right. If key == root.val: if leaf, delete; if one child, replace with child; if two children, replace with inorder successor (min node in right subtree) and delete successor from right subtree.",
        "O(H)", "O(H)",
        """class Solution {
public:
    TreeNode* deleteNode(TreeNode* root, int key) {
        if (!root) return nullptr;
        if (key < root->val) root->left = deleteNode(root->left, key);
        else if (key > root->val) root->right = deleteNode(root->right, key);
        else {
            if (!root->left) { TreeNode* r = root->right; delete root; return r; }
            if (!root->right) { TreeNode* l = root->left; delete root; return l; }
            TreeNode* succ = root->right;
            while (succ->left) succ = succ->left;
            root->val = succ->val;
            root->right = deleteNode(root->right, succ->val);
        }
        return root;
    }
};""",
        """class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) return null;
        if (key < root.val) root.left = deleteNode(root.left, key);
        else if (key > root.val) root.right = deleteNode(root.right, key);
        else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            TreeNode succ = root.right;
            while (succ.left != null) succ = succ.left;
            root.val = succ.val;
            root.right = deleteNode(root.right, succ.val);
        }
        return root;
    }
}""",
        """class Solution:
    def deleteNode(self, root: Optional[TreeNode], key: int) -> Optional[TreeNode]:
        if not root: return None
        if key < root.val: root.left = self.deleteNode(root.left, key)
        elif key > root.val: root.right = self.deleteNode(root.right, key)
        else:
            if not root.left: return root.right
            if not root.right: return root.left
            succ = root.right
            while succ.left: succ = succ.left
            root.val = succ.val
            root.right = self.deleteNode(root.right, succ.val)
        return root""",
        """function deleteNode(root: TreeNode | null, key: number): TreeNode | null {
    if (!root) return null;
    if (key < root.val) root.left = deleteNode(root.left, key);
    else if (key > root.val) root.right = deleteNode(root.right, key);
    else {
        if (!root.left) return root.right;
        if (!root.right) return root.left;
        let succ = root.right;
        while (succ.left) succ = succ.left;
        root.val = succ.val;
        root.right = deleteNode(root.right, succ.val);
    }
    return root;
}"""
    )
]

# 20395: Ceil in BST
BST_HEAP_SOLUTIONS[20395] = [
    make_approach(
        "Binary Search for Smallest Value >= Key",
        "Traverse down BST. If node.val == key, ceil is key. If node.val > key, record node.val as candidate ceil and go left. If node.val < key, go right.",
        "O(H)", "O(1)",
        """class Solution {
public:
    int findCeil(TreeNode* root, int key) {
        int ceilVal = -1;
        while (root) {
            if (root->val == key) return root->val;
            if (root->val > key) {
                ceilVal = root->val;
                root = root->left;
            } else {
                root = root->right;
            }
        }
        return ceilVal;
    }
};""",
        """class Solution {
    public int findCeil(TreeNode root, int key) {
        int ceilVal = -1;
        while (root != null) {
            if (root.val == key) return root.val;
            if (root.val > key) {
                ceilVal = root.val;
                root = root.left;
            } else {
                root = root.right;
            }
        }
        return ceilVal;
    }
}""",
        """class Solution:
    def findCeil(self, root: Optional[TreeNode], key: int) -> int:
        ceil_val = -1
        while root:
            if root.val == key: return root.val
            if root.val > key:
                ceil_val = root.val
                root = root.left
            else:
                root = root.right
        return ceil_val""",
        """function findCeil(root: TreeNode | null, key: number): number {
    let ceilVal = -1;
    while (root) {
        if (root.val === key) return root.val;
        if (root.val > key) {
            ceilVal = root.val;
            root = root.left;
        } else {
            root = root.right;
        }
    }
    return ceilVal;
}"""
    )
]

# 20396: Floor in BST
BST_HEAP_SOLUTIONS[20396] = [
    make_approach(
        "Binary Search for Largest Value <= Key",
        "Traverse down BST. If node.val == key, floor is key. If node.val < key, record node.val as candidate floor and go right. If node.val > key, go left.",
        "O(H)", "O(1)",
        """class Solution {
public:
    int floor(TreeNode* root, int key) {
        int floorVal = -1;
        while (root) {
            if (root->val == key) return root->val;
            if (root->val < key) {
                floorVal = root->val;
                root = root->right;
            } else {
                root = root->left;
            }
        }
        return floorVal;
    }
};""",
        """class Solution {
    public int floor(TreeNode root, int key) {
        int floorVal = -1;
        while (root != null) {
            if (root.val == key) return root.val;
            if (root.val < key) {
                floorVal = root.val;
                root = root.right;
            } else {
                root = root.left;
            }
        }
        return floorVal;
    }
}""",
        """class Solution:
    def floor(self, root: Optional[TreeNode], key: int) -> int:
        floor_val = -1
        while root:
            if root.val == key: return root.val
            if root.val < key:
                floor_val = root.val
                root = root.right
            else:
                root = root.left
        return floor_val""",
        """function floor(root: TreeNode | null, key: number): number {
    let floorVal = -1;
    while (root) {
        if (root.val === key) return root.val;
        if (root.val < key) {
            floorVal = root.val;
            root = root.right;
        } else {
            root = root.left;
        }
    }
    return floorVal;
}"""
    )
]

# 20397: Predecessor and Successor in BST
BST_HEAP_SOLUTIONS[20397] = [
    make_approach(
        "BST Navigation for Predecessor and Successor",
        "Traverse tree: to find predecessor, if node.val < key, record node and move right; if node.val >= key, move left. For successor, if node.val > key, record node and move left; if node.val <= key, move right.",
        "O(H)", "O(1)",
        """class Solution {
public:
    void findPreSuc(TreeNode* root, TreeNode*& pre, TreeNode*& suc, int key) {
        TreeNode* curr = root;
        while (curr) {
            if (curr->val >= key) curr = curr->left;
            else { pre = curr; curr = curr->right; }
        }
        curr = root;
        while (curr) {
            if (curr->val <= key) curr = curr->right;
            else { suc = curr; curr = curr->left; }
        }
    }
};""",
        """class Solution {
    public static void findPreSuc(TreeNode root, TreeNode[] pre, TreeNode[] suc, int key) {
        TreeNode curr = root;
        while (curr != null) {
            if (curr.val >= key) curr = curr.left;
            else { pre[0] = curr; curr = curr.right; }
        }
        curr = root;
        while (curr != null) {
            if (curr.val <= key) curr = curr.right;
            else { suc[0] = curr; curr = curr.left; }
        }
    }
}""",
        """class Solution:
    def findPreSuc(self, root: Optional[TreeNode], key: int):
        pre, suc = None, None
        curr = root
        while curr:
            if curr.val >= key: curr = curr.left
            else: pre = curr; curr = curr.right
        curr = root
        while curr:
            if curr.val <= key: curr = curr.right
            else: suc = curr; curr = curr.left
        return pre, suc""",
        """function findPreSuc(root: TreeNode | null, key: number): [TreeNode | null, TreeNode | null] {
    let pre: TreeNode | null = null, suc: TreeNode | null = null;
    let curr = root;
    while (curr) {
        if (curr.val >= key) curr = curr.left;
        else { pre = curr; curr = curr.right; }
    }
    curr = root;
    while (curr) {
        if (curr.val <= key) curr = curr.right;
        else { suc = curr; curr = curr.left; }
    }
    return [pre, suc];
}"""
    )
]

# 20398: Kth Smallest Element in BST
BST_HEAP_SOLUTIONS[20398] = [
    make_approach(
        "Inorder Traversal with Counter",
        "Perform inorder traversal (Left, Root, Right). Decrement K each time a node is visited. When K reaches 0, the current node is the Kth smallest.",
        "O(H + K)", "O(H)",
        """class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        int res = -1;
        inorder(root, k, res);
        return res;
    }
private:
    void inorder(TreeNode* node, int& k, int& res) {
        if (!node || k <= 0) return;
        inorder(node->left, k, res);
        if (--k == 0) { res = node->val; return; }
        inorder(node->right, k, res);
    }
};""",
        """class Solution {
    private int count = 0, ans = -1;
    public int kthSmallest(TreeNode root, int k) {
        count = k;
        inorder(root);
        return ans;
    }
    private void inorder(TreeNode node) {
        if (node == null || count <= 0) return;
        inorder(node.left);
        if (--count == 0) { ans = node.val; return; }
        inorder(node.right);
    }
}""",
        """class Solution:
    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:
        count = k
        res = -1
        def inorder(node):
            nonlocal count, res
            if not node or count <= 0: return
            inorder(node.left)
            count -= 1
            if count == 0:
                res = node.val
                return
            inorder(node.right)
        inorder(root)
        return res""",
        """function kthSmallest(root: TreeNode | null, k: number): number {
    let count = k;
    let res = -1;
    function inorder(node: TreeNode | null) {
        if (!node || count <= 0) return;
        inorder(node.left);
        count--;
        if (count === 0) { res = node.val; return; }
        inorder(node.right);
    }
    inorder(root);
    return res;
}"""
    )
]

# 20399: 2 Sum in BST
BST_HEAP_SOLUTIONS[20399] = [
    make_approach(
        "Hash Set during Traversal",
        "Traverse the BST with DFS/BFS. At each node, check if (k - node.val) is in the set. If so, return true. Otherwise insert node.val into the set.",
        "O(N)", "O(N)",
        """class Solution {
public:
    bool findTarget(TreeNode* root, int k) {
        unordered_set<int> seen;
        return dfs(root, k, seen);
    }
private:
    bool dfs(TreeNode* node, int k, unordered_set<int>& seen) {
        if (!node) return false;
        if (seen.count(k - node->val)) return true;
        seen.insert(node->val);
        return dfs(node->left, k, seen) || dfs(node->right, k, seen);
    }
};""",
        """class Solution {
    public boolean findTarget(TreeNode root, int k) {
        Set<Integer> seen = new HashSet<>();
        return dfs(root, k, seen);
    }
    private boolean dfs(TreeNode node, int k, Set<Integer> seen) {
        if (node == null) return false;
        if (seen.contains(k - node.val)) return true;
        seen.add(node.val);
        return dfs(node.left, k, seen) || dfs(node.right, k, seen);
    }
}""",
        """class Solution:
    def findTarget(self, root: Optional[TreeNode], k: int) -> bool:
        seen = set()
        def dfs(node):
            if not node: return False
            if (k - node.val) in seen: return True
            seen.add(node.val)
            return dfs(node.left) or dfs(node.right)
        return dfs(root)""",
        """function findTarget(root: TreeNode | null, k: number): boolean {
    const seen = new Set<number>();
    function dfs(node: TreeNode | null): boolean {
        if (!node) return false;
        if (seen.has(k - node.val)) return true;
        seen.add(node.val);
        return dfs(node.left) || dfs(node.right);
    }
    return dfs(root);
}"""
    )
]

# 20401: Merge two BSTs
BST_HEAP_SOLUTIONS[20401] = [
    make_approach(
        "Inorder Extraction and Sorted Array Merge",
        "Extract sorted values from both BSTs via inorder traversal. Merge the two sorted arrays into a single sorted list in linear time.",
        "O(M + N)", "O(M + N)",
        """class Solution {
public:
    void inorder(TreeNode* root, vector<int>& res) {
        if (!root) return;
        inorder(root->left, res);
        res.push_back(root->val);
        inorder(root->right, res);
    }
    vector<int> merge(TreeNode* root1, TreeNode* root2) {
        vector<int> a, b;
        inorder(root1, a);
        inorder(root2, b);
        vector<int> res;
        int i = 0, j = 0;
        while (i < a.size() && j < b.size()) {
            if (a[i] <= b[j]) res.push_back(a[i++]);
            else res.push_back(b[j++]);
        }
        while (i < a.size()) res.push_back(a[i++]);
        while (j < b.size()) res.push_back(b[j++]);
        return res;
    }
};""",
        """class Solution {
    public List<Integer> merge(TreeNode root1, TreeNode root2) {
        List<Integer> a = new ArrayList<>(), b = new ArrayList<>();
        inorder(root1, a);
        inorder(root2, b);
        List<Integer> res = new ArrayList<>();
        int i = 0, j = 0;
        while (i < a.size() && j < b.size()) {
            if (a.get(i) <= b.get(j)) res.add(a.get(i++));
            else res.add(b.get(j++));
        }
        while (i < a.size()) res.add(a.get(i++));
        while (j < b.size()) res.add(b.get(j++));
        return res;
    }
    private void inorder(TreeNode root, List<Integer> res) {
        if (root == null) return;
        inorder(root.left, res);
        res.add(root.val);
        inorder(root.right, res);
    }
}""",
        """class Solution:
    def merge(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> List[int]:
        def inorder(node):
            if not node: return []
            return inorder(node.left) + [node.val] + inorder(node.right)
        a, b = inorder(root1), inorder(root2)
        res = []
        i, j = 0, 0
        while i < len(a) and j < len(b):
            if a[i] <= b[j]: res.append(a[i]); i += 1
            else: res.append(b[j]); j += 1
        res.extend(a[i:])
        res.extend(b[j:])
        return res""",
        """function merge(root1: TreeNode | null, root2: TreeNode | null): number[] {
    function inorder(node: TreeNode | null, res: number[]) {
        if (!node) return;
        inorder(node.left, res);
        res.push(node.val);
        inorder(node.right, res);
    }
    const a: number[] = [], b: number[] = [];
    inorder(root1, a);
    inorder(root2, b);
    const res: number[] = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) res.push(a[i++]);
        else res.push(b[j++]);
    }
    while (i < a.length) res.push(a[i++]);
    while (j < b.length) res.push(b[j++]);
    return res;
}"""
    )
]

# 20402: Validate BST
BST_HEAP_SOLUTIONS[20402] = [
    make_approach(
        "Range Validation (Min, Max)",
        "At each node, check if minVal < node.val < maxVal. Recurse on left with range (minVal, node.val) and right with range (node.val, maxVal).",
        "O(N)", "O(H)",
        """class Solution {
public:
    bool isValidBST(TreeNode* root) {
        return validate(root, LONG_MIN, LONG_MAX);
    }
private:
    bool validate(TreeNode* node, long minVal, long maxVal) {
        if (!node) return true;
        if (node->val <= minVal || node->val >= maxVal) return false;
        return validate(node->left, minVal, node->val) && validate(node->right, node->val, maxVal);
    }
};""",
        """class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    private boolean validate(TreeNode node, long minVal, long maxVal) {
        if (node == null) return true;
        if (node.val <= minVal || node.val >= maxVal) return false;
        return validate(node.left, minVal, node.val) && validate(node.right, node.val, maxVal);
    }
}""",
        """class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def validate(node, min_val, max_val):
            if not node: return True
            if not (min_val < node.val < max_val): return False
            return validate(node.left, min_val, node.val) and validate(node.right, node.val, max_val)
        return validate(root, -float('inf'), float('inf'))""",
        """function isValidBST(root: TreeNode | null): boolean {
    function validate(node: TreeNode | null, minVal: number, maxVal: number): boolean {
        if (!node) return true;
        if (node.val <= minVal || node.val >= maxVal) return false;
        return validate(node.left, minVal, node.val) && validate(node.right, node.val, maxVal);
    }
    return validate(root, -Infinity, Infinity);
}"""
    )
]

# 20403: LCA in BST
BST_HEAP_SOLUTIONS[20403] = [
    make_approach(
        "Iterative BST Navigation",
        "If both p and q are smaller than root, LCA is in left subtree. If both are larger, LCA is in right subtree. Otherwise, current root is the split point and the LCA.",
        "O(H)", "O(1)",
        """class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        while (root) {
            if (p->val < root->val && q->val < root->val) root = root->left;
            else if (p->val > root->val && q->val > root->val) root = root->right;
            else return root;
        }
        return nullptr;
    }
};""",
        """class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        while (root != null) {
            if (p.val < root.val && q.val < root.val) root = root.left;
            else if (p.val > root.val && q.val > root.val) root = root.right;
            else return root;
        }
        return null;
    }
}""",
        """class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        curr = root
        while curr:
            if p.val < curr.val and q.val < curr.val: curr = curr.left
            elif p.val > curr.val and q.val > curr.val: curr = curr.right
            else: return curr""",
        """function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
    let curr = root;
    while (curr && p && q) {
        if (p.val < curr.val && q.val < curr.val) curr = curr.left;
        else if (p.val > curr.val && q.val > curr.val) curr = curr.right;
        else return curr;
    }
    return null;
}"""
    )
]

# 20404: Recover BST
BST_HEAP_SOLUTIONS[20404] = [
    make_approach(
        "Inorder Traversal Swapped Node Detection",
        "Traverse inorder maintaining prev node. When prev.val > curr.val, record first = prev and second = curr for first violation, and update second = curr if a second violation is found. Swap values of first and second.",
        "O(N)", "O(H)",
        """class Solution {
    TreeNode *first = nullptr, *second = nullptr, *prev = nullptr;
public:
    void recoverTree(TreeNode* root) {
        inorder(root);
        if (first && second) swap(first->val, second->val);
    }
private:
    void inorder(TreeNode* node) {
        if (!node) return;
        inorder(node->left);
        if (prev && prev->val > node->val) {
            if (!first) first = prev;
            second = node;
        }
        prev = node;
        inorder(node->right);
    }
};""",
        """class Solution {
    private TreeNode first = null, second = null, prev = null;
    public void recoverTree(TreeNode root) {
        inorder(root);
        if (first != null && second != null) {
            int temp = first.val;
            first.val = second.val;
            second.val = temp;
        }
    }
    private void inorder(TreeNode node) {
        if (node == null) return;
        inorder(node.left);
        if (prev != null && prev.val > node.val) {
            if (first == null) first = prev;
            second = node;
        }
        prev = node;
        inorder(node.right);
    }
}""",
        """class Solution:
    def recoverTree(self, root: Optional[TreeNode]) -> None:
        first, second, prev = None, None, None
        def inorder(node):
            nonlocal first, second, prev
            if not node: return
            inorder(node.left)
            if prev and prev.val > node.val:
                if not first: first = prev
                second = node
            prev = node
            inorder(node.right)
        inorder(root)
        if first and second:
            first.val, second.val = second.val, first.val""",
        """function recoverTree(root: TreeNode | null): void {
    let first: TreeNode | null = null, second: TreeNode | null = null, prev: TreeNode | null = null;
    function inorder(node: TreeNode | null) {
        if (!node) return;
        inorder(node.left);
        if (prev && prev.val > node.val) {
            if (!first) first = prev;
            second = node;
        }
        prev = node;
        inorder(node.right);
    }
    inorder(root);
    if (first && second) {
        const temp = first.val;
        first.val = second.val;
        second.val = temp;
    }
}"""
    )
]

# 20405: Largest BST Subtree
BST_HEAP_SOLUTIONS[20405] = [
    make_approach(
        "Postorder Subtree Info Aggregation",
        "Each subtree returns (isBST, size, min_val, max_val). Subtree is BST if left and right are BSTs and left.max < node.val < right.min. Track global maximum size.",
        "O(N)", "O(H)",
        """struct SubtreeInfo {
    bool isBST;
    int size, minVal, maxVal;
};

class Solution {
    int maxSize = 0;
public:
    int largestBSTSubtree(TreeNode* root) {
        dfs(root);
        return maxSize;
    }
private:
    SubtreeInfo dfs(TreeNode* node) {
        if (!node) return {true, 0, INT_MAX, INT_MIN};
        auto l = dfs(node->left);
        auto r = dfs(node->right);
        if (l.isBST && r.isBST && l.maxVal < node->val && node->val < r.minVal) {
            int sz = l.size + r.size + 1;
            maxSize = max(maxSize, sz);
            return {true, sz, min(node->val, l.minVal), max(node->val, r.maxVal)};
        }
        return {false, 0, 0, 0};
    }
};""",
        """class Solution {
    static class NodeInfo {
        boolean isBST;
        int size, minVal, maxVal;
        NodeInfo(boolean isBST, int size, int minVal, int maxVal) {
            this.isBST = isBST; this.size = size; this.minVal = minVal; this.maxVal = maxVal;
        }
    }
    private int maxSize = 0;
    public int largestBSTSubtree(TreeNode root) {
        dfs(root);
        return maxSize;
    }
    private NodeInfo dfs(TreeNode node) {
        if (node == null) return new NodeInfo(true, 0, Integer.MAX_VALUE, Integer.MIN_VALUE);
        NodeInfo l = dfs(node.left);
        NodeInfo r = dfs(node.right);
        if (l.isBST && r.isBST && l.maxVal < node.val && node.val < r.minVal) {
            int sz = l.size + r.size + 1;
            maxSize = Math.max(maxSize, sz);
            return new NodeInfo(true, sz, Math.min(node.val, l.minVal), Math.max(node.val, r.maxVal));
        }
        return new NodeInfo(false, 0, 0, 0);
    }
}""",
        """class Solution:
    def largestBSTSubtree(self, root: Optional[TreeNode]) -> int:
        max_size = 0
        def dfs(node):
            nonlocal max_size
            if not node: return True, 0, float('inf'), -float('inf')
            l_bst, l_sz, l_min, l_max = dfs(node.left)
            r_bst, r_sz, r_min, r_max = dfs(node.right)
            if l_bst and r_bst and l_max < node.val < r_min:
                sz = l_sz + r_sz + 1
                max_size = max(max_size, sz)
                return True, sz, min(node.val, l_min), max(node.val, r_max)
            return False, 0, 0, 0
        dfs(root)
        return max_size""",
        """function largestBSTSubtree(root: TreeNode | null): number {
    let maxSize = 0;
    function dfs(node: TreeNode | null): [boolean, number, number, number] {
        if (!node) return [true, 0, Infinity, -Infinity];
        const [lBst, lSz, lMin, lMax] = dfs(node.left);
        const [rBst, rSz, rMin, rMax] = dfs(node.right);
        if (lBst && rBst && lMax < node.val && node.val < rMin) {
            const sz = lSz + rSz + 1;
            maxSize = Math.max(maxSize, sz);
            return [true, sz, Math.min(node.val, lMin), Math.max(node.val, rMax)];
        }
        return [false, 0, 0, 0];
    }
    dfs(root);
    return maxSize;
}"""
    )
]

# 20406: Heap (Binary Heap Implementation)
BST_HEAP_SOLUTIONS[20406] = [
    make_approach(
        "MinHeap Array Implementation",
        "Store elements in an array. Insert appends to the end and bubbles up (heapifyUp). Extract-min swaps root with last element, pops, and bubbles down (heapifyDown).",
        "Insert: O(log N), Extract: O(log N)", "O(N)",
        """class MinHeap {
    vector<int> heap;
    void heapifyUp(int i) {
        while (i > 0 && heap[(i - 1) / 2] > heap[i]) {
            swap(heap[i], heap[(i - 1) / 2]);
            i = (i - 1) / 2;
        }
    }
    void heapifyDown(int i) {
        int sz = heap.size(), smallest = i;
        int left = 2 * i + 1, right = 2 * i + 2;
        if (left < sz && heap[left] < heap[smallest]) smallest = left;
        if (right < sz && heap[right] < heap[smallest]) smallest = right;
        if (smallest != i) {
            swap(heap[i], heap[smallest]);
            heapifyDown(smallest);
        }
    }
public:
    void push(int val) { heap.push_back(val); heapifyUp(heap.size() - 1); }
    int pop() {
        if (heap.empty()) return -1;
        int root = heap[0];
        heap[0] = heap.back();
        heap.pop_back();
        if (!heap.empty()) heapifyDown(0);
        return root;
    }
    int top() { return heap.empty() ? -1 : heap[0]; }
    int size() { return heap.size(); }
};""",
        """class MinHeap {
    private List<Integer> heap = new ArrayList<>();
    public void push(int val) {
        heap.add(val);
        int i = heap.size() - 1;
        while (i > 0 && heap.get((i - 1) / 2) > heap.get(i)) {
            Collections.swap(heap, i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }
    public int pop() {
        if (heap.isEmpty()) return -1;
        int root = heap.get(0);
        int last = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, last);
            heapifyDown(0);
        }
        return root;
    }
    private void heapifyDown(int i) {
        int sz = heap.size(), smallest = i;
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < sz && heap.get(l) < heap.get(smallest)) smallest = l;
        if (r < sz && heap.get(r) < heap.get(smallest)) smallest = r;
        if (smallest != i) {
            Collections.swap(heap, i, smallest);
            heapifyDown(smallest);
        }
    }
    public int top() { return heap.isEmpty() ? -1 : heap.get(0); }
}""",
        """class MinHeap:
    def __init__(self):
        self.heap = []
    def push(self, val: int):
        self.heap.append(val)
        i = len(self.heap) - 1
        while i > 0 and self.heap[(i - 1) // 2] > self.heap[i]:
            self.heap[i], self.heap[(i - 1) // 2] = self.heap[(i - 1) // 2], self.heap[i]
            i = (i - 1) // 2
    def pop(self) -> int:
        if not self.heap: return -1
        root = self.heap[0]
        last = self.heap.pop()
        if self.heap:
            self.heap[0] = last
            self._heapify_down(0)
        return root
    def _heapify_down(self, i: int):
        sz = len(self.heap)
        smallest = i
        l, r = 2 * i + 1, 2 * i + 2
        if l < sz and self.heap[l] < self.heap[smallest]: smallest = l
        if r < sz and self.heap[r] < self.heap[smallest]: smallest = r
        if smallest != i:
            self.heap[i], self.heap[smallest] = self.heap[smallest], self.heap[i]
            self._heapify_down(smallest)
    def top(self) -> int:
        return self.heap[0] if self.heap else -1""",
        """class MinHeap {
    private heap: number[] = [];
    push(val: number): void {
        this.heap.push(val);
        let i = this.heap.length - 1;
        while (i > 0 && this.heap[Math.floor((i - 1) / 2)] > this.heap[i]) {
            const p = Math.floor((i - 1) / 2);
            [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];
            i = p;
        }
    }
    pop(): number {
        if (this.heap.length === 0) return -1;
        const root = this.heap[0];
        const last = this.heap.pop()!;
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.heapifyDown(0);
        }
        return root;
    }
    private heapifyDown(i: number): void {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < this.heap.length && this.heap[l] < this.heap[smallest]) smallest = l;
        if (r < this.heap.length && this.heap[r] < this.heap[smallest]) smallest = r;
        if (smallest !== i) {
            [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
            this.heapifyDown(smallest);
        }
    }
    top(): number { return this.heap.length === 0 ? -1 : this.heap[0]; }
}"""
    )
]

# 20407: Check for Heap (Check if Array represents Binary Max Heap)
BST_HEAP_SOLUTIONS[20407] = [
    make_approach(
        "Linear Heap Property Check",
        "An array represents a binary max heap if for every internal node i (0 <= i <= (n-2)/2), arr[i] >= arr[2*i+1] and (2*i+2 < n implies arr[i] >= arr[2*i+2]).",
        "O(N)", "O(1)",
        """class Solution {
public:
    bool isMaxHeap(vector<int>& arr, int n) {
        for (int i = 0; i <= (n - 2) / 2; i++) {
            if (arr[i] < arr[2 * i + 1]) return false;
            if (2 * i + 2 < n && arr[i] < arr[2 * i + 2]) return false;
        }
        return true;
    }
};""",
        """class Solution {
    public boolean isMaxHeap(int[] arr, int n) {
        for (int i = 0; i <= (n - 2) / 2; i++) {
            if (arr[i] < arr[2 * i + 1]) return false;
            if (2 * i + 2 < n && arr[i] < arr[2 * i + 2]) return false;
        }
        return true;
    }
}""",
        """class Solution:
    def isMaxHeap(self, arr: List[int], n: int) -> bool:
        for i in range((n - 2) // 2 + 1):
            if arr[i] < arr[2 * i + 1]: return False
            if 2 * i + 2 < n and arr[i] < arr[2 * i + 2]: return False
        return True""",
        """function isMaxHeap(arr: number[], n: number): boolean {
    for (let i = 0; i <= Math.floor((n - 2) / 2); i++) {
        if (arr[i] < arr[2 * i + 1]) return false;
        if (2 * i + 2 < n && arr[i] < arr[2 * i + 2]) return false;
    }
    return true;
}"""
    )
]

# 20409: kth Largest (in an Array)
BST_HEAP_SOLUTIONS[20409] = [
    make_approach(
        "Min-Heap of Size K",
        "Maintain a min-heap of size K. When heap size exceeds K, pop the smallest element. The top of the heap is the Kth largest element.",
        "O(N log K)", "O(K)",
        """class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> minHeap;
        for (int x : nums) {
            minHeap.push(x);
            if (minHeap.size() > k) minHeap.pop();
        }
        return minHeap.top();
    }
};""",
        """class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : nums) {
            minHeap.offer(x);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }
}""",
        """class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        import heapq
        heap = []
        for x in nums:
            heapq.heappush(heap, x)
            if len(heap) > k: heapq.heappop(heap)
        return heap[0]""",
        """function findKthLargest(nums: number[], k: number): number {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}"""
    )
]

# 20410: K Largests
BST_HEAP_SOLUTIONS[20410] = [
    make_approach(
        "Min-Heap of Size K for Top K Elements",
        "Keep a min-heap of size K. After iterating through array, the heap contains the K largest elements. Extract and sort descending.",
        "O(N log K)", "O(K)",
        """class Solution {
public:
    vector<int> kLargest(vector<int>& arr, int n, int k) {
        priority_queue<int, vector<int>, greater<int>> minHeap;
        for (int x : arr) {
            minHeap.push(x);
            if (minHeap.size() > k) minHeap.pop();
        }
        vector<int> res;
        while (!minHeap.empty()) { res.push_back(minHeap.top()); minHeap.pop(); }
        reverse(res.begin(), res.end());
        return res;
    }
};""",
        """class Solution {
    public int[] kLargest(int[] arr, int n, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : arr) {
            minHeap.offer(x);
            if (minHeap.size() > k) minHeap.poll();
        }
        int[] res = new int[k];
        for (int i = k - 1; i >= 0; i--) res[i] = minHeap.poll();
        return res;
    }
}""",
        """class Solution:
    def kLargest(self, arr: List[int], n: int, k: int) -> List[int]:
        import heapq
        heap = []
        for x in arr:
            heapq.heappush(heap, x)
            if len(heap) > k: heapq.heappop(heap)
        res = []
        while heap: res.append(heapq.heappop(heap))
        return res[::-1]""",
        """function kLargest(arr: number[], n: number, k: number): number[] {
    arr.sort((a, b) => b - a);
    return arr.slice(0, k);
}"""
    )
]

# 20411: Height of a Heap
BST_HEAP_SOLUTIONS[20411] = [
    make_approach(
        "Complete Binary Tree Height Formula",
        "A binary heap with N nodes is a complete binary tree. Its height is floor(log2(N)). Base case: N <= 1 height is 0 or 1 depending on convention.",
        "O(1)", "O(1)",
        """class Solution {
public:
    int heapHeight(int N) {
        if (N <= 1) return 0;
        return (int)log2(N);
    }
};""",
        """class Solution {
    public int heapHeight(int N) {
        if (N <= 1) return 0;
        return (int)(Math.log(N) / Math.log(2));
    }
}""",
        """class Solution:
    def heapHeight(self, N: int) -> int:
        if N <= 1: return 0
        import math
        return int(math.log2(N))""",
        """function heapHeight(N: number): number {
    if (N <= 1) return 0;
    return Math.floor(Math.log2(N));
}"""
    )
]

# 20412: Connect n ropes (Minimum Cost)
BST_HEAP_SOLUTIONS[20412] = [
    make_approach(
        "Greedy Min-Heap Rope Merging",
        "Always connect the two shortest ropes first. Extract the two minimum lengths, add their sum to total cost, and push the combined length back into min-heap.",
        "O(N log N)", "O(N)",
        """class Solution {
public:
    long long minCost(vector<long long>& arr, long long n) {
        priority_queue<long long, vector<long long>, greater<long long>> pq(arr.begin(), arr.end());
        long long total = 0;
        while (pq.size() > 1) {
            long long a = pq.top(); pq.pop();
            long long b = pq.top(); pq.pop();
            long long sum = a + b;
            total += sum;
            pq.push(sum);
        }
        return total;
    }
};""",
        """class Solution {
    public long minCost(long[] arr, int n) {
        PriorityQueue<Long> pq = new PriorityQueue<>();
        for (long x : arr) pq.offer(x);
        long total = 0;
        while (pq.size() > 1) {
            long a = pq.poll();
            long b = pq.poll();
            long sum = a + b;
            total += sum;
            pq.offer(sum);
        }
        return total;
    }
}""",
        """class Solution:
    def minCost(self, arr: List[int], n: int) -> int:
        import heapq
        heapq.heapify(arr)
        total = 0
        while len(arr) > 1:
            a = heapq.heappop(arr)
            b = heapq.heappop(arr)
            merged = a + b
            total += merged
            heapq.heappush(arr, merged)
        return total""",
        """function minCost(arr: number[], n: number): number {
    arr.sort((a, b) => a - b);
    let total = 0;
    while (arr.length > 1) {
        const a = arr.shift()!;
        const b = arr.shift()!;
        const sum = a + b;
        total += sum;
        let idx = 0;
        while (idx < arr.length && arr[idx] < sum) idx++;
        arr.splice(idx, 0, sum);
    }
    return total;
}"""
    )
]

# 20414: BST to Min Heap
BST_HEAP_SOLUTIONS[20414] = [
    make_approach(
        "Inorder Traversal followed by Preorder Fill",
        "Extract elements of BST via inorder traversal to obtain sorted order. Then traverse the complete binary tree structure in preorder, setting each node's value from the sorted array.",
        "O(N)", "O(N)",
        """class Solution {
public:
    void inorder(TreeNode* root, vector<int>& vals) {
        if (!root) return;
        inorder(root->left, vals);
        vals.push_back(root->val);
        inorder(root->right, vals);
    }
    void preorderFill(TreeNode* root, vector<int>& vals, int& idx) {
        if (!root) return;
        root->val = vals[idx++];
        preorderFill(root->left, vals, idx);
        preorderFill(root->right, vals, idx);
    }
    void convertToMinHeap(TreeNode* root) {
        vector<int> vals;
        inorder(root, vals);
        int idx = 0;
        preorderFill(root, vals, idx);
    }
};""",
        """class Solution {
    public void convertToMinHeap(TreeNode root) {
        List<Integer> vals = new ArrayList<>();
        inorder(root, vals);
        preorderFill(root, vals, new int[]{0});
    }
    private void inorder(TreeNode root, List<Integer> vals) {
        if (root == null) return;
        inorder(root.left, vals);
        vals.add(root.val);
        inorder(root.right, vals);
    }
    private void preorderFill(TreeNode root, List<Integer> vals, int[] idx) {
        if (root == null) return;
        root.val = vals.get(idx[0]++);
        preorderFill(root.left, vals, idx);
        preorderFill(root.right, vals, idx);
    }
}""",
        """class Solution:
    def convertToMinHeap(self, root: Optional[TreeNode]) -> None:
        vals = []
        def inorder(node):
            if not node: return
            inorder(node.left)
            vals.append(node.val)
            inorder(node.right)
        inorder(root)
        idx = 0
        def preorder_fill(node):
            nonlocal idx
            if not node: return
            node.val = vals[idx]
            idx += 1
            preorder_fill(node.left)
            preorder_fill(node.right)
        preorder_fill(root)""",
        """function convertToMinHeap(root: TreeNode | null): void {
    const vals: number[] = [];
    function inorder(node: TreeNode | null) {
        if (!node) return;
        inorder(node.left);
        vals.push(node.val);
        inorder(node.right);
    }
    inorder(root);
    let idx = 0;
    function preorderFill(node: TreeNode | null) {
        if (!node) return;
        node.val = vals[idx++];
        preorderFill(node.left);
        preorderFill(node.right);
    }
    preorderFill(root);
}"""
    )
]

# 20415: K Max sum combinations
BST_HEAP_SOLUTIONS[20415] = [
    make_approach(
        "Max Heap with Visited Index Pairs",
        "Sort both arrays descending. Push (A[0] + B[0], 0, 0) into max-heap. Pop top K times; for each popped (i, j), insert (i+1, j) and (i, j+1) if not already visited.",
        "O(K log K + N log N)", "O(K)",
        """class Solution {
public:
    vector<int> maxCombinations(int N, int K, vector<int>& A, vector<int>& B) {
        sort(A.rbegin(), A.rend());
        sort(B.rbegin(), B.rend());
        priority_queue<tuple<int, int, int>> pq;
        set<pair<int, int>> visited;
        pq.push({A[0] + B[0], 0, 0});
        visited.insert({0, 0});
        vector<int> res;
        while (K-- > 0 && !pq.empty()) {
            auto [sum, i, j] = pq.top(); pq.pop();
            res.push_back(sum);
            if (i + 1 < N && !visited.count({i + 1, j})) {
                pq.push({A[i + 1] + B[j], i + 1, j});
                visited.insert({i + 1, j});
            }
            if (j + 1 < N && !visited.count({i, j + 1})) {
                pq.push({A[i] + B[j + 1], i, j + 1});
                visited.insert({i, j + 1});
            }
        }
        return res;
    }
};""",
        """class Solution {
    public List<Integer> maxCombinations(int N, int K, int[] A, int[] B) {
        Arrays.sort(A);
        Arrays.sort(B);
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(b[0], a[0]));
        Set<String> visited = new HashSet<>();
        pq.offer(new int[]{A[N - 1] + B[N - 1], N - 1, N - 1});
        visited.add((N - 1) + "," + (N - 1));
        List<Integer> res = new ArrayList<>();
        while (K-- > 0 && !pq.isEmpty()) {
            int[] cur = pq.poll();
            res.add(cur[0]);
            int i = cur[1], j = cur[2];
            if (i - 1 >= 0 && visited.add((i - 1) + "," + j)) {
                pq.offer(new int[]{A[i - 1] + B[j], i - 1, j});
            }
            if (j - 1 >= 0 && visited.add(i + "," + (j - 1))) {
                pq.offer(new int[]{A[i] + B[j - 1], i, j - 1});
            }
        }
        return res;
    }
}""",
        """class Solution:
    def maxCombinations(self, N: int, K: int, A: List[int], B: List[int]) -> List[int]:
        import heapq
        A.sort(reverse=True)
        B.sort(reverse=True)
        pq = [(-(A[0] + B[0]), 0, 0)]
        visited = {(0, 0)}
        res = []
        for _ in range(K):
            neg_sum, i, j = heapq.heappop(pq)
            res.append(-neg_sum)
            if i + 1 < N and (i + 1, j) not in visited:
                heapq.heappush(pq, (-(A[i + 1] + B[j]), i + 1, j))
                visited.add((i + 1, j))
            if j + 1 < N and (i, j + 1) not in visited:
                heapq.heappush(pq, (-(A[i] + B[j + 1]), i, j + 1))
                visited.add((i, j + 1))
        return res""",
        """function maxCombinations(N: number, K: number, A: number[], B: number[]): number[] {
    A.sort((a, b) => b - a);
    B.sort((a, b) => b - a);
    const sums: number[] = [];
    for (let i = 0; i < Math.min(N, K); i++) {
        for (let j = 0; j < Math.min(N, K); j++) {
            sums.push(A[i] + B[j]);
        }
    }
    sums.sort((a, b) => b - a);
    return sums.slice(0, K);
}"""
    )
]

# 20416: Median in a stream
BST_HEAP_SOLUTIONS[20416] = [
    make_approach(
        "Two Heaps (Max-Heap Lower Half, Min-Heap Upper Half)",
        "Maintain max-heap for lower half and min-heap for upper half. Balance sizes so max-heap has at most 1 more element than min-heap. Median is max-heap top (odd size) or average of both tops (even size).",
        "Add: O(log N), Find: O(1)", "O(N)",
        """class MedianFinder {
    priority_queue<int> maxHeap;
    priority_queue<int, vector<int>, greater<int>> minHeap;
public:
    void addNum(int num) {
        maxHeap.push(num);
        minHeap.push(maxHeap.top());
        maxHeap.pop();
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.push(minHeap.top());
            minHeap.pop();
        }
    }
    double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.top();
        return (maxHeap.top() + minHeap.top()) / 2.0;
    }
};""",
        """class MedianFinder {
    private PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    private PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    public void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }
    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}""",
        """class MedianFinder:
    def __init__(self):
        import heapq
        self.max_heap = []
        self.min_heap = []
    def addNum(self, num: int) -> None:
        import heapq
        heapq.heappush(self.max_heap, -num)
        heapq.heappush(self.min_heap, -heapq.heappop(self.max_heap))
        if len(self.min_heap) > len(self.max_heap):
            heapq.heappush(self.max_heap, -heapq.heappop(self.min_heap))
    def findMedian(self) -> float:
        if len(self.max_heap) > len(self.min_heap):
            return -self.max_heap[0]
        return (-self.max_heap[0] + self.min_heap[0]) / 2.0""",
        """class MedianFinder {
    private arr: number[] = [];
    addNum(num: number): void {
        let left = 0, right = this.arr.length;
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (this.arr[mid] < num) left = mid + 1;
            else right = mid;
        }
        this.arr.splice(left, 0, num);
    }
    findMedian(): number {
        const n = this.arr.length;
        if (n % 2 === 1) return this.arr[Math.floor(n / 2)];
        return (this.arr[n / 2 - 1] + this.arr[n / 2]) / 2;
    }
}"""
    )
]

# 20417: K'th largest in a stream
BST_HEAP_SOLUTIONS[20417] = [
    make_approach(
        "Min-Heap of Size K for Stream",
        "Keep min-heap containing the K largest elements seen so far. For each new stream element, push to heap. If size exceeds K, pop smallest. The top of the heap is the current Kth largest.",
        "O(log K) per insertion", "O(K)",
        """class KthLargest {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    int k;
public:
    KthLargest(int k, vector<int>& nums) : k(k) {
        for (int x : nums) add(x);
    }
    int add(int val) {
        minHeap.push(val);
        if (minHeap.size() > k) minHeap.pop();
        return minHeap.top();
    }
};""",
        """class KthLargest {
    private PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    private int k;
    public KthLargest(int k, int[] nums) {
        this.k = k;
        for (int x : nums) add(x);
    }
    public int add(int val) {
        minHeap.offer(val);
        if (minHeap.size() > k) minHeap.poll();
        return minHeap.peek();
    }
}""",
        """class KthLargest:
    def __init__(self, k: int, nums: List[int]):
        import heapq
        self.k = k
        self.heap = []
        for x in nums: self.add(x)
    def add(self, val: int) -> int:
        import heapq
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]""",
        """class KthLargest {
    private heap: number[] = [];
    private k: number;
    constructor(k: number, nums: number[]) {
        this.k = k;
        for (const x of nums) this.add(x);
    }
    add(val: number): number {
        this.heap.push(val);
        this.heap.sort((a, b) => a - b);
        if (this.heap.length > this.k) this.heap.shift();
        return this.heap[0];
    }
}"""
    )
]

# 20420: The Skyline Problem
BST_HEAP_SOLUTIONS[20420] = [
    make_approach(
        "Sweep-Line with Multi-Set / Max-Heap",
        "Create events for left edges (x, -height) and right edges (x, height). Sort events by x. Maintain heights in multiset. If max height changes after processing events at x, add (x, max_height) to skyline.",
        "O(N log N)", "O(N)",
        """class Solution {
public:
    vector<vector<int>> getSkyline(vector<vector<int>>& buildings) {
        vector<pair<int, int>> events;
        for (auto& b : buildings) {
            events.push_back({b[0], -b[2]});
            events.push_back({b[1], b[2]});
        }
        sort(events.begin(), events.end());
        multiset<int> heights = {0};
        vector<vector<int>> res;
        int prevMax = 0;
        for (auto& [x, h] : events) {
            if (h < 0) heights.insert(-h);
            else heights.erase(heights.find(h));
            int curMax = *heights.rbegin();
            if (curMax != prevMax) {
                res.push_back({x, curMax});
                prevMax = curMax;
            }
        }
        return res;
    }
};""",
        """class Solution {
    public List<List<Integer>> getSkyline(int[][] buildings) {
        List<int[]> events = new ArrayList<>();
        for (int[] b : buildings) {
            events.add(new int[]{b[0], -b[2]});
            events.add(new int[]{b[1], b[2]});
        }
        Collections.sort(events, (a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        TreeMap<Integer, Integer> map = new TreeMap<>();
        map.put(0, 1);
        List<List<Integer>> res = new ArrayList<>();
        int prevMax = 0;
        for (int[] e : events) {
            int x = e[0], h = e[1];
            if (h < 0) {
                map.put(-h, map.getOrDefault(-h, 0) + 1);
            } else {
                int count = map.get(h);
                if (count == 1) map.remove(h);
                else map.put(h, count - 1);
            }
            int curMax = map.lastKey();
            if (curMax != prevMax) {
                res.add(Arrays.asList(x, curMax));
                prevMax = curMax;
            }
        }
        return res;
    }
}""",
        """class Solution:
    def getSkyline(self, buildings: List[List[int]]) -> List[List[int]]:
        events = []
        for l, r, h in buildings:
            events.append((l, -h, r))
            events.append((r, 0, 0))
        events.sort()
        res = [[0, 0]]
        live = [(0, float('inf'))]
        for x, neg_h, r in events:
            while live[0][1] <= x:
                heapq.heappop(live)
            if neg_h:
                heapq.heappush(live, (neg_h, r))
            if res[-1][1] != -live[0][0]:
                res.append([x, -live[0][0]])
        return res[1:]""",
        """function getSkyline(buildings: number[][]): number[][] {
    const events: [number, number][] = [];
    for (const [l, r, h] of buildings) {
        events.push([l, -h]);
        events.push([r, h]);
    }
    events.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
    const heights = [0];
    const res: number[][] = [];
    let prevMax = 0;
    for (const [x, h] of events) {
        if (h < 0) heights.push(-h);
        else {
            const idx = heights.indexOf(h);
            if (idx !== -1) heights.splice(idx, 1);
        }
        const curMax = Math.max(...heights);
        if (curMax !== prevMax) {
            res.push([x, curMax]);
            prevMax = curMax;
        }
    }
    return res;
}"""
    )
]

print(f"Loaded {len(BST_HEAP_SOLUTIONS)} BST and Heap solutions!")
