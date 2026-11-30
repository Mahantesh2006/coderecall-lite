import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

g5_defs = {
    # ---------------- BINARY TREE (38) ----------------
    20351: {
        "statement": "A Binary Tree is a hierarchical non-linear tree data structure in which each node has at most two children, referred to as the left child and the right child. Master structural representations and properties.",
        "examples": [{"input": "Root node 1 with left child 2 and right child 3", "output": "Tree with nodes [1, 2, 3]", "explanation": "Binary tree where each node has at most two children."}],
        "title": "Binary Tree Hierarchical Representation",
        "intuition": "Tree structure where recursive traversal (DFS) and level order (BFS) explore parent-child relationships.",
        "steps": ["1. Define TreeNode: val, left, right.", "2. Left child stores left subtree; right child stores right subtree.", "3. Terminate traversal on null leaves."]
    },
    20352: {
        "statement": "Given the root of a binary tree, return the inorder traversal of its nodes' values (Left -> Root -> Right).",
        "examples": [{"input": "root = [1, null, 2, 3]", "output": "[1, 3, 2]", "explanation": "Inorder visits left subtree, root, then right subtree."}],
        "title": "Left-Root-Right Recursive Traversal",
        "intuition": "Traverse left subtree recursively, visit current node, then traverse right subtree recursively.",
        "steps": ["1. If root is null, return.", "2. inorder(root.left).", "3. Record root.val.", "4. inorder(root.right)."]
    },
    20353: {
        "statement": "Given the root of a binary tree, return the preorder traversal of its nodes' values (Root -> Left -> Right).",
        "examples": [{"input": "root = [1, null, 2, 3]", "output": "[1, 2, 3]", "explanation": "Preorder visits root first, then left subtree, then right subtree."}],
        "title": "Root-Left-Right Recursive Traversal",
        "intuition": "Visit the current root node first, then recursively traverse left and right subtrees.",
        "steps": ["1. If root is null, return.", "2. Record root.val.", "3. preorder(root.left).", "4. preorder(root.right)."]
    },
    20354: {
        "statement": "Given the root of a binary tree, return the postorder traversal of its nodes' values (Left -> Right -> Root).",
        "examples": [{"input": "root = [1, null, 2, 3]", "output": "[3, 2, 1]", "explanation": "Postorder visits left subtree, right subtree, then root."}],
        "title": "Left-Right-Root Recursive Traversal",
        "intuition": "Traverse both children subtrees before processing the parent root node.",
        "steps": ["1. If root is null, return.", "2. postorder(root.left).", "3. postorder(root.right).", "4. Record root.val."]
    },
    20355: {
        "statement": "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e. from left to right, level by level).",
        "examples": [{"input": "root = [3, 9, 20, null, null, 15, 7]", "output": "[[3], [9, 20], [15, 7]]", "explanation": "Nodes grouped level by level from top to bottom."}],
        "title": "Queue-Based Breadth First Search (BFS)",
        "intuition": "Use a queue to process nodes level by level. For each level, record nodes and enqueue their children.",
        "steps": ["1. If root is null, return [].", "2. Queue contains root. While queue not empty: count = queue.size.", "3. For each node in level: pop, add val, push children.", "4. Append level list to result."]
    },
    20356: {
        "statement": "Given the root of a binary tree, calculate and return the total number of nodes in the tree.",
        "examples": [{"input": "root = [1, 2, 3, 4, 5]", "output": "5", "explanation": "Tree contains 5 nodes."}],
        "title": "Recursive Subtree Node Summation",
        "intuition": "Size of a tree is 1 + size(left_subtree) + size(right_subtree). Base case is 0 for null nodes.",
        "steps": ["1. If root is null, return 0.", "2. Return 1 + countNodes(root.left) + countNodes(root.right)."]
    },
    20357: {
        "statement": "Given the root of a binary tree, return its maximum depth. Maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
        "examples": [{"input": "root = [3, 9, 20, null, null, 15, 7]", "output": "3", "explanation": "Longest root-to-leaf path is 3 -> 20 -> 15 (depth 3)."}],
        "title": "Max Depth Divide and Conquer",
        "intuition": "Depth of current node is 1 + max(depth(left), depth(right)).",
        "steps": ["1. If root is null, return 0.", "2. Return 1 + max(maxDepth(root.left), maxDepth(root.right))."]
    },
    20358: {
        "statement": "Given the root of a binary tree, return the maximum width of the given tree. The maximum width of a tree is the maximum width among all levels (including null nodes between existing nodes).",
        "examples": [{"input": "root = [1, 3, 2, 5, 3, null, 9]", "output": "4", "explanation": "Maximum width at level 3 between nodes 5 and 9 is 4."}],
        "title": "Zero-Indexed Level BFS Width Tracking",
        "intuition": "Assign indices to nodes: left child is 2*i, right child is 2*i + 1. Width of a level is last_index - first_index + 1.",
        "steps": ["1. Queue stores pair (node, index).", "2. Normalize indices at each level by subtracting first index.", "3. Width = last_idx - first_idx + 1; track max width."]
    },
    20359: {
        "statement": "Given a binary tree, determine if it is height-balanced. A binary tree is balanced if the depth of the two subtrees of every node never differs by more than one.",
        "examples": [{"input": "root = [3, 9, 20, null, null, 15, 7]", "output": "true", "explanation": "Depth differences are <= 1 everywhere."}],
        "title": "Bottom-Up Height Checking (-1 Sentinel)",
        "intuition": "Compute heights bottom-up. If any subtree is unbalanced, propagate -1 immediately to avoid redundant recomputations.",
        "steps": ["1. Helper dfs(node): if null return 0.", "2. lh = dfs(node.left), rh = dfs(node.right).", "3. If lh == -1 or rh == -1 or abs(lh - rh) > 1 return -1; else return 1 + max(lh, rh).", "4. Return dfs(root) != -1."]
    },
    20360: {
        "statement": "Given the roots of two binary trees p and q, write a function to check if they are identical or not. Two binary trees are identical if they are structurally identical and nodes have the same value.",
        "examples": [{"input": "p = [1, 2, 3], q = [1, 2, 3]", "output": "true", "explanation": "Both trees have identical structure and values."}],
        "title": "Simultaneous Preorder Traversal",
        "intuition": "Two trees are identical if both are null, or both have identical values and their left and right subtrees are identical.",
        "steps": ["1. If both null, return true.", "2. If one is null or p.val != q.val, return false.", "3. Return isSameTree(p.left, q.left) && isSameTree(p.right, q.right)."]
    },
    20361: {
        "statement": "Given two binary trees, check whether they are mirror reflections of each other (symmetric across root).",
        "examples": [{"input": "t1 = [1, 2, 3], t2 = [1, 3, 2]", "output": "true", "explanation": "Trees are mirror reflections."}],
        "title": "Cross-Subtree Reflection Check",
        "intuition": "Two trees are mirrors if roots match, and t1.left is a mirror of t2.right while t1.right is a mirror of t2.left.",
        "steps": ["1. If both null return true; if one null return false.", "2. Return (t1.val == t2.val) && isMirror(t1.left, t2.right) && isMirror(t1.right, t2.left)."]
    },
    20362: {
        "statement": "Given a Binary Tree, check if it is a Sum Tree. A Sum Tree is a binary tree where the value of a node is equal to the sum of the nodes present in its left and right subtrees (leaf nodes have sum 0).",
        "examples": [{"input": "root = [26, 10, 3, 4, 6, null, 3]", "output": "true", "explanation": "26 = (10 + 4 + 6) + (3 + 3) = 20 + 6 = 26."}],
        "title": "Bottom-Up Subtree Sum Validation",
        "intuition": "Return sum of subtree if valid, or sentinel -1 if invalid. A non-leaf node must satisfy node.val == left_sum + right_sum.",
        "steps": ["1. If null return 0; if leaf return node.val.", "2. Check if left and right subtrees are valid.", "3. Verify node.val == left_sum + right_sum; return 2 * node.val."]
    },
    20363: {
        "statement": "Given a Binary Tree, return its Left View. The left view contains all nodes that are first seen when the tree is viewed from the left side.",
        "examples": [{"input": "root = [1, 2, 3, 4, 5, 6, 7]", "output": "[1, 2, 4]", "explanation": "Leftmost nodes at levels 0, 1, 2 are 1, 2, 4."}],
        "title": "DFS First-Visit per Level",
        "intuition": "Traverse tree with DFS visiting root -> left -> right. When level == result.size, the current node is the first node seen at that level.",
        "steps": ["1. dfs(node, level): if null return.", "2. If level == result.size: result.push_back(node.val).", "3. dfs(node.left, level + 1); dfs(node.right, level + 1)."]
    },
    20364: {
        "statement": "Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.",
        "examples": [{"input": "root = [1, 2, 3, null, 5, null, 4]", "output": "[1, 3, 4]", "explanation": "Rightmost nodes visible from right are 1, 3, 4."}],
        "title": "Reverse Preorder Right-First Traversal",
        "intuition": "Traverse tree with DFS visiting root -> right -> left. If level == result.size, current node is the rightmost node at this level.",
        "steps": ["1. dfs(node, level): if null return.", "2. If level == result.size: result.push_back(node.val).", "3. dfs(node.right, level + 1); dfs(node.left, level + 1)."]
    },
    20365: {
        "statement": "Given the root of a binary tree and an integer targetSum, return true if the tree has a root-to-leaf path such that adding up all the values along the path equals targetSum.",
        "examples": [{"input": "root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], targetSum = 22", "output": "true", "explanation": "Path 5 -> 4 -> 11 -> 2 sums to 22."}],
        "title": "Target Sum Subtraction DFS",
        "intuition": "Subtract node.val from targetSum. If at a leaf node and remaining target equals node.val, path exists.",
        "steps": ["1. If root is null, return false.", "2. If isLeaf(root): return targetSum == root.val.", "3. Return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val)."]
    },
    20366: {
        "statement": "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. Return the maximum path sum of any non-empty path in the tree.",
        "examples": [{"input": "root = [-10, 9, 20, null, null, 15, 7]", "output": "42", "explanation": "Optimal path is 15 -> 20 -> 7 with sum 15 + 20 + 7 = 42."}],
        "title": "Postorder Maximum Gain Path",
        "intuition": "At each node, compute max gain from left and right subtrees (ignoring negatives by max(0, gain)). The path through current node has sum node.val + left_gain + right_gain.",
        "steps": ["1. Helper maxGain(node): if null return 0.", "2. left = max(0, maxGain(node.left)), right = max(0, maxGain(node.right)).", "3. max_sum = max(max_sum, node.val + left + right).", "4. Return node.val + max(left, right)."]
    },
    20367: {
        "statement": "Design an algorithm to serialize and deserialize a binary tree. Serialization is the conversion of a binary tree into a string sequence, and deserialization is converting that string back into the original tree structure.",
        "examples": [{"input": "root = [1, 2, 3, null, null, 4, 5]", "output": "String representation and exact reconstructed tree", "explanation": "Lossless round-trip tree serialization."}],
        "title": "Preorder Traversal with Null Sentinels",
        "intuition": "Serialize using preorder traversal, emitting values and '#' for null nodes separated by commas. Deserialize recursively using a queue of tokens.",
        "steps": ["1. serialize(root): if null return \"#,\"; return str(root.val) + \",\" + serialize(root.left) + serialize(root.right).", "2. deserialize(tokens): pop next token; if '#' return null; create node, recurse left and right."]
    },
    20368: {
        "statement": "Given the root of a binary tree, return the inorder traversal of its nodes' values iteratively using an explicit stack without recursion.",
        "examples": [{"input": "root = [1, null, 2, 3]", "output": "[1, 3, 2]", "explanation": "Iterative stack simulates call stack."}],
        "title": "Explicit Stack Inorder Simulation",
        "intuition": "Push current node and all its left descendants onto stack. Pop node, visit it, and move to its right child.",
        "steps": ["1. curr = root, stack = [].", "2. While curr != null or stack not empty:", "3. While curr != null: stack.push(curr); curr = curr.left.", "4. curr = stack.pop(); ans.push(curr.val); curr = curr.right."]
    },
    20369: {
        "statement": "Given the root of a binary tree, return the preorder traversal of its nodes' values iteratively using an explicit stack.",
        "examples": [{"input": "root = [1, null, 2, 3]", "output": "[1, 2, 3]", "explanation": "Preorder iterative traversal."}],
        "title": "Stack Preorder with Right-Child-First Push",
        "intuition": "Push root to stack. While stack not empty: pop node, visit it, push its right child then left child (so left child is processed first).",
        "steps": ["1. If null return [].", "2. stack.push(root).", "3. While stack not empty: curr = stack.pop(); ans.push(curr.val); if (curr.right) push curr.right; if (curr.left) push curr.left."]
    },
    20370: {
        "statement": "Given the root of a binary tree, return the postorder traversal of its nodes' values iteratively using an explicit stack.",
        "examples": [{"input": "root = [1, null, 2, 3]", "output": "[3, 2, 1]", "explanation": "Iterative postorder traversal."}],
        "title": "Two-Stack or Reverse Preorder Traversal",
        "intuition": "Traverse in modified preorder (Root -> Right -> Left) and push nodes into a second stack or reverse result list to achieve (Left -> Right -> Root).",
        "steps": ["1. stack1.push(root).", "2. While stack1 not empty: curr = stack1.pop(); stack2.push(curr); push curr.left then curr.right to stack1.", "3. Pop all elements from stack2 to obtain postorder."]
    },
    20371: {
        "statement": "Implement Morris Inorder Traversal to traverse a binary tree in O(N) time and O(1) auxiliary space without using recursion or an explicit stack.",
        "examples": [{"input": "root = [1, 2, 3, 4, 5]", "output": "[4, 2, 5, 1, 3]", "explanation": "Inorder traversal achieved with zero extra memory."}],
        "title": "Morris Traversal Threaded Binary Tree",
        "intuition": "Create temporary threads from inorder predecessor back to current node. If predecessor's right is null, make thread and move left. If already points to current, remove thread, visit current, move right.",
        "steps": ["1. If left is null: visit curr, curr = curr.right.", "2. Else find rightmost node of left subtree (pred).", "3. If pred.right == null: pred.right = curr, curr = curr.left; else pred.right = null, visit curr, curr = curr.right."]
    },
    20372: {
        "statement": "Given a binary tree, find the sum of all nodes on the longest path from the root to a leaf node. If two or more paths have the same maximum length, choose the path with the maximum sum.",
        "examples": [{"input": "root = [4, 2, 5, 7, 1, 2, 3]", "output": "13", "explanation": "Longest paths have length 3: 4 -> 2 -> 7 (sum 13) is greatest."}],
        "title": "DFS Max Length and Sum Tracking",
        "intuition": "Track (max_length, max_sum) during DFS. Update max_sum when a strictly longer path is found, or take max sum on equal length.",
        "steps": ["1. dfs(node, len, sum): if null: if len > max_len: max_len = len, max_sum = sum; else if len == max_len: max_sum = max(max_sum, sum); return.", "2. dfs(node.left, len + 1, sum + node.val).", "3. dfs(node.right, len + 1, sum + node.val)."]
    },
    20373: {
        "statement": "Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree (path may or may not pass through the root).",
        "examples": [{"input": "root = [1, 2, 3, 4, 5]", "output": "3", "explanation": "Longest path is [4, 2, 1, 3] or [5, 2, 1, 3], length 3 edges."}],
        "title": "Postorder Subtree Height Diameter",
        "intuition": "Diameter passing through any node is left_height + right_height. Traverse bottom-up, updating diameter while returning node height.",
        "steps": ["1. height(node): if null return 0.", "2. lh = height(node.left), rh = height(node.right).", "3. diameter = max(diameter, lh + rh).", "4. Return 1 + max(lh, rh)."]
    },
    20375: {
        "statement": "Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.",
        "examples": [{"input": "preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]", "output": "[3, 9, 20, null, null, 15, 7]", "explanation": "Reconstructed binary tree."}],
        "title": "Preorder Root with Inorder Index Map",
        "intuition": "First element of preorder is root. Inorder map finds root position, splitting left and right subtrees. Recursively build subtrees.",
        "steps": ["1. Hash map stores inorder value -> index.", "2. Root is preorder[pre_idx++].", "3. Recurse left subtree in range [in_start, in_root - 1].", "4. Recurse right subtree in range [in_root + 1, in_end]."]
    },
    20376: {
        "statement": "Given a Binary Tree, check if all leaf nodes are at the same level.",
        "examples": [{"input": "root = [1, 2, 3, 4, 5, null, 6]", "output": "true", "explanation": "All leaves (4, 5, 6) are at level 3."}],
        "title": "Leaf Level Anchor DFS",
        "intuition": "Record level of first encountered leaf. Every subsequent leaf must match this anchor level.",
        "steps": ["1. Traverse tree with DFS tracking level.", "2. When leaf reached: if leaf_level == 0 set leaf_level = level; else if level != leaf_level return false.", "3. Return true if all match."]
    },
    20377: {
        "statement": "Given a binary tree, connect each node to its next right node at the same level. All nextRight pointers are initially NULL.",
        "examples": [{"input": "root = [1, 2, 3, 4, 5, 6, 7]", "output": "2->3, 4->5->6->7", "explanation": "Nodes at each level linked left to right."}],
        "title": "Level Order Queue Next Pointer Linking",
        "intuition": "Perform BFS level by level. Link current node's next pointer to the next node in the queue at the same level.",
        "steps": ["1. Queue stores nodes.", "2. For each level: iterate size times; curr.nextRight = (i < size - 1) ? queue.front() : null.", "3. Push child nodes into queue."]
    },
    20378: {
        "statement": "Given a Binary Tree, find all nodes that do not have a sibling (i.e. their parent has only one child). Return sorted list of values, or -1 if all have siblings.",
        "examples": [{"input": "root = [37, 20, null, 113]", "output": "[20, 113]", "explanation": "20 has no sibling; 113 has no sibling."}],
        "title": "Single Child Detection DFS",
        "intuition": "Traverse tree. If a node has left child but no right child, record left.val. If right child but no left child, record right.val.",
        "steps": ["1. dfs(node): if null return.", "2. If node.left and !node.right: ans.push(node.left.val).", "3. If node.right and !node.left: ans.push(node.right.val).", "4. Sort result list."]
    },
    20379: {
        "statement": "Given the root of a binary tree, invert the tree (convert into its mirror reflection) and return its root.",
        "examples": [{"input": "root = [4, 2, 7, 1, 3, 6, 9]", "output": "[4, 7, 2, 9, 6, 3, 1]", "explanation": "All left and right subtrees inverted."}],
        "title": "Recursive Child Pointer Swapping",
        "intuition": "Swap left and right children for every node recursively.",
        "steps": ["1. If root is null, return null.", "2. swap(root.left, root.right).", "3. invertTree(root.left); invertTree(root.right); return root."]
    },
    20380: {
        "statement": "Given the root of a binary tree, flatten the tree into a \"linked list\" in-place following preorder traversal using the right child pointers. Left pointers must be set to null.",
        "examples": [{"input": "root = [1, 2, 5, 3, 4, null, 6]", "output": "[1, null, 2, null, 3, null, 4, null, 5, null, 6]", "explanation": "Flattened into right-linked chain in preorder."}],
        "title": "Reverse Postorder Pointer Rewiring",
        "intuition": "Traverse in reverse preorder (Right -> Left -> Root). Keep track of previous node, pointing root.right = prev and root.left = null.",
        "steps": ["1. prev = null.", "2. flatten(root.right); flatten(root.left).", "3. root.right = prev, root.left = null, prev = root."]
    },
    20381: {
        "statement": "Given the root of a binary tree, find the maximum value v for which there exist different nodes a and b where v = |a.val - b.val| and a is an ancestor of b.",
        "examples": [{"input": "root = [8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]", "output": "7", "explanation": "Between ancestor 8 and node 1: |8 - 1| = 7."}],
        "title": "Path Min and Max DFS Propagation",
        "intuition": "Track the minimum and maximum values along the root-to-leaf path. At leaf, the maximum difference is max_val - min_val.",
        "steps": ["1. dfs(node, cur_min, cur_max): if null return cur_max - cur_min.", "2. cur_min = min(cur_min, node.val), cur_max = max(cur_max, node.val).", "3. Return max(dfs(node.left, cur_min, cur_max), dfs(node.right, cur_min, cur_max))."]
    },
    20382: {
        "statement": "Given the root of a binary tree, calculate the vertical order traversal of the binary tree. For each node at (row, col), its left child is at (row + 1, col - 1) and right child at (row + 1, col + 1). Return nodes ordered from leftmost column to rightmost.",
        "examples": [{"input": "root = [3, 9, 20, null, null, 15, 7]", "output": "[[9], [3, 15], [20], [7]]", "explanation": "Nodes grouped by vertical column coordinate."}],
        "title": "Coordinate Map with BFS Ordering",
        "intuition": "Assign (row, col) coordinates to each node. Group nodes in a map ordered by col, row, and value.",
        "steps": ["1. BFS queue stores (node, row, col).", "2. Insert into map[col][row].insert(val).", "3. Flatten map into column lists."]
    },
    20383: {
        "statement": "Given a binary tree, print the bottom view from left to right. A node x is in the bottom view if it is the bottommost node at its horizontal distance from root.",
        "examples": [{"input": "root = [20, 8, 22, 5, 3, null, 25, null, null, 10, 14]", "output": "[5, 10, 3, 14, 25]", "explanation": "Bottom-most nodes at horizontal distances."}],
        "title": "BFS Horizontal Distance Overwrite",
        "intuition": "Perform BFS with horizontal distance HD. Because BFS visits top-down, later visited nodes at the same HD overwrite earlier ones, leaving bottom-most nodes.",
        "steps": ["1. Queue stores (node, hd).", "2. Map stores hd -> node.val (overwritten on each encounter).", "3. Output map values sorted by hd."]
    },
    20384: {
        "statement": "Given a binary tree, return its Top View. The top view of a binary tree is the set of nodes visible when the tree is viewed from the top.",
        "examples": [{"input": "root = [1, 2, 3, 4, 5, 6, 7]", "output": "[4, 2, 1, 3, 7]", "explanation": "First node encountered at each horizontal distance."}],
        "title": "BFS Horizontal Distance First-Seen Map",
        "intuition": "Perform BFS with HD. Store node.val in map only if HD has not been seen yet (first seen at that horizontal distance).",
        "steps": ["1. Queue stores (node, hd).", "2. If hd not in map: map[hd] = node.val.", "3. Enqueue children with hd - 1 and hd + 1.", "4. Return map values sorted by hd."]
    },
    20386: {
        "statement": "Given the root of a binary tree, return the spiral (zigzag) level order traversal of its nodes' values (i.e. from left to right, then right to left for the next level and alternate between).",
        "examples": [{"input": "root = [3, 9, 20, null, null, 15, 7]", "output": "[[3], [20, 9], [15, 7]]", "explanation": "Level 0: [3], Level 1: [20, 9], Level 2: [15, 7]."}],
        "title": "BFS Level Alternation",
        "intuition": "Standard BFS level order traversal. Reverse the node values array on alternating levels using a boolean flag.",
        "steps": ["1. Queue stores nodes; left_to_right = true.", "2. Collect level nodes.", "3. If !left_to_right, reverse level array.", "4. Toggle left_to_right."]
    },
    20387: {
        "statement": "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes p and q. The LCA is defined between two nodes p and q as the lowest node in T that has both p and q as descendants.",
        "examples": [{"input": "root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1", "output": "3", "explanation": "LCA of 5 and 1 is 3."}],
        "title": "Postorder Subtree LCA Search",
        "intuition": "If current node is p, q, or null, return it. If both left and right return non-null, current node is LCA.",
        "steps": ["1. If root is null, p, or q, return root.", "2. left = lca(root.left, p, q), right = lca(root.right, p, q).", "3. If left != null and right != null return root.", "4. Return left != null ? left : right."]
    },
    20388: {
        "statement": "Given the root of a binary tree, the value of a target node target, and an integer k, return an array of the values of all nodes that have a distance k from the target node.",
        "examples": [{"input": "root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target = 5, k = 2", "output": "[7, 4, 1]", "explanation": "Nodes at distance 2 from node 5 are 7, 4, and 1."}],
        "title": "Parent Pointers Graph Conversion and BFS",
        "intuition": "Map each node to its parent using BFS to treat tree as an undirected graph. Then run radial BFS from target node up to distance k.",
        "steps": ["1. Build parent pointer hash map via BFS.", "2. Queue starts with target, visited set tracks explored nodes.", "3. Step k times outward (left, right, parent).", "4. Return all nodes currently in queue."]
    },
    20389: {
        "statement": "You are given the root of a binary tree with n nodes where each node in the tree has node.val coins. In one move, we may choose two adjacent nodes and move one coin from one node to another. Return the minimum number of moves to make every node have exactly 1 coin.",
        "examples": [{"input": "root = [3, 0, 0]", "output": "2", "explanation": "Root moves 1 coin to left child, 1 coin to right child (total 2 moves)."}],
        "title": "Postorder Excess Coin Flow",
        "intuition": "The net coin balance of a subtree is node.val + left_balance + right_balance - 1. The number of moves is sum(abs(balance)).",
        "steps": ["1. balance(node): if null return 0.", "2. l = balance(node.left), r = balance(node.right).", "3. moves += abs(l) + abs(r).", "4. Return node.val + l + r - 1."]
    },
    20390: {
        "statement": "Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot, and false otherwise.",
        "examples": [{"input": "root = [3, 4, 5, 1, 2], subRoot = [4, 1, 2]", "output": "true", "explanation": "subRoot is identical to the left subtree of root."}],
        "title": "Subtree Comparison with Identical Tree Helper",
        "intuition": "At each node in root, check if isSameTree(root, subRoot) is true. If not, recurse on root.left and root.right.",
        "steps": ["1. If root is null return false.", "2. If isSameTree(root, subRoot) return true.", "3. Return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot)."]
    },

    # ---------------- BINARY SEARCH TREE (15) ----------------
    20391: {
        "statement": "A Binary Search Tree (BST) is a node-based binary tree data structure where all nodes in the left subtree have values strictly less than the node's value, and all nodes in the right subtree have values strictly greater than the node's value.",
        "examples": [{"input": "root = [4, 2, 7, 1, 3]", "output": "Valid BST", "explanation": "Left values < 4 < Right values."}],
        "title": "Binary Search Tree Properties",
        "intuition": "Enables logarithmic search, insertion, and deletion by halving the search space at each comparison.",
        "steps": ["1. Left subtree < Root < Right subtree.", "2. Inorder traversal yields sorted ascending array.", "3. Search steps left if target < val, else right."]
    },
    20392: {
        "statement": "Given the root of a binary search tree (BST) and an integer val, find the node in the BST that the node's value equals val and return the subtree rooted with that node. If such a node does not exist, return null.",
        "examples": [{"input": "root = [4, 2, 7, 1, 3], val = 2", "output": "[2, 1, 3]", "explanation": "Node 2 found with its subtree."}],
        "title": "Logarithmic BST Search",
        "intuition": "If val == root.val return root. If val < root.val search left; else search right.",
        "steps": ["1. While root != null and root.val != val: root = val < root.val ? root.left : root.right.", "2. Return root."]
    },
    20393: {
        "statement": "Given the root node of a binary search tree (BST) and a value to insert into the tree, return the root node of the BST after the insertion. It is guaranteed that the new value does not exist in the original BST.",
        "examples": [{"input": "root = [4, 2, 7, 1, 3], val = 5", "output": "[4, 2, 7, 1, 3, 5]", "explanation": "5 inserted as left child of 7."}],
        "title": "BST Insertion Leaf Attachment",
        "intuition": "Search for position where val belongs. Attach as left child if smaller than leaf, or right child if greater.",
        "steps": ["1. If root is null, return new Node(val).", "2. If val < root.val: root.left = insert(root.left, val);", "3. Else: root.right = insert(root.right, val);", "4. Return root."]
    },
    20394: {
        "statement": "Given a root node of a BST and a key, delete the node with the given key in the BST. Return the root node of the BST after deletion.",
        "examples": [{"input": "root = [5, 3, 6, 2, 4, null, 7], key = 3", "output": "[5, 4, 6, 2, null, null, 7]", "explanation": "Node 3 deleted, replaced by inorder successor (4)."}],
        "title": "Three-Case BST Node Deletion",
        "intuition": "If 0 children: delete node. If 1 child: replace with child. If 2 children: replace with inorder successor (min of right subtree) and delete successor.",
        "steps": ["1. Locate node.", "2. If 0 or 1 child, return non-null child.", "3. If 2 children: find min in right subtree, copy value, delete successor from right subtree."]
    },
    20395: {
        "statement": "Given a BST and a key, find the Ceil of key in the BST. Ceil is the smallest element in the BST that is greater than or equal to key. Return -1 if no such element exists.",
        "examples": [{"input": "root = [8, 4, 12, 2, 6, 10, 14], key = 5", "output": "6", "explanation": "Ceil of 5 is 6."}],
        "title": "BST Ceil Traversal",
        "intuition": "If root.val == key return key. If root.val < key, ceil must be in right subtree. If root.val > key, record candidate and search left.",
        "steps": ["1. ceil = -1.", "2. While root: if root.val == key return key; if root.val > key: ceil = root.val, root = root.left; else root = root.right.", "3. Return ceil."]
    },
    20396: {
        "statement": "Given a BST and a key, find the Floor of key in the BST. Floor is the greatest element in the BST that is smaller than or equal to key. Return -1 if no such element exists.",
        "examples": [{"input": "root = [8, 4, 12, 2, 6, 10, 14], key = 11", "output": "10", "explanation": "Floor of 11 is 10."}],
        "title": "BST Floor Traversal",
        "intuition": "If root.val == key return key. If root.val > key, floor must be in left subtree. If root.val < key, record candidate and search right.",
        "steps": ["1. floor = -1.", "2. While root: if root.val == key return key; if root.val < key: floor = root.val, root = root.right; else root = root.left.", "3. Return floor."]
    },
    20397: {
        "statement": "Given a BST and a key, find the Inorder Predecessor and Inorder Successor of the key in the BST. Predecessor is the largest value smaller than key; successor is the smallest value greater than key.",
        "examples": [{"input": "root = [50, 30, 70, 20, 40, 60, 80], key = 65", "output": "Predecessor: 60, Successor: 70", "explanation": "Immediate predecessor and successor."}],
        "title": "BST Inorder Predecessor and Successor Tracking",
        "intuition": "Traverse BST: if root.val < key, update pred = root and move right; if root.val > key, update succ = root and move left.",
        "steps": ["1. pred = null, succ = null.", "2. While root != null: if root.val < key: pred = root, root = root.right; else if root.val > key: succ = root, root = root.left; else handle subtrees.", "3. Return pred and succ."]
    },
    20398: {
        "statement": "Given the root of a binary search tree and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.",
        "examples": [{"input": "root = [3, 1, 4, null, 2], k = 1", "output": "1", "explanation": "The 1st smallest element is 1."}],
        "title": "Inorder Traversal Counter",
        "intuition": "Inorder traversal visits BST nodes in strictly sorted ascending order. Return the kth visited node.",
        "steps": ["1. Perform inorder traversal.", "2. Decrement k at each visited node.", "3. When k == 0, record answer and terminate."]
    },
    20399: {
        "statement": "Given the root of a binary search tree and an integer k, return true if there exist two elements in the BST such that their sum is equal to k, or false otherwise.",
        "examples": [{"input": "root = [5, 3, 6, 2, 4, null, 7], k = 9", "output": "true", "explanation": "Nodes 2 and 7 sum to 9."}],
        "title": "BST Two-Pointer Iterator",
        "intuition": "Use two BST iterators: one forward (smallest) and one reverse (largest). Move pointers inward like standard two-pointer 2 Sum.",
        "steps": ["1. next() iterator for left pointer; prev() iterator for right pointer.", "2. While left < right: sum = left + right.", "3. If sum == k return true; if sum < k left = next(); else right = prev().", "4. Return false."]
    },
    20400: {
        "statement": "Given an integer array nums where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.",
        "examples": [{"input": "nums = [-10, -3, 0, 5, 9]", "output": "[0, -3, 9, -10, null, 5]", "explanation": "Balanced BST constructed from sorted array."}],
        "title": "Middle Element Root Divide and Conquer",
        "intuition": "Pick middle element nums[mid] as the root. Recursively construct left subtree from left half and right subtree from right half.",
        "steps": ["1. build(l, r): if l > r return null.", "2. mid = l + (r - l) / 2.", "3. root = new Node(nums[mid]).", "4. root.left = build(l, mid - 1); root.right = build(mid + 1, r); return root."]
    },
    20401: {
        "statement": "Given two Binary Search Trees, merge them into a single balanced BST (or return elements of both in sorted order) in O(m + n) time.",
        "examples": [{"input": "root1 = [5, 3, 6, 2, 4], root2 = [2, 1, 3, null, null, null, 7, 6]", "output": "[1, 2, 2, 3, 3, 4, 5, 6, 6, 7]", "explanation": "Sorted union of elements from both BSTs."}],
        "title": "Inorder Merge and Balanced Reconstruction",
        "intuition": "Extract sorted arrays from both BSTs via inorder traversal. Merge the two sorted arrays in O(m + n). Construct balanced BST from merged array.",
        "steps": ["1. inorder(root1) -> list1, inorder(root2) -> list2.", "2. Merge list1 and list2 into merged_list.", "3. Build balanced BST from merged_list."]
    },
    20402: {
        "statement": "Given the root of a binary tree, determine if it is a valid binary search tree (BST). Every node's value must be strictly between its inherited lower and upper bounds.",
        "examples": [{"input": "root = [2, 1, 3]", "output": "true", "explanation": "Left is 1 < 2, right is 3 > 2."}],
        "title": "Range Validation DFS (min < val < max)",
        "intuition": "Pass valid range (low, high) recursively. Left child must be in (low, node.val) and right child in (node.val, high).",
        "steps": ["1. isValid(node, min_val, max_val): if null return true.", "2. If node.val <= min_val or node.val >= max_val return false.", "3. Return isValid(node.left, min_val, node.val) && isValid(node.right, node.val, max_val)."]
    },
    20403: {
        "statement": "Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes p and q in the BST.",
        "examples": [{"input": "root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8", "output": "6", "explanation": "LCA of 2 and 8 is 6."}],
        "title": "BST Property Split Point Traversal",
        "intuition": "If both p and q are smaller than root, LCA is in left subtree. If both greater, LCA is in right subtree. Otherwise, current root is the split point (LCA).",
        "steps": ["1. While root != null:", "2. If p.val < root.val and q.val < root.val: root = root.left;", "3. Else if p.val > root.val and q.val > root.val: root = root.right;", "4. Else return root."]
    },
    20404: {
        "statement": "You are given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure.",
        "examples": [{"input": "root = [1, 3, null, null, 2]", "output": "[3, 1, null, null, 2]", "explanation": "3 and 1 were swapped; restoring them fixes BST."}],
        "title": "Inorder Inversion Detection",
        "intuition": "Inorder traversal of BST is strictly increasing. Find the two places where prev.val > curr.val and swap the two faulty node values.",
        "steps": ["1. Inorder DFS: compare prev and curr.", "2. First anomaly: first = prev, middle = curr.", "3. Second anomaly: last = curr.", "4. Swap values of first and (last != null ? last : middle)."]
    },
    20405: {
        "statement": "Given the root of a binary tree, find the largest subtree that is a Binary Search Tree (BST), and return the number of nodes in that subtree.",
        "examples": [{"input": "root = [10, 5, 15, 1, 8, null, 7]", "output": "3", "explanation": "Subtree [5, 1, 8] is a valid BST of size 3."}],
        "title": "Bottom-Up BST Metadata Aggregation",
        "intuition": "Postorder traversal returns (is_bst, size, min_val, max_val). Subtree at node is BST if both children are BSTs and left.max < node.val < right.min.",
        "steps": ["1. If null return (true, 0, +inf, -inf).", "2. Postorder on left and right subtrees.", "3. If valid BST: size = 1 + l.size + r.size; track max size; return updated bounds.", "4. Else return (false, max(l.size, r.size), 0, 0)."]
    },

    # ---------------- HEAP (16) ----------------
    20406: {
        "statement": "A Binary Heap is a complete binary tree that satisfies the heap property: in a max-heap, the root is maximum; in a min-heap, the root is minimum. Implemented via arrays with index arithmetic: parent = (i - 1) / 2, left = 2*i + 1, right = 2*i + 2.",
        "examples": [{"input": "insert(10), insert(30), insert(20), extractMin()", "output": "extractMin -> 10", "explanation": "Min-heap always extracts smallest element in O(log N)."}],
        "title": "Binary Heap Complete Tree Array Storage",
        "intuition": "Array-backed complete tree guarantees O(1) space overhead and cache-friendly O(log N) push and pop.",
        "steps": ["1. Heapify up (bubble-up) on insert.", "2. Heapify down (sink) on extract.", "3. Root is always min/max in O(1)."]
    },
    20407: {
        "statement": "Given an array arr of integers, check whether it represents a valid binary max-heap.",
        "examples": [{"input": "arr = [90, 15, 10, 7, 12, 2]", "output": "true", "explanation": "Every parent is greater than its children: 90 > (15, 10), 15 > (7, 12), 10 > 2."}],
        "title": "Parent-Child Invariant Check",
        "intuition": "For every internal node i from 0 to (n - 2) / 2, verify that arr[i] >= arr[2*i + 1] and (if right child exists) arr[i] >= arr[2*i + 2].",
        "steps": ["1. Loop i from 0 to (n - 2) / 2.", "2. If arr[i] < arr[2 * i + 1] return false.", "3. If 2 * i + 2 < n and arr[i] < arr[2 * i + 2] return false.", "4. Return true."]
    },
    20408: {
        "statement": "Given an array of integers arr, sort the array in ascending order using Heap Sort in O(N log N) time and O(1) auxiliary space.",
        "examples": [{"input": "arr = [12, 11, 13, 5, 6, 7]", "output": "[5, 6, 7, 11, 12, 13]", "explanation": "Array sorted in-place using max-heap."}],
        "title": "Build Max-Heap and Extract to Back",
        "intuition": "Build max-heap in O(N). Repeatedly swap root with last element, shrink heap size by 1, and heapify root down.",
        "steps": ["1. Build max heap: for i from n/2 - 1 down to 0: heapify(arr, n, i).", "2. For i from n - 1 down to 1: swap(arr[0], arr[i]); heapify(arr, i, 0).", "3. Array is sorted."]
    },
    20409: {
        "statement": "Given an integer array nums and an integer k, return the kth largest element in the array in O(N log k) time.",
        "examples": [{"input": "nums = [3, 2, 1, 5, 6, 4], k = 2", "output": "5", "explanation": "2nd largest element is 5."}],
        "title": "Min-Heap of Size K",
        "intuition": "Maintain a min-heap of size k. For each element, push to heap; if size exceeds k, pop the smallest. After all elements, heap top is the kth largest.",
        "steps": ["1. Min-heap pq.", "2. For x in nums: pq.push(x); if pq.size > k: pq.pop().", "3. Return pq.top()."]
    },
    20410: {
        "statement": "Given an array arr of n integers, find the k largest elements in the array in descending order.",
        "examples": [{"input": "arr = [1, 23, 12, 9, 30, 2, 50], k = 3", "output": "[50, 30, 23]", "explanation": "The 3 largest elements are 50, 30, and 23."}],
        "title": "Min-Heap Top-K Collection",
        "intuition": "Maintain min-heap of size k. Extract all k elements and reverse them to output in descending order.",
        "steps": ["1. Min-heap of size k retains k largest.", "2. Collect elements into list.", "3. Sort/reverse descending."]
    },
    20411: {
        "statement": "Given a complete binary tree with n nodes (represented as a binary heap), calculate and return the height of the heap.",
        "examples": [{"input": "n = 6", "output": "2", "explanation": "Height of complete binary tree with 6 nodes is floor(log2(6)) = 2."}],
        "title": "Logarithmic Complete Tree Height",
        "intuition": "A complete binary tree of n nodes has height equal to floor(log2(n)).",
        "steps": ["1. If n <= 1 return 0.", "2. Return floor(log2(n))."]
    },
    20412: {
        "statement": "Given n ropes of different lengths, connect them into a single rope. The cost to connect two ropes is equal to the sum of their lengths. Find the minimum cost to connect all ropes.",
        "examples": [{"input": "ropes = [4, 3, 2, 6]", "output": "29", "explanation": "Connect 2 and 3 (cost 5), connect 4 and 5 (cost 9), connect 6 and 9 (cost 15). Total = 5 + 9 + 15 = 29."}],
        "title": "Huffman Greedy Pairing Min-Heap",
        "intuition": "Repeatedly pick the two shortest ropes from a min-heap, combine them, add their sum to total cost, and insert the sum back into the heap.",
        "steps": ["1. Insert all lengths into min-heap.", "2. While heap.size > 1: a = pop(), b = pop(); cost += a + b; push(a + b).", "3. Return cost."]
    },
    20413: {
        "statement": "Given a k-sorted array (nearly sorted) where each element is at most k positions away from its target sorted position, sort the array completely in O(N log k) time.",
        "examples": [{"input": "arr = [6, 5, 3, 2, 8, 10, 9], k = 3", "output": "[2, 3, 5, 6, 8, 9, 10]", "explanation": "Each element was within distance 3 of its sorted index."}],
        "title": "Sliding Min-Heap Window of Size K + 1",
        "intuition": "The element that belongs at index i must be among the first k + 1 elements of the remaining array. Maintain a min-heap of size k + 1.",
        "steps": ["1. Insert first k + 1 elements into min-heap.", "2. For i from 0 to n-1: arr[i] = heap.pop(); if elements remain: heap.push(next_element).", "3. Drain remaining heap elements."]
    },
    20414: {
        "statement": "Given a Binary Search Tree, convert it to a Min Heap such that it retains the complete binary tree structure and for every node, its value is smaller than its children.",
        "examples": [{"input": "BST = [4, 2, 6, 1, 3, 5, 7]", "output": "Min Heap = [1, 2, 5, 3, 4, 6, 7]", "explanation": "Converted into min-heap preserving complete tree structure."}],
        "title": "Inorder Collection with Preorder Assignment",
        "intuition": "Perform inorder traversal on BST to extract values in sorted order. Then perform preorder traversal on the tree, filling nodes with values from the sorted list.",
        "steps": ["1. inorder(root) -> sorted list.", "2. preorder(root): root.val = sorted_list[idx++]; recurse left and right."]
    },
    20415: {
        "statement": "Given two integer arrays A and B of size n each, find the k maximum sum combinations from all possible sums A[i] + B[j] sorted in descending order.",
        "examples": [{"input": "A = [3, 2], B = [1, 4], k = 2", "output": "[7, 6]", "explanation": "Max sums: 3+4=7, 2+4=6."}],
        "title": "Max-Heap Best Neighbor Coordinate Search",
        "intuition": "Sort both arrays descending. Max sum is A[0] + B[0]. Push (A[0] + B[0], 0, 0) into max-heap. Pop max, push adjacent transitions (i+1, j) and (i, j+1).",
        "steps": ["1. Sort A and B descending.", "2. Max-heap stores (sum, i, j). Visited set prevents duplicate states.", "3. Repeat k times: pop max sum, enqueue (i+1, j) and (i, j+1)."]
    },
    20416: {
        "statement": "Design a data structure that calculates the median of a stream of integers. Implement addNum(num) in O(log N) and findMedian() in O(1).",
        "examples": [{"input": "addNum(1), addNum(2), findMedian(), addNum(3), findMedian()", "output": "1.5, then 2.0", "explanation": "Median of [1, 2] is 1.5; median of [1, 2, 3] is 2."}],
        "title": "Two Heaps (Max-Heap Lower Half, Min-Heap Upper Half)",
        "intuition": "Split numbers into two halves: max-heap holds smaller half, min-heap holds larger half. Balance sizes such that max-heap size is equal to or 1 greater than min-heap.",
        "steps": ["1. Push to max-heap, then balance largest of lower to min-heap.", "2. If min-heap size > max-heap size: move top back to max-heap.", "3. findMedian: if sizes equal return (max_top + min_top)/2.0; else return max_top."]
    },
    20417: {
        "statement": "Design a class to find the kth largest element in a stream. Note that it is the kth largest element in the sorted order, not the kth distinct element.",
        "examples": [{"input": "KthLargest(3, [4, 5, 8, 2]), add(3), add(5), add(10)", "output": "4, 5, 5", "explanation": "Maintains kth largest across dynamic stream additions."}],
        "title": "Fixed Min-Heap Stream Filter",
        "intuition": "Maintain min-heap of size k. When adding val, push to heap; if size > k, pop min. Heap top is always the kth largest element in the stream.",
        "steps": ["1. Initialize min-heap with initial elements; keep size <= k.", "2. add(val): heap.push(val); if heap.size > k heap.pop().", "3. Return heap.top()."]
    },
    20418: {
        "statement": "Given k sorted arrays of size n each, merge them into a single sorted output array of size k * n.",
        "examples": [{"input": "arrays = [[1, 5, 6, 8], [2, 4, 10, 12], [3, 7, 9, 11]]", "output": "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]", "explanation": "All k arrays merged into one sorted array."}],
        "title": "K-Way Priority Queue Merge",
        "intuition": "Insert first element of each of the k arrays into a min-heap with its array index. Pop min, append to result, and insert next element from the same array.",
        "steps": ["1. Min-heap stores (val, array_idx, element_idx).", "2. Push first element of each array.", "3. While heap not empty: pop min, append to ans; if next element exists in that array, push it."]
    },
    20419: {
        "statement": "You have k lists of sorted integers in non-decreasing order. Find the smallest range [a, b] that includes at least one number from each of the k lists.",
        "examples": [{"input": "nums = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]", "output": "[20, 24]", "explanation": "Range [20, 24] contains 24 (list 1), 20 (list 2), and 22 (list 3)."}],
        "title": "Min-Heap Multi-Pointer Range Shrinking",
        "intuition": "Insert first element of all k lists into min-heap while tracking the maximum value currently in the heap. The range is [heap.min, current_max]. Advance min to shrink range.",
        "steps": ["1. Min-heap stores (val, list_idx, elem_idx); track max_val.", "2. While heap size == k: pop min; check if current_max - min < best_range; advance to next element in that list and update max_val."]
    },
    20420: {
        "statement": "A city's skyline is the outer contour of the silhouette formed by all the buildings. Given building triplets [left, right, height], return the key points that model the skyline.",
        "examples": [{"input": "buildings = [[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]", "output": "[[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]", "explanation": "Key silhouette contour turning points."}],
        "title": "Sweep-Line with Max-Heap Active Heights",
        "intuition": "Split buildings into start events (height) and end events (-height). Sweep from left to right, maintaining active building heights in a multiset/heap.",
        "steps": ["1. Create events: (x, -h) for start, (x, h) for end. Sort events.", "2. Multiset tracks active heights (with 0 baseline).", "3. When max active height changes, record [x, current_max_height]."]
    },
    20421: {
        "statement": "Given an array of integers arr, sort the array according to the frequency of elements in decreasing order. If two elements have the same frequency, sort them in ascending order.",
        "examples": [{"input": "arr = [2, 5, 2, 8, 5, 6, 8, 8]", "output": "[8, 8, 8, 2, 2, 5, 5, 6]", "explanation": "8 occurs 3 times; 2, 5 occur 2 times; 6 occurs 1 time."}],
        "title": "Frequency Map Custom Comparator Sort",
        "intuition": "Count frequencies using a hash map. Sort elements using a custom comparator: higher frequency first, and smaller value first on ties.",
        "steps": ["1. freq = count_frequencies(arr).", "2. Sort arr using comparator: freq[a] != freq[b] ? freq[b] < freq[a] : a < b.", "3. Return sorted arr."]
    }
}

updated_count = 0
for pid, d in g5_defs.items():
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

print(f"Applied Group 5 enrichments to {updated_count} problems successfully!")
