import json
import os
import sys

sys.path.append(os.path.dirname(__file__))
from apply_enrichment import apply_enrichment_dict

data = {}

def add_p(pid, name, statement, ex, title, intuition, steps, tc, sc, cpp, java, py, ts):
    data[str(pid)] = {
        "id": pid,
        "name": name,
        "statement": statement,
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
                    "cpp": cpp,
                    "java": java,
                    "python": py,
                    "typescript": ts
                }
            }
        ]
    }

# ----------------- SEARCHING (34) -----------------
add_p(
    20090, "Searching Algorithms",
    "Searching Algorithms are fundamental techniques designed to locate a specific target element or key within a data structure (such as an array, linked list, or tree). Master linear sequential scanning on unsorted datasets and logarithmic divide-and-conquer binary search on ordered domains.",
    [{"input": "arr = [10, 50, 30, 70, 80, 20], target = 30", "output": "2", "explanation": "Target 30 is found at index 2."}],
    "Sequential and Binary Search Fundamentals",
    "On unsorted data, inspect each element sequentially in O(N) time. On sorted collections, evaluate the midpoint to eliminate half the candidate search space in O(log N) time.",
    ["1. If data is sorted, initialize low = 0, high = n - 1.", "2. Compare target with arr[mid].", "3. Narrow to left or right sub-array."],
    "O(log N) sorted / O(N) unsorted", "O(1) auxiliary space",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint search(const vector<int>& arr, int target) {\n    for (int i = 0; i < (int)arr.size(); i++) if (arr[i] == target) return i;\n    return -1;\n}\n\nint main() { vector<int> arr = {10, 50, 30, 70}; cout << search(arr, 30) << '\\n'; return 0; }",
    "public class Solution {\n    public static int search(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) if (arr[i] == target) return i;\n        return -1;\n    }\n    public static void main(String[] args) {\n        System.out.println(search(new int[]{10, 50, 30, 70}, 30));\n    }\n}",
    "class Solution:\n    def search(self, arr: list[int], target: int) -> int:\n        for i, v in enumerate(arr):\n            if v == target: return i\n        return -1\n\nif __name__ == '__main__': print(Solution().search([10, 50, 30, 70], 30))",
    "function search(arr: number[], target: number): number {\n    for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;\n    return -1;\n}\nconsole.log(search([10, 50, 30, 70], 30));"
)

add_p(
    20091, "Find Largest Element in an Array",
    "Given an array arr of integers, find and return the maximum (largest) element present in the array.",
    [{"input": "arr = [1, 8, 7, 56, 90]", "output": "90", "explanation": "The maximum element in the array is 90."}],
    "Single Pass Linear Scan",
    "Initialize maxVal with the first element and iterate through the array, updating maxVal whenever a strictly larger element is encountered.",
    ["1. Initialize maxVal = arr[0].", "2. Traverse arr from index 1 to n-1.", "3. If arr[i] > maxVal, set maxVal = arr[i].", "4. Return maxVal."],
    "O(N) — Single pass.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint largest(const vector<int>& arr) {\n    int mx = arr[0];\n    for (int x : arr) mx = max(mx, x);\n    return mx;\n}\nint main() { cout << largest({1, 8, 7, 56, 90}) << '\\n'; return 0; }",
    "public class Solution {\n    public static int largest(int[] arr) {\n        int mx = arr[0];\n        for (int x : arr) if (x > mx) mx = x;\n        return mx;\n    }\n    public static void main(String[] args) { System.out.println(largest(new int[]{1, 8, 7, 56, 90})); }\n}",
    "class Solution:\n    def largest(self, arr: list[int]) -> int:\n        return max(arr)\nif __name__ == '__main__': print(Solution().largest([1, 8, 7, 56, 90]))",
    "function largest(arr: number[]): number {\n    let mx = arr[0];\n    for (const x of arr) if (x > mx) mx = x;\n    return mx;\n}\nconsole.log(largest([1, 8, 7, 56, 90]));"
)

add_p(
    20092, "Find Second Largest Element in an Array",
    "Given an array of integers arr, return the second largest distinct element in the array. If no such element exists (e.g. all elements are identical or array size < 2), return -1.",
    [{"input": "arr = [12, 35, 1, 10, 34, 1]", "output": "34", "explanation": "The largest element is 35 and second largest is 34."}],
    "Single Pass Dual Maximum Tracking",
    "Maintain firstLargest and secondLargest simultaneously. When arr[i] > firstLargest, shift first to second and update first. If arr[i] is between first and second, update second.",
    ["1. Set first = -1, second = -1.", "2. For each x: if x > first: second = first, first = x; else if x > second and x < first: second = x.", "3. Return second."],
    "O(N) — Single linear pass.", "O(1) — In-place.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint print2largest(const vector<int>& arr) {\n    int first = -1, second = -1;\n    for (int x : arr) {\n        if (x > first) { second = first; first = x; }\n        else if (x > second && x < first) second = x;\n    }\n    return second;\n}\nint main() { cout << print2largest({12, 35, 1, 10, 34, 1}) << '\\n'; return 0; }",
    "public class Solution {\n    public static int print2largest(int[] arr) {\n        int first = -1, second = -1;\n        for (int x : arr) {\n            if (x > first) { second = first; first = x; }\n            else if (x > second && x < first) second = x;\n        }\n        return second;\n    }\n    public static void main(String[] args) { System.out.println(print2largest(new int[]{12, 35, 1, 10, 34, 1})); }\n}",
    "class Solution:\n    def print2largest(self, arr: list[int]) -> int:\n        first, second = -1, -1\n        for x in arr:\n            if x > first: second, first = first, x\n            elif x > second and x < first: second = x\n        return second\nif __name__ == '__main__': print(Solution().print2largest([12, 35, 1, 10, 34, 1]))",
    "function print2largest(arr: number[]): number {\n    let first = -1, second = -1;\n    for (const x of arr) {\n        if (x > first) { second = first; first = x; }\n        else if (x > second && x < first) second = x;\n    }\n    return second;\n}\nconsole.log(print2largest([12, 35, 1, 10, 34, 1]));"
)

add_p(
    20093, "Find Local Minima and Local Maxima in an Array",
    "Given an array of integers arr, find all points that are local minima (smaller than adjacent neighbors) and local maxima (greater than adjacent neighbors). Return the count or list of such points.",
    [{"input": "arr = [10, 20, 15, 14, 115]", "output": "Local Maxima: [20, 115], Local Minima: [10, 14]", "explanation": "20 is greater than 10 and 15 (maxima). 14 is smaller than 15 and 115 (minima)."}],
    "Neighbor Comparison Scan",
    "Inspect each element relative to its left neighbor (if present) and right neighbor (if present).",
    ["1. Check boundary elements arr[0] and arr[n-1] with their single neighbor.", "2. For interior elements 1 to n-2, compare arr[i] with arr[i-1] and arr[i+1].", "3. Classify as local min, local max, or neither."],
    "O(N) — Linear traversal.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid findLocalMinMax(const vector<int>& arr) {\n    int n = arr.size();\n    for (int i = 0; i < n; i++) {\n        bool isMin = (i == 0 || arr[i] < arr[i - 1]) && (i == n - 1 || arr[i] < arr[i + 1]);\n        bool isMax = (i == 0 || arr[i] > arr[i - 1]) && (i == n - 1 || arr[i] > arr[i + 1]);\n        if (isMin) cout << \"Min at index \" << i << \" (\" << arr[i] << \")\\n\";\n        if (isMax) cout << \"Max at index \" << i << \" (\" << arr[i] << \")\\n\";\n    }\n}\nint main() { findLocalMinMax({10, 20, 15, 14, 115}); return 0; }",
    "public class Solution {\n    public static void findLocalMinMax(int[] arr) {\n        int n = arr.length;\n        for (int i = 0; i < n; i++) {\n            boolean isMin = (i == 0 || arr[i] < arr[i - 1]) && (i == n - 1 || arr[i] < arr[i + 1]);\n            boolean isMax = (i == 0 || arr[i] > arr[i - 1]) && (i == n - 1 || arr[i] > arr[i + 1]);\n            if (isMin) System.out.println(\"Min: \" + arr[i]);\n            if (isMax) System.out.println(\"Max: \" + arr[i]);\n        }\n    }\n    public static void main(String[] args) { findLocalMinMax(new int[]{10, 20, 15, 14, 115}); }\n}",
    "class Solution:\n    def find_local_min_max(self, arr: list[int]) -> dict:\n        mins, maxs, n = [], [], len(arr)\n        for i in range(n):\n            if (i == 0 or arr[i] < arr[i - 1]) and (i == n - 1 or arr[i] < arr[i + 1]): mins.append(arr[i])\n            if (i == 0 or arr[i] > arr[i - 1]) and (i == n - 1 or arr[i] > arr[i + 1]): maxs.append(arr[i])\n        return {'mins': mins, 'maxs': maxs}\nif __name__ == '__main__': print(Solution().find_local_min_max([10, 20, 15, 14, 115]))",
    "function findLocalMinMax(arr: number[]): { mins: number[], maxs: number[] } {\n    const mins: number[] = [], maxs: number[] = [], n = arr.length;\n    for (let i = 0; i < n; i++) {\n        if ((i === 0 || arr[i] < arr[i - 1]) && (i === n - 1 || arr[i] < arr[i + 1])) mins.push(arr[i]);\n        if ((i === 0 || arr[i] > arr[i - 1]) && (i === n - 1 || arr[i] > arr[i + 1])) maxs.push(arr[i]);\n    }\n    return { mins, maxs };\n}\nconsole.log(findLocalMinMax([10, 20, 15, 14, 115]));"
)

add_p(
    20094, "Search Insert Position",
    "Given a sorted array of distinct integers arr and a target value, return the index if target is found. If not, return the index where it would be if it were inserted in order. Solve in O(log N).",
    [{"input": "arr = [1, 3, 5, 6], target = 5", "output": "2", "explanation": "5 is found at index 2."},
     {"input": "arr = [1, 3, 5, 6], target = 2", "output": "1", "explanation": "2 should be inserted at index 1."}],
    "Lower Bound Binary Search",
    "Find the smallest index where arr[mid] >= target. If target is greater than all elements, the insert position is n.",
    ["1. Initialize l = 0, r = n - 1, ans = n.", "2. While l <= r: mid = l + (r - l)/2.", "3. If arr[mid] >= target: ans = mid, r = mid - 1; else l = mid + 1.", "4. Return ans."],
    "O(log N) — Standard binary search.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint searchInsert(const vector<int>& arr, int target) {\n    int l = 0, r = arr.size() - 1, ans = arr.size();\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (arr[mid] >= target) { ans = mid; r = mid - 1; }\n        else l = mid + 1;\n    }\n    return ans;\n}\nint main() { cout << searchInsert({1, 3, 5, 6}, 5) << '\\n'; return 0; }",
    "public class Solution {\n    public static int searchInsert(int[] arr, int target) {\n        int l = 0, r = arr.length - 1, ans = arr.length;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] >= target) { ans = mid; r = mid - 1; }\n            else l = mid + 1;\n        }\n        return ans;\n    }\n    public static void main(String[] args) { System.out.println(searchInsert(new int[]{1, 3, 5, 6}, 5)); }\n}",
    "class Solution:\n    def search_insert(self, arr: list[int], target: int) -> int:\n        l, r, ans = 0, len(arr) - 1, len(arr)\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] >= target: ans = mid; r = mid - 1\n            else: l = mid + 1\n        return ans\nif __name__ == '__main__': print(Solution().search_insert([1, 3, 5, 6], 5))",
    "function searchInsert(arr: number[], target: number): number {\n    let l = 0, r = arr.length - 1, ans = arr.length;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] >= target) { ans = mid; r = mid - 1; }\n        else l = mid + 1;\n    }\n    return ans;\n}\nconsole.log(searchInsert([1, 3, 5, 6], 5));"
)

add_p(
    20097, "Single Element in a Sorted Array",
    "Given a sorted array of integers where every element appears exactly twice except for one unique element which appears only once, find and return that single non-duplicate element in O(log N) time and O(1) space.",
    [{"input": "arr = [1, 1, 2, 3, 3, 4, 4, 8, 8]", "output": "2", "explanation": "2 is the only element appearing once."},
     {"input": "arr = [3, 3, 7, 7, 10, 11, 11]", "output": "10", "explanation": "10 occurs only once."}],
    "Even-Odd Index Pattern Binary Search",
    "Before the single element, pairs start at even indices (even, odd). After the single element, pairs start at odd indices (odd, even). Binary search detects which half preserves the invariant.",
    ["1. Initialize l = 0, r = n - 2.", "2. mid = l + (r - l) / 2.", "3. If mid % 2 == 1, mid-- (align to even index).", "4. If arr[mid] == arr[mid + 1], unique is to the right: l = mid + 2; else r = mid - 1.", "5. Return arr[l]."],
    "O(log N) — Binary search halving.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint singleNonDuplicate(const vector<int>& arr) {\n    int l = 0, r = arr.size() - 2;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (arr[mid] == arr[mid ^ 1]) l = mid + 1;\n        else r = mid - 1;\n    }\n    return arr[l];\n}\nint main() { cout << singleNonDuplicate({1, 1, 2, 3, 3, 4, 4, 8, 8}) << '\\n'; return 0; }",
    "public class Solution {\n    public static int singleNonDuplicate(int[] arr) {\n        int l = 0, r = arr.length - 2;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == arr[mid ^ 1]) l = mid + 1;\n            else r = mid - 1;\n        }\n        return arr[l];\n    }\n    public static void main(String[] args) { System.out.println(singleNonDuplicate(new int[]{1, 1, 2, 3, 3, 4, 4, 8, 8})); }\n}",
    "class Solution:\n    def single_non_duplicate(self, arr: list[int]) -> int:\n        l, r = 0, len(arr) - 2\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] == arr[mid ^ 1]: l = mid + 1\n            else: r = mid - 1\n        return arr[l]\nif __name__ == '__main__': print(Solution().single_non_duplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]))",
    "function singleNonDuplicate(arr: number[]): number {\n    let l = 0, r = arr.length - 2;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === arr[mid ^ 1]) l = mid + 1;\n        else r = mid - 1;\n    }\n    return arr[l];\n}\nconsole.log(singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]));"
)

add_p(
    20098, "Find Missing Number in Array",
    "Given an array arr of size n - 1 containing distinct integers in the range from 1 to n, find the single missing number.",
    [{"input": "arr = [1, 2, 4, 6, 3, 7, 8], n = 8", "output": "5", "explanation": "5 is the only number in range [1, 8] missing from the array."}],
    "XOR or Expected Sum Approach",
    "The sum of numbers 1 to n is n*(n+1)/2. Subtracting the sum of array elements yields the missing number in O(N) time and O(1) space.",
    ["1. Calculate expected = n * (n + 1) / 2.", "2. Subtract every element in arr from expected.", "3. Return the remaining value."],
    "O(N) — Single pass.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint missingNumber(const vector<int>& arr, int n) {\n    long long sum = 0;\n    for (int x : arr) sum += x;\n    return (n * (n + 1LL) / 2) - sum;\n}\nint main() { cout << missingNumber({1, 2, 4, 6, 3, 7, 8}, 8) << '\\n'; return 0; }",
    "public class Solution {\n    public static int missingNumber(int[] arr, int n) {\n        long sum = 0;\n        for (int x : arr) sum += x;\n        return (int)((long)n * (n + 1) / 2 - sum);\n    }\n    public static void main(String[] args) { System.out.println(missingNumber(new int[]{1, 2, 4, 6, 3, 7, 8}, 8)); }\n}",
    "class Solution:\n    def missing_number(self, arr: list[int], n: int) -> int:\n        return n * (n + 1) // 2 - sum(arr)\nif __name__ == '__main__': print(Solution().missing_number([1, 2, 4, 6, 3, 7, 8], 8))",
    "function missingNumber(arr: number[], n: number): number {\n    const expected = (n * (n + 1)) / 2;\n    const actual = arr.reduce((acc, v) => acc + v, 0);\n    return expected - actual;\n}\nconsole.log(missingNumber([1, 2, 4, 6, 3, 7, 8], 8));"
)

add_p(
    20099, "Count Occurrences in Sorted Array",
    "Given a sorted array arr of n integers and an integer target, count the number of occurrences of target in arr. Solve in O(log N) time.",
    [{"input": "arr = [1, 1, 2, 2, 2, 2, 3], target = 2", "output": "4", "explanation": "2 appears 4 times in the array."}],
    "First and Last Position Binary Search Difference",
    "Compute first occurrence index and last occurrence index via binary search. Count is last - first + 1.",
    ["1. Find first index of target.", "2. If target not found, return 0.", "3. Find last index of target.", "4. Return last - first + 1."],
    "O(log N) — Two binary searches.", "O(1) — Constant space.",
    "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint count(const vector<int>& arr, int target) {\n    auto l = lower_bound(arr.begin(), arr.end(), target);\n    if (l == arr.end() || *l != target) return 0;\n    auto r = upper_bound(arr.begin(), arr.end(), target);\n    return r - l;\n}\nint main() { cout << count({1, 1, 2, 2, 2, 2, 3}, 2) << '\\n'; return 0; }",
    "import java.util.*;\npublic class Solution {\n    public static int count(int[] arr, int target) {\n        int first = findBound(arr, target, true);\n        if (first == -1) return 0;\n        return findBound(arr, target, false) - first + 1;\n    }\n    private static int findBound(int[] arr, int target, boolean first) {\n        int l = 0, r = arr.length - 1, res = -1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == target) { res = mid; if (first) r = mid - 1; else l = mid + 1; }\n            else if (arr[mid] < target) l = mid + 1; else r = mid - 1;\n        }\n        return res;\n    }\n    public static void main(String[] args) { System.out.println(count(new int[]{1, 1, 2, 2, 2, 2, 3}, 2)); }\n}",
    "import bisect\nclass Solution:\n    def count(self, arr: list[int], target: int) -> int:\n        l = bisect.bisect_left(arr, target)\n        if l == len(arr) or arr[l] != target: return 0\n        return bisect.bisect_right(arr, target) - l\nif __name__ == '__main__': print(Solution().count([1, 1, 2, 2, 2, 2, 3], 2))",
    "function count(arr: number[], target: number): number {\n    let l = 0, r = arr.length - 1, first = -1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === target) { first = mid; r = mid - 1; }\n        else if (arr[mid] < target) l = mid + 1; else r = mid - 1;\n    }\n    if (first === -1) return 0;\n    l = 0; r = arr.length - 1; let last = -1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === target) { last = mid; l = mid + 1; }\n        else if (arr[mid] < target) l = mid + 1; else r = mid - 1;\n    }\n    return last - first + 1;\n}\nconsole.log(count([1, 1, 2, 2, 2, 2, 3], 2));"
)

add_p(
    20100, "Search in a 2D Matrix",
    "Given an m x n integer matrix with the properties that integers in each row are sorted from left to right and the first integer of each row is greater than the last integer of the previous row, determine if target is in the matrix. Solve in O(log(m * n)) time.",
    [{"input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3", "output": "true", "explanation": "3 exists in the matrix at row 0, column 1."}],
    "Virtual Flattened 1D Binary Search",
    "Treat the matrix as a 1D array of size m * n. An index idx maps to row = idx / n and col = idx % n.",
    ["1. Set l = 0, r = m * n - 1.", "2. mid = l + (r - l) / 2.", "3. val = matrix[mid / n][mid % n].", "4. If val == target return true; else adjust l or r.", "5. Return false."],
    "O(log(m * n)) — Single binary search.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nbool searchMatrix(const vector<vector<int>>& mat, int target) {\n    int m = mat.size(), n = mat[0].size();\n    int l = 0, r = m * n - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        int val = mat[mid / n][mid % n];\n        if (val == target) return true;\n        if (val < target) l = mid + 1;\n        else r = mid - 1;\n    }\n    return false;\n}\nint main() { cout << boolalpha << searchMatrix({{1,3,5,7},{10,11,16,20},{23,30,34,60}}, 3) << '\\n'; return 0; }",
    "public class Solution {\n    public static boolean searchMatrix(int[][] mat, int target) {\n        int m = mat.length, n = mat[0].length, l = 0, r = m * n - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            int val = mat[mid / n][mid % n];\n            if (val == target) return true;\n            if (val < target) l = mid + 1; else r = mid - 1;\n        }\n        return false;\n    }\n    public static void main(String[] args) { System.out.println(searchMatrix(new int[][]{{1,3,5,7},{10,11,16,20},{23,30,34,60}}, 3)); }\n}",
    "class Solution:\n    def search_matrix(self, mat: list[list[int]], target: int) -> bool:\n        m, n = len(mat), len(mat[0])\n        l, r = 0, m * n - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            val = mat[mid // n][mid % n]\n            if val == target: return True\n            if val < target: l = mid + 1\n            else: r = mid - 1\n        return False\nif __name__ == '__main__': print(Solution().search_matrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3))",
    "function searchMatrix(mat: number[][], target: number): boolean {\n    const m = mat.length, n = mat[0].length;\n    let l = 0, r = m * n - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        const val = mat[Math.floor(mid / n)][mid % n];\n        if (val === target) return true;\n        if (val < target) l = mid + 1; else r = mid - 1;\n    }\n    return false;\n}\nconsole.log(searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3));"
)

add_p(
    20101, "Search in Rotated Sorted Array",
    "Given an integer array nums sorted in ascending order (with distinct values) that is rotated at an unknown pivot, and an integer target, return the index of target if found, else -1. Solve in O(log N).",
    [{"input": "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", "output": "4", "explanation": "0 exists at index 4."},
     {"input": "nums = [4, 5, 6, 7, 0, 1, 2], target = 3", "output": "-1", "explanation": "3 is not in nums."}],
    "Sorted Half Identification",
    "In any rotated sorted array, dividing by midpoint mid splits the array into one sorted half and one rotated half. Determine which half is sorted, check if target falls in its bounds, and recurse.",
    ["1. If nums[l] <= nums[mid], left half is sorted. If nums[l] <= target < nums[mid], r = mid - 1; else l = mid + 1.", "2. Otherwise right half is sorted: if nums[mid] < target <= nums[r], l = mid + 1; else r = mid - 1.", "3. Repeat until found or l > r."],
    "O(log N) — Half discarded each step.", "O(1) — In-place.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint searchRotated(const vector<int>& nums, int target) {\n    int l = 0, r = nums.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n            else l = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n            else r = mid - 1;\n        }\n    }\n    return -1;\n}\nint main() { cout << searchRotated({4, 5, 6, 7, 0, 1, 2}, 0) << '\\n'; return 0; }",
    "public class Solution {\n    public static int searchRotated(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n            }\n        }\n        return -1;\n    }\n    public static void main(String[] args) { System.out.println(searchRotated(new int[]{4, 5, 6, 7, 0, 1, 2}, 0)); }\n}",
    "class Solution:\n    def search_rotated(self, nums: list[int], target: int) -> int:\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if nums[mid] == target: return mid\n            if nums[l] <= nums[mid]:\n                if nums[l] <= target < nums[mid]: r = mid - 1\n                else: l = mid + 1\n            else:\n                if nums[mid] < target <= nums[r]: l = mid + 1\n                else: r = mid - 1\n        return -1\nif __name__ == '__main__': print(Solution().search_rotated([4, 5, 6, 7, 0, 1, 2], 0))",
    "function searchRotated(nums: number[], target: number): number {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (nums[mid] === target) return mid;\n        if (nums[l] <= nums[mid]) {\n            if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n        }\n    }\n    return -1;\n}\nconsole.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0));"
)

add_p(
    20102, "Search in Rotated Sorted Array II (With Duplicates)",
    "Given a rotated sorted array nums that may contain duplicates and a target value, return true if target exists in nums, or false if it does not.",
    [{"input": "nums = [2, 5, 6, 0, 0, 1, 2], target = 0", "output": "true", "explanation": "0 exists in nums."},
     {"input": "nums = [2, 5, 6, 0, 0, 1, 2], target = 3", "output": "false", "explanation": "3 does not exist in nums."}],
    "Duplicate Shrinking Binary Search",
    "When nums[l] == nums[mid] == nums[r], we cannot determine which half is sorted. Shrink the search window by executing l++ and r--.",
    ["1. If nums[mid] == target return true.", "2. If nums[l] == nums[mid] == nums[r], l++, r-- and continue.", "3. Identify sorted half and reduce binary search window."],
    "O(log N) average, O(N) worst-case with all duplicates", "O(1) auxiliary space",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nbool searchRotatedII(const vector<int>& nums, int target) {\n    int l = 0, r = nums.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] == target) return true;\n        if (nums[l] == nums[mid] && nums[mid] == nums[r]) { l++; r--; continue; }\n        if (nums[l] <= nums[mid]) {\n            if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n        }\n    }\n    return false;\n}\nint main() { cout << boolalpha << searchRotatedII({2, 5, 6, 0, 0, 1, 2}, 0) << '\\n'; return 0; }",
    "public class Solution {\n    public static boolean searchRotatedII(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return true;\n            if (nums[l] == nums[mid] && nums[mid] == nums[r]) { l++; r--; continue; }\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n            }\n        }\n        return false;\n    }\n    public static void main(String[] args) { System.out.println(searchRotatedII(new int[]{2, 5, 6, 0, 0, 1, 2}, 0)); }\n}",
    "class Solution:\n    def search_rotated_ii(self, nums: list[int], target: int) -> bool:\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if nums[mid] == target: return True\n            if nums[l] == nums[mid] == nums[r]: l += 1; r -= 1; continue\n            if nums[l] <= nums[mid]:\n                if nums[l] <= target < nums[mid]: r = mid - 1\n                else: l = mid + 1\n            else:\n                if nums[mid] < target <= nums[r]: l = mid + 1\n                else: r = mid - 1\n        return False\nif __name__ == '__main__': print(Solution().search_rotated_ii([2, 5, 6, 0, 0, 1, 2], 0))",
    "function searchRotatedII(nums: number[], target: number): boolean {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (nums[mid] === target) return true;\n        if (nums[l] === nums[mid] && nums[mid] === nums[r]) { l++; r--; continue; }\n        if (nums[l] <= nums[mid]) {\n            if (nums[l] <= target && target < nums[mid]) r = mid - 1; else l = mid + 1;\n        } else {\n            if (nums[mid] < target && target <= nums[r]) l = mid + 1; else r = mid - 1;\n        }\n    }\n    return false;\n}\nconsole.log(searchRotatedII([2, 5, 6, 0, 0, 1, 2], 0));"
)

add_p(
    20103, "Find K Closest Elements",
    "Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array sorted in ascending order. An integer a is closer to x than an integer b if |a - x| < |b - x|, or |a - x| == |b - x| and a < b.",
    [{"input": "arr = [1, 2, 3, 4, 5], k = 4, x = 3", "output": "[1, 2, 3, 4]", "explanation": "The 4 closest numbers to 3 are 1, 2, 3, 4."}],
    "Binary Search on Window Start Position",
    "We seek the start index `l` of a window of size k such that arr[l..l+k-1] minimizes distance to x. Compare x - arr[mid] with arr[mid+k] - x.",
    ["1. Set l = 0, r = n - k.", "2. While l < r: mid = l + (r - l) / 2.", "3. If x - arr[mid] > arr[mid + k] - x, window must shift right: l = mid + 1; else r = mid.", "4. Return sub-array arr[l..l+k-1]."],
    "O(log(N - K) + K) — Binary search for left boundary.", "O(K) — Output sub-array.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> findClosestElements(const vector<int>& arr, int k, int x) {\n    int l = 0, r = arr.size() - k;\n    while (l < r) {\n        int mid = l + (r - l) / 2;\n        if (x - arr[mid] > arr[mid + k] - x) l = mid + 1;\n        else r = mid;\n    }\n    return vector<int>(arr.begin() + l, arr.begin() + l + k);\n}\nint main() { auto res = findClosestElements({1, 2, 3, 4, 5}, 4, 3); for (int v : res) cout << v << ' '; cout << '\\n'; return 0; }",
    "import java.util.*;\npublic class Solution {\n    public static List<Integer> findClosestElements(int[] arr, int k, int x) {\n        int l = 0, r = arr.length - k;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (x - arr[mid] > arr[mid + k] - x) l = mid + 1;\n            else r = mid;\n        }\n        List<Integer> res = new ArrayList<>();\n        for (int i = l; i < l + k; i++) res.add(arr[i]);\n        return res;\n    }\n    public static void main(String[] args) { System.out.println(findClosestElements(new int[]{1, 2, 3, 4, 5}, 4, 3)); }\n}",
    "class Solution:\n    def find_closest_elements(self, arr: list[int], k: int, x: int) -> list[int]:\n        l, r = 0, len(arr) - k\n        while l < r:\n            mid = l + (r - l) // 2\n            if x - arr[mid] > arr[mid + k] - x: l = mid + 1\n            else: r = mid\n        return arr[l:l + k]\nif __name__ == '__main__': print(Solution().find_closest_elements([1, 2, 3, 4, 5], 4, 3))",
    "function findClosestElements(arr: number[], k: number, x: number): number[] {\n    let l = 0, r = arr.length - k;\n    while (l < r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (x - arr[mid] > arr[mid + k] - x) l = mid + 1;\n        else r = mid;\n    }\n    return arr.slice(l, l + k);\n}\nconsole.log(findClosestElements([1, 2, 3, 4, 5], 4, 3));"
)

add_p(
    20104, "Search in an Almost Sorted Array",
    "Given an array arr where each element was originally sorted but has been moved to at most one position away (i.e. arr[i] may be at index i, i - 1, or i + 1), search for a given target x and return its index. Return -1 if not found. Solve in O(log N).",
    [{"input": "arr = [10, 3, 40, 20, 50, 80, 70], target = 40", "output": "2", "explanation": "40 is present at index 2."}],
    "Tri-Point Mid Comparison Binary Search",
    "In standard binary search we test arr[mid]. Here, we test arr[mid], arr[mid-1], and arr[mid+1]. If none match, branch left or right skipping 2 positions.",
    ["1. If arr[mid] == target return mid.", "2. If mid > l and arr[mid - 1] == target return mid - 1.", "3. If mid < r and arr[mid + 1] == target return mid + 1.", "4. If target < arr[mid], r = mid - 2; else l = mid + 2."],
    "O(log N) — Half search space eliminated each step.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint searchAlmostSorted(const vector<int>& arr, int target) {\n    int l = 0, r = arr.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (arr[mid] == target) return mid;\n        if (mid > l && arr[mid - 1] == target) return mid - 1;\n        if (mid < r && arr[mid + 1] == target) return mid + 1;\n        if (target < arr[mid]) r = mid - 2;\n        else l = mid + 2;\n    }\n    return -1;\n}\nint main() { cout << searchAlmostSorted({10, 3, 40, 20, 50, 80, 70}, 40) << '\\n'; return 0; }",
    "public class Solution {\n    public static int searchAlmostSorted(int[] arr, int target) {\n        int l = 0, r = arr.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] == target) return mid;\n            if (mid > l && arr[mid - 1] == target) return mid - 1;\n            if (mid < r && arr[mid + 1] == target) return mid + 1;\n            if (target < arr[mid]) r = mid - 2; else l = mid + 2;\n        }\n        return -1;\n    }\n    public static void main(String[] args) { System.out.println(searchAlmostSorted(new int[]{10, 3, 40, 20, 50, 80, 70}, 40)); }\n}",
    "class Solution:\n    def search_almost_sorted(self, arr: list[int], target: int) -> int:\n        l, r = 0, len(arr) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] == target: return mid\n            if mid > l and arr[mid - 1] == target: return mid - 1\n            if mid < r and arr[mid + 1] == target: return mid + 1\n            if target < arr[mid]: r = mid - 2\n            else: l = mid + 2\n        return -1\nif __name__ == '__main__': print(Solution().search_almost_sorted([10, 3, 40, 20, 50, 80, 70], 40))",
    "function searchAlmostSorted(arr: number[], target: number): number {\n    let l = 0, r = arr.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] === target) return mid;\n        if (mid > l && arr[mid - 1] === target) return mid - 1;\n        if (mid < r && arr[mid + 1] === target) return mid + 1;\n        if (target < arr[mid]) r = mid - 2; else l = mid + 2;\n    }\n    return -1;\n}\nconsole.log(searchAlmostSorted([10, 3, 40, 20, 50, 80, 70], 40));"
)

add_p(
    20105, "Find Peak Element",
    "A peak element is an element that is strictly greater than its neighbors. Given an integer array nums where nums[i] != nums[i + 1] for all valid i, find a peak element and return its index in O(log N) time.",
    [{"input": "nums = [1, 2, 3, 1]", "output": "2", "explanation": "3 is a peak element at index 2."}],
    "Slope Climbing Binary Search",
    "If nums[mid] < nums[mid + 1], an ascending slope exists to the right, guaranteeing at least one peak in [mid + 1, r]. Otherwise, a peak exists in [l, mid].",
    ["1. Initialize l = 0, r = n - 1.", "2. While l < r: mid = l + (r - l)/2.", "3. If nums[mid] < nums[mid + 1], l = mid + 1; else r = mid.", "4. Return l."],
    "O(log N) — Halving search range.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint findPeakElement(const vector<int>& nums) {\n    int l = 0, r = nums.size() - 1;\n    while (l < r) {\n        int mid = l + (r - l) / 2;\n        if (nums[mid] < nums[mid + 1]) l = mid + 1;\n        else r = mid;\n    }\n    return l;\n}\nint main() { cout << findPeakElement({1, 2, 3, 1}) << '\\n'; return 0; }",
    "public class Solution {\n    public static int findPeakElement(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] < nums[mid + 1]) l = mid + 1;\n            else r = mid;\n        }\n        return l;\n    }\n    public static void main(String[] args) { System.out.println(findPeakElement(new int[]{1, 2, 3, 1})); }\n}",
    "class Solution:\n    def find_peak_element(self, nums: list[int]) -> int:\n        l, r = 0, len(nums) - 1\n        while l < r:\n            mid = l + (r - l) // 2\n            if nums[mid] < nums[mid + 1]: l = mid + 1\n            else: r = mid\n        return l\nif __name__ == '__main__': print(Solution().find_peak_element([1, 2, 3, 1]))",
    "function findPeakElement(nums: number[]): number {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (nums[mid] < nums[mid + 1]) l = mid + 1;\n        else r = mid;\n    }\n    return l;\n}\nconsole.log(findPeakElement([1, 2, 3, 1]));"
)

# ----------------- More Searching Problems -----------------
add_p(
    20106, "Find Peak Element in a 2D Grid",
    "A peak element in a 2D grid is an element that is strictly greater than all of its adjacent neighbors to the left, right, top, and bottom. Find any peak element and return its coordinates [row, col] in O(m * log n) time.",
    [{"input": "mat = [[1, 4], [3, 2]]", "output": "[0, 1]", "explanation": "4 at [0, 1] is greater than 1 (left) and 2 (bottom)."}],
    "Binary Search on Columns with Global Row Max",
    "In middle column mid, find the row with maximum value. If it is greater than its left and right neighbors, it is a 2D peak.",
    ["1. l = 0, r = n - 1.", "2. Find max row in column mid.", "3. If mat[maxRow][mid] < mat[maxRow][mid + 1], l = mid + 1; else if < left, r = mid - 1; else return [maxRow, mid]."],
    "O(m * log n) — Binary search on columns.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nvector<int> findPeakGrid(const vector<vector<int>>& mat) {\n    int m = mat.size(), n = mat[0].size();\n    int l = 0, r = n - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        int maxRow = 0;\n        for (int i = 0; i < m; i++) if (mat[i][mid] > mat[maxRow][mid]) maxRow = i;\n        int left = mid > 0 ? mat[maxRow][mid - 1] : -1;\n        int right = mid + 1 < n ? mat[maxRow][mid + 1] : -1;\n        if (mat[maxRow][mid] > left && mat[maxRow][mid] > right) return {maxRow, mid};\n        if (mat[maxRow][mid] < right) l = mid + 1;\n        else r = mid - 1;\n    }\n    return {-1, -1};\n}\nint main() { auto res = findPeakGrid({{1, 4}, {3, 2}}); cout << res[0] << ' ' << res[1] << '\\n'; return 0; }",
    "public class Solution {\n    public static int[] findPeakGrid(int[][] mat) {\n        int m = mat.length, n = mat[0].length, l = 0, r = n - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2, maxRow = 0;\n            for (int i = 0; i < m; i++) if (mat[i][mid] > mat[maxRow][mid]) maxRow = i;\n            int left = mid > 0 ? mat[maxRow][mid - 1] : -1;\n            int right = mid + 1 < n ? mat[maxRow][mid + 1] : -1;\n            if (mat[maxRow][mid] > left && mat[maxRow][mid] > right) return new int[]{maxRow, mid};\n            if (mat[maxRow][mid] < right) l = mid + 1; else r = mid - 1;\n        }\n        return new int[]{-1, -1};\n    }\n    public static void main(String[] args) { int[] r = findPeakGrid(new int[][]{{1, 4}, {3, 2}}); System.out.println(r[0] + \" \" + r[1]); }\n}",
    "class Solution:\n    def find_peak_grid(self, mat: list[list[int]]) -> list[int]:\n        m, n = len(mat), len(mat[0])\n        l, r = 0, n - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            max_row = max(range(m), key=lambda i: mat[i][mid])\n            left = mat[max_row][mid - 1] if mid > 0 else -1\n            right = mat[max_row][mid + 1] if mid + 1 < n else -1\n            if mat[max_row][mid] > left and mat[max_row][mid] > right: return [max_row, mid]\n            if mat[max_row][mid] < right: l = mid + 1\n            else: r = mid - 1\n        return [-1, -1]\nif __name__ == '__main__': print(Solution().find_peak_grid([[1, 4], [3, 2]]))",
    "function findPeakGrid(mat: number[][]): [number, number] {\n    const m = mat.length, n = mat[0].length;\n    let l = 0, r = n - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        let maxRow = 0;\n        for (let i = 0; i < m; i++) if (mat[i][mid] > mat[maxRow][mid]) maxRow = i;\n        const left = mid > 0 ? mat[maxRow][mid - 1] : -1;\n        const right = mid + 1 < n ? mat[maxRow][mid + 1] : -1;\n        if (mat[maxRow][mid] > left && mat[maxRow][mid] > right) return [maxRow, mid];\n        if (mat[maxRow][mid] < right) l = mid + 1; else r = mid - 1;\n    }\n    return [-1, -1];\n}\nconsole.log(findPeakGrid([[1, 4], [3, 2]]));"
)

add_p(
    20107, "Range Based Counts in a Sorted Array",
    "Given a sorted array arr of integers and a range [L, R], count the number of elements x in arr such that L <= x <= R.",
    [{"input": "arr = [1, 3, 5, 7, 9], L = 3, R = 8", "output": "3", "explanation": "Elements in range [3, 8] are 3, 5, 7 (3 elements)."}],
    "Upper Bound Minus Lower Bound",
    "Using binary search, find the first position >= L and the last position <= R. The count is upper_bound(R) - lower_bound(L).",
    ["1. Find first index with val >= L using lower_bound.", "2. Find first index with val > R using upper_bound.", "3. Return upper_bound_idx - lower_bound_idx."],
    "O(log N) — Two binary searches.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint countInRange(const vector<int>& arr, int L, int R) {\n    auto low = lower_bound(arr.begin(), arr.end(), L);\n    auto high = upper_bound(arr.begin(), arr.end(), R);\n    return high - low;\n}\nint main() { cout << countInRange({1, 3, 5, 7, 9}, 3, 8) << '\\n'; return 0; }",
    "import java.util.*;\npublic class Solution {\n    public static int countInRange(int[] arr, int L, int R) {\n        int low = lowerBound(arr, L);\n        int high = upperBound(arr, R);\n        return high - low;\n    }\n    private static int lowerBound(int[] arr, int target) {\n        int l = 0, r = arr.length;\n        while (l < r) { int mid = l + (r - l) / 2; if (arr[mid] >= target) r = mid; else l = mid + 1; }\n        return l;\n    }\n    private static int upperBound(int[] arr, int target) {\n        int l = 0, r = arr.length;\n        while (l < r) { int mid = l + (r - l) / 2; if (arr[mid] > target) r = mid; else l = mid + 1; }\n        return l;\n    }\n    public static void main(String[] args) { System.out.println(countInRange(new int[]{1, 3, 5, 7, 9}, 3, 8)); }\n}",
    "import bisect\nclass Solution:\n    def count_in_range(self, arr: list[int], L: int, R: int) -> int:\n        return bisect.bisect_right(arr, R) - bisect.bisect_left(arr, L)\nif __name__ == '__main__': print(Solution().count_in_range([1, 3, 5, 7, 9], 3, 8))",
    "function countInRange(arr: number[], L: number, R: number): number {\n    function lb(target: number): number {\n        let l = 0, r = arr.length;\n        while (l < r) { const mid = l + Math.floor((r - l) / 2); if (arr[mid] >= target) r = mid; else l = mid + 1; }\n        return l;\n    }\n    function ub(target: number): number {\n        let l = 0, r = arr.length;\n        while (l < r) { const mid = l + Math.floor((r - l) / 2); if (arr[mid] > target) r = mid; else l = mid + 1; }\n        return l;\n    }\n    return ub(R) - lb(L);\n}\nconsole.log(countInRange([1, 3, 5, 7, 9], 3, 8));"
)

add_p(
    20108, "Kth Missing Positive Number",
    "Given an array arr of positive integers sorted in strictly increasing order and an integer k, return the kth positive integer that is missing from this array. Solve in O(log N) time.",
    [{"input": "arr = [2, 3, 4, 7, 11], k = 5", "output": "9", "explanation": "The missing positive numbers are [1, 5, 6, 8, 9, 10, ...]. The 5th missing is 9."}],
    "Missing Count Monotonicity Binary Search",
    "At index i, the number of missing positive integers is arr[i] - (i + 1). Use binary search to find the largest index where missing < k.",
    ["1. Set l = 0, r = n - 1.", "2. While l <= r: mid = l + (r - l) / 2; missing = arr[mid] - (mid + 1).", "3. If missing < k, l = mid + 1; else r = mid - 1.", "4. Return l + k."],
    "O(log N) — Binary search on missing count.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint findKthPositive(const vector<int>& arr, int k) {\n    int l = 0, r = arr.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (arr[mid] - (mid + 1) < k) l = mid + 1;\n        else r = mid - 1;\n    }\n    return l + k;\n}\nint main() { cout << findKthPositive({2, 3, 4, 7, 11}, 5) << '\\n'; return 0; }",
    "public class Solution {\n    public static int findKthPositive(int[] arr, int k) {\n        int l = 0, r = arr.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (arr[mid] - (mid + 1) < k) l = mid + 1;\n            else r = mid - 1;\n        }\n        return l + k;\n    }\n    public static void main(String[] args) { System.out.println(findKthPositive(new int[]{2, 3, 4, 7, 11}, 5)); }\n}",
    "class Solution:\n    def find_kth_positive(self, arr: list[int], k: int) -> int:\n        l, r = 0, len(arr) - 1\n        while l <= r:\n            mid = l + (r - l) // 2\n            if arr[mid] - (mid + 1) < k: l = mid + 1\n            else: r = mid - 1\n        return l + k\nif __name__ == '__main__': print(Solution().find_kth_positive([2, 3, 4, 7, 11], 5))",
    "function findKthPositive(arr: number[], k: number): number {\n    let l = 0, r = arr.length - 1;\n    while (l <= r) {\n        const mid = l + Math.floor((r - l) / 2);\n        if (arr[mid] - (mid + 1) < k) l = mid + 1;\n        else r = mid - 1;\n    }\n    return l + k;\n}\nconsole.log(findKthPositive([2, 3, 4, 7, 11], 5));"
)

add_p(
    20109, "Search in a Row-wise and Column-wise Sorted Matrix",
    "Given an n x m matrix where every row and column is sorted in increasing order, search for a target value x. Return true if found, else false. Solve in O(n + m) time.",
    [{"input": "mat = [[10, 20, 30, 40], [15, 25, 35, 45], [27, 29, 37, 48]], x = 29", "output": "true", "explanation": "29 is found at row 2, column 1."}],
    "Top-Right Corner Staircase Traversal",
    "Start at the top-right cell (row = 0, col = m - 1). If mat[r][c] == x return true. If mat[r][c] > x, move left (c--). If mat[r][c] < x, move down (r++).",
    ["1. Initialize r = 0, c = m - 1.", "2. While r < n and c >= 0:", "3. If mat[r][c] == x, return true.", "4. If mat[r][c] > x, c--; else r++.", "5. Return false."],
    "O(n + m) — At most n + m steps.", "O(1) — Constant memory.",
    "#include <iostream>\n#include <vector>\nusing namespace std;\n\nbool searchRowColSorted(const vector<vector<int>>& mat, int x) {\n    int n = mat.size(), m = mat[0].size();\n    int r = 0, c = m - 1;\n    while (r < n && c >= 0) {\n        if (mat[r][c] == x) return true;\n        if (mat[r][c] > x) c--;\n        else r++;\n    }\n    return false;\n}\nint main() { cout << boolalpha << searchRowColSorted({{10, 20, 30, 40}, {15, 25, 35, 45}, {27, 29, 37, 48}}, 29) << '\\n'; return 0; }",
    "public class Solution {\n    public static boolean searchRowColSorted(int[][] mat, int x) {\n        int n = mat.length, m = mat[0].length, r = 0, c = m - 1;\n        while (r < n && c >= 0) {\n            if (mat[r][c] == x) return true;\n            if (mat[r][c] > x) c--; else r++;\n        }\n        return false;\n    }\n    public static void main(String[] args) { System.out.println(searchRowColSorted(new int[][]{{10, 20, 30, 40}, {15, 25, 35, 45}, {27, 29, 37, 48}}, 29)); }\n}",
    "class Solution:\n    def search_row_col_sorted(self, mat: list[list[int]], x: int) -> bool:\n        n, m = len(mat), len(mat[0])\n        r, c = 0, m - 1\n        while r < n and c >= 0:\n            if mat[r][c] == x: return True\n            if mat[r][c] > x: c -= 1\n            else: r += 1\n        return False\nif __name__ == '__main__': print(Solution().search_row_col_sorted([[10, 20, 30, 40], [15, 25, 35, 45], [27, 29, 37, 48]], 29))",
    "function searchRowColSorted(mat: number[][], x: number): boolean {\n    const n = mat.length, m = mat[0].length;\n    let r = 0, c = m - 1;\n    while (r < n && c >= 0) {\n        if (mat[r][c] === x) return true;\n        if (mat[r][c] > x) c--; else r++;\n    }\n    return false;\n}\nconsole.log(searchRowColSorted([[10, 20, 30, 40], [15, 25, 35, 45], [27, 29, 37, 48]], 29));"
)

# Export Group 2 batch
with open('./scripts/gfg_enrichment/group2_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2, ensure_ascii=False)

print(f"Group 2 data builder generated {len(data)} problems successfully!")
