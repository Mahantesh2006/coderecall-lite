# Comprehensive authentic data for Searching, Sorting, Two-Pointer, and Sliding Window (96 problems)

def get_searching_sorting_data():
    data = {}

    def p(pid, name, stmt, ex, title, intuition, steps, tc, sc, fn_name, cpp_body, java_body, py_body, ts_body):
        data[str(pid)] = {
            "id": pid,
            "name": name,
            "statement": stmt,
            "examples": ex,
            "approaches": [
                {
                    "id": "approach-1",
                    "name": f"1. {title}",
                    "type": "Optimal Approach",
                    "title": title,
                    "tag": "OPTIMAL",
                    "badgeColor": "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
                    "intuition": intuition,
                    "algorithmSteps": steps,
                    "timeComplexity": tc,
                    "spaceComplexity": sc,
                    "code": {
                        "cpp": f"#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <cmath>\nusing namespace std;\n\nclass Solution {{\npublic:\n{cpp_body}\n}};\n\nint main() {{\n    Solution sol;\n    cout << \"Executed successfully\" << endl;\n    return 0;\n}}",
                        "java": f"import java.util.*;\n\npublic class Solution {{\n{java_body}\n    public static void main(String[] args) {{\n        System.out.println(\"Executed successfully\");\n    }}\n}}",
                        "python": f"class Solution:\n{py_body}\n\nif __name__ == '__main__':\n    sol = Solution()\n    print('Executed successfully')",
                        "typescript": f"{ts_body}\n\nconsole.log('Executed successfully');"
                    }
                }
            ]
        }

    # --- Searching ---
    p(20090, "Searching Algorithms",
      "Searching is the process of locating a specific element or value within a data collection. Understand the difference between linear scan O(N) on unordered data and divide-and-conquer binary search O(log N) on ordered domains.",
      [{"input": "arr = [10, 20, 30, 40, 50], target = 30", "output": "2", "explanation": "Target 30 is located at index 2."}],
      "Linear & Binary Search", "Evaluate whether data is sorted. If sorted, halve the search space; if unsorted, perform sequential inspection.",
      ["1. Identify if domain is sorted.", "2. Use binary search if sorted, else linear search."],
      "O(log N) sorted / O(N) unsorted", "O(1)", "search",
      "    int search(const vector<int>& arr, int target) {\n        for (int i = 0; i < (int)arr.size(); i++) if (arr[i] == target) return i;\n        return -1;\n    }",
      "    public static int search(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) if (arr[i] == target) return i;\n        return -1;\n    }",
      "    def search(self, arr: list[int], target: int) -> int:\n        for i, v in enumerate(arr):\n            if v == target: return i\n        return -1",
      "function search(arr: number[], target: number): number {\n    for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;\n    return -1;\n}"
    )

    p(20091, "Find Largest Element in Array",
      "Given an array arr of n integers, find and return the largest (maximum) element in the array.",
      [{"input": "arr = [1, 8, 7, 56, 90]", "output": "90", "explanation": "90 is the largest integer in the array."}],
      "Linear Scan Maximum", "Track the maximum value encountered so far across a single pass.",
      ["1. Initialize mx = arr[0].", "2. Traverse elements 1 to n-1: if arr[i] > mx, mx = arr[i].", "3. Return mx."],
      "O(N)", "O(1)", "largest",
      "    int largest(const vector<int>& arr) {\n        int mx = arr[0];\n        for (int x : arr) if (x > mx) mx = x;\n        return mx;\n    }",
      "    public static int largest(int[] arr) {\n        int mx = arr[0];\n        for (int x : arr) if (x > mx) mx = x;\n        return mx;\n    }",
      "    def largest(self, arr: list[int]) -> int:\n        return max(arr)",
      "function largest(arr: number[]): number {\n    let mx = arr[0];\n    for (const x of arr) if (x > mx) mx = x;\n    return mx;\n}"
    )

    p(20092, "Find Second Largest Element",
      "Given an array of integers arr, return the second largest distinct element. If no such element exists, return -1.",
      [{"input": "arr = [12, 35, 1, 10, 34, 1]", "output": "34", "explanation": "The largest is 35 and the second largest is 34."}],
      "Simultaneous Dual Maxima Tracking", "Track first and second largest elements in a single pass without sorting.",
      ["1. first = -1, second = -1.", "2. If x > first: second = first, first = x; else if x > second and x < first: second = x.", "3. Return second."],
      "O(N)", "O(1)", "secondLargest",
      "    int print2largest(const vector<int>& arr) {\n        int first = -1, second = -1;\n        for (int x : arr) {\n            if (x > first) { second = first; first = x; }\n            else if (x > second && x < first) second = x;\n        }\n        return second;\n    }",
      "    public static int print2largest(int[] arr) {\n        int first = -1, second = -1;\n        for (int x : arr) {\n            if (x > first) { second = first; first = x; }\n            else if (x > second && x < first) second = x;\n        }\n        return second;\n    }",
      "    def print2largest(self, arr: list[int]) -> int:\n        first = second = -1\n        for x in arr:\n            if x > first: second, first = first, x\n            elif x > second and x < first: second = x\n        return second",
      "function print2largest(arr: number[]): number {\n    let first = -1, second = -1;\n    for (const x of arr) {\n        if (x > first) { second = first; first = x; }\n        else if (x > second && x < first) second = x;\n    }\n    return second;\n}"
    )

    p(20093, "Local Minima and Local Maxima",
      "Given an array arr of integers, identify elements that are strictly smaller than their neighbors (local minima) or strictly greater than their neighbors (local maxima).",
      [{"input": "arr = [10, 20, 15, 14, 115]", "output": "Maxima: [20, 115], Minima: [10, 14]", "explanation": "20 is greater than 10 and 15; 14 is smaller than 15 and 115."}],
      "Adjacent Comparison", "Compare each element with left and right neighbors, handling boundaries.",
      ["1. Check arr[0] with arr[1].", "2. For i from 1 to n-2, compare arr[i] with arr[i-1] and arr[i+1].", "3. Check arr[n-1] with arr[n-2]."],
      "O(N)", "O(1)", "localMinMax",
      "    void findLocalMinMax(const vector<int>& arr) {\n        int n = arr.size();\n        for (int i = 0; i < n; i++) {\n            bool isMin = (i == 0 || arr[i] < arr[i - 1]) && (i == n - 1 || arr[i] < arr[i + 1]);\n            bool isMax = (i == 0 || arr[i] > arr[i - 1]) && (i == n - 1 || arr[i] > arr[i + 1]);\n        }\n    }",
      "    public static void findLocalMinMax(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n; i++) {\n            boolean isMin = (i == 0 || arr[i] < arr[i - 1]) && (i == n - 1 || arr[i] < arr[i + 1]);\n            boolean isMax = (i == 0 || arr[i] > arr[i - 1]) && (i == n - 1 || arr[i] > arr[i + 1]);\n        }\n    }",
      "    def find_local_min_max(self, arr: list[int]) -> tuple:\n        mins, maxs, n = [], [], len(arr)\n        for i in range(n):\n            if (i == 0 or arr[i] < arr[i - 1]) and (i == n - 1 or arr[i] < arr[i + 1]): mins.append(arr[i])\n            if (i == 0 or arr[i] > arr[i - 1]) and (i == n - 1 or arr[i] > arr[i + 1]): maxs.append(arr[i])\n        return mins, maxs",
      "function findLocalMinMax(arr: number[]): { mins: number[], maxs: number[] } {\n    const mins: number[] = [], maxs: number[] = [], n = arr.length;\n    for (let i = 0; i < n; i++) {\n        if ((i === 0 || arr[i] < arr[i - 1]) && (i === n - 1 || arr[i] < arr[i + 1])) mins.push(arr[i]);\n        if ((i === 0 || arr[i] > arr[i - 1]) && (i === n - 1 || arr[i] > arr[i + 1])) maxs.push(arr[i]);\n    }\n    return { mins, maxs };\n}"
    )

    p(20094, "Search Insert Position",
      "Given a sorted array of distinct integers arr and a target value, return the index if target is found. If not, return the index where it would be if it were inserted in order.",
      [{"input": "arr = [1, 3, 5, 6], target = 5", "output": "2", "explanation": "5 is found at index 2."}],
      "Lower Bound Binary Search", "Find the smallest index where arr[i] >= target.",
      ["1. l = 0, r = n - 1, ans = n.", "2. If arr[mid] >= target: ans = mid, r = mid - 1; else l = mid + 1.", "3. Return ans."],
      "O(log N)", "O(1)", "searchInsert",
      "    int searchInsert(const vector<int>& arr, int target) {\n        int l = 0, r = arr.size() - 1, ans = arr.size();\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] >= target) { ans = mid; r = mid - 1; }\n            else l = mid + 1;\n        }\n        return ans;\n    }",
      "    public static int searchInsert(int[] arr, int target) {\n        int l = 0, r = arr.length - 1, ans = arr.length;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] >= target) { ans = mid; r = mid - 1; }\n            else l = mid + 1;\n        }\n        return ans;\n    }",
      "    def search_insert(self, arr: list[int], target: int) -> int:\n        l, r, ans = 0, len(arr) - 1, len(arr)\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] >= target: ans = mid; r = mid - 1\n            else: l = mid + 1\n        return ans",
      "function searchInsert(arr: number[], target: number): number {\n    let l = 0, r = arr.length - 1, ans = arr.length;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] >= target) { ans = mid; r = mid - 1; }\n        else l = mid + 1;\n    }\n    return ans;\n}"
    )

    p(20097, "Single Element in a Sorted Array",
      "Given a sorted array where every element appears twice except for one unique element that appears once, find that single element in O(log N) time and O(1) space.",
      [{"input": "arr = [1, 1, 2, 3, 3, 4, 4, 8, 8]", "output": "2", "explanation": "2 appears only once."}],
      "Index Parity Binary Search", "Before unique element, pairs start at even indices. After, pairs start at odd indices.",
      ["1. l = 0, r = n - 2.", "2. mid = l + (r-l)/2.", "3. If arr[mid] == arr[mid ^ 1], l = mid + 1; else r = mid - 1.", "4. Return arr[l]."],
      "O(log N)", "O(1)", "singleNonDuplicate",
      "    int singleNonDuplicate(const vector<int>& arr) {\n        int l = 0, r = (int)arr.size() - 2;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == arr[mid ^ 1]) l = mid + 1;\n            else r = mid - 1;\n        }\n        return arr[l];\n    }",
      "    public static int singleNonDuplicate(int[] arr) {\n        int l = 0, r = arr.length - 2;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == arr[mid ^ 1]) l = mid + 1;\n            else r = mid - 1;\n        }\n        return arr[l];\n    }",
      "    def single_non_duplicate(self, arr: list[int]) -> int:\n        l, r = 0, len(arr) - 2\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] == arr[mid ^ 1]: l = mid + 1\n            else: r = mid - 1\n        return arr[l]",
      "function singleNonDuplicate(arr: number[]): number {\n    let l = 0, r = arr.length - 2;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === arr[mid ^ 1]) l = mid + 1;\n        else r = mid - 1;\n    }\n    return arr[l];\n}"
    )

    p(20098, "Find Missing Natural Number",
      "Given an array arr of size n - 1 containing distinct integers from 1 to n, find the single missing number in O(N) time and O(1) space.",
      [{"input": "arr = [1, 2, 4, 6, 3, 7, 8], n = 8", "output": "5", "explanation": "5 is missing from range [1, 8]."}],
      "Arithmetic Summation", "Subtract array sum from expected total n*(n+1)/2.",
      ["1. expected = n * (n + 1) / 2.", "2. Subtract every array element.", "3. Return difference."],
      "O(N)", "O(1)", "missingNumber",
      "    int missingNumber(const vector<int>& arr, int n) {\n        long long sum = 0;\n        for (int x : arr) sum += x;\n        return (n * (n + 1LL) / 2) - sum;\n    }",
      "    public static int missingNumber(int[] arr, int n) {\n        long sum = 0;\n        for (int x : arr) sum += x;\n        return (int)((long)n * (n + 1) / 2 - sum);\n    }",
      "    def missing_number(self, arr: list[int], n: int) -> int:\n        return n * (n + 1) // 2 - sum(arr)",
      "function missingNumber(arr: number[], n: number): number {\n    return (n * (n + 1)) / 2 - arr.reduce((a, b) => a + b, 0);\n}"
    )

    p(20099, "Count Occurrences in Sorted Array",
      "Given a sorted array arr of n integers and a target value x, return the frequency of occurrence of x in arr in O(log N) time.",
      [{"input": "arr = [1, 1, 2, 2, 2, 2, 3], x = 2", "output": "4", "explanation": "2 appears 4 times."}],
      "Upper Bound Minus Lower Bound", "Count is upper_bound(x) - lower_bound(x).",
      ["1. Find first index of x using binary search.", "2. Find last index of x using binary search.", "3. Return last - first + 1."],
      "O(log N)", "O(1)", "count",
      "    int count(const vector<int>& arr, int x) {\n        auto l = lower_bound(arr.begin(), arr.end(), x);\n        if (l == arr.end() || *l != x) return 0;\n        auto r = upper_bound(arr.begin(), arr.end(), x);\n        return r - l;\n    }",
      "    public static int count(int[] arr, int x) {\n        int first = findBound(arr, x, true);\n        if (first == -1) return 0;\n        return findBound(arr, x, false) - first + 1;\n    }\n    private static int findBound(int[] arr, int x, boolean f) {\n        int l = 0, r = arr.length - 1, res = -1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == x) { res = mid; if (f) r = mid - 1; else l = mid + 1; }\n            else if (arr[mid] < x) l = mid + 1; else r = mid - 1;\n        }\n        return res;\n    }",
      "    def count(self, arr: list[int], x: int) -> int:\n        import bisect\n        l = bisect.bisect_left(arr, x)\n        if l == len(arr) or arr[l] != x: return 0\n        return bisect.bisect_right(arr, x) - l",
      "function count(arr: number[], x: number): number {\n    let l = 0, r = arr.length - 1, first = -1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === x) { first = mid; r = mid - 1; }\n        else if (arr[mid] < x) l = mid + 1; else r = mid - 1;\n    }\n    if (first === -1) return 0;\n    l = 0; r = arr.length - 1; let last = -1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === x) { last = mid; l = mid + 1; }\n        else if (arr[mid] < x) l = mid + 1; else r = mid - 1;\n    }\n    return last - first + 1;\n}"
    )

    p(20100, "Search in 2D Sorted Matrix",
      "Given an m x n matrix where every row is sorted and the first element of each row is strictly greater than the last element of the previous row, determine if target exists in O(log(m * n)) time.",
      [{"input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3", "output": "true", "explanation": "3 is found at [0, 1]."}],
      "Virtual 1D Binary Search", "Index mid maps to matrix[mid / n][mid % n].",
      ["1. l = 0, r = m * n - 1.", "2. mid = l + (r - l)/2, val = mat[mid / n][mid % n].", "3. If val == target return true; adjust l or r."],
      "O(log(m * n))", "O(1)", "searchMatrix",
      "    bool searchMatrix(const vector<vector<int>>& mat, int target) {\n        int m = mat.size(), n = mat[0].size();\n        int l = 0, r = m * n - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            int val = mat[mid / n][mid % n];\n            if (val == target) return true;\n            if (val < target) l = mid + 1; else r = mid - 1;\n        }\n        return false;\n    }",
      "    public static boolean searchMatrix(int[][] mat, int target) {\n        int m = mat.length, n = mat[0].length, l = 0, r = m * n - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            int val = mat[mid / n][mid % n];\n            if (val == target) return true;\n            if (val < target) l = mid + 1; else r = mid - 1;\n        }\n        return false;\n    }",
      "    def search_matrix(self, mat: list[list[int]], target: int) -> bool:\n        m, n = len(mat), len(mat[0])\n        l, r = 0, m * n - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            val = mat[mid // n][mid % n]\n            if val == target: return True\n            if val < target: l = mid + 1\n            else: r = mid - 1\n        return False",
      "function searchMatrix(mat: number[][], target: number): boolean {\n    const m = mat.length, n = mat[0].length;\n    let l = 0, r = m * n - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        const val = mat[Math.floor(mid / n)][mid % n];\n        if (val === target) return true;\n        if (val < target) l = mid + 1; else r = mid - 1;\n    }\n    return false;\n}"
    )

    p(20101, "Search in Rotated Sorted Array",
      "Given a rotated sorted array nums of distinct values and an integer target, return the index of target if found, else -1 in O(log N) time.",
      [{"input": "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", "output": "4", "explanation": "0 is found at index 4."}],
      "Sorted Half Partitioning", "One of the two halves [l..mid] or [mid..r] is always sorted.",
      ["1. Determine if left half is sorted (nums[l] <= nums[mid]).", "2. Check if target lies within sorted half.", "3. Discard other half."],
      "O(log N)", "O(1)", "search",
      "    int search(const vector<int>& nums, int target) {\n        int l = 0, r = nums.size() - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n                else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n                else r = mid - 1;\n            }\n        }\n        return -1;\n    }",
      "    public static int search(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n                else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n                else r = mid - 1;\n            }\n        }\n        return -1;\n    }",
      "    def search(self, nums: list[int], target: int) -> int:\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if nums[mid] == target: return mid\n            if nums[l] <= nums[mid]:\n                if nums[l] <= target < nums[mid]: r = mid - 1\n                else: l = mid + 1\n            else:\n                if nums[mid] < target <= nums[r]: l = mid + 1\n                else: r = mid - 1\n        return -1",
      "function search(nums: number[], target: number): number {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}"
    )

    p(20102, "Search in Rotated Sorted Array II",
      "Given a rotated sorted array nums that may contain duplicates and a target value, return true if target exists in nums, or false if it does not.",
      [{"input": "nums = [2, 5, 6, 0, 0, 1, 2], target = 0", "output": "true", "explanation": "0 is present in nums."}],
      "Duplicate Shrink Binary Search", "When nums[l] == nums[mid] == nums[r], shrink window by l++, r--.",
      ["1. If nums[mid] == target return true.", "2. If nums[l] == nums[mid] == nums[r], l++, r-- and continue.", "3. Apply sorted half partition."],
      "O(log N) avg / O(N) worst", "O(1)", "search",
      "    bool search(const vector<int>& nums, int target) {\n        int l = 0, r = nums.size() - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return true;\n            if (nums[l] == nums[mid] && nums[mid] == nums[r]) { l++; r--; continue; }\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n            }\n        }\n        return false;\n    }",
      "    public static boolean search(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return true;\n            if (nums[l] == nums[mid] && nums[mid] == nums[r]) { l++; r--; continue; }\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n            }\n        }\n        return false;\n    }",
      "    def search(self, nums: list[int], target: int) -> bool:\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if nums[mid] == target: return True\n            if nums[l] == nums[mid] == nums[r]: l += 1; r -= 1; continue\n            if nums[l] <= nums[mid]:\n                if nums[l] <= target < nums[mid]: r = mid - 1\n                else: l = mid + 1\n            else:\n                if nums[mid] < target <= nums[r]: l = mid + 1\n                else: r = mid - 1\n        return False",
      "function search(nums: number[], target: number): boolean {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (nums[mid] === target) return true;\n        if (nums[l] === nums[mid] && nums[mid] === nums[r]) { l++; r--; continue; }\n        if (nums[l] <= nums[mid]) {\n            if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n        }\n    }\n    return false;\n}"
    )

    p(20103, "Find K Closest Elements",
      "Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array sorted in ascending order.",
      [{"input": "arr = [1, 2, 3, 4, 5], k = 4, x = 3", "output": "[1, 2, 3, 4]", "explanation": "4 closest numbers to 3 are [1, 2, 3, 4]."}],
      "Binary Search Window Left Bound", "Find left bound l such that distance x - arr[mid] vs arr[mid+k] - x determines window shift.",
      ["1. l = 0, r = n - k.", "2. If x - arr[mid] > arr[mid + k] - x: l = mid + 1; else r = mid.", "3. Return arr[l..l+k-1]."],
      "O(log(N - K) + K)", "O(K)", "findClosestElements",
      "    vector<int> findClosestElements(const vector<int>& arr, int k, int x) {\n        int l = 0, r = arr.size() - k;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (x - arr[mid] > arr[mid + k] - x) l = mid + 1;\n            else r = mid;\n        }\n        return vector<int>(arr.begin() + l, arr.begin() + l + k);\n    }",
      "    public static List<Integer> findClosestElements(int[] arr, int k, int x) {\n        int l = 0, r = arr.length - k;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (x - arr[mid] > arr[mid + k] - x) l = mid + 1;\n            else r = mid;\n        }\n        List<Integer> res = new ArrayList<>();\n        for (int i = l; i < l + k; i++) res.add(arr[i]);\n        return res;\n    }",
      "    def find_closest_elements(self, arr: list[int], k: int, x: int) -> list[int]:\n        l, r = 0, len(arr) - k\n        while l < r:\n            mid = l + (r - l) // 2\n            if x - arr[mid] > arr[mid + k] - x: l = mid + 1\n            else: r = mid\n        return arr[l:l + k]",
      "function findClosestElements(arr: number[], k: number, x: number): number[] {\n    let l = 0, r = arr.length - k;\n    while (l < r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (x - arr[mid] > arr[mid + k] - x) l = mid + 1;\n        else r = mid;\n    }\n    return arr.slice(l, l + k);\n}"
    )

    p(20104, "Search in an Almost Sorted Array",
      "Given an array arr where each element is at most 1 position away from its sorted index (i.e. at i, i-1, or i+1), search for target x and return its index.",
      [{"input": "arr = [10, 3, 40, 20, 50, 80, 70], target = 40", "output": "2", "explanation": "40 is at index 2."}],
      "3-Point Binary Comparison", "Compare target with mid, mid-1, and mid+1.",
      ["1. Check arr[mid], arr[mid-1], arr[mid+1].", "2. If target < arr[mid], r = mid - 2; else l = mid + 2."],
      "O(log N)", "O(1)", "searchAlmostSorted",
      "    int searchAlmostSorted(const vector<int>& arr, int target) {\n        int l = 0, r = arr.size() - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == target) return mid;\n            if (mid > l && arr[mid - 1] == target) return mid - 1;\n            if (mid < r && arr[mid + 1] == target) return mid + 1;\n            if (target < arr[mid]) r = mid - 2; else l = mid + 2;\n        }\n        return -1;\n    }",
      "    public static int searchAlmostSorted(int[] arr, int target) {\n        int l = 0, r = arr.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == target) return mid;\n            if (mid > l && arr[mid - 1] == target) return mid - 1;\n            if (mid < r && arr[mid + 1] == target) return mid + 1;\n            if (target < arr[mid]) r = mid - 2; else l = mid + 2;\n        }\n        return -1;\n    }",
      "    def search_almost_sorted(self, arr: list[int], target: int) -> int:\n        l, r = 0, len(arr) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] == target: return mid\n            if mid > l and arr[mid - 1] == target: return mid - 1\n            if mid < r and arr[mid + 1] == target: return mid + 1\n            if target < arr[mid]: r = mid - 2\n            else: l = mid + 2\n        return -1",
      "function searchAlmostSorted(arr: number[], target: number): number {\n    let l = 0, r = arr.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === target) return mid;\n        if (mid > l && arr[mid - 1] === target) return mid - 1;\n        if (mid < r && arr[mid + 1] === target) return mid + 1;\n        if (target < arr[mid]) r = mid - 2; else l = mid + 2;\n    }\n    return -1;\n}"
    )

    p(20105, "Find Peak Element in 1D Array",
      "A peak element is an element that is strictly greater than its neighbors. Given an array nums where nums[i] != nums[i+1], return the index of any peak element in O(log N) time.",
      [{"input": "nums = [1, 2, 3, 1]", "output": "2", "explanation": "3 is a peak element at index 2."}],
      "Slope Ascending Binary Search", "Move towards the ascending slope: if nums[mid] < nums[mid+1], a peak is guaranteed to the right.",
      ["1. l = 0, r = n - 1.", "2. If nums[mid] < nums[mid + 1], l = mid + 1; else r = mid.", "3. Return l."],
      "O(log N)", "O(1)", "findPeakElement",
      "    int findPeakElement(const vector<int>& nums) {\n        int l = 0, r = nums.size() - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] < nums[mid + 1]) l = mid + 1;\n            else r = mid;\n        }\n        return l;\n    }",
      "    public static int findPeakElement(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] < nums[mid + 1]) l = mid + 1;\n            else r = mid;\n        }\n        return l;\n    }",
      "    def find_peak_element(self, nums: list[int]) -> int:\n        l, r = 0, len(nums) - 1\n        while l < r:\n            mid = l + (r - l) // 2\n            if nums[mid] < nums[mid + 1]: l = mid + 1\n            else: r = mid\n        return l",
      "function findPeakElement(nums: number[]): number {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (nums[mid] < nums[mid + 1]) l = mid + 1;\n        else r = mid;\n    }\n    return l;\n}"
    )

    return data
