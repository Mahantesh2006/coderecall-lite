import { StriverProblemData } from '../striverSolutionsLibrary';

export const STACKS_QUEUES_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'implement-stack-using-array': {
    step: 'Step 9.1',
    statement: 'Implement a Stack data structure using an array with operations: `push(x)`, `pop()`, `top()`, `isEmpty()`, and `isFull()`.',
    examples: [
      { input: 'push(2), push(3), pop(), push(4), pop()', output: '3, 4' }
    ],
    constraints: ['Capacity <= 10^5'],
    optimalSolution: {
      title: 'Fixed Array Stack Implementation with Pointer',
      intuition: 'Maintain a `top` integer index initialized to -1. `push` increments `top` and stores element. `pop` reads and decrements `top`.',
      steps: [
        '1. push(x): if top >= capacity - 1 throw Overflow, else arr[++top] = x.',
        '2. pop(): if top == -1 throw Underflow, else return arr[top--].',
        '3. top(): return arr[top].',
        '4. isEmpty(): return top == -1.'
      ],
      timeComplexity: 'O(1) for all operations',
      spaceComplexity: 'O(Capacity)',
      code: {
        cpp: `class ArrayStack {
private:
    int topIndex;
    int capacity;
    int* arr;
public:
    ArrayStack(int cap = 1000) {
        capacity = cap;
        arr = new int[capacity];
        topIndex = -1;
    }
    void push(int x) {
        if (topIndex < capacity - 1) arr[++topIndex] = x;
    }
    int pop() {
        if (topIndex >= 0) return arr[topIndex--];
        return -1;
    }
    int top() {
        if (topIndex >= 0) return arr[topIndex];
        return -1;
    }
    bool isEmpty() { return topIndex == -1; }
};`,
        java: `public class ArrayStack {
    private int topIndex;
    private int capacity;
    private int[] arr;

    public ArrayStack(int cap) {
        capacity = cap;
        arr = new int[capacity];
        topIndex = -1;
    }
    public void push(int x) {
        if (topIndex < capacity - 1) arr[++topIndex] = x;
    }
    public int pop() {
        if (topIndex >= 0) return arr[topIndex--];
        return -1;
    }
    public int top() {
        if (topIndex >= 0) return arr[topIndex];
        return -1;
    }
    public boolean isEmpty() { return topIndex == -1; }
}`,
        python: `class ArrayStack:
    def __init__(self, capacity: int = 1000):
        self.capacity = capacity
        self.arr = [0] * capacity
        self.top_index = -1

    def push(self, x: int) -> None:
        if self.top_index < self.capacity - 1:
            self.top_index += 1
            self.arr[self.top_index] = x

    def pop(self) -> int:
        if self.top_index >= 0:
            val = self.arr[self.top_index]
            self.top_index -= 1
            return val
        return -1

    def top(self) -> int:
        return self.arr[self.top_index] if self.top_index >= 0 else -1

    def is_empty(self) -> bool:
        return self.top_index == -1`,
        typescript: `class ArrayStack {
    private topIndex: number = -1;
    private arr: number[];
    constructor(private capacity: number = 1000) {
        this.arr = new Array(capacity);
    }
    push(x: number): void {
        if (this.topIndex < this.capacity - 1) this.arr[++this.topIndex] = x;
    }
    pop(): number {
        if (this.topIndex >= 0) return this.arr[this.topIndex--];
        return -1;
    }
    top(): number {
        if (this.topIndex >= 0) return this.arr[this.topIndex];
        return -1;
    }
    isEmpty(): boolean { return this.topIndex === -1; }
}`
      }
    }
  },

  'implement-queue-using-array': {
    step: 'Step 9.1',
    statement: 'Implement a FIFO Queue using an array with operations: `push(x)` / `enqueue`, `pop()` / `dequeue`, `front()`, and `isEmpty()`.',
    examples: [
      { input: 'push(2), push(3), pop(), push(4), pop()', output: '2, 3' }
    ],
    constraints: ['Capacity <= 10^5'],
    optimalSolution: {
      title: 'Circular Array Queue',
      intuition: 'Maintain `front` and `rear` pointers modulo capacity to prevent memory drift upon repeated enqueue and dequeue operations.',
      steps: [
        '1. push(x): if count == capacity return Overflow, else arr[rear] = x, rear = (rear + 1) % cap, count++.',
        '2. pop(): if count == 0 return -1, else val = arr[front], front = (front + 1) % cap, count--, return val.'
      ],
      timeComplexity: 'O(1) for all operations',
      spaceComplexity: 'O(Capacity)',
      code: {
        cpp: `class ArrayQueue {
private:
    int frontIdx, rearIdx, count, capacity;
    int* arr;
public:
    ArrayQueue(int cap = 1000) {
        capacity = cap;
        arr = new int[capacity];
        frontIdx = 0; rearIdx = 0; count = 0;
    }
    void push(int x) {
        if (count < capacity) {
            arr[rearIdx] = x;
            rearIdx = (rearIdx + 1) % capacity;
            count++;
        }
    }
    int pop() {
        if (count == 0) return -1;
        int val = arr[frontIdx];
        frontIdx = (frontIdx + 1) % capacity;
        count--;
        return val;
    }
    int front() { return count == 0 ? -1 : arr[frontIdx]; }
    bool isEmpty() { return count == 0; }
};`,
        java: `public class ArrayQueue {
    private int frontIdx = 0, rearIdx = 0, count = 0, capacity;
    private int[] arr;
    public ArrayQueue(int cap) {
        capacity = cap;
        arr = new int[capacity];
    }
    public void push(int x) {
        if (count < capacity) {
            arr[rearIdx] = x;
            rearIdx = (rearIdx + 1) % capacity;
            count++;
        }
    }
    public int pop() {
        if (count == 0) return -1;
        int val = arr[frontIdx];
        frontIdx = (frontIdx + 1) % capacity;
        count--;
        return val;
    }
    public int front() { return count == 0 ? -1 : arr[frontIdx]; }
    public boolean isEmpty() { return count == 0; }
}`,
        python: `class ArrayQueue:
    def __init__(self, capacity: int = 1000):
        self.capacity = capacity
        self.arr = [0] * capacity
        self.front_idx = 0
        self.rear_idx = 0
        self.count = 0

    def push(self, x: int) -> None:
        if self.count < self.capacity:
            self.arr[self.rear_idx] = x
            self.rear_idx = (self.rear_idx + 1) % self.capacity
            self.count += 1

    def pop(self) -> int:
        if self.count == 0:
            return -1
        val = self.arr[self.front_idx]
        self.front_idx = (self.front_idx + 1) % self.capacity
        self.count -= 1
        return val`,
        typescript: `class ArrayQueue {
    private frontIdx = 0;
    private rearIdx = 0;
    private count = 0;
    private arr: number[];
    constructor(private capacity: number = 1000) {
        this.arr = new Array(capacity);
    }
    push(x: number): void {
        if (this.count < this.capacity) {
            this.arr[this.rearIdx] = x;
            this.rearIdx = (this.rearIdx + 1) % this.capacity;
            this.count++;
        }
    }
    pop(): number {
        if (this.count === 0) return -1;
        const val = this.arr[this.frontIdx];
        this.frontIdx = (this.frontIdx + 1) % this.capacity;
        this.count--;
        return val;
    }
}`
      }
    }
  },

  'infix-to-postfix': {
    step: 'Step 9.2',
    statement: 'Given an infix expression `s` containing operands and operators (+, -, *, /, ^, (, )), convert it to its postfix expression equivalent.',
    examples: [
      { input: 's = "a+b*(c^d-e)^(f+g*h)-i"', output: '"abcd^e-fgh*+^*+i-"' },
      { input: 's = "(p+q)*(m-n)"', output: '"pq+mn-*"' }
    ],
    constraints: ['1 <= s.length <= 10^5'],
    optimalSolution: {
      title: 'Shunting Yard Algorithm using Operator Stack',
      intuition: 'Maintain an operator stack. If operand, append to output. If \'(\' push. If \')\' pop to output until \'(\'. If operator, pop operators with >= precedence (or > for right-associative ^) before pushing.',
      steps: [
        '1. Precedence order: ^ (3, right-assoc), *, / (2), +, - (1).',
        '2. For each char c in s:',
        '   a. If alphanumeric: output += c.',
        '   b. If \'(\': stack.push(c).',
        '   c. If \')\': pop and append until \'(\' is popped.',
        '   d. If operator: pop while stack.top() has higher/equal precedence, then stack.push(c).',
        '3. Pop remaining operators to output.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N) stack and output string',
      code: {
        cpp: `int precedence(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return -1;
}

string infixToPostfix(string s) {
    stack<char> st;
    string result = "";
    for (char c : s) {
        if (isalnum(c)) {
            result += c;
        } else if (c == '(') {
            st.push('(');
        } else if (c == ')') {
            while (!st.empty() && st.top() != '(') {
                result += st.top();
                st.pop();
            }
            if (!st.empty()) st.pop(); // Pop '('
        } else {
            while (!st.empty() && (precedence(c) < precedence(st.top()) ||
                  (precedence(c) == precedence(st.top()) && c != '^'))) {
                result += st.top();
                st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) {
        result += st.top();
        st.pop();
    }
    return result;
}`,
        java: `import java.util.ArrayDeque;
import java.util.Deque;

public class Solution {
    private static int precedence(char c) {
        if (c == '^') return 3;
        if (c == '*' || c == '/') return 2;
        if (c == '+' || c == '-') return 1;
        return -1;
    }

    public static String infixToPostfix(String s) {
        StringBuilder result = new StringBuilder();
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (Character.isLetterOrDigit(c)) {
                result.append(c);
            } else if (c == '(') {
                st.push('(');
            } else if (c == ')') {
                while (!st.isEmpty() && st.peek() != '(') {
                    result.append(st.pop());
                }
                if (!st.isEmpty()) st.pop();
            } else {
                while (!st.isEmpty() && (precedence(c) < precedence(st.peek()) ||
                      (precedence(c) == precedence(st.peek()) && c != '^'))) {
                    result.append(st.pop());
                }
                st.push(c);
            }
        }
        while (!st.isEmpty()) result.append(st.pop());
        return result.toString();
    }
}`,
        python: `def infix_to_postfix(s: str) -> str:
    prec = {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}
    st = []
    result = []
    for c in s:
        if c.isalnum():
            result.append(c)
        elif c == '(':
            st.append(c)
        elif c == ')':
            while st and st[-1] != '(':
                result.append(st.pop())
            if st: st.pop()
        else:
            while st and st[-1] != '(' and (prec[c] < prec[st[-1]] or (prec[c] == prec[st[-1]] and c != '^')):
                result.append(st.pop())
            st.append(c)
    while st:
        result.append(st.pop())
    return "".join(result)`,
        typescript: `function infixToPostfix(s: string): string {
    const prec: Record<string, number> = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
    const st: string[] = [];
    const result: string[] = [];
    for (const c of s) {
        if (/[a-zA-Z0-9]/.test(c)) {
            result.push(c);
        } else if (c === '(') {
            st.push(c);
        } else if (c === ')') {
            while (st.length > 0 && st[st.length - 1] !== '(') {
                result.push(st.pop()!);
            }
            if (st.length > 0) st.pop();
        } else {
            while (st.length > 0 && st[st.length - 1] !== '(' &&
                  ((prec[c] || 0) < (prec[st[st.length - 1]] || 0) ||
                  ((prec[c] || 0) === (prec[st[st.length - 1]] || 0) && c !== '^'))) {
                result.push(st.pop()!);
            }
            st.push(c);
        }
    }
    while (st.length > 0) result.push(st.pop()!);
    return result.join("");
}`
      }
    }
  },

  'next-greater-element-i': {
    step: 'Step 9.3',
    statement: 'The next greater element of an element `x` in an array is the first greater element that is to the right of `x` in the same array. Given `nums1` and `nums2` where `nums1` is a subset of `nums2`, find all next greater elements.',
    examples: [
      { input: 'nums1 = [4,1,2], nums2 = [1,3,4,2]', output: '[-1,3,-1]' }
    ],
    constraints: ['1 <= nums1.length <= nums2.length <= 1000'],
    optimalSolution: {
      title: 'Monotonic Decreasing Stack & Hash Map',
      intuition: 'Traverse `nums2` from right to left maintaining a monotonic decreasing stack. Pop all elements <= current. Stack top is the next greater element.',
      steps: [
        '1. Initialize stack st and map<int, int> nextGreater.',
        '2. For i from nums2.size() - 1 down to 0:',
        '   a. While !st.empty() && st.top() <= nums2[i]: st.pop().',
        '   b. nextGreater[nums2[i]] = st.empty() ? -1 : st.top().',
        '   c. st.push(nums2[i]).',
        '3. Map answers for nums1 from nextGreater map.'
      ],
      timeComplexity: 'O(N1 + N2)',
      spaceComplexity: 'O(N2)',
      code: {
        cpp: `class Solution {
public:
    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int, int> nge;
        stack<int> st;
        for (int i = nums2.size() - 1; i >= 0; i--) {
            while (!st.empty() && st.top() <= nums2[i]) {
                st.pop();
            }
            nge[nums2[i]] = st.empty() ? -1 : st.top();
            st.push(nums2[i]);
        }
        vector<int> ans;
        for (int x : nums1) ans.push_back(nge[x]);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[] nextGreaterElement(int[] nums1, int[] nums2) {
        Map<Integer, Integer> map = new HashMap<>();
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = nums2.length - 1; i >= 0; i--) {
            while (!st.isEmpty() && st.peek() <= nums2[i]) {
                st.pop();
            }
            map.put(nums2[i], st.isEmpty() ? -1 : st.peek());
            st.push(nums2[i]);
        }
        int[] ans = new int[nums1.length];
        for (int i = 0; i < nums1.length; i++) ans[i] = map.get(nums1[i]);
        return ans;
    }
}`,
        python: `class Solution:
    def nextGreaterElement(self, nums1: list[int], nums2: list[int]) -> list[int]:
        nge = {}
        st = []
        for x in reversed(nums2):
            while st and st[-1] <= x:
                st.pop()
            nge[x] = st[-1] if st else -1
            st.append(x)
        return [nge[x] for x in nums1]`,
        typescript: `function nextGreaterElement(nums1: number[], nums2: number[]): number[] {
    const map = new Map<number, number>();
    const st: number[] = [];
    for (let i = nums2.length - 1; i >= 0; i--) {
        while (st.length > 0 && st[st.length - 1] <= nums2[i]) {
            st.pop();
        }
        map.set(nums2[i], st.length === 0 ? -1 : st[st.length - 1]);
        st.push(nums2[i]);
    }
    return nums1.map(x => map.get(x) ?? -1);
}`
      }
    }
  },

  'next-greater-element-ii': {
    step: 'Step 9.3',
    statement: 'Given a circular integer array `nums`, return the next greater number for every element. Search circularly (wrap around to start).',
    examples: [
      { input: 'nums = [1,2,1]', output: '[2,-1,2]' },
      { input: 'nums = [1,2,3,4,3]', output: '[2,3,4,-1,4]' }
    ],
    constraints: ['1 <= nums.length <= 10^4'],
    optimalSolution: {
      title: 'Hypothetical Double-Array Traversal with Monotonic Stack',
      intuition: 'Iterate from `2*N - 1` down to 0, using modulo `i % N` to simulate doubling the array circularly.',
      steps: [
        '1. Loop i from 2*N - 1 down to 0.',
        '2. While !st.empty() && st.top() <= nums[i % n]: st.pop().',
        '3. If i < n: ans[i] = st.empty() ? -1 : st.top().',
        '4. st.push(nums[i % n]).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    vector<int> nextGreaterElements(vector<int>& nums) {
        int n = nums.size();
        vector<int> nge(n, -1);
        stack<int> st;
        for (int i = 2 * n - 1; i >= 0; i--) {
            while (!st.empty() && st.top() <= nums[i % n]) {
                st.pop();
            }
            if (i < n) {
                nge[i] = st.empty() ? -1 : st.top();
            }
            st.push(nums[i % n]);
        }
        return nge;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] nge = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 2 * n - 1; i >= 0; i--) {
            while (!st.isEmpty() && st.peek() <= nums[i % n]) {
                st.pop();
            }
            if (i < n) {
                nge[i] = st.isEmpty() ? -1 : st.peek();
            }
            st.push(nums[i % n]);
        }
        return nge;
    }
}`,
        python: `class Solution:
    def nextGreaterElements(self, nums: list[int]) -> list[int]:
        n = len(nums)
        nge = [-1] * n
        st = []
        for i in range(2 * n - 1, -1, -1):
            while st and st[-1] <= nums[i % n]:
                st.pop()
            if i < n:
                nge[i] = st[-1] if st else -1
            st.append(nums[i % n])
        return nge`,
        typescript: `function nextGreaterElements(nums: number[]): number[] {
    const n = nums.length;
    const nge = new Array(n).fill(-1);
    const st: number[] = [];
    for (let i = 2 * n - 1; i >= 0; i--) {
        while (st.length > 0 && st[st.length - 1] <= nums[i % n]) {
            st.pop();
        }
        if (i < n) {
            nge[i] = st.length === 0 ? -1 : st[st.length - 1];
        }
        st.push(nums[i % n]);
    }
    return nge;
}`
      }
    }
  },

  'asteroid-collision': {
    step: 'Step 9.3',
    statement: 'Given an array `asteroids` representing asteroids in a row, find out the state of the asteroids after all collisions (positive = right, negative = left). Larger asteroid destroys smaller; equal sizes both destroy.',
    examples: [
      { input: 'asteroids = [5,10,-5]', output: '[5,10]', explanation: '10 and -5 collide -> 10 survives.' },
      { input: 'asteroids = [8,-8]', output: '[]', explanation: 'Both explode.' },
      { input: 'asteroids = [10,2,-5]', output: '[10]', explanation: '2 and -5 collide -> -5 survives. 10 and -5 collide -> 10 survives.' }
    ],
    constraints: ['2 <= asteroids.length <= 10^4'],
    optimalSolution: {
      title: 'Stack Simulation of Collisions',
      intuition: 'Collision only happens when stack top is moving right (> 0) and current asteroid is moving left (< 0).',
      steps: [
        '1. For each asteroid x in list:',
        '   a. While stack has top > 0 and x < 0 and top < |x|: stack.pop().',
        '   b. If top > 0 and top == |x|: stack.pop(), destroy current x (destroyed = true).',
        '   c. If top > 0 and top > |x|: current x destroyed.',
        '   d. If not destroyed: push x.',
        '2. Return stack elements in order.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    vector<int> asteroidCollision(vector<int>& asteroids) {
        vector<int> st;
        for (int a : asteroids) {
            bool destroyed = false;
            while (!st.empty() && st.back() > 0 && a < 0) {
                if (st.back() < -a) {
                    st.pop_back();
                } else if (st.back() == -a) {
                    st.pop_back();
                    destroyed = true;
                    break;
                } else {
                    destroyed = true;
                    break;
                }
            }
            if (!destroyed) st.push_back(a);
        }
        return st;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        Deque<Integer> st = new ArrayDeque<>();
        for (int a : asteroids) {
            boolean destroyed = false;
            while (!st.isEmpty() && st.peek() > 0 && a < 0) {
                if (st.peek() < -a) {
                    st.pop();
                } else if (st.peek() == -a) {
                    st.pop();
                    destroyed = true;
                    break;
                } else {
                    destroyed = true;
                    break;
                }
            }
            if (!destroyed) st.push(a);
        }
        int[] res = new int[st.size()];
        for (int i = res.length - 1; i >= 0; i--) res[i] = st.pop();
        return res;
    }
}`,
        python: `class Solution:
    def asteroidCollision(self, asteroids: list[int]) -> list[int]:
        st = []
        for a in asteroids:
            destroyed = False
            while st and st[-1] > 0 and a < 0:
                if st[-1] < -a:
                    st.pop()
                elif st[-1] == -a:
                    st.pop()
                    destroyed = True
                    break
                else:
                    destroyed = True
                    break
            if not destroyed:
                st.append(a)
        return st`,
        typescript: `function asteroidCollision(asteroids: number[]): number[] {
    const st: number[] = [];
    for (const a of asteroids) {
        let destroyed = false;
        while (st.length > 0 && st[st.length - 1] > 0 && a < 0) {
            if (st[st.length - 1] < -a) {
                st.pop();
            } else if (st[st.length - 1] === -a) {
                st.pop();
                destroyed = true;
                break;
            } else {
                destroyed = true;
                break;
            }
        }
        if (!destroyed) st.push(a);
    }
    return st;
}`
      }
    }
  },

  'sum-of-subarray-minimums': {
    step: 'Step 9.3',
    statement: 'Given an array of integers `arr`, find the sum of `min(b)`, where `b` ranges over every (contiguous) subarray of `arr`. Return result modulo `10^9 + 7`.',
    examples: [
      { input: 'arr = [3,1,2,4]', output: '17', explanation: 'Subarrays & mins: [3]->3, [1]->1, [2]->2, [4]->4, [3,1]->1, [1,2]->1, [2,4]->2, [3,1,2]->1, [1,2,4]->1, [3,1,2,4]->1. Sum = 17.' }
    ],
    constraints: ['1 <= arr.length <= 3 * 10^4', '1 <= arr[i] <= 3 * 10^4'],
    optimalSolution: {
      title: 'Previous Less & Next Less Element Counting (Monotonic Stack)',
      intuition: 'Each element arr[i] acts as the minimum for `left[i] * right[i]` subarrays, where `left[i]` is distance to Previous Less Element and `right[i]` is distance to Next Less Element.',
      steps: [
        '1. Compute PLE (Previous Less Element distance) for each i using monotonic stack (strictly less).',
        '2. Compute NLE (Next Less Element distance) for each i using monotonic stack (less or equal to avoid double-counting duplicates).',
        '3. Total sum = sum(arr[i] * left[i] * right[i]) % MOD.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class Solution {
public:
    int sumSubarrayMins(vector<int>& arr) {
        int n = arr.size();
        const int MOD = 1e9 + 7;
        vector<int> left(n), right(n);
        stack<int> s1, s2;

        // Previous Less Element
        for (int i = 0; i < n; i++) {
            while (!s1.empty() && arr[s1.top()] > arr[i]) s1.pop();
            left[i] = s1.empty() ? i + 1 : i - s1.top();
            s1.push(i);
        }

        // Next Less Element
        for (int i = n - 1; i >= 0; i--) {
            while (!s2.empty() && arr[s2.top()] >= arr[i]) s2.pop();
            right[i] = s2.empty() ? n - i : s2.top() - i;
            s2.push(i);
        }

        long long total = 0;
        for (int i = 0; i < n; i++) {
            long long count = (1LL * left[i] * right[i]) % MOD;
            total = (total + count * arr[i]) % MOD;
        }
        return total;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int sumSubarrayMins(int[] arr) {
        int n = arr.length;
        int MOD = 1_000_000_007;
        int[] left = new int[n], right = new int[n];
        Deque<Integer> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>();

        for (int i = 0; i < n; i++) {
            while (!s1.isEmpty() && arr[s1.peek()] > arr[i]) s1.pop();
            left[i] = s1.isEmpty() ? i + 1 : i - s1.peek();
            s1.push(i);
        }

        for (int i = n - 1; i >= 0; i--) {
            while (!s2.isEmpty() && arr[s2.peek()] >= arr[i]) s2.pop();
            right[i] = s2.isEmpty() ? n - i : s2.peek() - i;
            s2.push(i);
        }

        long total = 0;
        for (int i = 0; i < n; i++) {
            long count = (long) left[i] * right[i] % MOD;
            total = (total + count * arr[i]) % MOD;
        }
        return (int) total;
    }
}`,
        python: `class Solution:
    def sumSubarrayMins(self, arr: list[int]) -> int:
        n = len(arr)
        MOD = 10**9 + 7
        left = [0] * n
        right = [0] * n
        s1, s2 = [], []

        for i in range(n):
            while s1 and arr[s1[-1]] > arr[i]:
                s1.pop()
            left[i] = i + 1 if not s1 else i - s1[-1]
            s1.append(i)

        for i in range(n - 1, -1, -1):
            while s2 and arr[s2[-1]] >= arr[i]:
                s2.pop()
            right[i] = n - i if not s2 else s2[-1] - i
            s2.append(i)

        total = sum(left[i] * right[i] * arr[i] for i in range(n)) % MOD
        return total`,
        typescript: `function sumSubarrayMins(arr: number[]): number {
    const n = arr.length;
    const MOD = 1e9 + 7;
    const left = new Array(n);
    const right = new Array(n);
    const s1: number[] = [], s2: number[] = [];

    for (let i = 0; i < n; i++) {
        while (s1.length > 0 && arr[s1[s1.length - 1]] > arr[i]) s1.pop();
        left[i] = s1.length === 0 ? i + 1 : i - s1[s1.length - 1];
        s1.push(i);
    }

    for (let i = n - 1; i >= 0; i--) {
        while (s2.length > 0 && arr[s2[s2.length - 1]] >= arr[i]) s2.pop();
        right[i] = s2.length === 0 ? n - i : s2[s2.length - 1] - i;
        s2.push(i);
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
        const count = (left[i] * right[i]) % MOD;
        total = (total + count * arr[i]) % MOD;
    }
    return total;
}`
      }
    }
  },

  'lru-cache': {
    step: 'Step 9.4',
    statement: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with `get(key)` and `put(key, value)` in `O(1)` average time complexity.',
    examples: [
      { input: 'LRUCache(2), put(1, 1), put(2, 2), get(1), put(3, 3), get(2), put(4, 4), get(1), get(3), get(4)', output: '[null, null, null, 1, null, -1, null, -1, 3, 4]' }
    ],
    constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', '0 <= value <= 10^5'],
    optimalSolution: {
      title: 'Hash Map + Doubly Linked List',
      intuition: 'Hash map maps key -> DLL Node for O(1) lookups. Doubly linked list maintains LRU ordering: head.next is Most Recently Used, tail.prev is Least Recently Used. Removing and inserting nodes is O(1).',
      steps: [
        '1. get(key): if key in map, move node to head (MRU), return value. Else return -1.',
        '2. put(key, val): if key exists, update value and move to head. Else if size == capacity, evict tail.prev (LRU) from map & DLL, then insert new node at head.'
      ],
      timeComplexity: 'O(1) for both get and put',
      spaceComplexity: 'O(Capacity)',
      code: {
        cpp: `class LRUCache {
    struct Node {
        int key, val;
        Node *prev, *next;
        Node(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };
    int cap;
    unordered_map<int, Node*> mp;
    Node *head, *tail;

    void addNode(Node* node) {
        node->next = head->next;
        node->prev = head;
        head->next->prev = node;
        head->next = node;
    }
    void removeNode(Node* node) {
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
        if (mp.find(key) == mp.end()) return -1;
        Node* node = mp[key];
        removeNode(node);
        addNode(node);
        return node->val;
    }
    void put(int key, int value) {
        if (mp.find(key) != mp.end()) {
            Node* node = mp[key];
            node->val = value;
            removeNode(node);
            addNode(node);
        } else {
            if (mp.size() == cap) {
                Node* lru = tail->prev;
                mp.erase(lru->key);
                removeNode(lru);
                delete lru;
            }
            Node* newNode = new Node(key, value);
            addNode(newNode);
            mp[key] = newNode;
        }
    }
};`,
        java: `import java.util.*;

class LRUCache {
    class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }
    private int cap;
    private Map<Integer, Node> map = new HashMap<>();
    private Node head = new Node(-1, -1), tail = new Node(-1, -1);

    private void addNode(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }
    private void removeNode(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    public LRUCache(int capacity) {
        cap = capacity;
        head.next = tail;
        tail.prev = head;
    }
    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        removeNode(node);
        addNode(node);
        return node.val;
    }
    public void put(int key, int value) {
        if (map.containsKey(key)) {
            Node node = map.get(key);
            node.val = value;
            removeNode(node);
            addNode(node);
        } else {
            if (map.size() == cap) {
                Node lru = tail.prev;
                map.remove(lru.key);
                removeNode(lru);
            }
            Node node = new Node(key, value);
            addNode(node);
            map.put(key, node);
        }
    }
}`,
        python: `class Node:
    def __init__(self, key: int, val: int):
        self.key, self.val = key, val
        self.prev, self.next = None, None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.map = {}
        self.head = Node(-1, -1)
        self.tail = Node(-1, -1)
        self.head.next = self.tail
        self.tail.prev = self.head

    def _add(self, node: Node):
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def _remove(self, node: Node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def get(self, key: int) -> int:
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            node = self.map[key]
            node.val = value
            self._remove(node)
            self._add(node)
        else:
            if len(self.map) == self.cap:
                lru = self.tail.prev
                del self.map[lru.key]
                self._remove(lru)
            node = Node(key, value)
            self._add(node)
            self.map[key] = node`,
        typescript: `class DNode {
    prev: DNode | null = null;
    next: DNode | null = null;
    constructor(public key: number, public val: number) {}
}

class LRUCache {
    private map = new Map<number, DNode>();
    private head = new DNode(-1, -1);
    private tail = new DNode(-1, -1);

    constructor(private capacity: number) {
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    private addNode(node: DNode): void {
        node.next = this.head.next;
        node.prev = this.head;
        this.head.next!.prev = node;
        this.head.next = node;
    }
    private removeNode(node: DNode): void {
        node.prev!.next = node.next;
        node.next!.prev = node.prev;
    }
    get(key: number): number {
        if (!this.map.has(key)) return -1;
        const node = this.map.get(key)!;
        this.removeNode(node);
        this.addNode(node);
        return node.val;
    }
    put(key: number, value: number): void {
        if (this.map.has(key)) {
            const node = this.map.get(key)!;
            node.val = value;
            this.removeNode(node);
            this.addNode(node);
        } else {
            if (this.map.size === this.capacity) {
                const lru = this.tail.prev!;
                this.map.delete(lru.key);
                this.removeNode(lru);
            }
            const node = new DNode(key, value);
            this.addNode(node);
            this.map.set(key, node);
        }
    }
}`
      }
    }
  }
};
