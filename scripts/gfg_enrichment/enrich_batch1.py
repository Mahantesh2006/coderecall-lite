import json

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

# Helper to build approach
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

b1_solutions = {}

# 20091: Largest
b1_solutions[20091] = [
    make_app("20091-brute", "1. Brute Force (Sorting)", "Brute Force", "BRUTE", "Sorting Array",
        "Sort the entire array in ascending order and return the last element at index n - 1.",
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
    make_app("20091-optimal", "2. Optimal Approach (Single-Pass Linear Scan)", "Optimal Approach", "OPTIMAL", "Single Pass Maximum",
        "Traverse through the array once while tracking the maximum value encountered so far.",
        ["1. Initialize maxVal = arr[0].", "2. Iterate i from 1 to n - 1: if arr[i] > maxVal, update maxVal = arr[i].", "3. Return maxVal."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int largest(const vector<int>& arr) {
        int maxVal = arr[0];
        for (size_t i = 1; i < arr.size(); i++) {
            if (arr[i] > maxVal) maxVal = arr[i];
        }
        return maxVal;
    }
};""",
        """public class Solution {
    public int largest(int[] arr) {
        int maxVal = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] > maxVal) maxVal = arr[i];
        }
        return maxVal;
    }
}""",
        """class Solution:
    def largest(self, arr: list[int]) -> int:
        max_val = arr[0]
        for x in arr[1:]:
            if x > max_val:
                max_val = x
        return max_val""",
        """function largest(arr: number[]): number {
    let maxVal = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    return maxVal;
}"""
    )
]

# 20092: Second Largest
b1_solutions[20092] = [
    make_app("20092-brute", "1. Brute Force (Sorting & Backward Scan)", "Brute Force", "BRUTE", "Sort & Scan",
        "Sort the array and scan backwards from the largest element to find the first element strictly smaller than it.",
        ["1. Sort array in ascending order.", "2. Largest is arr[n - 1].", "3. Traverse backwards: first element < largest is second largest; if none exists, return -1."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int getSecondLargest(vector<int>& arr) {
        int n = arr.size();
        if (n < 2) return -1;
        sort(arr.begin(), arr.end());
        int largest = arr[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] != largest) return arr[i];
        }
        return -1;
    }
};""",
        """import java.util.Arrays;

public class Solution {
    public int getSecondLargest(int[] arr) {
        int n = arr.length;
        if (n < 2) return -1;
        Arrays.sort(arr);
        int largest = arr[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            if (arr[i] != largest) return arr[i];
        }
        return -1;
    }
}""",
        """class Solution:
    def getSecondLargest(self, arr: list[int]) -> int:
        if len(arr) < 2:
            return -1
        arr.sort()
        largest = arr[-1]
        for i in range(len(arr) - 2, -1, -1):
            if arr[i] != largest:
                return arr[i]
        return -1""",
        """function getSecondLargest(arr: number[]): number {
    const n = arr.length;
    if (n < 2) return -1;
    arr.sort((a, b) => a - b);
    const largest = arr[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        if (arr[i] !== largest) return arr[i];
    }
    return -1;
}"""
    ),
    make_app("20092-better", "2. Better Approach (Two Pass Traversal)", "Better Approach", "BETTER", "Two Passes",
        "Find the largest element in the first pass. In the second pass, find the maximum element strictly smaller than largest.",
        ["1. Find largest element in arr.", "2. Scan arr again to find the maximum element < largest.", "3. If no element found, return -1."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;

class Solution {
public:
    int getSecondLargest(const vector<int>& arr) {
        int largest = -1, second = -1;
        for (int x : arr) if (x > largest) largest = x;
        for (int x : arr) {
            if (x > second && x < largest) second = x;
        }
        return second;
    }
};""",
        """public class Solution {
    public int getSecondLargest(int[] arr) {
        int largest = -1, second = -1;
        for (int x : arr) if (x > largest) largest = x;
        for (int x : arr) {
            if (x > second && x < largest) second = x;
        }
        return second;
    }
}""",
        """class Solution:
    def getSecondLargest(self, arr: list[int]) -> int:
        largest = max(arr)
        second = -1
        for x in arr:
            if second < x < largest:
                second = x
        return second""",
        """function getSecondLargest(arr: number[]): number {
    let largest = -1, second = -1;
    for (const x of arr) if (x > largest) largest = x;
    for (const x of arr) {
        if (x > second && x < largest) second = x;
    }
    return second;
}"""
    ),
    make_app("20092-optimal", "3. Optimal Approach (Single-Pass Tracking)", "Optimal Approach", "OPTIMAL", "Single Pass Dual Max",
        "Maintain first and second largest simultaneously in a single iteration through the array.",
        ["1. Initialize largest = -1, second = -1.", "2. For each x: if x > largest, second = largest, largest = x.", "3. Else if x > second and x < largest, second = x.", "4. Return second."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;

class Solution {
public:
    int getSecondLargest(const vector<int>& arr) {
        int largest = -1, second = -1;
        for (int x : arr) {
            if (x > largest) {
                second = largest;
                largest = x;
            } else if (x > second && x < largest) {
                second = x;
            }
        }
        return second;
    }
};""",
        """public class Solution {
    public int getSecondLargest(int[] arr) {
        int largest = -1, second = -1;
        for (int x : arr) {
            if (x > largest) {
                second = largest;
                largest = x;
            } else if (x > second && x < largest) {
                second = x;
            }
        }
        return second;
    }
}""",
        """class Solution:
    def getSecondLargest(self, arr: list[int]) -> int:
        largest, second = -1, -1
        for x in arr:
            if x > largest:
                second, largest = largest, x
            elif x > second and x < largest:
                second = x
        return second""",
        """function getSecondLargest(arr: number[]): number {
    let largest = -1, second = -1;
    for (const x of arr) {
        if (x > largest) {
            second = largest;
            largest = x;
        } else if (x > second && x < largest) {
            second = x;
        }
    }
    return second;
}"""
    )
]

print("Setup template for batch 1")
