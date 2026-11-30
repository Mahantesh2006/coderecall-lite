import json
import re

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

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

b1 = {}

# 20091: Largest
b1[20091] = [
    make_app("20091-brute", "1. Brute Force (Sorting)", "Brute Force", "BRUTE", "Sorting Array",
        "Sort array in non-decreasing order and return the last element.",
        ["1. Sort array in ascending order.", "2. Return arr[n - 1]."],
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
    make_app("20091-optimal", "2. Optimal Approach (Single-Pass Scan)", "Optimal Approach", "OPTIMAL", "Linear Scan Maximum",
        "Traverse the array once, keeping track of the largest element seen so far.",
        ["1. Initialize maxVal = arr[0].", "2. For each element from index 1 to n - 1, update maxVal if arr[i] > maxVal.", "3. Return maxVal."],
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
b1[20092] = [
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
b1[20093] = [
    make_app("20093-optimal", "1. Optimal Approach (Boundary & Neighbor Comparison)", "Optimal Approach", "OPTIMAL", "Neighbor Comparison",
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
b1[20094] = [
    make_app("20094-optimal", "1. Optimal Approach (Lower Bound Binary Search)", "Optimal Approach", "OPTIMAL", "Binary Search Lower Bound",
        "Perform binary search to find the smallest index where arr[index] >= target.",
        ["1. Initialize low = 0, high = n - 1, ans = n.", "2. While low <= high: mid = low + (high - low) / 2.", "3. If arr[mid] >= target, ans = mid, high = mid - 1; else low = mid + 1.", "4. Return ans."],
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

# 20097: Single Element in a Sorted Array
b1[20097] = [
    make_app("20097-brute", "1. Brute Force (Bitwise XOR Scan)", "Brute Force", "BRUTE", "XOR All Elements",
        "XOR all elements together. Identical pairs cancel out (x ^ x = 0), leaving the single element.",
        ["1. Initialize xorVal = 0.", "2. For each num in arr: xorVal ^= num.", "3. Return xorVal."],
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
    make_app("20097-optimal", "2. Optimal Approach (Binary Search on Index Parity)", "Optimal Approach", "OPTIMAL", "Index Parity Binary Search",
        "Duplicate pairs start at even indices on the left of the single element, and start at odd indices on the right.",
        ["1. low = 0, high = n - 2.", "2. mid = (low + high) / 2.", "3. If arr[mid] == arr[mid ^ 1], search right (low = mid + 1); else search left (high = mid - 1).", "4. Return arr[low]."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int singleNonDuplicate(const vector<int>& arr) {
        int low = 0, high = (int)arr.size() - 2;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == arr[mid ^ 1]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return arr[low];
    }
};""",
        """public class Solution {
    public int singleNonDuplicate(int[] arr) {
        int low = 0, high = arr.length - 2;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == arr[mid ^ 1]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return arr[low];
    }
}""",
        """class Solution:
    def singleNonDuplicate(self, arr: list[int]) -> int:
        low, high = 0, len(arr) - 2
        while low <= high:
            mid = (low + high) // 2
            if arr[mid] == arr[mid ^ 1]:
                low = mid + 1
            else:
                high = mid - 1
        return arr[low]""",
        """function singleNonDuplicate(arr: number[]): number {
    let low = 0, high = arr.length - 2;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === arr[mid ^ 1]) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return arr[low];
}"""
    )
]

# 20098: Missing Natural
b1[20098] = [
    make_app("20098-optimal", "1. Optimal Approach (Expected Sum / Math)", "Optimal Approach", "OPTIMAL", "Sum Formula",
        "The sum of numbers from 1 to n is n * (n + 1) / 2. Subtracting the actual array sum yields the missing number.",
        ["1. expected = n * (n + 1) / 2.", "2. actual = sum of arr.", "3. Return expected - actual."],
        "O(N)", "O(1)",
        """#include <vector>
#include <numeric>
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
b1[20099] = [
    make_app("20099-optimal", "1. Optimal Approach (First and Last Binary Search)", "Optimal Approach", "OPTIMAL", "Double Binary Search",
        "Find the first and last occurrence indices using binary search. Count is (last - first + 1).",
        ["1. Binary search for first occurrence index.", "2. Binary search for last occurrence index.", "3. If target not present, return 0; else return last - first + 1."],
        "O(log N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int count(const vector<int>& arr, int target) {
        auto firstIdx = [&](int x) {
            int l = 0, r = (int)arr.size() - 1, res = -1;
            while (l <= r) {
                int m = l + (r - l) / 2;
                if (arr[m] >= x) { if (arr[m] == x) res = m; r = m - 1; }
                else l = m + 1;
            }
            return res;
        };
        auto lastIdx = [&](int x) {
            int l = 0, r = (int)arr.size() - 1, res = -1;
            while (l <= r) {
                int m = l + (r - l) / 2;
                if (arr[m] <= x) { if (arr[m] == x) res = m; l = m + 1; }
                else r = m - 1;
            }
            return res;
        };
        int f = firstIdx(target), l = lastIdx(target);
        return (f == -1) ? 0 : (l - f + 1);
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
    const firstBound = (t: number) => {
        let l = 0, r = arr.length - 1, res = -1;
        while (l <= r) {
            const m = Math.floor((l + r) / 2);
            if (arr[m] >= t) { if (arr[m] === t) res = m; r = m - 1; }
            else l = m + 1;
        }
        return res;
    };
    const lastBound = (t: number) => {
        let l = 0, r = arr.length - 1, res = -1;
        while (l <= r) {
            const m = Math.floor((l + r) / 2);
            if (arr[m] <= t) { if (arr[m] === t) res = m; l = m + 1; }
            else r = m - 1;
        }
        return res;
    };
    const f = firstBound(target);
    if (f === -1) return 0;
    return lastBound(target) - f + 1;
}"""
    )
]

print("Built searching core 1-7")
