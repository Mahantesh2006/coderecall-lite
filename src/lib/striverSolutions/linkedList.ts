import { StriverProblemData } from './types';

export const LINKED_LIST_SOLUTIONS: Record<string, StriverProblemData> = {
  "reverse-linked-list": {
    "statement": "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[5,4,3,2,1]"
      },
      {
        "input": "head = [1,2]",
        "output": "[2,1]"
      }
    ],
    "constraints": [
      "The number of nodes in the list is in the range [0, 5000].",
      "-5000 <= Node.val <= 5000"
    ],
    "optimalSolution": {
      "intuition": "Iterative 3-pointer approach: maintain prev = null, temp = head, and front = temp->next. In each iteration, reverse the link temp->next = prev, and advance pointers.",
      "steps": [
        "1. Initialize temp = head, prev = nullptr.",
        "2. While temp is not null:",
        "   - front = temp->next",
        "   - temp->next = prev",
        "   - prev = temp",
        "   - temp = front",
        "3. Return prev (new head)."
      ],
      "timeComplexity": "O(N) — Single traversal of the linked list.",
      "spaceComplexity": "O(1) — In-place pointer manipulation.",
      "code": {
        "cpp": "class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        ListNode* temp = head;\n        ListNode* prev = nullptr;\n        while (temp != nullptr) {\n            ListNode* front = temp->next;\n            temp->next = prev;\n            prev = temp;\n            temp = front;\n        }\n        return prev;\n    }\n};",
        "java": "class Solution {\n    public ListNode reverseList(ListNode head) {\n        ListNode temp = head;\n        ListNode prev = null;\n        while (temp != null) {\n            ListNode front = temp.next;\n            temp.next = prev;\n            prev = temp;\n            temp = front;\n        }\n        return prev;\n    }\n}",
        "python": "class Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        temp, prev = head, None\n        while temp:\n            front = temp.next\n            temp.next = prev\n            prev = temp\n            temp = front\n        return prev",
        "typescript": "function reverseList(head: ListNode | null): ListNode | null {\n  let temp = head, prev: ListNode | null = null;\n  while (temp !== null) {\n    const front = temp.next;\n    temp.next = prev;\n    prev = temp;\n    temp = front;\n  }\n  return prev;\n}"
      }
    }
  },
  "middle-of-the-linked-list": {
    "statement": "Given the head of a singly linked list, return the middle node of the linked list. If there are two middle nodes, return the second middle node.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5]",
        "output": "[3,4,5]",
        "explanation": "The middle node of the list is node 3."
      },
      {
        "input": "head = [1,2,3,4,5,6]",
        "output": "[4,5,6]",
        "explanation": "Since the list has two middle nodes with values 3 and 4, we return the second one."
      }
    ],
    "constraints": [
      "The number of nodes in the list is in the range [1, 100]."
    ],
    "optimalSolution": {
      "intuition": "Tortoise & Hare Algorithm (Fast & Slow Pointers): Advance slow pointer by 1 step and fast pointer by 2 steps. When fast reaches the end (null or fast->next == null), slow will be exactly at the middle node.",
      "steps": [
        "1. Initialize slow = head, fast = head.",
        "2. While fast != nullptr && fast->next != nullptr:",
        "   - slow = slow->next",
        "   - fast = fast->next->next",
        "3. Return slow."
      ],
      "timeComplexity": "O(N/2) = O(N) — Fast pointer traverses entire list in N/2 steps.",
      "spaceComplexity": "O(1) — Two pointer variables.",
      "code": {
        "cpp": "class Solution {\npublic:\n    ListNode* middleNode(ListNode* head) {\n        ListNode* slow = head;\n        ListNode* fast = head;\n        while (fast != nullptr && fast->next != nullptr) {\n            slow = slow->next;\n            fast = fast->next->next;\n        }\n        return slow;\n    }\n};",
        "java": "class Solution {\n    public ListNode middleNode(ListNode head) {\n        ListNode slow = head;\n        ListNode fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n        }\n        return slow;\n    }\n}",
        "python": "class Solution:\n    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        slow, fast = head, head\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n        return slow",
        "typescript": "function middleNode(head: ListNode | null): ListNode | null {\n  let slow = head, fast = head;\n  while (fast !== null && fast.next !== null) {\n    slow = slow!.next;\n    fast = fast.next.next;\n  }\n  return slow;\n}"
      }
    }
  },
  "linked-list-cycle": {
    "statement": "Given head, the head of a linked list, determine if the linked list has a cycle in it.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "true"
      }
    ],
    "constraints": [
      "The number of nodes is in the range [0, 10^4]."
    ],
    "optimalSolution": {
      "intuition": "Floyd's Cycle Finding Algorithm (Tortoise & Hare): Move slow pointer by 1 step and fast pointer by 2 steps. If there is a loop, fast will eventually catch up and meet slow. If fast reaches null, there is no cycle.",
      "steps": [
        "1. Initialize slow = head, fast = head.",
        "2. While fast != nullptr && fast->next != nullptr:",
        "   - slow = slow->next",
        "   - fast = fast->next->next",
        "   - If slow == fast: return true (cycle detected)",
        "3. Return false."
      ],
      "timeComplexity": "O(N) — Linear traversal.",
      "spaceComplexity": "O(1) — In-place two pointers.",
      "code": {
        "cpp": "class Solution {\npublic:\n    bool hasCycle(ListNode *head) {\n        ListNode *slow = head, *fast = head;\n        while (fast != nullptr && fast->next != nullptr) {\n            slow = slow->next;\n            fast = fast->next->next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n};",
        "java": "public class Solution {\n    public boolean hasCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) return true;\n        }\n        return false;\n    }\n}",
        "python": "class Solution:\n    def hasCycle(self, head: Optional[ListNode]) -> bool:\n        slow, fast = head, head\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n            if slow == fast: return True\n        return False",
        "typescript": "function hasCycle(head: ListNode | null): boolean {\n  let slow = head, fast = head;\n  while (fast !== null && fast.next !== null) {\n    slow = slow!.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}"
      }
    }
  },
  "linked-list-cycle-ii": {
    "statement": "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null.",
    "examples": [
      {
        "input": "head = [3,2,0,-4], pos = 1",
        "output": "tail connects to node index 1"
      }
    ],
    "constraints": [
      "The number of the nodes in the list is in the range [0, 10^4]."
    ],
    "optimalSolution": {
      "intuition": "Floyd's Cycle Algorithm + Starting Point Math: Detect meeting point of slow and fast. Then reset slow = head. Advance both slow and fast by 1 step simultaneously. The node where they meet is the starting node of the cycle (distance from head to start equals distance from meeting point to start).",
      "steps": [
        "1. Find meeting point with slow (1 step) and fast (2 steps).",
        "2. If no cycle (fast == null || fast->next == null), return null.",
        "3. Reset slow = head.",
        "4. While slow != fast: slow = slow->next, fast = fast->next.",
        "5. Return slow."
      ],
      "timeComplexity": "O(N) — Linear detection and meeting.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "class Solution {\npublic:\n    ListNode *detectCycle(ListNode *head) {\n        ListNode *slow = head, *fast = head;\n        while (fast != nullptr && fast->next != nullptr) {\n            slow = slow->next;\n            fast = fast->next->next;\n            if (slow == fast) {\n                slow = head;\n                while (slow != fast) {\n                    slow = slow->next;\n                    fast = fast->next;\n                }\n                return slow;\n            }\n        }\n        return nullptr;\n    }\n};",
        "java": "public class Solution {\n    public ListNode detectCycle(ListNode head) {\n        ListNode slow = head, fast = head;\n        while (fast != null && fast.next != null) {\n            slow = slow.next;\n            fast = fast.next.next;\n            if (slow == fast) {\n                slow = head;\n                while (slow != fast) {\n                    slow = slow.next;\n                    fast = fast.next;\n                }\n                return slow;\n            }\n        }\n        return null;\n    }\n}",
        "python": "class Solution:\n    def detectCycle(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        slow, fast = head, head\n        while fast and fast.next:\n            slow = slow.next\n            fast = fast.next.next\n            if slow == fast:\n                slow = head\n                while slow != fast:\n                    slow = slow.next\n                    fast = fast.next\n                return slow\n        return None",
        "typescript": "function detectCycle(head: ListNode | null): ListNode | null {\n  let slow = head, fast = head;\n  while (fast !== null && fast.next !== null) {\n    slow = slow!.next;\n    fast = fast.next.next;\n    if (slow === fast) {\n      slow = head;\n      while (slow !== fast) {\n        slow = slow!.next;\n        fast = fast!.next;\n      }\n      return slow;\n    }\n  }\n  return null;\n}"
      }
    }
  },
  "remove-nth-node-from-end-of-list": {
    "statement": "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
    "examples": [
      {
        "input": "head = [1,2,3,4,5], n = 2",
        "output": "[1,2,3,5]"
      }
    ],
    "constraints": [
      "The number of nodes in the list is sz.",
      "1 <= sz <= 30",
      "1 <= n <= sz"
    ],
    "optimalSolution": {
      "intuition": "Fast & Slow pointer with dummy node: Advance fast pointer n steps ahead. Then move slow and fast together until fast reaches the last node. slow->next is the node to delete.",
      "steps": [
        "1. Create dummy node pointing to head. Initialize slow = dummy, fast = dummy.",
        "2. Move fast n steps forward.",
        "3. Move slow and fast 1 step at a time until fast->next == null.",
        "4. slow->next = slow->next->next.",
        "5. Return dummy->next."
      ],
      "timeComplexity": "O(N) — Single pass.",
      "spaceComplexity": "O(1) — Constant memory.",
      "code": {
        "cpp": "class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        ListNode* start = new ListNode();\n        start->next = head;\n        ListNode* fast = start;\n        ListNode* slow = start;\n        for (int i = 1; i <= n; i++) fast = fast->next;\n        while (fast->next != nullptr) {\n            fast = fast->next;\n            slow = slow->next;\n        }\n        slow->next = slow->next->next;\n        return start->next;\n    }\n};",
        "java": "class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode start = new ListNode();\n        start.next = head;\n        ListNode fast = start, slow = start;\n        for (int i = 1; i <= n; i++) fast = fast.next;\n        while (fast.next != null) {\n            fast = fast.next;\n            slow = slow.next;\n        }\n        slow.next = slow.next.next;\n        return start.next;\n    }\n}",
        "python": "class Solution:\n    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:\n        start = ListNode(0, head)\n        slow, fast = start, start\n        for _ in range(n):\n            fast = fast.next\n        while fast.next:\n            fast = fast.next\n            slow = slow.next\n        slow.next = slow.next.next\n        return start.next",
        "typescript": "function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {\n  const start = new ListNode(0, head);\n  let slow: ListNode = start, fast: ListNode | null = start;\n  for (let i = 0; i < n; i++) fast = fast!.next;\n  while (fast && fast.next !== null) {\n    fast = fast.next;\n    slow = slow.next!;\n  }\n  slow.next = slow.next!.next;\n  return start.next;\n}"
      }
    }
  }
};
