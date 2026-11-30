import { StriverProblemData } from '../striverSolutionsLibrary';

export const TREES_BST_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'introduction-to-trees': {
    step: 'Step 13.1',
    statement: 'Given an integer `i` representing the level of a binary tree (1-based, root at level 1), return the maximum number of nodes that can be present at level `i`.',
    examples: [
      { input: 'i = 5', output: '16', explanation: 'At level i, maximum nodes = 2^(i - 1) = 2^4 = 16.' }
    ],
    constraints: ['1 <= i <= 30'],
    optimalSolution: {
      title: 'Power of 2 Formula',
      intuition: 'Each node in a binary tree has at most 2 children. The number of nodes doubles at each successive level: Level 1: 2^0=1, Level 2: 2^1=2, Level i: 2^(i-1).',
      steps: [
        '1. Return 1 << (i - 1).'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int countNodesAtLevel(int i) {
    return 1 << (i - 1);
}`,
        java: `public class Solution {
    public static int countNodesAtLevel(int i) {
        return 1 << (i - 1);
    }
}`,
        python: `def count_nodes_at_level(i: int) -> int:
    return 1 << (i - 1)`,
        typescript: `function countNodesAtLevel(i: number): number {
    return 1 << (i - 1);
}`
      }
    }
  },

  'binary-tree-traversals-in-binary-tree': {
    step: 'Step 13.1',
    statement: 'Given the root of a binary tree, return the Inorder, Preorder, and Postorder traversals of the tree.',
    examples: [
      { input: 'root = [1, 2, 3, 4, 5, null, null]', output: 'Inorder: [4, 2, 5, 1, 3], Preorder: [1, 2, 4, 5, 3], Postorder: [4, 5, 2, 3, 1]' }
    ],
    constraints: ['The number of nodes is in the range [1, 10^5].'],
    optimalSolution: {
      title: 'All-in-One Pre, In, Post Traversals in a Single Stack Pass',
      intuition: 'Maintain pairs `(node, num)` on a stack. If num == 1: add to Preorder, increment num to 2, push left child. If num == 2: add to Inorder, increment to 3, push right child. If num == 3: add to Postorder and pop.',
      steps: [
        '1. Stack stores pair<TreeNode*, int> (node, state).',
        '2. State 1 -> Preorder, State 2 -> Inorder, State 3 -> Postorder.'
      ],
      timeComplexity: 'O(3N) = O(N)',
      spaceComplexity: 'O(4N) for stack and result vectors',
      code: {
        cpp: `struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

void allTraversals(TreeNode* root, vector<int>& pre, vector<int>& in, vector<int>& post) {
    if (!root) return;
    stack<pair<TreeNode*, int>> st;
    st.push({root, 1});
    while (!st.empty()) {
        auto [node, state] = st.top();
        st.pop();
        if (state == 1) {
            pre.push_back(node->val);
            st.push({node, 2});
            if (node->left) st.push({node->left, 1});
        } else if (state == 2) {
            in.push_back(node->val);
            st.push({node, 3});
            if (node->right) st.push({node->right, 1});
        } else {
            post.push_back(node->val);
        }
    }
}`,
        java: `import java.util.*;

class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

class Pair {
    TreeNode node; int num;
    Pair(TreeNode node, int num) { this.node = node; this.num = num; }
}

public class Solution {
    public static List<List<Integer>> getTraversals(TreeNode root) {
        List<Integer> pre = new ArrayList<>(), in = new ArrayList<>(), post = new ArrayList<>();
        if (root == null) return Arrays.asList(in, pre, post);
        Deque<Pair> st = new ArrayDeque<>();
        st.push(new Pair(root, 1));
        while (!st.isEmpty()) {
            Pair p = st.pop();
            if (p.num == 1) {
                pre.add(p.node.val);
                p.num++;
                st.push(p);
                if (p.node.left != null) st.push(new Pair(p.node.left, 1));
            } else if (p.num == 2) {
                in.add(p.node.val);
                p.num++;
                st.push(p);
                if (p.node.right != null) st.push(new Pair(p.node.right, 1));
            } else {
                post.add(p.node.val);
            }
        }
        return Arrays.asList(in, pre, post);
    }
}`,
        python: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def all_traversals(root: TreeNode) -> tuple[list[int], list[int], list[int]]:
    if not root:
        return [], [], []
    pre, ino, post = [], [], []
    st = [[root, 1]]
    while st:
        node, state = st[-1]
        if state == 1:
            pre.append(node.val)
            st[-1][1] = 2
            if node.left: st.append([node.left, 1])
        elif state == 2:
            ino.append(node.val)
            st[-1][1] = 3
            if node.right: st.append([node.right, 1])
        else:
            post.append(node.val)
            st.pop()
    return pre, ino, post`,
        typescript: `class TreeNode {
    val: number;
    left: TreeNode | null = null;
    right: TreeNode | null = null;
    constructor(val: number) { this.val = val; }
}

function allTraversals(root: TreeNode | null): { pre: number[]; in: number[]; post: number[] } {
    const pre: number[] = [], ino: number[] = [], post: number[] = [];
    if (!root) return { pre, in: ino, post };
    const st: { node: TreeNode; state: number }[] = [{ node: root, state: 1 }];
    while (st.length > 0) {
        const top = st[st.length - 1];
        if (top.state === 1) {
            pre.push(top.node.val);
            top.state = 2;
            if (top.node.left) st.push({ node: top.node.left, state: 1 });
        } else if (top.state === 2) {
            ino.push(top.node.val);
            top.state = 3;
            if (top.node.right) st.push({ node: top.node.right, state: 1 });
        } else {
            post.push(top.node.val);
            st.pop();
        }
    }
    return { pre, in: ino, post };
}`
      }
    }
  },

  'top-view-of-binary-tree': {
    step: 'Step 13.2',
    statement: 'Given a binary tree, return the Top View of the tree from leftmost horizontal distance to rightmost.',
    examples: [
      { input: 'root = [1, 2, 3, 4, 5, 6, 7]', output: '[4, 2, 1, 3, 7]', explanation: 'Nodes visible when looking at tree from the top.' }
    ],
    constraints: ['1 <= number of nodes <= 10^5'],
    optimalSolution: {
      title: 'Vertical Line Level Order BFS (Map of Vertical Coordinates)',
      intuition: 'Perform BFS while tracking horizontal distance `line` (root = 0, left child = line - 1, right child = line + 1). Record only the FIRST node seen at each horizontal line.',
      steps: [
        '1. Queue stores pair<TreeNode*, int> (node, line).',
        '2. Map<int, int> lineToVal keeps first node at each line.',
        '3. Traverse map in sorted key order to form top view.'
      ],
      timeComplexity: 'O(N log N) with map or O(N) with min/max line tracking',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `vector<int> topView(TreeNode* root) {
    vector<int> ans;
    if (!root) return ans;
    map<int, int> topNode; // line -> val
    queue<pair<TreeNode*, int>> q;
    q.push({root, 0});
    while (!q.empty()) {
        auto [node, line] = q.front();
        q.pop();
        if (topNode.find(line) == topNode.end()) {
            topNode[line] = node->val;
        }
        if (node->left) q.push({node->left, line - 1});
        if (node->right) q.push({node->right, line + 1});
    }
    for (auto& [line, val] : topNode) ans.push_back(val);
    return ans;
}`,
        java: `import java.util.*;

public class Solution {
    public static ArrayList<Integer> topView(TreeNode root) {
        ArrayList<Integer> ans = new ArrayList<>();
        if (root == null) return ans;
        Map<Integer, Integer> map = new TreeMap<>();
        Queue<Pair> q = new LinkedList<>();
        q.offer(new Pair(root, 0));
        while (!q.isEmpty()) {
            Pair p = q.poll();
            if (!map.containsKey(p.num)) {
                map.put(p.num, p.node.val);
            }
            if (p.node.left != null) q.offer(new Pair(p.node.left, p.num - 1));
            if (p.node.right != null) q.offer(new Pair(p.node.right, p.num + 1));
        }
        for (int val : map.values()) ans.add(val);
        return ans;
    }
}`,
        python: `from collections import deque

def top_view(root: TreeNode) -> list[int]:
    if not root:
        return []
    top_map = {}
    q = deque([(root, 0)])
    while q:
        node, line = q.popleft()
        if line not in top_map:
            top_map[line] = node.val
        if node.left: q.append((node.left, line - 1))
        if node.right: q.append((node.right, line + 1))
    return [top_map[k] for k in sorted(top_map.keys())]`,
        typescript: `function topView(root: TreeNode | null): number[] {
    if (!root) return [];
    const topMap = new Map<number, number>();
    const q: { node: TreeNode; line: number }[] = [{ node: root, line: 0 }];
    while (q.length > 0) {
        const { node, line } = q.shift()!;
        if (!topMap.has(line)) {
            topMap.set(line, node.val);
        }
        if (node.left) q.push({ node: node.left, line: line - 1 });
        if (node.right) q.push({ node: node.right, line: line + 1 });
    }
    const sortedKeys = Array.from(topMap.keys()).sort((a, b) => a - b);
    return sortedKeys.map(k => topMap.get(k)!);
}`
      }
    }
  },

  'bottom-view-of-binary-tree': {
    step: 'Step 13.2',
    statement: 'Given a binary tree, return the Bottom View of the tree from leftmost horizontal distance to rightmost.',
    examples: [
      { input: 'root = [1, 2, 3, 4, 5, 6, 7]', output: '[4, 2, 6, 3, 7]', explanation: 'The bottom-most node at each vertical line.' }
    ],
    constraints: ['1 <= number of nodes <= 10^5'],
    optimalSolution: {
      title: 'Vertical Line Level Order BFS (Overwriting Map)',
      intuition: 'Perform BFS tracking horizontal coordinate `line`. Overwrite map entry `map[line] = node->val` so that the lowest node at each vertical line is preserved.',
      steps: [
        '1. Queue stores pair<TreeNode*, int> (node, line).',
        '2. Map<int, int> lineToVal overwrites value at each line on BFS visit.',
        '3. Traverse map in sorted key order.'
      ],
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `vector<int> bottomView(TreeNode* root) {
    vector<int> ans;
    if (!root) return ans;
    map<int, int> bottomNode;
    queue<pair<TreeNode*, int>> q;
    q.push({root, 0});
    while (!q.empty()) {
        auto [node, line] = q.front();
        q.pop();
        bottomNode[line] = node->val; // Overwrite to keep deepest
        if (node->left) q.push({node->left, line - 1});
        if (node->right) q.push({node->right, line + 1});
    }
    for (auto& [line, val] : bottomNode) ans.push_back(val);
    return ans;
}`,
        java: `import java.util.*;

public class Solution {
    public static ArrayList<Integer> bottomView(TreeNode root) {
        ArrayList<Integer> ans = new ArrayList<>();
        if (root == null) return ans;
        Map<Integer, Integer> map = new TreeMap<>();
        Queue<Pair> q = new LinkedList<>();
        q.offer(new Pair(root, 0));
        while (!q.isEmpty()) {
            Pair p = q.poll();
            map.put(p.num, p.node.val);
            if (p.node.left != null) q.offer(new Pair(p.node.left, p.num - 1));
            if (p.node.right != null) q.offer(new Pair(p.node.right, p.num + 1));
        }
        for (int val : map.values()) ans.add(val);
        return ans;
    }
}`,
        python: `from collections import deque

def bottom_view(root: TreeNode) -> list[int]:
    if not root:
        return []
    bot_map = {}
    q = deque([(root, 0)])
    while q:
        node, line = q.popleft()
        bot_map[line] = node.val
        if node.left: q.append((node.left, line - 1))
        if node.right: q.append((node.right, line + 1))
    return [bot_map[k] for k in sorted(bot_map.keys())]`,
        typescript: `function bottomView(root: TreeNode | null): number[] {
    if (!root) return [];
    const botMap = new Map<number, number>();
    const q: { node: TreeNode; line: number }[] = [{ node: root, line: 0 }];
    while (q.length > 0) {
        const { node, line } = q.shift()!;
        botMap.set(line, node.val);
        if (node.left) q.push({ node: node.left, line: line - 1 });
        if (node.right) q.push({ node: node.right, line: line + 1 });
    }
    const sortedKeys = Array.from(botMap.keys()).sort((a, b) => a - b);
    return sortedKeys.map(k => botMap.get(k)!);
}`
      }
    }
  },

  'binary-search-trees': {
    step: 'Step 14.1',
    statement: 'Given a sorted integer array `nums` of size `N`, return true if it can represent an Inorder traversal of a valid Binary Search Tree (strictly increasing array without duplicates).',
    examples: [
      { input: 'nums = [1, 2, 3, 4, 5]', output: 'true' },
      { input: 'nums = [1, 3, 2, 4]', output: 'false' }
    ],
    constraints: ['1 <= nums.length <= 10^5'],
    optimalSolution: {
      title: 'BST Inorder Property Verification',
      intuition: 'The Inorder traversal of any valid Binary Search Tree is always strictly ascending sorted (`arr[i] < arr[i + 1]`).',
      steps: [
        '1. Check that nums[i] < nums[i + 1] for all adjacent elements in the array.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `bool isValidBSTInorder(const vector<int>& nums) {
    for (int i = 0; i < (int)nums.size() - 1; i++) {
        if (nums[i] >= nums[i + 1]) return false;
    }
    return true;
}`,
        java: `public class Solution {
    public static boolean isValidBSTInorder(int[] nums) {
        for (int i = 0; i < nums.length - 1; i++) {
            if (nums[i] >= nums[i + 1]) return false;
        }
        return true;
    }
}`,
        python: `def is_valid_bst_inorder(nums: list[int]) -> bool:
    return all(nums[i] < nums[i + 1] for i in range(len(nums) - 1))`,
        typescript: `function isValidBSTInorder(nums: number[]): boolean {
    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] >= nums[i + 1]) return false;
    }
    return true;
}`
      }
    }
  },

  'search-in-a-binary-search-tree': {
    step: 'Step 14.1',
    statement: 'You are given the root of a binary search tree (BST) and an integer `val`. Find the node in the BST that the node\'s value equals `val` and return the subtree rooted with that node.',
    examples: [
      { input: 'root = [4,2,7,1,3], val = 2', output: '[2,1,3]' }
    ],
    constraints: ['1 <= number of nodes <= 5000'],
    optimalSolution: {
      title: 'Iterative BST Traversal',
      intuition: 'Compare target `val` with `root->val`. If `val < root->val`, move left; if `val > root->val`, move right.',
      steps: [
        '1. While root != nullptr and root->val != val:',
        '   a. root = (val < root->val) ? root->left : root->right.',
        '2. Return root.'
      ],
      timeComplexity: 'O(H) where H is tree height (O(log N) average, O(N) worst)',
      spaceComplexity: 'O(1) iterative',
      code: {
        cpp: `class Solution {
public:
    TreeNode* searchBST(TreeNode* root, int val) {
        while (root && root->val != val) {
            root = (val < root->val) ? root->left : root->right;
        }
        return root;
    }
};`,
        java: `class Solution {
    public TreeNode searchBST(TreeNode root, int val) {
        while (root != null && root.val != val) {
            root = (val < root.val) ? root.left : root.right;
        }
        return root;
    }
}`,
        python: `class Solution:
    def searchBST(self, root: TreeNode, val: int) -> TreeNode:
        while root and root.val != val:
            root = root.left if val < root.val else root.right
        return root`,
        typescript: `function searchBST(root: TreeNode | null, val: number): TreeNode | null {
    while (root !== null && root.val !== val) {
        root = val < root.val ? root.left : root.right;
    }
    return root;
}`
      }
    }
  },

  'insert-into-a-binary-search-tree': {
    step: 'Step 14.2',
    statement: 'You are given the root node of a BST and a `val` to insert into the tree. Return the root node of the BST after the insertion.',
    examples: [
      { input: 'root = [4,2,7,1,3], val = 5', output: '[4,2,7,1,3,5]' }
    ],
    constraints: ['1 <= number of nodes <= 10^4', '-10^8 <= val <= 10^8'],
    optimalSolution: {
      title: 'Iterative Leaf Attachment',
      intuition: 'Traverse down the tree following BST rules until finding an empty child slot where the new node belongs.',
      steps: [
        '1. If root is null, return new TreeNode(val).',
        '2. curr = root.',
        '3. While true:',
        '   a. If val > curr->val: if curr->right != null curr = curr->right else curr->right = new Node(val), break.',
        '   b. Else: if curr->left != null curr = curr->left else curr->left = new Node(val), break.',
        '4. Return root.'
      ],
      timeComplexity: 'O(H)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    TreeNode* insertIntoBST(TreeNode* root, int val) {
        if (!root) return new TreeNode(val);
        TreeNode* curr = root;
        while (true) {
            if (val > curr->val) {
                if (curr->right) curr = curr->right;
                else { curr->right = new TreeNode(val); break; }
            } else {
                if (curr->left) curr = curr->left;
                else { curr->left = new TreeNode(val); break; }
            }
        }
        return root;
    }
};`,
        java: `class Solution {
    public TreeNode insertIntoBST(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);
        TreeNode curr = root;
        while (true) {
            if (val > curr.val) {
                if (curr.right != null) curr = curr.right;
                else { curr.right = new TreeNode(val); break; }
            } else {
                if (curr.left != null) curr = curr.left;
                else { curr.left = new TreeNode(val); break; }
            }
        }
        return root;
    }
}`,
        python: `class Solution:
    def insertIntoBST(self, root: TreeNode, val: int) -> TreeNode:
        if not root:
            return TreeNode(val)
        curr = root
        while True:
            if val > curr.val:
                if curr.right: curr = curr.right
                else: curr.right = TreeNode(val); break
            else:
                if curr.left: curr = curr.left
                else: curr.left = TreeNode(val); break
        return root`,
        typescript: `function insertIntoBST(root: TreeNode | null, val: number): TreeNode | null {
    if (!root) return new TreeNode(val);
    let curr = root;
    while (true) {
        if (val > curr.val) {
            if (curr.right) curr = curr.right;
            else { curr.right = new TreeNode(val); break; }
        } else {
            if (curr.left) curr = curr.left;
            else { curr.left = new TreeNode(val); break; }
        }
    }
    return root;
}`
      }
    }
  },

  'delete-node-in-a-bst': {
    step: 'Step 14.2',
    statement: 'Given a root node reference of a BST and a `key`, delete the node with the given key in the BST. Return the root node reference of the BST.',
    examples: [
      { input: 'root = [5,3,6,2,4,null,7], key = 3', output: '[5,4,6,2,null,null,7]' }
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^4].'],
    optimalSolution: {
      title: 'Inorder Predecessor / Successor Reattachment',
      intuition: 'Locate target node. If node has 0/1 children, return the non-null child. If 2 children, connect the node\'s right subtree to the rightmost node of its left subtree, and promote the left child.',
      steps: [
        '1. If key < root->val: root->left = deleteNode(root->left, key).',
        '2. If key > root->val: root->right = deleteNode(root->right, key).',
        '3. If match found:',
        '   a. If !root->left return root->right.',
        '   b. If !root->right return root->left.',
        '   c. Find max in left subtree, attach root->right to it, return root->left.'
      ],
      timeComplexity: 'O(H)',
      spaceComplexity: 'O(H) recursion stack',
      code: {
        cpp: `class Solution {
public:
    TreeNode* deleteNode(TreeNode* root, int key) {
        if (!root) return nullptr;
        if (key < root->val) {
            root->left = deleteNode(root->left, key);
        } else if (key > root->val) {
            root->right = deleteNode(root->right, key);
        } else {
            if (!root->left) return root->right;
            if (!root->right) return root->left;
            // Attach right subtree to rightmost node of left subtree
            TreeNode* rightChild = root->right;
            TreeNode* lastRight = root->left;
            while (lastRight->right) lastRight = lastRight->right;
            lastRight->right = rightChild;
            return root->left;
        }
        return root;
    }
};`,
        java: `class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) return null;
        if (key < root.val) {
            root.left = deleteNode(root.left, key);
        } else if (key > root.val) {
            root.right = deleteNode(root.right, key);
        } else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            TreeNode rightChild = root.right;
            TreeNode lastRight = root.left;
            while (lastRight.right != null) lastRight = lastRight.right;
            lastRight.right = rightChild;
            return root.left;
        }
        return root;
    }
}`,
        python: `class Solution:
    def deleteNode(self, root: TreeNode, key: int) -> TreeNode:
        if not root:
            return None
        if key < root.val:
            root.left = self.deleteNode(root.left, key)
        elif key > root.val:
            root.right = self.deleteNode(root.right, key)
        else:
            if not root.left: return root.right
            if not root.right: return root.left
            right_child = root.right
            last_right = root.left
            while last_right.right:
                last_right = last_right.right
            last_right.right = right_child
            return root.left
        return root`,
        typescript: `function deleteNode(root: TreeNode | null, key: number): TreeNode | null {
    if (!root) return null;
    if (key < root.val) {
        root.left = deleteNode(root.left, key);
    } else if (key > root.val) {
        root.right = deleteNode(root.right, key);
    } else {
        if (!root.left) return root.right;
        if (!root.right) return root.left;
        const rightChild = root.right;
        let lastRight = root.left;
        while (lastRight.right) lastRight = lastRight.right;
        lastRight.right = rightChild;
        return root.left;
    }
    return root;
}`
      }
    }
  },

  'kth-smallest-element-in-a-bst': {
    step: 'Step 14.2',
    statement: 'Given the root of a binary search tree, and an integer `k`, return the `k-th` smallest value (1-indexed) of all the values of the nodes in the tree.',
    examples: [
      { input: 'root = [3,1,4,null,2], k = 1', output: '1' },
      { input: 'root = [5,3,6,2,4,null,null,1], k = 3', output: '3' }
    ],
    constraints: ['1 <= k <= number of nodes <= 10^4'],
    optimalSolution: {
      title: 'Inorder Traversal with Counter (Early Exit)',
      intuition: 'An Inorder traversal visits BST nodes in strictly ascending sorted order. Increment counter at each visit; when `count == k`, capture answer and exit.',
      steps: [
        '1. Initialize count = 0, ans = -1.',
        '2. inorder(node):',
        '   a. If node is null or ans != -1 return.',
        '   b. inorder(node->left).',
        '   c. count++. If count == k: ans = node->val, return.',
        '   d. inorder(node->right).'
      ],
      timeComplexity: 'O(K + H)',
      spaceComplexity: 'O(H) call stack',
      code: {
        cpp: `class Solution {
    int count = 0;
    int ans = -1;
    void inorder(TreeNode* node, int k) {
        if (!node || ans != -1) return;
        inorder(node->left, k);
        count++;
        if (count == k) {
            ans = node->val;
            return;
        }
        inorder(node->right, k);
    }
public:
    int kthSmallest(TreeNode* root, int k) {
        inorder(root, k);
        return ans;
    }
};`,
        java: `class Solution {
    private int count = 0;
    private int ans = -1;
    private void inorder(TreeNode node, int k) {
        if (node == null || ans != -1) return;
        inorder(node.left, k);
        count++;
        if (count == k) {
            ans = node.val;
            return;
        }
        inorder(node.right, k);
    }
    public int kthSmallest(TreeNode root, int k) {
        inorder(root, k);
        return ans;
    }
}`,
        python: `class Solution:
    def kthSmallest(self, root: TreeNode, k: int) -> int:
        st = []
        curr = root
        while curr or st:
            while curr:
                st.append(curr)
                curr = curr.left
            curr = st.pop()
            k -= 1
            if k == 0:
                return curr.val
            curr = curr.right
        return -1`,
        typescript: `function kthSmallest(root: TreeNode | null, k: number): number {
    const st: TreeNode[] = [];
    let curr = root;
    while (curr || st.length > 0) {
        while (curr) {
            st.push(curr);
            curr = curr.left;
        }
        curr = st.pop()!;
        k--;
        if (k === 0) return curr.val;
        curr = curr.right;
    }
    return -1;
}`
      }
    }
  },

  'validate-binary-search-tree': {
    step: 'Step 14.2',
    statement: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST) where all nodes in left subtree are strictly less than root, and right subtree strictly greater.',
    examples: [
      { input: 'root = [2,1,3]', output: 'true' },
      { input: 'root = [5,1,4,null,null,3,6]', output: 'false', explanation: 'Root is 5, but 4 is in right subtree.' }
    ],
    constraints: ['1 <= number of nodes <= 10^4', '-2^31 <= Node.val <= 2^31 - 1'],
    optimalSolution: {
      title: 'Range Validation [minVal, maxVal]',
      intuition: 'Validate each node within allowable lower and upper bounds `(minVal, maxVal)`. Root starts in `(-inf, +inf)`. Left child range becomes `(minVal, root->val)`, right child becomes `(root->val, maxVal)`.',
      steps: [
        '1. isValid(node, minVal, maxVal):',
        '   a. If node is null return true.',
        '   b. If node->val <= minVal || node->val >= maxVal return false.',
        '   c. Return isValid(node->left, minVal, node->val) && isValid(node->right, node->val, maxVal).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(H)',
      code: {
        cpp: `class Solution {
    bool isValid(TreeNode* node, long long minVal, long long maxVal) {
        if (!node) return true;
        if (node->val <= minVal || node->val >= maxVal) return false;
        return isValid(node->left, minVal, node->val) &&
               isValid(node->right, node->val, maxVal);
    }
public:
    bool isValidBST(TreeNode* root) {
        return isValid(root, LLONG_MIN, LLONG_MAX);
    }
};`,
        java: `class Solution {
    private boolean isValid(TreeNode node, long minVal, long maxVal) {
        if (node == null) return true;
        if (node.val <= minVal || node.val >= maxVal) return false;
        return isValid(node.left, minVal, node.val) &&
               isValid(node.right, node.val, maxVal);
    }
    public boolean isValidBST(TreeNode root) {
        return isValid(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
}`,
        python: `class Solution:
    def isValidBST(self, root: TreeNode) -> bool:
        def is_valid(node: TreeNode, min_val: float, max_val: float) -> bool:
            if not node:
                return True
            if node.val <= min_val or node.val >= max_val:
                return False
            return is_valid(node.left, min_val, node.val) and is_valid(node.right, node.val, max_val)
        return is_valid(root, float('-inf'), float('inf'))`,
        typescript: `function isValidBST(root: TreeNode | null): boolean {
    function isValid(node: TreeNode | null, minVal: number, maxVal: number): boolean {
        if (!node) return true;
        if (node.val <= minVal || node.val >= maxVal) return false;
        return isValid(node.left, minVal, node.val) && isValid(node.right, node.val, maxVal);
    }
    return isValid(root, -Infinity, Infinity);
}`
      }
    }
  }
};
