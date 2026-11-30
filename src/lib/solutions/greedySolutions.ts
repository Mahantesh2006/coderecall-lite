import { StriverProblemData } from '../striverSolutionsLibrary';

export const GREEDY_SOLUTIONS: Record<string, StriverProblemData> = {
  'jump-game': {
    statement: 'You are given an integer array nums. You are initially positioned at the array\'s first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.',
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: 'true', explanation: 'Jump 1 step from index 0 to 1, then 3 steps to the last index.' },
      { input: 'nums = [3,2,1,0,4]', output: 'false', explanation: 'You will always arrive at index 3 no matter what. Its maximum jump length is 0, which makes it impossible to reach the last index.' }
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '0 <= nums[i] <= 10^5'
    ],
    optimalSolution: {
      intuition: 'Greedy Max Reachable Index (Striver TakeUForward): Maintain a variable `maxIndex = 0`. As you iterate through the array at index `i`: if `i > maxIndex`, you cannot reach index `i`, so return false. Otherwise, update `maxIndex = max(maxIndex, i + nums[i])`. If `maxIndex >= nums.size() - 1`, return true.',
      steps: [
        '1. Initialize `maxIndex = 0`.',
        '2. For i from 0 to nums.size() - 1:',
        '   - If `i > maxIndex`: return false.',
        '   - `maxIndex = max(maxIndex, i + nums[i])`.',
        '   - If `maxIndex >= nums.size() - 1`: return true.',
        '3. Return true.'
      ],
      timeComplexity: 'O(N) — Single pass of length N.',
      spaceComplexity: 'O(1) — Constant space.',
      code: {
        cpp: `class Solution {
public:
    bool canJump(vector<int>& nums) {
        int maxIndex = 0;
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            if (i > maxIndex) return false;
            maxIndex = max(maxIndex, i + nums[i]);
            if (maxIndex >= n - 1) return true;
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean canJump(int[] nums) {
        int maxIndex = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxIndex) return false;
            maxIndex = Math.max(maxIndex, i + nums[i]);
            if (maxIndex >= nums.length - 1) return true;
        }
        return true;
    }
}`,
        python: `class Solution:
    def canJump(self, nums: list[int]) -> bool:
        max_index = 0
        for i, jump in enumerate(nums):
            if i > max_index:
                return False
            max_index = max(max_index, i + jump)
            if max_index >= len(nums) - 1:
                return True
        return True`,
        typescript: `function canJump(nums: number[]): boolean {
  let maxIndex = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxIndex) return false;
    maxIndex = Math.max(maxIndex, i + nums[i]);
    if (maxIndex >= nums.length - 1) return true;
  }
  return true;
}`
      }
    }
  },

  'jump-game-ii': {
    statement: 'You are given a 0-indexed array of integers nums of length n. You are initially positioned at nums[0]. Each element nums[i] represents the maximum length of a forward jump from index i. In other words, if you are at nums[i], you can jump to any nums[i + j] where: 0 <= j <= nums[i] and i + j < n. Return the minimum number of jumps to reach nums[n - 1].',
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: '2', explanation: 'The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index.' },
      { input: 'nums = [2,3,0,1,4]', output: '2' }
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '0 <= nums[i] <= 1000',
      'It\'s guaranteed that you can reach nums[n - 1].'
    ],
    optimalSolution: {
      intuition: 'Range BFS / Greedy Windows (Striver TakeUForward): Maintain the current jump window `[l, r]`. In each step, compute the farthest point reachable `farthest = max(i + nums[i])` for all `i` in `[l, r]`. Set `l = r + 1, r = farthest`, and increment `jumps++` until `r >= n - 1`.',
      steps: [
        '1. Initialize `jumps = 0, l = 0, r = 0, n = nums.size()`.',
        '2. While `r < n - 1`:',
        '   - `farthest = 0`.',
        '   - For `i` from `l` to `r`: `farthest = max(farthest, i + nums[i])`.',
        '   - `l = r + 1`, `r = farthest`, `jumps++`.',
        '3. Return `jumps`.'
      ],
      timeComplexity: 'O(N) — Each index visited at most once.',
      spaceComplexity: 'O(1) — Constant memory.',
      code: {
        cpp: `class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, l = 0, r = 0;
        int n = nums.size();
        
        while (r < n - 1) {
            int farthest = 0;
            for (int i = l; i <= r; i++) {
                farthest = max(farthest, i + nums[i]);
            }
            l = r + 1;
            r = farthest;
            jumps++;
        }
        return jumps;
    }
};`,
        java: `class Solution {
    public int jump(int[] nums) {
        int jumps = 0, l = 0, r = 0;
        int n = nums.length;
        
        while (r < n - 1) {
            int farthest = 0;
            for (int i = l; i <= r; i++) {
                farthest = Math.max(farthest, i + nums[i]);
            }
            l = r + 1;
            r = farthest;
            jumps++;
        }
        return jumps;
    }
}`,
        python: `class Solution:
    def jump(self, nums: list[int]) -> int:
        jumps = 0
        l = r = 0
        n = len(nums)
        
        while r < n - 1:
            farthest = 0
            for i in range(l, r + 1):
                farthest = max(farthest, i + nums[i])
            l = r + 1
            r = farthest
            jumps += 1
            
        return jumps`,
        typescript: `function jump(nums: number[]): number {
  let jumps = 0, l = 0, r = 0;
  const n = nums.length;
  
  while (r < n - 1) {
    let farthest = 0;
    for (let i = l; i <= r; i++) {
      farthest = Math.max(farthest, i + nums[i]);
    }
    l = r + 1;
    r = farthest;
    jumps++;
  }
  return jumps;
}`
      }
    }
  },

  'gas-station': {
    statement: 'There are n gas stations along a circular route, where the amount of gas at the ith station is gas[i]. You have a car with an unlimited gas tank and it costs cost[i] of gas to travel from the ith station to its next (i + 1)th station. You begin the journey with an empty tank at one of the gas stations. Given two integer arrays gas and cost, return the starting gas station\'s index if you can travel around the circuit once in the clockwise direction, otherwise return -1.',
    examples: [
      { input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]', output: '3', explanation: 'Start at station 3 (index 3). Gas = 4. Drive to station 4. Gas = 4 - 1 + 5 = 8. Drive to 0. Gas = 8 - 2 + 1 = 7. Complete circuit.' },
      { input: 'gas = [2,3,4], cost = [3,4,3]', output: '-1' }
    ],
    constraints: [
      'n == gas.length == cost.length',
      '1 <= n <= 10^5',
      '0 <= gas[i], cost[i] <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Greedy Total Surplus (Striver TakeUForward): 1. If `sum(gas) < sum(cost)`, it is impossible to complete the circuit, so return -1. 2. If a journey from station `start` fails at station `i` (current tank < 0), no station between `start` and `i` can possibly work as a starting point. Reset `start = i + 1` and `currentTank = 0`.',
      steps: [
        '1. If `sum(gas) < sum(cost)` return -1.',
        '2. Initialize `total = 0, start = 0, cur = 0`.',
        '3. For i from 0 to n - 1:',
        '   - `cur += gas[i] - cost[i]`.',
        '   - If `cur < 0`: `start = i + 1`, `cur = 0`.',
        '4. Return `start`.'
      ],
      timeComplexity: 'O(N) — Single linear pass.',
      spaceComplexity: 'O(1) — Constant space.',
      code: {
        cpp: `class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int totalGas = 0, totalCost = 0;
        int n = gas.size();
        for (int i = 0; i < n; i++) {
            totalGas += gas[i];
            totalCost += cost[i];
        }
        if (totalGas < totalCost) return -1;
        
        int start = 0, current = 0;
        for (int i = 0; i < n; i++) {
            current += gas[i] - cost[i];
            if (current < 0) {
                start = i + 1;
                current = 0;
            }
        }
        return start;
    }
};`,
        java: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int totalGas = 0, totalCost = 0;
        for (int i = 0; i < gas.length; i++) {
            totalGas += gas[i];
            totalCost += cost[i];
        }
        if (totalGas < totalCost) return -1;
        
        int start = 0, current = 0;
        for (int i = 0; i < gas.length; i++) {
            current += gas[i] - cost[i];
            if (current < 0) {
                start = i + 1;
                current = 0;
            }
        }
        return start;
    }
}`,
        python: `class Solution:
    def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:
        if sum(gas) < sum(cost):
            return -1
            
        start = 0
        current = 0
        for i in range(len(gas)):
            current += gas[i] - cost[i]
            if current < 0:
                start = i + 1
                current = 0
        return start`,
        typescript: `function canCompleteCircuit(gas: number[], cost: number[]): number {
  const sumGas = gas.reduce((a, b) => a + b, 0);
  const sumCost = cost.reduce((a, b) => a + b, 0);
  if (sumGas < sumCost) return -1;
  
  let start = 0, current = 0;
  for (let i = 0; i < gas.length; i++) {
    current += gas[i] - cost[i];
    if (current < 0) {
      start = i + 1;
      current = 0;
    }
  }
  return start;
}`
      }
    }
  }
};
