import { StriverProblemData } from '../striverSolutionsLibrary';

export const STACK_SOLUTIONS: Record<string, StriverProblemData> = {
  'valid-parentheses': {
    statement: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. An input string is valid if: Open brackets must be closed by the same type of brackets. Open brackets must be closed in the correct order. Every close bracket has a corresponding open bracket of the same type.',
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
      { input: 's = "([])"', output: 'true' }
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only \'()[]{}\'.'
    ],
    optimalSolution: {
      intuition: 'Use a LIFO Stack: Push opening brackets onto the stack. When a closing bracket arrives, verify if the top of the stack matches its corresponding opening bracket. If it matches, pop it; otherwise, the string is invalid. At the end, the stack must be empty.',
      steps: [
        '1. Initialize an empty stack `st`.',
        '2. For each character c in s:',
        '   - If c is \'(\', \'{\', or \'[\': push to `st`.',
        '   - Else (closing bracket): if `st` is empty, return false. If top doesn\'t match c, return false. Otherwise `st.pop()`.',
        '3. Return `st.empty()` (true only if all opened brackets were closed).'
      ],
      timeComplexity: 'O(N) — Single pass of length N.',
      spaceComplexity: 'O(N) — Stack storing at most N opening brackets.',
      code: {
        cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                char top = st.top();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) {
                    return false;
                }
                st.pop();
            }
        }
        return st.empty();
    }
};`,
        java: `import java.util.Stack;

class Solution {
    public boolean isValid(String s) {
        Stack<Character> st = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) {
                    return false;
                }
            }
        }
        return st.isEmpty();
    }
}`,
        python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', '}': '{', ']': '['}
        for char in s:
            if char in mapping:
                top_element = stack.pop() if stack else '#'
                if mapping[char] != top_element:
                    return False
            else:
                stack.append(char)
        return not stack`,
        typescript: `function isValid(s: string): boolean {
  const stack: string[] = [];
  const map: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  
  for (const char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.length === 0 || stack.pop() !== map[char]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}`
      }
    }
  },

  'min-stack': {
    statement: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. Implement the MinStack class: MinStack() initializes the stack object. void push(int val) pushes the element val onto the stack. void pop() removes the element on the top of the stack. int top() gets the top element of the stack. int getMin() retrieves the minimum element in the stack. You must implement a solution with O(1) time complexity for each function.',
    examples: [
      {
        input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]',
        output: '[null,null,null,null,-3,null,0,-2]',
        explanation: 'MinStack minStack = new MinStack();\nminStack.push(-2);\nminStack.push(0);\nminStack.push(-3);\nminStack.getMin(); // return -3\nminStack.pop();\nminStack.top();    // return 0\nminStack.getMin(); // return -2'
      }
    ],
    constraints: [
      '-2^31 <= val <= 2^31 - 1',
      'Methods pop, top and getMin operations will always be called on non-empty stacks.',
      'At most 3 * 10^4 calls will be made to push, pop, top, and getMin.'
    ],
    betterApproach: {
      intuition: 'Store Pairs: In a standard stack, store a pair `{val, currentMin}` at each level. The `currentMin` is `min(val, st.top().second)`. Every operation is O(1) time with O(2N) memory.',
      steps: [
        '1. Maintain a stack of pairs `st<pair<int, int>>`.',
        '2. `push(val)`: if stack empty, push `{val, val}`. Else push `{val, min(val, st.top().second)}`.',
        '3. `pop()`: `st.pop()`.',
        '4. `top()`: return `st.top().first`.',
        '5. `getMin()`: return `st.top().second`.'
      ],
      timeComplexity: 'O(1) — For all operations (push, pop, top, getMin).',
      spaceComplexity: 'O(2N) = O(N) — Storing value and min at each node.',
      code: {
        cpp: `class MinStack {
    stack<pair<int, int>> st;
public:
    MinStack() {}
    
    void push(int val) {
        if (st.empty()) {
            st.push({val, val});
        } else {
            st.push({val, min(val, st.top().second)});
        }
    }
    
    void pop() {
        st.pop();
    }
    
    int top() {
        return st.top().first;
    }
    
    int getMin() {
        return st.top().second;
    }
};`,
        java: `import java.util.Stack;

class MinStack {
    private Stack<int[]> st;

    public MinStack() {
        st = new Stack<>();
    }
    
    public void push(int val) {
        if (st.isEmpty()) {
            st.push(new int[]{val, val});
        } else {
            st.push(new int[]{val, Math.min(val, st.peek()[1])});
        }
    }
    
    public void pop() {
        st.pop();
    }
    
    public int top() {
        return st.peek()[0];
    }
    
    public int getMin() {
        return st.peek()[1];
    }
}`,
        python: `class MinStack:
    def __init__(self):
        self.stack = []

    def push(self, val: int) -> None:
        if not self.stack:
            self.stack.append((val, val))
        else:
            self.stack.append((val, min(val, self.stack[-1][1])))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def getMin(self) -> int:
        return self.stack[-1][1]`,
        typescript: `class MinStack {
  private stack: [number, number][] = [];

  push(val: number): void {
    if (this.stack.length === 0) {
      this.stack.push([val, val]);
    } else {
      const currentMin = this.stack[this.stack.length - 1][1];
      this.stack.push([val, Math.min(val, currentMin)]);
    }
  }

  pop(): void {
    this.stack.pop();
  }

  top(): number {
    return this.stack[this.stack.length - 1][0];
  }

  getMin(): number {
    return this.stack[this.stack.length - 1][1];
  }
}`
      }
    },
    optimalSolution: {
      intuition: 'O(1) Space Encoding (Striver\'s TakeUForward approach): Store encoded values `2 * val - min` when a new minimum is found. This enables retrieving the previous minimum during `pop()` without allocating duplicate space.',
      steps: [
        '1. Maintain `stack<long long> st` and `long long mini`.',
        '2. `push(val)`: if empty, set `mini = val, st.push(val)`. If `val < mini`, push modified value `2LL * val - mini` and update `mini = val`. Else push `val`.',
        '3. `pop()`: if `st.top() < mini`, recover previous min `mini = 2LL * mini - st.top()`. Then `st.pop()`.',
        '4. `top()`: if `st.top() < mini`, return `mini`. Else return `st.top()`.',
        '5. `getMin()`: return `mini`.'
      ],
      timeComplexity: 'O(1) — Constant time per operation.',
      spaceComplexity: 'O(N) — Single value stored per entry (O(1) auxiliary overhead).',
      code: {
        cpp: `class MinStack {
    stack<long long> st;
    long long mini;
public:
    MinStack() {}
    
    void push(int value) {
        long long val = value;
        if (st.empty()) {
            mini = val;
            st.push(val);
        } else {
            if (val < mini) {
                st.push(2 * val - mini);
                mini = val;
            } else {
                st.push(val);
            }
        }
    }
    
    void pop() {
        if (st.empty()) return;
        long long el = st.top();
        st.pop();
        if (el < mini) {
            mini = 2 * mini - el;
        }
    }
    
    int top() {
        if (st.empty()) return -1;
        long long el = st.top();
        if (el < mini) return mini;
        return el;
    }
    
    int getMin() {
        return mini;
    }
};`,
        java: `import java.util.Stack;

class MinStack {
    private Stack<Long> st;
    private Long mini;

    public MinStack() {
        st = new Stack<>();
    }
    
    public void push(int val) {
        Long value = (long) val;
        if (st.isEmpty()) {
            mini = value;
            st.push(value);
        } else {
            if (value < mini) {
                st.push(2 * value - mini);
                mini = value;
            } else {
                st.push(value);
            }
        }
    }
    
    public void pop() {
        if (st.isEmpty()) return;
        Long el = st.pop();
        if (el < mini) {
            mini = 2 * mini - el;
        }
    }
    
    public int top() {
        Long el = st.peek();
        if (el < mini) return mini.intValue();
        return el.intValue();
    }
    
    public int getMin() {
        return mini.intValue();
    }
}`,
        python: `class MinStack:
    def __init__(self):
        self.st = []
        self.mini = float('inf')

    def push(self, val: int) -> None:
        if not self.st:
            self.mini = val
            self.st.append(val)
        else:
            if val < self.mini:
                self.st.append(2 * val - self.mini)
                self.mini = val
            else:
                self.st.append(val)

    def pop(self) -> None:
        if not self.st:
            return
        el = self.st.pop()
        if el < self.mini:
            self.mini = 2 * self.mini - el

    def top(self) -> int:
        el = self.st[-1]
        if el < self.mini:
            return self.mini
        return el

    def getMin(self) -> int:
        return self.mini`,
        typescript: `class MinStack {
  private st: number[] = [];
  private mini: number = Infinity;

  push(val: number): void {
    if (this.st.length === 0) {
      this.mini = val;
      this.st.push(val);
    } else {
      if (val < this.mini) {
        this.st.push(2 * val - this.mini);
        this.mini = val;
      } else {
        this.st.push(val);
      }
    }
  }

  pop(): void {
    if (this.st.length === 0) return;
    const el = this.st.pop()!;
    if (el < this.mini) {
      this.mini = 2 * this.mini - el;
    }
  }

  top(): number {
    const el = this.st[this.st.length - 1];
    if (el < this.mini) return this.mini;
    return el;
  }

  getMin(): number {
    return this.mini;
  }
}`
      }
    }
  },

  'evaluate-reverse-polish-notation': {
    statement: 'You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation. Evaluate the expression. Return an integer that represents the value of the expression. Division between two integers always truncates toward zero.',
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: '9', explanation: '((2 + 1) * 3) = 9' },
      { input: 'tokens = ["4","13","5","/","+"]', output: '6', explanation: '(4 + (13 / 5)) = 6' }
    ],
    constraints: [
      '1 <= tokens.length <= 10^4',
      'tokens[i] is either an operator: "+", "-", "*", or "/", or an integer in the range [-200, 200].'
    ],
    optimalSolution: {
      intuition: 'Stack Evaluation: Traverse tokens left to right. If a token is a number, push it onto the stack. If it is an operator, pop the top two numbers (second popped is left operand, first popped is right operand), apply the operation, and push the result back onto the stack.',
      steps: [
        '1. Initialize a stack `st`.',
        '2. For each token `t` in `tokens`:',
        '   - If `t` is "+", "-", "*", or "/":',
        '       - Pop `b = st.top()`, pop `a = st.top()`.',
        '       - Push evaluated result `a op b`.',
        '   - Else: convert string `t` to integer and push to `st`.',
        '3. Return `st.top()`.'
      ],
      timeComplexity: 'O(N) — Linear scan through all tokens.',
      spaceComplexity: 'O(N) — Stack holding at most N operands.',
      code: {
        cpp: `class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<int> st;
        for (const string& t : tokens) {
            if (t == "+" || t == "-" || t == "*" || t == "/") {
                int b = st.top(); st.pop();
                int a = st.top(); st.pop();
                if (t == "+") st.push(a + b);
                else if (t == "-") st.push(a - b);
                else if (t == "*") st.push(a * b);
                else if (t == "/") st.push(a / b);
            } else {
                st.push(stoi(t));
            }
        }
        return st.top();
    }
};`,
        java: `import java.util.Stack;

class Solution {
    public int evalRPN(String[] tokens) {
        Stack<Integer> st = new Stack<>();
        for (String t : tokens) {
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int b = st.pop();
                int a = st.pop();
                if (t.equals("+")) st.push(a + b);
                else if (t.equals("-")) st.push(a - b);
                else if (t.equals("*")) st.push(a * b);
                else if (t.equals("/")) st.push(a / b);
            } else {
                st.push(Integer.parseInt(t));
            }
        }
        return st.pop();
    }
}`,
        python: `class Solution:
    def evalRPN(self, tokens: list[str]) -> int:
        stack = []
        for t in tokens:
            if t in {"+", "-", "*", "/"}:
                b = stack.pop()
                a = stack.pop()
                if t == "+":
                    stack.append(a + b)
                elif t == "-":
                    stack.append(a - b)
                elif t == "*":
                    stack.append(a * b)
                elif t == "/":
                    stack.append(int(a / b))
            else:
                stack.append(int(t))
        return stack[0]`,
        typescript: `function evalRPN(tokens: string[]): number {
  const stack: number[] = [];
  for (const t of tokens) {
    if (t === '+' || t === '-' || t === '*' || t === '/') {
      const b = stack.pop()!;
      const a = stack.pop()!;
      if (t === '+') stack.push(a + b);
      else if (t === '-') stack.push(a - b);
      else if (t === '*') stack.push(a * b);
      else if (t === '/') stack.push(Math.trunc(a / b));
    } else {
      stack.push(Number(t));
    }
  }
  return stack[0];
}`
      }
    }
  },

  'generate-parentheses': {
    statement: 'Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
    examples: [
      { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]' },
      { input: 'n = 1', output: '["()"]' }
    ],
    constraints: [
      '1 <= n <= 8'
    ],
    optimalSolution: {
      intuition: 'Backtracking with Pruning: Maintain counts of open and close brackets used so far. We can add an open bracket \'(\' if `open < n`, and we can add a close bracket \')\' if `close < open`. Base case is reached when string length equals `2 * n`.',
      steps: [
        '1. Define recursive helper `backtrack(currentStr, openCount, closeCount)`.',
        '2. If `currentStr.length() == 2 * n`, add `currentStr` to result list and return.',
        '3. If `openCount < n`: recurse `backtrack(currentStr + "(", openCount + 1, closeCount)`.',
        '4. If `closeCount < openCount`: recurse `backtrack(currentStr + ")", openCount, closeCount + 1)`.',
        '5. Call `backtrack("", 0, 0)` and return result.'
      ],
      timeComplexity: 'O(4^n / sqrt(n)) — Proportional to the n-th Catalan number.',
      spaceComplexity: 'O(N) — Recursion stack depth of 2N.',
      code: {
        cpp: `class Solution {
    void backtrack(vector<string>& ans, string cur, int open, int close, int n) {
        if (cur.length() == 2 * n) {
            ans.push_back(cur);
            return;
        }
        if (open < n) {
            backtrack(ans, cur + "(", open + 1, close, n);
        }
        if (close < open) {
            backtrack(ans, cur + ")", open, close + 1, n);
        }
    }
public:
    vector<string> generateParenthesis(int n) {
        vector<string> ans;
        backtrack(ans, "", 0, 0, n);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void backtrack(List<String> ans, StringBuilder cur, int open, int close, int n) {
        if (cur.length() == 2 * n) {
            ans.add(cur.toString());
            return;
        }
        if (open < n) {
            cur.append('(');
            backtrack(ans, cur, open + 1, close, n);
            cur.deleteCharAt(cur.length() - 1);
        }
        if (close < open) {
            cur.append(')');
            backtrack(ans, cur, open, close + 1, n);
            cur.deleteCharAt(cur.length() - 1);
        }
    }

    public List<String> generateParenthesis(int n) {
        List<String> ans = new ArrayList<>();
        backtrack(ans, new StringBuilder(), 0, 0, n);
        return ans;
    }
}`,
        python: `class Solution:
    def generateParenthesis(self, n: int) -> list[str]:
        ans = []
        def backtrack(cur: str, open_cnt: int, close_cnt: int):
            if len(cur) == 2 * n:
                ans.append(cur)
                return
            if open_cnt < n:
                backtrack(cur + "(", open_cnt + 1, close_cnt)
            if close_cnt < open_cnt:
                backtrack(cur + ")", open_cnt, close_cnt + 1)
                
        backtrack("", 0, 0)
        return ans`,
        typescript: `function generateParenthesis(n: number): string[] {
  const ans: string[] = [];
  
  function backtrack(cur: string, open: number, close: number) {
    if (cur.length === 2 * n) {
      ans.push(cur);
      return;
    }
    if (open < n) {
      backtrack(cur + '(', open + 1, close);
    }
    if (close < open) {
      backtrack(cur + ')', open, close + 1);
    }
  }
  
  backtrack('', 0, 0);
  return ans;
}`
      }
    }
  },

  'daily-temperatures': {
    statement: 'Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.',
    examples: [
      { input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]' },
      { input: 'temperatures = [30,40,50,60]', output: '[1,1,1,0]' },
      { input: 'temperatures = [30,60,90]', output: '[1,1,0]' }
    ],
    constraints: [
      '1 <= temperatures.length <= 10^5',
      '30 <= temperatures[i] <= 100'
    ],
    optimalSolution: {
      intuition: 'Monotonic Decreasing Stack: Maintain a stack of indices with decreasing temperatures. When iterating, while current temperature is warmer than the temperature at the index on top of stack, pop the index `prevIndex` and calculate `ans[prevIndex] = currentIndex - prevIndex`.',
      steps: [
        '1. Initialize `ans` array of size n with 0s, and an empty stack `st` for indices.',
        '2. For i from 0 to n - 1:',
        '   - While `!st.empty()` and `temperatures[i] > temperatures[st.top()]`:',
        '       - `prevIdx = st.top()`, `st.pop()`.',
        '       - `ans[prevIdx] = i - prevIdx`.',
        '   - Push `i` to stack.',
        '3. Return `ans`.'
      ],
      timeComplexity: 'O(N) — Each index is pushed and popped at most once.',
      spaceComplexity: 'O(N) — Stack storing at most N indices.',
      code: {
        cpp: `class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temperatures) {
        int n = temperatures.size();
        vector<int> ans(n, 0);
        stack<int> st; // stores indices
        
        for (int i = 0; i < n; i++) {
            while (!st.empty() && temperatures[i] > temperatures[st.top()]) {
                int prev = st.top();
                st.pop();
                ans[prev] = i - prev;
            }
            st.push(i);
        }
        return ans;
    }
};`,
        java: `import java.util.Stack;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int n = temperatures.length;
        int[] ans = new int[n];
        Stack<Integer> st = new Stack<>();
        
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && temperatures[i] > temperatures[st.peek()]) {
                int prev = st.pop();
                ans[prev] = i - prev;
            }
            st.push(i);
        }
        return ans;
    }
}`,
        python: `class Solution:
    def dailyTemperatures(self, temperatures: list[int]) -> list[int]:
        n = len(temperatures)
        ans = [0] * n
        stack = [] # (index)
        
        for i, t in enumerate(temperatures):
            while stack and t > temperatures[stack[-1]]:
                prev_idx = stack.pop()
                ans[prev_idx] = i - prev_idx
            stack.append(i)
        return ans`,
        typescript: `function dailyTemperatures(temperatures: number[]): number[] {
  const n = temperatures.length;
  const ans = new Array(n).fill(0);
  const stack: number[] = [];
  
  for (let i = 0; i < n; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prev = stack.pop()!;
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}`
      }
    }
  },

  'largest-rectangle-in-histogram': {
    statement: 'Given an array of integers heights representing the histogram\'s bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.',
    examples: [
      { input: 'heights = [2,1,5,6,2,3]', output: '10', explanation: 'The largest rectangle is shown in the red area, which has an area = 10 units (height 5 * width 2).' },
      { input: 'heights = [2,4]', output: '4' }
    ],
    constraints: [
      '1 <= heights.length <= 10^5',
      '0 <= heights[i] <= 10^4'
    ],
    betterApproach: {
      intuition: 'Previous Smaller & Next Smaller Elements: For each bar `i` with height `h`, find index of previous smaller bar `PSE[i]` and next smaller bar `NSE[i]`. The maximum rectangle with height `h` spans width `(NSE[i] - PSE[i] - 1)`.',
      steps: [
        '1. Compute `pse` array where pse[i] is index of previous smaller element using monotonic stack.',
        '2. Compute `nse` array where nse[i] is index of next smaller element using monotonic stack.',
        '3. For each bar i: `area = heights[i] * (nse[i] - pse[i] - 1)`.',
        '4. Return maximum area found.'
      ],
      timeComplexity: 'O(N) — Three linear passes.',
      spaceComplexity: 'O(N) — Auxiliary arrays for pse and nse.',
      code: {
        cpp: `class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int n = heights.size();
        vector<int> pse(n), nse(n);
        stack<int> st;
        
        for (int i = 0; i < n; i++) {
            while (!st.empty() && heights[st.top()] >= heights[i]) st.pop();
            pse[i] = st.empty() ? -1 : st.top();
            st.push(i);
        }
        
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.empty() && heights[st.top()] >= heights[i]) st.pop();
            nse[i] = st.empty() ? n : st.top();
            st.push(i);
        }
        
        int maxArea = 0;
        for (int i = 0; i < n; i++) {
            maxArea = max(maxArea, heights[i] * (nse[i] - pse[i] - 1));
        }
        return maxArea;
    }
};`,
        java: `import java.util.Stack;

class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length;
        int[] pse = new int[n];
        int[] nse = new int[n];
        Stack<Integer> st = new Stack<>();
        
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && heights[st.peek()] >= heights[i]) st.pop();
            pse[i] = st.isEmpty() ? -1 : st.peek();
            st.push(i);
        }
        
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && heights[st.peek()] >= heights[i]) st.pop();
            nse[i] = st.isEmpty() ? n : st.peek();
            st.push(i);
        }
        
        int maxArea = 0;
        for (int i = 0; i < n; i++) {
            maxArea = Math.max(maxArea, heights[i] * (nse[i] - pse[i] - 1));
        }
        return maxArea;
    }
}`,
        python: `class Solution:
    def largestRectangleArea(self, heights: list[int]) -> int:
        n = len(heights)
        pse, nse = [0] * n, [0] * n
        st = []
        for i in range(n):
            while st and heights[st[-1]] >= heights[i]:
                st.pop()
            pse[i] = st[-1] if st else -1
            st.append(i)
            
        st = []
        for i in range(n - 1, -1, -1):
            while st and heights[st[-1]] >= heights[i]:
                st.pop()
            nse[i] = st[-1] if st else n
            st.append(i)
            
        return max((heights[i] * (nse[i] - pse[i] - 1) for i in range(n)), default=0)`,
        typescript: `function largestRectangleArea(heights: number[]): number {
  const n = heights.length;
  const pse = new Array(n);
  const nse = new Array(n);
  let st: number[] = [];
  
  for (let i = 0; i < n; i++) {
    while (st.length && heights[st[st.length - 1]] >= heights[i]) st.pop();
    pse[i] = st.length ? st[st.length - 1] : -1;
    st.push(i);
  }
  
  st = [];
  for (let i = n - 1; i >= 0; i--) {
    while (st.length && heights[st[st.length - 1]] >= heights[i]) st.pop();
    nse[i] = st.length ? st[st.length - 1] : n;
    st.push(i);
  }
  
  let maxArea = 0;
  for (let i = 0; i < n; i++) {
    maxArea = Math.max(maxArea, heights[i] * (nse[i] - pse[i] - 1));
  }
  return maxArea;
}`
      }
    },
    optimalSolution: {
      intuition: 'Single Pass Monotonic Stack: Iterate through array with an extra 0-height sentinel at index n. When popping an element `h = heights[st.top()]`, the current index `i` serves as its `NSE`, and the new top of stack `st.top()` serves as its `PSE`. Compute area in-place on pop.',
      steps: [
        '1. Maintain stack of indices `st`.',
        '2. Loop i from 0 to n (when i == n, treat height as 0 to flush stack).',
        '3. While `!st.empty()` and current height < `heights[st.top()]`:',
        '   - `h = heights[st.top()]`, `st.pop()`.',
        '   - `width = st.empty() ? i : i - st.top() - 1`.',
        '   - `maxArea = max(maxArea, h * width)`.',
        '4. Push `i` onto stack.',
        '5. Return `maxArea`.'
      ],
      timeComplexity: 'O(N) — Single pass over heights with single push/pop per bar.',
      spaceComplexity: 'O(N) — Auxiliary stack of indices.',
      code: {
        cpp: `class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        stack<int> st;
        int maxArea = 0;
        int n = heights.size();
        
        for (int i = 0; i <= n; i++) {
            int curHeight = (i == n) ? 0 : heights[i];
            while (!st.empty() && curHeight < heights[st.top()]) {
                int h = heights[st.top()];
                st.pop();
                int width = st.empty() ? i : i - st.top() - 1;
                maxArea = max(maxArea, h * width);
            }
            st.push(i);
        }
        return maxArea;
    }
};`,
        java: `import java.util.Stack;

class Solution {
    public int largestRectangleArea(int[] heights) {
        Stack<Integer> st = new Stack<>();
        int maxArea = 0;
        int n = heights.length;
        
        for (int i = 0; i <= n; i++) {
            int curHeight = (i == n) ? 0 : heights[i];
            while (!st.isEmpty() && curHeight < heights[st.peek()]) {
                int h = heights[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                maxArea = Math.max(maxArea, h * width);
            }
            st.push(i);
        }
        return maxArea;
    }
}`,
        python: `class Solution:
    def largestRectangleArea(self, heights: list[int]) -> int:
        stack = []
        max_area = 0
        n = len(heights)
        
        for i in range(n + 1):
            cur_height = 0 if i == n else heights[i]
            while stack and cur_height < heights[stack[-1]]:
                h = heights[stack.pop()]
                w = i if not stack else i - stack[-1] - 1
                max_area = max(max_area, h * w)
            stack.append(i)
        return max_area`,
        typescript: `function largestRectangleArea(heights: number[]): number {
  const stack: number[] = [];
  let maxArea = 0;
  const n = heights.length;
  
  for (let i = 0; i <= n; i++) {
    const curHeight = i === n ? 0 : heights[i];
    while (stack.length && curHeight < heights[stack[stack.length - 1]]) {
      const h = heights[stack.pop()!];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, h * width);
    }
    stack.push(i);
  }
  return maxArea;
}`
      }
    }
  }
};
