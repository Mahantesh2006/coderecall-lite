import { StriverProblemData } from '../striverSolutionsLibrary';

export const TWO_POINTERS_SOLUTIONS: Record<string, StriverProblemData> = {
  'valid-palindrome': {
    statement: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, return true if it is a palindrome, or false otherwise.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' },
      { input: 's = " "', output: 'true', explanation: 's is an empty string "" after removing non-alphanumeric characters.' }
    ],
    constraints: [
      '1 <= s.length <= 2 * 10^5',
      's consists only of printable ASCII characters.'
    ],
    bruteForce: {
      intuition: 'Filter the string to keep only alphanumeric characters converted to lowercase. Then reverse the filtered string and check if it equals the filtered original.',
      steps: [
        '1. Initialize an empty string `filtered`.',
        '2. For each character c in s, if isalnum(c), append tolower(c) to `filtered`.',
        '3. Create `reversed` by reversing `filtered`.',
        '4. Return filtered == reversed.'
      ],
      timeComplexity: 'O(N) — Linear time to filter and reverse string.',
      spaceComplexity: 'O(N) — Storing filtered and reversed strings.',
      code: {
        cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        string filtered = "";
        for (char c : s) {
            if (isalnum(c)) filtered += tolower(c);
        }
        string rev = filtered;
        reverse(rev.begin(), rev.end());
        return filtered == rev;
    }
};`,
        java: `class Solution {
    public boolean isPalindrome(String s) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (Character.isLetterOrDigit(c)) {
                sb.append(Character.toLowerCase(c));
            }
        }
        String filtered = sb.toString();
        String rev = sb.reverse().toString();
        return filtered.equals(rev);
    }
}`,
        python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        filtered = [c.lower() for c in s if c.isalnum()]
        return filtered == filtered[::-1]`,
        typescript: `function isPalindrome(s: string): boolean {
  const filtered = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return filtered === filtered.split('').reverse().join('');
}`
      }
    },
    optimalSolution: {
      intuition: 'Two Pointers in O(1) space: Initialize left = 0, right = s.length() - 1. Increment left until an alphanumeric char is found, decrement right until an alphanumeric char is found. Compare both chars case-insensitively. If they match, move both pointers inward.',
      steps: [
        '1. Initialize left = 0, right = s.length() - 1.',
        '2. While left < right:',
        '   - While left < right and !isalnum(s[left]): left++',
        '   - While left < right and !isalnum(s[right]): right--',
        '   - If tolower(s[left]) != tolower(s[right]), return false.',
        '   - left++, right--.',
        '3. If pointers cross without mismatch, return true.'
      ],
      timeComplexity: 'O(N) — Two pointers traverse the string at most once.',
      spaceComplexity: 'O(1) — In-place pointer comparison without allocating extra memory.',
      code: {
        cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !isalnum(s[left])) left++;
            while (left < right && !isalnum(s[right])) right--;
            if (tolower(s[left]) != tolower(s[right])) return false;
            left++;
            right--;
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
        python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True`,
        typescript: `function isPalindrome(s: string): boolean {
  let left = 0, right = s.length - 1;
  const isAlnum = (char: string) => /[a-zA-Z0-9]/.test(char);
  
  while (left < right) {
    while (left < right && !isAlnum(s[left])) left++;
    while (left < right && !isAlnum(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}`
      }
    }
  },

  'two-sum-ii-input-array-is-sorted': {
    statement: 'Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2. Your solution must use only constant extra space.',
    examples: [
      { input: 'numbers = [2,7,11,15], target = 9', output: '[1,2]', explanation: 'The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].' },
      { input: 'numbers = [2,3,4], target = 6', output: '[1,3]', explanation: 'The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3].' },
      { input: 'numbers = [-1,0], target = -1', output: '[1,2]' }
    ],
    constraints: [
      '2 <= numbers.length <= 3 * 10^4',
      '-1000 <= numbers[i] <= 1000',
      'numbers is sorted in non-decreasing order.',
      '-1000 <= target <= 1000',
      'The tests are generated such that there is exactly one solution.'
    ],
    betterApproach: {
      intuition: 'Binary Search: For each element `numbers[i]`, use binary search in the subarray `numbers[i+1...n-1]` to find `target - numbers[i]`.',
      steps: [
        '1. Loop i from 0 to n - 2.',
        '2. Binary search for `target - numbers[i]` in `numbers[i+1...n-1]`.',
        '3. If found at index j, return {i + 1, j + 1}.'
      ],
      timeComplexity: 'O(N log N) — N elements each doing binary search of log N.',
      spaceComplexity: 'O(1) — Constant extra space.',
      code: {
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int n = numbers.size();
        for (int i = 0; i < n; i++) {
            int need = target - numbers[i];
            int low = i + 1, high = n - 1;
            while (low <= high) {
                int mid = low + (high - low) / 2;
                if (numbers[mid] == need) return {i + 1, mid + 1};
                else if (numbers[mid] < need) low = mid + 1;
                else high = mid - 1;
            }
        }
        return {};
    }
};`,
        java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int n = numbers.length;
        for (int i = 0; i < n; i++) {
            int need = target - numbers[i];
            int low = i + 1, high = n - 1;
            while (low <= high) {
                int mid = low + (high - low) / 2;
                if (numbers[mid] == need) return new int[]{i + 1, mid + 1};
                else if (numbers[mid] < need) low = mid + 1;
                else high = mid - 1;
            }
        }
        return new int[]{};
    }
}`,
        python: `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        n = len(numbers)
        for i in range(n):
            need = target - numbers[i]
            low, high = i + 1, n - 1
            while low <= high:
                mid = (low + high) // 2
                if numbers[mid] == need:
                    return [i + 1, mid + 1]
                elif numbers[mid] < need:
                    low = mid + 1
                else:
                    high = mid - 1
        return []`,
        typescript: `function twoSum(numbers: number[], target: number): number[] {
  const n = numbers.length;
  for (let i = 0; i < n; i++) {
    const need = target - numbers[i];
    let low = i + 1, high = n - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (numbers[mid] === need) return [i + 1, mid + 1];
      else if (numbers[mid] < need) low = mid + 1;
      else high = mid - 1;
    }
  }
  return [];
}`
      }
    },
    optimalSolution: {
      intuition: 'Two Pointers (Shrinking Window): Place left at index 0 and right at index n - 1. Since array is sorted: if sum == target, found answer; if sum < target, increase sum by left++; if sum > target, decrease sum by right--.',
      steps: [
        '1. Initialize left = 0, right = numbers.length - 1.',
        '2. While left < right: compute currentSum = numbers[left] + numbers[right].',
        '3. If currentSum == target, return [left + 1, right + 1].',
        '4. If currentSum < target, left++ (need a larger sum).',
        '5. If currentSum > target, right-- (need a smaller sum).'
      ],
      timeComplexity: 'O(N) — Single pass where each step decrements search range by 1.',
      spaceComplexity: 'O(1) — Strictly constant space.',
      code: {
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int left = 0, right = numbers.size() - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) return {left + 1, right + 1};
            else if (sum < target) left++;
            else right--;
        }
        return {};
    }
};`,
        java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int left = 0, right = numbers.length - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) return new int[]{left + 1, right + 1};
            else if (sum < target) left++;
            else right--;
        }
        return new int[]{};
    }
}`,
        python: `class Solution:
    def twoSum(self, numbers: list[int], target: int) -> list[int]:
        left, right = 0, len(numbers) - 1
        while left < right:
            cur_sum = numbers[left] + numbers[right]
            if cur_sum == target:
                return [left + 1, right + 1]
            elif cur_sum < target:
                left += 1
            else:
                right -= 1
        return []`,
        typescript: `function twoSum(numbers: number[], target: number): number[] {
  let left = 0, right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    else if (sum < target) left++;
    else right--;
  }
  return [];
}`
      }
    }
  },

  '3sum': {
    statement: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets.',
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', output: '[]' },
      { input: 'nums = [0,0,0]', output: '[[0,0,0]]' }
    ],
    constraints: [
      '3 <= nums.length <= 3000',
      '-10^5 <= nums[i] <= 10^5'
    ],
    bruteForce: {
      intuition: 'Check all possible triplets with 3 nested loops. Sort each triplet and store in a hash set to eliminate duplicates.',
      steps: [
        '1. Use a set of vectors `st` to store unique sorted triplets.',
        '2. Run 3 nested loops: i from 0 to n-1, j from i+1 to n-1, k from j+1 to n-1.',
        '3. If nums[i] + nums[j] + nums[k] == 0, sort the triplet and insert into `st`.',
        '4. Convert set to vector and return.'
      ],
      timeComplexity: 'O(N^3 * log 3) — 3 nested loops.',
      spaceComplexity: 'O(2 * unique triplets) — Set storage.',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        int n = nums.size();
        set<vector<int>> st;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                for (int k = j + 1; k < n; k++) {
                    if (nums[i] + nums[j] + nums[k] == 0) {
                        vector<int> temp = {nums[i], nums[j], nums[k]};
                        sort(temp.begin(), temp.end());
                        st.insert(temp);
                    }
                }
            }
        }
        return vector<vector<int>>(st.begin(), st.end());
    }
};`,
        java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        int n = nums.length;
        Set<List<Integer>> st = new HashSet<>();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                for (int k = j + 1; k < n; k++) {
                    if (nums[i] + nums[j] + nums[k] == 0) {
                        List<Integer> triplet = Arrays.asList(nums[i], nums[j], nums[k]);
                        Collections.sort(triplet);
                        st.add(triplet);
                    }
                }
            }
        }
        return new ArrayList<>(st);
    }
}`,
        python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        n = len(nums)
        st = set()
        for i in range(n):
            for j in range(i + 1, n):
                for k in range(j + 1, n):
                    if nums[i] + nums[j] + nums[k] == 0:
                        st.add(tuple(sorted([nums[i], nums[j], nums[k]])))
        return [list(t) for t in st]`,
        typescript: `function threeSum(nums: number[]): number[][] {
  const n = nums.length;
  const set = new Set<string>();
  const res: number[][] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        if (nums[i] + nums[j] + nums[k] === 0) {
          const triplet = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
          const key = triplet.join(',');
          if (!set.has(key)) {
            set.add(key);
            res.push(triplet);
          }
        }
      }
    }
  }
  return res;
}`
      }
    },
    betterApproach: {
      intuition: 'Fix nums[i], then for each nums[j], look for `-(nums[i] + nums[j])` in a hash set of previously seen elements in the inner loop.',
      steps: [
        '1. Loop i from 0 to n-1.',
        '2. Initialize a hash set `hashset` for elements between i and j.',
        '3. Loop j from i+1 to n-1: third = -(nums[i] + nums[j]). If third is in hashset, sort {nums[i], nums[j], third} and add to set.',
        '4. Add nums[j] to hashset.'
      ],
      timeComplexity: 'O(N^2 * log(no. of unique triplets)) — 2 nested loops + set insertions.',
      spaceComplexity: 'O(N) + O(unique triplets) — Hash set per i iteration.',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        int n = nums.size();
        set<vector<int>> st;
        for (int i = 0; i < n; i++) {
            unordered_set<int> hashset;
            for (int j = i + 1; j < n; j++) {
                int third = -(nums[i] + nums[j]);
                if (hashset.count(third)) {
                    vector<int> temp = {nums[i], nums[j], third};
                    sort(temp.begin(), temp.end());
                    st.insert(temp);
                }
                hashset.insert(nums[j]);
            }
        }
        return vector<vector<int>>(st.begin(), st.end());
    }
};`,
        java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        int n = nums.length;
        Set<List<Integer>> st = new HashSet<>();
        for (int i = 0; i < n; i++) {
            Set<Integer> hashset = new HashSet<>();
            for (int j = i + 1; j < n; j++) {
                int third = -(nums[i] + nums[j]);
                if (hashset.contains(third)) {
                    List<Integer> temp = Arrays.asList(nums[i], nums[j], third);
                    Collections.sort(temp);
                    st.add(temp);
                }
                hashset.add(nums[j]);
            }
        }
        return new ArrayList<>(st);
    }
}`,
        python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        n = len(nums)
        st = set()
        for i in range(n):
            hashset = set()
            for j in range(i + 1, n):
                third = -(nums[i] + nums[j])
                if third in hashset:
                    st.add(tuple(sorted([nums[i], nums[j], third])))
                hashset.add(nums[j])
        return [list(t) for t in st]`,
        typescript: `function threeSum(nums: number[]): number[][] {
  const n = nums.length;
  const set = new Set<string>();
  const res: number[][] = [];
  for (let i = 0; i < n; i++) {
    const hashset = new Set<number>();
    for (let j = i + 1; j < n; j++) {
      const third = -(nums[i] + nums[j]);
      if (hashset.has(third)) {
        const triplet = [nums[i], nums[j], third].sort((a, b) => a - b);
        const key = triplet.join(',');
        if (!set.has(key)) {
          set.add(key);
          res.push(triplet);
        }
      }
      hashset.add(nums[j]);
    }
  }
  return res;
}`
      }
    },
    optimalSolution: {
      intuition: 'Sort array first. Fix nums[i] and use Two Pointers (`j = i + 1`, `k = n - 1`) for the remaining two elements. Skip duplicate values for i, j, and k in-place to avoid hash set overhead and achieve O(1) extra space.',
      steps: [
        '1. Sort `nums` in ascending order.',
        '2. Iterate i from 0 to n - 1. If i > 0 and nums[i] == nums[i-1], continue (skip duplicates).',
        '3. Set j = i + 1, k = n - 1.',
        '4. While j < k: sum = nums[i] + nums[j] + nums[k].',
        '   - If sum < 0: j++.',
        '   - If sum > 0: k--.',
        '   - If sum == 0: add [nums[i], nums[j], nums[k]] to result. Increment j while nums[j] == nums[j-1] and decrement k while nums[k] == nums[k+1].',
        '5. Return result.'
      ],
      timeComplexity: 'O(N log N + N^2) = O(N^2) — Sorting + two pointers scan per element.',
      spaceComplexity: 'O(1) — Auxiliary space (ignoring output vector).',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        int n = nums.size();
        vector<vector<int>> ans;
        sort(nums.begin(), nums.end());
        
        for (int i = 0; i < n; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int j = i + 1, k = n - 1;
            while (j < k) {
                int sum = nums[i] + nums[j] + nums[k];
                if (sum < 0) {
                    j++;
                } else if (sum > 0) {
                    k--;
                } else {
                    ans.push_back({nums[i], nums[j], nums[k]});
                    j++;
                    k--;
                    while (j < k && nums[j] == nums[j - 1]) j++;
                    while (j < k && nums[k] == nums[k + 1]) k--;
                }
            }
        }
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        int n = nums.length;
        List<List<Integer>> ans = new ArrayList<>();
        Arrays.sort(nums);
        
        for (int i = 0; i < n; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int j = i + 1, k = n - 1;
            while (j < k) {
                int sum = nums[i] + nums[j] + nums[k];
                if (sum < 0) {
                    j++;
                } else if (sum > 0) {
                    k--;
                } else {
                    ans.add(Arrays.asList(nums[i], nums[j], nums[k]));
                    j++;
                    k--;
                    while (j < k && nums[j] == nums[j - 1]) j++;
                    while (j < k && nums[k] == nums[k + 1]) k--;
                }
            }
        }
        return ans;
    }
}`,
        python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        n = len(nums)
        ans = []
        
        for i in range(n):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            j, k = i + 1, n - 1
            while j < k:
                total = nums[i] + nums[j] + nums[k]
                if total < 0:
                    j += 1
                elif total > 0:
                    k -= 1
                else:
                    ans.append([nums[i], nums[j], nums[k]])
                    j += 1
                    k -= 1
                    while j < k and nums[j] == nums[j - 1]:
                        j += 1
                    while j < k and nums[k] == nums[k + 1]:
                        k -= 1
        return ans`,
        typescript: `function threeSum(nums: number[]): number[][] {
  const n = nums.length;
  const ans: number[][] = [];
  nums.sort((a, b) => a - b);
  
  for (let i = 0; i < n; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let j = i + 1, k = n - 1;
    while (j < k) {
      const sum = nums[i] + nums[j] + nums[k];
      if (sum < 0) {
        j++;
      } else if (sum > 0) {
        k--;
      } else {
        ans.push([nums[i], nums[j], nums[k]]);
        j++;
        k--;
        while (j < k && nums[j] === nums[j - 1]) j++;
        while (j < k && nums[k] === nums[k + 1]) k--;
      }
    }
  }
  return ans;
}`
      }
    }
  },

  'container-with-most-water': {
    statement: 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.',
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: 'The vertical lines are at indices 1 and 8. Max area = min(8, 7) * (8 - 1) = 7 * 7 = 49.' },
      { input: 'height = [1,1]', output: '1' }
    ],
    constraints: [
      'n == height.length',
      '2 <= n <= 10^5',
      '0 <= height[i] <= 10^4'
    ],
    bruteForce: {
      intuition: 'Check every possible pair of vertical lines (i, j) with i < j. Area is calculated as `(j - i) * min(height[i], height[j])`. Track and return the maximum area found.',
      steps: [
        '1. Initialize maxArea = 0.',
        '2. Loop i from 0 to n - 1.',
        '3. Loop j from i + 1 to n - 1.',
        '4. Area = (j - i) * min(height[i], height[j]).',
        '5. maxArea = max(maxArea, Area).',
        '6. Return maxArea.'
      ],
      timeComplexity: 'O(N^2) — Checking all pairs of lines.',
      spaceComplexity: 'O(1) — Constant extra space.',
      code: {
        cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int n = height.size();
        int maxWater = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int h = min(height[i], height[j]);
                int w = j - i;
                maxWater = max(maxWater, h * w);
            }
        }
        return maxWater;
    }
};`,
        java: `class Solution {
    public int maxArea(int[] height) {
        int n = height.length;
        int maxWater = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int h = Math.min(height[i], height[j]);
                int w = j - i;
                maxWater = Math.max(maxWater, h * w);
            }
        }
        return maxWater;
    }
}`,
        python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        n = len(height)
        max_water = 0
        for i in range(n):
            for j in range(i + 1, n):
                h = min(height[i], height[j])
                w = j - i
                max_water = max(max_water, h * w)
        return max_water`,
        typescript: `function maxArea(height: number[]): number {
  let maxWater = 0;
  for (let i = 0; i < height.length; i++) {
    for (let j = i + 1; j < height.length; j++) {
      const h = Math.min(height[i], height[j]);
      const w = j - i;
      maxWater = Math.max(maxWater, h * w);
    }
  }
  return maxWater;
}`
      }
    },
    optimalSolution: {
      intuition: 'Two Pointers greedy approach: Place left at 0 and right at n - 1 (widest container). Area is limited by the shorter line. Moving the taller line inward can only reduce width without increasing the bottleneck height, so we ALWAYS move the pointer pointing to the shorter line inward.',
      steps: [
        '1. Initialize left = 0, right = height.size() - 1, maxArea = 0.',
        '2. While left < right:',
        '   - Calculate area = (right - left) * min(height[left], height[right]).',
        '   - maxArea = max(maxArea, area).',
        '   - If height[left] < height[right], left++.',
        '   - Else right--.',
        '3. Return maxArea.'
      ],
      timeComplexity: 'O(N) — Single pass moving pointers inward.',
      spaceComplexity: 'O(1) — Constant extra space.',
      code: {
        cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int maxWater = 0;
        while (left < right) {
            int h = min(height[left], height[right]);
            maxWater = max(maxWater, h * (right - left));
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return maxWater;
    }
};`,
        java: `class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int maxWater = 0;
        while (left < right) {
            int h = Math.min(height[left], height[right]);
            maxWater = Math.max(maxWater, h * (right - left));
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return maxWater;
    }
}`,
        python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        max_water = 0
        while left < right:
            h = min(height[left], height[right])
            max_water = max(max_water, h * (right - left))
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_water`,
        typescript: `function maxArea(height: number[]): number {
  let left = 0, right = height.length - 1;
  let maxWater = 0;
  while (left < right) {
    const h = Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, h * (right - left));
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }
  return maxWater;
}`
      }
    }
  },

  'trapping-rain-water': {
    statement: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: 'The elevation map traps 6 units of rain water.' },
      { input: 'height = [4,2,0,3,2,5]', output: '9' }
    ],
    constraints: [
      'n == height.length',
      '1 <= n <= 2 * 10^4',
      '0 <= height[i] <= 10^5'
    ],
    betterApproach: {
      intuition: 'Prefix & Suffix Max: Water trapped above bar i equals `min(maxLeft[i], maxRight[i]) - height[i]`. Precompute prefix max and suffix max arrays in two linear passes, then compute trapped water.',
      steps: [
        '1. Initialize `prefix[n]` and `suffix[n]`.',
        '2. `prefix[i] = max(prefix[i-1], height[i])` for i from 0 to n-1.',
        '3. `suffix[i] = max(suffix[i+1], height[i])` for i from n-1 down to 0.',
        '4. Total trapped water += `min(prefix[i], suffix[i]) - height[i]`.',
        '5. Return total water.'
      ],
      timeComplexity: 'O(N) — Three passes over array.',
      spaceComplexity: 'O(N) — Two auxiliary arrays of size N.',
      code: {
        cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        int n = height.size();
        if (n <= 2) return 0;
        vector<int> prefix(n), suffix(n);
        prefix[0] = height[0];
        for (int i = 1; i < n; i++) prefix[i] = max(prefix[i - 1], height[i]);
        suffix[n - 1] = height[n - 1];
        for (int i = n - 2; i >= 0; i--) suffix[i] = max(suffix[i + 1], height[i]);
        
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += min(prefix[i], suffix[i]) - height[i];
        }
        return total;
    }
};`,
        java: `class Solution {
    public int trap(int[] height) {
        int n = height.length;
        if (n <= 2) return 0;
        int[] prefix = new int[n];
        int[] suffix = new int[n];
        prefix[0] = height[0];
        for (int i = 1; i < n; i++) prefix[i] = Math.max(prefix[i - 1], height[i]);
        suffix[n - 1] = height[n - 1];
        for (int i = n - 2; i >= 0; i--) suffix[i] = Math.max(suffix[i + 1], height[i]);
        
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += Math.min(prefix[i], suffix[i]) - height[i];
        }
        return total;
    }
}`,
        python: `class Solution:
    def trap(self, height: list[int]) -> int:
        n = len(height)
        if n <= 2:
            return 0
        prefix = [0] * n
        suffix = [0] * n
        prefix[0] = height[0]
        for i in range(1, n):
            prefix[i] = max(prefix[i - 1], height[i])
        suffix[-1] = height[-1]
        for i in range(n - 2, -1, -1):
            suffix[i] = max(suffix[i + 1], height[i])
            
        total = 0
        for i in range(n):
            total += min(prefix[i], suffix[i]) - height[i]
        return total`,
        typescript: `function trap(height: number[]): number {
  const n = height.length;
  if (n <= 2) return 0;
  const prefix = new Array(n);
  const suffix = new Array(n);
  prefix[0] = height[0];
  for (let i = 1; i < n; i++) prefix[i] = Math.max(prefix[i - 1], height[i]);
  suffix[n - 1] = height[n - 1];
  for (let i = n - 2; i >= 0; i--) suffix[i] = Math.max(suffix[i + 1], height[i]);
  
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += Math.min(prefix[i], suffix[i]) - height[i];
  }
  return total;
}`
      }
    },
    optimalSolution: {
      intuition: 'Two Pointers (O(1) Space): Maintain left = 0, right = n - 1, leftMax = 0, rightMax = 0. If height[left] <= height[right], we know leftMax is the determining bottleneck on the left side, so process left pointer. Otherwise, process right pointer.',
      steps: [
        '1. Initialize left = 0, right = n - 1, leftMax = 0, rightMax = 0, total = 0.',
        '2. While left <= right:',
        '   - If height[left] <= height[right]:',
        '       - If height[left] >= leftMax: leftMax = height[left].',
        '       - Else: total += leftMax - height[left].',
        '       - left++.',
        '   - Else:',
        '       - If height[right] >= rightMax: rightMax = height[right].',
        '       - Else: total += rightMax - height[right].',
        '       - right--.',
        '3. Return total.'
      ],
      timeComplexity: 'O(N) — Single pass with two pointers.',
      spaceComplexity: 'O(1) — Constant extra space.',
      code: {
        cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        int n = height.size();
        int left = 0, right = n - 1;
        int leftMax = 0, rightMax = 0;
        int total = 0;
        
        while (left <= right) {
            if (height[left] <= height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    total += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    total += rightMax - height[right];
                }
                right--;
            }
        }
        return total;
    }
};`,
        java: `class Solution {
    public int trap(int[] height) {
        int left = 0, right = height.length - 1;
        int leftMax = 0, rightMax = 0;
        int total = 0;
        
        while (left <= right) {
            if (height[left] <= height[right]) {
                if (height[left] >= leftMax) {
                    leftMax = height[left];
                } else {
                    total += leftMax - height[left];
                }
                left++;
            } else {
                if (height[right] >= rightMax) {
                    rightMax = height[right];
                } else {
                    total += rightMax - height[right];
                }
                right--;
            }
        }
        return total;
    }
}`,
        python: `class Solution:
    def trap(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        left_max, right_max = 0, 0
        total = 0
        
        while left <= right:
            if height[left] <= height[right]:
                if height[left] >= left_max:
                    left_max = height[left]
                else:
                    total += left_max - height[left]
                left += 1
            else:
                if height[right] >= right_max:
                    right_max = height[right]
                else:
                    total += right_max - height[right]
                right -= 1
        return total`,
        typescript: `function trap(height: number[]): number {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0;
  let total = 0;
  
  while (left <= right) {
    if (height[left] <= height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        total += leftMax - height[left];
      }
      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        total += rightMax - height[right];
      }
      right--;
    }
  }
  return total;
}`
      }
    }
  }
};
