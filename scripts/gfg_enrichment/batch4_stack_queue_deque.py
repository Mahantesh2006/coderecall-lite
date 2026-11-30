# -*- coding: utf-8 -*-
"""
Batch 4 Solutions Part 2: Stack (21), Queue (10), Deque (7)
Total: 38 problems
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

SQD_SOLUTIONS = {}

# 20304: Stack
SQD_SOLUTIONS[20304] = [
    make_app("20304-optimal", "1. Optimal Approach (Array-Based LIFO Stack)", "Optimal Approach", "OPTIMAL", "Array Stack Implementation",
        "Implement push, pop, and top using a dynamic array with top index tracker.",
        ["1. push(x): arr.push_back(x).", "2. pop(): remove top element.", "3. top(): return last element."],
        "O(1)", "O(N)",
        """#include <vector>
using namespace std;
class MyStack {
    vector<int> arr;
public:
    void push(int x) { arr.push_back(x); }
    int pop() {
        if (arr.empty()) return -1;
        int val = arr.back();
        arr.pop_back();
        return val;
    }
};""",
        """import java.util.*;
public class MyStack {
    private List<Integer> arr = new ArrayList<>();
    public void push(int x) { arr.add(x); }
    public int pop() {
        if (arr.isEmpty()) return -1;
        return arr.remove(arr.size() - 1);
    }
}""",
        """class MyStack:
    def __init__(self): self.arr = []
    def push(self, x: int) -> None: self.arr.append(x)
    def pop(self) -> int: return self.arr.pop() if self.arr else -1""",
        """class MyStack {
    private arr: number[] = [];
    push(x: number): void { this.arr.push(x); }
    pop(): number { return this.arr.length > 0 ? this.arr.pop()! : -1; }
}"""
    )
]

# 20307: Check for balanced
SQD_SOLUTIONS[20307] = [
    make_app("20307-optimal", "1. Optimal Approach (Stack Bracket Matching)", "Optimal Approach", "OPTIMAL", "Bracket LIFO Validation",
        "Push opening brackets to stack. For closing brackets, check if stack top matches counterpart.",
        ["1. Push '(', '{', '[' onto stack.", "2. For closing bracket: if stack empty or top doesn't match, return false; else pop.", "3. Return stack.empty()."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
using namespace std;
class Solution {
public:
    bool ispar(string x) {
        stack<char> st;
        for (char c : x) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.empty()) return false;
                char top = st.top();
                if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) return false;
                st.pop();
            }
        }
        return st.empty();
    }
};""",
        """import java.util.*;
public class Solution {
    public static boolean ispar(String x) {
        Stack<Character> st = new Stack<>();
        for (char c : x.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '[')) return false;
            }
        }
        return st.isEmpty();
    }
}""",
        """class Solution:
    def ispar(self, x: str) -> bool:
        st = []
        pairs = {')': '(', '}': '{', ']': '['}
        for c in x:
            if c in '({[': st.append(c)
            elif not st or st.pop() != pairs[c]: return False
        return len(st) == 0""",
        """function ispar(x: string): boolean {
    const st: string[] = [];
    const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
    for (const c of x) {
        if (c === '(' || c === '{' || c === '[') st.push(c);
        else if (st.length === 0 || st.pop() !== pairs[c]) return false;
    }
    return st.length === 0;
}"""
    )
]

# 20308: Evaluation of Postfix Expression
SQD_SOLUTIONS[20308] = [
    make_app("20308-optimal", "1. Optimal Approach (Operand Stack Evaluation)", "Optimal Approach", "OPTIMAL", "Postfix Operand Stack",
        "Push operands to stack. When operator encountered, pop top two operands, evaluate, and push result back.",
        ["1. If digit: push to stack.", "2. If operator: pop b, pop a, compute (a op b), push result.", "3. Return stack.top()."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
using namespace std;
class Solution {
public:
    int evaluatePostfix(string S) {
        stack<int> st;
        for (char c : S) {
            if (isdigit(c)) st.push(c - '0');
            else {
                int b = st.top(); st.pop();
                int a = st.top(); st.pop();
                if (c == '+') st.push(a + b);
                else if (c == '-') st.push(a - b);
                else if (c == '*') st.push(a * b);
                else if (c == '/') st.push(a / b);
            }
        }
        return st.top();
    }
};""",
        """import java.util.*;
public class Solution {
    public static int evaluatePostfix(String S) {
        Stack<Integer> st = new Stack<>();
        for (char c : S.toCharArray()) {
            if (Character.isDigit(c)) st.push(c - '0');
            else {
                int b = st.pop(), a = st.pop();
                if (c == '+') st.push(a + b);
                else if (c == '-') st.push(a - b);
                else if (c == '*') st.push(a * b);
                else if (c == '/') st.push(a / b);
            }
        }
        return st.peek();
    }
}""",
        """class Solution:
    def evaluatePostfix(self, S: str) -> int:
        st = []
        for c in S:
            if c.isdigit(): st.append(int(c))
            else:
                b, a = st.pop(), st.pop()
                if c == '+': st.append(a + b)
                elif c == '-': st.append(a - b)
                elif c == '*': st.append(a * b)
                elif c == '/': st.append(int(a / b))
        return st[-1]""",
        """function evaluatePostfix(S: string): number {
    const st: number[] = [];
    for (const c of S) {
        if (/\\d/.test(c)) st.push(parseInt(c));
        else {
            const b = st.pop()!, a = st.pop()!;
            if (c === '+') st.push(a + b);
            else if (c === '-') st.push(a - b);
            else if (c === '*') st.push(a * b);
            else if (c === '/') st.push(Math.trunc(a / b));
        }
    }
    return st[st.length - 1];
}"""
    )
]

# 20309: Infix Evaluation
SQD_SOLUTIONS[20309] = [
    make_app("20309-optimal", "1. Optimal Approach (Two Stacks Shunting-Yard)", "Optimal Approach", "OPTIMAL", "Precedence Based Stack Reduction",
        "Use operand stack and operator stack. Resolve operators of higher or equal precedence before pushing current operator.",
        ["1. Operands pushed to values stack.", "2. When operator encountered, resolve higher precedence operators on ops stack.", "3. Parentheses trigger immediate resolution until '('."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
using namespace std;
class Solution {
    int prec(char op) {
        if (op == '+' || op == '-') return 1;
        if (op == '*' || op == '/') return 2;
        return 0;
    }
    int apply(int a, int b, char op) {
        if (op == '+') return a + b;
        if (op == '-') return a - b;
        if (op == '*') return a * b;
        return a / b;
    }
public:
    int evaluateInfix(string s) {
        stack<int> vals;
        stack<char> ops;
        for (size_t i = 0; i < s.size(); i++) {
            if (s[i] == ' ') continue;
            if (isdigit(s[i])) {
                int val = 0;
                while (i < s.size() && isdigit(s[i])) val = val * 10 + (s[i++] - '0');
                i--; vals.push(val);
            } else if (s[i] == '(') ops.push('(');
            else if (s[i] == ')') {
                while (!ops.empty() && ops.top() != '(') {
                    int b = vals.top(); vals.pop();
                    int a = vals.top(); vals.pop();
                    vals.push(apply(a, b, ops.top()));
                    ops.pop();
                }
                ops.pop();
            } else {
                while (!ops.empty() && prec(ops.top()) >= prec(s[i])) {
                    int b = vals.top(); vals.pop();
                    int a = vals.top(); vals.pop();
                    vals.push(apply(a, b, ops.top()));
                    ops.pop();
                }
                ops.push(s[i]);
            }
        }
        while (!ops.empty()) {
            int b = vals.top(); vals.pop();
            int a = vals.top(); vals.pop();
            vals.push(apply(a, b, ops.top()));
            ops.pop();
        }
        return vals.top();
    }
};""",
        """import java.util.*;
public class Solution {
    private static int prec(char op) {
        if (op == '+' || op == '-') return 1;
        if (op == '*' || op == '/') return 2;
        return 0;
    }
    private static int apply(int a, int b, char op) {
        if (op == '+') return a + b;
        if (op == '-') return a - b;
        if (op == '*') return a * b;
        return a / b;
    }
    public static int evaluateInfix(String s) {
        Stack<Integer> vals = new Stack<>();
        Stack<Character> ops = new Stack<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ') continue;
            if (Character.isDigit(c)) {
                int val = 0;
                while (i < s.length() && Character.isDigit(s.charAt(i))) {
                    val = val * 10 + (s.charAt(i++) - '0');
                }
                i--; vals.push(val);
            } else if (c == '(') ops.push(c);
            else if (c == ')') {
                while (!ops.isEmpty() && ops.peek() != '(') {
                    int b = vals.pop(), a = vals.pop();
                    vals.push(apply(a, b, ops.pop()));
                }
                ops.pop();
            } else {
                while (!ops.isEmpty() && prec(ops.peek()) >= prec(c)) {
                    int b = vals.pop(), a = vals.pop();
                    vals.push(apply(a, b, ops.pop()));
                }
                ops.push(c);
            }
        }
        while (!ops.isEmpty()) {
            int b = vals.pop(), a = vals.pop();
            vals.push(apply(a, b, ops.pop()));
        }
        return vals.peek();
    }
}""",
        """class Solution:
    def evaluateInfix(self, s: str) -> int:
        def prec(op):
            return 1 if op in '+-' else (2 if op in '*/' else 0)
        def apply(a, b, op):
            if op == '+': return a + b
            if op == '-': return a - b
            if op == '*': return a * b
            return int(a / b)
        vals, ops = [], []
        i = 0
        while i < len(s):
            if s[i] == ' ': i += 1; continue
            if s[i].isdigit():
                val = 0
                while i < len(s) and s[i].isdigit():
                    val = val * 10 + int(s[i]); i += 1
                vals.append(val); continue
            elif s[i] == '(': ops.append('(')
            elif s[i] == ')':
                while ops and ops[-1] != '(':
                    b, a = vals.pop(), vals.pop()
                    vals.append(apply(a, b, ops.pop()))
                ops.pop()
            else:
                while ops and prec(ops[-1]) >= prec(s[i]):
                    b, a = vals.pop(), vals.pop()
                    vals.append(apply(a, b, ops.pop()))
                ops.append(s[i])
            i += 1
        while ops:
            b, a = vals.pop(), vals.pop()
            vals.append(apply(a, b, ops.pop()))
        return vals[-1]""",
        """function evaluateInfix(s: string): number {
    const prec = (op: string) => op === '+' || op === '-' ? 1 : (op === '*' || op === '/' ? 2 : 0);
    const apply = (a: number, b: number, op: string) => {
        if (op === '+') return a + b;
        if (op === '-') return a - b;
        if (op === '*') return a * b;
        return Math.trunc(a / b);
    };
    const vals: number[] = [], ops: string[] = [];
    let i = 0;
    while (i < s.length) {
        if (s[i] === ' ') { i++; continue; }
        if (/\\d/.test(s[i])) {
            let val = 0;
            while (i < s.length && /\\d/.test(s[i])) { val = val * 10 + parseInt(s[i++]); }
            vals.push(val); continue;
        } else if (s[i] === '(') ops.push('(');
        else if (s[i] === ')') {
            while (ops.length > 0 && ops[ops.length - 1] !== '(') {
                const b = vals.pop()!, a = vals.pop()!;
                vals.push(apply(a, b, ops.pop()!));
            }
            ops.pop();
        } else {
            while (ops.length > 0 && prec(ops[ops.length - 1]) >= prec(s[i])) {
                const b = vals.pop()!, a = vals.pop()!;
                vals.push(apply(a, b, ops.pop()!));
            }
            ops.push(s[i]);
        }
        i++;
    }
    while (ops.length > 0) {
        const b = vals.pop()!, a = vals.pop()!;
        vals.push(apply(a, b, ops.pop()!));
    }
    return vals[vals.length - 1];
}"""
    )
]

# 20311: Redundant Brackets
SQD_SOLUTIONS[20311] = [
    make_app("20311-optimal", "1. Optimal Approach (Operator Between Parentheses Check)", "Optimal Approach", "OPTIMAL", "Operator Density in Parentheses",
        "If a subexpression between '(' and ')' has no arithmetic operators (+, -, *, /), then the brackets are redundant.",
        ["1. Push characters to stack.", "2. When ')' found: check if any operator exists before '('.", "3. If no operator: return true (redundant); else pop '('.", "4. Return false."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
using namespace std;
class Solution {
public:
    int checkRedundancy(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == ')') {
                bool hasOp = false;
                while (!st.empty() && st.top() != '(') {
                    char top = st.top(); st.pop();
                    if (top == '+' || top == '-' || top == '*' || top == '/') hasOp = true;
                }
                if (!st.empty()) st.pop();
                if (!hasOp) return 1;
            } else {
                st.push(c);
            }
        }
        return 0;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int checkRedundancy(String s) {
        Stack<Character> st = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == ')') {
                boolean hasOp = false;
                while (!st.isEmpty() && st.peek() != '(') {
                    char top = st.pop();
                    if (top == '+' || top == '-' || top == '*' || top == '/') hasOp = true;
                }
                if (!st.isEmpty()) st.pop();
                if (!hasOp) return 1;
            } else {
                st.push(c);
            }
        }
        return 0;
    }
}""",
        """class Solution:
    def checkRedundancy(self, s: str) -> int:
        st = []
        for c in s:
            if c == ')':
                has_op = False
                while st and st[-1] != '(':
                    top = st.pop()
                    if top in '+-*/': has_op = True
                if st: st.pop()
                if not has_op: return 1
            else:
                st.append(c)
        return 0""",
        """function checkRedundancy(s: string): number {
    const st: string[] = [];
    for (const c of s) {
        if (c === ')') {
            let hasOp = false;
            while (st.length > 0 && st[st.length - 1] !== '(') {
                const top = st.pop()!;
                if (top === '+' || top === '-' || top === '*' || top === '/') hasOp = true;
            }
            if (st.length > 0) st.pop();
            if (!hasOp) return 1;
        } else {
            st.push(c);
        }
    }
    return 0;
}"""
    )
]

# 20312: Longest Valid
SQD_SOLUTIONS[20312] = [
    make_app("20312-optimal", "1. Optimal Approach (Index Stack Boundary Tracking)", "Optimal Approach", "OPTIMAL", "Stack Index Distance",
        "Stack stores indices of unmatched parentheses. Initialize with -1 as base. Length of valid substring is i - st.top().",
        ["1. Push -1 to stack.", "2. For i from 0 to n - 1: if '(': push i.", "3. If ')': pop. If empty: push i; else maxLen = max(maxLen, i - st.top()).", "4. Return maxLen."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxLength(string s) {
        stack<int> st;
        st.push(-1);
        int maxLen = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            if (s[i] == '(') st.push(i);
            else {
                st.pop();
                if (st.empty()) st.push(i);
                else maxLen = max(maxLen, i - st.top());
            }
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int maxLength(String s) {
        Stack<Integer> st = new Stack<>();
        st.push(-1);
        int maxLen = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') st.push(i);
            else {
                st.pop();
                if (st.isEmpty()) st.push(i);
                else maxLen = Math.max(maxLen, i - st.peek());
            }
        }
        return maxLen;
    }
}""",
        """class Solution:
    def maxLength(self, s: str) -> int:
        st = [-1]
        max_len = 0
        for i, c in enumerate(s):
            if c == '(': st.append(i)
            else:
                st.pop()
                if not st: st.append(i)
                else: max_len = max(max_len, i - st[-1])
        return max_len""",
        """function maxLength(s: string): number {
    const st: number[] = [-1];
    let maxLen = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') st.push(i);
        else {
            st.pop();
            if (st.length === 0) st.push(i);
            else maxLen = Math.max(maxLen, i - st[st.length - 1]);
        }
    }
    return maxLen;
}"""
    )
]

# 20313: Score of Balanced
SQD_SOLUTIONS[20313] = [
    make_app("20313-optimal", "1. Optimal Approach (Depth Power Counting / Stack Score)", "Optimal Approach", "OPTIMAL", "Bit Shift Depth Score",
        "Each '()' pair at depth d contributes 2^(d - 1) to the total score.",
        ["1. depth = 0, score = 0.", "2. For i from 0 to n - 1: if s[i] == '(': depth++.", "3. If s[i] == ')': depth--; if s[i - 1] == '(': score += (1 << depth).", "4. Return score."],
        "O(N)", "O(1)",
        """#include <string>
using namespace std;
class Solution {
public:
    int scoreOfParentheses(string s) {
        int depth = 0, score = 0;
        for (size_t i = 0; i < s.size(); i++) {
            if (s[i] == '(') depth++;
            else {
                depth--;
                if (s[i - 1] == '(') score += (1 << depth);
            }
        }
        return score;
    }
};""",
        """public class Solution {
    public int scoreOfParentheses(String s) {
        int depth = 0, score = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') depth++;
            else {
                depth--;
                if (s.charAt(i - 1) == '(') score += (1 << depth);
            }
        }
        return score;
    }
}""",
        """class Solution:
    def scoreOfParentheses(self, s: str) -> int:
        depth = score = 0
        for i, c in enumerate(s):
            if c == '(': depth += 1
            else:
                depth -= 1
                if s[i - 1] == '(': score += 1 << depth
        return score""",
        """function scoreOfParentheses(s: string): number {
    let depth = 0, score = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') depth++;
        else {
            depth--;
            if (s[i - 1] === '(') score += (1 << depth);
        }
    }
    return score;
}"""
    )
]

# 20314: Stack using Queues
SQD_SOLUTIONS[20314] = [
    make_app("20314-optimal", "1. Optimal Approach (Single Queue Rotation)", "Optimal Approach", "OPTIMAL", "Queue Cyclic Reversal",
        "Push element into queue, then rotate preceding (size - 1) elements to the back of the queue.",
        ["1. q.push(x).", "2. For size - 1 times: q.push(q.pop()).", "3. Front of queue is now the top of stack."],
        "O(N) push, O(1) pop", "O(N)",
        """#include <queue>
using namespace std;
class MyStack {
    queue<int> q;
public:
    void push(int x) {
        q.push(x);
        for (int i = 0; i < (int)q.size() - 1; i++) {
            q.push(q.front());
            q.pop();
        }
    }
    int pop() {
        if (q.empty()) return -1;
        int val = q.front(); q.pop();
        return val;
    }
    int top() { return q.empty() ? -1 : q.front(); }
    bool empty() { return q.empty(); }
};""",
        """import java.util.*;
public class MyStack {
    private Queue<Integer> q = new LinkedList<>();
    public void push(int x) {
        q.add(x);
        for (int i = 0; i < q.size() - 1; i++) q.add(q.remove());
    }
    public int pop() { return q.isEmpty() ? -1 : q.remove(); }
    public int top() { return q.isEmpty() ? -1 : q.peek(); }
    public boolean empty() { return q.isEmpty(); }
}""",
        """from collections import deque
class MyStack:
    def __init__(self): self.q = deque()
    def push(self, x: int) -> None:
        self.q.append(x)
        for _ in range(len(self.q) - 1): self.q.append(self.q.popleft())
    def pop(self) -> int: return self.q.popleft() if self.q else -1
    def top(self) -> int: return self.q[0] if self.q else -1
    def empty(self) -> bool: return len(self.q) == 0""",
        """class MyStack {
    private q: number[] = [];
    push(x: number): void {
        this.q.push(x);
        for (let i = 0; i < this.q.length - 1; i++) this.q.push(this.q.shift()!);
    }
    pop(): number { return this.q.length > 0 ? this.q.shift()! : -1; }
    top(): number { return this.q.length > 0 ? this.q[0] : -1; }
    empty(): boolean { return this.q.length === 0; }
}"""
    )
]

# 20315: Two stacks in an array
SQD_SOLUTIONS[20315] = [
    make_app("20315-optimal", "1. Optimal Approach (Opposite End Expansion)", "Optimal Approach", "OPTIMAL", "Dual-Ended Single Buffer",
        "Stack 1 grows from left (top1 = -1), Stack 2 grows from right (top2 = size). Space utilized fully without collision.",
        ["1. top1 = -1, top2 = size.", "2. push1: arr[++top1] = x; push2: arr[--top2] = x.", "3. pop1/pop2 check boundaries."],
        "O(1)", "O(N)",
        """class twoStacks {
    int arr[100];
    int top1, top2;
public:
    twoStacks() { top1 = -1; top2 = 100; }
    void push1(int x) { if (top1 < top2 - 1) arr[++top1] = x; }
    void push2(int x) { if (top1 < top2 - 1) arr[--top2] = x; }
    int pop1() { return top1 >= 0 ? arr[top1--] : -1; }
    int pop2() { return top2 < 100 ? arr[top2++] : -1; }
};""",
        """public class twoStacks {
    int[] arr = new int[100];
    int top1 = -1, top2 = 100;
    void push1(int x) { if (top1 < top2 - 1) arr[++top1] = x; }
    void push2(int x) { if (top1 < top2 - 1) arr[--top2] = x; }
    int pop1() { return top1 >= 0 ? arr[top1--] : -1; }
    int pop2() { return top2 < 100 ? arr[top2++] : -1; }
}""",
        """class TwoStacks:
    def __init__(self, n=100):
        self.arr = [0] * n; self.top1 = -1; self.top2 = n
    def push1(self, x: int) -> None:
        if self.top1 < self.top2 - 1: self.top1 += 1; self.arr[self.top1] = x
    def push2(self, x: int) -> None:
        if self.top1 < self.top2 - 1: self.top2 -= 1; self.arr[self.top2] = x
    def pop1(self) -> int:
        if self.top1 >= 0: val = self.arr[self.top1]; self.top1 -= 1; return val
        return -1
    def pop2(self) -> int:
        if self.top2 < len(self.arr): val = self.arr[self.top2]; self.top2 += 1; return val
        return -1""",
        """class TwoStacks {
    private arr = new Array(100).fill(0);
    private top1 = -1;
    private top2 = 100;
    push1(x: number): void { if (this.top1 < this.top2 - 1) this.arr[++this.top1] = x; }
    push2(x: number): void { if (this.top1 < this.top2 - 1) this.arr[--this.top2] = x; }
    pop1(): number { return this.top1 >= 0 ? this.arr[this.top1--] : -1; }
    pop2(): number { return this.top2 < 100 ? this.arr[this.top2++] : -1; }
}"""
    )
]

# 20316: K Stacks in an Array
SQD_SOLUTIONS[20316] = [
    make_app("20316-optimal", "1. Optimal Approach (Next and Top Pointer Indices)", "Optimal Approach", "OPTIMAL", "Linked Array Allocation",
        "Maintain top[k] storing stack tops, next[n] storing next elements in stack or free list, and free pointer.",
        ["1. top[i] = -1 for all i.", "2. next[i] = i + 1, next[n - 1] = -1, free = 0.", "3. push/pop in O(1) by updating pointers."],
        "O(1)", "O(N + K)",
        """#include <vector>
using namespace std;
class KStacks {
    vector<int> arr, top, next;
    int freeSlot, n, k;
public:
    KStacks(int _k, int _n) : n(_n), k(_k) {
        arr.resize(n); top.assign(k, -1); next.resize(n);
        for (int i = 0; i < n - 1; i++) next[i] = i + 1;
        next[n - 1] = -1; freeSlot = 0;
    }
    void push(int item, int sn) {
        if (freeSlot == -1) return;
        int i = freeSlot;
        freeSlot = next[i];
        next[i] = top[sn];
        top[sn] = i;
        arr[i] = item;
    }
    int pop(int sn) {
        if (top[sn] == -1) return -1;
        int i = top[sn];
        top[sn] = next[i];
        next[i] = freeSlot;
        freeSlot = i;
        return arr[i];
    }
};""",
        """import java.util.Arrays;
public class KStacks {
    int[] arr, top, next;
    int freeSlot;
    public KStacks(int k, int n) {
        arr = new int[n]; top = new int[k]; next = new int[n];
        Arrays.fill(top, -1);
        for (int i = 0; i < n - 1; i++) next[i] = i + 1;
        next[n - 1] = -1; freeSlot = 0;
    }
    public void push(int item, int sn) {
        if (freeSlot == -1) return;
        int i = freeSlot;
        freeSlot = next[i];
        next[i] = top[sn];
        top[sn] = i;
        arr[i] = item;
    }
    public int pop(int sn) {
        if (top[sn] == -1) return -1;
        int i = top[sn];
        top[sn] = next[i];
        next[i] = freeSlot;
        freeSlot = i;
        return arr[i];
    }
}""",
        """class KStacks:
    def __init__(self, k: int, n: int):
        self.arr = [0] * n; self.top = [-1] * k; self.next = list(range(1, n)) + [-1]
        self.free = 0
    def push(self, item: int, sn: int) -> None:
        if self.free == -1: return
        i = self.free
        self.free = self.next[i]
        self.next[i] = self.top[sn]
        self.top[sn] = i
        self.arr[i] = item
    def pop(self, sn: int) -> int:
        if self.top[sn] == -1: return -1
        i = self.top[sn]
        self.top[sn] = self.next[i]
        self.next[i] = self.free
        self.free = i
        return self.arr[i]""",
        """class KStacks {
    private arr: number[];
    private top: number[];
    private next: number[];
    private free = 0;
    constructor(k: number, n: number) {
        this.arr = new Array(n).fill(0);
        this.top = new Array(k).fill(-1);
        this.next = Array.from({ length: n }, (_, i) => i + 1);
        this.next[n - 1] = -1;
    }
    push(item: number, sn: number): void {
        if (this.free === -1) return;
        const i = this.free;
        this.free = this.next[i];
        this.next[i] = this.top[sn];
        this.top[sn] = i;
        this.arr[i] = item;
    }
    pop(sn: number): number {
        if (this.top[sn] === -1) return -1;
        const i = this.top[sn];
        this.top[sn] = this.next[i];
        this.next[i] = this.free;
        this.free = i;
        return this.arr[i];
    }
}"""
    )
]

# 20317: Stack that supports getMin()
SQD_SOLUTIONS[20317] = [
    make_app("20317-optimal", "1. Optimal Approach (O(1) Auxiliary Min Tracking with Value Encoding)", "Optimal Approach", "OPTIMAL", "Modified Value Encoding",
        "If val < minVal, push 2 * val - minVal and update minVal = val. When popping, if top < minVal, restore previous min = 2 * minVal - top.",
        ["1. push(x): if x < minVal push 2*x - minVal, minVal = x; else push x.", "2. pop(): if top < minVal restore minVal = 2*minVal - top, return minVal.", "3. getMin(): return minVal."],
        "O(1)", "O(1) extra space",
        """#include <stack>
using namespace std;
class SpecialStack {
    stack<long long> st;
    long long minVal;
public:
    void push(int a) {
        if (st.empty()) { minVal = a; st.push(a); }
        else if (a < minVal) { st.push(2LL * a - minVal); minVal = a; }
        else st.push(a);
    }
    int pop() {
        if (st.empty()) return -1;
        long long t = st.top(); st.pop();
        if (t < minVal) { int res = minVal; minVal = 2 * minVal - t; return res; }
        return t;
    }
    int getMin() { return st.empty() ? -1 : minVal; }
};""",
        """import java.util.*;
public class SpecialStack {
    private Stack<Long> st = new Stack<>();
    private long minVal;
    public void push(int a) {
        if (st.isEmpty()) { minVal = a; st.push((long)a); }
        else if (a < minVal) { st.push(2L * a - minVal); minVal = a; }
        else st.push((long)a);
    }
    public int pop() {
        if (st.isEmpty()) return -1;
        long t = st.pop();
        if (t < minVal) { int res = (int)minVal; minVal = 2 * minVal - t; return res; }
        return (int)t;
    }
    public int getMin() { return st.isEmpty() ? -1 : (int)minVal; }
}""",
        """class SpecialStack:
    def __init__(self): self.st = []; self.min_val = None
    def push(self, a: int) -> None:
        if not self.st: self.min_val = a; self.st.append(a)
        elif a < self.min_val: self.st.append(2 * a - self.min_val); self.min_val = a
        else: self.st.append(a)
    def pop(self) -> int:
        if not self.st: return -1
        t = self.st.pop()
        if t < self.min_val: res = self.min_val; self.min_val = 2 * self.min_val - t; return res
        return t
    def getMin(self) -> int: return self.min_val if self.st else -1""",
        """class SpecialStack {
    private st: number[] = [];
    private minVal = 0;
    push(a: number): void {
        if (this.st.length === 0) { this.minVal = a; this.st.push(a); }
        else if (a < this.minVal) { this.st.push(2 * a - this.minVal); this.minVal = a; }
        else this.st.push(a);
    }
    pop(): number {
        if (this.st.length === 0) return -1;
        const t = this.st.pop()!;
        if (t < this.minVal) { const res = this.minVal; this.minVal = 2 * this.minVal - t; return res; }
        return t;
    }
    getMin(): number { return this.st.length === 0 ? -1 : this.minVal; }
}"""
    )
]

# 20318: Lowest by removing k digits
SQD_SOLUTIONS[20318] = [
    make_app("20318-optimal", "1. Optimal Approach (Monotonic Increasing Stack)", "Optimal Approach", "OPTIMAL", "Monotonic Digit Dropping",
        "Maintain a monotonically increasing stack of digits. Pop digits greater than current digit while k > 0.",
        ["1. While k > 0 and stack top > c: stack.pop(), k--.", "2. Push c (skip leading zeroes).", "3. Drop remaining k from back. Return string or '0'."],
        "O(N)", "O(N)",
        """#include <string>
#include <vector>
using namespace std;
class Solution {
public:
    string removeKdigits(string num, int k) {
        string res = "";
        for (char c : num) {
            while (!res.empty() && res.back() > c && k > 0) {
                res.pop_back();
                k--;
            }
            if (!res.empty() || c != '0') res.push_back(c);
        }
        while (!res.empty() && k > 0) { res.pop_back(); k--; }
        return res.empty() ? "0" : res;
    }
};""",
        """public class Solution {
    public String removeKdigits(String num, int k) {
        StringBuilder sb = new StringBuilder();
        for (char c : num.toCharArray()) {
            while (sb.length() > 0 && sb.charAt(sb.length() - 1) > c && k > 0) {
                sb.deleteCharAt(sb.length() - 1);
                k--;
            }
            if (sb.length() > 0 || c != '0') sb.append(c);
        }
        while (sb.length() > 0 && k > 0) { sb.deleteCharAt(sb.length() - 1); k--; }
        return sb.length() == 0 ? "0" : sb.toString();
    }
}""",
        """class Solution:
    def removeKdigits(self, num: str, k: int) -> str:
        st = []
        for c in num:
            while st and st[-1] > c and k > 0:
                st.pop(); k -= 1
            if st or c != '0': st.append(c)
        while st and k > 0:
            st.pop(); k -= 1
        return "".join(st) if st else "0"
""",
        """function removeKdigits(num: string, k: number): string {
    const st: string[] = [];
    for (const c of num) {
        while (st.length > 0 && st[st.length - 1] > c && k > 0) {
            st.pop(); k--;
        }
        if (st.length > 0 || c !== '0') st.push(c);
    }
    while (st.length > 0 && k > 0) { st.pop(); k--; }
    return st.length === 0 ? '0' : st.join('');
}"""
    )
]

# 20321: Buildings Facing Sun
SQD_SOLUTIONS[20321] = [
    make_app("20321-optimal", "1. Optimal Approach (Single-Pass Running Maximum)", "Optimal Approach", "OPTIMAL", "Monotonic Height Threshold",
        "A building receives sunlight from the west if its height is strictly greater than the maximum height seen so far.",
        ["1. count = 1, maxH = h[0].", "2. For i from 1 to n - 1: if h[i] > maxH: count++; maxH = h[i].", "3. Return count."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int countBuildings(vector<int>& height) {
        if (height.empty()) return 0;
        int count = 1, maxH = height[0];
        for (size_t i = 1; i < height.size(); i++) {
            if (height[i] > maxH) {
                count++;
                maxH = height[i];
            }
        }
        return count;
    }
};""",
        """public class Solution {
    public static int countBuildings(int[] height) {
        if (height.length == 0) return 0;
        int count = 1, maxH = height[0];
        for (int i = 1; i < height.length; i++) {
            if (height[i] > maxH) {
                count++;
                maxH = height[i];
            }
        }
        return count;
    }
}""",
        """class Solution:
    def countBuildings(self, height: list[int]) -> int:
        if not height: return 0
        count = 1; max_h = height[0]
        for h in height[1:]:
            if h > max_h: count += 1; max_h = h
        return count""",
        """function countBuildings(height: number[]): number {
    if (height.length === 0) return 0;
    let count = 1, maxH = height[0];
    for (let i = 1; i < height.length; i++) {
        if (height[i] > maxH) {
            count++;
            maxH = height[i];
        }
    }
    return count;
}"""
    )
]

# 20322: Previous Smaller Element
SQD_SOLUTIONS[20322] = [
    make_app("20322-optimal", "1. Optimal Approach (Monotonic Increasing Stack)", "Optimal Approach", "OPTIMAL", "Nearest Smaller to Left",
        "Maintain a stack of elements. Pop elements >= arr[i]. Top of stack is previous smaller element (-1 if empty).",
        ["1. st = empty stack.", "2. For each x in arr: while !st.empty() and st.top() >= x: st.pop().", "3. res[i] = st.empty() ? -1 : st.top().", "4. st.push(x)."],
        "O(N)", "O(N)",
        """#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> leftSmaller(int n, int a[]) {
        stack<int> st;
        vector<int> res(n);
        for (int i = 0; i < n; i++) {
            while (!st.empty() && st.top() >= a[i]) st.pop();
            res[i] = st.empty() ? -1 : st.top();
            st.push(a[i]);
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public static List<Integer> leftSmaller(int n, int a[]) {
        Stack<Integer> st = new Stack<>();
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && st.peek() >= a[i]) st.pop();
            res.add(st.isEmpty() ? -1 : st.peek());
            st.push(a[i]);
        }
        return res;
    }
}""",
        """class Solution:
    def leftSmaller(self, n: int, a: list[int]) -> list[int]:
        st = []
        res = []
        for x in a[:n]:
            while st and st[-1] >= x: st.pop()
            res.append(st[-1] if st else -1)
            st.append(x)
        return res""",
        """function leftSmaller(n: number, a: number[]): number[] {
    const st: number[] = [], res: number[] = [];
    for (let i = 0; i < n; i++) {
        while (st.length > 0 && st[st.length - 1] >= a[i]) st.pop();
        res.push(st.length > 0 ? st[st.length - 1] : -1);
        st.push(a[i]);
    }
    return res;
}"""
    )
]

# 20324: Max of 1s (Maximal Rectangle)
SQD_SOLUTIONS[20324] = [
    make_app("20324-optimal", "1. Optimal Approach (Histogram Stack per Row)", "Optimal Approach", "OPTIMAL", "Consecutive Row Heights Histogram",
        "Maintain running heights of consecutive 1s for each column. On each row, compute largest rectangle in histogram using monotonic stack.",
        ["1. heights array initialized to 0.", "2. For each row: if mat[r][c] == '1' heights[c]++; else heights[c] = 0.", "3. maxArea = max(maxArea, largestRectangleInHistogram(heights))."],
        "O(R * C)", "O(C)",
        """#include <vector>
#include <stack>
#include <algorithm>
using namespace std;
class Solution {
    int maxHistogram(const vector<int>& h) {
        stack<int> st;
        int maxA = 0, n = h.size();
        for (int i = 0; i <= n; i++) {
            int curr = (i == n) ? 0 : h[i];
            while (!st.empty() && curr < h[st.top()]) {
                int height = h[st.top()]; st.pop();
                int width = st.empty() ? i : i - st.top() - 1;
                maxA = max(maxA, height * width);
            }
            st.push(i);
        }
        return maxA;
    }
public:
    int maximalRectangle(vector<vector<char>>& matrix) {
        if (matrix.empty()) return 0;
        int m = matrix.size(), n = matrix[0].size(), maxA = 0;
        vector<int> heights(n, 0);
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) heights[j] = (matrix[i][j] == '1') ? heights[j] + 1 : 0;
            maxA = max(maxA, maxHistogram(heights));
        }
        return maxA;
    }
};""",
        """import java.util.*;
public class Solution {
    private int maxHist(int[] h) {
        Stack<Integer> st = new Stack<>();
        int maxA = 0, n = h.length;
        for (int i = 0; i <= n; i++) {
            int curr = (i == n) ? 0 : h[i];
            while (!st.isEmpty() && curr < h[st.peek()]) {
                int height = h[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                maxA = Math.max(maxA, height * width);
            }
            st.push(i);
        }
        return maxA;
    }
    public int maximalRectangle(char[][] matrix) {
        if (matrix.length == 0) return 0;
        int m = matrix.length, n = matrix[0].length, maxA = 0;
        int[] heights = new int[n];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) heights[j] = (matrix[i][j] == '1') ? heights[j] + 1 : 0;
            maxA = Math.max(maxA, maxHist(heights));
        }
        return maxA;
    }
}""",
        """class Solution:
    def maximalRectangle(self, matrix: list[list[str]]) -> int:
        if not matrix: return 0
        n = len(matrix[0])
        heights = [0] * n
        max_a = 0
        for row in matrix:
            for j in range(n):
                heights[j] = heights[j] + 1 if row[j] == '1' else 0
            st = []
            for i in range(n + 1):
                curr = 0 if i == n else heights[i]
                while st and curr < heights[st[-1]]:
                    h = heights[st.pop()]
                    w = i if not st else i - st[-1] - 1
                    max_a = max(max_a, h * w)
                st.append(i)
        return max_a""",
        """function maximalRectangle(matrix: string[][]): number {
    if (matrix.length === 0) return 0;
    const m = matrix.length, n = matrix[0].length;
    const heights = new Array(n).fill(0);
    let maxA = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) heights[j] = matrix[i][j] === '1' ? heights[j] + 1 : 0;
        const st: number[] = [];
        for (let j = 0; j <= n; j++) {
            const curr = j === n ? 0 : heights[j];
            while (st.length > 0 && curr < heights[st[st.length - 1]]) {
                const h = heights[st.pop()!];
                const w = st.length === 0 ? j : j - st[st.length - 1] - 1;
                maxA = Math.max(maxA, h * w);
            }
            st.push(j);
        }
    }
    return maxA;
}"""
    )
]

# 20325: Max of Mins of every window size
SQD_SOLUTIONS[20325] = [
    make_app("20325-optimal", "1. Optimal Approach (Monotonic Left/Right Span Boundaries)", "Optimal Approach", "OPTIMAL", "Span Inversion Filling",
        "For each element arr[i], find previous and next smaller elements to determine window length len = right - left - 1 where arr[i] is minimum.",
        ["1. Find left smaller and right smaller for each i.", "2. len = right[i] - left[i] - 1. ans[len] = max(ans[len], arr[i]).", "3. Fill backward: ans[i] = max(ans[i], ans[i + 1])."],
        "O(N)", "O(N)",
        """#include <vector>
#include <stack>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<int> maxOfMin(int arr[], int n) {
        stack<int> s;
        vector<int> left(n, -1), right(n, n);
        for (int i = 0; i < n; i++) {
            while (!s.empty() && arr[s.top()] >= arr[i]) s.pop();
            if (!s.empty()) left[i] = s.top();
            s.push(i);
        }
        while (!s.empty()) s.pop();
        for (int i = n - 1; i >= 0; i--) {
            while (!s.empty() && arr[s.top()] >= arr[i]) s.pop();
            if (!s.empty()) right[i] = s.top();
            s.push(i);
        }
        vector<int> ans(n + 1, 0);
        for (int i = 0; i < n; i++) {
            int len = right[i] - left[i] - 1;
            ans[len] = max(ans[len], arr[i]);
        }
        for (int i = n - 1; i >= 1; i--) ans[i] = max(ans[i], ans[i + 1]);
        ans.erase(ans.begin());
        return ans;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int[] maxOfMin(int[] arr, int n) {
        Stack<Integer> s = new Stack<>();
        int[] left = new int[n], right = new int[n];
        Arrays.fill(left, -1); Arrays.fill(right, n);
        for (int i = 0; i < n; i++) {
            while (!s.isEmpty() && arr[s.peek()] >= arr[i]) s.pop();
            if (!s.isEmpty()) left[i] = s.peek();
            s.push(i);
        }
        s.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!s.isEmpty() && arr[s.peek()] >= arr[i]) s.pop();
            if (!s.isEmpty()) right[i] = s.peek();
            s.push(i);
        }
        int[] ans = new int[n + 1];
        for (int i = 0; i < n; i++) {
            int len = right[i] - left[i] - 1;
            ans[len] = Math.max(ans[len], arr[i]);
        }
        for (int i = n - 1; i >= 1; i--) ans[i] = Math.max(ans[i], ans[i + 1]);
        int[] res = new int[n];
        System.arraycopy(ans, 1, res, 0, n);
        return res;
    }
}""",
        """class Solution:
    def maxOfMin(self, arr: list[int], n: int) -> list[int]:
        left = [-1] * n; right = [n] * n
        st = []
        for i in range(n):
            while st and arr[st[-1]] >= arr[i]: st.pop()
            if st: left[i] = st[-1]
            st.append(i)
        st = []
        for i in range(n - 1, -1, -1):
            while st and arr[st[-1]] >= arr[i]: st.pop()
            if st: right[i] = st[-1]
            st.append(i)
        ans = [0] * (n + 1)
        for i in range(n):
            l = right[i] - left[i] - 1
            ans[l] = max(ans[l], arr[i])
        for i in range(n - 1, 0, -1):
            ans[i] = max(ans[i], ans[i + 1])
        return ans[1:]""",
        """function maxOfMin(arr: number[], n: number): number[] {
    const left = new Array(n).fill(-1), right = new Array(n).fill(n);
    const st: number[] = [];
    for (let i = 0; i < n; i++) {
        while (st.length > 0 && arr[st[st.length - 1]] >= arr[i]) st.pop();
        if (st.length > 0) left[i] = st[st.length - 1];
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length > 0 && arr[st[st.length - 1]] >= arr[i]) st.pop();
        if (st.length > 0) right[i] = st[st.length - 1];
        st.push(i);
    }
    const ans = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) {
        const len = right[i] - left[i] - 1;
        ans[len] = Math.max(ans[len], arr[i]);
    }
    for (let i = n - 1; i >= 1; i--) ans[i] = Math.max(ans[i], ans[i + 1]);
    return ans.slice(1);
}"""
    )
]

# 20327: Subarray Range Sum
SQD_SOLUTIONS[20327] = [
    make_app("20327-optimal", "1. Optimal Approach (Contribution of Min and Max via Monotonic Stacks)", "Optimal Approach", "OPTIMAL", "Sum of Maxima minus Minima",
        "Calculate total contribution of arr[i] as maximum and as minimum across all subarrays using previous/next greater/smaller elements.",
        ["1. Find PLE, NLE for minimum contribution: sum(arr[i] * (i - ple) * (nle - i)).", "2. Find PGE, NGE for maximum contribution.", "3. Return sumMax - sumMin."],
        "O(N)", "O(N)",
        """#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    long long subArrayRanges(vector<int>& nums) {
        int n = nums.size();
        auto getSum = [&](bool findMax) {
            vector<int> left(n), right(n);
            stack<int> s;
            for (int i = 0; i < n; i++) {
                while (!s.empty() && (findMax ? nums[s.top()] <= nums[i] : nums[s.top()] >= nums[i])) s.pop();
                left[i] = s.empty() ? -1 : s.top();
                s.push(i);
            }
            while (!s.empty()) s.pop();
            for (int i = n - 1; i >= 0; i--) {
                while (!s.empty() && (findMax ? nums[s.top()] < nums[i] : nums[s.top()] > nums[i])) s.pop();
                right[i] = s.empty() ? n : s.top();
                s.push(i);
            }
            long long total = 0;
            for (int i = 0; i < n; i++) {
                total += 1LL * nums[i] * (i - left[i]) * (right[i] - i);
            }
            return total;
        };
        return getSum(true) - getSum(false);
    }
};""",
        """import java.util.*;
public class Solution {
    public long subArrayRanges(int[] nums) {
        int n = nums.length;
        return getSum(nums, true) - getSum(nums, false);
    }
    private long getSum(int[] nums, boolean findMax) {
        int n = nums.length;
        int[] left = new int[n], right = new int[n];
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i < n; i++) {
            while (!s.isEmpty() && (findMax ? nums[s.peek()] <= nums[i] : nums[s.peek()] >= nums[i])) s.pop();
            left[i] = s.isEmpty() ? -1 : s.peek();
            s.push(i);
        }
        s.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!s.isEmpty() && (findMax ? nums[s.peek()] < nums[i] : nums[s.peek()] > nums[i])) s.pop();
            right[i] = s.isEmpty() ? n : s.peek();
            s.push(i);
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += (long)nums[i] * (i - left[i]) * (right[i] - i);
        }
        return total;
    }
}""",
        """class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        n = len(nums)
        def get_sum(find_max):
            left, right = [0] * n, [0] * n
            st = []
            for i in range(n):
                while st and (nums[st[-1]] <= nums[i] if find_max else nums[st[-1]] >= nums[i]): st.pop()
                left[i] = -1 if not st else st[-1]
                st.append(i)
            st = []
            for i in range(n - 1, -1, -1):
                while st and (nums[st[-1]] < nums[i] if find_max else nums[st[-1]] > nums[i]): st.pop()
                right[i] = n if not st else st[-1]
                st.append(i)
            return sum(nums[i] * (i - left[i]) * (right[i] - i) for i in range(n))
        return get_sum(True) - get_sum(False)""",
        """function subArrayRanges(nums: number[]): number {
    const n = nums.length;
    const getSum = (findMax: boolean) => {
        const left = new Array(n).fill(0), right = new Array(n).fill(0);
        const st: number[] = [];
        for (let i = 0; i < n; i++) {
            while (st.length > 0 && (findMax ? nums[st[st.length - 1]] <= nums[i] : nums[st[st.length - 1]] >= nums[i])) st.pop();
            left[i] = st.length === 0 ? -1 : st[st.length - 1];
            st.push(i);
        }
        st.length = 0;
        for (let i = n - 1; i >= 0; i--) {
            while (st.length > 0 && (findMax ? nums[st[st.length - 1]] < nums[i] : nums[st[st.length - 1]] > nums[i])) st.pop();
            right[i] = st.length === 0 ? n : st[st.length - 1];
            st.push(i);
        }
        let total = 0;
        for (let i = 0; i < n; i++) total += nums[i] * (i - left[i]) * (right[i] - i);
        return total;
    };
    return getSum(true) - getSum(false);
}"""
    )
]

# 20328: Replace Adjacent Opposite
SQD_SOLUTIONS[20328] = [
    make_app("20328-optimal", "1. Optimal Approach (Stack Opposite Pair Elimination)", "Optimal Approach", "OPTIMAL", "Adjacent Cancellation Stack",
        "Compare each character with stack top: if opposite/cancelling pair, pop stack; otherwise push.",
        ["1. st = empty stack.", "2. For c in s: if st and isOpposite(st.top(), c): st.pop(); else st.push(c).", "3. Return string formed by stack."],
        "O(N)", "O(N)",
        """#include <string>
using namespace std;
class Solution {
public:
    string makeGood(string s) {
        string res = "";
        for (char c : s) {
            if (!res.empty() && abs(res.back() - c) == 32) res.pop_back();
            else res.push_back(c);
        }
        return res;
    }
};""",
        """public class Solution {
    public String makeGood(String s) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            int len = sb.length();
            if (len > 0 && Math.abs(sb.charAt(len - 1) - c) == 32) sb.deleteCharAt(len - 1);
            else sb.append(c);
        }
        return sb.toString();
    }
}""",
        """class Solution:
    def makeGood(self, s: str) -> str:
        st = []
        for c in s:
            if st and abs(ord(st[-1]) - ord(c)) == 32: st.pop()
            else: st.append(c)
        return "".join(st)""",
        """function makeGood(s: string): string {
    const st: string[] = [];
    for (const c of s) {
        if (st.length > 0 && Math.abs(st[st.length - 1].charCodeAt(0) - c.charCodeAt(0)) === 32) st.pop();
        else st.push(c);
    }
    return st.join('');
}"""
    )
]

# 20329: Longest Subarray Length
SQD_SOLUTIONS[20329] = [
    make_app("20329-optimal", "1. Optimal Approach (Transform & Prefix First Occurrence)", "Optimal Approach", "OPTIMAL", "Positive Sum Subarray Maximization",
        "Replace 0 with -1. Problem becomes finding longest subarray with sum >= 1.",
        ["1. Transform 0 to -1.", "2. Compute prefix sums.", "3. Find longest subarray with sum > 0 using monotonic prefix stack or hash map."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int longestSubarray(vector<int>& arr) {
        unordered_map<int, int> mp;
        int sum = 0, maxLen = 0, n = arr.size();
        for (int i = 0; i < n; i++) {
            sum += (arr[i] == 1 ? 1 : -1);
            if (sum > 0) maxLen = i + 1;
            else if (mp.find(sum - 1) != mp.end()) maxLen = max(maxLen, i - mp[sum - 1]);
            if (mp.find(sum) == mp.end()) mp[sum] = i;
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int longestSubarray(int[] arr) {
        Map<Integer, Integer> mp = new HashMap<>();
        int sum = 0, maxLen = 0, n = arr.length;
        for (int i = 0; i < n; i++) {
            sum += (arr[i] == 1 ? 1 : -1);
            if (sum > 0) maxLen = i + 1;
            else if (mp.containsKey(sum - 1)) maxLen = Math.max(maxLen, i - mp.get(sum - 1));
            if (!mp.containsKey(sum)) mp.put(sum, i);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def longestSubarray(self, arr: list[int]) -> int:
        mp = {}
        s = max_len = 0
        for i, x in enumerate(arr):
            s += 1 if x == 1 else -1
            if s > 0: max_len = i + 1
            elif s - 1 in mp: max_len = max(max_len, i - mp[s - 1])
            if s not in mp: mp[s] = i
        return max_len""",
        """function longestSubarray(arr: number[]): number {
    const mp = new Map<number, number>();
    let sum = 0, maxLen = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i] === 1 ? 1 : -1;
        if (sum > 0) maxLen = i + 1;
        else if (mp.has(sum - 1)) maxLen = Math.max(maxLen, i - mp.get(sum - 1)!);
        if (!mp.has(sum)) mp.set(sum, i);
    }
    return maxLen;
}"""
    )
]

# 20330: Decode String
SQD_SOLUTIONS[20330] = [
    make_app("20330-optimal", "1. Optimal Approach (Two Stacks Count and String Accumulator)", "Optimal Approach", "OPTIMAL", "Nested Bracket Unwinding",
        "Maintain countStack and stringStack. '[' pushes current string and multiplier. ']' pops multiplier and unwinds.",
        ["1. If digit: build multiplier k.", "2. If '[': push k and currStr, reset.", "3. If ']': pop prevStr and k, currStr = prevStr + currStr * k.", "4. Return currStr."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
using namespace std;
class Solution {
public:
    string decodeString(string s) {
        stack<int> countSt;
        stack<string> strSt;
        string curr = "";
        int k = 0;
        for (char c : s) {
            if (isdigit(c)) k = k * 10 + (c - '0');
            else if (c == '[') {
                countSt.push(k);
                strSt.push(curr);
                curr = "";
                k = 0;
            } else if (c == ']') {
                int repeat = countSt.top(); countSt.pop();
                string prev = strSt.top(); strSt.pop();
                string temp = "";
                while (repeat--) temp += curr;
                curr = prev + temp;
            } else curr += c;
        }
        return curr;
    }
};""",
        """import java.util.*;
public class Solution {
    public String decodeString(String s) {
        Stack<Integer> countSt = new Stack<>();
        Stack<StringBuilder> strSt = new Stack<>();
        StringBuilder curr = new StringBuilder();
        int k = 0;
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) k = k * 10 + (c - '0');
            else if (c == '[') {
                countSt.push(k);
                strSt.push(curr);
                curr = new StringBuilder();
                k = 0;
            } else if (c == ']') {
                int repeat = countSt.pop();
                StringBuilder prev = strSt.pop();
                while (repeat-- > 0) prev.append(curr);
                curr = prev;
            } else curr.append(c);
        }
        return curr.toString();
    }
}""",
        """class Solution:
    def decodeString(self, s: str) -> str:
        count_st, str_st = [], []
        curr = ""; k = 0
        for c in s:
            if c.isdigit(): k = k * 10 + int(c)
            elif c == '[':
                count_st.append(k); str_st.append(curr)
                curr, k = "", 0
            elif c == ']':
                repeat = count_st.pop()
                prev = str_st.pop()
                curr = prev + curr * repeat
            else: curr += c
        return curr""",
        """function decodeString(s: string): string {
    const countSt: number[] = [], strSt: string[] = [];
    let curr = '', k = 0;
    for (const c of s) {
        if (/\\d/.test(c)) k = k * 10 + parseInt(c);
        else if (c === '[') {
            countSt.push(k); strSt.push(curr);
            curr = ''; k = 0;
        } else if (c === ']') {
            const repeat = countSt.pop()!;
            const prev = strSt.pop()!;
            curr = prev + curr.repeat(repeat);
        } else curr += c;
    }
    return curr;
}"""
    )
]

# 20331: Check Redundant Brackets
SQD_SOLUTIONS[20331] = [
    make_app("20331-optimal", "1. Optimal Approach (Direct Bracket Pair Inspection)", "Optimal Approach", "OPTIMAL", "Useless Pair Detection",
        "Push expression symbols to stack. Pop on ')' and check if any operator was enclosed.",
        ["1. Push operators and brackets.", "2. On ')', pop until '('. If no operator popped, return true.", "3. Return false."],
        "O(N)", "O(N)",
        """#include <string>
#include <stack>
using namespace std;
class Solution {
public:
    bool checkRedundancy(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == ')') {
                bool hasOp = false;
                while (!st.empty() && st.top() != '(') {
                    char t = st.top(); st.pop();
                    if (t == '+' || t == '-' || t == '*' || t == '/') hasOp = true;
                }
                if (!st.empty()) st.pop();
                if (!hasOp) return true;
            } else st.push(c);
        }
        return false;
    }
};""",
        """import java.util.*;
public class Solution {
    public static boolean checkRedundancy(String s) {
        Stack<Character> st = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == ')') {
                boolean hasOp = false;
                while (!st.isEmpty() && st.peek() != '(') {
                    char t = st.pop();
                    if (t == '+' || t == '-' || t == '*' || t == '/') hasOp = true;
                }
                if (!st.isEmpty()) st.pop();
                if (!hasOp) return true;
            } else st.push(c);
        }
        return false;
    }
}""",
        """class Solution:
    def checkRedundancy(self, s: str) -> bool:
        st = []
        for c in s:
            if c == ')':
                has_op = False
                while st and st[-1] != '(':
                    t = st.pop()
                    if t in '+-*/': has_op = True
                if st: st.pop()
                if not has_op: return True
            else: st.append(c)
        return False""",
        """function checkRedundancy(s: string): boolean {
    const st: string[] = [];
    for (const c of s) {
        if (c === ')') {
            let hasOp = false;
            while (st.length > 0 && st[st.length - 1] !== '(') {
                const t = st.pop()!;
                if (t === '+' || t === '-' || t === '*' || t === '/') hasOp = true;
            }
            if (st.length > 0) st.pop();
            if (!hasOp) return true;
        } else st.push(c);
    }
    return false;
}"""
    )
]

# --- QUEUE (10 problems) ---

# 20332: Queue
SQD_SOLUTIONS[20332] = [
    make_app("20332-optimal", "1. Optimal Approach (Array Front/Rear Pointer Queue)", "Optimal Approach", "OPTIMAL", "FIFO Linked Queue",
        "Implement FIFO operations push and pop using dynamic array / front pointer.",
        ["1. push(x): append to array.", "2. pop(): advance front pointer or remove from head."],
        "O(1)", "O(N)",
        """#include <vector>
using namespace std;
class MyQueue {
    vector<int> arr;
    int front = 0;
public:
    void push(int x) { arr.push_back(x); }
    int pop() {
        if (front >= (int)arr.size()) return -1;
        return arr[front++];
    }
};""",
        """import java.util.*;
public class MyQueue {
    private List<Integer> arr = new ArrayList<>();
    private int front = 0;
    public void push(int x) { arr.add(x); }
    public int pop() {
        if (front >= arr.size()) return -1;
        return arr.get(front++);
    }
}""",
        """class MyQueue:
    def __init__(self): self.arr = []; self.front = 0
    def push(self, x: int) -> None: self.arr.append(x)
    def pop(self) -> int:
        if self.front >= len(self.arr): return -1
        res = self.arr[self.front]; self.front += 1; return res""",
        """class MyQueue {
    private arr: number[] = [];
    private front = 0;
    push(x: number): void { this.arr.push(x); }
    pop(): number {
        if (this.front >= this.arr.length) return -1;
        return this.arr[this.front++];
    }
}"""
    )
]

# 20333: Circular Queue
SQD_SOLUTIONS[20333] = [
    make_app("20333-optimal", "1. Optimal Approach (Modulo Wrap-Around Array)", "Optimal Approach", "OPTIMAL", "Circular Array Index Wrapping",
        "Maintain front, rear, and count. Increment pointers using (idx + 1) % capacity.",
        ["1. enQueue: if count == cap return false; rear = (rear + 1) % cap; arr[rear] = val; count++.", "2. deQueue: if count == 0 return false; front = (front + 1) % cap; count--."],
        "O(1)", "O(K)",
        """#include <vector>
using namespace std;
class MyCircularQueue {
    vector<int> arr;
    int front, rear, count, cap;
public:
    MyCircularQueue(int k) : arr(k), front(0), rear(-1), count(0), cap(k) {}
    bool enQueue(int value) {
        if (isFull()) return false;
        rear = (rear + 1) % cap;
        arr[rear] = value;
        count++;
        return true;
    }
    bool deQueue() {
        if (isEmpty()) return false;
        front = (front + 1) % cap;
        count--;
        return true;
    }
    int Front() { return isEmpty() ? -1 : arr[front]; }
    int Rear() { return isEmpty() ? -1 : arr[rear]; }
    bool isEmpty() { return count == 0; }
    bool isFull() { return count == cap; }
};""",
        """public class MyCircularQueue {
    private int[] arr;
    private int front = 0, rear = -1, count = 0, cap;
    public MyCircularQueue(int k) { cap = k; arr = new int[k]; }
    public boolean enQueue(int value) {
        if (isFull()) return false;
        rear = (rear + 1) % cap; arr[rear] = value; count++; return true;
    }
    public boolean deQueue() {
        if (isEmpty()) return false;
        front = (front + 1) % cap; count--; return true;
    }
    public int Front() { return isEmpty() ? -1 : arr[front]; }
    public int Rear() { return isEmpty() ? -1 : arr[rear]; }
    public boolean isEmpty() { return count == 0; }
    public boolean isFull() { return count == cap; }
}""",
        """class MyCircularQueue:
    def __init__(self, k: int):
        self.arr = [0] * k; self.front = 0; self.rear = -1; self.count = 0; self.cap = k
    def enQueue(self, value: int) -> bool:
        if self.isFull(): return False
        self.rear = (self.rear + 1) % self.cap
        self.arr[self.rear] = value; self.count += 1; return True
    def deQueue(self) -> bool:
        if self.isEmpty(): return False
        self.front = (self.front + 1) % self.cap
        self.count -= 1; return True
    def Front(self) -> int: return -1 if self.isEmpty() else self.arr[self.front]
    def Rear(self) -> int: return -1 if self.isEmpty() else self.arr[self.rear]
    def isEmpty(self) -> bool: return self.count == 0
    def isFull(self) -> bool: return self.count == self.cap""",
        """class MyCircularQueue {
    private arr: number[];
    private front = 0; private rear = -1; private count = 0; private cap: number;
    constructor(k: number) { this.cap = k; this.arr = new Array(k); }
    enQueue(val: number): boolean {
        if (this.isFull()) return false;
        this.rear = (this.rear + 1) % this.cap;
        this.arr[this.rear] = val; this.count++; return true;
    }
    deQueue(): boolean {
        if (this.isEmpty()) return false;
        this.front = (this.front + 1) % this.cap;
        this.count--; return true;
    }
    Front(): number { return this.isEmpty() ? -1 : this.arr[this.front]; }
    Rear(): number { return this.isEmpty() ? -1 : this.arr[this.rear]; }
    isEmpty(): boolean { return this.count === 0; }
    isFull(): boolean { return this.count === this.cap; }
}"""
    )
]

# 20334: Queue using Stacks
SQD_SOLUTIONS[20334] = [
    make_app("20334-optimal", "1. Optimal Approach (Amortized O(1) Two Stacks)", "Optimal Approach", "OPTIMAL", "Input & Output Stacks",
        "Push onto inStack. When popping, if outStack is empty, transfer all elements from inStack to outStack (reversing their order).",
        ["1. push(x): inStack.push(x).", "2. pop(): if outStack empty: transfer inStack -> outStack. Pop outStack."],
        "Amortized O(1)", "O(N)",
        """#include <stack>
using namespace std;
class MyQueue {
    stack<int> inSt, outSt;
    void transfer() {
        if (outSt.empty()) {
            while (!inSt.empty()) { outSt.push(inSt.top()); inSt.pop(); }
        }
    }
public:
    void push(int x) { inSt.push(x); }
    int pop() {
        transfer();
        if (outSt.empty()) return -1;
        int val = outSt.top(); outSt.pop();
        return val;
    }
    int peek() {
        transfer();
        return outSt.empty() ? -1 : outSt.top();
    }
    bool empty() { return inSt.empty() && outSt.empty(); }
};""",
        """import java.util.*;
public class MyQueue {
    private Stack<Integer> inSt = new Stack<>(), outSt = new Stack<>();
    private void transfer() {
        if (outSt.isEmpty()) {
            while (!inSt.isEmpty()) outSt.push(inSt.pop());
        }
    }
    public void push(int x) { inSt.push(x); }
    public int pop() {
        transfer();
        return outSt.isEmpty() ? -1 : outSt.pop();
    }
    public int peek() {
        transfer();
        return outSt.isEmpty() ? -1 : outSt.peek();
    }
    public boolean empty() { return inSt.isEmpty() && outSt.isEmpty(); }
}""",
        """class MyQueue:
    def __init__(self): self.in_st, self.out_st = [], []
    def push(self, x: int) -> None: self.in_st.append(x)
    def pop(self) -> int:
        self.transfer()
        return self.out_st.pop() if self.out_st else -1
    def peek(self) -> int:
        self.transfer()
        return self.out_st[-1] if self.out_st else -1
    def empty(self) -> bool: return not self.in_st and not self.out_st
    def transfer(self):
        if not self.out_st:
            while self.in_st: self.out_st.append(self.in_st.pop())""",
        """class MyQueue {
    private inSt: number[] = [];
    private outSt: number[] = [];
    push(x: number): void { this.inSt.push(x); }
    pop(): number {
        this.transfer();
        return this.outSt.length > 0 ? this.outSt.pop()! : -1;
    }
    peek(): number {
        this.transfer();
        return this.outSt.length > 0 ? this.outSt[this.outSt.length - 1] : -1;
    }
    empty(): boolean { return this.inSt.length === 0 && this.outSt.length === 0; }
    private transfer() {
        if (this.outSt.length === 0) {
            while (this.inSt.length > 0) this.outSt.push(this.inSt.pop()!);
        }
    }
}"""
    )
]

# 20335: FIFO Page Replacement
SQD_SOLUTIONS[20335] = [
    make_app("20335-optimal", "1. Optimal Approach (FIFO Queue with Hash Set)", "Optimal Approach", "OPTIMAL", "FIFO Eviction Tracking",
        "Maintain set of pages in memory and queue for FIFO eviction order. If page not in memory, fault occurs, evict queue.front() if full.",
        ["1. If page already in set: continue.", "2. Page fault: faults++.", "3. If queue.size() == capacity: evict oldest page from set and queue.", "4. Insert new page into set and queue."],
        "O(N)", "O(capacity)",
        """#include <vector>
#include <unordered_set>
#include <queue>
using namespace std;
class Solution {
public:
    int pageFaults(int N, int C, int pages[]) {
        unordered_set<int> memory;
        queue<int> fifo;
        int faults = 0;
        for (int i = 0; i < N; i++) {
            int p = pages[i];
            if (memory.find(p) == memory.end()) {
                faults++;
                if ((int)memory.size() == C) {
                    memory.erase(fifo.front());
                    fifo.pop();
                }
                memory.insert(p);
                fifo.push(p);
            }
        }
        return faults;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int pageFaults(int N, int C, int pages[]) {
        Set<Integer> memory = new HashSet<>();
        Queue<Integer> fifo = new LinkedList<>();
        int faults = 0;
        for (int i = 0; i < N; i++) {
            int p = pages[i];
            if (!memory.contains(p)) {
                faults++;
                if (memory.size() == C) memory.remove(fifo.poll());
                memory.add(p);
                fifo.add(p);
            }
        }
        return faults;
    }
}""",
        """class Solution:
    def pageFaults(self, N: int, C: int, pages: list[int]) -> int:
        from collections import deque
        memory = set()
        fifo = deque()
        faults = 0
        for p in pages[:N]:
            if p not in memory:
                faults += 1
                if len(memory) == C:
                    memory.remove(fifo.popleft())
                memory.add(p)
                fifo.append(p)
        return faults""",
        """function pageFaults(N: number, C: number, pages: number[]): number {
    const memory = new Set<number>();
    const fifo: number[] = [];
    let faults = 0;
    for (let i = 0; i < N; i++) {
        const p = pages[i];
        if (!memory.has(p)) {
            faults++;
            if (memory.size === C) memory.delete(fifo.shift()!);
            memory.add(p);
            fifo.push(p);
        }
    }
    return faults;
}"""
    )
]

# 20336: Reverse a Queue
SQD_SOLUTIONS[20336] = [
    make_app("20336-optimal", "1. Optimal Approach (Auxiliary Stack Reversal)", "Optimal Approach", "OPTIMAL", "Stack-Assisted Queue Reversal",
        "Pop all elements from queue and push onto stack. Pop from stack and push back into queue.",
        ["1. While queue not empty: stack.push(queue.front()), queue.pop().", "2. While stack not empty: queue.push(stack.top()), stack.pop().", "3. Return queue."],
        "O(N)", "O(N)",
        """#include <queue>
#include <stack>
using namespace std;
class Solution {
public:
    queue<int> rev(queue<int> q) {
        stack<int> s;
        while (!q.empty()) { s.push(q.front()); q.pop(); }
        while (!s.empty()) { q.push(s.top()); s.pop(); }
        return q;
    }
};""",
        """import java.util.*;
public class Solution {
    public Queue<Integer> rev(Queue<Integer> q) {
        Stack<Integer> s = new Stack<>();
        while (!q.isEmpty()) s.push(q.remove());
        while (!s.isEmpty()) q.add(s.pop());
        return q;
    }
}""",
        """class Solution:
    def rev(self, q):
        st = []
        while q: st.append(q.pop(0))
        while st: q.append(st.pop())
        return q""",
        """function rev(q: number[]): number[] {
    const st: number[] = [];
    while (q.length > 0) st.push(q.shift()!);
    while (st.length > 0) q.push(st.pop()!);
    return q;
}"""
    )
]

# 20337: Reverse First K
SQD_SOLUTIONS[20337] = [
    make_app("20337-optimal", "1. Optimal Approach (Stack for First K and Queue Re-insertion)", "Optimal Approach", "OPTIMAL", "Partial Queue Inversion",
        "Push first k elements into a stack. Re-insert them to back of queue. Then rotate remaining (n - k) elements to the back.",
        ["1. Pop first k elements from queue, push onto stack.", "2. Pop from stack, push into queue.", "3. Rotate remaining (n - k) elements: q.push(q.pop())."],
        "O(N)", "O(K)",
        """#include <queue>
#include <stack>
using namespace std;
class Solution {
public:
    queue<int> modifyQueue(queue<int> q, int k) {
        stack<int> s;
        for (int i = 0; i < k; i++) { s.push(q.front()); q.pop(); }
        while (!s.empty()) { q.push(s.top()); s.pop(); }
        int rem = q.size() - k;
        while (rem--) { q.push(q.front()); q.pop(); }
        return q;
    }
};""",
        """import java.util.*;
public class Solution {
    public Queue<Integer> modifyQueue(Queue<Integer> q, int k) {
        Stack<Integer> s = new Stack<>();
        for (int i = 0; i < k; i++) s.push(q.poll());
        while (!s.isEmpty()) q.add(s.pop());
        int rem = q.size() - k;
        while (rem-- > 0) q.add(q.poll());
        return q;
    }
}""",
        """class Solution:
    def modifyQueue(self, q: list[int], k: int) -> list[int]:
        st = [q.pop(0) for _ in range(k)]
        while st: q.append(st.pop())
        for _ in range(len(q) - k): q.append(q.pop(0))
        return q""",
        """function modifyQueue(q: number[], k: number): number[] {
    const st: number[] = [];
    for (let i = 0; i < k; i++) st.push(q.shift()!);
    while (st.length > 0) q.push(st.pop()!);
    const rem = q.length - k;
    for (let i = 0; i < rem; i++) q.push(q.shift()!);
    return q;
}"""
    )
]

# 20338: Interleave Queue
SQD_SOLUTIONS[20338] = [
    make_app("20338-optimal", "1. Optimal Approach (Halved Queuing / Interleaving)", "Optimal Approach", "OPTIMAL", "Two Half Interleaver",
        "Move first half of queue into second queue. Interleave alternately into the original queue.",
        ["1. firstHalf = first n/2 elements.", "2. Alternately append from firstHalf and remaining second half."],
        "O(N)", "O(N)",
        """#include <vector>
#include <queue>
using namespace std;
class Solution {
public:
    vector<int> rearrangeQueue(queue<int> &q) {
        int n = q.size(), half = n / 2;
        queue<int> first;
        for (int i = 0; i < half; i++) { first.push(q.front()); q.pop(); }
        vector<int> res;
        while (!first.empty()) {
            res.push_back(first.front()); first.pop();
            res.push_back(q.front()); q.pop();
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public static ArrayList<Integer> rearrangeQueue(Queue<Integer> q) {
        int n = q.size(), half = n / 2;
        Queue<Integer> first = new LinkedList<>();
        for (int i = 0; i < half; i++) first.add(q.poll());
        ArrayList<Integer> res = new ArrayList<>();
        while (!first.isEmpty()) {
            res.add(first.poll());
            res.add(q.poll());
        }
        return res;
    }
}""",
        """class Solution:
    def rearrangeQueue(self, q: list[int]) -> list[int]:
        half = len(q) // 2
        q1 = q[:half]
        q2 = q[half:]
        res = []
        for a, b in zip(q1, q2):
            res.extend([a, b])
        return res""",
        """function rearrangeQueue(q: number[]): number[] {
    const half = Math.floor(q.length / 2);
    const q1 = q.slice(0, half), q2 = q.slice(half);
    const res: number[] = [];
    for (let i = 0; i < half; i++) {
        res.push(q1[i], q2[i]);
    }
    return res;
}"""
    )
]

# 20339: K Queues in an array
SQD_SOLUTIONS[20339] = [
    make_app("20339-optimal", "1. Optimal Approach (Front, Rear, and Next Pointers)", "Optimal Approach", "OPTIMAL", "Multiplexed Queue Buffers",
        "Track front[k], rear[k], and next[n] linked entries for free slots and queues in a single array.",
        ["1. front[k] = -1, rear[k] = -1.", "2. next links free slots.", "3. Enqueue and dequeue in O(1) by updating front, rear, and next pointers."],
        "O(1)", "O(N + K)",
        """#include <vector>
using namespace std;
class KQueues {
    vector<int> arr, front, rear, next;
    int freeSlot, n, k;
public:
    KQueues(int _k, int _n) : n(_n), k(_k) {
        arr.resize(n); front.assign(k, -1); rear.assign(k, -1); next.resize(n);
        for (int i = 0; i < n - 1; i++) next[i] = i + 1;
        next[n - 1] = -1; freeSlot = 0;
    }
    void enqueue(int item, int qn) {
        if (freeSlot == -1) return;
        int i = freeSlot;
        freeSlot = next[i];
        if (front[qn] == -1) front[qn] = i;
        else next[rear[qn]] = i;
        next[i] = -1;
        rear[qn] = i;
        arr[i] = item;
    }
    int dequeue(int qn) {
        if (front[qn] == -1) return -1;
        int i = front[qn];
        front[qn] = next[i];
        next[i] = freeSlot;
        freeSlot = i;
        return arr[i];
    }
};""",
        """import java.util.Arrays;
public class KQueues {
    int[] arr, front, rear, next;
    int freeSlot;
    public KQueues(int k, int n) {
        arr = new int[n]; front = new int[k]; rear = new int[k]; next = new int[n];
        Arrays.fill(front, -1); Arrays.fill(rear, -1);
        for (int i = 0; i < n - 1; i++) next[i] = i + 1;
        next[n - 1] = -1; freeSlot = 0;
    }
    public void enqueue(int item, int qn) {
        if (freeSlot == -1) return;
        int i = freeSlot;
        freeSlot = next[i];
        if (front[qn] == -1) front[qn] = i;
        else next[rear[qn]] = i;
        next[i] = -1;
        rear[qn] = i;
        arr[i] = item;
    }
    public int dequeue(int qn) {
        if (front[qn] == -1) return -1;
        int i = front[qn];
        front[qn] = next[i];
        next[i] = freeSlot;
        freeSlot = i;
        return arr[i];
    }
}""",
        """class KQueues:
    def __init__(self, k: int, n: int):
        self.arr = [0] * n; self.front = [-1] * k; self.rear = [-1] * k
        self.next = list(range(1, n)) + [-1]; self.free = 0
    def enqueue(self, item: int, qn: int) -> None:
        if self.free == -1: return
        i = self.free; self.free = self.next[i]
        if self.front[qn] == -1: self.front[qn] = i
        else: self.next[self.rear[qn]] = i
        self.next[i] = -1; self.rear[qn] = i; self.arr[i] = item
    def dequeue(self, qn: int) -> int:
        if self.front[qn] == -1: return -1
        i = self.front[qn]; self.front[qn] = self.next[i]
        self.next[i] = self.free; self.free = i
        return self.arr[i]""",
        """class KQueues {
    private arr: number[];
    private front: number[];
    private rear: number[];
    private next: number[];
    private free = 0;
    constructor(k: number, n: number) {
        this.arr = new Array(n).fill(0);
        this.front = new Array(k).fill(-1);
        this.rear = new Array(k).fill(-1);
        this.next = Array.from({ length: n }, (_, i) => i + 1);
        this.next[n - 1] = -1;
    }
    enqueue(item: number, qn: number): void {
        if (this.free === -1) return;
        const i = this.free;
        this.free = this.next[i];
        if (this.front[qn] === -1) this.front[qn] = i;
        else this.next[this.rear[qn]] = i;
        this.next[i] = -1;
        this.rear[qn] = i;
        this.arr[i] = item;
    }
    dequeue(qn: number): number {
        if (this.front[qn] === -1) return -1;
        const i = this.front[qn];
        this.front[qn] = this.next[i];
        this.next[i] = this.free;
        this.free = i;
        return this.arr[i];
    }
}"""
    )
]

# 20340: First non-repeating in a stream
SQD_SOLUTIONS[20340] = [
    make_app("20340-optimal", "1. Optimal Approach (Queue and Frequency Array)", "Optimal Approach", "OPTIMAL", "FIFO Candidate Uniqueness",
        "Maintain character frequency array and FIFO queue. Pop from queue while front character has frequency > 1.",
        ["1. freq[c]++, q.push(c).", "2. While !q.empty() and freq[q.front()] > 1: q.pop().", "3. Append q.empty() ? '#' : q.front()."],
        "O(N)", "O(1) extra space",
        """#include <string>
#include <vector>
#include <queue>
using namespace std;
class Solution {
public:
    string FirstNonRepeating(string A) {
        vector<int> freq(26, 0);
        queue<char> q;
        string res = "";
        for (char c : A) {
            freq[c - 'a']++;
            q.push(c);
            while (!q.empty() && freq[q.front() - 'a'] > 1) q.pop();
            res += q.empty() ? '#' : q.front();
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public String FirstNonRepeating(String A) {
        int[] freq = new int[26];
        Queue<Character> q = new LinkedList<>();
        StringBuilder sb = new StringBuilder();
        for (char c : A.toCharArray()) {
            freq[c - 'a']++;
            q.add(c);
            while (!q.isEmpty() && freq[q.peek() - 'a'] > 1) q.poll();
            sb.append(q.isEmpty() ? '#' : q.peek());
        }
        return sb.toString();
    }
}""",
        """class Solution:
    def FirstNonRepeating(self, A: str) -> str:
        from collections import deque
        freq = [0] * 26
        q = deque()
        res = []
        for c in A:
            idx = ord(c) - 97
            freq[idx] += 1
            q.append(c)
            while q and freq[ord(q[0]) - 97] > 1:
                q.popleft()
            res.append(q[0] if q else '#')
        return "".join(res)""",
        """function FirstNonRepeating(A: string): string {
    const freq = new Array(26).fill(0);
    const q: string[] = [];
    let res = '';
    for (const c of A) {
        const idx = c.charCodeAt(0) - 97;
        freq[idx]++;
        q.push(c);
        while (q.length > 0 && freq[q[0].charCodeAt(0) - 97] > 1) q.shift();
        res += q.length > 0 ? q[0] : '#';
    }
    return res;
}"""
    )
]

# 20341: Min Knight steps for target
SQD_SOLUTIONS[20341] = [
    make_app("20341-optimal", "1. Optimal Approach (Breadth-First Search on Chessboard)", "Optimal Approach", "OPTIMAL", "Shortest Path BFS",
        "Use BFS queue from start coordinates. Explore all 8 knight moves. First time target coordinates are reached is minimum steps.",
        ["1. Visited boolean grid of size N x N.", "2. Queue stores {x, y, dist}. Push knightPos.", "3. Pop, explore 8 moves. If move == targetPos return dist + 1.", "4. Mark visited."],
        "O(N^2)", "O(N^2)",
        """#include <vector>
#include <queue>
using namespace std;
class Solution {
    int dx[8] = {-2, -2, -1, -1, 1, 1, 2, 2};
    int dy[8] = {-1, 1, -2, 2, -2, 2, -1, 1};
public:
    int minStepToReachTarget(vector<int>& KnightPos, vector<int>& TargetPos, int N) {
        int sx = KnightPos[0] - 1, sy = KnightPos[1] - 1;
        int tx = TargetPos[0] - 1, ty = TargetPos[1] - 1;
        if (sx == tx && sy == ty) return 0;
        vector<vector<bool>> visited(N, vector<bool>(N, false));
        queue<pair<int, int>> q;
        q.push({sx, sy});
        visited[sx][sy] = true;
        int steps = 0;
        while (!q.empty()) {
            int sz = q.size();
            steps++;
            while (sz--) {
                auto [x, y] = q.front(); q.pop();
                for (int i = 0; i < 8; i++) {
                    int nx = x + dx[i], ny = y + dy[i];
                    if (nx == tx && ny == ty) return steps;
                    if (nx >= 0 && nx < N && ny >= 0 && ny < N && !visited[nx][ny]) {
                        visited[nx][ny] = true;
                        q.push({nx, ny});
                    }
                }
            }
        }
        return -1;
    }
};""",
        """import java.util.*;
public class Solution {
    private static int[] dx = {-2, -2, -1, -1, 1, 1, 2, 2};
    private static int[] dy = {-1, 1, -2, 2, -2, 2, -1, 1};
    public int minStepToReachTarget(int KnightPos[], int TargetPos[], int N) {
        int sx = KnightPos[0] - 1, sy = KnightPos[1] - 1;
        int tx = TargetPos[0] - 1, ty = TargetPos[1] - 1;
        if (sx == tx && sy == ty) return 0;
        boolean[][] visited = new boolean[N][N];
        Queue<int[]> q = new LinkedList<>();
        q.add(new int[]{sx, sy});
        visited[sx][sy] = true;
        int steps = 0;
        while (!q.isEmpty()) {
            int sz = q.size();
            steps++;
            while (sz-- > 0) {
                int[] curr = q.poll();
                for (int i = 0; i < 8; i++) {
                    int nx = curr[0] + dx[i], ny = curr[1] + dy[i];
                    if (nx == tx && ny == ty) return steps;
                    if (nx >= 0 && nx < N && ny >= 0 && ny < N && !visited[nx][ny]) {
                        visited[nx][ny] = true;
                        q.add(new int[]{nx, ny});
                    }
                }
            }
        }
        return -1;
    }
}""",
        """class Solution:
    def minStepToReachTarget(self, KnightPos: list[int], TargetPos: list[int], N: int) -> int:
        from collections import deque
        sx, sy = KnightPos[0] - 1, KnightPos[1] - 1
        tx, ty = TargetPos[0] - 1, TargetPos[1] - 1
        if sx == tx and sy == ty: return 0
        visited = [[False] * N for _ in range(N)]
        visited[sx][sy] = True
        q = deque([(sx, sy, 0)])
        moves = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]
        while q:
            x, y, d = q.popleft()
            for dx, dy in moves:
                nx, ny = x + dx, y + dy
                if nx == tx and ny == ty: return d + 1
                if 0 <= nx < N and 0 <= ny < N and not visited[nx][ny]:
                    visited[nx][ny] = True
                    q.append((nx, ny, d + 1))
        return -1""",
        """function minStepToReachTarget(KnightPos: number[], TargetPos: number[], N: number): number {
    const sx = KnightPos[0] - 1, sy = KnightPos[1] - 1;
    const tx = TargetPos[0] - 1, ty = TargetPos[1] - 1;
    if (sx === tx && sy === ty) return 0;
    const visited = Array.from({ length: N }, () => new Array(N).fill(false));
    visited[sx][sy] = true;
    const q: [number, number, number][] = [[sx, sy, 0]];
    const moves = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    while (q.length > 0) {
        const [x, y, d] = q.shift()!;
        for (const [dx, dy] of moves) {
            const nx = x + dx, ny = y + dy;
            if (nx === tx && ny === ty) return d + 1;
            if (nx >= 0 && nx < N && ny >= 0 && ny < N && !visited[nx][ny]) {
                visited[nx][ny] = true;
                q.push([nx, ny, d + 1]);
            }
        }
    }
    return -1;
}"""
    )
]

# --- DEQUE (7 problems) ---

# 20342: Deque
SQD_SOLUTIONS[20342] = [
    make_app("20342-optimal", "1. Optimal Approach (Double-Ended Queue Implementation)", "Optimal Approach", "OPTIMAL", "Front and Back Dynamic Operations",
        "Implement push_front, push_back, pop_front, pop_back in O(1) time.",
        ["1. push_front / push_back.", "2. pop_front / pop_back.", "3. front / back access."],
        "O(1)", "O(N)",
        """#include <deque>
using namespace std;
class MyDeque {
    deque<int> dq;
public:
    void pushFront(int x) { dq.push_front(x); }
    void pushBack(int x) { dq.push_back(x); }
    int popFront() {
        if (dq.empty()) return -1;
        int val = dq.front(); dq.pop_front();
        return val;
    }
    int popBack() {
        if (dq.empty()) return -1;
        int val = dq.back(); dq.pop_back();
        return val;
    }
};""",
        """import java.util.*;
public class MyDeque {
    private Deque<Integer> dq = new LinkedList<>();
    public void pushFront(int x) { dq.addFirst(x); }
    public void pushBack(int x) { dq.addLast(x); }
    public int popFront() { return dq.isEmpty() ? -1 : dq.removeFirst(); }
    public int popBack() { return dq.isEmpty() ? -1 : dq.removeLast(); }
}""",
        """from collections import deque
class MyDeque:
    def __init__(self): self.dq = deque()
    def pushFront(self, x: int) -> None: self.dq.appendleft(x)
    def pushBack(self, x: int) -> None: self.dq.append(x)
    def popFront(self) -> int: return self.dq.popleft() if self.dq else -1
    def popBack(self) -> int: return self.dq.pop() if self.dq else -1""",
        """class MyDeque {
    private dq: number[] = [];
    pushFront(x: number): void { this.dq.unshift(x); }
    pushBack(x: number): void { this.dq.push(x); }
    popFront(): number { return this.dq.length > 0 ? this.dq.shift()! : -1; }
    popBack(): number { return this.dq.length > 0 ? this.dq.pop()! : -1; }
}"""
    )
]

# 20343: Circular Array Implementation
SQD_SOLUTIONS[20343] = [
    make_app("20343-optimal", "1. Optimal Approach (Circular Array Deque)", "Optimal Approach", "OPTIMAL", "Circular Modulo Deque",
        "Implement circular deque with front and rear pointers using modulo arithmetic.",
        ["1. insertFront: front = (front - 1 + cap) % cap.", "2. insertLast: rear = (rear + 1) % cap.", "3. deleteFront / deleteLast update count and pointers."],
        "O(1)", "O(K)",
        """#include <vector>
using namespace std;
class MyCircularDeque {
    vector<int> arr;
    int front = 0, rear = -1, count = 0, cap;
public:
    MyCircularDeque(int k) : arr(k), cap(k) {}
    bool insertFront(int value) {
        if (isFull()) return false;
        front = (front - 1 + cap) % cap;
        arr[front] = value;
        if (count == 0) rear = front;
        count++;
        return true;
    }
    bool insertLast(int value) {
        if (isFull()) return false;
        rear = (rear + 1) % cap;
        arr[rear] = value;
        count++;
        return true;
    }
    bool deleteFront() {
        if (isEmpty()) return false;
        front = (front + 1) % cap;
        count--;
        return true;
    }
    bool deleteLast() {
        if (isEmpty()) return false;
        rear = (rear - 1 + cap) % cap;
        count--;
        return true;
    }
    int getFront() { return isEmpty() ? -1 : arr[front]; }
    int getRear() { return isEmpty() ? -1 : arr[rear]; }
    bool isEmpty() { return count == 0; }
    bool isFull() { return count == cap; }
};""",
        """public class MyCircularDeque {
    private int[] arr;
    private int front = 0, rear = -1, count = 0, cap;
    public MyCircularDeque(int k) { cap = k; arr = new int[k]; }
    public boolean insertFront(int value) {
        if (isFull()) return false;
        front = (front - 1 + cap) % cap;
        arr[front] = value;
        if (count == 0) rear = front;
        count++;
        return true;
    }
    public boolean insertLast(int value) {
        if (isFull()) return false;
        rear = (rear + 1) % cap;
        arr[rear] = value;
        count++;
        return true;
    }
    public boolean deleteFront() {
        if (isEmpty()) return false;
        front = (front + 1) % cap;
        count--;
        return true;
    }
    public boolean deleteLast() {
        if (isEmpty()) return false;
        rear = (rear - 1 + cap) % cap;
        count--;
        return true;
    }
    public int getFront() { return isEmpty() ? -1 : arr[front]; }
    public int getRear() { return isEmpty() ? -1 : arr[rear]; }
    public boolean isEmpty() { return count == 0; }
    public boolean isFull() { return count == cap; }
}""",
        """class MyCircularDeque:
    def __init__(self, k: int):
        self.arr = [0] * k; self.front = 0; self.rear = -1; self.count = 0; self.cap = k
    def insertFront(self, value: int) -> bool:
        if self.isFull(): return False
        self.front = (self.front - 1 + self.cap) % self.cap
        self.arr[self.front] = value
        if self.count == 0: self.rear = self.front
        self.count += 1; return True
    def insertLast(self, value: int) -> bool:
        if self.isFull(): return False
        self.rear = (self.rear + 1) % self.cap
        self.arr[self.rear] = value; self.count += 1; return True
    def deleteFront(self) -> bool:
        if self.isEmpty(): return False
        self.front = (self.front + 1) % self.cap; self.count -= 1; return True
    def deleteLast(self) -> bool:
        if self.isEmpty(): return False
        self.rear = (self.rear - 1 + self.cap) % self.cap; self.count -= 1; return True
    def getFront(self) -> int: return -1 if self.isEmpty() else self.arr[self.front]
    def getRear(self) -> int: return -1 if self.isEmpty() else self.arr[self.rear]
    def isEmpty(self) -> bool: return self.count == 0
    def isFull(self) -> bool: return self.count == self.cap""",
        """class MyCircularDeque {
    private arr: number[];
    private front = 0; private rear = -1; private count = 0; private cap: number;
    constructor(k: number) { this.cap = k; this.arr = new Array(k); }
    insertFront(value: number): boolean {
        if (this.isFull()) return false;
        this.front = (this.front - 1 + this.cap) % this.cap;
        this.arr[this.front] = value;
        if (this.count === 0) this.rear = this.front;
        this.count++; return true;
    }
    insertLast(value: number): boolean {
        if (this.isFull()) return false;
        this.rear = (this.rear + 1) % this.cap;
        this.arr[this.rear] = value;
        this.count++; return true;
    }
    deleteFront(): boolean {
        if (this.isEmpty()) return false;
        this.front = (this.front + 1) % this.cap;
        this.count--; return true;
    }
    deleteLast(): boolean {
        if (this.isEmpty()) return false;
        this.rear = (this.rear - 1 + this.cap) % this.cap;
        this.count--; return true;
    }
    getFront(): number { return this.isEmpty() ? -1 : this.arr[this.front]; }
    getRear(): number { return this.isEmpty() ? -1 : this.arr[this.rear]; }
    isEmpty(): boolean { return this.count === 0; }
    isFull(): boolean { return this.count === this.cap; }
}"""
    )
]

# 20344: Lexicographically largest permutation
SQD_SOLUTIONS[20344] = [
    make_app("20344-optimal", "1. Optimal Approach (Greedy Maximum Swaps)", "Optimal Approach", "OPTIMAL", "Value Position Mapping Swaps",
        "Place largest possible remaining value at position i by locating its index and swapping, up to k allowed swaps.",
        ["1. Map value to index.", "2. For i from 0 to n - 1: find max available value.", "3. If value not at i: swap with arr[i], k--. If k == 0 break."],
        "O(N)", "O(N)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<int> KswapPermutation(vector<int>& arr, int n, int k) {
        vector<int> pos(n + 1);
        for (int i = 0; i < n; i++) pos[arr[i]] = i;
        for (int i = 0; i < n && k > 0; i++) {
            int targetVal = n - i;
            if (arr[i] != targetVal) {
                int targetIdx = pos[targetVal];
                pos[arr[i]] = targetIdx;
                pos[targetVal] = i;
                swap(arr[i], arr[targetIdx]);
                k--;
            }
        }
        return arr;
    }
};""",
        """public class Solution {
    public static void KswapPermutation(int[] arr, int n, int k) {
        int[] pos = new int[n + 1];
        for (int i = 0; i < n; i++) pos[arr[i]] = i;
        for (int i = 0; i < n && k > 0; i++) {
            int targetVal = n - i;
            if (arr[i] != targetVal) {
                int targetIdx = pos[targetVal];
                pos[arr[i]] = targetIdx;
                pos[targetVal] = i;
                int temp = arr[i]; arr[i] = arr[targetIdx]; arr[targetIdx] = temp;
                k--;
            }
        }
    }
}""",
        """class Solution:
    def KswapPermutation(self, arr: list[int], n: int, k: int) -> list[int]:
        pos = {val: i for i, val in enumerate(arr)}
        for i in range(n):
            if k == 0: break
            target = n - i
            if arr[i] != target:
                idx = pos[target]
                pos[arr[i]] = idx
                pos[target] = i
                arr[i], arr[idx] = arr[idx], arr[i]
                k -= 1
        return arr""",
        """function KswapPermutation(arr: number[], n: number, k: number): number[] {
    const pos = new Array(n + 1);
    for (let i = 0; i < n; i++) pos[arr[i]] = i;
    for (let i = 0; i < n && k > 0; i++) {
        const targetVal = n - i;
        if (arr[i] !== targetVal) {
            const targetIdx = pos[targetVal];
            pos[arr[i]] = targetIdx;
            pos[targetVal] = i;
            const temp = arr[i]; arr[i] = arr[targetIdx]; arr[targetIdx] = temp;
            k--;
        }
    }
    return arr;
}"""
    )
]

# 20345: Nth term of given recurrence relation
SQD_SOLUTIONS[20345] = [
    make_app("20345-optimal", "1. Optimal Approach (Matrix Exponentiation)", "Optimal Approach", "OPTIMAL", "Matrix Fast Power",
        "Represent linear recurrence as a transition matrix. Compute power of matrix in O(K^3 log N) time.",
        ["1. Set up transition matrix.", "2. Use binary exponentiation for matrix multiplication modulo 1e9 + 7.", "3. Multiply with base vector to obtain nth term."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
    long long mod = 1e9 + 7;
    vector<vector<long long>> multiply(const vector<vector<long long>>& a, const vector<vector<long long>>& b) {
        vector<vector<long long>> c(2, vector<long long>(2, 0));
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++)
                for (int k = 0; k < 2; k++)
                    c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % mod;
        return c;
    }
public:
    long long nthTerm(long long n) {
        if (n <= 1) return n;
        vector<vector<long long>> res = {{1, 0}, {0, 1}};
        vector<vector<long long>> base = {{1, 1}, {1, 0}};
        n--;
        while (n > 0) {
            if (n & 1) res = multiply(res, base);
            base = multiply(base, base);
            n >>= 1;
        }
        return res[0][0];
    }
};""",
        """public class Solution {
    private static long mod = 1000000007;
    private static long[][] multiply(long[][] a, long[][] b) {
        long[][] c = new long[2][2];
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++)
                for (int k = 0; k < 2; k++)
                    c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % mod;
        return c;
    }
    public static long nthTerm(long n) {
        if (n <= 1) return n;
        long[][] res = {{1, 0}, {0, 1}}, base = {{1, 1}, {1, 0}};
        n--;
        while (n > 0) {
            if ((n & 1) == 1) res = multiply(res, base);
            base = multiply(base, base);
            n >>= 1;
        }
        return res[0][0];
    }
}""",
        """class Solution:
    def nthTerm(self, n: int) -> int:
        if n <= 1: return n
        mod = 10**9 + 7
        def mult(a, b):
            return [
                [(a[0][0]*b[0][0] + a[0][1]*b[1][0]) % mod, (a[0][0]*b[0][1] + a[0][1]*b[1][1]) % mod],
                [(a[1][0]*b[0][0] + a[1][1]*b[1][0]) % mod, (a[1][0]*b[0][1] + a[1][1]*b[1][1]) % mod]
            ]
        res = [[1, 0], [0, 1]]
        base = [[1, 1], [1, 0]]
        n -= 1
        while n > 0:
            if n & 1: res = mult(res, base)
            base = mult(base, base)
            n >>= 1
        return res[0][0]""",
        """function nthTerm(n: number): number {
    if (n <= 1) return n;
    const mod = 1000000007n;
    const mult = (a: bigint[][], b: bigint[][]): bigint[][] => [
        [(a[0][0]*b[0][0] + a[0][1]*b[1][0]) % mod, (a[0][0]*b[0][1] + a[0][1]*b[1][1]) % mod],
        [(a[1][0]*b[0][0] + a[1][1]*b[1][0]) % mod, (a[1][0]*b[0][1] + a[1][1]*b[1][1]) % mod]
    ];
    let res = [[1n, 0n], [0n, 1n]], base = [[1n, 1n], [1n, 0n]];
    let p = BigInt(n - 1);
    while (p > 0n) {
        if (p & 1n) res = mult(res, base);
        base = mult(base, base);
        p >>= 1n;
    }
    return Number(res[0][0]);
}"""
    )
]

# 20346: Generate Bitonic Sequence
SQD_SOLUTIONS[20346] = [
    make_app("20346-optimal", "1. Optimal Approach (Sort and Alternating Deque Distribution)", "Optimal Approach", "OPTIMAL", "Ascending Left Descending Right",
        "Sort the array. Alternately push smallest elements to front and back to create a sequence that increases then decreases.",
        ["1. Sort array.", "2. Place even indices in ascending order, odd indices in descending order.", "3. Return bitonic sequence."],
        "O(N log N)", "O(N)",
        """#include <vector>
#include <algorithm>
#include <deque>
using namespace std;
class Solution {
public:
    vector<int> generateBitonic(vector<int>& arr) {
        sort(arr.begin(), arr.end());
        vector<int> inc, dec;
        for (size_t i = 0; i < arr.size(); i++) {
            if (i % 2 == 0) inc.push_back(arr[i]);
            else dec.push_back(arr[i]);
        }
        reverse(dec.begin(), dec.end());
        inc.insert(inc.end(), dec.begin(), dec.end());
        return inc;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int[] generateBitonic(int[] arr) {
        Arrays.sort(arr);
        int n = arr.length;
        int[] res = new int[n];
        int l = 0, r = n - 1;
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) res[l++] = arr[i];
            else res[r--] = arr[i];
        }
        return res;
    }
}""",
        """class Solution:
    def generateBitonic(self, arr: list[int]) -> list[int]:
        arr.sort()
        inc = arr[::2]
        dec = arr[1::2][::-1]
        return inc + dec""",
        """function generateBitonic(arr: number[]): number[] {
    arr.sort((a, b) => a - b);
    const inc = arr.filter((_, i) => i % 2 === 0);
    const dec = arr.filter((_, i) => i % 2 !== 0).reverse();
    return [...inc, ...dec];
}"""
    )
]

# 20348: Longest subarray with difference <= X
SQD_SOLUTIONS[20348] = [
    make_app("20348-optimal", "1. Optimal Approach (Two Monotonic Deques Sliding Window)", "Optimal Approach", "OPTIMAL", "Min and Max Monotonic Deques",
        "Maintain maxDeque (decreasing order) and minDeque (increasing order). If maxDeque.front() - minDeque.front() > limit, advance left pointer.",
        ["1. Expand r: push to maxDeque and minDeque maintaining monotonicity.", "2. While maxDeque.front() - minDeque.front() > limit: advance l, remove out-of-bound indices.", "3. maxLen = max(maxLen, r - l + 1)."],
        "O(N)", "O(N)",
        """#include <vector>
#include <deque>
#include <algorithm>
using namespace std;
class Solution {
public:
    int longestSubarray(vector<int>& nums, int limit) {
        deque<int> maxDq, minDq;
        int l = 0, maxLen = 0;
        for (int r = 0; r < (int)nums.size(); r++) {
            while (!maxDq.empty() && nums[r] > maxDq.back()) maxDq.pop_back();
            while (!minDq.empty() && nums[r] < minDq.back()) minDq.pop_back();
            maxDq.push_back(nums[r]);
            minDq.push_back(nums[r]);
            while (maxDq.front() - minDq.front() > limit) {
                if (maxDq.front() == nums[l]) maxDq.pop_front();
                if (minDq.front() == nums[l]) minDq.pop_front();
                l++;
            }
            maxLen = max(maxLen, r - l + 1);
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int longestSubarray(int[] nums, int limit) {
        Deque<Integer> maxDq = new LinkedList<>(), minDq = new LinkedList<>();
        int l = 0, maxLen = 0;
        for (int r = 0; r < nums.length; r++) {
            while (!maxDq.isEmpty() && nums[r] > maxDq.peekLast()) maxDq.removeLast();
            while (!minDq.isEmpty() && nums[r] < minDq.peekLast()) minDq.removeLast();
            maxDq.addLast(nums[r]);
            minDq.addLast(nums[r]);
            while (maxDq.peekFirst() - minDq.peekFirst() > limit) {
                if (maxDq.peekFirst() == nums[l]) maxDq.removeFirst();
                if (minDq.peekFirst() == nums[l]) minDq.removeFirst();
                l++;
            }
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def longestSubarray(self, nums: list[int], limit: int) -> int:
        from collections import deque
        max_dq, min_dq = deque(), deque()
        l = max_len = 0
        for r, x in enumerate(nums):
            while max_dq and x > max_dq[-1]: max_dq.pop()
            while min_dq and x < min_dq[-1]: min_dq.pop()
            max_dq.append(x); min_dq.append(x)
            while max_dq[0] - min_dq[0] > limit:
                if max_dq[0] == nums[l]: max_dq.popleft()
                if min_dq[0] == nums[l]: min_dq.popleft()
                l += 1
            max_len = max(max_len, r - l + 1)
        return max_len""",
        """function longestSubarray(nums: number[], limit: number): number {
    const maxDq: number[] = [], minDq: number[] = [];
    let l = 0, maxLen = 0;
    for (let r = 0; r < nums.length; r++) {
        const x = nums[r];
        while (maxDq.length > 0 && x > maxDq[maxDq.length - 1]) maxDq.pop();
        while (minDq.length > 0 && x < minDq[minDq.length - 1]) minDq.pop();
        maxDq.push(x); minDq.push(x);
        while (maxDq[0] - minDq[0] > limit) {
            if (maxDq[0] === nums[l]) maxDq.shift();
            if (minDq[0] === nums[l]) minDq.shift();
            l++;
        }
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

# 20349: Max subarray length with K increments
SQD_SOLUTIONS[20349] = [
    make_app("20349-optimal", "1. Optimal Approach (Sliding Window Monotonic Deque Cost)", "Optimal Approach", "OPTIMAL", "Equalize Elements Cost Window",
        "In a window [l, r], cost to equalize all elements to max(window) is (r - l + 1) * maxVal - sum(window). Expand and shrink.",
        ["1. Maintain max in window using deque.", "2. cost = windowLen * maxVal - sum(window).", "3. While cost > k: shrink left.", "4. Track max window length."],
        "O(N)", "O(N)",
        """#include <vector>
#include <deque>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxSubarrayLength(const vector<int>& nums, long long k) {
        deque<int> dq;
        int l = 0, maxLen = 0;
        long long sum = 0;
        for (int r = 0; r < (int)nums.size(); r++) {
            sum += nums[r];
            while (!dq.empty() && nums[r] > nums[dq.back()]) dq.pop_back();
            dq.push_back(r);
            while (1LL * (r - l + 1) * nums[dq.front()] - sum > k) {
                sum -= nums[l];
                if (dq.front() == l) dq.pop_front();
                l++;
            }
            maxLen = max(maxLen, r - l + 1);
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int maxSubarrayLength(int[] nums, long k) {
        Deque<Integer> dq = new LinkedList<>();
        int l = 0, maxLen = 0;
        long sum = 0;
        for (int r = 0; r < nums.length; r++) {
            sum += nums[r];
            while (!dq.isEmpty() && nums[r] > nums[dq.peekLast()]) dq.removeLast();
            dq.addLast(r);
            while ((long)(r - l + 1) * nums[dq.peekFirst()] - sum > k) {
                sum -= nums[l];
                if (dq.peekFirst() == l) dq.removeFirst();
                l++;
            }
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def maxSubarrayLength(self, nums: list[int], k: int) -> int:
        from collections import deque
        dq = deque()
        l = max_len = s = 0
        for r, x in enumerate(nums):
            s += x
            while dq and x > nums[dq[-1]]: dq.pop()
            dq.append(r)
            while (r - l + 1) * nums[dq[0]] - s > k:
                s -= nums[l]
                if dq[0] == l: dq.popleft()
                l += 1
            max_len = max(max_len, r - l + 1)
        return max_len""",
        """function maxSubarrayLength(nums: number[], k: number): number {
    const dq: number[] = [];
    let l = 0, maxLen = 0, sum = 0;
    for (let r = 0; r < nums.length; r++) {
        sum += nums[r];
        while (dq.length > 0 && nums[r] > nums[dq[dq.length - 1]]) dq.pop();
        dq.push(r);
        while ((r - l + 1) * nums[dq[0]] - sum > k) {
            sum -= nums[l];
            if (dq[0] === l) dq.shift();
            l++;
        }
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

print(f"Loaded {len(SQD_SOLUTIONS)} Stack, Queue & Deque solutions!")
