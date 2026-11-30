import { StriverProblemData } from '../striverSolutionsLibrary';

export const LINKED_LIST_SOLUTIONS: Record<string, StriverProblemData> = {
  'reverse-linked-list': {
    statement: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
      { input: 'head = []', output: '[]' }
    ],
    constraints: [
      'The number of nodes in the list is the range [0, 5000].',
      '-5000 <= Node.val <= 5000'
    ],
    bruteForce: {
      intuition: 'Store node values in a stack (or array). Traverse the linked list again and pop values from the stack to overwrite node values in reversed order.',
      steps: [
        '1. Initialize a stack `st`.',
        '2. Traverse the list from `head`, pushing `node->val` into `st`.',
        '3. Reset pointer to `head`, while traversing set `node->val = st.top()` and `st.pop()`.',
        '4. Return `head`.'
      ],
      timeComplexity: 'O(2N) = O(N) — Two passes over the linked list.',
      spaceComplexity: 'O(N) — Stack holding N values.',
      code: {
        cpp: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        stack<int> st;
        ListNode* temp = head;
        while (temp != nullptr) {
            st.push(temp->val);
            temp = temp->next;
        }
        temp = head;
        while (temp != nullptr) {
            temp->val = st.top();
            st.pop();
            temp = temp->next;
        }
        return head;
    }
};`,
        java: `class Solution {
    public ListNode reverseList(ListNode head) {
        java.util.Stack<Integer> st = new java.util.Stack<>();
        ListNode temp = head;
        while (temp != null) {
            st.push(temp.val);
            temp = temp.next;
        }
        temp = head;
        while (temp != null) {
            temp.val = st.pop();
            temp = temp.next;
        }
        return head;
    }
}`,
        python: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        stack = []
        temp = head
        while temp:
            stack.append(temp.val)
            temp = temp.next
        temp = head
        while temp:
            temp.val = stack.pop()
            temp = temp.next
        return head`,
        typescript: `function reverseList(head: ListNode | null): ListNode | null {
  const stack: number[] = [];
  let temp = head;
  while (temp !== null) {
    stack.push(temp.val);
    temp = temp.next;
  }
  temp = head;
  while (temp !== null) {
    temp.val = stack.pop()!;
    temp = temp.next;
  }
  return head;
}`
      }
    },
    optimalSolution: {
      intuition: 'In-Place Pointer Reversal (3 Pointers / Striver takeUforward): Maintain `prev = nullptr`, `curr = head`. In each step, save `front = curr->next`, reverse pointer `curr->next = prev`, advance `prev = curr` and `curr = front`.',
      steps: [
        '1. Initialize `prev = nullptr`, `curr = head`.',
        '2. While `curr != nullptr`:',
        '   - `front = curr->next`.',
        '   - `curr->next = prev`.',
        '   - `prev = curr`.',
        '   - `curr = front`.',
        '3. Return `prev` (new head of reversed list).'
      ],
      timeComplexity: 'O(N) — Single linear pass visiting each node once.',
      spaceComplexity: 'O(1) — In-place pointer modifications with constant auxiliary space.',
      code: {
        cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr != nullptr) {
            ListNode* front = curr->next;
            curr->next = prev;
            prev = curr;
            curr = front;
        }
        return prev;
    }
};`,
        java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode front = curr.next;
            curr.next = prev;
            prev = curr;
            curr = front;
        }
        return prev;
    }
}`,
        python: `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev = None
        curr = head
        while curr:
            front = curr.next
            curr.next = prev
            prev = curr
            curr = front
        return prev`,
        typescript: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr = head;
  while (curr !== null) {
    const front = curr.next;
    curr.next = prev;
    prev = curr;
    curr = front;
  }
  return prev;
}`
      }
    }
  },

  'merge-two-sorted-lists': {
    statement: 'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.',
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' },
      { input: 'list1 = [], list2 = []', output: '[]' },
      { input: 'list1 = [], list2 = [0]', output: '[0]' }
    ],
    constraints: [
      'The number of nodes in both lists is in the range [0, 50].',
      '-100 <= Node.val <= 100',
      'Both list1 and list2 are sorted in non-decreasing order.'
    ],
    optimalSolution: {
      intuition: 'Dummy Node + Two Pointers: Create a dummy node with a tail pointer. Compare the values of current nodes in list1 and list2. Attach the smaller node to `tail->next` and advance the pointer in that list. Once one list becomes empty, attach the remainder of the other list.',
      steps: [
        '1. Create a `dummy` node and set `tail = &dummy`.',
        '2. While `list1 != nullptr` and `list2 != nullptr`:',
        '   - If `list1->val <= list2->val`: `tail->next = list1`, `list1 = list1->next`.',
        '   - Else: `tail->next = list2`, `list2 = list2->next`.',
        '   - `tail = tail->next`.',
        '3. Attach remaining non-empty list: `tail->next = list1 ? list1 : list2`.',
        '4. Return `dummy.next`.'
      ],
      timeComplexity: 'O(N + M) — Linear in terms of the total nodes in both lists.',
      spaceComplexity: 'O(1) — Rearranges existing nodes in-place without new allocations.',
      code: {
        cpp: `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;
        
        while (list1 && list2) {
            if (list1->val <= list2->val) {
                tail->next = list1;
                list1 = list1->next;
            } else {
                tail->next = list2;
                list2 = list2->next;
            }
            tail = tail->next;
        }
        tail->next = list1 ? list1 : list2;
        return dummy.next;
    }
};`,
        java: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }
        tail.next = (list1 != null) ? list1 : list2;
        return dummy.next;
    }
}`,
        python: `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        tail = dummy
        
        while list1 and list2:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next
            
        tail.next = list1 if list1 else list2
        return dummy.next`,
        typescript: `function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }
  tail.next = list1 !== null ? list1 : list2;
  return dummy.next;
}`
      }
    }
  },

  'linked-list-cycle': {
    statement: 'Given head, the head of a linked list, determine if the linked list has a cycle in it. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Return true if there is a cycle in the linked list. Otherwise, return false.',
    examples: [
      { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: 'There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).' },
      { input: 'head = [1,2], pos = 0', output: 'true' },
      { input: 'head = [1], pos = -1', output: 'false' }
    ],
    constraints: [
      'The number of the nodes in the list is in the range [0, 10^4].',
      '-10^5 <= Node.val <= 10^5',
      'pos is -1 or a valid index in the linked-list.'
    ],
    bruteForce: {
      intuition: 'Use a Hash Set to store visited node pointers. If a node is already present in the set during traversal, a cycle exists.',
      steps: [
        '1. Initialize a hash set of node pointers `seen`.',
        '2. While `temp != nullptr`:',
        '   - If `seen.count(temp)`: return true.',
        '   - `seen.insert(temp)`, `temp = temp->next`.',
        '3. Return false.'
      ],
      timeComplexity: 'O(N) — Linear traversal.',
      spaceComplexity: 'O(N) — Hash set storing N node addresses.',
      code: {
        cpp: `class Solution {
public:
    bool hasCycle(ListNode *head) {
        unordered_set<ListNode*> seen;
        ListNode* temp = head;
        while (temp != nullptr) {
            if (seen.count(temp)) return true;
            seen.insert(temp);
            temp = temp->next;
        }
        return false;
    }
};`,
        java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        java.util.Set<ListNode> seen = new java.util.HashSet<>();
        ListNode temp = head;
        while (temp != null) {
            if (!seen.add(temp)) return true;
            temp = temp.next;
        }
        return false;
    }
}`,
        python: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        seen = set()
        temp = head
        while temp:
            if temp in seen:
                return True
            seen.add(temp)
            temp = temp.next
        return False`,
        typescript: `function hasCycle(head: ListNode | null): boolean {
  const seen = new Set<ListNode>();
  let temp = head;
  while (temp !== null) {
    if (seen.has(temp)) return true;
    seen.add(temp);
    temp = temp.next;
  }
  return false;
}`
      }
    },
    optimalSolution: {
      intuition: 'Floyd\'s Tortoise and Hare (Fast & Slow Pointers): Initialize `slow = head` and `fast = head`. Move `slow` by 1 step and `fast` by 2 steps. If there is a cycle, the fast pointer will catch up to and meet the slow pointer inside the loop.',
      steps: [
        '1. If `head == nullptr || head->next == nullptr`, return false.',
        '2. Initialize `slow = head`, `fast = head`.',
        '3. While `fast != nullptr && fast->next != nullptr`:',
        '   - `slow = slow->next`.',
        '   - `fast = fast->next->next`.',
        '   - If `slow == fast`: return true.',
        '4. Return false.'
      ],
      timeComplexity: 'O(N) — Fast pointer catches slow pointer within at most one full loop length.',
      spaceComplexity: 'O(1) — Only two pointer variables.',
      code: {
        cpp: `class Solution {
public:
    bool hasCycle(ListNode *head) {
        ListNode* slow = head;
        ListNode* fast = head;
        
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) return true;
        }
        return false;
    }
};`,
        java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
        python: `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = head
        fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow == fast:
                return True
        return False`,
        typescript: `function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`
      }
    }
  },

  'reorder-list': {
    statement: 'You are given the head of a singly linked-list: L0 -> L1 -> ... -> Ln - 1 -> Ln. Reorder the list to be on the following form: L0 -> Ln -> L1 -> Ln - 1 -> L2 -> Ln - 2 -> ... You may not modify the values in the list\'s nodes. Only nodes themselves may be changed.',
    examples: [
      { input: 'head = [1,2,3,4]', output: '[1,4,2,3]' },
      { input: 'head = [1,2,3,4,5]', output: '[1,5,2,4,3]' }
    ],
    constraints: [
      'The number of nodes in the list is in the range [1, 5 * 10^4].',
      '1 <= Node.val <= 1000'
    ],
    optimalSolution: {
      intuition: 'Three Step Strategy: 1. Find middle of list using Slow & Fast pointers. 2. Reverse the second half of the list. 3. Merge the first half and reversed second half alternately.',
      steps: [
        '1. Use slow and fast pointers to find middle node. Split into two lists `first = head` and `second = slow->next`, setting `slow->next = nullptr`.',
        '2. Reverse `second` in-place (`prev = nullptr`, standard reverse).',
        '3. Interleave nodes from `first` and `second` until second half is exhausted.'
      ],
      timeComplexity: 'O(N) — Linear passes to find mid, reverse half, and merge.',
      spaceComplexity: 'O(1) — In-place pointer modifications.',
      code: {
        cpp: `class Solution {
public:
    void reorderList(ListNode* head) {
        if (!head || !head->next) return;
        
        // 1. Find middle
        ListNode *slow = head, *fast = head;
        while (fast->next && fast->next->next) {
            slow = slow->next;
            fast = fast->next->next;
        }
        
        // 2. Reverse second half
        ListNode* second = slow->next;
        slow->next = nullptr;
        ListNode* prev = nullptr;
        while (second) {
            ListNode* front = second->next;
            second->next = prev;
            prev = second;
            second = front;
        }
        
        // 3. Merge two halves
        ListNode* first = head;
        second = prev;
        while (second) {
            ListNode* tmp1 = first->next;
            ListNode* tmp2 = second->next;
            first->next = second;
            second->next = tmp1;
            first = tmp1;
            second = tmp2;
        }
    }
};`,
        java: `class Solution {
    public void reorderList(ListNode head) {
        if (head == null || head.next == null) return;
        
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        
        ListNode second = slow.next;
        slow.next = null;
        ListNode prev = null;
        while (second != null) {
            ListNode front = second.next;
            second.next = prev;
            prev = second;
            second = front;
        }
        
        ListNode first = head;
        second = prev;
        while (second != null) {
            ListNode tmp1 = first.next;
            ListNode tmp2 = second.next;
            first.next = second;
            second.next = tmp1;
            first = tmp1;
            second = tmp2;
        }
    }
}`,
        python: `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        if not head or not head.next:
            return
            
        slow, fast = head, head
        while fast.next and fast.next.next:
            slow = slow.next
            fast = fast.next.next
            
        second = slow.next
        slow.next = None
        prev = None
        while second:
            front = second.next
            second.next = prev
            prev = second
            second = front
            
        first, second = head, prev
        while second:
            tmp1, tmp2 = first.next, second.next
            first.next = second
            second.next = tmp1
            first, second = tmp1, tmp2`,
        typescript: `function reorderList(head: ListNode | null): void {
  if (!head || !head.next) return;
  
  let slow: ListNode = head, fast: ListNode | null = head;
  while (fast?.next && fast.next.next) {
    slow = slow.next!;
    fast = fast.next.next;
  }
  
  let second = slow.next;
  slow.next = null;
  let prev: ListNode | null = null;
  while (second) {
    const front = second.next;
    second.next = prev;
    prev = second;
    second = front;
  }
  
  let first: ListNode | null = head;
  second = prev;
  while (second) {
    const tmp1 = first!.next;
    const tmp2 = second.next;
    first!.next = second;
    second.next = tmp1;
    first = tmp1;
    second = tmp2;
  }
}`
      }
    }
  },

  'remove-nth-node-from-end-of-list': {
    statement: 'Given the head of a linked list, remove the nth node from the end of the list and return its head.',
    examples: [
      { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]' },
      { input: 'head = [1], n = 1', output: '[]' },
      { input: 'head = [1,2], n = 1', output: '[1]' }
    ],
    constraints: [
      'The number of nodes in the list is sz.',
      '1 <= sz <= 30',
      '0 <= Node.val <= 100',
      '1 <= n <= sz'
    ],
    optimalSolution: {
      intuition: 'Fast & Slow Two Pointers with Dummy Node: Advance `fast` pointer by `n` steps ahead of `slow`. Then move both `fast` and `slow` by 1 step until `fast->next == nullptr`. At this point, `slow->next` is the node to delete.',
      steps: [
        '1. Create `dummy` node pointing to `head`.',
        '2. Initialize `fast = &dummy`, `slow = &dummy`.',
        '3. Advance `fast` pointer `n` steps forward.',
        '4. While `fast->next != nullptr`: advance both `fast` and `slow` by 1 step.',
        '5. Delete target node: `slow->next = slow->next->next`.',
        '6. Return `dummy.next`.'
      ],
      timeComplexity: 'O(N) — Single pass traversal.',
      spaceComplexity: 'O(1) — Constant memory.',
      code: {
        cpp: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode* fast = &dummy;
        ListNode* slow = &dummy;
        
        for (int i = 0; i < n; i++) {
            fast = fast->next;
        }
        
        while (fast->next) {
            fast = fast->next;
            slow = slow->next;
        }
        
        slow->next = slow->next->next;
        return dummy.next;
    }
};`,
        java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = dummy, slow = dummy;
        
        for (int i = 0; i < n; i++) {
            fast = fast.next;
        }
        
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
        python: `class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        fast = slow = dummy
        
        for _ in range(n):
            fast = fast.next
            
        while fast.next:
            fast = fast.next
            slow = slow.next
            
        slow.next = slow.next.next
        return dummy.next`,
        typescript: `function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode | null = dummy;
  let slow: ListNode | null = dummy;
  
  for (let i = 0; i < n; i++) {
    fast = fast!.next;
  }
  
  while (fast?.next) {
    fast = fast.next;
    slow = slow!.next;
  }
  
  slow!.next = slow!.next!.next;
  return dummy.next;
}`
      }
    }
  },

  'copy-list-with-random-pointer': {
    statement: 'A linked list of length n is given such that each node contains an additional random pointer, which could point to any node in the list, or null. Construct a deep copy of the list. Return the head of the copied linked list.',
    examples: [
      { input: 'head = [[7,null],[13,0],[11,4],[10,2],[1,0]]', output: '[[7,null],[13,0],[11,4],[10,2],[1,0]]' },
      { input: 'head = [[1,1],[2,1]]', output: '[[1,1],[2,1]]' }
    ],
    constraints: [
      '0 <= n <= 1000',
      '-10^4 <= Node.val <= 10^4',
      'Node.random is null or is pointing to some node in the linked list.'
    ],
    betterApproach: {
      intuition: 'Hash Map Mapping: Use a hash map `Map<OriginalNode*, CopiedNode*>` to create a clone of every node in a first pass, then link `next` and `random` pointers using map lookups in a second pass.',
      steps: [
        '1. Initialize hash map `mpp`.',
        '2. First pass: for each node `cur`, create clone `new Node(cur->val)` and set `mpp[cur] = clone`.',
        '3. Second pass: `mpp[cur]->next = mpp[cur->next]`, `mpp[cur]->random = mpp[cur->random]`.',
        '4. Return `mpp[head]`.'
      ],
      timeComplexity: 'O(N) — Two passes with O(1) hash map operations.',
      spaceComplexity: 'O(N) — Hash map storing N node pairs.',
      code: {
        cpp: `class Solution {
public:
    Node* copyRandomList(Node* head) {
        if (!head) return nullptr;
        unordered_map<Node*, Node*> mpp;
        Node* cur = head;
        while (cur) {
            mpp[cur] = new Node(cur->val);
            cur = cur->next;
        }
        cur = head;
        while (cur) {
            mpp[cur]->next = mpp[cur->next];
            mpp[cur]->random = mpp[cur->random];
            cur = cur->next;
        }
        return mpp[head];
    }
};`,
        java: `class Solution {
    public Node copyRandomList(Node head) {
        if (head == null) return null;
        Map<Node, Node> map = new HashMap<>();
        Node cur = head;
        while (cur != null) {
            map.put(cur, new Node(cur.val));
            cur = cur.next;
        }
        cur = head;
        while (cur != null) {
            map.get(cur).next = map.get(cur.next);
            map.get(cur).random = map.get(cur.random);
            cur = cur.next;
        }
        return map.get(head);
    }
}`,
        python: `class Solution:
    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':
        if not head:
            return None
        old_to_new = {}
        cur = head
        while cur:
            old_to_new[cur] = Node(cur.val)
            cur = cur.next
            
        cur = head
        while cur:
            old_to_new[cur].next = old_to_new.get(cur.next)
            old_to_new[cur].random = old_to_new.get(cur.random)
            cur = cur.next
        return old_to_new[head]`,
        typescript: `function copyRandomList(head: _Node | null): _Node | null {
  if (!head) return null;
  const map = new Map<_Node, _Node>();
  let cur: _Node | null = head;
  while (cur) {
    map.set(cur, new _Node(cur.val));
    cur = cur.next;
  }
  cur = head;
  while (cur) {
    map.get(cur)!.next = cur.next ? map.get(cur.next)! : null;
    map.get(cur)!.random = cur.random ? map.get(cur.random)! : null;
    cur = cur.next;
  }
  return map.get(head)!;
}`
      }
    },
    optimalSolution: {
      intuition: 'O(1) Space Interweaving Technique (Striver TakeUForward): 1. Insert cloned nodes directly after original nodes (`orig -> clone -> orig.next`). 2. Assign random pointers: `orig.next.random = orig.random ? orig.random.next : null`. 3. Separate cloned list from original list in a third pass.',
      steps: [
        '1. Pass 1: Insert copy node after each original node (`copyNode->next = temp->next; temp->next = copyNode`).',
        '2. Pass 2: Connect random pointers (`temp->next->random = temp->random ? temp->random->next : nullptr`).',
        '3. Pass 3: Separate original list and cloned list, restoring original list pointers.',
        '4. Return head of cloned list.'
      ],
      timeComplexity: 'O(3N) = O(N) — Three linear passes over the list.',
      spaceComplexity: 'O(1) — No hash table or auxiliary memory needed.',
      code: {
        cpp: `class Solution {
public:
    Node* copyRandomList(Node* head) {
        if (!head) return nullptr;
        
        // 1. Interweave copy nodes
        Node* cur = head;
        while (cur) {
            Node* copy = new Node(cur->val);
            copy->next = cur->next;
            cur->next = copy;
            cur = copy->next;
        }
        
        // 2. Assign random pointers
        cur = head;
        while (cur) {
            if (cur->random) {
                cur->next->random = cur->random->next;
            }
            cur = cur->next->next;
        }
        
        // 3. Separate lists
        Node* dummy = new Node(0);
        Node* copyTail = dummy;
        cur = head;
        while (cur) {
            copyTail->next = cur->next;
            copyTail = copyTail->next;
            cur->next = cur->next->next;
            cur = cur->next;
        }
        return dummy->next;
    }
};`,
        java: `class Solution {
    public Node copyRandomList(Node head) {
        if (head == null) return null;
        
        // 1. Interweave
        Node cur = head;
        while (cur != null) {
            Node copy = new Node(cur.val);
            copy.next = cur.next;
            cur.next = copy;
            cur = copy.next;
        }
        
        // 2. Random pointers
        cur = head;
        while (cur != null) {
            if (cur.random != null) {
                cur.next.random = cur.random.next;
            }
            cur = cur.next.next;
        }
        
        // 3. Separate
        Node dummy = new Node(0);
        Node copyTail = dummy;
        cur = head;
        while (cur != null) {
            copyTail.next = cur.next;
            copyTail = copyTail.next;
            cur.next = cur.next.next;
            cur = cur.next;
        }
        return dummy.next;
    }
}`,
        python: `class Solution:
    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':
        if not head:
            return None
            
        cur = head
        while cur:
            copy = Node(cur.val)
            copy.next = cur.next
            cur.next = copy
            cur = copy.next
            
        cur = head
        while cur:
            if cur.random:
                cur.next.random = cur.random.next
            cur = cur.next.next
            
        dummy = Node(0)
        copy_tail = dummy
        cur = head
        while cur:
            copy_tail.next = cur.next
            copy_tail = copy_tail.next
            cur.next = cur.next.next
            cur = cur.next
            
        return dummy.next`,
        typescript: `function copyRandomList(head: _Node | null): _Node | null {
  if (!head) return null;
  
  let cur: _Node | null = head;
  while (cur) {
    const copy = new _Node(cur.val);
    copy.next = cur.next;
    cur.next = copy;
    cur = copy.next;
  }
  
  cur = head;
  while (cur) {
    if (cur.random) {
      cur.next!.random = cur.random.next;
    }
    cur = cur.next!.next;
  }
  
  const dummy = new _Node(0);
  let copyTail: _Node | null = dummy;
  cur = head;
  while (cur) {
    copyTail!.next = cur.next;
    copyTail = copyTail!.next;
    cur.next = cur.next!.next;
    cur = cur.next;
  }
  return dummy.next;
}`
      }
    }
  },

  'add-two-numbers': {
    statement: 'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.',
    examples: [
      { input: 'l1 = [2,4,3], l2 = [5,6,4]', output: '[7,0,8]', explanation: '342 + 465 = 807.' },
      { input: 'l1 = [0], l2 = [0]', output: '[0]' },
      { input: 'l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]', output: '[8,9,9,9,0,0,0,1]' }
    ],
    constraints: [
      'The number of nodes in each linked list is in the range [1, 100].',
      '0 <= Node.val <= 9',
      'It is guaranteed that the list represents a number that does not have leading zeros.'
    ],
    optimalSolution: {
      intuition: 'Elementary Addition with Carry: Traverse both lists simultaneously. At each step, compute `sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0)`. Create a new node with value `sum % 10`, update `carry = sum / 10`, and advance pointers.',
      steps: [
        '1. Initialize `dummy` head node, `tail = &dummy`, `carry = 0`.',
        '2. While `l1 != nullptr` or `l2 != nullptr` or `carry != 0`:',
        '   - `sum = carry`.',
        '   - If `l1 != nullptr`: `sum += l1->val`, `l1 = l1->next`.',
        '   - If `l2 != nullptr`: `sum += l2->val`, `l2 = l2->next`.',
        '   - `carry = sum / 10`.',
        '   - `tail->next = new ListNode(sum % 10)`, `tail = tail->next`.',
        '3. Return `dummy.next`.'
      ],
      timeComplexity: 'O(max(N, M)) — Length of the longer list.',
      spaceComplexity: 'O(max(N, M)) — Length of output result list.',
      code: {
        cpp: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode dummy(0);
        ListNode* tail = &dummy;
        int carry = 0;
        
        while (l1 || l2 || carry) {
            int sum = carry;
            if (l1) { sum += l1->val; l1 = l1->next; }
            if (l2) { sum += l2->val; l2 = l2->next; }
            carry = sum / 10;
            tail->next = new ListNode(sum % 10);
            tail = tail->next;
        }
        return dummy.next;
    }
};`,
        java: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        int carry = 0;
        
        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;
            if (l1 != null) { sum += l1.val; l1 = l1.next; }
            if (l2 != null) { sum += l2.val; l2 = l2.next; }
            carry = sum / 10;
            tail.next = new ListNode(sum % 10);
            tail = tail.next;
        }
        return dummy.next;
    }
}`,
        python: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        tail = dummy
        carry = 0
        
        while l1 or l2 or carry:
            val1 = l1.val if l1 else 0
            val2 = l2.val if l2 else 0
            total = val1 + val2 + carry
            carry = total // 10
            tail.next = ListNode(total % 10)
            tail = tail.next
            if l1: l1 = l1.next
            if l2: l2 = l2.next
            
        return dummy.next`,
        typescript: `function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  let carry = 0;
  
  while (l1 !== null || l2 !== null || carry !== 0) {
    let sum = carry;
    if (l1 !== null) { sum += l1.val; l1 = l1.next; }
    if (l2 !== null) { sum += l2.val; l2 = l2.next; }
    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;
  }
  return dummy.next;
}`
      }
    }
  },

  'find-the-duplicate-number': {
    statement: 'Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive. There is only one repeated number in nums, return this repeated number. You must solve the problem without modifying the array nums and uses only constant extra space.',
    examples: [
      { input: 'nums = [1,3,4,2,2]', output: '2' },
      { input: 'nums = [3,1,3,4,2]', output: '3' },
      { input: 'nums = [3,3,3,3,3]', output: '3' }
    ],
    constraints: [
      '1 <= n <= 10^5',
      'nums.length == n + 1',
      '1 <= nums[i] <= n',
      'All the integers in nums appear only once except for precisely one integer which appears two or more times.'
    ],
    optimalSolution: {
      intuition: 'Floyd\'s Cycle Detection (Linked List Cycle II): Treat array indices as node addresses and `nums[i]` as `node.next` pointers. Because values are in range `[1, n]`, a duplicate value implies multiple incoming edges to the same index (a cycle). Find the collision point with slow and fast pointers, then find cycle entrance.',
      steps: [
        '1. Initialize `slow = nums[0]`, `fast = nums[0]`.',
        '2. Phase 1: `slow = nums[slow]`, `fast = nums[nums[fast]]` until `slow == fast`.',
        '3. Phase 2: Reset `slow = nums[0]`. Move both `slow = nums[slow]` and `fast = nums[fast]` by 1 step until they meet.',
        '4. The meeting point `slow` is the duplicate number.'
      ],
      timeComplexity: 'O(N) — Linear traversal to find collision and cycle entrance.',
      spaceComplexity: 'O(1) — Constant memory without modifying input array.',
      code: {
        cpp: `class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = nums[0];
        int fast = nums[0];
        
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        
        slow = nums[0];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
};`,
        java: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = nums[0];
        int fast = nums[0];
        
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        
        slow = nums[0];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}`,
        python: `class Solution:
    def findDuplicate(self, nums: list[int]) -> int:
        slow = nums[0]
        fast = nums[0]
        
        while True:
            slow = nums[slow]
            fast = nums[nums[fast]]
            if slow == fast:
                break
                
        slow = nums[0]
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        return slow`,
        typescript: `function findDuplicate(nums: number[]): number {
  let slow = nums[0];
  let fast = nums[0];
  
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);
  
  slow = nums[0];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}`
      }
    }
  },

  'lru-cache': {
    statement: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement the LRUCache class: LRUCache(int capacity) Initialize the LRU cache with positive size capacity. int get(int key) Return the value of the key if the key exists, otherwise return -1. void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key. The functions get and put must each run in O(1) average time complexity.',
    examples: [
      {
        input: '["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]',
        output: '[null, null, null, 1, null, -1, null, -1, 3, 4]',
        explanation: 'LRUCache lRUCache = new LRUCache(2);\nlRUCache.put(1, 1); // cache is {1=1}\nlRUCache.put(2, 2); // cache is {1=1, 2=2}\nlRUCache.get(1);    // return 1\nlRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}\nlRUCache.get(2);    // returns -1 (not found)\nlRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}\nlRUCache.get(1);    // return -1 (not found)\nlRUCache.get(3);    // return 3\nlRUCache.get(4);    // return 4'
      }
    ],
    constraints: [
      '1 <= capacity <= 3000',
      '0 <= key <= 10^4',
      '0 <= value <= 10^5',
      'At most 2 * 10^5 calls will be made to get and put.'
    ],
    optimalSolution: {
      intuition: 'Hash Map + Doubly Linked List (DLL): The DLL maintains access order with dummy `head` (most recently used) and dummy `tail` (least recently used). The Hash Map maps `key -> Node*`. For `get(key)`: move node to head. For `put(key, value)`: if key exists, update value and move to head; if new, insert at head; if capacity exceeded, remove node before `tail` from both DLL and hash map.',
      steps: [
        '1. Maintain DLL with dummy `head` and dummy `tail`.',
        '2. Maintain hash map mapping key to DLL Node pointer.',
        '3. Helper `addNode(Node)`: insert immediately after `head`.',
        '4. Helper `deleteNode(Node)`: disconnect node from DLL (`node->prev->next = node->next; node->next->prev = node->prev`).',
        '5. `get(key)`: If key in map, retrieve node, `deleteNode(node)`, `addNode(node)`, return `node->val`. Else return -1.',
        '6. `put(key, val)`: If key in map, delete existing node. If cache full, delete `tail->prev` from DLL and erase from map. Create new node, `addNode(new Node)`, insert into map.'
      ],
      timeComplexity: 'O(1) — Constant time for both `get` and `put` operations.',
      spaceComplexity: 'O(Capacity) — Storage for at most capacity nodes in DLL and hash map.',
      code: {
        cpp: `class LRUCache {
    struct Node {
        int key, val;
        Node *prev, *next;
        Node(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };
    
    int cap;
    unordered_map<int, Node*> map;
    Node *head, *tail;
    
    void addNode(Node* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }
    
    void deleteNode(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

public:
    LRUCache(int capacity) : cap(capacity) {
        head = new Node(-1, -1);
        tail = new Node(-1, -1);
        head->next = tail;
        tail->prev = head;
    }
    
    int get(int key) {
        if (map.find(key) == map.end()) return -1;
        Node* resNode = map[key];
        deleteNode(resNode);
        addNode(resNode);
        return resNode->val;
    }
    
    void put(int key, int value) {
        if (map.find(key) != map.end()) {
            Node* existing = map[key];
            deleteNode(existing);
            delete existing;
            map.erase(key);
        }
        if (map.size() == cap) {
            Node* lru = tail->prev;
            deleteNode(lru);
            map.erase(lru->key);
            delete lru;
        }
        Node* newNode = new Node(key, value);
        addNode(newNode);
        map[key] = newNode;
    }
};`,
        java: `import java.util.*;

class LRUCache {
    class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }
    
    private int capacity;
    private Map<Integer, Node> map;
    private Node head, tail;
    
    private void addNode(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }
    
    private void deleteNode(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    public LRUCache(int capacity) {
        this.capacity = capacity;
        map = new HashMap<>();
        head = new Node(-1, -1);
        tail = new Node(-1, -1);
        head.next = tail;
        tail.prev = head;
    }
    
    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        deleteNode(node);
        addNode(node);
        return node.val;
    }
    
    public void put(int key, int value) {
        if (map.containsKey(key)) {
            Node existing = map.get(key);
            deleteNode(existing);
            map.remove(key);
        }
        if (map.size() == capacity) {
            Node lru = tail.prev;
            deleteNode(lru);
            map.remove(lru.key);
        }
        Node newNode = new Node(key, value);
        addNode(newNode);
        map.put(key, newNode);
    }
}`,
        python: `class Node:
    def __init__(self, key: int, val: int):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}
        self.head = Node(-1, -1)
        self.tail = Node(-1, -1)
        self.head.next = self.tail
        self.tail.prev = self.head
        
    def _add_node(self, node: Node):
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node
        
    def _delete_node(self, node: Node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1
        node = self.map[key]
        self._delete_node(node)
        self._add_node(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            self._delete_node(self.map[key])
            del self.map[key]
        if len(self.map) == self.cap:
            lru = self.tail.prev
            self._delete_node(lru)
            del self.map[lru.key]
        new_node = Node(key, value)
        self._add_node(new_node)
        self.map[key] = new_node`,
        typescript: `class DLLNode {
  key: number;
  val: number;
  prev: DLLNode | null = null;
  next: DLLNode | null = null;
  constructor(k: number, v: number) {
    this.key = k;
    this.val = v;
  }
}

class LRUCache {
  private cap: number;
  private map: Map<number, DLLNode>;
  private head: DLLNode;
  private tail: DLLNode;

  constructor(capacity: number) {
    this.cap = capacity;
    this.map = new Map();
    this.head = new DLLNode(-1, -1);
    this.tail = new DLLNode(-1, -1);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private addNode(node: DLLNode): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  private deleteNode(node: DLLNode): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  get(key: number): number {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key)!;
    this.deleteNode(node);
    this.addNode(node);
    return node.val;
  }

  put(key: number, value: number): void {
    if (this.map.has(key)) {
      const existing = this.map.get(key)!;
      this.deleteNode(existing);
      this.map.delete(key);
    }
    if (this.map.size === this.cap) {
      const lru = this.tail.prev!;
      this.deleteNode(lru);
      this.map.delete(lru.key);
    }
    const newNode = new DLLNode(key, value);
    this.addNode(newNode);
    this.map.set(key, newNode);
  }
}`
      }
    }
  }
};
