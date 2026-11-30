import { StriverProblemData } from '../striverSolutionsLibrary';

export const INTERVALS_SOLUTIONS: Record<string, StriverProblemData> = {
  'merge-intervals': {
    statement: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.',
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', explanation: 'Intervals [1,3] and [2,6] overlap, merging them into [1,6].' },
      { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]' }
    ],
    constraints: [
      '1 <= intervals.length <= 10^4',
      'intervals[i].length == 2',
      '0 <= starti <= endi <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Sort and Merge (Striver TakeUForward): Sort intervals by start time. Maintain a merged result array. For each interval: if `ans` is empty or current interval\'s start > `ans.back()[1]`, add it as a new interval. Otherwise, overlap exists: merge by extending `ans.back()[1] = max(ans.back()[1], interval[1])`.',
      steps: [
        '1. Sort `intervals` in ascending order by start time.',
        '2. Initialize `ans` vector.',
        '3. For each interval `in` in intervals:',
        '   - If `ans.empty()` or `in[0] > ans.back()[1]`: `ans.push_back(in)`.',
        '   - Else: `ans.back()[1] = max(ans.back()[1], in[1])`.',
        '4. Return `ans`.'
      ],
      timeComplexity: 'O(N log N) — Due to sorting.',
      spaceComplexity: 'O(N) — Storage for merged intervals (or O(1) auxiliary).',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        int n = intervals.size();
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> ans;
        
        for (int i = 0; i < n; i++) {
            if (ans.empty() || intervals[i][0] > ans.back()[1]) {
                ans.push_back(intervals[i]);
            } else {
                ans.back()[1] = max(ans.back()[1], intervals[i][1]);
            }
        }
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> ans = new ArrayList<>();
        
        for (int[] in : intervals) {
            if (ans.isEmpty() || in[0] > ans.get(ans.size() - 1)[1]) {
                ans.add(in);
            } else {
                ans.get(ans.size() - 1)[1] = Math.max(ans.get(ans.size() - 1)[1], in[1]);
            }
        }
        return ans.toArray(new int[ans.size()][]);
    }
}`,
        python: `class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        intervals.sort(key=lambda x: x[0])
        ans = []
        for interval in intervals:
            if not ans or interval[0] > ans[-1][1]:
                ans.append(interval)
            else:
                ans[-1][1] = max(ans[-1][1], interval[1])
        return ans`,
        typescript: `function merge(intervals: number[][]): number[][] {
  intervals.sort((a, b) => a[0] - b[0]);
  const ans: number[][] = [];
  
  for (const interval of intervals) {
    if (ans.length === 0 || interval[0] > ans[ans.length - 1][1]) {
      ans.push(interval);
    } else {
      ans[ans.length - 1][1] = Math.max(ans[ans.length - 1][1], interval[1]);
    }
  }
  return ans;
}`
      }
    }
  },

  'insert-interval': {
    statement: 'You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] represent the start and the end of the ith interval and intervals is sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval. Insert newInterval into intervals such that intervals is still sorted in ascending order by starti and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary).',
    examples: [
      { input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]', output: '[[1,5],[6,9]]' },
      { input: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]', output: '[[1,2],[3,10],[12,16]]', explanation: 'newInterval [4,8] overlaps with [3,5],[6,7],[8,10].' }
    ],
    constraints: [
      '0 <= intervals.length <= 10^4',
      'intervals[i].length == 2',
      '0 <= starti <= endi <= 10^5',
      'intervals is sorted by starti in ascending order.',
      'newInterval.length == 2',
      '0 <= start <= end <= 10^5'
    ],
    optimalSolution: {
      intuition: 'Three-Phase Linear Scan: 1. Add all intervals ending strictly before `newInterval` starts. 2. Merge all intervals that overlap with `newInterval` by expanding `newInterval = [min(start), max(end)]`. 3. Add all remaining intervals starting strictly after `newInterval` ends.',
      steps: [
        '1. Initialize `ans` vector, pointer `i = 0`, `n = intervals.size()`.',
        '2. Phase 1 (Left non-overlapping): while `i < n && intervals[i][1] < newInterval[0]`: `ans.push_back(intervals[i++])`.',
        '3. Phase 2 (Overlapping merge): while `i < n && intervals[i][0] <= newInterval[1]`:',
        '   - `newInterval[0] = min(newInterval[0], intervals[i][0])`.',
        '   - `newInterval[1] = max(newInterval[1], intervals[i][1])`.',
        '   - `i++`.',
        '   - `ans.push_back(newInterval)`.',
        '4. Phase 3 (Right non-overlapping): while `i < n`: `ans.push_back(intervals[i++])`.',
        '5. Return `ans`.'
      ],
      timeComplexity: 'O(N) — Single linear pass over sorted intervals.',
      spaceComplexity: 'O(N) — Storage for result array.',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        vector<vector<int>> ans;
        int i = 0, n = intervals.size();
        
        // Phase 1: before newInterval
        while (i < n && intervals[i][1] < newInterval[0]) {
            ans.push_back(intervals[i++]);
        }
        
        // Phase 2: merge overlapping
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = min(newInterval[0], intervals[i][0]);
            newInterval[1] = max(newInterval[1], intervals[i][1]);
            i++;
        }
        ans.push_back(newInterval);
        
        // Phase 3: after newInterval
        while (i < n) {
            ans.push_back(intervals[i++]);
        }
        return ans;
    }
};`,
        java: `import java.util.*;

class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> ans = new ArrayList<>();
        int i = 0, n = intervals.length;
        
        while (i < n && intervals[i][1] < newInterval[0]) {
            ans.add(intervals[i++]);
        }
        
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
            i++;
        }
        ans.add(newInterval);
        
        while (i < n) {
            ans.add(intervals[i++]);
        }
        return ans.toArray(new int[ans.size()][]);
    }
}`,
        python: `class Solution:
    def insert(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
        ans = []
        i = 0
        n = len(intervals)
        
        while i < n and intervals[i][1] < newInterval[0]:
            ans.append(intervals[i])
            i += 1
            
        while i < n and intervals[i][0] <= newInterval[1]:
            newInterval[0] = min(newInterval[0], intervals[i][0])
            newInterval[1] = max(newInterval[1], intervals[i][1])
            i += 1
        ans.append(newInterval)
        
        while i < n:
            ans.append(intervals[i])
            i += 1
            
        return ans`,
        typescript: `function insert(intervals: number[][], newInterval: number[]): number[][] {
  const ans: number[][] = [];
  let i = 0, n = intervals.length;
  
  while (i < n && intervals[i][1] < newInterval[0]) {
    ans.push(intervals[i++]);
  }
  
  while (i < n && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  ans.push(newInterval);
  
  while (i < n) {
    ans.push(intervals[i++]);
  }
  return ans;
}`
      }
    }
  }
};
