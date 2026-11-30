import { StriverProblemData } from '../striverSolutionsLibrary';

export const BACKTRACKING_SOLUTIONS: Record<string, StriverProblemData> = {
  'subsets': {
    statement: 'Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.',
    examples: [
      { input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' },
      { input: 'nums = [0]', output: '[[],[0]]' }
    ],
    constraints: [
      '1 <= nums.length <= 10',
      '-10 <= nums[i] <= 10',
      'All the numbers of nums are unique.'
    ],
    optimalSolution: {
      intuition: 'Backtracking Pick/Not-Pick (Striver TakeUForward): At each index `i`, we make two choices: include `nums[i]` in the current subset, or exclude it. Explore both paths recursively until base case `i == nums.size()`.',
      steps: [
        '1. Define helper `findSubsets(index, currentList, ans, nums)`:',
        '   - If `index == nums.size()`: add `currentList` to `ans`, return.',
        '   - Pick choice: `currentList.push_back(nums[index])`, `findSubsets(index + 1, ...)`, `currentList.pop_back()`.',
        '   - Not-pick choice: `findSubsets(index + 1, currentList, ...)`.',
        '2. Call `findSubsets(0, [], ans, nums)` and return `ans`.'
      ],
      timeComplexity: 'O(2^N * N) — 2^N subsets, each copied in O(N) time.',
      spaceComplexity: 'O(N) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
    void backtrack(int idx, vector<int>& cur, vector<vector<int>>& ans, const vector<int>& nums) {
        if (idx == nums.size()) {
            ans.push_back(cur);
            return;
        }
        // Pick
        cur.push_back(nums[idx]);
        backtrack(idx + 1, cur, ans, nums);
        cur.pop_back();
        
        // Not pick
        backtrack(idx + 1, cur, ans, nums);
    }
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> ans;
        vector<int> cur;
        backtrack(0, cur, ans, nums);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void backtrack(int idx, List<Integer> cur, List<List<Integer>> ans, int[] nums) {
        if (idx == nums.length) {
            ans.add(new ArrayList<>(cur));
            return;
        }
        cur.add(nums[idx]);
        backtrack(idx + 1, cur, ans, nums);
        cur.remove(cur.size() - 1);
        backtrack(idx + 1, cur, ans, nums);
    }

    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> ans = new ArrayList<>();
        backtrack(0, new ArrayList<>(), ans, nums);
        return ans;
    }
}`,
        python: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        ans = []
        cur = []
        
        def backtrack(idx):
            if idx == len(nums):
                ans.append(list(cur))
                return
            cur.append(nums[idx])
            backtrack(idx + 1)
            cur.pop()
            backtrack(idx + 1)
            
        backtrack(0)
        return ans`,
        typescript: `function subsets(nums: number[]): number[][] {
  const ans: number[][] = [];
  const cur: number[] = [];
  
  function backtrack(idx: number) {
    if (idx === nums.length) {
      ans.push([...cur]);
      return;
    }
    cur.push(nums[idx]);
    backtrack(idx + 1);
    cur.pop();
    backtrack(idx + 1);
  }
  
  backtrack(0);
  return ans;
}`
      }
    }
  },

  'combination-sum': {
    statement: 'Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order. The same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.',
    examples: [
      { input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]', explanation: '2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times. 7 is a candidate, and 7 = 7.' },
      { input: 'candidates = [2,3,5], target = 8', output: '[[2,2,2,2],[2,3,3],[3,5]]' },
      { input: 'candidates = [2], target = 1', output: '[]' }
    ],
    constraints: [
      '1 <= candidates.length <= 30',
      '2 <= candidates[i] <= 40',
      'All elements of candidates are distinct.',
      '1 <= target <= 40'
    ],
    optimalSolution: {
      intuition: 'Backtracking with Unlimited Re-use (Striver TakeUForward): At index `idx`, if `candidates[idx] <= target`, pick `candidates[idx]` and stay at index `idx` (since unlimited reuse is permitted). In the not-pick branch, increment `idx + 1` to move to the next candidate.',
      steps: [
        '1. Define recursive `findCombinations(idx, target, currentList, ans, candidates)`:',
        '   - Base Case: if `idx == candidates.size()`, if `target == 0` add `currentList` to `ans`, return.',
        '   - Pick Choice: if `candidates[idx] <= target`: add to `currentList`, recurse `findCombinations(idx, target - candidates[idx], ...)`, pop from `currentList`.',
        '   - Not Pick Choice: recurse `findCombinations(idx + 1, target, currentList, ...)`.'
      ],
      timeComplexity: 'O(2^T * K) — Where T is target and K is average combination length.',
      spaceComplexity: 'O(K) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
    void findCombination(int idx, int target, vector<int>& arr, vector<vector<int>>& ans, vector<int>& ds) {
        if (idx == arr.size()) {
            if (target == 0) ans.push_back(ds);
            return;
        }
        if (arr[idx] <= target) {
            ds.push_back(arr[idx]);
            findCombination(idx, target - arr[idx], arr, ans, ds);
            ds.pop_back();
        }
        findCombination(idx + 1, target, arr, ans, ds);
    }
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        vector<vector<int>> ans;
        vector<int> ds;
        findCombination(0, target, candidates, ans, ds);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void findCombination(int idx, int target, int[] arr, List<List<Integer>> ans, List<Integer> ds) {
        if (idx == arr.length) {
            if (target == 0) ans.add(new ArrayList<>(ds));
            return;
        }
        if (arr[idx] <= target) {
            ds.add(arr[idx]);
            findCombination(idx, target - arr[idx], arr, ans, ds);
            ds.remove(ds.size() - 1);
        }
        findCombination(idx + 1, target, arr, ans, ds);
    }

    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> ans = new ArrayList<>();
        findCombination(0, target, candidates, ans, new ArrayList<>());
        return ans;
    }
}`,
        python: `class Solution:
    def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
        ans = []
        ds = []
        
        def find_combination(idx, remaining):
            if idx == len(candidates):
                if remaining == 0:
                    ans.append(list(ds))
                return
            if candidates[idx] <= remaining:
                ds.append(candidates[idx])
                find_combination(idx, remaining - candidates[idx])
                ds.pop()
            find_combination(idx + 1, remaining)
            
        find_combination(0, target)
        return ans`,
        typescript: `function combinationSum(candidates: number[], target: number): number[][] {
  const ans: number[][] = [];
  const ds: number[] = [];
  
  function findCombination(idx: number, remaining: number) {
    if (idx === candidates.length) {
      if (remaining === 0) ans.push([...ds]);
      return;
    }
    if (candidates[idx] <= remaining) {
      ds.push(candidates[idx]);
      findCombination(idx, remaining - candidates[idx]);
      ds.pop();
    }
    findCombination(idx + 1, remaining);
  }
  
  findCombination(0, target);
  return ans;
}`
      }
    }
  },

  'permutations': {
    statement: 'Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.',
    examples: [
      { input: 'nums = [1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' },
      { input: 'nums = [0,1]', output: '[[0,1],[1,0]]' },
      { input: 'nums = [1]', output: '[[1]]' }
    ],
    constraints: [
      '1 <= nums.length <= 6',
      '-10 <= nums[i] <= 10',
      'All the integers of nums are unique.'
    ],
    optimalSolution: {
      intuition: 'In-Place Swap Backtracking (Striver TakeUForward): At index `idx`, swap `nums[idx]` with every `nums[i]` where `i >= idx`. Recurse on `idx + 1`, and swap back to restore state. This achieves O(1) auxiliary space without a visited map.',
      steps: [
        '1. Define recursive `permute(idx, nums, ans)`:',
        '   - If `idx == nums.size()`: add `nums` to `ans`, return.',
        '   - For i from `idx` to `nums.size() - 1`:',
        '       - `swap(nums[idx], nums[i])`.',
        '       - Recurse `permute(idx + 1, nums, ans)`.',
        '       - `swap(nums[idx], nums[i])` (backtrack).',
        '2. Call `permute(0, nums, ans)` and return `ans`.'
      ],
      timeComplexity: 'O(N! * N) — Generating all N! permutations.',
      spaceComplexity: 'O(N) — Recursion stack depth.',
      code: {
        cpp: `class Solution {
    void recurPermute(int index, vector<int>& nums, vector<vector<int>>& ans) {
        if (index == nums.size()) {
            ans.push_back(nums);
            return;
        }
        for (int i = index; i < nums.size(); i++) {
            swap(nums[index], nums[i]);
            recurPermute(index + 1, nums, ans);
            swap(nums[index], nums[i]);
        }
    }
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> ans;
        recurPermute(0, nums, ans);
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    private void recurPermute(int index, int[] nums, List<List<Integer>> ans) {
        if (index == nums.length) {
            List<Integer> ds = new ArrayList<>();
            for (int num : nums) ds.add(num);
            ans.add(ds);
            return;
        }
        for (int i = index; i < nums.length; i++) {
            swap(i, index, nums);
            recurPermute(index + 1, nums, ans);
            swap(i, index, nums);
        }
    }

    private void swap(int i, int j, int[] nums) {
        int t = nums[i];
        nums[i] = nums[j];
        nums[j] = t;
    }

    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> ans = new ArrayList<>();
        recurPermute(0, nums, ans);
        return ans;
    }
}`,
        python: `class Solution:
    def permute(self, nums: list[int]) -> list[list[int]]:
        ans = []
        
        def recur_permute(index):
            if index == len(nums):
                ans.append(list(nums))
                return
            for i in range(index, len(nums)):
                nums[index], nums[i] = nums[i], nums[index]
                recur_permute(index + 1)
                nums[index], nums[i] = nums[i], nums[index]
                
        recur_permute(0)
        return ans`,
        typescript: `function permute(nums: number[]): number[][] {
  const ans: number[][] = [];
  
  function recurPermute(index: number) {
    if (index === nums.length) {
      ans.push([...nums]);
      return;
    }
    for (let i = index; i < nums.length; i++) {
      [nums[index], nums[i]] = [nums[i], nums[index]];
      recurPermute(index + 1);
      [nums[index], nums[i]] = [nums[i], nums[index]];
    }
  }
  
  recurPermute(0);
  return ans;
}`
      }
    }
  }
};
