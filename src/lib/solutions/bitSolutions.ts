import { StriverProblemData } from '../striverSolutionsLibrary';

export const BIT_SOLUTIONS: Record<string, StriverProblemData> = {
  'single-number': {
    statement: 'Given a non-empty array of integers nums, every element appears twice except for one. Find that single one. You must implement a solution with a linear runtime complexity and use only constant extra space.',
    examples: [
      { input: 'nums = [2,2,1]', output: '1' },
      { input: 'nums = [4,1,2,1,2]', output: '4' },
      { input: 'nums = [1]', output: '1' }
    ],
    constraints: [
      '1 <= nums.length <= 3 * 10^4',
      '-3 * 10^4 <= nums[i] <= 3 * 10^4',
      'Each element in the array appears twice except for one element which appears only once.'
    ],
    optimalSolution: {
      intuition: 'XOR Invariant (Striver TakeUForward): Properties of XOR operation: `a ^ a = 0` and `a ^ 0 = a`. Taking the XOR sum of all elements in the array will cancel out all paired elements to 0, leaving only the unique single number.',
      steps: [
        '1. Initialize `ans = 0`.',
        '2. For each number x in nums: `ans ^= x`.',
        '3. Return `ans`.'
      ],
      timeComplexity: 'O(N) — Single pass over array.',
      spaceComplexity: 'O(1) — Constant auxiliary memory.',
      code: {
        cpp: `class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int xorr = 0;
        for (int x : nums) xorr ^= x;
        return xorr;
    }
};`,
        java: `class Solution {
    public int singleNumber(int[] nums) {
        int xor = 0;
        for (int x : nums) xor ^= x;
        return xor;
    }
}`,
        python: `class Solution:
    def singleNumber(self, nums: list[int]) -> int:
        xor = 0
        for x in nums:
            xor ^= x
        return xor`,
        typescript: `function singleNumber(nums: number[]): number {
  let xor = 0;
  for (const x of nums) xor ^= x;
  return xor;
}`
      }
    }
  },

  'number-of-1-bits': {
    statement: 'Given a positive integer n, write a function that returns the number of set bits it has (also known as the Hamming weight).',
    examples: [
      { input: 'n = 11', output: '3', explanation: 'The input binary string 1011 has a total of three set bits.' },
      { input: 'n = 128', output: '1', explanation: 'The input binary string 10000000 has a total of one set bit.' },
      { input: 'n = 2147483645', output: '30' }
    ],
    constraints: ['1 <= n <= 2^31 - 1'],
    optimalSolution: {
      intuition: 'Brian Kernighan\'s Algorithm (Striver TakeUForward): The operation `n = n & (n - 1)` clears the lowest set bit of `n`. Repeat this operation until `n == 0`. The number of iterations equals the exact number of set bits in $O(\\text{count of set bits})$ time.',
      steps: [
        '1. Initialize `count = 0`.',
        '2. While `n != 0`:',
        '   - `n = n & (n - 1)`.',
        '   - `count++`.',
        '3. Return `count`.'
      ],
      timeComplexity: 'O(K) where K is the number of 1-bits (at most 32).',
      spaceComplexity: 'O(1) — Constant memory.',
      code: {
        cpp: `class Solution {
public:
    int hammingWeight(uint32_t n) {
        int count = 0;
        while (n) {
            n = n & (n - 1);
            count++;
        }
        return count;
    }
};`,
        java: `class Solution {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1);
            count++;
        }
        return count;
    }
}`,
        python: `class Solution:
    def hammingWeight(self, n: int) -> int:
        count = 0
        while n:
            n &= (n - 1)
            count += 1
        return count`,
        typescript: `function hammingWeight(n: number): number {
  let count = 0;
  while (n !== 0) {
    n = n & (n - 1);
    count++;
  }
  return count;
}`
      }
    }
  },

  'counting-bits': {
    statement: 'Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1\'s in the binary representation of i. You must solve it in O(n) time.',
    examples: [
      { input: 'n = 2', output: '[0,1,1]', explanation: '0 --> 0 (0), 1 --> 1 (1), 2 --> 10 (1)' },
      { input: 'n = 5', output: '[0,1,1,2,1,2]' }
    ],
    constraints: ['0 <= n <= 10^5'],
    optimalSolution: {
      intuition: 'Bit DP Relation: Notice that the number of set bits in `i` is equal to the number of set bits in `i >> 1` plus `(i & 1)`: `dp[i] = dp[i >> 1] + (i & 1)`. Compute all values from 1 to n in a single linear pass.',
      steps: [
        '1. Initialize `ans` array of size `n + 1` with `ans[0] = 0`.',
        '2. For i from 1 to n: `ans[i] = ans[i >> 1] + (i & 1)`.',
        '3. Return `ans`.'
      ],
      timeComplexity: 'O(N) — One operation per integer.',
      spaceComplexity: 'O(N) — Output array.',
      code: {
        cpp: `class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> ans(n + 1, 0);
        for (int i = 1; i <= n; i++) {
            ans[i] = ans[i >> 1] + (i & 1);
        }
        return ans;
    }
};`,
        java: `class Solution {
    public int[] countBits(int n) {
        int[] ans = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            ans[i] = ans[i >> 1] + (i & 1);
        }
        return ans;
    }
}`,
        python: `class Solution:
    def countBits(self, n: int) -> list[int]:
        ans = [0] * (n + 1)
        for i in range(1, n + 1):
            ans[i] = ans[i >> 1] + (i & 1)
        return ans`,
        typescript: `function countBits(n: number): number[] {
  const ans = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    ans[i] = ans[i >> 1] + (i & 1);
  }
  return ans;
}`
      }
    }
  },

  'missing-number': {
    statement: 'Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.',
    examples: [
      { input: 'nums = [3,0,1]', output: '2', explanation: 'n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number in the range since it does not appear in nums.' },
      { input: 'nums = [0,1]', output: '2' },
      { input: 'nums = [9,6,4,2,3,5,7,0,1]', output: '8' }
    ],
    constraints: [
      'n == nums.length',
      '1 <= n <= 10^4',
      '0 <= nums[i] <= n',
      'All the numbers of nums are unique.'
    ],
    optimalSolution: {
      intuition: 'XOR Sum (Striver TakeUForward): XOR all numbers from 0 to n together with all elements in `nums`. Every number present in `nums` appears twice in the total XOR and cancels out to 0, leaving strictly the missing number.',
      steps: [
        '1. Initialize `xorSum = 0, n = nums.size()`.',
        '2. For i from 0 to n - 1: `xorSum ^= (i ^ nums[i])`.',
        '3. `xorSum ^= n`.',
        '4. Return `xorSum`.'
      ],
      timeComplexity: 'O(N) — Single pass.',
      spaceComplexity: 'O(1) — Constant memory without integer overflow.',
      code: {
        cpp: `class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int n = nums.size();
        int xorr = 0;
        for (int i = 0; i < n; i++) {
            xorr ^= (i ^ nums[i]);
        }
        xorr ^= n;
        return xorr;
    }
};`,
        java: `class Solution {
    public int missingNumber(int[] nums) {
        int n = nums.length;
        int xor = 0;
        for (int i = 0; i < n; i++) {
            xor ^= (i ^ nums[i]);
        }
        xor ^= n;
        return xor;
    }
}`,
        python: `class Solution:
    def missingNumber(self, nums: list[int]) -> int:
        n = len(nums)
        xor = 0
        for i in range(n):
            xor ^= (i ^ nums[i])
        xor ^= n
        return xor`,
        typescript: `function missingNumber(nums: number[]): number {
  const n = nums.length;
  let xor = 0;
  for (let i = 0; i < n; i++) {
    xor ^= (i ^ nums[i]);
  }
  xor ^= n;
  return xor;
}`
      }
    }
  }
};
