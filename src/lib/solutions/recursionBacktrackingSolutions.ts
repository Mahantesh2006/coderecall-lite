import { StriverProblemData } from '../striverSolutionsLibrary';

export const RECURSION_BACKTRACKING_SOLUTIONS: Record<string, StriverProblemData> = {
  'generate-all-binary-strings': {
    step: 'Step 7.2',
    statement: 'Given an integer `N`, generate all binary strings of length `N` without consecutive 1s.',
    examples: [
      { input: 'N = 3', output: '["000", "001", "010", "100", "101"]', explanation: 'All 3-bit binary strings where no two 1s appear adjacent.' }
    ],
    constraints: ['1 <= N <= 20'],
    optimalSolution: {
      title: 'Backtracking Recursion with Pruning',
      intuition: 'At each position, we can always append "0". We can only append "1" if the previous character is not "1".',
      steps: [
        '1. If current string length == N: add to result list and return.',
        '2. Recurse with current + "0".',
        '3. If current is empty or ends with "0", recurse with current + "1".'
      ],
      timeComplexity: 'O(2^N) upper bound (specifically Fib(N+2))',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `void generate(int n, string current, vector<string>& res) {
    if (current.length() == n) {
        res.push_back(current);
        return;
    }
    generate(n, current + "0", res);
    if (current.empty() || current.back() != '1') {
        generate(n, current + "1", res);
    }
}

vector<string> generateBinaryStrings(int n) {
    vector<string> res;
    generate(n, "", res);
    return res;
}`,
        java: `import java.util.*;

public class Solution {
    private static void generate(int n, String current, List<String> res) {
        if (current.length() == n) {
            res.add(current);
            return;
        }
        generate(n, current + "0", res);
        if (current.isEmpty() || current.charAt(current.length() - 1) != '1') {
            generate(n, current + "1", res);
        }
    }

    public static List<String> generateBinaryStrings(int n) {
        List<String> res = new ArrayList<>();
        generate(n, "", res);
        return res;
    }
}`,
        python: `def generate_binary_strings(n: int) -> list[str]:
    res = []
    def backtrack(curr: str):
        if len(curr) == n:
            res.append(curr)
            return
        backtrack(curr + "0")
        if not curr or curr[-1] != "1":
            backtrack(curr + "1")
    backtrack("")
    return res`,
        typescript: `function generateBinaryStrings(n: number): string[] {
    const res: string[] = [];
    function backtrack(curr: string): void {
        if (curr.length === n) {
            res.push(curr);
            return;
        }
        backtrack(curr + "0");
        if (curr.length === 0 || curr[curr.length - 1] !== "1") {
            backtrack(curr + "1");
        }
    }
    backtrack("");
    return res;
}`
      }
    }
  },

  'generate-parentheses': {
    step: 'Step 7.2',
    statement: 'Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
    examples: [
      { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]' },
      { input: 'n = 1', output: '["()"]' }
    ],
    constraints: ['1 <= n <= 8'],
    optimalSolution: {
      title: 'Backtracking with Open & Close Bracket Counters',
      intuition: 'We can add an open bracket \'(\' if openCount < n. We can add a closing bracket \')\' only if closeCount < openCount.',
      steps: [
        '1. If current string length == 2 * n: add to result and return.',
        '2. If open < n: backtrack(curr + "(", open + 1, close).',
        '3. If close < open: backtrack(curr + ")", open, close + 1).'
      ],
      timeComplexity: 'O(4^N / sqrt(N)) — Catalan Number C(N)',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `class Solution {
public:
    void backtrack(int open, int close, int n, string& current, vector<string>& result) {
        if (current.length() == 2 * n) {
            result.push_back(current);
            return;
        }
        if (open < n) {
            current.push_back('(');
            backtrack(open + 1, close, n, current, result);
            current.pop_back();
        }
        if (close < open) {
            current.push_back(')');
            backtrack(open, close + 1, n, current, result);
            current.pop_back();
        }
    }

    vector<string> generateParenthesis(int n) {
        vector<string> result;
        string current = "";
        backtrack(0, 0, n, current, result);
        return result;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void backtrack(int open, int close, int n, StringBuilder sb, List<String> result) {
        if (sb.length() == 2 * n) {
            result.add(sb.toString());
            return;
        }
        if (open < n) {
            sb.append('(');
            backtrack(open + 1, close, n, sb, result);
            sb.deleteCharAt(sb.length() - 1);
        }
        if (close < open) {
            sb.append(')');
            backtrack(open, close + 1, n, sb, result);
            sb.deleteCharAt(sb.length() - 1);
        }
    }

    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(0, 0, n, new StringBuilder(), result);
        return result;
    }
}`,
        python: `class Solution:
    def generateParenthesis(self, n: int) -> list[str]:
        result = []
        def backtrack(open_cnt: int, close_cnt: int, current: list[str]):
            if len(current) == 2 * n:
                result.append("".join(current))
                return
            if open_cnt < n:
                current.append("(")
                backtrack(open_cnt + 1, close_cnt, current)
                current.pop()
            if close_cnt < open_cnt:
                current.append(")")
                backtrack(open_cnt, close_cnt + 1, current)
                current.pop()
        backtrack(0, 0, [])
        return result`,
        typescript: `function generateParenthesis(n: number): string[] {
    const result: string[] = [];
    function backtrack(open: number, close: number, curr: string): void {
        if (curr.length === 2 * n) {
            result.push(curr);
            return;
        }
        if (open < n) backtrack(open + 1, close, curr + "(");
        if (close < open) backtrack(open, close + 1, curr + ")");
    }
    backtrack(0, 0, "");
    return result;
}`
      }
    }
  },

  'subsets': {
    step: 'Step 7.2',
    statement: 'Given an integer array `nums` of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets.',
    examples: [
      { input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' },
      { input: 'nums = [0]', output: '[[],[0]]' }
    ],
    constraints: ['1 <= nums.length <= 10', '-10 <= nums[i] <= 10'],
    optimalSolution: {
      title: 'Pick / Don\'t Pick Recursion (Backtracking)',
      intuition: 'For each element at index `i`, we have two decisions: include it in the current subset, or exclude it. Explore both branches.',
      steps: [
        '1. If index == nums.length: add copy of current subset to result.',
        '2. Include nums[index]: push to current, recurse(index + 1), pop from current.',
        '3. Exclude nums[index]: recurse(index + 1).'
      ],
      timeComplexity: 'O(2^N * N)',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `class Solution {
public:
    void backtrack(int index, vector<int>& nums, vector<int>& current, vector<vector<int>>& result) {
        if (index == nums.size()) {
            result.push_back(current);
            return;
        }
        // Pick
        current.push_back(nums[index]);
        backtrack(index + 1, nums, current, result);
        current.pop_back(); // Backtrack
        
        // Don't Pick
        backtrack(index + 1, nums, current, result);
    }

    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> current;
        backtrack(0, nums, current, result);
        return result;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void backtrack(int index, int[] nums, List<Integer> current, List<List<Integer>> result) {
        if (index == nums.length) {
            result.add(new ArrayList<>(current));
            return;
        }
        // Pick
        current.add(nums[index]);
        backtrack(index + 1, nums, current, result);
        current.remove(current.size() - 1);
        
        // Don't Pick
        backtrack(index + 1, nums, current, result);
    }

    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(0, nums, new ArrayList<>(), result);
        return result;
    }
}`,
        python: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        result = []
        def backtrack(index: int, curr: list[int]):
            if index == len(nums):
                result.append(list(curr))
                return
            # Pick
            curr.append(nums[index])
            backtrack(index + 1, curr)
            curr.pop()
            # Don't Pick
            backtrack(index + 1, curr)
        backtrack(0, [])
        return result`,
        typescript: `function subsets(nums: number[]): number[][] {
    const result: number[][] = [];
    function backtrack(index: number, curr: number[]): void {
        if (index === nums.length) {
            result.push([...curr]);
            return;
        }
        curr.push(nums[index]);
        backtrack(index + 1, curr);
        curr.pop();
        backtrack(index + 1, curr);
    }
    backtrack(0, []);
    return result;
}`
      }
    }
  },

  'combination-sum': {
    step: 'Step 7.2',
    statement: 'Given an array of distinct integers `candidates` and a `target` integer, return a list of all unique combinations where candidate numbers sum to target. The same number may be chosen unlimited times.',
    examples: [
      { input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]', explanation: '2+2+3 = 7, 7 = 7.' }
    ],
    constraints: ['1 <= candidates.length <= 30', '2 <= candidates[i] <= 40', '1 <= target <= 40'],
    optimalSolution: {
      title: 'Unlimited Choice Recursion Tree',
      intuition: 'At index i, if candidates[i] <= target, we can pick candidates[i] and stay at index i (enabling reuse). Alternatively, move to index i+1 without picking.',
      steps: [
        '1. Base case: If index == candidates.length: if target == 0 add current to result.',
        '2. Pick branch (if candidates[index] <= target): push, recurse(index, target - candidates[index]), pop.',
        '3. Don\'t pick branch: recurse(index + 1, target).'
      ],
      timeComplexity: 'O(2^T * K) where T is target/min(candidates)',
      spaceComplexity: 'O(T) call stack',
      code: {
        cpp: `class Solution {
public:
    void findCombinations(int ind, int target, vector<int>& arr, vector<int>& ds, vector<vector<int>>& ans) {
        if (ind == arr.size()) {
            if (target == 0) ans.push_back(ds);
            return;
        }
        // Pick element
        if (arr[ind] <= target) {
            ds.push_back(arr[ind]);
            findCombinations(ind, target - arr[ind], arr, ds, ans);
            ds.pop_back();
        }
        // Don't pick element
        findCombinations(ind + 1, target, arr, ds, ans);
    }

    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        vector<vector<int>> ans;
        vector<int> ds;
        findCombinations(0, target, candidates, ds, ans);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void findCombinations(int ind, int target, int[] arr, List<Integer> ds, List<List<Integer>> ans) {
        if (ind == arr.length) {
            if (target == 0) ans.add(new ArrayList<>(ds));
            return;
        }
        if (arr[ind] <= target) {
            ds.add(arr[ind]);
            findCombinations(ind, target - arr[ind], arr, ds, ans);
            ds.remove(ds.size() - 1);
        }
        findCombinations(ind + 1, target, arr, ds, ans);
    }

    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> ans = new ArrayList<>();
        findCombinations(0, target, candidates, new ArrayList<>(), ans);
        return ans;
    }
}`,
        python: `class Solution:
    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
        ans = []
        def find_combinations(ind: int, curr_target: int, ds: list[int]):
            if ind == len(candidates):
                if curr_target == 0:
                    ans.append(list(ds))
                return
            if candidates[ind] <= curr_target:
                ds.append(candidates[ind])
                find_combinations(ind, curr_target - candidates[ind], ds)
                ds.pop()
            find_combinations(ind + 1, curr_target, ds)
        find_combinations(0, target, [])
        return ans`,
        typescript: `function combinationSum(candidates: number[], target: number): number[][] {
    const ans: number[][] = [];
    function backtrack(ind: number, currTarget: number, ds: number[]): void {
        if (ind === candidates.length) {
            if (currTarget === 0) ans.push([...ds]);
            return;
        }
        if (candidates[ind] <= currTarget) {
            ds.push(candidates[ind]);
            backtrack(ind, currTarget - candidates[ind], ds);
            ds.pop();
        }
        backtrack(ind + 1, currTarget, ds);
    }
    backtrack(0, target, []);
    return ans;
}`
      }
    }
  },

  'combination-sum-ii': {
    step: 'Step 7.2',
    statement: 'Given a collection of candidate numbers `candidates` (which may contain duplicates) and a `target` number, find all unique combinations where candidates sum to target. Each number may only be used once.',
    examples: [
      { input: 'candidates = [10,1,2,7,6,1,5], target = 8', output: '[[1,1,6],[1,2,5],[1,7],[2,6]]' }
    ],
    constraints: ['1 <= candidates.length <= 100', '1 <= target <= 30'],
    optimalSolution: {
      title: 'Sorted Loop with Duplicate Skipping',
      intuition: 'Sort array first. In a for-loop from `ind` to `n-1`, skip duplicate elements (`if (i > ind && arr[i] == arr[i-1]) continue;`) to guarantee uniqueness.',
      steps: [
        '1. Sort candidates.',
        '2. backtrack(ind, target): if target == 0 add ds to ans.',
        '3. For i from ind to n-1: if i > ind && candidates[i] == candidates[i-1] continue. If candidates[i] > target break.',
        '4. push, recurse(i + 1, target - candidates[i]), pop.'
      ],
      timeComplexity: 'O(2^N * K)',
      spaceComplexity: 'O(K) auxiliary recursion stack',
      code: {
        cpp: `class Solution {
public:
    void findCombinations(int ind, int target, vector<int>& arr, vector<int>& ds, vector<vector<int>>& ans) {
        if (target == 0) {
            ans.push_back(ds);
            return;
        }
        for (int i = ind; i < arr.size(); i++) {
            if (i > ind && arr[i] == arr[i - 1]) continue; // Skip duplicates
            if (arr[i] > target) break;
            ds.push_back(arr[i]);
            findCombinations(i + 1, target - arr[i], arr, ds, ans);
            ds.pop_back();
        }
    }

    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> ans;
        vector<int> ds;
        findCombinations(0, target, candidates, ds, ans);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void findCombinations(int ind, int target, int[] arr, List<Integer> ds, List<List<Integer>> ans) {
        if (target == 0) {
            ans.add(new ArrayList<>(ds));
            return;
        }
        for (int i = ind; i < arr.length; i++) {
            if (i > ind && arr[i] == arr[i - 1]) continue;
            if (arr[i] > target) break;
            ds.add(arr[i]);
            findCombinations(i + 1, target - arr[i], arr, ds, ans);
            ds.remove(ds.size() - 1);
        }
    }

    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> ans = new ArrayList<>();
        findCombinations(0, target, candidates, new ArrayList<>(), ans);
        return ans;
    }
}`,
        python: `class Solution:
    def combinationSum2(self, candidates: list[int], target: int) -> list[list[int]]:
        candidates.sort()
        ans = []
        def backtrack(ind: int, curr_target: int, ds: list[int]):
            if curr_target == 0:
                ans.append(list(ds))
                return
            for i in range(ind, len(candidates)):
                if i > ind and candidates[i] == candidates[i - 1]:
                    continue
                if candidates[i] > curr_target:
                    break
                ds.append(candidates[i])
                backtrack(i + 1, curr_target - candidates[i], ds)
                ds.pop()
        backtrack(0, target, [])
        return ans`,
        typescript: `function combinationSum2(candidates: number[], target: number): number[][] {
    candidates.sort((a, b) => a - b);
    const ans: number[][] = [];
    function backtrack(ind: number, currTarget: number, ds: number[]): void {
        if (currTarget === 0) {
            ans.push([...ds]);
            return;
        }
        for (let i = ind; i < candidates.length; i++) {
            if (i > ind && candidates[i] === candidates[i - 1]) continue;
            if (candidates[i] > currTarget) break;
            ds.push(candidates[i]);
            backtrack(i + 1, currTarget - candidates[i], ds);
            ds.pop();
        }
    }
    backtrack(0, target, []);
    return ans;
}`
      }
    }
  },

  'subset-sum-i': {
    step: 'Step 7.2',
    statement: 'Given an array of `N` integers, return the sum of all subsets in non-decreasing sorted order.',
    examples: [
      { input: 'arr = [2, 3]', output: '[0, 2, 3, 5]', explanation: 'Subsets: [] -> 0, [2] -> 2, [3] -> 3, [2, 3] -> 5.' }
    ],
    constraints: ['1 <= N <= 15', '0 <= arr[i] <= 10^4'],
    optimalSolution: {
      title: 'Subset Sums Recursion',
      intuition: 'Each element can either be added to the running sum or excluded. At base index N, collect sum.',
      steps: [
        '1. If ind == N: add sum to result list, return.',
        '2. Pick: recurse(ind + 1, sum + arr[ind]).',
        '3. Don\'t pick: recurse(ind + 1, sum).',
        '4. Sort result list before returning.'
      ],
      timeComplexity: 'O(2^N + 2^N log(2^N))',
      spaceComplexity: 'O(2^N)',
      code: {
        cpp: `void subsetSumsHelper(int ind, int sum, const vector<int>& arr, int n, vector<int>& sumSubset) {
    if (ind == n) {
        sumSubset.push_back(sum);
        return;
    }
    // Pick
    subsetSumsHelper(ind + 1, sum + arr[ind], arr, n, sumSubset);
    // Don't Pick
    subsetSumsHelper(ind + 1, sum, arr, n, sumSubset);
}

vector<int> subsetSums(vector<int> arr, int n) {
    vector<int> sumSubset;
    subsetSumsHelper(0, 0, arr, n, sumSubset);
    sort(sumSubset.begin(), sumSubset.end());
    return sumSubset;
}`,
        java: `import java.util.*;

public class Solution {
    private static void subsetSumsHelper(int ind, int sum, int[] arr, int n, ArrayList<Integer> sumSubset) {
        if (ind == n) {
            sumSubset.add(sum);
            return;
        }
        subsetSumsHelper(ind + 1, sum + arr[ind], arr, n, sumSubset);
        subsetSumsHelper(ind + 1, sum, arr, n, sumSubset);
    }

    public static ArrayList<Integer> subsetSums(int[] arr, int n) {
        ArrayList<Integer> sumSubset = new ArrayList<>();
        subsetSumsHelper(0, 0, arr, n, sumSubset);
        Collections.sort(sumSubset);
        return sumSubset;
    }
}`,
        python: `def subset_sums(arr: list[int], n: int) -> list[int]:
    res = []
    def helper(ind: int, total: int):
        if ind == n:
            res.append(total)
            return
        helper(ind + 1, total + arr[ind])
        helper(ind + 1, total)
    helper(0, 0)
    res.sort()
    return res`,
        typescript: `function subsetSums(arr: number[], n: number): number[] {
    const res: number[] = [];
    function helper(ind: number, total: number): void {
        if (ind === n) {
            res.push(total);
            return;
        }
        helper(ind + 1, total + arr[ind]);
        helper(ind + 1, total);
    }
    helper(0, 0);
    res.sort((a, b) => a - b);
    return res;
}`
      }
    }
  },

  'subsets-ii': {
    step: 'Step 7.2',
    statement: 'Given an integer array `nums` that may contain duplicate elements, return all possible unique subsets (the power set).',
    examples: [
      { input: 'nums = [1,2,2]', output: '[[],[1],[1,2],[1,2,2],[2],[2,2]]' }
    ],
    constraints: ['1 <= nums.length <= 10', '-10 <= nums[i] <= 10'],
    optimalSolution: {
      title: 'Backtracking with Loop Deduplication',
      intuition: 'Sort array. At recursion level `ind`, iterate `i` from `ind` to `n-1`. Skip duplicate elements at the same recursion depth.',
      steps: [
        '1. Sort nums.',
        '2. Add copy of ds to ans.',
        '3. Loop i from ind to n-1: if i > ind && nums[i] == nums[i-1] continue.',
        '4. push, recurse(i + 1), pop.'
      ],
      timeComplexity: 'O(2^N * N)',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `class Solution {
public:
    void findSubsets(int ind, vector<int>& nums, vector<int>& ds, vector<vector<int>>& ans) {
        ans.push_back(ds);
        for (int i = ind; i < nums.size(); i++) {
            if (i != ind && nums[i] == nums[i - 1]) continue;
            ds.push_back(nums[i]);
            findSubsets(i + 1, nums, ds, ans);
            ds.pop_back();
        }
    }

    vector<vector<int>> subsetsWithDup(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> ans;
        vector<int> ds;
        findSubsets(0, nums, ds, ans);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void findSubsets(int ind, int[] nums, List<Integer> ds, List<List<Integer>> ans) {
        ans.add(new ArrayList<>(ds));
        for (int i = ind; i < nums.length; i++) {
            if (i != ind && nums[i] == nums[i - 1]) continue;
            ds.add(nums[i]);
            findSubsets(i + 1, nums, ds, ans);
            ds.remove(ds.size() - 1);
        }
    }

    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> ans = new ArrayList<>();
        findSubsets(0, nums, new ArrayList<>(), ans);
        return ans;
    }
}`,
        python: `class Solution:
    def subsetsWithDup(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        ans = []
        def backtrack(ind: int, ds: list[int]):
            ans.append(list(ds))
            for i in range(ind, len(nums)):
                if i != ind and nums[i] == nums[i - 1]:
                    continue
                ds.append(nums[i])
                backtrack(i + 1, ds)
                ds.pop()
        backtrack(0, [])
        return ans`,
        typescript: `function subsetsWithDup(nums: number[]): number[][] {
    nums.sort((a, b) => a - b);
    const ans: number[][] = [];
    function backtrack(ind: number, ds: number[]): void {
        ans.push([...ds]);
        for (let i = ind; i < nums.length; i++) {
            if (i !== ind && nums[i] === nums[i - 1]) continue;
            ds.push(nums[i]);
            backtrack(i + 1, ds);
            ds.pop();
        }
    }
    backtrack(0, []);
    return ans;
}`
      }
    }
  },

  'n-queens': {
    step: 'Step 7.3',
    statement: 'The N-Queens puzzle is the problem of placing `N` non-attacking chess queens on an `N x N` chessboard. Return all distinct solutions.',
    examples: [
      { input: 'n = 4', output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]' }
    ],
    constraints: ['1 <= n <= 9'],
    optimalSolution: {
      title: 'Branch & Bound with Hash Lookups for Diagonals',
      intuition: 'Place one queen per column. Use three boolean hash tables (`leftRow`, `upperDiagonal` indexed by `n - 1 + col - row`, `lowerDiagonal` indexed by `row + col`) for O(1) safety checks.',
      steps: [
        '1. If col == n: record board state.',
        '2. For row from 0 to n-1: check leftRow[row], lowerDiagonal[row + col], upperDiagonal[n - 1 + col - row].',
        '3. If safe: mark visited, board[row][col] = \'Q\', recurse(col + 1), unmark visited and backtrack.'
      ],
      timeComplexity: 'O(N!) factorial',
      spaceComplexity: 'O(N) for board and diagonal hash tables',
      code: {
        cpp: `class Solution {
public:
    void solve(int col, vector<string>& board, vector<vector<string>>& ans,
               vector<int>& leftRow, vector<int>& upperDiag, vector<int>& lowerDiag, int n) {
        if (col == n) {
            ans.push_back(board);
            return;
        }
        for (int row = 0; row < n; row++) {
            if (leftRow[row] == 0 && lowerDiag[row + col] == 0 && upperDiag[n - 1 + col - row] == 0) {
                board[row][col] = 'Q';
                leftRow[row] = 1;
                lowerDiag[row + col] = 1;
                upperDiag[n - 1 + col - row] = 1;

                solve(col + 1, board, ans, leftRow, upperDiag, lowerDiag, n);

                board[row][col] = '.';
                leftRow[row] = 0;
                lowerDiag[row + col] = 0;
                upperDiag[n - 1 + col - row] = 0;
            }
        }
    }

    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> ans;
        vector<string> board(n, string(n, '.'));
        vector<int> leftRow(n, 0), upperDiag(2 * n - 1, 0), lowerDiag(2 * n - 1, 0);
        solve(0, board, ans, leftRow, upperDiag, lowerDiag, n);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void solve(int col, char[][] board, List<List<String>> ans, int[] leftRow, int[] upperDiag, int[] lowerDiag, int n) {
        if (col == n) {
            List<String> res = new ArrayList<>();
            for (char[] row : board) res.add(new String(row));
            ans.add(res);
            return;
        }
        for (int row = 0; row < n; row++) {
            if (leftRow[row] == 0 && lowerDiag[row + col] == 0 && upperDiag[n - 1 + col - row] == 0) {
                board[row][col] = 'Q';
                leftRow[row] = 1; lowerDiag[row + col] = 1; upperDiag[n - 1 + col - row] = 1;
                solve(col + 1, board, ans, leftRow, upperDiag, lowerDiag, n);
                board[row][col] = '.';
                leftRow[row] = 0; lowerDiag[row + col] = 0; upperDiag[n - 1 + col - row] = 0;
            }
        }
    }

    public List<List<String>> solveNQueens(int n) {
        List<List<String>> ans = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        int[] leftRow = new int[n], upperDiag = new int[2 * n - 1], lowerDiag = new int[2 * n - 1];
        solve(0, board, ans, leftRow, upperDiag, lowerDiag, n);
        return ans;
    }
}`,
        python: `class Solution:
    def solveNQueens(self, n: int) -> list[list[str]]:
        ans = []
        board = [["."] * n for _ in range(n)]
        left_row = [0] * n
        upper_diag = [0] * (2 * n - 1)
        lower_diag = [0] * (2 * n - 1)

        def solve(col: int):
            if col == n:
                ans.append(["".join(row) for row in board])
                return
            for row in range(n):
                if left_row[row] == 0 and lower_diag[row + col] == 0 and upper_diag[n - 1 + col - row] == 0:
                    board[row][col] = "Q"
                    left_row[row] = lower_diag[row + col] = upper_diag[n - 1 + col - row] = 1
                    solve(col + 1)
                    board[row][col] = "."
                    left_row[row] = lower_diag[row + col] = upper_diag[n - 1 + col - row] = 0

        solve(0)
        return ans`,
        typescript: `function solveNQueens(n: number): string[][] {
    const ans: string[][] = [];
    const board: string[][] = Array.from({ length: n }, () => Array(n).fill("."));
    const leftRow = new Array(n).fill(0);
    const upperDiag = new Array(2 * n - 1).fill(0);
    const lowerDiag = new Array(2 * n - 1).fill(0);

    function solve(col: number): void {
        if (col === n) {
            ans.push(board.map(r => r.join("")));
            return;
        }
        for (let row = 0; row < n; row++) {
            if (leftRow[row] === 0 && lowerDiag[row + col] === 0 && upperDiag[n - 1 + col - row] === 0) {
                board[row][col] = "Q";
                leftRow[row] = 1; lowerDiag[row + col] = 1; upperDiag[n - 1 + col - row] = 1;
                solve(col + 1);
                board[row][col] = ".";
                leftRow[row] = 0; lowerDiag[row + col] = 0; upperDiag[n - 1 + col - row] = 0;
            }
        }
    }
    solve(0);
    return ans;
}`
      }
    }
  },

  'sudoku-solver': {
    step: 'Step 7.3',
    statement: 'Write a program to solve a Sudoku puzzle by filling empty cells (\'.\') following standard rules: each digit 1-9 must occur once in each row, column, and 3x3 sub-box.',
    examples: [
      { input: '9x9 valid Sudoku board with empty \'.\' cells', output: 'Solved 9x9 board with all valid digits 1-9' }
    ],
    constraints: ['board.length == 9', 'board[i].length == 9', 'Exactly one unique solution exists.'],
    optimalSolution: {
      title: 'Backtracking Search with Validity Checks',
      intuition: 'Iterate through all cells. For the first empty cell, attempt placing digits \'1\' through \'9\'. If valid, recurse. If recursion returns true, puzzle is solved.',
      steps: [
        '1. Loop i from 0 to 8, j from 0 to 8.',
        '2. If board[i][j] == \'.\':',
        '   a. For c from \'1\' to \'9\':',
        '      i. If isValid(board, i, j, c): board[i][j] = c. If solve(board) return true. board[i][j] = \'.\'.',
        '   b. Return false if no digit fits.',
        '3. Return true when all cells filled.'
      ],
      timeComplexity: 'O(9^(empty cells))',
      spaceComplexity: 'O(1) auxiliary matrix modifications (O(81) call stack)',
      code: {
        cpp: `class Solution {
public:
    bool isValid(vector<vector<char>>& board, int row, int col, char c) {
        for (int i = 0; i < 9; i++) {
            if (board[row][i] == c) return false;
            if (board[i][col] == c) return false;
            if (board[3 * (row / 3) + i / 3][3 * (col / 3) + i % 3] == c) return false;
        }
        return true;
    }

    bool solve(vector<vector<char>>& board) {
        for (int i = 0; i < 9; i++) {
            for (int j = 0; j < 9; j++) {
                if (board[i][j] == '.') {
                    for (char c = '1'; c <= '9'; c++) {
                        if (isValid(board, i, j, c)) {
                            board[i][j] = c;
                            if (solve(board)) return true;
                            board[i][j] = '.'; // Backtrack
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    void solveSudoku(vector<vector<char>>& board) {
        solve(board);
    }
};`,
        java: `class Solution {
    private boolean isValid(char[][] board, int row, int col, char c) {
        for (int i = 0; i < 9; i++) {
            if (board[row][i] == c) return false;
            if (board[i][col] == c) return false;
            if (board[3 * (row / 3) + i / 3][3 * (col / 3) + i % 3] == c) return false;
        }
        return true;
    }

    public boolean solve(char[][] board) {
        for (int i = 0; i < 9; i++) {
            for (int j = 0; j < 9; j++) {
                if (board[i][j] == '.') {
                    for (char c = '1'; c <= '9'; c++) {
                        if (isValid(board, i, j, c)) {
                            board[i][j] = c;
                            if (solve(board)) return true;
                            board[i][j] = '.';
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    public void solveSudoku(char[][] board) {
        solve(board);
    }
}`,
        python: `class Solution:
    def solveSudoku(self, board: list[list[str]]) -> None:
        def is_valid(row: int, col: int, c: str) -> bool:
            for i in range(9):
                if board[row][i] == c: return False
                if board[i][col] == c: return False
                if board[3 * (row // 3) + i // 3][3 * (col // 3) + i % 3] == c: return False
            return True

        def solve() -> bool:
            for i in range(9):
                for j in range(9):
                    if board[i][j] == ".":
                        for d in range(1, 10):
                            c = str(d)
                            if is_valid(i, j, c):
                                board[i][j] = c
                                if solve(): return True
                                board[i][j] = "."
                        return False
            return True

        solve()`,
        typescript: `function solveSudoku(board: string[][]): void {
    function isValid(row: number, col: number, c: string): boolean {
        for (let i = 0; i < 9; i++) {
            if (board[row][i] === c) return false;
            if (board[i][col] === c) return false;
            if (board[3 * Math.floor(row / 3) + Math.floor(i / 3)][3 * Math.floor(col / 3) + (i % 3)] === c) return false;
        }
        return true;
    }

    function solve(): boolean {
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                if (board[i][j] === ".") {
                    for (let d = 1; d <= 9; d++) {
                        const c = d.toString();
                        if (isValid(i, j, c)) {
                            board[i][j] = c;
                            if (solve()) return true;
                            board[i][j] = ".";
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }
    solve();
}`
      }
    }
  },

  'rat-in-a-maze-problem': {
    step: 'Step 7.3',
    statement: 'Consider a rat placed at (0, 0) in a square matrix `m` of order `N`. The rat has to reach destination at (N-1, N-1). Find all possible paths the rat can take (D: Down, L: Left, R: Right, U: Up).',
    examples: [
      { input: 'm = [[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]], N = 4', output: '["DDRDRR", "DRDDRR"]' }
    ],
    constraints: ['2 <= N <= 5', '0 <= m[i][j] <= 1'],
    optimalSolution: {
      title: '4-Directional Backtracking with Visited Tracking',
      intuition: 'Explore all 4 directions in lexicographical order (D, L, R, U). Mark cell visited before recursing and unmark during backtracking.',
      steps: [
        '1. If (row, col) == (n-1, n-1): add path to answer, return.',
        '2. Use dir vectors: di = [+1, 0, 0, -1], dj = [0, -1, +1, 0], dirStr = "DLRU".',
        '3. For each direction: nextI = row + di[k], nextJ = col + dj[k].',
        '4. If next coordinates inside grid, unvisited, and m[nextI][nextJ] == 1: mark visited, recurse, unmark.'
      ],
      timeComplexity: 'O(4^(N^2))',
      spaceComplexity: 'O(N^2) visited matrix and recursion stack',
      code: {
        cpp: `void solve(int i, int j, vector<vector<int>>& m, int n, vector<string>& ans, string move, vector<vector<int>>& vis) {
    if (i == n - 1 && j == n - 1) {
        ans.push_back(move);
        return;
    }
    string dir = "DLRU";
    int di[] = {+1, 0, 0, -1};
    int dj[] = {0, -1, +1, 0};
    for (int ind = 0; ind < 4; ind++) {
        int nexti = i + di[ind];
        int nextj = j + dj[ind];
        if (nexti >= 0 && nextj >= 0 && nexti < n && nextj < n && !vis[nexti][nextj] && m[nexti][nextj] == 1) {
            vis[i][j] = 1;
            solve(nexti, nextj, m, n, ans, move + dir[ind], vis);
            vis[i][j] = 0; // Backtrack
        }
    }
}

vector<string> findPath(vector<vector<int>>& m, int n) {
    vector<string> ans;
    if (m[0][0] == 0 || m[n - 1][n - 1] == 0) return ans;
    vector<vector<int>> vis(n, vector<int>(n, 0));
    solve(0, 0, m, n, ans, "", vis);
    return ans;
}`,
        java: `import java.util.*;

public class Solution {
    private static void solve(int i, int j, int[][] m, int n, ArrayList<String> ans, String move, int[][] vis) {
        if (i == n - 1 && j == n - 1) {
            ans.add(move);
            return;
        }
        int[] di = {+1, 0, 0, -1};
        int[] dj = {0, -1, +1, 0};
        String dir = "DLRU";
        for (int ind = 0; ind < 4; ind++) {
            int nexti = i + di[ind], nextj = j + dj[ind];
            if (nexti >= 0 && nextj >= 0 && nexti < n && nextj < n && vis[nexti][nextj] == 0 && m[nexti][nextj] == 1) {
                vis[i][j] = 1;
                solve(nexti, nextj, m, n, ans, move + dir.charAt(ind), vis);
                vis[i][j] = 0;
            }
        }
    }

    public static ArrayList<String> findPath(int[][] m, int n) {
        ArrayList<String> ans = new ArrayList<>();
        if (m[0][0] == 0 || m[n - 1][n - 1] == 0) return ans;
        int[][] vis = new int[n][n];
        solve(0, 0, m, n, ans, "", vis);
        return ans;
    }
}`,
        python: `def find_path(m: list[list[int]], n: int) -> list[str]:
    ans = []
    if m[0][0] == 0 or m[n-1][n-1] == 0:
        return ans
    vis = [[0] * n for _ in range(n)]
    di = [+1, 0, 0, -1]
    dj = [0, -1, +1, 0]
    direction = "DLRU"

    def solve(i: int, j: int, move: str):
        if i == n - 1 and j == n - 1:
            ans.append(move)
            return
        for ind in range(4):
            ni, nj = i + di[ind], j + dj[ind]
            if 0 <= ni < n and 0 <= nj < n and not vis[ni][nj] and m[ni][nj] == 1:
                vis[i][j] = 1
                solve(ni, nj, move + direction[ind])
                vis[i][j] = 0

    solve(0, 0, "")
    return ans`,
        typescript: `function findPath(m: number[][], n: number): string[] {
    const ans: string[] = [];
    if (m[0][0] === 0 || m[n - 1][n - 1] === 0) return ans;
    const vis: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
    const di = [+1, 0, 0, -1];
    const dj = [0, -1, +1, 0];
    const direction = "DLRU";

    function solve(i: number, j: number, move: string): void {
        if (i === n - 1 && j === n - 1) {
            ans.push(move);
            return;
        }
        for (let ind = 0; ind < 4; ind++) {
            const ni = i + di[ind];
            const nj = j + dj[ind];
            if (ni >= 0 && nj >= 0 && ni < n && nj < n && vis[ni][nj] === 0 && m[ni][nj] === 1) {
                vis[i][j] = 1;
                solve(ni, nj, move + direction[ind]);
                vis[i][j] = 0;
            }
        }
    }
    solve(0, 0, "");
    return ans;
}`
      }
    }
  }
};
