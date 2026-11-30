# -*- coding: utf-8 -*-
"""
Searching solutions for GFG Sheet problems:
20091, 20092, 20093, 20094, 20097, 20098, 20099, 20103, 20105, 20106,
20107, 20108, 20110, 20111, 20112, 20113, 20114, 20115, 20116, 20120,
20121, 20122, 20123, 20124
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

SEARCHING_SOLUTIONS = {}

# 20091: Largest
SEARCHING_SOLUTIONS[20091] = [
    make_app("20091-brute", "1. Brute Force (Sorting)", "Brute Force", "BRUTE", "Sorting",
        "Sort array in ascending order and return the last element.",
        ["1. Sort array in non-decreasing order.", "2. Return arr[n - 1]."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int largest(vector<int>& arr) {
        sort(arr.begin(), arr.end());
        return arr.back();
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int largest(int[] arr) {
        Arrays.sort(arr);
        return arr[arr.length - 1];
    }
}""",
        """class Solution:
    def largest(self, arr: list[int]) -> int:
        arr.sort()
        return arr[-1]""",
        """function largest(arr: number[]): number {
    arr.sort((a, b) => a - b);
    return arr[arr.length - 1];
}"""
    ),
    make_app("20091-optimal", "2. Optimal Approach (Linear Scan)", "Optimal Approach", "OPTIMAL", "Single Pass Maximum",
        "Traverse the array once, updating the maximum value seen so far.",
        ["1. Initialize maxVal = arr[0].", "2. For each element from index 1 to n - 1, if arr[i] > maxVal, maxVal = arr[i].", "3. Return maxVal."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int largest(const vector<int>& arr) {
        int maxVal = arr[0];
        for (int x : arr) if (x > maxVal) maxVal = x;
        return maxVal;
    }
};""",
        """public class Solution {
    public int largest(int[] arr) {
        int maxVal = arr[0];
        for (int x : arr) if (x > maxVal) maxVal = x;
        return maxVal;
    }
}""",
        """class Solution:
    def largest(self, arr: list[int]) -> int:
        mx = arr[0]
        for x in arr:
            if x > mx: mx = x
        return mx""",
        """function largest(arr: number[]): number {
    let mx = arr[0];
    for (const x of arr) if (x > mx) mx = x;
    return mx;
}"""
    )
]

# 20092: Second Largest
SEARCHING_SOLUTIONS[20092] = [
    make_app("20092-brute", "1. Brute Force (Sorting)", "Brute Force", "BRUTE", "Sorting & Reverse Scan",
        "Sort array ascending and scan from right to left to locate first element strictly less than largest.",
        ["1. Sort array.", "2. Reverse scan from arr[n - 2] down to 0.", "3. Return first element != arr[n - 1], or -1 if none."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int getSecondLargest(vector<int>& arr) {
        sort(arr.begin(), arr.end());
        int largest = arr.back();
        for (int i = (int)arr.size() - 2; i >= 0; i--) {
            if (arr[i] != largest) return arr[i];
        }
        return -1;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int getSecondLargest(int[] arr) {
        Arrays.sort(arr);
        int largest = arr[arr.length - 1];
        for (int i = arr.length - 2; i >= 0; i--) {
            if (arr[i] != largest) return arr[i];
        }
        return -1;
    }
}""",
        """class Solution:
    def getSecondLargest(self, arr: list[int]) -> int:
        arr.sort()
        largest = arr[-1]
        for i in range(len(arr) - 2, -1, -1):
            if arr[i] != largest: return arr[i]
        return -1""",
        """function getSecondLargest(arr: number[]): number {
    arr.sort((a, b) => a - b);
    const largest = arr[arr.length - 1];
    for (let i = arr.length - 2; i >= 0; i--) {
        if (arr[i] !== largest) return arr[i];
    }
    return -1;
}"""
    ),
    make_app("20092-optimal", "2. Optimal Approach (Single-Pass Tracking)", "Optimal Approach", "OPTIMAL", "Dual Maxima Tracking",
        "Maintain first and second largest simultaneously during a single pass.",
        ["1. Set first = -1, second = -1.", "2. If x > first: second = first, first = x. Else if x > second and x < first: second = x.", "3. Return second."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int getSecondLargest(const vector<int>& arr) {
        int first = -1, second = -1;
        for (int x : arr) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second && x < first) {
                second = x;
            }
        }
        return second;
    }
};""",
        """public class Solution {
    public int getSecondLargest(int[] arr) {
        int first = -1, second = -1;
        for (int x : arr) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second && x < first) {
                second = x;
            }
        }
        return second;
    }
}""",
        """class Solution:
    def getSecondLargest(self, arr: list[int]) -> int:
        first = second = -1
        for x in arr:
            if x > first:
                second, first = first, x
            elif x > second and x < first:
                second = x
        return second""",
        """function getSecondLargest(arr: number[]): number {
    let first = -1, second = -1;
    for (const x of arr) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x > second && x < first) {
            second = x;
        }
    }
    return second;
}"""
    )
]

# 20093: Local Min & Max
SEARCHING_SOLUTIONS[20093] = [
    make_app("20093-optimal", "1. Optimal Approach (Neighbor Comparison)", "Optimal Approach", "OPTIMAL", "Boundary & Neighbor Comparison",
        "Compare each interior element against its adjacent left and right neighbors, and boundary elements against their single neighbor.",
        ["1. Check arr[0] with arr[1].", "2. For i from 1 to n - 2: check if arr[i] is greater than or less than both neighbors.", "3. Check arr[n - 1] with arr[n - 2]."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    pair<vector<int>, vector<int>> findLocalMinMax(const vector<int>& arr) {
        vector<int> localMin, localMax;
        int n = arr.size();
        for (int i = 0; i < n; i++) {
            bool isMin = (i == 0 || arr[i] < arr[i - 1]) && (i == n - 1 || arr[i] < arr[i + 1]);
            bool isMax = (i == 0 || arr[i] > arr[i - 1]) && (i == n - 1 || arr[i] > arr[i + 1]);
            if (isMin) localMin.push_back(arr[i]);
            if (isMax) localMax.push_back(arr[i]);
        }
        return {localMin, localMax};
    }
};""",
        """import java.util.*;
public class Solution {
    public static void findLocalMinMax(int[] arr) {
        List<Integer> mins = new ArrayList<>();
        List<Integer> maxs = new ArrayList<>();
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            if ((i == 0 || arr[i] < arr[i - 1]) && (i == n - 1 || arr[i] < arr[i + 1])) mins.add(arr[i]);
            if ((i == 0 || arr[i] > arr[i - 1]) && (i == n - 1 || arr[i] > arr[i + 1])) maxs.add(arr[i]);
        }
    }
}""",
        """class Solution:
    def findLocalMinMax(self, arr: list[int]) -> tuple[list[int], list[int]]:
        mins, maxs, n = [], [], len(arr)
        for i in range(n):
            if (i == 0 or arr[i] < arr[i - 1]) and (i == n - 1 or arr[i] < arr[i + 1]): mins.append(arr[i])
            if (i == 0 or arr[i] > arr[i - 1]) and (i == n - 1 or arr[i] > arr[i + 1]): maxs.append(arr[i])
        return mins, maxs""",
        """function findLocalMinMax(arr: number[]): { mins: number[], maxs: number[] } {
    const mins: number[] = [], maxs: number[] = [], n = arr.length;
    for (let i = 0; i < n; i++) {
        if ((i === 0 || arr[i] < arr[i - 1]) && (i === n - 1 || arr[i] < arr[i + 1])) mins.push(arr[i]);
        if ((i === 0 || arr[i] > arr[i - 1]) && (i === n - 1 || arr[i] > arr[i + 1])) maxs.push(arr[i]);
    }
    return { mins, maxs };
}"""
    )
]

# 20094: Insertion Position
SEARCHING_SOLUTIONS[20094] = [
    make_app("20094-optimal", "1. Optimal Approach (Lower Bound Binary Search)", "Optimal Approach", "OPTIMAL", "Binary Search Lower Bound",
        "Perform binary search to find the smallest index where arr[index] >= target.",
        ["1. low = 0, high = n - 1, ans = n.", "2. While low <= high: mid = low + (high - low) / 2.", "3. If arr[mid] >= target, ans = mid, high = mid - 1; else low = mid + 1.", "4. Return ans."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int searchInsert(const vector<int>& arr, int target) {
        int low = 0, high = (int)arr.size() - 1, ans = arr.size();
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] >= target) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }
};""",
        """public class Solution {
    public int searchInsert(int[] arr, int target) {
        int low = 0, high = arr.length - 1, ans = arr.length;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] >= target) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }
}""",
        """class Solution:
    def searchInsert(self, arr: list[int], target: int) -> int:
        low, high, ans = 0, len(arr) - 1, len(arr)
        while low <= high:
            mid = (low + high) // 2
            if arr[mid] >= target:
                ans = mid
                high = mid - 1
            else:
                low = mid + 1
        return ans""",
        """function searchInsert(arr: number[], target: number): number {
    let low = 0, high = arr.length - 1, ans = arr.length;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] >= target) {
            ans = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}"""
    )
]

# 20097: Single Element
SEARCHING_SOLUTIONS[20097] = [
    make_app("20097-brute", "1. Brute Force (Bitwise XOR)", "Brute Force", "BRUTE", "XOR All Elements",
        "XOR all elements together. Identical pairs cancel out (x ^ x = 0), leaving the single element.",
        ["1. Set xorVal = 0.", "2. For each num in arr: xorVal ^= num.", "3. Return xorVal."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int singleNonDuplicate(const vector<int>& arr) {
        int xorVal = 0;
        for (int x : arr) xorVal ^= x;
        return xorVal;
    }
};""",
        """public class Solution {
    public int singleNonDuplicate(int[] arr) {
        int xorVal = 0;
        for (int x : arr) xorVal ^= x;
        return xorVal;
    }
}""",
        """class Solution:
    def singleNonDuplicate(self, arr: list[int]) -> int:
        res = 0
        for x in arr: res ^= x
        return res""",
        """function singleNonDuplicate(arr: number[]): number {
    let res = 0;
    for (const x of arr) res ^= x;
    return res;
}"""
    ),
    make_app("20097-optimal", "2. Optimal Approach (Index Parity Binary Search)", "Optimal Approach", "OPTIMAL", "Binary Search on Parity",
        "Before unique element, pairs start at even indices. After, pairs start at odd indices.",
        ["1. low = 0, high = n - 2.", "2. mid = (low + high) / 2.", "3. If arr[mid] == arr[mid ^ 1], low = mid + 1; else high = mid - 1.", "4. Return arr[low]."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int singleNonDuplicate(const vector<int>& arr) {
        int low = 0, high = (int)arr.size() - 2;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == arr[mid ^ 1]) low = mid + 1;
            else high = mid - 1;
        }
        return arr[low];
    }
};""",
        """public class Solution {
    public int singleNonDuplicate(int[] arr) {
        int low = 0, high = arr.length - 2;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == arr[mid ^ 1]) low = mid + 1;
            else high = mid - 1;
        }
        return arr[low];
    }
}""",
        """class Solution:
    def singleNonDuplicate(self, arr: list[int]) -> int:
        low, high = 0, len(arr) - 2
        while low <= high:
            mid = (low + high) // 2
            if arr[mid] == arr[mid ^ 1]: low = mid + 1
            else: high = mid - 1
        return arr[low]""",
        """function singleNonDuplicate(arr: number[]): number {
    let low = 0, high = arr.length - 2;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === arr[mid ^ 1]) low = mid + 1;
        else high = mid - 1;
    }
    return arr[low];
}"""
    )
]

# 20098: Missing Natural
SEARCHING_SOLUTIONS[20098] = [
    make_app("20098-optimal", "1. Optimal Approach (Sum Formula)", "Optimal Approach", "OPTIMAL", "Expected Sum Difference",
        "The expected sum of 1 to n is n * (n + 1) / 2. Subtracting the array sum gives the missing number.",
        ["1. expected = n * (n + 1) / 2.", "2. actual = sum(arr).", "3. Return expected - actual."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int missingNumber(int n, const vector<int>& arr) {
        long long expected = 1LL * n * (n + 1) / 2;
        long long actual = 0;
        for (int x : arr) actual += x;
        return (int)(expected - actual);
    }
};""",
        """public class Solution {
    public int missingNumber(int n, int[] arr) {
        long expected = (long)n * (n + 1) / 2;
        long actual = 0;
        for (int x : arr) actual += x;
        return (int)(expected - actual);
    }
}""",
        """class Solution:
    def missingNumber(self, n: int, arr: list[int]) -> int:
        expected = n * (n + 1) // 2
        return expected - sum(arr)""",
        """function missingNumber(n: number, arr: number[]): number {
    const expected = (n * (n + 1)) / 2;
    const actual = arr.reduce((acc, x) => acc + x, 0);
    return expected - actual;
}"""
    )
]

# 20099: Count Occurrences
SEARCHING_SOLUTIONS[20099] = [
    make_app("20099-optimal", "1. Optimal Approach (Double Binary Search)", "Optimal Approach", "OPTIMAL", "First and Last Binary Search",
        "Binary search for the first and last occurrence indices. Count is (last - first + 1).",
        ["1. Find first index where arr[m] == target.", "2. Find last index where arr[m] == target.", "3. Return last - first + 1 if found, else 0."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int count(const vector<int>& arr, int target) {
        int n = arr.size();
        auto firstIdx = [&]() {
            int l = 0, r = n - 1, res = -1;
            while (l <= r) {
                int m = l + (r - l) / 2;
                if (arr[m] >= target) { if (arr[m] == target) res = m; r = m - 1; }
                else l = m + 1;
            }
            return res;
        };
        auto lastIdx = [&]() {
            int l = 0, r = n - 1, res = -1;
            while (l <= r) {
                int m = l + (r - l) / 2;
                if (arr[m] <= target) { if (arr[m] == target) res = m; l = m + 1; }
                else r = m - 1;
            }
            return res;
        };
        int f = firstIdx();
        if (f == -1) return 0;
        return lastIdx() - f + 1;
    }
};""",
        """public class Solution {
    public int count(int[] arr, int target) {
        int f = findBound(arr, target, true);
        if (f == -1) return 0;
        int l = findBound(arr, target, false);
        return l - f + 1;
    }
    private int findBound(int[] arr, int target, boolean isFirst) {
        int l = 0, r = arr.length - 1, res = -1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (arr[m] == target) {
                res = m;
                if (isFirst) r = m - 1; else l = m + 1;
            } else if (arr[m] > target) r = m - 1;
            else l = m + 1;
        }
        return res;
    }
}""",
        """class Solution:
    def count(self, arr: list[int], target: int) -> int:
        import bisect
        l = bisect.bisect_left(arr, target)
        r = bisect.bisect_right(arr, target)
        return r - l""",
        """function count(arr: number[], target: number): number {
    const first = (t: number) => {
        let l = 0, r = arr.length - 1, res = -1;
        while (l <= r) {
            const m = Math.floor((l + r) / 2);
            if (arr[m] >= t) { if (arr[m] === t) res = m; r = m - 1; }
            else l = m + 1;
        }
        return res;
    };
    const last = (t: number) => {
        let l = 0, r = arr.length - 1, res = -1;
        while (l <= r) {
            const m = Math.floor((l + r) / 2);
            if (arr[m] <= t) { if (arr[m] === t) res = m; l = m + 1; }
            else r = m - 1;
        }
        return res;
    };
    const f = first(target);
    if (f === -1) return 0;
    return last(target) - f + 1;
}"""
    )
]

# 20103: K Closest
SEARCHING_SOLUTIONS[20103] = [
    make_app("20103-optimal", "1. Optimal Approach (Binary Search & Two Pointers)", "Optimal Approach", "OPTIMAL", "Binary Search Range Expansion",
        "Find the insertion point using binary search, then expand outwards using two pointers to pick the k closest elements.",
        ["1. Find index of target using binary search.", "2. Set l = idx - 1, r = idx (skipping target if distinct).", "3. Compare distances abs(arr[l] - x) vs abs(arr[r] - x) and take the closer one until k elements are collected."],
        "O(log N + K)", "O(K)",
        """#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<int> printKClosest(const vector<int>& arr, int n, int k, int x) {
        int r = lower_bound(arr.begin(), arr.end(), x) - arr.begin();
        int l = r - 1;
        if (r < n && arr[r] == x) r++;
        vector<int> res;
        while (l >= 0 && r < n && (int)res.size() < k) {
            int dl = abs(arr[l] - x), dr = abs(arr[r] - x);
            if (dl < dr) res.push_back(arr[l--]);
            else res.push_back(arr[r++]);
        }
        while (l >= 0 && (int)res.size() < k) res.push_back(arr[l--]);
        while (r < n && (int)res.size() < k) res.push_back(arr[r++]);
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public int[] printKClosest(int[] arr, int n, int k, int x) {
        int r = Arrays.binarySearch(arr, x);
        if (r < 0) r = -r - 1;
        int l = r - 1;
        if (r < n && arr[r] == x) r++;
        int[] res = new int[k];
        int count = 0;
        while (l >= 0 && r < n && count < k) {
            if (Math.abs(arr[l] - x) < Math.abs(arr[r] - x)) res[count++] = arr[l--];
            else res[count++] = arr[r++];
        }
        while (l >= 0 && count < k) res[count++] = arr[l--];
        while (r < n && count < k) res[count++] = arr[r++];
        return res;
    }
}""",
        """class Solution:
    def printKClosest(self, arr: list[int], n: int, k: int, x: int) -> list[int]:
        import bisect
        r = bisect.bisect_left(arr, x)
        l = r - 1
        if r < n and arr[r] == x: r += 1
        res = []
        while l >= 0 and r < n and len(res) < k:
            if abs(arr[l] - x) < abs(arr[r] - x):
                res.append(arr[l]); l -= 1
            else:
                res.append(arr[r]); r += 1
        while l >= 0 and len(res) < k: res.append(arr[l]); l -= 1
        while r < n and len(res) < k: res.append(arr[r]); r += 1
        return res""",
        """function printKClosest(arr: number[], n: number, k: number, x: number): number[] {
    let l = 0, r = n - 1;
    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (arr[m] >= x) r = m - 1; else l = m + 1;
    }
    let right = l, left = l - 1;
    if (right < n && arr[right] === x) right++;
    const res: number[] = [];
    while (left >= 0 && right < n && res.length < k) {
        if (Math.abs(arr[left] - x) < Math.abs(arr[right] - x)) res.push(arr[left--]);
        else res.push(arr[right++]);
    }
    while (left >= 0 && res.length < k) res.push(arr[left--]);
    while (right < n && res.length < k) res.push(arr[right++]);
    return res;
}"""
    )
]

# 20105: Peak
SEARCHING_SOLUTIONS[20105] = [
    make_app("20105-optimal", "1. Optimal Approach (Binary Search Peak)", "Optimal Approach", "OPTIMAL", "Binary Search Peak Finding",
        "If arr[mid] < arr[mid + 1], a peak must lie on the right slope. Otherwise, a peak must lie on the left.",
        ["1. low = 0, high = n - 1.", "2. While low < high: mid = (low + high) / 2.", "3. If arr[mid] < arr[mid + 1]: low = mid + 1; else high = mid.", "4. Return low."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int peakElement(const vector<int>& arr) {
        int low = 0, high = (int)arr.size() - 1;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] < arr[mid + 1]) low = mid + 1;
            else high = mid;
        }
        return low;
    }
};""",
        """public class Solution {
    public int peakElement(int[] arr) {
        int low = 0, high = arr.length - 1;
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] < arr[mid + 1]) low = mid + 1;
            else high = mid;
        }
        return low;
    }
}""",
        """class Solution:
    def peakElement(self, arr: list[int]) -> int:
        low, high = 0, len(arr) - 1
        while low < high:
            mid = (low + high) // 2
            if arr[mid] < arr[mid + 1]: low = mid + 1
            else: high = mid
        return low""",
        """function peakElement(arr: number[]): number {
    let low = 0, high = arr.length - 1;
    while (low < high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] < arr[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
}"""
    )
]

# 20106: Peak in 2D
SEARCHING_SOLUTIONS[20106] = [
    make_app("20106-optimal", "1. Optimal Approach (Binary Search on Columns)", "Optimal Approach", "OPTIMAL", "2D Column Binary Search",
        "Binary search on columns: find the maximum element in the middle column. If it's smaller than its right neighbor, search right; else search left.",
        ["1. lowCol = 0, highCol = m - 1.", "2. midCol = (lowCol + highCol) / 2.", "3. Find row with max element in midCol.", "4. Compare with left/right neighbors and halve columns."],
        "O(N log M)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> findPeakGrid(const vector<vector<int>>& mat) {
        int n = mat.size(), m = mat[0].size();
        int low = 0, high = m - 1;
        while (low <= high) {
            int midCol = low + (high - low) / 2;
            int maxRow = 0;
            for (int r = 0; r < n; r++) {
                if (mat[r][midCol] > mat[maxRow][midCol]) maxRow = r;
            }
            int left = (midCol > 0) ? mat[maxRow][midCol - 1] : -1;
            int right = (midCol + 1 < m) ? mat[maxRow][midCol + 1] : -1;
            if (mat[maxRow][midCol] > left && mat[maxRow][midCol] > right) return {maxRow, midCol};
            else if (right > mat[maxRow][midCol]) low = midCol + 1;
            else high = midCol - 1;
        }
        return {-1, -1};
    }
};""",
        """public class Solution {
    public int[] findPeakGrid(int[][] mat) {
        int n = mat.length, m = mat[0].length;
        int low = 0, high = m - 1;
        while (low <= high) {
            int midCol = low + (high - low) / 2;
            int maxRow = 0;
            for (int r = 0; r < n; r++) {
                if (mat[r][midCol] > mat[maxRow][midCol]) maxRow = r;
            }
            int left = (midCol > 0) ? mat[maxRow][midCol - 1] : -1;
            int right = (midCol + 1 < m) ? mat[maxRow][midCol + 1] : -1;
            if (mat[maxRow][midCol] > left && mat[maxRow][midCol] > right) return new int[]{maxRow, midCol};
            else if (right > mat[maxRow][midCol]) low = midCol + 1;
            else high = midCol - 1;
        }
        return new int[]{-1, -1};
    }
}""",
        """class Solution:
    def findPeakGrid(self, mat: list[list[int]]) -> list[int]:
        n, m = len(mat), len(mat[0])
        low, high = 0, m - 1
        while low <= high:
            mid = (low + high) // 2
            max_row = max(range(n), key=lambda r: mat[r][mid])
            left = mat[max_row][mid - 1] if mid > 0 else -1
            right = mat[max_row][mid + 1] if mid + 1 < m else -1
            if mat[max_row][mid] > left and mat[max_row][mid] > right:
                return [max_row, mid]
            elif right > mat[max_row][mid]:
                low = mid + 1
            else:
                high = mid - 1
        return [-1, -1]""",
        """function findPeakGrid(mat: number[][]): number[] {
    const n = mat.length, m = mat[0].length;
    let low = 0, high = m - 1;
    while (low <= high) {
        const midCol = Math.floor((low + high) / 2);
        let maxRow = 0;
        for (let r = 0; r < n; r++) {
            if (mat[r][midCol] > mat[maxRow][midCol]) maxRow = r;
        }
        const left = midCol > 0 ? mat[maxRow][midCol - 1] : -1;
        const right = midCol + 1 < m ? mat[maxRow][midCol + 1] : -1;
        if (mat[maxRow][midCol] > left && mat[maxRow][midCol] > right) return [maxRow, midCol];
        else if (right > mat[maxRow][midCol]) low = midCol + 1;
        else high = midCol - 1;
    }
    return [-1, -1];
}"""
    )
]

# 20107: Range based Counts
SEARCHING_SOLUTIONS[20107] = [
    make_app("20107-optimal", "1. Optimal Approach (Binary Search Range Query)", "Optimal Approach", "OPTIMAL", "Upper and Lower Bound",
        "For a sorted array, the number of elements in range [L, R] is upper_bound(R) - lower_bound(L).",
        ["1. Find lower_bound index of L (first element >= L).", "2. Find upper_bound index of R (first element > R).", "3. Return upper_bound - lower_bound."],
        "O(log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int countRange(const vector<int>& arr, int l, int r) {
        auto low = lower_bound(arr.begin(), arr.end(), l);
        auto high = upper_bound(arr.begin(), arr.end(), r);
        return high - low;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int countRange(int[] arr, int l, int r) {
        int low = lowerBound(arr, l);
        int high = upperBound(arr, r);
        return high - low;
    }
    private int lowerBound(int[] a, int x) {
        int l = 0, r = a.length;
        while (l < r) {
            int m = (l + r) / 2;
            if (a[m] >= x) r = m; else l = m + 1;
        }
        return l;
    }
    private int upperBound(int[] a, int x) {
        int l = 0, r = a.length;
        while (l < r) {
            int m = (l + r) / 2;
            if (a[m] > x) r = m; else l = m + 1;
        }
        return l;
    }
}""",
        """class Solution:
    def countRange(self, arr: list[int], l: int, r: int) -> int:
        import bisect
        low = bisect.bisect_left(arr, l)
        high = bisect.bisect_right(arr, r)
        return high - low""",
        """function countRange(arr: number[], l: number, r: number): number {
    const lower = (x: number) => {
        let left = 0, right = arr.length;
        while (left < right) {
            const m = Math.floor((left + right) / 2);
            if (arr[m] >= x) right = m; else left = m + 1;
        }
        return left;
    };
    const upper = (x: number) => {
        let left = 0, right = arr.length;
        while (left < right) {
            const m = Math.floor((left + right) / 2);
            if (arr[m] > x) right = m; else left = m + 1;
        }
        return left;
    };
    return upper(r) - lower(l);
}"""
    )
]

# 20108: Kth Missing
SEARCHING_SOLUTIONS[20108] = [
    make_app("20108-optimal", "1. Optimal Approach (Binary Search Missing Count)", "Optimal Approach", "OPTIMAL", "Binary Search on Missing Count",
        "At index mid, the number of missing integers is arr[mid] - (mid + 1). Use binary search to find the partition point.",
        ["1. low = 0, high = n - 1.", "2. While low <= high: mid = (low + high) / 2.", "3. If arr[mid] - (mid + 1) < k: low = mid + 1; else: high = mid - 1.", "4. Return low + k."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int findKthPositive(const vector<int>& arr, int k) {
        int low = 0, high = (int)arr.size() - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int missing = arr[mid] - (mid + 1);
            if (missing < k) low = mid + 1;
            else high = mid - 1;
        }
        return low + k;
    }
};""",
        """public class Solution {
    public int findKthPositive(int[] arr, int k) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] - (mid + 1) < k) low = mid + 1;
            else high = mid - 1;
        }
        return low + k;
    }
}""",
        """class Solution:
    def findKthPositive(self, arr: list[int], k: int) -> int:
        low, high = 0, len(arr) - 1
        while low <= high:
            mid = (low + high) // 2
            if arr[mid] - (mid + 1) < k: low = mid + 1
            else: high = mid - 1
        return low + k""",
        """function findKthPositive(arr: number[], k: number): number {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] - (mid + 1) < k) low = mid + 1;
        else high = mid - 1;
    }
    return low + k;
}"""
    )
]

# 20110: Square Root
SEARCHING_SOLUTIONS[20110] = [
    make_app("20110-optimal", "1. Optimal Approach (Binary Search Sqrt)", "Optimal Approach", "OPTIMAL", "Binary Search Range",
        "Binary search in range [1, n]. Find largest integer mid where mid * mid <= n.",
        ["1. low = 1, high = n, ans = 0.", "2. While low <= high: mid = low + (high - low) / 2.", "3. If mid * mid <= n: ans = mid, low = mid + 1; else high = mid - 1.", "4. Return ans."],
        "O(log N)", "O(1)",
        """class Solution {
public:
    long long floorSqrt(long long n) {
        if (n <= 1) return n;
        long long low = 1, high = n, ans = 1;
        while (low <= high) {
            long long mid = low + (high - low) / 2;
            if (mid <= n / mid) {
                ans = mid;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return ans;
    }
};""",
        """public class Solution {
    public static long floorSqrt(long n) {
        if (n <= 1) return n;
        long low = 1, high = n, ans = 1;
        while (low <= high) {
            long mid = low + (high - low) / 2;
            if (mid <= n / mid) {
                ans = mid;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return ans;
    }
}""",
        """class Solution:
    def floorSqrt(self, n: int) -> int:
        if n <= 1: return n
        low, high, ans = 1, n, 1
        while low <= high:
            mid = (low + high) // 2
            if mid * mid <= n:
                ans = mid; low = mid + 1
            else:
                high = mid - 1
        return ans""",
        """function floorSqrt(n: number): number {
    if (n <= 1) return n;
    let low = 1, high = n, ans = 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (mid <= Math.floor(n / mid)) {
            ans = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}"""
    )
]

# 20111: Nth Root
SEARCHING_SOLUTIONS[20111] = [
    make_app("20111-optimal", "1. Optimal Approach (Binary Search Nth Root)", "Optimal Approach", "OPTIMAL", "Binary Search on Powers",
        "Binary search for integer x in [1, m] such that x^n == m. If found return x, else -1.",
        ["1. low = 1, high = m.", "2. While low <= high: mid = (low + high) / 2.", "3. If mid^n == m return mid; if mid^n < m low = mid + 1; else high = mid - 1.", "4. Return -1 if not found."],
        "O(N log M)", "O(1)",
        """class Solution {
public:
    int nthRoot(int n, int m) {
        int low = 1, high = m;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long long p = 1;
            for (int i = 0; i < n; i++) {
                p *= mid;
                if (p > m) break;
            }
            if (p == m) return mid;
            if (p < m) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
};""",
        """public class Solution {
    public int nthRoot(int n, int m) {
        int low = 1, high = m;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long p = 1;
            for (int i = 0; i < n; i++) {
                p *= mid;
                if (p > m) break;
            }
            if (p == m) return mid;
            if (p < m) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}""",
        """class Solution:
    def nthRoot(self, n: int, m: int) -> int:
        low, high = 1, m
        while low <= high:
            mid = (low + high) // 2
            p = mid ** n
            if p == m: return mid
            elif p < m: low = mid + 1
            else: high = mid - 1
        return -1""",
        """function nthRoot(n: number, m: number): number {
    let low = 1, high = m;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const p = Math.pow(mid, n);
        if (p === m) return mid;
        else if (p < m) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}"""
    )
]

# 20112: Check Power
SEARCHING_SOLUTIONS[20112] = [
    make_app("20112-optimal", "1. Optimal Approach (Iterative Division)", "Optimal Approach", "OPTIMAL", "Successive Division",
        "Repeatedly divide y by x as long as y is divisible by x. If y reaches 1, y is a power of x.",
        ["1. If x == 1, return y == 1.", "2. While y % x == 0: y /= x.", "3. Return y == 1."],
        "O(log_x Y)", "O(1)",
        """class Solution {
public:
    bool isPowerOfAnother(long long x, long long y) {
        if (x == 1) return y == 1;
        if (y == 1) return true;
        while (y > 1 && y % x == 0) {
            y /= x;
        }
        return y == 1;
    }
};""",
        """public class Solution {
    public static boolean isPowerOfAnother(long x, long y) {
        if (x == 1) return y == 1;
        if (y == 1) return true;
        while (y > 1 && y % x == 0) {
            y /= x;
        }
        return y == 1;
    }
}""",
        """class Solution:
    def isPowerOfAnother(self, x: int, y: int) -> bool:
        if x == 1: return y == 1
        if y == 1: return True
        while y > 1 and y % x == 0:
            y //= x
        return y == 1""",
        """function isPowerOfAnother(x: number, y: number): boolean {
    if (x === 1) return y === 1;
    if (y === 1) return true;
    while (y > 1 && y % x === 0) {
        y = Math.floor(y / x);
    }
    return y === 1;
}"""
    )
]

# 20113: Pick K (Aggressive Cows)
SEARCHING_SOLUTIONS[20113] = [
    make_app("20113-optimal", "1. Optimal Approach (Binary Search on Min Distance)", "Optimal Approach", "OPTIMAL", "Aggressive Cows Binary Search",
        "Binary search for the maximum possible minimum distance between cows.",
        ["1. Sort stalls.", "2. low = 1, high = stalls[n-1] - stalls[0].", "3. Helper canPlace(dist): place first cow at stalls[0], greedily place next cow whenever distance >= dist.", "4. If cows >= k: ans = mid, low = mid + 1; else high = mid - 1."],
        "O(N log N + N log(max - min))", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int aggressiveCows(vector<int>& stalls, int k) {
        sort(stalls.begin(), stalls.end());
        int low = 1, high = stalls.back() - stalls.front(), ans = 1;
        auto canPlace = [&](int dist) {
            int count = 1, last = stalls[0];
            for (size_t i = 1; i < stalls.size(); i++) {
                if (stalls[i] - last >= dist) { count++; last = stalls[i]; }
            }
            return count >= k;
        };
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (canPlace(mid)) { ans = mid; low = mid + 1; }
            else high = mid - 1;
        }
        return ans;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public static int aggressiveCows(int[] stalls, int k) {
        Arrays.sort(stalls);
        int low = 1, high = stalls[stalls.length - 1] - stalls[0], ans = 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (canPlace(stalls, k, mid)) { ans = mid; low = mid + 1; }
            else high = mid - 1;
        }
        return ans;
    }
    private static boolean canPlace(int[] s, int k, int d) {
        int count = 1, last = s[0];
        for (int i = 1; i < s.length; i++) {
            if (s[i] - last >= d) { count++; last = s[i]; }
        }
        return count >= k;
    }
}""",
        """class Solution:
    def aggressiveCows(self, stalls: list[int], k: int) -> int:
        stalls.sort()
        low, high, ans = 1, stalls[-1] - stalls[0], 1
        while low <= high:
            mid = (low + high) // 2
            count, last = 1, stalls[0]
            for x in stalls[1:]:
                if x - last >= mid:
                    count += 1; last = x
            if count >= k:
                ans = mid; low = mid + 1
            else:
                high = mid - 1
        return ans""",
        """function aggressiveCows(stalls: number[], k: number): number {
    stalls.sort((a, b) => a - b);
    let low = 1, high = stalls[stalls.length - 1] - stalls[0], ans = 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let count = 1, last = stalls[0];
        for (let i = 1; i < stalls.length; i++) {
            if (stalls[i] - last >= mid) { count++; last = stalls[i]; }
        }
        if (count >= k) { ans = mid; low = mid + 1; }
        else high = mid - 1;
    }
    return ans;
}"""
    )
]

# 20114: N trailing zeroes
SEARCHING_SOLUTIONS[20114] = [
    make_app("20114-optimal", "1. Optimal Approach (Binary Search on Legendre's Formula)", "Optimal Approach", "OPTIMAL", "Legendre Formula Binary Search",
        "Number of trailing zeroes in m! is sum(m / 5^i). Binary search for the smallest m giving >= n zeroes.",
        ["1. low = 0, high = 5 * n, ans = -1.", "2. Helper countZeroes(m): compute sum(m / 5^k).", "3. If countZeroes(mid) >= n: if == n ans = mid; high = mid - 1; else low = mid + 1."],
        "O(log(5N) * log5(N))", "O(1)",
        """class Solution {
public:
    int findNum(int n) {
        auto countZeroes = [](int m) {
            int count = 0;
            while (m > 0) { count += m / 5; m /= 5; }
            return count;
        };
        int low = 0, high = 5 * n, ans = 0;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (countZeroes(mid) >= n) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }
};""",
        """public class Solution {
    public int findNum(int n) {
        int low = 0, high = 5 * n, ans = 0;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (countZeroes(mid) >= n) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }
    private int countZeroes(int m) {
        int c = 0;
        while (m > 0) { c += m / 5; m /= 5; }
        return c;
    }
}""",
        """class Solution:
    def findNum(self, n: int) -> int:
        def count_zeroes(m):
            c = 0
            while m > 0:
                c += m // 5; m //= 5
            return c
        low, high, ans = 0, 5 * n, 0
        while low <= high:
            mid = (low + high) // 2
            if count_zeroes(mid) >= n:
                ans = mid; high = mid - 1
            else:
                low = mid + 1
        return ans""",
        """function findNum(n: number): number {
    const countZeroes = (m: number) => {
        let c = 0;
        while (m > 0) { c += Math.floor(m / 5); m = Math.floor(m / 5); }
        return c;
    };
    let low = 0, high = 5 * n, ans = 0;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (countZeroes(mid) >= n) {
            ans = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}"""
    )
]

# 20115: Book Allocation
SEARCHING_SOLUTIONS[20115] = [
    make_app("20115-optimal", "1. Optimal Approach (Binary Search on Max Pages)", "Optimal Approach", "OPTIMAL", "Capacity Binary Search",
        "Binary search for the minimum possible maximum pages allocated to any student in range [max(arr), sum(arr)].",
        ["1. If students m > n, return -1.", "2. low = max(arr), high = sum(arr).", "3. Helper countStudents(limit): count students required with max pages <= limit.", "4. If count <= m: ans = mid, high = mid - 1; else low = mid + 1."],
        "O(N log(sum - max))", "O(1)",
        """#include <vector>
#include <numeric>
#include <algorithm>
using namespace std;
class Solution {
public:
    int findPages(vector<int>& arr, int k) {
        int n = arr.size();
        if (k > n) return -1;
        int low = *max_element(arr.begin(), arr.end());
        int high = accumulate(arr.begin(), arr.end(), 0);
        int ans = -1;
        auto countStudents = [&](int maxPages) {
            int students = 1, currentPages = 0;
            for (int x : arr) {
                if (currentPages + x > maxPages) { students++; currentPages = x; }
                else currentPages += x;
            }
            return students;
        };
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (countStudents(mid) <= k) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
};""",
        """public class Solution {
    public static int findPages(int[] arr, int k) {
        int n = arr.length;
        if (k > n) return -1;
        int low = 0, high = 0;
        for (int x : arr) { low = Math.max(low, x); high += x; }
        int ans = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int students = 1, current = 0;
            for (int x : arr) {
                if (current + x > mid) { students++; current = x; }
                else current += x;
            }
            if (students <= k) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def findPages(self, arr: list[int], k: int) -> int:
        if k > len(arr): return -1
        low, high = max(arr), sum(arr)
        ans = -1
        while low <= high:
            mid = (low + high) // 2
            students, curr = 1, 0
            for x in arr:
                if curr + x > mid: students += 1; curr = x
                else: curr += x
            if students <= k:
                ans = mid; high = mid - 1
            else:
                low = mid + 1
        return ans""",
        """function findPages(arr: number[], k: number): number {
    if (k > arr.length) return -1;
    let low = Math.max(...arr), high = arr.reduce((a, b) => a + b, 0), ans = -1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let students = 1, curr = 0;
        for (const x of arr) {
            if (curr + x > mid) { students++; curr = x; }
            else curr += x;
        }
        if (students <= k) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}"""
    )
]

# 20116: Koko Eating Banana
SEARCHING_SOLUTIONS[20116] = [
    make_app("20116-optimal", "1. Optimal Approach (Binary Search on Speed)", "Optimal Approach", "OPTIMAL", "Binary Search on Eating Rate",
        "Binary search for the minimum eating speed k in range [1, max(piles)] such that total hours <= h.",
        ["1. low = 1, high = max(piles).", "2. Helper hours(speed): sum(ceil(pile / speed)).", "3. If hours <= h: ans = mid, high = mid - 1; else low = mid + 1.", "4. Return ans."],
        "O(N log(max(pile)))", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int minEatingSpeed(const vector<int>& piles, int h) {
        int low = 1, high = *max_element(piles.begin(), piles.end());
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long long hours = 0;
            for (int x : piles) hours += (x + mid - 1) / mid;
            if (hours <= h) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
};""",
        """public class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int low = 1, high = 0;
        for (int p : piles) high = Math.max(high, p);
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid;
            if (hours <= h) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def minEatingSpeed(self, piles: list[int], h: int) -> int:
        low, high = 1, max(piles)
        ans = high
        while low <= high:
            mid = (low + high) // 2
            hours = sum((p + mid - 1) // mid for p in piles)
            if hours <= h: ans = mid; high = mid - 1
            else: low = mid + 1
        return ans""",
        """function minEatingSpeed(piles: number[], h: number): number {
    let low = 1, high = Math.max(...piles), ans = high;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / mid);
        if (hours <= h) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}"""
    )
]

# 20120: M bouquets
SEARCHING_SOLUTIONS[20120] = [
    make_app("20120-optimal", "1. Optimal Approach (Binary Search on Days)", "Optimal Approach", "OPTIMAL", "Binary Search on Bloom Days",
        "Binary search for the minimum bloom day in [min(arr), max(arr)] where we can make m bouquets of k adjacent flowers.",
        ["1. If 1LL * m * k > n return -1.", "2. low = min(bloomDay), high = max(bloomDay).", "3. Count consecutive bloomed flowers <= day. Increment bouquet count when length reaches k.", "4. Binary search for earliest valid day."],
        "O(N log(max - min))", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int minDays(const vector<int>& bloomDay, int m, int k) {
        long long needed = 1LL * m * k;
        if (needed > (long long)bloomDay.size()) return -1;
        int low = *min_element(bloomDay.begin(), bloomDay.end());
        int high = *max_element(bloomDay.begin(), bloomDay.end());
        int ans = -1;
        auto canMake = [&](int day) {
            int bouquets = 0, flowers = 0;
            for (int x : bloomDay) {
                if (x <= day) {
                    flowers++;
                    if (flowers == k) { bouquets++; flowers = 0; }
                } else flowers = 0;
            }
            return bouquets >= m;
        };
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (canMake(mid)) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
};""",
        """public class Solution {
    public int minDays(int[] bloomDay, int m, int k) {
        if ((long)m * k > bloomDay.length) return -1;
        int low = Integer.MAX_VALUE, high = Integer.MIN_VALUE;
        for (int x : bloomDay) { low = Math.min(low, x); high = Math.max(high, x); }
        int ans = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int bouquets = 0, flowers = 0;
            for (int x : bloomDay) {
                if (x <= mid) {
                    flowers++;
                    if (flowers == k) { bouquets++; flowers = 0; }
                } else flowers = 0;
            }
            if (bouquets >= m) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def minDays(self, bloomDay: list[int], m: int, k: int) -> int:
        if m * k > len(bloomDay): return -1
        low, high = min(bloomDay), max(bloomDay)
        ans = -1
        while low <= high:
            mid = (low + high) // 2
            bouquets = flowers = 0
            for x in bloomDay:
                if x <= mid:
                    flowers += 1
                    if flowers == k: bouquets += 1; flowers = 0
                else: flowers = 0
            if bouquets >= m: ans = mid; high = mid - 1
            else: low = mid + 1
        return ans""",
        """function minDays(bloomDay: number[], m: number, k: number): number {
    if (m * k > bloomDay.length) return -1;
    let low = Math.min(...bloomDay), high = Math.max(...bloomDay), ans = -1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let bouquets = 0, flowers = 0;
        for (const x of bloomDay) {
            if (x <= mid) {
                flowers++;
                if (flowers === k) { bouquets++; flowers = 0; }
            } else flowers = 0;
        }
        if (bouquets >= m) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}"""
    )
]

# 20121: kth in Multiplication Table
SEARCHING_SOLUTIONS[20121] = [
    make_app("20121-optimal", "1. Optimal Approach (Binary Search on Values)", "Optimal Approach", "OPTIMAL", "Binary Search on Table Values",
        "Binary search in range [1, m * n]. In row i, the count of elements <= x is min(m, x / i).",
        ["1. low = 1, high = m * n.", "2. Count elements <= mid: sum(min(n, mid / i)) for i in 1..m.", "3. If count >= k: ans = mid, high = mid - 1; else low = mid + 1."],
        "O(M log(M * N))", "O(1)",
        """#include <algorithm>
using namespace std;
class Solution {
public:
    int findKthNumber(int m, int n, int k) {
        int low = 1, high = m * n, ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int count = 0;
            for (int i = 1; i <= m; i++) count += min(n, mid / i);
            if (count >= k) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
};""",
        """public class Solution {
    public int findKthNumber(int m, int n, int k) {
        int low = 1, high = m * n, ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int count = 0;
            for (int i = 1; i <= m; i++) count += Math.min(n, mid / i);
            if (count >= k) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def findKthNumber(self, m: int, n: int, k: int) -> int:
        low, high = 1, m * n
        ans = high
        while low <= high:
            mid = (low + high) // 2
            count = sum(min(n, mid // i) for i in range(1, m + 1))
            if count >= k: ans = mid; high = mid - 1
            else: low = mid + 1
        return ans""",
        """function findKthNumber(m: number, n: number, k: number): number {
    let low = 1, high = m * n, ans = high;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let count = 0;
        for (let i = 1; i <= m; i++) count += Math.min(n, Math.floor(mid / i));
        if (count >= k) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}"""
    )
]

# 20122: Maximize Median
SEARCHING_SOLUTIONS[20122] = [
    make_app("20122-optimal", "1. Optimal Approach (Binary Search on Median)", "Optimal Approach", "OPTIMAL", "Binary Search on Target Median",
        "Sort array. For elements from median index n/2 to n - 1, calculate operations needed to raise them to target median value.",
        ["1. Sort array.", "2. low = arr[n / 2], high = arr[n / 2] + k.", "3. Operations needed for mid: sum(max(0, mid - arr[i])) for i from n/2 to n - 1.", "4. If ops <= k: ans = mid, low = mid + 1; else high = mid - 1."],
        "O(N log N + N log K)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    long long maximizeMedian(vector<int>& arr, long long k) {
        sort(arr.begin(), arr.end());
        int n = arr.size(), midIdx = n / 2;
        long long low = arr[midIdx], high = arr[midIdx] + k, ans = low;
        while (low <= high) {
            long long mid = low + (high - low) / 2;
            long long needed = 0;
            for (int i = midIdx; i < n; i++) {
                if (arr[i] < mid) needed += (mid - arr[i]);
            }
            if (needed <= k) { ans = mid; low = mid + 1; }
            else high = mid - 1;
        }
        return ans;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public long maximizeMedian(int[] arr, long k) {
        Arrays.sort(arr);
        int n = arr.length, midIdx = n / 2;
        long low = arr[midIdx], high = arr[midIdx] + k, ans = low;
        while (low <= high) {
            long mid = low + (high - low) / 2;
            long needed = 0;
            for (int i = midIdx; i < n; i++) {
                if (arr[i] < mid) needed += (mid - arr[i]);
            }
            if (needed <= k) { ans = mid; low = mid + 1; }
            else high = mid - 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def maximizeMedian(self, arr: list[int], k: int) -> int:
        arr.sort()
        n = len(arr)
        mid_idx = n // 2
        low, high = arr[mid_idx], arr[mid_idx] + k
        ans = low
        while low <= high:
            mid = (low + high) // 2
            needed = sum(max(0, mid - arr[i]) for i in range(mid_idx, n))
            if needed <= k: ans = mid; low = mid + 1
            else: high = mid - 1
        return ans""",
        """function maximizeMedian(arr: number[], k: number): number {
    arr.sort((a, b) => a - b);
    const n = arr.length, midIdx = Math.floor(n / 2);
    let low = arr[midIdx], high = arr[midIdx] + k, ans = low;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let needed = 0;
        for (let i = midIdx; i < n; i++) {
            if (arr[i] < mid) needed += mid - arr[i];
        }
        if (needed <= k) { ans = mid; low = mid + 1; }
        else high = mid - 1;
    }
    return ans;
}"""
    )
]

# 20123: Min Time for Orders
SEARCHING_SOLUTIONS[20123] = [
    make_app("20123-optimal", "1. Optimal Approach (Binary Search on Allocation Time)", "Optimal Approach", "OPTIMAL", "Painter's Partition Binary Search",
        "Binary search for minimum maximum time allocated to any worker in range [max(time), sum(time)].",
        ["1. low = max(arr), high = sum(arr).", "2. Check if k workers can finish orders with maximum time <= mid.", "3. If valid: ans = mid, high = mid - 1; else low = mid + 1."],
        "O(N log(sum - max))", "O(1)",
        """#include <vector>
#include <numeric>
#include <algorithm>
using namespace std;
class Solution {
public:
    long long minTime(const vector<int>& arr, int k) {
        long long low = *max_element(arr.begin(), arr.end());
        long long high = accumulate(arr.begin(), arr.end(), 0LL);
        long long ans = high;
        while (low <= high) {
            long long mid = low + (high - low) / 2;
            int workers = 1;
            long long current = 0;
            for (int x : arr) {
                if (current + x > mid) { workers++; current = x; }
                else current += x;
            }
            if (workers <= k) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
};""",
        """public class Solution {
    public long minTime(int[] arr, int k) {
        long low = 0, high = 0;
        for (int x : arr) { low = Math.max(low, x); high += x; }
        long ans = high;
        while (low <= high) {
            long mid = low + (high - low) / 2;
            int workers = 1;
            long current = 0;
            for (int x : arr) {
                if (current + x > mid) { workers++; current = x; }
                else current += x;
            }
            if (workers <= k) { ans = mid; high = mid - 1; }
            else low = mid + 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def minTime(self, arr: list[int], k: int) -> int:
        low, high = max(arr), sum(arr)
        ans = high
        while low <= high:
            mid = (low + high) // 2
            workers, curr = 1, 0
            for x in arr:
                if curr + x > mid: workers += 1; curr = x
                else: curr += x
            if workers <= k: ans = mid; high = mid - 1
            else: low = mid + 1
        return ans""",
        """function minTime(arr: number[], k: number): number {
    let low = Math.max(...arr), high = arr.reduce((a, b) => a + b, 0), ans = high;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        let workers = 1, curr = 0;
        for (const x of arr) {
            if (curr + x > mid) { workers++; curr = x; }
            else curr += x;
        }
        if (workers <= k) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}"""
    )
]

# 20124: Equalize Towers (Minimize difference between heights)
SEARCHING_SOLUTIONS[20124] = [
    make_app("20124-optimal", "1. Optimal Approach (Sorting & Partition Minimization)", "Optimal Approach", "OPTIMAL", "Sort and Boundary Inspection",
        "Sort towers. Increase smaller elements by k and decrease larger elements by k. The minimal height difference occurs at some partition index i.",
        ["1. Sort towers.", "2. Initial ans = arr[n - 1] - arr[0].", "3. For each i: minH = min(arr[0] + k, arr[i + 1] - k), maxH = max(arr[n - 1] - k, arr[i] + k).", "4. If minH >= 0: ans = min(ans, maxH - minH)."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int getMinDiff(vector<int>& arr, int k) {
        int n = arr.size();
        if (n <= 1) return 0;
        sort(arr.begin(), arr.end());
        int ans = arr[n - 1] - arr[0];
        for (int i = 0; i < n - 1; i++) {
            if (arr[i + 1] < k) continue;
            int minH = min(arr[0] + k, arr[i + 1] - k);
            int maxH = max(arr[n - 1] - k, arr[i] + k);
            ans = min(ans, maxH - minH);
        }
        return ans;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int getMinDiff(int[] arr, int k) {
        int n = arr.length;
        if (n <= 1) return 0;
        Arrays.sort(arr);
        int ans = arr[n - 1] - arr[0];
        for (int i = 0; i < n - 1; i++) {
            if (arr[i + 1] < k) continue;
            int minH = Math.min(arr[0] + k, arr[i + 1] - k);
            int maxH = Math.max(arr[n - 1] - k, arr[i] + k);
            ans = Math.min(ans, maxH - minH);
        }
        return ans;
    }
}""",
        """class Solution:
    def getMinDiff(self, arr: list[int], k: int) -> int:
        arr.sort()
        n = len(arr)
        if n <= 1: return 0
        ans = arr[-1] - arr[0]
        for i in range(n - 1):
            if arr[i + 1] < k: continue
            min_h = min(arr[0] + k, arr[i + 1] - k)
            max_h = max(arr[-1] - k, arr[i] + k)
            ans = min(ans, max_h - min_h)
        return ans""",
        """function getMinDiff(arr: number[], k: number): number {
    arr.sort((a, b) => a - b);
    const n = arr.length;
    if (n <= 1) return 0;
    let ans = arr[n - 1] - arr[0];
    for (let i = 0; i < n - 1; i++) {
        if (arr[i + 1] < k) continue;
        const minH = Math.min(arr[0] + k, arr[i + 1] - k);
        const maxH = Math.max(arr[n - 1] - k, arr[i] + k);
        ans = Math.min(ans, maxH - minH);
    }
    return ans;
}"""
    )
]

print(f"Loaded {len(SEARCHING_SOLUTIONS)} searching solutions!")
