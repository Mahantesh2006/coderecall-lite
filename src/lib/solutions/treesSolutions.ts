import { StriverProblemData } from '../striverSolutionsLibrary';

export const TREES_SOLUTIONS: Record<string, StriverProblemData> = {
  'invert-binary-tree': {
    statement: 'Given the root of a binary tree, invert the tree, and return its root.',
    examples: [
      { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' },
      { input: 'root = [2,1,3]', output: '[2,3,1]' },
      { input: 'root = []', output: '[]' }
    ],
    constraints: [
      'The number of nodes in the tree is in the range [0, 100].',
      '-100 <= Node.val <= 100'
    ],
    optimalSolution: {
      intuition: 'Recursive DFS: To invert a tree at node `root`, recursively invert the left subtree and right subtree, then swap `root->left` and `root->right`. Base case: if root is null, return null.',
      steps: [
        '1. If `root == nullptr`, return `nullptr`.',
        '2. Recursively call `invertTree(root->left)`.',
        '3. Recursively call `invertTree(root->right)`.',
        '4. Swap `root->left` and `root->right`: `swap(root->left, root->right)`.',
        '5. Return `root`.'
      ],
      timeComplexity: 'O(N) — Every node visited once.',
      spaceComplexity: 'O(H) — Recursion stack depth equal to tree height H (O(log N) for balanced, O(N) for skewed).',
      code: {
        cpp: `/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        TreeNode* temp = root->left;
        root->left = invertTree(root->right);
        root->right = invertTree(temp);
        return root;
    }
};`,
        java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }
}`,
        python: `class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        if not root:
            return None
        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
        return root`,
        typescript: `function invertTree(root: TreeNode | null): TreeNode | null {
  if (!root) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}`
      }
    }
  },

  'maximum-depth-of-binary-tree': {
    statement: 'Given the root of a binary tree, return its maximum depth. A binary tree\'s maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [1,null,2]', output: '2' }
    ],
    constraints: [
      'The number of nodes in the tree is in the range [0, 10^4].',
      '-100 <= Node.val <= 100'
    ],
    optimalSolution: {
      intuition: 'Height of Binary Tree (Postorder DFS / Striver takeUforward): The maximum depth of any tree rooted at `node` is `1 + max(depth(left), depth(right))`. Base case: if root is null, depth is 0.',
      steps: [
        '1. If `root == nullptr`, return 0.',
        '2. `leftDepth = maxDepth(root->left)`.',
        '3. `rightDepth = maxDepth(root->right)`.',
        '4. Return `1 + max(leftDepth, rightDepth)`.'
      ],
      timeComplexity: 'O(N) — Visits each node exactly once.',
      spaceComplexity: 'O(H) — Call stack depth equals height of binary tree.',
      code: {
        cpp: `class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        int lh = maxDepth(root->left);
        int rh = maxDepth(root->right);
        return 1 + max(lh, rh);
    }
};`,
        java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        int lh = maxDepth(root.left);
        int rh = maxDepth(root.right);
        return 1 + Math.max(lh, rh);
    }
}`,
        python: `class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))`,
        typescript: `function maxDepth(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
      }
    }
  },

  'diameter-of-binary-tree': {
    statement: 'Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root. The length of a path between two nodes is represented by the number of edges between them.',
    examples: [
      { input: 'root = [1,2,3,4,5]', output: '3', explanation: '3 is the length of the path [4,2,1,3] or [5,2,1,3].' },
      { input: 'root = [1,2]', output: '1' }
    ],
    constraints: [
      'The number of nodes in the tree is in the range [1, 10^4].',
      '-100 <= Node.val <= 100'
    ],
    optimalSolution: {
      intuition: 'Optimized Height Postorder (Striver takeUforward): At any given node, the longest path passing through that node as the highest curvature is `leftHeight + rightHeight`. Calculate subtree heights while maintaining a running global diameter maximum.',
      steps: [
        '1. Initialize global variable `diameter = 0`.',
        '2. Define helper `height(node)`:',
        '   - If `node == nullptr`, return 0.',
        '   - `lh = height(node->left)`, `rh = height(node->right)`.',
        '   - Update `diameter = max(diameter, lh + rh)`.',
        '   - Return `1 + max(lh, rh)`.',
        '3. Call `height(root)` and return `diameter`.'
      ],
      timeComplexity: 'O(N) — Every node processed once.',
      spaceComplexity: 'O(H) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
    int height(TreeNode* node, int& diameter) {
        if (!node) return 0;
        int lh = height(node->left, diameter);
        int rh = height(node->right, diameter);
        diameter = max(diameter, lh + rh);
        return 1 + max(lh, rh);
    }
public:
    int diameterOfBinaryTree(TreeNode* root) {
        int diameter = 0;
        height(root, diameter);
        return diameter;
    }
};`,
        java: `class Solution {
    private int diameter = 0;
    
    private int height(TreeNode node) {
        if (node == null) return 0;
        int lh = height(node.left);
        int rh = height(node.right);
        diameter = Math.max(diameter, lh + rh);
        return 1 + Math.max(lh, rh);
    }

    public int diameterOfBinaryTree(TreeNode root) {
        diameter = 0;
        height(root);
        return diameter;
    }
}`,
        python: `class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        self.diameter = 0
        def height(node):
            if not node:
                return 0
            lh = height(node.left)
            rh = height(node.right)
            self.diameter = max(self.diameter, lh + rh)
            return 1 + max(lh, rh)
            
        height(root)
        return self.diameter`,
        typescript: `function diameterOfBinaryTree(root: TreeNode | null): number {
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
}`
      }
    }
  },

  'balanced-binary-tree': {
    statement: 'Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is defined as a binary tree in which the left and right subtrees of every node differ in height by no more than 1.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: 'true' },
      { input: 'root = [1,2,2,3,3,null,null,4,4]', output: 'false' },
      { input: 'root = []', output: 'true' }
    ],
    constraints: [
      'The number of nodes in the tree is in the range [0, 5000].',
      '-10^4 <= Node.val <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Bottom-Up Height Check (O(N) DFS / Striver takeUforward): Return `-1` as sentinel when an unbalanced subtree is encountered. Compute height bottom-up; if `abs(lh - rh) > 1` or either child returned `-1`, immediately propagate `-1` upwards without redundant recalculations.',
      steps: [
        '1. Define recursive `dfsHeight(node)`:',
        '   - If `node == nullptr`, return 0.',
        '   - `lh = dfsHeight(node->left)`. If `lh == -1` return -1.',
        '   - `rh = dfsHeight(node->right)`. If `rh == -1` return -1.',
        '   - If `abs(lh - rh) > 1` return -1.',
        '   - Return `1 + max(lh, rh)`.',
        '2. Return `dfsHeight(root) != -1`.'
      ],
      timeComplexity: 'O(N) — Single postorder traversal.',
      spaceComplexity: 'O(H) — Height of tree recursion stack.',
      code: {
        cpp: `class Solution {
    int dfsHeight(TreeNode* root) {
        if (!root) return 0;
        int lh = dfsHeight(root->left);
        if (lh == -1) return -1;
        int rh = dfsHeight(root->right);
        if (rh == -1) return -1;
        if (abs(lh - rh) > 1) return -1;
        return 1 + max(lh, rh);
    }
public:
    bool isBalanced(TreeNode* root) {
        return dfsHeight(root) != -1;
    }
};`,
        java: `class Solution {
    private int dfsHeight(TreeNode root) {
        if (root == null) return 0;
        int lh = dfsHeight(root.left);
        if (lh == -1) return -1;
        int rh = dfsHeight(root.right);
        if (rh == -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }

    public boolean isBalanced(TreeNode root) {
        return dfsHeight(root) != -1;
    }
}`,
        python: `class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        def dfs_height(node):
            if not node:
                return 0
            lh = dfs_height(node.left)
            if lh == -1: return -1
            rh = dfs_height(node.right)
            if rh == -1: return -1
            if abs(lh - rh) > 1: return -1
            return 1 + max(lh, rh)
            
        return dfs_height(root) != -1`,
        typescript: `function isBalanced(root: TreeNode | null): boolean {
  function dfsHeight(node: TreeNode | null): number {
    if (!node) return 0;
    const lh = dfsHeight(node.left);
    if (lh === -1) return -1;
    const rh = dfsHeight(node.right);
    if (rh === -1) return -1;
    if (Math.abs(lh - rh) > 1) return -1;
    return 1 + Math.max(lh, rh);
  }
  return dfsHeight(root) !== -1;
}`
      }
    }
  },

  'same-tree': {
    statement: 'Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.',
    examples: [
      { input: 'p = [1,2,3], q = [1,2,3]', output: 'true' },
      { input: 'p = [1,2], q = [1,null,2]', output: 'false' },
      { input: 'p = [1,2,1], q = [1,1,2]', output: 'false' }
    ],
    constraints: [
      'The number of nodes in both trees is in the range [0, 100].',
      '-10^4 <= Node.val <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Simultaneous Preorder Traversal: Two trees are identical if: 1. Both current nodes are null (true). 2. Only one is null or values differ (false). 3. Their left subtrees are identical and right subtrees are identical.',
      steps: [
        '1. If `p == nullptr || q == nullptr`, return `p == q`.',
        '2. If `p->val != q->val`, return false.',
        '3. Return `isSameTree(p->left, q->left) && isSameTree(p->right, q->right)`.'
      ],
      timeComplexity: 'O(min(N, M)) — Visits nodes in lockstep.',
      spaceComplexity: 'O(min(H1, H2)) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p || !q) return p == q;
        return (p->val == q->val) &&
               isSameTree(p->left, q->left) &&
               isSameTree(p->right, q->right);
    }
};`,
        java: `class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null || q == null) return p == q;
        return (p.val == q.val) &&
               isSameTree(p.left, q.left) &&
               isSameTree(p.right, q.right);
    }
}`,
        python: `class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if not p or not q:
            return p == q
        return (p.val == q.val and
                self.isSameTree(p.left, q.left) and
                self.isSameTree(p.right, q.right))`,
        typescript: `function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  if (!p || !q) return p === q;
  return p.val === q.val &&
         isSameTree(p.left, q.left) &&
         isSameTree(p.right, q.right);
}`
      }
    }
  },

  'subtree-of-another-tree': {
    statement: 'Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise. A subtree of a binary tree tree is a tree that consists of a node in tree and all of this node\'s descendants.',
    examples: [
      { input: 'root = [3,4,5,1,2], subRoot = [4,1,2]', output: 'true' },
      { input: 'root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]', output: 'false' }
    ],
    constraints: [
      'The number of nodes in the root tree is in the range [1, 2000].',
      'The number of nodes in the subRoot tree is in the range [1, 1000].',
      '-10^4 <= root.val <= 10^4',
      '-10^4 <= subRoot.val <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Recursive Subtree Matching: A tree rooted at `root` contains `subRoot` if `isSameTree(root, subRoot)` is true, or if `subRoot` is a subtree of `root->left`, or if `subRoot` is a subtree of `root->right`.',
      steps: [
        '1. If `subRoot == nullptr`, return true (empty tree is always a subtree).',
        '2. If `root == nullptr`, return false.',
        '3. If `isSameTree(root, subRoot)` is true, return true.',
        '4. Return `isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot)`.'
      ],
      timeComplexity: 'O(N * M) — Where N is nodes in root and M is nodes in subRoot.',
      spaceComplexity: 'O(H) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
    bool isSame(TreeNode* p, TreeNode* q) {
        if (!p || !q) return p == q;
        return (p->val == q->val) && isSame(p->left, q->left) && isSame(p->right, q->right);
    }
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!subRoot) return true;
        if (!root) return false;
        if (isSame(root, subRoot)) return true;
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);
    }
};`,
        java: `class Solution {
    private boolean isSame(TreeNode p, TreeNode q) {
        if (p == null || q == null) return p == q;
        return (p.val == q.val) && isSame(p.left, q.left) && isSame(p.right, q.right);
    }

    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (subRoot == null) return true;
        if (root == null) return false;
        if (isSame(root, subRoot)) return true;
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
    }
}`,
        python: `class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        if not subRoot: return True
        if not root: return False
        
        def is_same(p, q):
            if not p or not q: return p == q
            return p.val == q.val and is_same(p.left, q.left) and is_same(p.right, q.right)
            
        if is_same(root, subRoot):
            return True
        return self.isSubtree(root.left, subRoot) or self.isSubtree(root.right, subRoot)`,
        typescript: `function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
  if (!subRoot) return true;
  if (!root) return false;
  
  function isSame(p: TreeNode | null, q: TreeNode | null): boolean {
    if (!p || !q) return p === q;
    return p.val === q.val && isSame(p.left, q.left) && isSame(p.right, q.right);
  }
  
  if (isSame(root, subRoot)) return true;
  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}`
      }
    }
  },

  'lowest-common-ancestor-of-a-binary-search-tree': {
    statement: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST. According to the definition of LCA on Wikipedia: "The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself)."',
    examples: [
      { input: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8', output: '6', explanation: 'The LCA of nodes 2 and 8 is 6.' },
      { input: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4', output: '2', explanation: 'The LCA of nodes 2 and 4 is 2, since a node can be a descendant of itself.' }
    ],
    constraints: [
      'The number of nodes in the tree is in the range [2, 10^5].',
      '-10^9 <= Node.val <= 10^9',
      'All Node.val are unique.',
      'p != q',
      'p and q will exist in the BST.'
    ],
    optimalSolution: {
      intuition: 'BST Invariant Traversal (Striver takeUforward): Exploit the BST property: 1. If both `p->val` and `q->val` are strictly less than `root->val`, LCA must lie in the left subtree. 2. If both `p->val` and `q->val` are strictly greater than `root->val`, LCA must lie in the right subtree. 3. The first node where the path diverges (one is on left, one on right, or root equals p/q) is the LCA.',
      steps: [
        '1. Initialize `curr = root`.',
        '2. While `curr != nullptr`:',
        '   - If `p->val < curr->val && q->val < curr->val`: `curr = curr->left`.',
        '   - Else if `p->val > curr->val && q->val > curr->val`: `curr = curr->right`.',
        '   - Else: return `curr` (split point found).',
        '3. Return `nullptr`.'
      ],
      timeComplexity: 'O(H) — Proportional to tree height H (O(log N) for balanced BST).',
      spaceComplexity: 'O(1) — Iterative traversal with constant extra memory.',
      code: {
        cpp: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        TreeNode* cur = root;
        while (cur) {
            if (p->val < cur->val && q->val < cur->val) {
                cur = cur->left;
            } else if (p->val > cur->val && q->val > cur->val) {
                cur = cur->right;
            } else {
                return cur;
            }
        }
        return nullptr;
    }
};`,
        java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode cur = root;
        while (cur != null) {
            if (p.val < cur.val && q.val < cur.val) {
                cur = cur.left;
            } else if (p.val > cur.val && q.val > cur.val) {
                cur = cur.right;
            } else {
                return cur;
            }
        }
        return null;
    }
}`,
        python: `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        cur = root
        while cur:
            if p.val < cur.val and q.val < cur.val:
                cur = cur.left
            elif p.val > cur.val and q.val > cur.val:
                cur = cur.right
            else:
                return cur
        return None`,
        typescript: `function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
  let cur = root;
  while (cur && p && q) {
    if (p.val < cur.val && q.val < cur.val) {
      cur = cur.left;
    } else if (p.val > cur.val && q.val > cur.val) {
      cur = cur.right;
    } else {
      return cur;
    }
  }
  return null;
}`
      }
    }
  }
};
