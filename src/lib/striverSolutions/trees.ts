import { StriverProblemData } from './types';

export const TREE_SOLUTIONS: Record<string, StriverProblemData> = {
  "maximum-depth-of-binary-tree": {
    "statement": "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    "examples": [
      {
        "input": "root = [3,9,20,null,null,15,7]",
        "output": "3"
      }
    ],
    "constraints": [
      "The number of nodes in the tree is in the range [0, 10^4]."
    ],
    "optimalSolution": {
      "intuition": "Recursive DFS: The maximum depth of a tree is 1 + max(maxDepth(left), maxDepth(right)). Base case: if root is null, return 0.",
      "steps": [
        "1. If root is nullptr, return 0.",
        "2. lh = maxDepth(root->left).",
        "3. rh = maxDepth(root->right).",
        "4. Return 1 + max(lh, rh)."
      ],
      "timeComplexity": "O(N) — Every node visited once.",
      "spaceComplexity": "O(H) — Height of tree for recursion stack.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        if (root == nullptr) return 0;\n        int lh = maxDepth(root->left);\n        int rh = maxDepth(root->right);\n        return 1 + max(lh, rh);\n    }\n};",
        "java": "class Solution {\n    public int maxDepth(TreeNode root) {\n        if (root == null) return 0;\n        int lh = maxDepth(root.left);\n        int rh = maxDepth(root.right);\n        return 1 + Math.max(lh, rh);\n    }\n}",
        "python": "class Solution:\n    def maxDepth(self, root: Optional[TreeNode]) -> int:\n        if not root: return 0\n        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))",
        "typescript": "function maxDepth(root: TreeNode | null): number {\n  if (!root) return 0;\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}"
      }
    }
  },
  "validate-binary-search-tree": {
    "statement": "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
    "examples": [
      {
        "input": "root = [2,1,3]",
        "output": "true"
      },
      {
        "input": "root = [5,1,4,null,null,3,6]",
        "output": "false"
      }
    ],
    "constraints": [
      "The number of nodes in the tree is in the range [1, 10^4]."
    ],
    "optimalSolution": {
      "intuition": "Each node in a BST must fall within a valid range (minVal, maxVal). When moving left, update maxVal = root->val. When moving right, update minVal = root->val.",
      "steps": [
        "1. isValidBST(root, minVal, maxVal):",
        "2. If root is null, return true.",
        "3. If root->val <= minVal or root->val >= maxVal, return false.",
        "4. Return isValidBST(root->left, minVal, root->val) && isValidBST(root->right, root->val, maxVal)."
      ],
      "timeComplexity": "O(N) — Visits each node once.",
      "spaceComplexity": "O(H) — Recursion stack.",
      "code": {
        "cpp": "class Solution {\n    bool isValid(TreeNode* root, long long minVal, long long maxVal) {\n        if (root == nullptr) return true;\n        if (root->val <= minVal || root->val >= maxVal) return false;\n        return isValid(root->left, minVal, root->val) && isValid(root->right, root->val, maxVal);\n    }\npublic:\n    bool isValidBST(TreeNode* root) {\n        return isValid(root, LLONG_MIN, LLONG_MAX);\n    }\n};",
        "java": "class Solution {\n    private boolean isValid(TreeNode root, long minVal, long maxVal) {\n        if (root == null) return true;\n        if (root.val <= minVal || root.val >= maxVal) return false;\n        return isValid(root.left, minVal, root.val) && isValid(root.right, root.val, maxVal);\n    }\n    public boolean isValidBST(TreeNode root) {\n        return isValid(root, Long.MIN_VALUE, Long.MAX_VALUE);\n    }\n}",
        "python": "class Solution:\n    def isValidBST(self, root: Optional[TreeNode]) -> bool:\n        def valid(node, min_v, max_v):\n            if not node: return True\n            if not (min_v < node.val < max_v): return False\n            return valid(node.left, min_v, node.val) and valid(node.right, node.val, max_v)\n        return valid(root, -float('inf'), float('inf'))",
        "typescript": "function isValidBST(root: TreeNode | null): boolean {\n  function check(node: TreeNode | null, min: number, max: number): boolean {\n    if (!node) return true;\n    if (node.val <= min || node.val >= max) return false;\n    return check(node.left, min, node.val) && check(node.right, node.val, max);\n  }\n  return check(root, -Infinity, Infinity);\n}"
      }
    }
  }
};
