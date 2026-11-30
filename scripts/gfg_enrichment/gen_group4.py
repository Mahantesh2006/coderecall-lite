import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

g4_defs = {
    # ---------------- LINKED LIST (19) ----------------
    20280: {
        "statement": "A Linked List is a linear dynamic data structure composed of nodes, where each node contains data and one or more references (pointers) to neighboring nodes. Unlike contiguous arrays, linked lists allow efficient O(1) insertions and deletions without memory shifting.",
        "examples": [{"input": "head -> [10] -> [20] -> [30] -> null", "output": "Traversal: 10 20 30", "explanation": "Dynamic pointer-based sequential node traversal."}],
        "title": "Linked List Data Structure Architecture",
        "intuition": "Nodes are allocated on the heap dynamically. Pointers link elements sequentially, eliminating contiguous memory constraints.",
        "steps": ["1. Define Node structure: data and next pointer.", "2. Traverse by advancing current = current.next until null.", "3. Update pointers directly to insert or delete in O(1)."]
    },
    20281: {
        "statement": "A Singly Linked List is a unidirectional linked data structure where each node stores a data value and a next pointer to the subsequent node. Implement fundamental operations: traversal, insertion at head/tail, and deletion.",
        "examples": [{"input": "insert(10), insert(20), insert(30)", "output": "[10] -> [20] -> [30] -> null", "explanation": "Sequential unidirectional pointer chains."}],
        "title": "Singly Linked List Implementation",
        "intuition": "Manage the head pointer. New nodes link to head or tail by updating next references.",
        "steps": ["1. Insert at head: new_node.next = head, head = new_node.", "2. Insert at tail: traverse to last node, last.next = new_node.", "3. Delete node: update predecessor's next pointer to bypass target node."]
    },
    20282: {
        "statement": "A Doubly Linked List is a bidirectional linked structure where each node maintains two pointers: next (pointing to the succeeding node) and prev (pointing to the preceding node). Implement bidirectional traversal and O(1) deletion given a node pointer.",
        "examples": [{"input": "null <- [10] <-> [20] <-> [30] -> null", "output": "Forward: 10 20 30, Backward: 30 20 10", "explanation": "Dual pointers allow traversal in both directions."}],
        "title": "Doubly Linked List Structure",
        "intuition": "Maintaining both prev and next pointers enables O(1) deletion of any node without needing predecessor traversal.",
        "steps": ["1. Node contains val, prev, and next.", "2. To delete node X: X.prev.next = X.next and X.next.prev = X.prev.", "3. Update head/tail pointers appropriately."]
    },
    20283: {
        "statement": "In a Circular Linked List, the last node's next pointer points back to the first node (head) rather than null, forming a closed continuous loop. Implement traversal and insertion.",
        "examples": [{"input": "[10] -> [20] -> [30] -> (back to 10)", "output": "10 20 30 10 ...", "explanation": "The tail node points directly to head, enabling continuous circular traversal."}],
        "title": "Circular Linked List Ring Traversal",
        "intuition": "Maintain tail pointer or stop traversal when current pointer returns to head.",
        "steps": ["1. Initialize current = head.", "2. Process current node and advance current = current.next.", "3. Stop loop when current == head."]
    },
    20284: {
        "statement": "Given the head of a singly linked list, reverse the list in-place and return the reversed list's head.",
        "examples": [{"input": "head = [1, 2, 3, 4, 5]", "output": "[5, 4, 3, 2, 1]", "explanation": "Pointer directions inverted: 5 -> 4 -> 3 -> 2 -> 1 -> null."}],
        "title": "Three-Pointer Iterative Reversal",
        "intuition": "Maintain three pointers: prev, curr, and next. Invert curr.next = prev at each step and advance forward.",
        "steps": ["1. prev = null, curr = head.", "2. While curr != null: next_node = curr.next; curr.next = prev; prev = curr; curr = next_node.", "3. Return prev."]
    },
    20285: {
        "statement": "Given a doubly linked list, reverse the list in-place such that previous pointers become next pointers and next pointers become previous pointers.",
        "examples": [{"input": "head = [3 <-> 4 <-> 5]", "output": "[5 <-> 4 <-> 3]", "explanation": "Pointers swapped: new head is 5."}],
        "title": "Prev and Next Pointer Swapping",
        "intuition": "Traverse each node and swap its prev and next pointers in O(N) time and O(1) space.",
        "steps": ["1. curr = head, temp = null.", "2. While curr != null: temp = curr.prev; curr.prev = curr.next; curr.next = temp; curr = curr.prev.", "3. Return temp.prev as new head."]
    },
    20286: {
        "statement": "Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list. If the number of nodes is not a multiple of k, left-out nodes at the end should remain as-is.",
        "examples": [{"input": "head = [1, 2, 3, 4, 5], k = 2", "output": "[2, 1, 4, 3, 5]", "explanation": "Reversing in pairs gives [2, 1] followed by [4, 3], leaving 5 as-is."}],
        "title": "K-Group Segmented Reversal",
        "intuition": "Count k nodes. If k nodes exist, reverse the sublist of length k and recursively or iteratively link to the next reversed segment.",
        "steps": ["1. Check if >= k nodes remain.", "2. Reverse k nodes iteratively.", "3. Link reversed segment to result of next k group."]
    },
    20288: {
        "statement": "Given the head of a singly linked list, return the middle node of the linked list. If there are two middle nodes, return the second middle node.",
        "examples": [{"input": "head = [1, 2, 3, 4, 5]", "output": "[3, 4, 5]", "explanation": "Middle node is 3."}],
        "title": "Fast and Slow Pointer (Tortoise & Hare)",
        "intuition": "Advance slow pointer by 1 step and fast pointer by 2 steps. When fast reaches the end, slow is precisely at the middle.",
        "steps": ["1. slow = head, fast = head.", "2. While fast != null and fast.next != null: slow = slow.next; fast = fast.next.next.", "3. Return slow."]
    },
    20289: {
        "statement": "Given the head of a linked list, remove the nth node from the end of the list and return its head in a single pass.",
        "examples": [{"input": "head = [1, 2, 3, 4, 5], n = 2", "output": "[1, 2, 3, 5]", "explanation": "2nd node from end is 4. Removing it yields [1, 2, 3, 5]."}],
        "title": "Fixed Gap Fast and Slow Pointers",
        "intuition": "Advance fast pointer n steps ahead. Then move slow and fast simultaneously until fast reaches the end; slow will be right before the target node.",
        "steps": ["1. Dummy node points to head.", "2. Advance fast n steps ahead of slow.", "3. Move both until fast.next is null; delete slow.next = slow.next.next."]
    },
    20290: {
        "statement": "Given the head of a singly linked list, return true if it is a palindrome or false otherwise in O(N) time and O(1) auxiliary space.",
        "examples": [{"input": "head = [1, 2, 2, 1]", "output": "true", "explanation": "Values read identically forward and backward."}],
        "title": "Middle Split and Second Half Reversal",
        "intuition": "Find the middle using slow/fast pointers. Reverse the second half of the list. Compare nodes from head and reversed second half.",
        "steps": ["1. Find middle with slow and fast pointers.", "2. Reverse second half starting from slow.", "3. Compare values from head and reversed half; return true if all match."]
    },
    20291: {
        "statement": "Given head, the head of a linked list, determine if the linked list has a cycle in it. Return true if there is a cycle, otherwise return false.",
        "examples": [{"input": "head = [3, 2, 0, -4], pos = 1 (tail connects to node index 1)", "output": "true", "explanation": "There is a cycle where the tail connects back to the 1st node."}],
        "title": "Floyd's Cycle Detection Algorithm",
        "intuition": "Advance slow by 1 and fast by 2. If a cycle exists, the fast pointer will eventually lap and meet the slow pointer.",
        "steps": ["1. slow = head, fast = head.", "2. While fast != null and fast.next != null: slow = slow.next, fast = fast.next.next; if slow == fast return true.", "3. Return false."]
    },
    20292: {
        "statement": "Given the head of a linked list, determine whether it contains a cycle and, if so, calculate and return the length (number of nodes) in the cycle.",
        "examples": [{"input": "head = [1 -> 2 -> 3 -> 4 -> 5 -> 2 (cycle)]", "output": "4", "explanation": "Cycle contains nodes 2, 3, 4, 5 (length 4)."}],
        "title": "Cycle Meeting Point Traversal Counting",
        "intuition": "Use Floyd's cycle finding algorithm to detect collision point. From collision point, traverse the cycle with a single pointer until it returns to itself, counting steps.",
        "steps": ["1. Find meeting point where slow == fast.", "2. If no cycle, return 0.", "3. Set temp = slow.next, length = 1; while temp != slow: temp = temp.next, length++.", "4. Return length."]
    },
    20293: {
        "statement": "Given the heads of two singly linked lists headA and headB, return the node at which the two lists intersect. If the two linked lists have no intersection, return null.",
        "examples": [{"input": "intersectVal = 8, listA = [4, 1, 8, 4, 5], listB = [5, 6, 1, 8, 4, 5]", "output": "Reference to node with value 8", "explanation": "The two lists intersect at node 8."}],
        "title": "Dual Pointer Traversal Alignment",
        "intuition": "Traverse both lists with pointers pA and pB. When either pointer reaches null, redirect it to the head of the other list. They will meet at the intersection point in at most 2 passes.",
        "steps": ["1. pA = headA, pB = headB.", "2. While pA != pB: pA = (pA == null ? headB : pA.next); pB = (pB == null ? headA : pB.next).", "3. Return pA."]
    },
    20294: {
        "statement": "Given a linked list of 0s, 1s, and 2s, sort the linked list by changing links (in-place node reconnection) rather than copying data.",
        "examples": [{"input": "head = [1, 2, 2, 1, 2, 0, 2, 2]", "output": "[0, 1, 1, 2, 2, 2, 2, 2]", "explanation": "Nodes partitioned and linked into 0s, 1s, and 2s."}],
        "title": "Three Dummy Bucket Node Splicing",
        "intuition": "Maintain three dummy heads for 0, 1, and 2 lists. Distribute nodes into corresponding buckets, then splice the three lists together.",
        "steps": ["1. Create dummy heads: zeroHead, oneHead, twoHead.", "2. Traverse list, linking each node to its bucket.", "3. Splice zero list to one list, and one list to two list."]
    },
    20297: {
        "statement": "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
        "examples": [{"input": "lists = [[1, 4, 5], [1, 3, 4], [2, 6]]", "output": "[1, 1, 2, 3, 4, 4, 5, 6]", "explanation": "Merged list contains all nodes in sorted order."}],
        "title": "Min-Heap / Priority Queue Merge",
        "intuition": "Insert head of all k lists into a min-heap. Repeatedly pop the smallest node, append to result, and insert its next node into the heap.",
        "steps": ["1. Push heads of all non-empty lists into min-heap.", "2. While heap not empty: pop min node, attach to result list.", "3. If popped node has next, push node.next into heap."]
    },
    20298: {
        "statement": "Design a browser history utility with visit(url), back(steps), and forward(steps) operations using a doubly linked list.",
        "examples": [{"input": "visit(\"google\"), visit(\"youtube\"), back(1)", "output": "\"google\"", "explanation": "Navigating back 1 page returns to \"google\"."}],
        "title": "Doubly Linked List Browser History",
        "intuition": "Each visited page is a node in a doubly linked list. Back moves through prev pointers, forward moves through next pointers, and visit clears forward history.",
        "steps": ["1. Current node points to current URL.", "2. visit(url): create node, link to current.next, clear old forward nodes, current = new_node.", "3. back(steps): move current = current.prev up to steps; forward(steps): move current = current.next up to steps."]
    },
    20299: {
        "statement": "Design a simplified version of Twitter where users can post tweets, follow/unfollow another user, and see the 10 most recent tweets in their news feed using linked lists and heaps.",
        "examples": [{"input": "postTweet(1, 5), getNewsFeed(1), follow(1, 2), postTweet(2, 6), getNewsFeed(1)", "output": "[6, 5]", "explanation": "User 1 sees own tweet 5, then follows user 2 and sees [6, 5]."}],
        "title": "User Tweet Linked List and K-Way Merge Feed",
        "intuition": "Each user maintains a linked list of tweets ordered by timestamp. Feed generation merges tweet heads of followed users using a max-heap.",
        "steps": ["1. postTweet: prepend tweet node to user's tweet list with global timestamp.", "2. getNewsFeed: collect head tweet nodes from all followed users, merge top 10 via max-heap.", "3. follow/unfollow: maintain set of followed IDs."]
    },
    20302: {
        "statement": "Given a linked list where every node represents a sub-linked-list and contains two pointers: next (points to next node) and bottom (points to a sub-linked-list in sorted order). Flatten the list into a single sorted linked list using bottom pointers.",
        "examples": [{"input": "5 -> 10 -> 19 -> 28\n|     |     |     |\n7     20    22    35\n|           |     |\n8           50    40", "output": "5 -> 7 -> 8 -> 10 -> 19 -> 20 -> 22 -> 28 -> 35 -> 40 -> 50", "explanation": "Flattened into a single sorted chain using bottom pointers."}],
        "title": "Recursive Bottom Merge",
        "intuition": "Recursively flatten the rest of the list (root.next), then merge the current vertical list (root) with the flattened tail list using standard sorted merge.",
        "steps": ["1. Base case: if root == null or root.next == null, return root.", "2. root.next = flatten(root.next).", "3. Return merge(root, root.next) where merge merges two sorted lists on bottom pointer."]
    },
    20303: {
        "statement": "A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list in O(N) time and O(1) extra space.",
        "examples": [{"input": "head = [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]", "output": "Deep copy of the original linked list with identical values and pointer connections.", "explanation": "All nodes and random connections duplicated."}],
        "title": "Interleaved Node Copying",
        "intuition": "Create copy of each node and interleave it directly next to its original (A -> A' -> B -> B'). Copy random pointers as curr.next.random = curr.random.next, then unweave.",
        "steps": ["1. Interleave cloned nodes: curr.next = new Node(curr.val, curr.next).", "2. Connect random pointers: curr.next.random = curr.random ? curr.random.next : null.", "3. Separate original and cloned lists."]
    },

    # ---------------- STACK (22) ----------------
    20304: {
        "statement": "A Stack is a Last-In, First-Out (LIFO) linear data structure where all insertions (push) and deletions (pop) occur at a single end, known as the top. Master fundamental operations: push, pop, peek, and isEmpty.",
        "examples": [{"input": "push(10), push(20), pop(), peek()", "output": "pop -> 20, peek -> 10", "explanation": "Last inserted element (20) is removed first (LIFO order)."}],
        "title": "Stack LIFO Fundamentals",
        "intuition": "Maintains element access restricted to top. Array or linked-list backed implementations achieve O(1) for all core operations.",
        "steps": ["1. push(x): place x at top index.", "2. pop(): return and remove element at top index.", "3. peek(): inspect top element without removal."]
    },
    20306: {
        "statement": "Given a stack of integers, sort the stack in ascending order (smallest element on top) using recursion, without using any external loops or data structures.",
        "examples": [{"input": "stack = [3, 2, 1, 4] (top is 4)", "output": "[4, 3, 2, 1] (top is 1)", "explanation": "Sorted such that smallest element (1) is on top."}],
        "title": "Recursive Insert in Sorted Order",
        "intuition": "Recursively pop all elements until stack is empty. On unwinding, insert each popped element into its correct sorted position using a helper recursive function.",
        "steps": ["1. sortStack(s): if not empty, pop top, sortStack(s), sortedInsert(s, top).", "2. sortedInsert(s, x): if empty or x > top, push x; else pop, sortedInsert(s, x), push popped back."]
    },
    20307: {
        "statement": "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Brackets must close in the correct order with matching pairs.",
        "examples": [{"input": "s = \"()[]{}\"", "output": "true", "explanation": "All brackets open and close matching pairs."}, {"input": "s = \"(]\"", "output": "false", "explanation": "Mismatched closing bracket."}],
        "title": "LIFO Matching Bracket Stack",
        "intuition": "Push opening brackets onto stack. For each closing bracket, verify that stack is non-empty and top matches the closing type.",
        "steps": ["1. Traverse string s.", "2. Push opening brackets '(', '{', '['.", "3. On closing bracket: if stack empty or top does not match, return false; else pop.", "4. Return stack.isEmpty()."]
    },
    20308: {
        "statement": "Given a postfix expression containing operands and operators (+, -, *, /), evaluate the expression using a stack and return the result.",
        "examples": [{"input": "exp = \"231*+9-\"", "output": "-4", "explanation": "3*1=3, 2+3=5, 5-9=-4."}],
        "title": "Postfix Evaluation with Operand Stack",
        "intuition": "Scan tokens from left to right. When an operand is encountered, push onto stack. When an operator is encountered, pop top two operands, evaluate, and push result back.",
        "steps": ["1. Traverse expression tokens.", "2. If number, push to stack.", "3. If operator: val2 = pop(), val1 = pop(), push evaluate(val1, operator, val2).", "4. Return stack.top()."]
    },
    20309: {
        "statement": "Given an infix expression string consisting of numbers, operators (+, -, *, /), and parentheses, evaluate the expression following standard operator precedence rules.",
        "examples": [{"input": "s = \"10 + 2 * 6\"", "output": "22", "explanation": "2 * 6 = 12, 10 + 12 = 22."}],
        "title": "Dual Stack Infix Evaluation (Shunting-Yard)",
        "intuition": "Maintain an operator stack and an operand stack. While operator at top has >= precedence than current, apply operator.",
        "steps": ["1. Operands go to values stack.", "2. '(' goes to ops stack.", "3. ')' triggers evaluation until '(' is popped.", "4. Operators trigger evaluation based on precedence."]
    },
    20311: {
        "statement": "Given a string of balanced parentheses and operators, determine if the string contains any redundant (useless) brackets. A pair of brackets is redundant if subexpression can be evaluated without them.",
        "examples": [{"input": "s = \"((a+b))\"", "output": "true", "explanation": "Outer parentheses enclose already parenthesized expression (redundant)."}],
        "title": "Stack Operator Encounter Check",
        "intuition": "Push chars onto stack. When ')' is encountered, pop until '('. If no operators (+, -, *, /) were popped between the pair, the brackets are redundant.",
        "steps": ["1. Traverse string.", "2. Push chars except ')'.", "3. On ')': pop until '('; if no operator seen between them, return true.", "4. Return false."]
    },
    20312: {
        "statement": "Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.",
        "examples": [{"input": "s = \")()())\"", "output": "4", "explanation": "The longest valid parentheses substring is \"()()\", length 4."}],
        "title": "Index Stack Boundary Tracking",
        "intuition": "Push indices onto stack with initial base -1. For '(', push index. For ')', pop. If stack empty, push current index as new base; else length is i - stack.top().",
        "steps": ["1. stack.push(-1), max_len = 0.", "2. For i from 0 to n-1: if s[i] == '(': stack.push(i);", "3. Else: stack.pop(); if empty stack.push(i); else max_len = max(max_len, i - stack.top()).", "4. Return max_len."]
    },
    20313: {
        "statement": "Given a balanced parentheses string s, return the score of the string based on rules: () has score 1, AB has score A + B, and (A) has score 2 * A.",
        "examples": [{"input": "s = \"(()(()))\"", "output": "6", "explanation": "Score of \"()\" is 1; score of \"(())\" is 2; total is 2 * (1 + 2) = 6."}],
        "title": "Depth Counting Multiplication",
        "intuition": "Every \"()\" contributes 2^depth to the score where depth is the number of currently open parentheses.",
        "steps": ["1. depth = 0, score = 0.", "2. For i from 0 to n-1: if s[i] == '(': depth++; else: depth--; if s[i-1] == '(': score += (1 << depth).", "3. Return score."]
    },
    20314: {
        "statement": "Implement a last-in-first-out (LIFO) stack using only two standard first-in-first-out (FIFO) queues. Support push, pop, top, and empty operations.",
        "examples": [{"input": "push(1), push(2), top(), pop()", "output": "top -> 2, pop -> 2", "explanation": "LIFO behavior achieved using FIFO queues."}],
        "title": "Single/Dual Queue Element Cycling",
        "intuition": "When pushing x to queue of size k, push x and then rotate the previous k elements by popping from front and pushing to back.",
        "steps": ["1. Push x to q.", "2. For i = 0 to q.size() - 2: q.push(q.pop()).", "3. Now the most recently pushed element is at the front of the queue."]
    },
    20315: {
        "statement": "Create a data structure that implements two stacks in a single array of size n such that neither stack overflows until the total number of elements exceeds n.",
        "examples": [{"input": "push1(1), push2(9), pop1(), pop2()", "output": "pop1 -> 1, pop2 -> 9", "explanation": "Two stacks growing towards each other from opposite ends of a shared array."}],
        "title": "Opposite Ends Space Sharing",
        "intuition": "Stack 1 starts at index 0 and grows rightward (top1++). Stack 2 starts at index n - 1 and grows leftward (top2--). Overflow occurs only when top1 + 1 == top2.",
        "steps": ["1. top1 = -1, top2 = n.", "2. push1(x): if top1 < top2 - 1, arr[++top1] = x.", "3. push2(x): if top1 < top2 - 1, arr[--top2] = x.", "4. pop1(): return arr[top1--]; pop2(): return arr[top2++]."]
    },
    20316: {
        "statement": "Implement k stacks in a single array of size n with efficient memory utilization, where all stacks can push and pop in O(1) time.",
        "examples": [{"input": "k = 3, n = 10, push(val=15, sn=2)", "output": "15 pushed to stack 2", "explanation": "k independent stacks efficiently sharing memory in an array."}],
        "title": "Free-List and Predecessor Array Indexing",
        "intuition": "Maintain three arrays: arr (stores data), top (stores top index of each stack), and next (stores next entry index or next free slot).",
        "steps": ["1. next array links free slots together.", "2. On push: allocate slot from free_head, update next to previous top, update top.", "3. On pop: retrieve data, restore slot to free list."]
    },
    20317: {
        "statement": "Design a stack that supports push, pop, top, and retrieving the minimum element in O(1) time and O(1) auxiliary space.",
        "examples": [{"input": "push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()", "output": "getMin -> -3, top -> 0, getMin -> -2", "explanation": "Min retrieved in O(1) time."}],
        "title": "Encoded Difference Formula (2*val - minVal)",
        "intuition": "When pushing val < minVal, push encoded value 2*val - minVal onto stack and update minVal = val. On popping encoded value, restore previous minVal = 2*minVal - encoded.",
        "steps": ["1. push(x): if stack empty: minVal = x, push x; else if x < minVal: push(2*x - minVal), minVal = x; else push x.", "2. pop(): if top < minVal: minVal = 2*minVal - top, pop; else pop.", "3. getMin(): return minVal."]
    },
    20318: {
        "statement": "Given a string num representing a non-negative integer and an integer k, return the smallest possible integer after removing k digits from num. Strip leading zeroes.",
        "examples": [{"input": "num = \"1432219\", k = 3", "output": "\"1219\"", "explanation": "Removing digits 4, 3, 2 leaves the smallest number 1219."}],
        "title": "Monotonic Increasing Digit Stack",
        "intuition": "To minimize the number, smaller digits should appear as early as possible. While k > 0 and current digit < stack.top(), pop from stack.",
        "steps": ["1. For each digit in num: while k > 0 and stack not empty and digit < stack.top(): stack.pop(), k--.", "2. stack.push(digit).", "3. Remove remaining k digits from back and strip leading zeroes."]
    },
    20321: {
        "statement": "Given an array of heights of buildings facing the sun (from left to right), find the number of buildings that can see the sunrise (i.e. strictly taller than all buildings to their left).",
        "examples": [{"input": "heights = [7, 4, 8, 2, 9]", "output": "3", "explanation": "Buildings 7, 8, and 9 can see the sunrise."}],
        "title": "Running Maximum Prefix Scan",
        "intuition": "A building sees the sun if and only if its height is strictly greater than the maximum height seen so far.",
        "steps": ["1. count = 1, max_h = heights[0].", "2. For h in heights[1:]: if h > max_h: count++, max_h = h.", "3. Return count."]
    },
    20322: {
        "statement": "Given an array of integers arr, find the nearest smaller number for every element such that the smaller element is on left side. If no smaller element exists on the left, output -1.",
        "examples": [{"input": "arr = [1, 6, 4, 10, 2, 5]", "output": "[-1, 1, 1, 4, 1, 2]", "explanation": "For 4, nearest smaller on left is 1; for 10 it is 4."}],
        "title": "Monotonic Increasing Stack",
        "intuition": "Maintain a stack of elements in increasing order. Pop elements >= arr[i]. The top of stack is the previous smaller element.",
        "steps": ["1. Traverse from left to right.", "2. While stack not empty and stack.top() >= arr[i]: stack.pop().", "3. result[i] = stack.empty() ? -1 : stack.top(); stack.push(arr[i])."]
    },
    20323: {
        "statement": "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.",
        "examples": [{"input": "heights = [2, 1, 5, 6, 2, 3]", "output": "10", "explanation": "Bars 5 and 6 form a rectangle of area 5 * 2 = 10."}],
        "title": "Monotonic Stack Previous & Next Smaller Bounds",
        "intuition": "For each bar h, find the nearest smaller bars to its left and right. The maximum rectangle with height h has width right - left - 1.",
        "steps": ["1. Stack stores indices of increasing heights.", "2. When a smaller bar is seen: pop top index, calculate area with popped height and width i - stack.top() - 1.", "3. Track and return max area."]
    },
    20324: {
        "statement": "Given a rows x cols binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.",
        "examples": [{"input": "matrix = [[\"1\",\"0\",\"1\",\"0\",\"0\"],[\"1\",\"0\",\"1\",\"1\",\"1\"],[\"1\",\"1\",\"1\",\"1\",\"1\"],[\"1\",\"0\",\"0\",\"1\",\"0\"]]", "output": "6", "explanation": "Max rectangle of area 6 formed in rows 1 and 2."}],
        "title": "Histogram Compression per Row",
        "intuition": "Treat each row as the base of a histogram. Maintain column heights of consecutive 1s and apply Largest Rectangle in Histogram on each row.",
        "steps": ["1. Initialize height array of size cols with 0.", "2. For each row: if matrix[r][c] == '1' height[c]++ else height[c] = 0.", "3. max_area = max(max_area, largestRectangleHistogram(height))."]
    },
    20325: {
        "statement": "Given an integer array arr of size n, find the maximum of the minimums for every window size k from 1 to n.",
        "examples": [{"input": "arr = [10, 20, 30, 50, 10, 70, 30]", "output": "[70, 30, 20, 10, 10, 10, 10]", "explanation": "Max of mins for window size 1 is 70, for size 2 is 30, etc."}],
        "title": "Monotonic Stack Span Inversion",
        "intuition": "For each element arr[i], find the maximum window size in which it is the minimum: len = right_smaller - left_smaller - 1. Fill ans[len] = max(ans[len], arr[i]) and propagate suffixes.",
        "steps": ["1. Compute previous smaller and next smaller indices for all elements.", "2. For each i: len = right[i] - left[i] - 1; ans[len] = max(ans[len], arr[i]).", "3. Propagate ans[i] = max(ans[i], ans[i+1]) from n down to 1."]
    },
    20327: {
        "statement": "You are given an integer array nums. The range of a subarray of nums is the difference between the largest and smallest element in the subarray. Return the sum of all subarray ranges of nums.",
        "examples": [{"input": "nums = [1, 2, 3]", "output": "4", "explanation": "Subarrays: [1]->0, [2]->0, [3]->0, [1,2]->1, [2,3]->1, [1,2,3]->2. Total = 4."}],
        "title": "Sum of Subarray Maxima Minus Minima",
        "intuition": "sum(ranges) = sum(subarray_maxima) - sum(subarray_minima). Compute contribution of each element as maximum and minimum using monotonic stacks.",
        "steps": ["1. Compute contribution of each element as max in all subarrays using monotonic stack.", "2. Compute contribution of each element as min using monotonic stack.", "3. Return sum(max_contributions) - sum(min_contributions)."]
    },
    20328: {
        "statement": "Given an array of integers, repeatedly reduce the array by replacing any adjacent pair of elements with opposite signs with their absolute maximum value, until no such adjacent pair exists.",
        "examples": [{"input": "arr = [1, -2, 3, -4]", "output": "[-4]", "explanation": "Adjacent opposite pairs reduced to their max absolute values."}],
        "title": "Opposite Sign Stack Reduction",
        "intuition": "Use a stack to simulate reductions. When incoming element has opposite sign to stack top, pop top, take absolute maximum, and re-evaluate with previous stack top.",
        "steps": ["1. Stack stores elements.", "2. For x in arr: while stack not empty and (stack.top() * x < 0): x = max(abs(stack.pop()), abs(x)).", "3. stack.push(x)."]
    },
    20329: {
        "statement": "Given an array of integers, find the length of the longest subarray where the maximum element is strictly greater than the sum of all other elements in that subarray.",
        "examples": [{"input": "arr = [1, 2, 10, 3, 1]", "output": "5", "explanation": "In [1, 2, 10, 3, 1], max is 10 > (1 + 2 + 3 + 1 = 7). Length is 5."}],
        "title": "Prefix Sum Boundary Evaluation",
        "intuition": "Condition max > sum - max is equivalent to 2 * max > sum. Iterate candidate maxima and expand boundaries using prefix sums.",
        "steps": ["1. Identify dominant candidate elements.", "2. Expand window boundaries while 2 * max > window_sum.", "3. Track and return maximum length."]
    },
    20330: {
        "statement": "Given an encoded string, return its decoded string. The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times.",
        "examples": [{"input": "s = \"3[a]2[bc]\"", "output": "\"aaabcbc\"", "explanation": "\"a\" repeated 3 times, \"bc\" repeated 2 times."}],
        "title": "Nested String and Count Stack",
        "intuition": "Use two stacks: one for counts (k) and one for strings. When '[' is seen, push current state. When ']' is seen, pop count and repeat string.",
        "steps": ["1. If digit: accumulate count.", "2. If '[': push count and current_str, reset current_str and count.", "3. If ']': pop prev_str and k; current_str = prev_str + current_str * k.", "4. Return current_str."]
    },
    20331: {
        "statement": "Given a string expression containing balanced parentheses and mathematical operators, check whether the expression contains any redundant brackets.",
        "examples": [{"input": "s = \"((a+b))\"", "output": "true", "explanation": "Outer bracket pair is redundant."}],
        "title": "Stack Redundancy Flagging",
        "intuition": "Push elements to stack until ')'. Pop until '('; if fewer than 1 operator is found within the pair, brackets are redundant.",
        "steps": ["1. Push characters onto stack.", "2. On ')', check if any operator (+, -, *, /) exists before '('.", "3. If no operator, return true (redundant); else pop '(' and continue."]
    },

    # ---------------- QUEUE (10) ----------------
    20332: {
        "statement": "A Queue is a First-In, First-Out (FIFO) linear data structure where elements are inserted at the rear (enqueue) and removed from the front (dequeue). Master fundamental operations: enqueue, dequeue, peek, and isEmpty.",
        "examples": [{"input": "enqueue(10), enqueue(20), dequeue()", "output": "dequeue -> 10", "explanation": "First element inserted (10) is the first removed (FIFO order)."}],
        "title": "Queue FIFO Architecture",
        "intuition": "Preserves sequential order of arrivals. Implemented via circular arrays or linked lists in O(1) time per operation.",
        "steps": ["1. enqueue(x): place x at rear index.", "2. dequeue(): return and remove element at front index.", "3. peek(): view front element without removal."]
    },
    20333: {
        "statement": "Implement a Circular Queue of fixed capacity k where the last position connects back to the first position to make use of freed memory slots. Support enQueue, deQueue, Front, Rear, isEmpty, and isFull.",
        "examples": [{"input": "MyCircularQueue(3), enQueue(1), enQueue(2), enQueue(3), enQueue(4)", "output": "[1, 2, 3] (enQueue(4) returns false)", "explanation": "Circular queue avoids memory waste of linear arrays."}],
        "title": "Modulo Index Circular Buffer",
        "intuition": "Use front and rear pointers wrapped modulo capacity: rear = (rear + 1) % capacity and front = (front + 1) % capacity.",
        "steps": ["1. Maintain front, rear, and current count.", "2. enQueue(x): if full return false; rear = (rear + 1) % k; arr[rear] = x; count++.", "3. deQueue(): if empty return false; front = (front + 1) % k; count--."]
    },
    20334: {
        "statement": "Implement a first in first out (FIFO) queue using only two stacks. Support push, pop, peek, and empty operations.",
        "examples": [{"input": "push(1), push(2), peek(), pop()", "output": "peek -> 1, pop -> 1", "explanation": "FIFO behavior achieved using two LIFO stacks."}],
        "title": "Amortized O(1) Dual Stack Queue",
        "intuition": "Use inStack for push and outStack for pop/peek. When outStack is empty, transfer all elements from inStack to outStack (inverting order).",
        "steps": ["1. push(x): inStack.push(x).", "2. pop(): if outStack empty, transfer all from inStack; return outStack.pop().", "3. peek(): if outStack empty, transfer all from inStack; return outStack.top()."]
    },
    20335: {
        "statement": "Given a sequence of memory page requests and a fixed memory capacity of frames, compute the number of page faults that occur using the First-In First-Out (FIFO) page replacement algorithm.",
        "examples": [{"input": "pages = [1, 3, 0, 3, 5, 6], capacity = 3", "output": "5 page faults", "explanation": "Oldest page in memory is evicted when capacity is reached and a miss occurs."}],
        "title": "FIFO Eviction Queue Simulation",
        "intuition": "Maintain pages in a queue and a hash set. On page miss, if memory is full, evict the page at the front of the queue and insert the new page.",
        "steps": ["1. Track resident pages in a set and insertion order in a queue.", "2. If page not in set: page_faults++; if queue.size == capacity: remove queue.pop() from set.", "3. Add new page to set and queue."]
    },
    20336: {
        "statement": "Given a queue of integers, reverse the order of its elements using a stack or recursion.",
        "examples": [{"input": "queue = [10, 20, 30, 40, 50]", "output": "[50, 40, 30, 20, 10]", "explanation": "Queue elements reversed."}],
        "title": "LIFO Stack Inversion",
        "intuition": "Dequeue all elements from the queue and push them onto an auxiliary stack. Then pop each element from the stack and enqueue it back.",
        "steps": ["1. While queue not empty: stack.push(queue.dequeue()).", "2. While stack not empty: queue.enqueue(stack.pop()).", "3. Return reversed queue."]
    },
    20337: {
        "statement": "Given a queue of integers and an integer k, reverse the order of the first k elements of the queue, leaving the remaining elements in their original relative order.",
        "examples": [{"input": "queue = [10, 20, 30, 40, 50], k = 3", "output": "[30, 20, 10, 40, 50]", "explanation": "First 3 elements reversed, remaining 40, 50 unchanged."}],
        "title": "Stack Inversion with Queue Rotation",
        "intuition": "Dequeue k elements and push onto stack. Pop from stack and enqueue back. Then dequeue and enqueue the remaining n - k elements to restore order.",
        "steps": ["1. Dequeue k elements into stack.", "2. Pop stack and enqueue into queue.", "3. For i = 0 to n - k - 1: queue.enqueue(queue.dequeue())."]
    },
    20338: {
        "statement": "Given a queue of integers of even length 2n, interleave the first half of the queue with the second half without using extra queue structures.",
        "examples": [{"input": "queue = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]", "output": "[11, 16, 12, 17, 13, 18, 14, 19, 15, 20]", "explanation": "First half [11..15] interleaved with second half [16..20]."}],
        "title": "Stack-Assisted Queue Interleaving",
        "intuition": "Push first half into stack. Enqueue back. Dequeue first half to back. Push first half to stack again, then interleave pop and dequeue.",
        "steps": ["1. Push first half into stack.", "2. Enqueue back and rotate remaining.", "3. Interleave by alternating elements from stack and queue."]
    },
    20339: {
        "statement": "Implement k queues in a single array of size n with efficient memory utilization, supporting enqueue and dequeue operations in O(1) time.",
        "examples": [{"input": "k = 3, n = 10, enqueue(val=15, qn=2)", "output": "15 enqueued into queue 2", "explanation": "k queues sharing array memory dynamically."}],
        "title": "Shared Array Linked Index Queues",
        "intuition": "Maintain arr, front, rear, and next arrays. next array links items in the same queue or tracks free slots.",
        "steps": ["1. front[i] = -1, rear[i] = -1, next links free slots.", "2. enqueue: take from free_head, link to rear of target queue.", "3. dequeue: remove from front of target queue, return slot to free list."]
    },
    20340: {
        "statement": "Given a stream of characters, find the first non-repeating character at each point in the stream. If no non-repeating character exists, output '#'.",
        "examples": [{"input": "stream = \"aabc\"", "output": "\"a#bb\"", "explanation": "At 'a': 'a'; at 'aa': '#'; at 'aab': 'b'; at 'aabc': 'b'."}],
        "title": "Queue and Frequency Tracking Stream",
        "intuition": "Maintain character frequencies and a queue of candidates. Whenever frequency > 1, pop from front of queue until a non-repeating character is found.",
        "steps": ["1. freq[char]++, queue.push(char).", "2. While queue not empty and freq[queue.front()] > 1: queue.pop().", "3. Result char is queue.empty() ? '#' : queue.front()."]
    },
    20341: {
        "statement": "Given a square chessboard of size N x N and the coordinates of a Knight and a Target, find the minimum number of steps the Knight needs to reach the Target.",
        "examples": [{"input": "N = 6, knight = [4, 5], target = [1, 1]", "output": "3", "explanation": "Knight can reach target in 3 moves."}],
        "title": "Breadth-First Search (BFS) Shortest Path",
        "intuition": "Because each knight move has uniform weight 1, standard BFS on the 8 possible knight moves guarantees finding the shortest path to target.",
        "steps": ["1. Queue stores (r, c, steps); visited matrix tracks explored cells.", "2. Pop current position. If (r, c) == target, return steps.", "3. Explore 8 knight jump moves: if valid and unvisited, mark visited and push (nr, nc, steps + 1)."]
    },

    # ---------------- DEQUE (8) ----------------
    20342: {
        "statement": "A Deque (Double-Ended Queue) is a generalized queue that allows efficient O(1) insertions and deletions at both ends: front and rear. Master insertFront, insertRear, deleteFront, deleteRear, and inspection.",
        "examples": [{"input": "insertRear(10), insertFront(5), deleteRear()", "output": "deleteRear -> 10", "explanation": "Double-ended insertions and deletions in O(1)."}],
        "title": "Double-Ended Queue Architecture",
        "intuition": "Circular array or doubly-linked list backing enables O(1) push and pop at both boundaries.",
        "steps": ["1. Maintain front and rear indices.", "2. Wrap indices modulo capacity.", "3. Support push/pop at both front and rear."]
    },
    20343: {
        "statement": "Implement a circular array-based Double-Ended Queue (Deque) of fixed size k supporting insertFront, insertLast, deleteFront, deleteLast, getFront, and getRear.",
        "examples": [{"input": "insertLast(1), insertLast(2), insertFront(3), getRear()", "output": "getRear -> 2, getFront -> 3", "explanation": "Circular array implementation of Deque."}],
        "title": "Circular Array Deque Implementation",
        "intuition": "front moves backward on insertFront: (front - 1 + k) % k. rear moves forward on insertLast: (rear + 1) % k.",
        "steps": ["1. insertFront: front = (front - 1 + k) % k; arr[front] = val.", "2. insertLast: rear = (rear + 1) % k; arr[rear] = val.", "3. deleteFront: front = (front + 1) % k; deleteLast: rear = (rear - 1 + k) % k."]
    },
    20344: {
        "statement": "Given an array arr of integers, construct the lexicographically largest permutation by sequentially inserting array elements at either the front or the rear of a deque.",
        "examples": [{"input": "arr = [1, 2, 4, 3]", "output": "[4, 3, 2, 1]", "explanation": "Greedily place larger elements at front."}],
        "title": "Greedy Front-Back Deque Insertion",
        "intuition": "For each element, compare with the current front. If greater than or equal to current front, insert at front; otherwise insert at rear.",
        "steps": ["1. Initialize deque with arr[0].", "2. For each element x in arr[1:]: if x >= deque.front() push_front(x) else push_back(x).", "3. Convert deque to result array."]
    },
    20345: {
        "statement": "Given a recurrence relation where each term is the product of the previous k terms, compute the nth term of the sequence modulo 10^9 + 7 using a deque.",
        "examples": [{"input": "k = 2, first two terms = [2, 3], n = 4", "output": "54", "explanation": "T3 = 2 * 3 = 6, T4 = 3 * 6 = 18, etc."}],
        "title": "Sliding Window Product Deque",
        "intuition": "Maintain sliding product of size k. Multiply by new term and divide by outgoing term using modular inverse.",
        "steps": ["1. Deque maintains last k terms.", "2. Compute next term as product of deque elements.", "3. Pop oldest, push new term; repeat until n."]
    },
    20346: {
        "statement": "Given an integer range and length n, generate a bitonic sequence of length n (first strictly increasing, then strictly decreasing) from integers in the range.",
        "examples": [{"input": "n = 5, range = [1, 5]", "output": "[1, 2, 5, 4, 3]", "explanation": "Increases to 5, then decreases."}],
        "title": "Deque Extrema Alternation",
        "intuition": "Place highest values in the center and smaller values on opposite outer wings using a deque.",
        "steps": ["1. Sort available integers.", "2. Alternate inserting largest elements from left and right into deque.", "3. Result is a valid bitonic sequence."]
    },
    20348: {
        "statement": "Given an array of integers nums and an integer limit, return the size of the longest non-empty subarray such that the absolute difference between any two elements of this subarray is less than or equal to limit.",
        "examples": [{"input": "nums = [8, 2, 4, 7], limit = 4", "output": "2", "explanation": "Subarrays [2, 4] and [4, 7] have max diff <= 4."}],
        "title": "Dual Monotonic Deques (Min & Max)",
        "intuition": "Maintain two deques: maxD (monotonic decreasing) and minD (monotonic increasing). If maxD.front() - minD.front() > limit, shrink window by incrementing left.",
        "steps": ["1. Expand right: add nums[right] to maxD and minD maintaining monotonicity.", "2. While maxD.front() - minD.front() > limit: remove elements at left from deques; left++.", "3. max_len = max(max_len, right - left + 1)."]
    },
    20349: {
        "statement": "Given an array of integers and an integer k, find the maximum length of a subarray of equal elements that can be obtained by performing at most k increment operations on its elements.",
        "examples": [{"input": "arr = [2, 0, 4, 6, 7], k = 6", "output": "3", "explanation": "Subarray [0, 4, 6] can be made all 6s with cost 6 + 2 = 8 > 6, but [4, 6, 7] requires (7-4) + (7-6) = 4 <= 6, length 3."}],
        "title": "Sliding Window Cost Accumulator",
        "intuition": "Sort array. The cost to make all elements in arr[left..right] equal to arr[right] is (right - left + 1) * arr[right] - window_sum. Slide window maintaining cost <= k.",
        "steps": ["1. Sort arr.", "2. Expand right, adding to sum.", "3. While cost > k: subtract arr[left++].", "4. Track max window size."]
    },
    20350: {
        "statement": "Given an array of integers arr, find the minimum number of deques required to sort the array. You can insert each element at either the front or the rear of any deque.",
        "examples": [{"input": "arr = [3, 6, 2, 5, 1, 4]", "output": "2", "explanation": "Elements can be distributed into 2 deques and merged in sorted order."}],
        "title": "Greedy Deque Boundary Insertion",
        "intuition": "An element can join a deque if it is <= deque.front() (push front) or >= deque.rear() (push rear). Greedily assign to existing deques to minimize count.",
        "steps": ["1. For each element x: find existing deque where x <= front or x >= rear.", "2. If none exists, create a new deque with x.", "3. Return total number of deques created."]
    }
}

updated_count = 0
for pid, d in g4_defs.items():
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

print(f"Applied Group 4 enrichments to {updated_count} problems successfully!")
