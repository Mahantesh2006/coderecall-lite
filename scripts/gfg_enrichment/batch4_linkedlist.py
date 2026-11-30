# -*- coding: utf-8 -*-
"""
Batch 4 Solutions Part 1: Linked List (17 problems)
20280, 20281, 20282, 20283, 20284, 20285, 20286, 20288, 20289, 20290,
20291, 20292, 20293, 20298, 20299, 20302, 20303
"""

def make_app(app_id, name, app_type, tag, title, intuition, steps, tc, sc, cpp, java, py, ts):
    badge = "bg-rose-500/20 text-rose-300 border-rose-500/40" if tag == "BRUTE" else \
            ("bg-amber-500/20 text-amber-300 border-amber-500/40" if tag == "BETTER" else \
             "bg-emerald-500/20 text-emerald-300 border-emerald-500/40")
    return {
        "id": app_id,
        "name": name,
        "type": app_type,
        "title": title,
        "tag": tag,
        "badgeColor": badge,
        "intuition": intuition,
        "algorithmSteps": steps,
        "timeComplexity": tc,
        "spaceComplexity": sc,
        "code": {
            "cpp": cpp.strip(),
            "java": java.strip(),
            "python": py.strip(),
            "typescript": ts.strip()
        }
    }

LL_SOLUTIONS = {}

# 20280: Linked-list (basics)
LL_SOLUTIONS[20280] = [
    make_app("20280-optimal", "1. Optimal Approach (Node Pointer Traversal)", "Optimal Approach", "OPTIMAL", "Sequential Pointer Traversal",
        "Traverse linked list by advancing current = current->next until reaching nullptr.",
        ["1. curr = head.", "2. While curr != nullptr: process curr->data, curr = curr->next.", "3. Return count/elements."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    int getCount(Node* head) {
        int count = 0;
        Node* curr = head;
        while (curr) { count++; curr = curr->next; }
        return count;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public static int getCount(Node head) {
        int count = 0;
        Node curr = head;
        while (curr != null) { count++; curr = curr.next; }
        return count;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def getCount(self, head: Node) -> int:
        count = 0
        curr = head
        while curr:
            count += 1
            curr = curr.next
        return count""",
        """class ListNode {
    val: number; next: ListNode | null = null;
    constructor(val: number) { this.val = val; }
}
function getCount(head: ListNode | null): number {
    let count = 0, curr = head;
    while (curr) { count++; curr = curr.next; }
    return count;
}"""
    )
]

# 20281: Singly (operations)
LL_SOLUTIONS[20281] = [
    make_app("20281-optimal", "1. Optimal Approach (Insertion and Deletion Operations)", "Optimal Approach", "OPTIMAL", "Head & Tail Pointer Updates",
        "Insert at head by pointing newNode->next = head; insert at end by traversing to tail; delete node by bypassing pointers.",
        ["1. Insert head: newNode->next = head, head = newNode.", "2. Insert tail: traverse to last node, last->next = newNode.", "3. Delete node: prev->next = curr->next."],
        "O(1) head, O(N) tail", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    Node* insertAtEnd(Node* head, int x) {
        Node* newNode = new Node(x);
        if (!head) return newNode;
        Node* curr = head;
        while (curr->next) curr = curr->next;
        curr->next = newNode;
        return head;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public Node insertAtEnd(Node head, int x) {
        Node newNode = new Node(x);
        if (head == null) return newNode;
        Node curr = head;
        while (curr.next != null) curr = curr.next;
        curr.next = newNode;
        return head;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def insertAtEnd(self, head: Node, x: int) -> Node:
        new_node = Node(x)
        if not head: return new_node
        curr = head
        while curr.next: curr = curr.next
        curr.next = new_node
        return head""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(val: number) { this.val = val; } }
function insertAtEnd(head: ListNode | null, x: number): ListNode {
    const newNode = new ListNode(x);
    if (!head) return newNode;
    let curr = head;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
    return head;
}"""
    )
]

# 20282: Doubly (operations)
LL_SOLUTIONS[20282] = [
    make_app("20282-optimal", "1. Optimal Approach (Bidirectional Pointer Linkage)", "Optimal Approach", "OPTIMAL", "Prev and Next Pointer Updates",
        "Maintain both prev and next pointers for each node for bidirectional traversal and O(1) removal given a pointer.",
        ["1. Attach newNode->next and newNode->prev.", "2. Re-link adjacent nodes.", "3. Return new list head."],
        "O(1) at given node", "O(1)",
        """struct Node { int data; Node* next; Node* prev; Node(int x): data(x), next(nullptr), prev(nullptr) {} };
class Solution {
public:
    Node* addNode(Node* head, int pos, int data) {
        Node* curr = head;
        for (int i = 0; i < pos && curr; i++) curr = curr->next;
        if (!curr) return head;
        Node* newNode = new Node(data);
        newNode->next = curr->next;
        newNode->prev = curr;
        if (curr->next) curr->next->prev = newNode;
        curr->next = newNode;
        return head;
    }
};""",
        """class Node { int data; Node next, prev; Node(int d) { data = d; next = prev = null; } }
public class Solution {
    public static Node addNode(Node head, int pos, int data) {
        Node curr = head;
        for (int i = 0; i < pos && curr != null; i++) curr = curr.next;
        if (curr == null) return head;
        Node newNode = new Node(data);
        newNode.next = curr.next;
        newNode.prev = curr;
        if (curr.next != null) curr.next.prev = newNode;
        curr.next = newNode;
        return head;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = self.prev = None
class Solution:
    def addNode(self, head: Node, pos: int, data: int) -> Node:
        curr = head
        for _ in range(pos):
            if curr: curr = curr.next
        if not curr: return head
        new_node = Node(data)
        new_node.next = curr.next
        new_node.prev = curr
        if curr.next: curr.next.prev = new_node
        curr.next = new_node
        return head""",
        """class DLNode { val: number; next: DLNode | null = null; prev: DLNode | null = null; constructor(v: number) { this.val = v; } }
function addNode(head: DLNode | null, pos: number, data: number): DLNode | null {
    let curr = head;
    for (let i = 0; i < pos && curr; i++) curr = curr.next;
    if (!curr) return head;
    const newNode = new DLNode(data);
    newNode.next = curr.next;
    newNode.prev = curr;
    if (curr.next) curr.next.prev = newNode;
    curr.next = newNode;
    return head;
}"""
    )
]

# 20283: Circular
LL_SOLUTIONS[20283] = [
    make_app("20283-optimal", "1. Optimal Approach (Circular Pointer Cycle Check)", "Optimal Approach", "OPTIMAL", "Tail Pointing to Head",
        "In circular linked list, the last node's next points back to head. Check if traversal reaches head again without encountering null.",
        ["1. If head is null return true.", "2. curr = head->next.", "3. While curr != null and curr != head: curr = curr->next.", "4. Return curr == head."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    bool isCircular(Node* head) {
        if (!head) return true;
        Node* curr = head->next;
        while (curr && curr != head) curr = curr->next;
        return curr == head;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public static boolean isCircular(Node head) {
        if (head == null) return true;
        Node curr = head.next;
        while (curr != null && curr != head) curr = curr.next;
        return curr == head;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def isCircular(self, head: Node) -> bool:
        if not head: return True
        curr = head.next
        while curr and curr != head:
            curr = curr.next
        return curr == head""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function isCircular(head: ListNode | null): boolean {
    if (!head) return true;
    let curr = head.next;
    while (curr && curr !== head) curr = curr.next;
    return curr === head;
}"""
    )
]

# 20284: Reverse Singly
LL_SOLUTIONS[20284] = [
    make_app("20284-optimal", "1. Optimal Approach (Iterative Three Pointers)", "Optimal Approach", "OPTIMAL", "In-Place Pointer Reversal",
        "Maintain prev = nullptr, curr = head. Save next = curr->next, reverse curr->next = prev, advance prev = curr, curr = next.",
        ["1. prev = nullptr, curr = head.", "2. While curr != nullptr: nextNode = curr->next, curr->next = prev, prev = curr, curr = nextNode.", "3. Return prev as new head."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    Node* reverseList(Node* head) {
        Node *prev = nullptr, *curr = head;
        while (curr) {
            Node* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public Node reverseList(Node head) {
        Node prev = null, curr = head;
        while (curr != null) {
            Node nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def reverseList(self, head: Node) -> Node:
        prev, curr = None, head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function reverseList(head: ListNode | null): ListNode | null {
    let prev: ListNode | null = null, curr = head;
    while (curr) {
        const nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}"""
    )
]

# 20285: Reverse a Doubly
LL_SOLUTIONS[20285] = [
    make_app("20285-optimal", "1. Optimal Approach (Swap Prev and Next Pointers)", "Optimal Approach", "OPTIMAL", "In-Place Bidirectional Reversal",
        "For each node, swap its prev and next pointers. Advance to curr->prev (which was old next).",
        ["1. curr = head, temp = nullptr.", "2. While curr != nullptr: swap(curr->prev, curr->next), temp = curr->prev, curr = curr->prev.", "3. Return temp->prev as new head."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node* prev; Node(int x): data(x), next(nullptr), prev(nullptr) {} };
class Solution {
public:
    Node* reverseDLL(Node* head) {
        if (!head || !head->next) return head;
        Node *curr = head, *temp = nullptr;
        while (curr) {
            temp = curr->prev;
            curr->prev = curr->next;
            curr->next = temp;
            curr = curr->prev;
        }
        return temp->prev;
    }
};""",
        """class Node { int data; Node next, prev; Node(int d) { data = d; next = prev = null; } }
public class Solution {
    public static Node reverseDLL(Node head) {
        if (head == null || head.next == null) return head;
        Node curr = head, temp = null;
        while (curr != null) {
            temp = curr.prev;
            curr.prev = curr.next;
            curr.next = temp;
            curr = curr.prev;
        }
        return temp.prev;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = self.prev = None
class Solution:
    def reverseDLL(self, head: Node) -> Node:
        if not head or not head.next: return head
        curr, temp = head, None
        while curr:
            temp = curr.prev
            curr.prev = curr.next
            curr.next = temp
            curr = curr.prev
        return temp.prev""",
        """class DLNode { val: number; next: DLNode | null = null; prev: DLNode | null = null; constructor(v: number) { this.val = v; } }
function reverseDLL(head: DLNode | null): DLNode | null {
    if (!head || !head.next) return head;
    let curr: DLNode | null = head, temp: DLNode | null = null;
    while (curr) {
        temp = curr.prev;
        curr.prev = curr.next;
        curr.next = temp;
        curr = curr.prev;
    }
    return temp ? temp.prev : head;
}"""
    )
]

# 20286: Reverse in Groups (K-group reversal)
LL_SOLUTIONS[20286] = [
    make_app("20286-optimal", "1. Optimal Approach (Iterative K-Node Reversal)", "Optimal Approach", "OPTIMAL", "Segmented Reversal",
        "Reverse blocks of k nodes. Connect previous block tail to current reversed block head.",
        ["1. Verify at least k nodes remain.", "2. Reverse k nodes.", "3. Recursively or iteratively link to next reversed group."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    Node* reverse(Node* head, int k) {
        if (!head) return nullptr;
        Node *curr = head, *nxt = nullptr, *prev = nullptr;
        int count = 0;
        while (curr && count < k) {
            nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
            count++;
        }
        if (nxt) head->next = reverse(nxt, k);
        return prev;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public static Node reverse(Node head, int k) {
        if (head == null) return null;
        Node curr = head, nxt = null, prev = null;
        int count = 0;
        while (curr != null && count < k) {
            nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
            count++;
        }
        if (nxt != null) head.next = reverse(nxt, k);
        return prev;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def reverse(self, head: Node, k: int) -> Node:
        if not head: return None
        curr, nxt, prev = head, None, None
        count = 0
        while curr and count < k:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
            count += 1
        if nxt: head.next = self.reverse(nxt, k)
        return prev""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function reverseKGroup(head: ListNode | null, k: number): ListNode | null {
    if (!head) return null;
    let curr = head, nxt: ListNode | null = null, prev: ListNode | null = null, count = 0;
    while (curr && count < k) {
        nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
        count++;
    }
    if (nxt) head.next = reverseKGroup(nxt, k);
    return prev;
}"""
    )
]

# 20288: Middle
LL_SOLUTIONS[20288] = [
    make_app("20288-optimal", "1. Optimal Approach (Slow and Fast Pointers)", "Optimal Approach", "OPTIMAL", "Floyd's Halving Pointers",
        "Advance slow pointer by 1 and fast pointer by 2. When fast reaches the end, slow is at the middle.",
        ["1. slow = head, fast = head.", "2. While fast != null and fast->next != null: slow = slow->next, fast = fast->next->next.", "3. Return slow->data."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    int getMiddle(Node* head) {
        Node *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
        }
        return slow->data;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public int getMiddle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow.data;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def getMiddle(self, head: Node) -> int:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow.data""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function getMiddle(head: ListNode | null): number {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow!.next;
        fast = fast.next.next;
    }
    return slow ? slow.val : -1;
}"""
    )
]

# 20289: Remove Nth from End
LL_SOLUTIONS[20289] = [
    make_app("20289-optimal", "1. Optimal Approach (Two Pointers with N-Gap)", "Optimal Approach", "OPTIMAL", "Fixed Distance Pointers",
        "Advance fast pointer by n steps. Then advance slow and fast together until fast reaches end. slow->next is the node to delete.",
        ["1. Create dummy pointing to head.", "2. fast = dummy, slow = dummy.", "3. Advance fast n + 1 steps.", "4. Move slow and fast together. Bypass slow->next = slow->next->next."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    Node* removeNthFromEnd(Node* head, int n) {
        Node dummy(0);
        dummy.next = head;
        Node *fast = &dummy, *slow = &dummy;
        for (int i = 0; i <= n; i++) fast = fast->next;
        while (fast) {
            fast = fast->next;
            slow = slow->next;
        }
        slow->next = slow->next->next;
        return dummy.next;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public Node removeNthFromEnd(Node head, int n) {
        Node dummy = new Node(0);
        dummy.next = head;
        Node fast = dummy, slow = dummy;
        for (int i = 0; i <= n; i++) fast = fast.next;
        while (fast != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def removeNthFromEnd(self, head: Node, n: int) -> Node:
        dummy = Node(0)
        dummy.next = head
        fast = slow = dummy
        for _ in range(n + 1): fast = fast.next
        while fast:
            fast = fast.next
            slow = slow.next
        slow.next = slow.next.next
        return dummy.next""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
    const dummy = new ListNode(0);
    dummy.next = head;
    let fast: ListNode | null = dummy, slow: ListNode | null = dummy;
    for (let i = 0; i <= n; i++) fast = fast!.next;
    while (fast) {
        fast = fast.next;
        slow = slow!.next;
    }
    slow!.next = slow!.next!.next;
    return dummy.next;
}"""
    )
]

# 20290: Check Palindrome
LL_SOLUTIONS[20290] = [
    make_app("20290-optimal", "1. Optimal Approach (Find Middle and Reverse Second Half)", "Optimal Approach", "OPTIMAL", "In-Place Halved Comparison",
        "Find the middle using slow/fast pointers. Reverse the second half in-place. Compare first and second halves.",
        ["1. Find middle node.", "2. Reverse second half starting at slow->next.", "3. Compare values of first and second half.", "4. Return true if identical."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
    Node* reverse(Node* head) {
        Node *prev = nullptr, *curr = head;
        while (curr) {
            Node* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
public:
    bool isPalindrome(Node *head) {
        if (!head || !head->next) return true;
        Node *slow = head, *fast = head;
        while (fast->next && fast->next->next) {
            slow = slow->next;
            fast = fast->next->next;
        }
        Node* second = reverse(slow->next);
        Node* first = head;
        while (second) {
            if (first->data != second->data) return false;
            first = first->next;
            second = second->next;
        }
        return true;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    private static Node reverse(Node head) {
        Node prev = null, curr = head;
        while (curr != null) {
            Node nxt = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
    public boolean isPalindrome(Node head) {
        if (head == null || head.next == null) return true;
        Node slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node second = reverse(slow.next);
        Node first = head;
        while (second != null) {
            if (first.data != second.data) return false;
            first = first.next;
            second = second.next;
        }
        return true;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def isPalindrome(self, head: Node) -> bool:
        if not head or not head.next: return True
        slow, fast = head, head
        while fast.next and fast.next.next:
            slow = slow.next; fast = fast.next.next
        prev, curr = None, slow.next
        while curr:
            nxt = curr.next; curr.next = prev; prev = curr; curr = nxt
        first, second = head, prev
        while second:
            if first.data != second.data: return False
            first = first.next; second = second.next
        return True""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function isPalindrome(head: ListNode | null): boolean {
    if (!head || !head.next) return true;
    let slow = head, fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next!;
        fast = fast.next.next;
    }
    let prev: ListNode | null = null, curr = slow.next;
    while (curr) {
        const nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    let p1: ListNode | null = head, p2 = prev;
    while (p2) {
        if (p1!.val !== p2.val) return false;
        p1 = p1!.next;
        p2 = p2.next;
    }
    return true;
}"""
    )
]

# 20291: Detect Cycle
LL_SOLUTIONS[20291] = [
    make_app("20291-optimal", "1. Optimal Approach (Floyd's Tortoise and Hare)", "Optimal Approach", "OPTIMAL", "Two Pointer Cycle Detection",
        "Advance slow pointer by 1 and fast by 2. If they meet, a cycle exists. If fast reaches nullptr, no cycle exists.",
        ["1. slow = head, fast = head.", "2. While fast != null and fast->next != null: slow = slow->next, fast = fast->next->next.", "3. If slow == fast return true.", "4. Return false."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    bool detectLoop(Node* head) {
        Node *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) return true;
        }
        return false;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public static boolean detectLoop(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def detectLoop(self, head: Node) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next; fast = fast.next.next
            if slow == fast: return True
        return False""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function detectLoop(head: ListNode | null): boolean {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow!.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}"""
    )
]

# 20292: Length of Loop
LL_SOLUTIONS[20292] = [
    make_app("20292-optimal", "1. Optimal Approach (Cycle Detection & Node Count)", "Optimal Approach", "OPTIMAL", "Loop Node Counting",
        "Detect meeting point of slow and fast pointers. Keep one pointer fixed and count steps until meeting it again.",
        ["1. Find cycle meeting point using Floyd's algorithm.", "2. If no cycle, return 0.", "3. From meeting point, count nodes until returning to meeting point. Return count."],
        "O(N)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    int countNodesinLoop(Node *head) {
        Node *slow = head, *fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) {
                int count = 1;
                Node* curr = slow->next;
                while (curr != slow) { count++; curr = curr->next; }
                return count;
            }
        }
        return 0;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public int countNodesinLoop(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                int count = 1;
                Node curr = slow.next;
                while (curr != slow) { count++; curr = curr.next; }
                return count;
            }
        }
        return 0;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def countNodesinLoop(self, head: Node) -> int:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next; fast = fast.next.next
            if slow == fast:
                count, curr = 1, slow.next
                while curr != slow:
                    count += 1; curr = curr.next
                return count
        return 0""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function countNodesinLoop(head: ListNode | null): number {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow!.next;
        fast = fast.next.next;
        if (slow === fast) {
            let count = 1, curr = slow!.next;
            while (curr !== slow) { count++; curr = curr!.next; }
            return count;
        }
    }
    return 0;
}"""
    )
]

# 20293: Intersection of Y Shaped
LL_SOLUTIONS[20293] = [
    make_app("20293-optimal", "1. Optimal Approach (Two Pointers Head Swap)", "Optimal Approach", "OPTIMAL", "Length Equalization by Switching Heads",
        "Traverse pointer a along list1 and pointer b along list2. When a pointer reaches the end, redirect to the other list's head.",
        ["1. a = head1, b = head2.", "2. While a != b: a = (a ? a->next : head2), b = (b ? b->next : head1).", "3. Return a ? a->data : -1."],
        "O(N + M)", "O(1)",
        """struct Node { int data; Node* next; Node(int x): data(x), next(nullptr) {} };
class Solution {
public:
    int intersectPoint(Node* head1, Node* head2) {
        Node *a = head1, *b = head2;
        while (a != b) {
            a = a ? a->next : head2;
            b = b ? b->next : head1;
        }
        return a ? a->data : -1;
    }
};""",
        """class Node { int data; Node next; Node(int d) { data = d; next = null; } }
public class Solution {
    public int intersectPoint(Node head1, Node head2) {
        Node a = head1, b = head2;
        while (a != b) {
            a = a == null ? head2 : a.next;
            b = b == null ? head1 : b.next;
        }
        return a == null ? -1 : a.data;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
class Solution:
    def intersectPoint(self, head1: Node, head2: Node) -> int:
        a, b = head1, head2
        while a != b:
            a = a.next if a else head2
            b = b.next if b else head1
        return a.data if a else -1""",
        """class ListNode { val: number; next: ListNode | null = null; constructor(v: number) { this.val = v; } }
function intersectPoint(head1: ListNode | null, head2: ListNode | null): number {
    let a = head1, b = head2;
    while (a !== b) {
        a = a ? a.next : head2;
        b = b ? b.next : head1;
    }
    return a ? a.val : -1;
}"""
    )
]

# 20298: Browser History
LL_SOLUTIONS[20298] = [
    make_app("20298-optimal", "1. Optimal Approach (Doubly Linked List / Dynamic Vector)", "Optimal Approach", "OPTIMAL", "Bidirectional History Traversal",
        "Use doubly linked list or vector with current index pointer. Visit clears forward history.",
        ["1. visit(url): truncate forward history, append url, advance index.", "2. back(steps): move index backwards up to 0.", "3. forward(steps): move index forwards up to size - 1."],
        "O(steps) or O(1)", "O(N)",
        """#include <string>
#include <vector>
#include <algorithm>
using namespace std;
class BrowserHistory {
    vector<string> history;
    int curr = 0;
public:
    BrowserHistory(string homepage) {
        history.push_back(homepage);
    }
    void visit(string url) {
        history.resize(curr + 1);
        history.push_back(url);
        curr++;
    }
    string back(int steps) {
        curr = max(0, curr - steps);
        return history[curr];
    }
    string forward(int steps) {
        curr = min((int)history.size() - 1, curr + steps);
        return history[curr];
    }
};""",
        """import java.util.*;
public class BrowserHistory {
    private List<String> history = new ArrayList<>();
    private int curr = 0;
    public BrowserHistory(String homepage) {
        history.add(homepage);
    }
    public void visit(String url) {
        while (history.size() > curr + 1) history.remove(history.size() - 1);
        history.add(url);
        curr++;
    }
    public String back(int steps) {
        curr = Math.max(0, curr - steps);
        return history.get(curr);
    }
    public String forward(int steps) {
        curr = Math.min(history.size() - 1, curr + steps);
        return history.get(curr);
    }
}""",
        """class BrowserHistory:
    def __init__(self, homepage: str):
        self.history = [homepage]
        self.curr = 0
    def visit(self, url: str) -> None:
        self.history = self.history[:self.curr + 1]
        self.history.append(url)
        self.curr += 1
    def back(self, steps: int) -> str:
        self.curr = max(0, self.curr - steps)
        return self.history[self.curr]
    def forward(self, steps: int) -> str:
        self.curr = min(len(self.history) - 1, self.curr + steps)
        return self.history[self.curr]""",
        """class BrowserHistory {
    private history: string[];
    private curr = 0;
    constructor(homepage: string) {
        this.history = [homepage];
    }
    visit(url: string): void {
        this.history = this.history.slice(0, this.curr + 1);
        this.history.push(url);
        this.curr++;
    }
    back(steps: number): string {
        this.curr = Math.max(0, this.curr - steps);
        return this.history[this.curr];
    }
    forward(steps: number): string {
        this.curr = Math.min(this.history.length - 1, this.curr + steps);
        return this.history[this.curr];
    }
}"""
    )
]

# 20299: Twitter
LL_SOLUTIONS[20299] = [
    make_app("20299-optimal", "1. Optimal Approach (Hash Map and Priority Queue Feed)", "Optimal Approach", "OPTIMAL", "Multi-Way Merge News Feed",
        "Store followee graph and user tweet history. Feed is 10 most recent tweets merged across followees.",
        ["1. postTweet: append {time, tweetId} to user's list.", "2. getNewsFeed: merge tweet lists of user and followees to return 10 newest.", "3. follow/unfollow updates followee set."],
        "O(Followees * log(Followees))", "O(Users + Tweets)",
        """#include <vector>
#include <unordered_map>
#include <unordered_set>
#include <queue>
using namespace std;
class Twitter {
    int timestamp = 0;
    unordered_map<int, vector<pair<int, int>>> tweets;
    unordered_map<int, unordered_set<int>> following;
public:
    Twitter() {}
    void postTweet(int userId, int tweetId) {
        tweets[userId].push_back({timestamp++, tweetId});
    }
    vector<int> getNewsFeed(int userId) {
        priority_queue<pair<int, int>> pq;
        following[userId].insert(userId);
        for (int f : following[userId]) {
            for (auto& t : tweets[f]) pq.push(t);
        }
        vector<int> feed;
        while (!pq.empty() && feed.size() < 10) {
            feed.push_back(pq.top().second);
            pq.pop();
        }
        return feed;
    }
    void follow(int followerId, int followeeId) {
        following[followerId].insert(followeeId);
    }
    void unfollow(int followerId, int followeeId) {
        if (followerId != followeeId) following[followerId].erase(followeeId);
    }
};""",
        """import java.util.*;
public class Twitter {
    private int timestamp = 0;
    private Map<Integer, List<int[]>> tweets = new HashMap<>();
    private Map<Integer, Set<Integer>> following = new HashMap<>();
    public void postTweet(int userId, int tweetId) {
        tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[]{timestamp++, tweetId});
    }
    public List<Integer> getNewsFeed(int userId) {
        following.computeIfAbsent(userId, k -> new HashSet<>()).add(userId);
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[0] - a[0]);
        for (int f : following.get(userId)) {
            if (tweets.containsKey(f)) {
                for (int[] t : tweets.get(f)) pq.add(t);
            }
        }
        List<Integer> feed = new ArrayList<>();
        while (!pq.isEmpty() && feed.size() < 10) feed.add(pq.poll()[1]);
        return feed;
    }
    public void follow(int followerId, int followeeId) {
        following.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId);
    }
    public void unfollow(int followerId, int followeeId) {
        if (following.containsKey(followerId) && followerId != followeeId) {
            following.get(followerId).remove(followeeId);
        }
    }
}""",
        """class Twitter:
    def __init__(self):
        from collections import defaultdict
        self.time = 0
        self.tweets = defaultdict(list)
        self.following = defaultdict(set)
    def postTweet(self, userId: int, tweetId: int) -> None:
        self.tweets[userId].append((self.time, tweetId))
        self.time += 1
    def getNewsFeed(self, userId: int) -> list[int]:
        import heapq
        users = self.following[userId] | {userId}
        all_tweets = []
        for u in users:
            all_tweets.extend(self.tweets[u])
        return [t[1] for t in heapq.nlargest(10, all_tweets, key=lambda x: x[0])]
    def follow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].add(followeeId)
    def unfollow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].discard(followeeId)""",
        """class Twitter {
    private time = 0;
    private tweets = new Map<number, [number, number][]>();
    private following = new Map<number, Set<number>>();
    postTweet(userId: number, tweetId: number): void {
        if (!this.tweets.has(userId)) this.tweets.set(userId, []);
        this.tweets.get(userId)!.push([this.time++, tweetId]);
    }
    getNewsFeed(userId: number): number[] {
        const users = new Set(this.following.get(userId) || []);
        users.add(userId);
        const all: [number, number][] = [];
        for (const u of users) {
            if (this.tweets.has(u)) all.push(...this.tweets.get(u)!);
        }
        all.sort((a, b) => b[0] - a[0]);
        return all.slice(0, 10).map(t => t[1]);
    }
    follow(followerId: number, followeeId: number): void {
        if (!this.following.has(followerId)) this.following.set(followerId, new Set());
        this.following.get(followerId)!.add(followeeId);
    }
    unfollow(followerId: number, followeeId: number): void {
        if (this.following.has(followerId)) this.following.get(followerId)!.delete(followeeId);
    }
}"""
    )
]

# 20302: Flattening
LL_SOLUTIONS[20302] = [
    make_app("20302-optimal", "1. Optimal Approach (Merge Two Sorted Lists on Bottom Pointers)", "Optimal Approach", "OPTIMAL", "Bottom Pointer Merge Sort",
        "Recursively flatten root->next. Merge current vertical list and flattened next list using merge algorithm on bottom pointers.",
        ["1. If root == null or root->next == null return root.", "2. root->next = flatten(root->next).", "3. root = mergeTwoLists(root, root->next).", "4. Return root."],
        "O(N * M)", "O(1)",
        """struct Node { int data; Node *next, *bottom; Node(int x): data(x), next(nullptr), bottom(nullptr) {} };
class Solution {
    Node* merge(Node* a, Node* b) {
        if (!a) return b;
        if (!b) return a;
        Node* res;
        if (a->data < b->data) {
            res = a;
            res->bottom = merge(a->bottom, b);
        } else {
            res = b;
            res->bottom = merge(a, b->bottom);
        }
        res->next = nullptr;
        return res;
    }
public:
    Node *flatten(Node *root) {
        if (!root || !root->next) return root;
        root->next = flatten(root->next);
        root = merge(root, root->next);
        return root;
    }
};""",
        """class Node { int data; Node next, bottom; Node(int d) { data = d; next = bottom = null; } }
public class Solution {
    private static Node merge(Node a, Node b) {
        if (a == null) return b;
        if (b == null) return a;
        Node res;
        if (a.data < b.data) {
            res = a;
            res.bottom = merge(a.bottom, b);
        } else {
            res = b;
            res.bottom = merge(a, b.bottom);
        }
        res.next = null;
        return res;
    }
    public Node flatten(Node root) {
        if (root == null || root.next == null) return root;
        root.next = flatten(root.next);
        root = merge(root, root.next);
        return root;
    }
}""",
        """class Node:
    def __init__(self, data):
        self.data = data
        self.next = self.bottom = None
class Solution:
    def merge(self, a, b):
        if not a: return b
        if not b: return a
        if a.data < b.data:
            res = a; res.bottom = self.merge(a.bottom, b)
        else:
            res = b; res.bottom = self.merge(a, b.bottom)
        res.next = None
        return res
    def flatten(self, root: Node) -> Node:
        if not root or not root.next: return root
        root.next = self.flatten(root.next)
        return self.merge(root, root.next)""",
        """class BNode { val: number; next: BNode | null = null; bottom: BNode | null = null; constructor(v: number) { this.val = v; } }
function flatten(root: BNode | null): BNode | null {
    const merge = (a: BNode | null, b: BNode | null): BNode | null => {
        if (!a) return b;
        if (!b) return a;
        let res: BNode;
        if (a.val < b.val) { res = a; res.bottom = merge(a.bottom, b); }
        else { res = b; res.bottom = merge(a, b.bottom); }
        res.next = null;
        return res;
    };
    if (!root || !root.next) return root;
    root.next = flatten(root.next);
    return merge(root, root.next);
}"""
    )
]

# 20303: Clone with Random Pointer
LL_SOLUTIONS[20303] = [
    make_app("20303-optimal", "1. Optimal Approach (Interleaved Node Copying)", "Optimal Approach", "OPTIMAL", "In-Place Interleaved Clones",
        "Create copy of each node and insert it next to original (curr->next = copy). Copy random pointers, then separate original and copied lists.",
        ["1. Create copy nodes: curr->next = Node(curr->data), copy->next = nextOriginal.", "2. Set random pointers: copy->random = curr->random ? curr->random->next : null.", "3. Separate lists."],
        "O(N)", "O(1)",
        """struct Node { int val; Node* next; Node* random; Node(int _val): val(_val), next(nullptr), random(nullptr) {} };
class Solution {
public:
    Node* copyRandomList(Node* head) {
        if (!head) return nullptr;
        Node* curr = head;
        while (curr) {
            Node* copy = new Node(curr->val);
            copy->next = curr->next;
            curr->next = copy;
            curr = copy->next;
        }
        curr = head;
        while (curr) {
            if (curr->random) curr->next->random = curr->random->next;
            curr = curr->next->next;
        }
        curr = head;
        Node* dummy = new Node(0);
        Node* copyCurr = dummy;
        while (curr) {
            copyCurr->next = curr->next;
            copyCurr = copyCurr->next;
            curr->next = curr->next->next;
            curr = curr->next;
        }
        return dummy->next;
    }
};""",
        """class Node { int val; Node next, random; Node(int v) { val = v; next = random = null; } }
public class Solution {
    public Node copyRandomList(Node head) {
        if (head == null) return null;
        Node curr = head;
        while (curr != null) {
            Node copy = new Node(curr.val);
            copy.next = curr.next;
            curr.next = copy;
            curr = copy.next;
        }
        curr = head;
        while (curr != null) {
            if (curr.random != null) curr.next.random = curr.random.next;
            curr = curr.next.next;
        }
        curr = head;
        Node dummy = new Node(0), copyCurr = dummy;
        while (curr != null) {
            copyCurr.next = curr.next;
            copyCurr = copyCurr.next;
            curr.next = curr.next.next;
            curr = curr.next;
        }
        return dummy.next;
    }
}""",
        """class Node:
    def __init__(self, val: int, next: 'Node' = None, random: 'Node' = None):
        self.val = val; self.next = next; self.random = random
class Solution:
    def copyRandomList(self, head: 'Node') -> 'Node':
        if not head: return None
        curr = head
        while curr:
            copy = Node(curr.val, curr.next)
            curr.next = copy
            curr = copy.next
        curr = head
        while curr:
            if curr.random: curr.next.random = curr.random.next
            curr = curr.next.next
        curr, dummy = head, Node(0)
        copy_curr = dummy
        while curr:
            copy_curr.next = curr.next
            copy_curr = copy_curr.next
            curr.next = curr.next.next
            curr = curr.next
        return dummy.next""",
        """class RNode { val: number; next: RNode | null = null; random: RNode | null = null; constructor(v: number) { this.val = v; } }
function copyRandomList(head: RNode | null): RNode | null {
    if (!head) return null;
    let curr: RNode | null = head;
    while (curr) {
        const copy = new RNode(curr.val);
        copy.next = curr.next;
        curr.next = copy;
        curr = copy.next;
    }
    curr = head;
    while (curr) {
        if (curr.random) curr.next!.random = curr.random.next;
        curr = curr.next!.next;
    }
    curr = head;
    const dummy = new RNode(0);
    let copyCurr = dummy;
    while (curr) {
        copyCurr.next = curr.next;
        copyCurr = copyCurr.next!;
        curr.next = curr.next!.next;
        curr = curr.next;
    }
    return dummy.next;
}"""
    )
]

print(f"Loaded {len(LL_SOLUTIONS)} Linked List solutions!")
