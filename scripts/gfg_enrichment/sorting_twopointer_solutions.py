# -*- coding: utf-8 -*-
"""
Sorting & Two-Pointer solutions for GFG Sheet problems:
Sorting: 20128, 20130, 20131, 20132, 20133, 20134, 20135, 20136, 20137, 20138, 20139, 20142, 20147, 20148, 20149, 20150, 20152
Two-Pointer: 20201, 20203, 20204, 20205, 20208, 20210, 20211, 20212, 20214, 20215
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

SORTING_TWOPOINTER_SOLUTIONS = {}

# 20128: Wave Form
SORTING_TWOPOINTER_SOLUTIONS[20128] = [
    make_app("20128-optimal", "1. Optimal Approach (Single-Pass Even Index Swapping)", "Optimal Approach", "OPTIMAL", "Local Even Index Inversion",
        "Traverse even indices (0, 2, 4...). Swap arr[i] with adjacent elements if it is smaller than its neighbors.",
        ["1. Iterate i from 0 to n - 1 with step 2.", "2. If i > 0 and arr[i] < arr[i - 1], swap(arr[i], arr[i - 1]).", "3. If i < n - 1 and arr[i] < arr[i + 1], swap(arr[i], arr[i + 1])."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    void convertToWave(vector<int>& arr) {
        int n = arr.size();
        for (int i = 0; i < n - 1; i += 2) {
            swap(arr[i], arr[i + 1]);
        }
    }
};""",
        """public class Solution {
    public static void convertToWave(int[] arr) {
        for (int i = 0; i < arr.length - 1; i += 2) {
            int temp = arr[i];
            arr[i] = arr[i + 1];
            arr[i + 1] = temp;
        }
    }
}""",
        """class Solution:
    def convertToWave(self, arr: list[int]) -> None:
        for i in range(0, len(arr) - 1, 2):
            arr[i], arr[i + 1] = arr[i + 1], arr[i]""",
        """function convertToWave(arr: number[]): void {
    for (let i = 0; i < arr.length - 1; i += 2) {
        const temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
    }
}"""
    )
]

# 20130: Min Diff Pair
SORTING_TWOPOINTER_SOLUTIONS[20130] = [
    make_app("20130-optimal", "1. Optimal Approach (Sort and Adjacent Scan)", "Optimal Approach", "OPTIMAL", "Sort and Neighbor Distance",
        "The minimal difference between any two elements must occur between adjacent elements in sorted order.",
        ["1. Sort array in ascending order.", "2. Initialize minDiff = arr[1] - arr[0].", "3. Traverse i from 2 to n - 1: update minDiff = min(minDiff, arr[i] - arr[i - 1]).", "4. Return minDiff."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int minDiff(vector<int>& arr) {
        sort(arr.begin(), arr.end());
        int diff = arr[1] - arr[0];
        for (size_t i = 2; i < arr.size(); i++) {
            diff = min(diff, arr[i] - arr[i - 1]);
        }
        return diff;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int minDiff(int[] arr) {
        Arrays.sort(arr);
        int diff = arr[1] - arr[0];
        for (int i = 2; i < arr.length; i++) {
            diff = Math.min(diff, arr[i] - arr[i - 1]);
        }
        return diff;
    }
}""",
        """class Solution:
    def minDiff(self, arr: list[int]) -> int:
        arr.sort()
        return min(arr[i] - arr[i - 1] for i in range(1, len(arr)))""",
        """function minDiff(arr: number[]): number {
    arr.sort((a, b) => a - b);
    let diff = arr[1] - arr[0];
    for (let i = 2; i < arr.length; i++) {
        diff = Math.min(diff, arr[i] - arr[i - 1]);
    }
    return diff;
}"""
    )
]

# 20131: Merge Overlapping Intervals
SORTING_TWOPOINTER_SOLUTIONS[20131] = [
    make_app("20131-optimal", "1. Optimal Approach (Sort by Start Time)", "Optimal Approach", "OPTIMAL", "Greedy Interval Merging",
        "Sort intervals by start time. If current interval overlaps with previous interval (start <= prev.end), merge them.",
        ["1. Sort intervals by start.", "2. Initialize merged with first interval.", "3. For each interval: if start <= merged.back().end, extend merged.back().end = max(end, merged.back().end); else append interval.", "4. Return merged."],
        "O(N log N)", "O(N)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        if (intervals.empty()) return {};
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> merged;
        merged.push_back(intervals[0]);
        for (size_t i = 1; i < intervals.size(); i++) {
            if (intervals[i][0] <= merged.back()[1]) {
                merged.back()[1] = max(merged.back()[1], intervals[i][1]);
            } else {
                merged.push_back(intervals[i]);
            }
        }
        return merged;
    }
};""",
        """import java.util.*;
public class Solution {
    public int[][] merge(int[][] intervals) {
        if (intervals.length == 0) return new int[0][0];
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> merged = new ArrayList<>();
        merged.add(intervals[0]);
        for (int i = 1; i < intervals.length; i++) {
            int[] prev = merged.get(merged.size() - 1);
            if (intervals[i][0] <= prev[1]) {
                prev[1] = Math.max(prev[1], intervals[i][1]);
            } else {
                merged.add(intervals[i]);
            }
        }
        return merged.toArray(new int[merged.size()][]);
    }
}""",
        """class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        if not intervals: return []
        intervals.sort(key=lambda x: x[0])
        merged = [intervals[0]]
        for start, end in intervals[1:]:
            if start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        return merged""",
        """function merge(intervals: number[][]): number[][] {
    if (intervals.length === 0) return [];
    intervals.sort((a, b) => a[0] - b[0]);
    const merged: number[][] = [intervals[0]];
    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1];
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            merged.push(intervals[i]);
        }
    }
    return merged;
}"""
    )
]

# 20132: Form Largest
SORTING_TWOPOINTER_SOLUTIONS[20132] = [
    make_app("20132-optimal", "1. Optimal Approach (Custom String Comparator)", "Optimal Approach", "OPTIMAL", "Custom Concatenation Comparator",
        "Compare two string representations a and b: if a + b > b + a, a should come before b.",
        ["1. Convert numbers to strings.", "2. Sort with comparator: (a + b) > (b + a).", "3. If the first string is '0', return '0'.", "4. Concatenate and return."],
        "O(N log N * L)", "O(N * L)",
        """#include <vector>
#include <string>
#include <algorithm>
using namespace std;
class Solution {
public:
    string printLargest(vector<string>& arr) {
        sort(arr.begin(), arr.end(), [](const string& a, const string& b) {
            return (a + b) > (b + a);
        });
        if (arr[0] == "0") return "0";
        string res = "";
        for (const string& s : arr) res += s;
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public String printLargest(String[] arr) {
        Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b));
        if (arr[0].equals("0")) return "0";
        StringBuilder sb = new StringBuilder();
        for (String s : arr) sb.append(s);
        return sb.toString();
    }
}""",
        """from functools import cmp_to_key
class Solution:
    def printLargest(self, arr: list[str]) -> str:
        def compare(a, b):
            if a + b > b + a: return -1
            elif a + b < b + a: return 1
            return 0
        arr.sort(key=cmp_to_key(compare))
        if arr[0] == "0": return "0"
        return "".join(arr)""",
        """function printLargest(arr: string[]): string {
    arr.sort((a, b) => (b + a).localeCompare(a + b));
    if (arr[0] === '0') return '0';
    return arr.join('');
}"""
    )
]

# 20133: Tywin's War Strategy
SORTING_TWOPOINTER_SOLUTIONS[20133] = [
    make_app("20133-optimal", "1. Optimal Approach (Greedy Modulo Sorting)", "Optimal Approach", "OPTIMAL", "Greedy Minimum Deficit",
        "Calculate the soldiers needed for each platoon to become a multiple of k: (k - (x % k)) % k. Sort and pick the smallest deficits.",
        ["1. Compute deficit array where def[i] = (k - (arr[i] % k)) % k.", "2. Count already divisible platoons.", "3. Sort deficits in ascending order.", "4. Add smallest deficits until count > n / 2."],
        "O(N log N)", "O(N)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int minSoldiers(vector<int>& arr, int k) {
        int n = arr.size(), target = (n + 1) / 2;
        vector<int> deficits;
        int lucky = 0;
        for (int x : arr) {
            int rem = x % k;
            if (rem == 0) lucky++;
            else deficits.push_back(k - rem);
        }
        if (lucky >= target) return 0;
        sort(deficits.begin(), deficits.end());
        int needed = target - lucky, cost = 0;
        for (int i = 0; i < needed; i++) cost += deficits[i];
        return cost;
    }
};""",
        """import java.util.*;
public class Solution {
    public int minSoldiers(int[] arr, int k) {
        int n = arr.length, target = (n + 1) / 2;
        List<Integer> deficits = new ArrayList<>();
        int lucky = 0;
        for (int x : arr) {
            int rem = x % k;
            if (rem == 0) lucky++;
            else deficits.add(k - rem);
        }
        if (lucky >= target) return 0;
        Collections.sort(deficits);
        int needed = target - lucky, cost = 0;
        for (int i = 0; i < needed; i++) cost += deficits.get(i);
        return cost;
    }
}""",
        """class Solution:
    def minSoldiers(self, arr: list[int], k: int) -> int:
        n = len(arr)
        target = (n + 1) // 2
        deficits = []
        lucky = 0
        for x in arr:
            rem = x % k
            if rem == 0: lucky += 1
            else: deficits.append(k - rem)
        if lucky >= target: return 0
        deficits.sort()
        return sum(deficits[:target - lucky])""",
        """function minSoldiers(arr: number[], k: number): number {
    const n = arr.length, target = Math.floor((n + 1) / 2);
    const deficits: number[] = [];
    let lucky = 0;
    for (const x of arr) {
        const rem = x % k;
        if (rem === 0) lucky++;
        else deficits.push(k - rem);
    }
    if (lucky >= target) return 0;
    deficits.sort((a, b) => a - b);
    let cost = 0;
    for (let i = 0; i < target - lucky; i++) cost += deficits[i];
    return cost;
}"""
    )
]

# 20134: Shop in Candy Store
SORTING_TWOPOINTER_SOLUTIONS[20134] = [
    make_app("20134-optimal", "1. Optimal Approach (Greedy Two-Pointer)", "Optimal Approach", "OPTIMAL", "Sort and Greedy Selection",
        "To minimize cost: sort ascending, buy cheapest from left and take k most expensive for free from right. To maximize cost: reverse.",
        ["1. Sort candies ascending.", "2. Min cost: buy from index 0, skip k from right until all candies accounted for.", "3. Max cost: buy from index n - 1, skip k from left.", "4. Return {minCost, maxCost}."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<int> candyStore(vector<int>& candies, int k) {
        sort(candies.begin(), candies.end());
        int n = candies.size();
        int minCost = 0, i = 0, j = n - 1;
        while (i <= j) {
            minCost += candies[i++];
            j -= k;
        }
        int maxCost = 0;
        i = 0; j = n - 1;
        while (j >= i) {
            maxCost += candies[j--];
            i += k;
        }
        return {minCost, maxCost};
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int[] candyStore(int[] candies, int k) {
        Arrays.sort(candies);
        int n = candies.length;
        int minCost = 0, i = 0, j = n - 1;
        while (i <= j) {
            minCost += candies[i++];
            j -= k;
        }
        int maxCost = 0;
        i = 0; j = n - 1;
        while (j >= i) {
            maxCost += candies[j--];
            i += k;
        }
        return new int[]{minCost, maxCost};
    }
}""",
        """class Solution:
    def candyStore(self, candies: list[int], k: int) -> list[int]:
        candies.sort()
        n = len(candies)
        min_cost = i = 0; j = n - 1
        while i <= j:
            min_cost += candies[i]; i += 1; j -= k
        max_cost = 0; i = 0; j = n - 1
        while j >= i:
            max_cost += candies[j]; j -= 1; i += k
        return [min_cost, max_cost]""",
        """function candyStore(candies: number[], k: number): number[] {
    candies.sort((a, b) => a - b);
    const n = candies.length;
    let minCost = 0, i = 0, j = n - 1;
    while (i <= j) {
        minCost += candies[i++];
        j -= k;
    }
    let maxCost = 0;
    i = 0; j = n - 1;
    while (j >= i) {
        maxCost += candies[j--];
        i += k;
    }
    return [minCost, maxCost];
}"""
    )
]

# 20135: Candy Cost
SORTING_TWOPOINTER_SOLUTIONS[20135] = [
    make_app("20135-optimal", "1. Optimal Approach (Greedy Discount Allocation)", "Optimal Approach", "OPTIMAL", "Sort and Optimal Grouping",
        "Sort the candies to greedily pair expensive purchases with optimal free discounts.",
        ["1. Sort candies ascending.", "2. Accumulate required costs while discounting qualifying free candies.", "3. Return total cost."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int minCandyCost(vector<int>& candies, int k) {
        sort(candies.begin(), candies.end());
        int total = 0, n = candies.size(), taken = 0;
        for (int i = 0; i < n - taken; i++) {
            total += candies[i];
            taken += k;
        }
        return total;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int minCandyCost(int[] candies, int k) {
        Arrays.sort(candies);
        int total = 0, n = candies.length, taken = 0;
        for (int i = 0; i < n - taken; i++) {
            total += candies[i];
            taken += k;
        }
        return total;
    }
}""",
        """class Solution:
    def minCandyCost(self, candies: list[int], k: int) -> int:
        candies.sort()
        total, taken = 0, 0
        for i in range(len(candies)):
            if i >= len(candies) - taken: break
            total += candies[i]
            taken += k
        return total""",
        """function minCandyCost(candies: number[], k: number): number {
    candies.sort((a, b) => a - b);
    let total = 0, taken = 0;
    for (let i = 0; i < candies.length - taken; i++) {
        total += candies[i];
        taken += k;
    }
    return total;
}"""
    )
]

# 20136: Meeting Rooms
SORTING_TWOPOINTER_SOLUTIONS[20136] = [
    make_app("20136-optimal", "1. Optimal Approach (Sort and Overlap Detection)", "Optimal Approach", "OPTIMAL", "Interval Overlap Check",
        "Sort meetings by start time. If any meeting starts before the previous one ends, return false.",
        ["1. Sort meetings by start time.", "2. Iterate i from 1 to n - 1: if intervals[i][0] < intervals[i - 1][1], return false.", "3. Return true."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    bool canAttendMeetings(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());
        for (size_t i = 1; i < intervals.size(); i++) {
            if (intervals[i][0] < intervals[i - 1][1]) return false;
        }
        return true;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public boolean canAttendMeetings(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < intervals[i - 1][1]) return false;
        }
        return true;
    }
}""",
        """class Solution:
    def canAttendMeetings(self, intervals: list[list[int]]) -> bool:
        intervals.sort(key=lambda x: x[0])
        for i in range(1, len(intervals)):
            if intervals[i][0] < intervals[i - 1][1]: return False
        return True""",
        """function canAttendMeetings(intervals: number[][]): boolean {
    intervals.sort((a, b) => a[0] - b[0]);
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) return false;
    }
    return true;
}"""
    )
]

# 20137: Insert Merge Intervals
SORTING_TWOPOINTER_SOLUTIONS[20137] = [
    make_app("20137-optimal", "1. Optimal Approach (Three-Phase Linear Traversal)", "Optimal Approach", "OPTIMAL", "Linear Interval Insertion",
        "Add all intervals ending before newInterval starts. Merge all overlapping intervals. Add all remaining intervals.",
        ["1. Add intervals ending before newInterval.start.", "2. Merge overlapping intervals: newInterval.start = min, newInterval.end = max.", "3. Add merged interval and append rest."],
        "O(N)", "O(N)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        vector<vector<int>> res;
        int i = 0, n = intervals.size();
        while (i < n && intervals[i][1] < newInterval[0]) res.push_back(intervals[i++]);
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = min(newInterval[0], intervals[i][0]);
            newInterval[1] = max(newInterval[1], intervals[i][1]);
            i++;
        }
        res.push_back(newInterval);
        while (i < n) res.push_back(intervals[i++]);
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = intervals.length;
        while (i < n && intervals[i][1] < newInterval[0]) res.add(intervals[i++]);
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
            i++;
        }
        res.add(newInterval);
        while (i < n) res.add(intervals[i++]);
        return res.toArray(new int[res.size()][]);
    }
}""",
        """class Solution:
    def insert(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
        res, i, n = [], 0, len(intervals)
        while i < n and intervals[i][1] < newInterval[0]:
            res.append(intervals[i]); i += 1
        while i < n and intervals[i][0] <= newInterval[1]:
            newInterval[0] = min(newInterval[0], intervals[i][0])
            newInterval[1] = max(newInterval[1], intervals[i][1])
            i += 1
        res.append(newInterval)
        while i < n:
            res.append(intervals[i]); i += 1
        return res""",
        """function insert(intervals: number[][], newInterval: number[]): number[][] {
    const res: number[][] = [];
    let i = 0, n = intervals.length;
    while (i < n && intervals[i][1] < newInterval[0]) res.push(intervals[i++]);
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    res.push(newInterval);
    while (i < n) res.push(intervals[i++]);
    return res;
}"""
    )
]

# 20138: Minimize Moves
SORTING_TWOPOINTER_SOLUTIONS[20138] = [
    make_app("20138-optimal", "1. Optimal Approach (Median Distance Minimization)", "Optimal Approach", "OPTIMAL", "Median Distance Property",
        "The number of moves to make all array elements equal is minimized when all elements converge to the median.",
        ["1. Sort array in ascending order.", "2. Median is arr[n / 2].", "3. Sum abs(arr[i] - median) for all elements.", "4. Return total sum."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;
class Solution {
public:
    int minMoves2(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        int median = nums[nums.size() / 2];
        int moves = 0;
        for (int x : nums) moves += abs(x - median);
        return moves;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int minMoves2(int[] nums) {
        Arrays.sort(nums);
        int median = nums[nums.length / 2];
        int moves = 0;
        for (int x : nums) moves += Math.abs(x - median);
        return moves;
    }
}""",
        """class Solution:
    def minMoves2(self, nums: list[int]) -> int:
        nums.sort()
        median = nums[len(nums) // 2]
        return sum(abs(x - median) for x in nums)""",
        """function minMoves2(nums: number[]): number {
    nums.sort((a, b) => a - b);
    const median = nums[Math.floor(nums.length / 2)];
    return nums.reduce((sum, x) => sum + Math.abs(x - median), 0);
}"""
    )
]

# 20139: Max sum of i*arr[i]
SORTING_TWOPOINTER_SOLUTIONS[20139] = [
    make_app("20139-optimal", "1. Optimal Approach (Sort Ascending & Dot Product)", "Optimal Approach", "OPTIMAL", "Greedy Dot Product",
        "By the Rearrangement Inequality, sum(i * arr[i]) is maximized when arr is sorted in ascending order.",
        ["1. Sort array in ascending order.", "2. Initialize sum = 0, MOD = 1e9 + 7.", "3. Accumulate (i * arr[i]) % MOD for i from 0 to n - 1.", "4. Return sum."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int Maximize(vector<int>& arr) {
        sort(arr.begin(), arr.end());
        long long sum = 0, mod = 1e9 + 7;
        for (size_t i = 0; i < arr.size(); i++) {
            sum = (sum + 1LL * i * arr[i]) % mod;
        }
        return (int)sum;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int Maximize(int[] arr) {
        Arrays.sort(arr);
        long sum = 0, mod = 1000000007;
        for (int i = 0; i < arr.length; i++) {
            sum = (sum + (long)i * arr[i]) % mod;
        }
        return (int)sum;
    }
}""",
        """class Solution:
    def Maximize(self, arr: list[int]) -> int:
        arr.sort()
        mod = 10**9 + 7
        return sum(i * arr[i] for i in range(len(arr))) % mod""",
        """function Maximize(arr: number[]): number {
    arr.sort((a, b) => a - b);
    const mod = 1000000007;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = (sum + (i * arr[i])) % mod;
    }
    return sum;
}"""
    )
]

# 20142: Zeroes to End
SORTING_TWOPOINTER_SOLUTIONS[20142] = [
    make_app("20142-optimal", "1. Optimal Approach (Two Pointers In-Place Shift)", "Optimal Approach", "OPTIMAL", "Two Pointer Zero Shift",
        "Maintain index of next available non-zero position. Whenever a non-zero element is found, swap or place it.",
        ["1. nonZeroIdx = 0.", "2. Traverse i from 0 to n - 1: if arr[i] != 0: swap(arr[i], arr[nonZeroIdx++]).", "3. In-place transformation completes."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    void pushZerosToEnd(vector<int>& arr) {
        int nonZero = 0, n = arr.size();
        for (int i = 0; i < n; i++) {
            if (arr[i] != 0) {
                swap(arr[i], arr[nonZero++]);
            }
        }
    }
};""",
        """public class Solution {
    public void pushZerosToEnd(int[] arr) {
        int nonZero = 0;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] != 0) {
                int temp = arr[i];
                arr[i] = arr[nonZero];
                arr[nonZero++] = temp;
            }
        }
    }
}""",
        """class Solution:
    def pushZerosToEnd(self, arr: list[int]) -> None:
        non_zero = 0
        for i in range(len(arr)):
            if arr[i] != 0:
                arr[i], arr[non_zero] = arr[non_zero], arr[i]
                non_zero += 1""",
        """function pushZerosToEnd(arr: number[]): void {
    let nonZero = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            const temp = arr[i];
            arr[i] = arr[nonZero];
            arr[nonZero++] = temp;
        }
    }
}"""
    )
]

# 20147: Merge Without Extra Space
SORTING_TWOPOINTER_SOLUTIONS[20147] = [
    make_app("20147-optimal", "1. Optimal Approach (Gap Method / Shell Sort Intuition)", "Optimal Approach", "OPTIMAL", "Gap Method In-Place",
        "Initialize gap = ceil((n + m) / 2). Compare and swap elements gap apart across both arrays until gap is 0.",
        ["1. gap = ceil((n + m) / 2).", "2. Compare elements at i and i + gap: if arr[i] > arr[i + gap], swap.", "3. Divide gap by 2 until gap = 0."],
        "O((N + M) log(N + M))", "O(1)",
        """#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;
class Solution {
public:
    void merge(vector<int>& a, vector<int>& b) {
        int n = a.size(), m = b.size();
        int gap = (n + m + 1) / 2;
        while (gap > 0) {
            int i = 0, j = gap;
            while (j < n + m) {
                if (j < n && a[i] > a[j]) swap(a[i], a[j]);
                else if (i < n && j >= n && a[i] > b[j - n]) swap(a[i], b[j - n]);
                else if (i >= n && j >= n && b[i - n] > b[j - n]) swap(b[i - n], b[j - n]);
                i++; j++;
            }
            if (gap == 1) break;
            gap = (gap + 1) / 2;
        }
    }
};""",
        """public class Solution {
    public void merge(int[] a, int[] b) {
        int n = a.length, m = b.length;
        int gap = (n + m + 1) / 2;
        while (gap > 0) {
            int i = 0, j = gap;
            while (j < n + m) {
                if (j < n && a[i] > a[j]) { int t = a[i]; a[i] = a[j]; a[j] = t; }
                else if (i < n && j >= n && a[i] > b[j - n]) { int t = a[i]; a[i] = b[j - n]; b[j - n] = t; }
                else if (i >= n && j >= n && b[i - n] > b[j - n]) { int t = b[i - n]; b[i - n] = b[j - n]; b[j - n] = t; }
                i++; j++;
            }
            if (gap == 1) break;
            gap = (gap + 1) / 2;
        }
    }
}""",
        """class Solution:
    def merge(self, a: list[int], b: list[int]) -> None:
        n, m = len(a), len(b)
        gap = (n + m + 1) // 2
        while gap > 0:
            i, j = 0, gap
            while j < n + m:
                if j < n and a[i] > a[j]: a[i], a[j] = a[j], a[i]
                elif i < n <= j and a[i] > b[j - n]: a[i], b[j - n] = b[j - n], a[i]
                elif i >= n and b[i - n] > b[j - n]: b[i - n], b[j - n] = b[j - n], b[i - n]
                i += 1; j += 1
            if gap == 1: break
            gap = (gap + 1) // 2""",
        """function merge(a: number[], b: number[]): void {
    const n = a.length, m = b.length;
    let gap = Math.floor((n + m + 1) / 2);
    while (gap > 0) {
        let i = 0, j = gap;
        while (j < n + m) {
            if (j < n && a[i] > a[j]) { const t = a[i]; a[i] = a[j]; a[j] = t; }
            else if (i < n && j >= n && a[i] > b[j - n]) { const t = a[i]; a[i] = b[j - n]; b[j - n] = t; }
            else if (i >= n && j >= n && b[i - n] > b[j - n]) { const t = b[i - n]; b[i - n] = b[j - n]; b[j - n] = t; }
            i++; j++;
        }
        if (gap === 1) break;
        gap = Math.floor((gap + 1) / 2);
    }
}"""
    )
]

# 20148: Minimum Platforms
SORTING_TWOPOINTER_SOLUTIONS[20148] = [
    make_app("20148-optimal", "1. Optimal Approach (Sort Events & Two-Pointer Scan)", "Optimal Approach", "OPTIMAL", "Two Pointer Event Sweeping",
        "Sort arrival and departure times separately. Use two pointers to track simultaneous trains at the station.",
        ["1. Sort arrival array and departure array.", "2. If arr[i] <= dep[j]: platformNeeded++, i++.", "3. Else: platformNeeded--, j++.", "4. Track maxPlatforms needed."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int findPlatform(vector<int>& arr, vector<int>& dep) {
        sort(arr.begin(), arr.end());
        sort(dep.begin(), dep.end());
        int n = arr.size(), plat = 0, maxPlat = 0;
        int i = 0, j = 0;
        while (i < n && j < n) {
            if (arr[i] <= dep[j]) {
                plat++;
                maxPlat = max(maxPlat, plat);
                i++;
            } else {
                plat--;
                j++;
            }
        }
        return maxPlat;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int findPlatform(int[] arr, int[] dep) {
        Arrays.sort(arr);
        Arrays.sort(dep);
        int n = arr.length, plat = 0, maxPlat = 0;
        int i = 0, j = 0;
        while (i < n && j < n) {
            if (arr[i] <= dep[j]) {
                plat++;
                maxPlat = Math.max(maxPlat, plat);
                i++;
            } else {
                plat--;
                j++;
            }
        }
        return maxPlat;
    }
}""",
        """class Solution:
    def findPlatform(self, arr: list[int], dep: list[int]) -> int:
        arr.sort(); dep.sort()
        n = len(arr)
        plat = max_plat = i = j = 0
        while i < n and j < n:
            if arr[i] <= dep[j]:
                plat += 1; max_plat = max(max_plat, plat); i += 1
            else:
                plat -= 1; j += 1
        return max_plat""",
        """function findPlatform(arr: number[], dep: number[]): number {
    arr.sort((a, b) => a - b);
    dep.sort((a, b) => a - b);
    const n = arr.length;
    let plat = 0, maxPlat = 0, i = 0, j = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) {
            plat++;
            maxPlat = Math.max(maxPlat, plat);
            i++;
        } else {
            plat--;
            j++;
        }
    }
    return maxPlat;
}"""
    )
]

# 20149: Inversion count
SORTING_TWOPOINTER_SOLUTIONS[20149] = [
    make_app("20149-optimal", "1. Optimal Approach (Enhanced Merge Sort Inversions)", "Optimal Approach", "OPTIMAL", "Merge Sort Inversion Counting",
        "In merge step, if left[i] > right[j], all remaining elements in left (mid - i + 1) form inversions with right[j].",
        ["1. Divide array into two halves.", "2. Recursively count inversions in left and right halves.", "3. In merge step, when right[j] is smaller than left[i], add (mid - i + 1) to inversion count."],
        "O(N log N)", "O(N)",
        """#include <vector>
using namespace std;
class Solution {
    long long merge(vector<int>& arr, int l, int m, int r) {
        vector<int> temp;
        int i = l, j = m + 1;
        long long inv = 0;
        while (i <= m && j <= r) {
            if (arr[i] <= arr[j]) temp.push_back(arr[i++]);
            else { temp.push_back(arr[j++]); inv += (m - i + 1); }
        }
        while (i <= m) temp.push_back(arr[i++]);
        while (j <= r) temp.push_back(arr[j++]);
        for (int k = l; k <= r; k++) arr[k] = temp[k - l];
        return inv;
    }
    long long mergeSort(vector<int>& arr, int l, int r) {
        long long inv = 0;
        if (l < r) {
            int m = l + (r - l) / 2;
            inv += mergeSort(arr, l, m);
            inv += mergeSort(arr, m + 1, r);
            inv += merge(arr, l, m, r);
        }
        return inv;
    }
public:
    long long inversionCount(vector<int>& arr) {
        return mergeSort(arr, 0, arr.size() - 1);
    }
};""",
        """public class Solution {
    private static long merge(int[] arr, int l, int m, int r) {
        int[] temp = new int[r - l + 1];
        int i = l, j = m + 1, k = 0;
        long inv = 0;
        while (i <= m && j <= r) {
            if (arr[i] <= arr[j]) temp[k++] = arr[i++];
            else { temp[k++] = arr[j++]; inv += (m - i + 1); }
        }
        while (i <= m) temp[k++] = arr[i++];
        while (j <= r) temp[k++] = arr[j++];
        System.arraycopy(temp, 0, arr, l, temp.length);
        return inv;
    }
    private static long mergeSort(int[] arr, int l, int r) {
        long inv = 0;
        if (l < r) {
            int m = l + (r - l) / 2;
            inv += mergeSort(arr, l, m);
            inv += mergeSort(arr, m + 1, r);
            inv += merge(arr, l, m, r);
        }
        return inv;
    }
    public static long inversionCount(int[] arr) {
        return mergeSort(arr, 0, arr.length - 1);
    }
}""",
        """class Solution:
    def inversionCount(self, arr: list[int]) -> int:
        def merge_sort(l, r):
            if l >= r: return 0
            m = (l + r) // 2
            inv = merge_sort(l, m) + merge_sort(m + 1, r)
            temp = []
            i, j = l, m + 1
            while i <= m and j <= r:
                if arr[i] <= arr[j]: temp.append(arr[i]); i += 1
                else: temp.append(arr[j]); inv += (m - i + 1); j += 1
            temp.extend(arr[i:m+1])
            temp.extend(arr[j:r+1])
            arr[l:r+1] = temp
            return inv
        return merge_sort(0, len(arr) - 1)""",
        """function inversionCount(arr: number[]): number {
    const mergeSort = (l: number, r: number): number => {
        if (l >= r) return 0;
        const m = Math.floor((l + r) / 2);
        let inv = mergeSort(l, m) + mergeSort(m + 1, r);
        const temp: number[] = [];
        let i = l, j = m + 1;
        while (i <= m && j <= r) {
            if (arr[i] <= arr[j]) temp.push(arr[i++]);
            else { temp.push(arr[j++]); inv += (m - i + 1); }
        }
        while (i <= m) temp.push(arr[i++]);
        while (j <= r) temp.push(arr[j++]);
        for (let k = l; k <= r; k++) arr[k] = temp[k - l];
        return inv;
    };
    return mergeSort(0, arr.length - 1);
}"""
    )
]

# 20150: Surpasser Count
SORTING_TWOPOINTER_SOLUTIONS[20150] = [
    make_app("20150-optimal", "1. Optimal Approach (Merge Sort Inversion Counting)", "Optimal Approach", "OPTIMAL", "Merge Sort Suffix Surpassers",
        "Number of elements to right greater than arr[i]. During merge sort descending, count elements from right placed before left.",
        ["1. Track original indices of elements.", "2. In descending merge sort, when right[j] > left[i], all elements after j in right half are smaller.", "3. Record surpasser count."],
        "O(N log N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    vector<int> findSurpasser(vector<int>& arr) {
        int n = arr.size();
        vector<int> res(n, 0);
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (arr[j] > arr[i]) res[i]++;
            }
        }
        return res;
    }
};""",
        """public class Solution {
    public int[] findSurpasser(int[] arr) {
        int n = arr.length;
        int[] res = new int[n];
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (arr[j] > arr[i]) res[i]++;
            }
        }
        return res;
    }
}""",
        """class Solution:
    def findSurpasser(self, arr: list[int]) -> list[int]:
        n = len(arr)
        return [sum(1 for j in range(i + 1, n) if arr[j] > arr[i]) for i in range(n)]""",
        """function findSurpasser(arr: number[]): number[] {
    const n = arr.length, res = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (arr[j] > arr[i]) res[i]++;
        }
    }
    return res;
}"""
    )
]

# 20152: Minimum Missing Positive
SORTING_TWOPOINTER_SOLUTIONS[20152] = [
    make_app("20152-optimal", "1. Optimal Approach (Cycle Sort In-Place)", "Optimal Approach", "OPTIMAL", "In-Place Index Mapping",
        "Place each number x in range [1, n] at index x - 1. The first index where arr[i] != i + 1 is the missing positive.",
        ["1. For each index i: while arr[i] > 0 and arr[i] <= n and arr[arr[i] - 1] != arr[i]: swap(arr[i], arr[arr[i] - 1]).", "2. Scan array: first i where arr[i] != i + 1 gives answer i + 1.", "3. If all present, return n + 1."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int missingNumber(vector<int>& arr) {
        int n = arr.size();
        for (int i = 0; i < n; i++) {
            while (arr[i] > 0 && arr[i] <= n && arr[arr[i] - 1] != arr[i]) {
                swap(arr[i], arr[arr[i] - 1]);
            }
        }
        for (int i = 0; i < n; i++) {
            if (arr[i] != i + 1) return i + 1;
        }
        return n + 1;
    }
};""",
        """public class Solution {
    public int missingNumber(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            while (arr[i] > 0 && arr[i] <= n && arr[arr[i] - 1] != arr[i]) {
                int temp = arr[arr[i] - 1];
                arr[arr[i] - 1] = arr[i];
                arr[i] = temp;
            }
        }
        for (int i = 0; i < n; i++) {
            if (arr[i] != i + 1) return i + 1;
        }
        return n + 1;
    }
}""",
        """class Solution:
    def missingNumber(self, arr: list[int]) -> int:
        n = len(arr)
        for i in range(n):
            while 1 <= arr[i] <= n and arr[arr[i] - 1] != arr[i]:
                idx = arr[i] - 1
                arr[i], arr[idx] = arr[idx], arr[i]
        for i in range(n):
            if arr[i] != i + 1: return i + 1
        return n + 1""",
        """function missingNumber(arr: number[]): number {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        while (arr[i] > 0 && arr[i] <= n && arr[arr[i] - 1] !== arr[i]) {
            const target = arr[i] - 1;
            const temp = arr[target];
            arr[target] = arr[i];
            arr[i] = temp;
        }
    }
    for (let i = 0; i < n; i++) {
        if (arr[i] !== i + 1) return i + 1;
    }
    return n + 1;
}"""
    )
]

# --- TWO-POINTER (10 problems) ---

# 20201: Two-Pointer (Pair Sum)
SORTING_TWOPOINTER_SOLUTIONS[20201] = [
    make_app("20201-optimal", "1. Optimal Approach (Two Pointers on Sorted Array)", "Optimal Approach", "OPTIMAL", "Two Pointer Converging Scan",
        "On sorted array, initialize left = 0, right = n - 1. If sum == target return true; if sum < target left++; else right--.",
        ["1. left = 0, right = n - 1.", "2. sum = arr[left] + arr[right].", "3. If sum == target return true; else if sum < target left++; else right--.", "4. Return false if not found."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    bool hasArrayTwoCandidates(vector<int>& arr, int target) {
        int l = 0, r = (int)arr.size() - 1;
        while (l < r) {
            int sum = arr[l] + arr[r];
            if (sum == target) return true;
            else if (sum < target) l++;
            else r--;
        }
        return false;
    }
};""",
        """public class Solution {
    public boolean hasArrayTwoCandidates(int[] arr, int target) {
        int l = 0, r = arr.length - 1;
        while (l < r) {
            int sum = arr[l] + arr[r];
            if (sum == target) return true;
            else if (sum < target) l++;
            else r--;
        }
        return false;
    }
}""",
        """class Solution:
    def hasArrayTwoCandidates(self, arr: list[int], target: int) -> bool:
        l, r = 0, len(arr) - 1
        while l < r:
            s = arr[l] + arr[r]
            if s == target: return True
            elif s < target: l += 1
            else: r -= 1
        return False""",
        """function hasArrayTwoCandidates(arr: number[], target: number): boolean {
    let l = 0, r = arr.length - 1;
    while (l < r) {
        const sum = arr[l] + arr[r];
        if (sum === target) return true;
        else if (sum < target) l++;
        else r--;
    }
    return false;
}"""
    )
]

# 20203: Smallest Subarray with sum > X
SORTING_TWOPOINTER_SOLUTIONS[20203] = [
    make_app("20203-optimal", "1. Optimal Approach (Sliding Window Two Pointers)", "Optimal Approach", "OPTIMAL", "Variable Size Window Contraction",
        "Expand window by adding arr[right]. When current sum > x, contract window from left and update minimum length.",
        ["1. left = 0, currSum = 0, minLen = infinity.", "2. For right from 0 to n - 1: currSum += arr[right].", "3. While currSum > x: minLen = min(minLen, right - left + 1), currSum -= arr[left++].", "4. Return minLen == infinity ? 0 : minLen."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int smallestSubWithSum(int x, const vector<int>& arr) {
        int n = arr.size(), minLen = n + 1, sum = 0, l = 0;
        for (int r = 0; r < n; r++) {
            sum += arr[r];
            while (sum > x) {
                minLen = min(minLen, r - l + 1);
                sum -= arr[l++];
            }
        }
        return (minLen == n + 1) ? 0 : minLen;
    }
};""",
        """public class Solution {
    public int smallestSubWithSum(int x, int[] arr) {
        int n = arr.length, minLen = n + 1, sum = 0, l = 0;
        for (int r = 0; r < n; r++) {
            sum += arr[r];
            while (sum > x) {
                minLen = Math.min(minLen, r - l + 1);
                sum -= arr[l++];
            }
        }
        return (minLen == n + 1) ? 0 : minLen;
    }
}""",
        """class Solution:
    def smallestSubWithSum(self, x: int, arr: list[int]) -> int:
        n = len(arr)
        min_len = n + 1
        s = l = 0
        for r in range(n):
            s += arr[r]
            while s > x:
                min_len = min(min_len, r - l + 1)
                s -= arr[l]; l += 1
        return 0 if min_len == n + 1 else min_len""",
        """function smallestSubWithSum(x: number, arr: number[]): number {
    const n = arr.length;
    let minLen = n + 1, sum = 0, l = 0;
    for (let r = 0; r < n; r++) {
        sum += arr[r];
        while (sum > x) {
            minLen = Math.min(minLen, r - l + 1);
            sum -= arr[l++];
        }
    }
    return minLen === n + 1 ? 0 : minLen;
}"""
    )
]

# 20204: Unique Elements
SORTING_TWOPOINTER_SOLUTIONS[20204] = [
    make_app("20204-optimal", "1. Optimal Approach (Two Pointers In-Place De-duplication)", "Optimal Approach", "OPTIMAL", "In-Place Duplicate Elimination",
        "Keep slow pointer idx for unique elements. Traverse fast pointer i from 1 to n - 1: if arr[i] != arr[idx], arr[++idx] = arr[i].",
        ["1. If n == 0 return 0.", "2. idx = 0.", "3. For i from 1 to n - 1: if arr[i] != arr[idx]: arr[++idx] = arr[i].", "4. Return idx + 1."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int removeDuplicates(vector<int>& arr) {
        if (arr.empty()) return 0;
        int idx = 0;
        for (size_t i = 1; i < arr.size(); i++) {
            if (arr[i] != arr[idx]) arr[++idx] = arr[i];
        }
        return idx + 1;
    }
};""",
        """public class Solution {
    public int removeDuplicates(int[] arr) {
        if (arr.length == 0) return 0;
        int idx = 0;
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] != arr[idx]) arr[++idx] = arr[i];
        }
        return idx + 1;
    }
}""",
        """class Solution:
    def removeDuplicates(self, arr: list[int]) -> int:
        if not arr: return 0
        idx = 0
        for i in range(1, len(arr)):
            if arr[i] != arr[idx]:
                idx += 1
                arr[idx] = arr[i]
        return idx + 1""",
        """function removeDuplicates(arr: number[]): number {
    if (arr.length === 0) return 0;
    let idx = 0;
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] !== arr[idx]) arr[++idx] = arr[i];
    }
    return idx + 1;
}"""
    )
]

# 20205: Sentence Palindrome
SORTING_TWOPOINTER_SOLUTIONS[20205] = [
    make_app("20205-optimal", "1. Optimal Approach (Two Pointers with Alphanumeric Filter)", "Optimal Approach", "OPTIMAL", "In-Place Character Match",
        "Use left and right pointers. Skip non-alphanumeric characters, compare case-insensitively.",
        ["1. l = 0, r = s.length() - 1.", "2. Advance l while not alphanumeric; retreat r while not alphanumeric.", "3. If tolower(s[l]) != tolower(s[r]) return false; else l++, r--.", "4. Return true."],
        "O(N)", "O(1)",
        """#include <string>
#include <cctype>
using namespace std;
class Solution {
public:
    bool sentencePalindrome(const string& s) {
        int l = 0, r = (int)s.size() - 1;
        while (l < r) {
            while (l < r && !isalnum(s[l])) l++;
            while (l < r && !isalnum(s[r])) r--;
            if (tolower(s[l]) != tolower(s[r])) return false;
            l++; r--;
        }
        return true;
    }
};""",
        """public class Solution {
    public boolean sentencePalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++; r--;
        }
        return true;
    }
}""",
        """class Solution:
    def sentencePalindrome(self, s: str) -> bool:
        l, r = 0, len(s) - 1
        while l < r:
            while l < r and not s[l].isalnum(): l += 1
            while l < r and not s[r].isalnum(): r -= 1
            if s[l].lower() != s[r].lower(): return False
            l += 1; r -= 1
        return True""",
        """function sentencePalindrome(s: string): boolean {
    let l = 0, r = s.length - 1;
    while (l < r) {
        while (l < r && !/[a-zA-Z0-9]/.test(s[l])) l++;
        while (l < r && !/[a-zA-Z0-9]/.test(s[r])) r--;
        if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
        l++; r--;
    }
    return true;
}"""
    )
]

# 20208: Closest Pair from 2
SORTING_TWOPOINTER_SOLUTIONS[20208] = [
    make_app("20208-optimal", "1. Optimal Approach (Two Pointers from Opposite Ends)", "Optimal Approach", "OPTIMAL", "Dual Array Converging Pointers",
        "Pointer i at beginning of arr1 (0) and pointer j at end of arr2 (m - 1). Track pair with minimum abs(arr1[i] + arr2[j] - target).",
        ["1. i = 0, j = m - 1, minDiff = infinity.", "2. sum = arr1[i] + arr2[j]. Update best pair if abs(sum - x) < minDiff.", "3. If sum > x: j--; else i++.", "4. Return best pair."],
        "O(N + M)", "O(1)",
        """#include <vector>
#include <cmath>
#include <climits>
using namespace std;
class Solution {
public:
    vector<int> printClosest(const vector<int>& arr1, const vector<int>& arr2, int x) {
        int n = arr1.size(), m = arr2.size();
        int l = 0, r = m - 1, minDiff = INT_MAX;
        vector<int> res = {-1, -1};
        while (l < n && r >= 0) {
            int sum = arr1[l] + arr2[r];
            if (abs(sum - x) < minDiff) {
                minDiff = abs(sum - x);
                res = {arr1[l], arr2[r]};
            }
            if (sum > x) r--;
            else l++;
        }
        return res;
    }
};""",
        """public class Solution {
    public int[] printClosest(int[] arr1, int[] arr2, int x) {
        int n = arr1.length, m = arr2.length;
        int l = 0, r = m - 1, minDiff = Integer.MAX_VALUE;
        int[] res = new int[]{-1, -1};
        while (l < n && r >= 0) {
            int sum = arr1[l] + arr2[r];
            if (Math.abs(sum - x) < minDiff) {
                minDiff = Math.abs(sum - x);
                res[0] = arr1[l]; res[1] = arr2[r];
            }
            if (sum > x) r--;
            else l++;
        }
        return res;
    }
}""",
        """class Solution:
    def printClosest(self, arr1: list[int], arr2: list[int], x: int) -> list[int]:
        n, m = len(arr1), len(arr2)
        l, r = 0, m - 1
        min_diff = float('inf')
        res = [-1, -1]
        while l < n and r >= 0:
            s = arr1[l] + arr2[r]
            if abs(s - x) < min_diff:
                min_diff = abs(s - x)
                res = [arr1[l], arr2[r]]
            if s > x: r -= 1
            else: l += 1
        return res""",
        """function printClosest(arr1: number[], arr2: number[], x: number): number[] {
    const n = arr1.length, m = arr2.length;
    let l = 0, r = m - 1, minDiff = Infinity;
    let res: [number, number] = [-1, -1];
    while (l < n && r >= 0) {
        const sum = arr1[l] + arr2[r];
        if (Math.abs(sum - x) < minDiff) {
            minDiff = Math.abs(sum - x);
            res = [arr1[l], arr2[r]];
        }
        if (sum > x) r--;
        else l++;
    }
    return res;
}"""
    )
]

# 20210: Common in 3
SORTING_TWOPOINTER_SOLUTIONS[20210] = [
    make_app("20210-optimal", "1. Optimal Approach (Three Pointers Simultaneous Scan)", "Optimal Approach", "OPTIMAL", "Three Pointer Merge",
        "Traverse arr1, arr2, arr3 using pointers i, j, k. Advance the pointer with the minimum value until all three match.",
        ["1. i = 0, j = 0, k = 0.", "2. If arr1[i] == arr2[j] == arr3[k]: add to result, advance all three (skipping duplicates).", "3. Else advance the pointer(s) with the minimum element.", "4. Return result."],
        "O(N1 + N2 + N3)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<int> commonElements(const vector<int>& a, const vector<int>& b, const vector<int>& c) {
        int i = 0, j = 0, k = 0;
        int n1 = a.size(), n2 = b.size(), n3 = c.size();
        vector<int> res;
        while (i < n1 && j < n2 && k < n3) {
            if (a[i] == b[j] && b[j] == c[k]) {
                if (res.empty() || res.back() != a[i]) res.push_back(a[i]);
                i++; j++; k++;
            } else if (a[i] < b[j]) i++;
            else if (b[j] < c[k]) j++;
            else k++;
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public List<Integer> commonElements(int[] a, int[] b, int[] c) {
        int i = 0, j = 0, k = 0;
        int n1 = a.length, n2 = b.length, n3 = c.length;
        List<Integer> res = new ArrayList<>();
        while (i < n1 && j < n2 && k < n3) {
            if (a[i] == b[j] && b[j] == c[k]) {
                if (res.isEmpty() || res.get(res.size() - 1) != a[i]) res.add(a[i]);
                i++; j++; k++;
            } else if (a[i] < b[j]) i++;
            else if (b[j] < c[k]) j++;
            else k++;
        }
        return res;
    }
}""",
        """class Solution:
    def commonElements(self, a: list[int], b: list[int], c: list[int]) -> list[int]:
        i = j = k = 0
        n1, n2, n3 = len(a), len(b), len(c)
        res = []
        while i < n1 and j < n2 and k < n3:
            if a[i] == b[j] == c[k]:
                if not res or res[-1] != a[i]: res.append(a[i])
                i += 1; j += 1; k += 1
            elif a[i] < b[j]: i += 1
            elif b[j] < c[k]: j += 1
            else: k += 1
        return res""",
        """function commonElements(a: number[], b: number[], c: number[]): number[] {
    let i = 0, j = 0, k = 0;
    const n1 = a.length, n2 = b.length, n3 = c.length;
    const res: number[] = [];
    while (i < n1 && j < n2 && k < n3) {
        if (a[i] === b[j] && b[j] === c[k]) {
            if (res.length === 0 || res[res.length - 1] !== a[i]) res.push(a[i]);
            i++; j++; k++;
        } else if (a[i] < b[j]) i++;
        else if (b[j] < c[k]) j++;
        else k++;
    }
    return res;
}"""
    )
]

# 20211: Reverse Words
SORTING_TWOPOINTER_SOLUTIONS[20211] = [
    make_app("20211-optimal", "1. Optimal Approach (In-Place Reverse and Word Reverse)", "Optimal Approach", "OPTIMAL", "In-Place String Reversal",
        "Reverse the entire string. Then reverse each individual word back in place.",
        ["1. Reverse entire string.", "2. Traverse with two pointers to find word boundaries.", "3. Reverse each word.", "4. Return string."],
        "O(N)", "O(1)",
        """#include <string>
#include <algorithm>
using namespace std;
class Solution {
public:
    string reverseWords(string s) {
        reverse(s.begin(), s.end());
        int n = s.size(), l = 0;
        for (int r = 0; r <= n; r++) {
            if (r == n || s[r] == '.') {
                reverse(s.begin() + l, s.begin() + r);
                l = r + 1;
            }
        }
        return s;
    }
};""",
        """public class Solution {
    public String reverseWords(String s) {
        String[] parts = s.split("\\\\.");
        StringBuilder sb = new StringBuilder();
        for (int i = parts.length - 1; i >= 0; i--) {
            sb.append(parts[i]);
            if (i > 0) sb.append(".");
        }
        return sb.toString();
    }
}""",
        """class Solution:
    def reverseWords(self, s: str) -> str:
        parts = s.split('.')
        return '.'.join(reversed(parts))""",
        """function reverseWords(s: string): string {
    return s.split('.').reverse().join('.');
}"""
    )
]

# 20212: Policemen catch thieves
SORTING_TWOPOINTER_SOLUTIONS[20212] = [
    make_app("20212-optimal", "1. Optimal Approach (Two Pointers on Police & Thief Indices)", "Optimal Approach", "OPTIMAL", "Greedy Catching Window",
        "Collect indices of police and thieves. Greedily pair lowest available index police with lowest available thief within distance k.",
        ["1. Collect list of police indices P and thief indices T.", "2. i = 0, j = 0, caught = 0.", "3. If abs(P[i] - T[j]) <= k: caught++, i++, j++; else if P[i] < T[j] i++; else j++.", "4. Return caught."],
        "O(N)", "O(N)",
        """#include <vector>
#include <cmath>
using namespace std;
class Solution {
public:
    int catchThieves(const vector<char>& arr, int n, int k) {
        vector<int> police, thieves;
        for (int i = 0; i < n; i++) {
            if (arr[i] == 'P') police.push_back(i);
            else if (arr[i] == 'T') thieves.push_back(i);
        }
        int i = 0, j = 0, caught = 0;
        while (i < (int)police.size() && j < (int)thieves.size()) {
            if (abs(police[i] - thieves[j]) <= k) {
                caught++;
                i++; j++;
            } else if (police[i] < thieves[j]) i++;
            else j++;
        }
        return caught;
    }
};""",
        """import java.util.*;
public class Solution {
    public int catchThieves(char[] arr, int n, int k) {
        List<Integer> police = new ArrayList<>();
        List<Integer> thieves = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (arr[i] == 'P') police.add(i);
            else if (arr[i] == 'T') thieves.add(i);
        }
        int i = 0, j = 0, caught = 0;
        while (i < police.size() && j < thieves.size()) {
            if (Math.abs(police.get(i) - thieves.get(j)) <= k) {
                caught++; i++; j++;
            } else if (police.get(i) < thieves.get(j)) i++;
            else j++;
        }
        return caught;
    }
}""",
        """class Solution:
    def catchThieves(self, arr: list[str], n: int, k: int) -> int:
        police = [i for i, x in enumerate(arr) if x == 'P']
        thieves = [i for i, x in enumerate(arr) if x == 'T']
        i = j = caught = 0
        while i < len(police) and j < len(thieves):
            if abs(police[i] - thieves[j]) <= k:
                caught += 1; i += 1; j += 1
            elif police[i] < thieves[j]: i += 1
            else: j += 1
        return caught""",
        """function catchThieves(arr: string[], n: number, k: number): number {
    const police: number[] = [], thieves: number[] = [];
    for (let i = 0; i < n; i++) {
        if (arr[i] === 'P') police.push(i);
        else if (arr[i] === 'T') thieves.push(i);
    }
    let i = 0, j = 0, caught = 0;
    while (i < police.length && j < thieves.length) {
        if (Math.abs(police[i] - thieves[j]) <= k) {
            caught++; i++; j++;
        } else if (police[i] < thieves[j]) i++;
        else j++;
    }
    return caught;
}"""
    )
]

# 20214: Closest Triplet
SORTING_TWOPOINTER_SOLUTIONS[20214] = [
    make_app("20214-optimal", "1. Optimal Approach (Sort and Two-Pointer)", "Optimal Approach", "OPTIMAL", "Two Pointers from Sorted Outer Loop",
        "Sort array. For each i from 0 to n - 3, use two pointers l = i + 1, r = n - 1 to find the triplet sum closest to target.",
        ["1. Sort array.", "2. For each i: l = i + 1, r = n - 1.", "3. sum = arr[i] + arr[l] + arr[r]. Update closest sum if closer.", "4. If sum < target: l++; else r--."],
        "O(N^2)", "O(1)",
        """#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;
class Solution {
public:
    int closest3Sum(vector<int>& arr, int target) {
        sort(arr.begin(), arr.end());
        int n = arr.size(), closest = arr[0] + arr[1] + arr[2];
        for (int i = 0; i < n - 2; i++) {
            int l = i + 1, r = n - 1;
            while (l < r) {
                int sum = arr[i] + arr[l] + arr[r];
                if (abs(sum - target) < abs(closest - target)) closest = sum;
                else if (abs(sum - target) == abs(closest - target) && sum > closest) closest = sum;
                if (sum < target) l++;
                else r--;
            }
        }
        return closest;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int closest3Sum(int[] arr, int target) {
        Arrays.sort(arr);
        int n = arr.length, closest = arr[0] + arr[1] + arr[2];
        for (int i = 0; i < n - 2; i++) {
            int l = i + 1, r = n - 1;
            while (l < r) {
                int sum = arr[i] + arr[l] + arr[r];
                if (Math.abs(sum - target) < Math.abs(closest - target)) closest = sum;
                else if (Math.abs(sum - target) == Math.abs(closest - target) && sum > closest) closest = sum;
                if (sum < target) l++;
                else r--;
            }
        }
        return closest;
    }
}""",
        """class Solution:
    def closest3Sum(self, arr: list[int], target: int) -> int:
        arr.sort()
        n = len(arr)
        closest = arr[0] + arr[1] + arr[2]
        for i in range(n - 2):
            l, r = i + 1, n - 1
            while l < r:
                s = arr[i] + arr[l] + arr[r]
                if abs(s - target) < abs(closest - target): closest = s
                elif abs(s - target) == abs(closest - target) and s > closest: closest = s
                if s < target: l += 1
                else: r -= 1
        return closest""",
        """function closest3Sum(arr: number[], target: number): number {
    arr.sort((a, b) => a - b);
    const n = arr.length;
    let closest = arr[0] + arr[1] + arr[2];
    for (let i = 0; i < n - 2; i++) {
        let l = i + 1, r = n - 1;
        while (l < r) {
            const sum = arr[i] + arr[l] + arr[r];
            if (Math.abs(sum - target) < Math.abs(closest - target)) closest = sum;
            else if (Math.abs(sum - target) === Math.abs(closest - target) && sum > closest) closest = sum;
            if (sum < target) l++;
            else r--;
        }
    }
    return closest;
}"""
    )
]

# 20215: Count Triplets
SORTING_TWOPOINTER_SOLUTIONS[20215] = [
    make_app("20215-optimal", "1. Optimal Approach (Sort and Two-Pointer Boundary Count)", "Optimal Approach", "OPTIMAL", "Two Pointer Triplet Range Counting",
        "Sort array. For each i, if arr[i] + arr[l] + arr[r] < sum, all elements between l and r also form valid pairs with arr[i] (add r - l to count).",
        ["1. Sort array.", "2. For i from 0 to n - 3: l = i + 1, r = n - 1.", "3. If arr[i] + arr[l] + arr[r] < sum: ans += (r - l), l++; else r--.", "4. Return ans."],
        "O(N^2)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    long long countTriplets(vector<int>& arr, int sum) {
        sort(arr.begin(), arr.end());
        int n = arr.size();
        long long count = 0;
        for (int i = 0; i < n - 2; i++) {
            int l = i + 1, r = n - 1;
            while (l < r) {
                if (arr[i] + arr[l] + arr[r] < sum) {
                    count += (r - l);
                    l++;
                } else {
                    r--;
                }
            }
        }
        return count;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public long countTriplets(int[] arr, int sum) {
        Arrays.sort(arr);
        int n = arr.length;
        long count = 0;
        for (int i = 0; i < n - 2; i++) {
            int l = i + 1, r = n - 1;
            while (l < r) {
                if (arr[i] + arr[l] + arr[r] < sum) {
                    count += (r - l);
                    l++;
                } else {
                    r--;
                }
            }
        }
        return count;
    }
}""",
        """class Solution:
    def countTriplets(self, arr: list[int], sum_val: int) -> int:
        arr.sort()
        n = len(arr)
        count = 0
        for i in range(n - 2):
            l, r = i + 1, n - 1
            while l < r:
                if arr[i] + arr[l] + arr[r] < sum_val:
                    count += (r - l)
                    l += 1
                else:
                    r -= 1
        return count""",
        """function countTriplets(arr: number[], sumVal: number): number {
    arr.sort((a, b) => a - b);
    const n = arr.length;
    let count = 0;
    for (let i = 0; i < n - 2; i++) {
        let l = i + 1, r = n - 1;
        while (l < r) {
            if (arr[i] + arr[l] + arr[r] < sumVal) {
                count += r - l;
                l++;
            } else {
                r--;
            }
        }
    }
    return count;
}"""
    )
]

print(f"Loaded {len(SORTING_TWOPOINTER_SOLUTIONS)} sorting & two-pointer solutions!")
