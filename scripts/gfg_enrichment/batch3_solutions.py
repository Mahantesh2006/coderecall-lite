# -*- coding: utf-8 -*-
"""
Batch 3 Solutions: Sliding Window (26) & Prefix Sum (24)
Total: 50 problems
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

BATCH3_SOLUTIONS = {}

# --- SLIDING WINDOW (26 problems) ---

# 20216: Sliding Window (Basics)
BATCH3_SOLUTIONS[20216] = [
    make_app("20216-optimal", "1. Optimal Approach (Fixed Window Traversal)", "Optimal Approach", "OPTIMAL", "Fixed Window Slide",
        "Maintain a sliding window of size k by adding the next incoming element and removing the oldest outgoing element.",
        ["1. Calculate sum of first k elements.", "2. Slide window: add arr[i] and subtract arr[i - k].", "3. Track metric."],
        "O(N)", "O(1)",
        """#include <vector>
#include <numeric>
using namespace std;
class Solution {
public:
    long long slidingWindowSum(const vector<int>& arr, int k) {
        long long sum = 0, maxSum = 0;
        for (int i = 0; i < k; i++) sum += arr[i];
        maxSum = sum;
        for (size_t i = k; i < arr.size(); i++) {
            sum += arr[i] - arr[i - k];
            if (sum > maxSum) maxSum = sum;
        }
        return maxSum;
    }
};""",
        """public class Solution {
    public static long slidingWindowSum(int[] arr, int k) {
        long sum = 0, maxSum = 0;
        for (int i = 0; i < k; i++) sum += arr[i];
        maxSum = sum;
        for (int i = k; i < arr.length; i++) {
            sum += arr[i] - arr[i - k];
            if (sum > maxSum) maxSum = sum;
        }
        return maxSum;
    }
}""",
        """class Solution:
    def slidingWindowSum(self, arr: list[int], k: int) -> int:
        s = sum(arr[:k])
        max_s = s
        for i in range(k, len(arr)):
            s += arr[i] - arr[i - k]
            max_s = max(max_s, s)
        return max_s""",
        """function slidingWindowSum(arr: number[], k: number): number {
    let s = 0;
    for (let i = 0; i < k; i++) s += arr[i];
    let maxS = s;
    for (let i = k; i < arr.length; i++) {
        s += arr[i] - arr[i - k];
        if (s > maxS) maxS = s;
    }
    return maxS;
}"""
    )
]

# 20217: Max Sum Subarray of size K
BATCH3_SOLUTIONS[20217] = [
    make_app("20217-optimal", "1. Optimal Approach (Sliding Window Maximum Sum)", "Optimal Approach", "OPTIMAL", "Window Sum Optimization",
        "Compute initial sum of first k elements. For each subsequent step, add incoming element and subtract outgoing element.",
        ["1. Compute sum of first k elements.", "2. Slide window from k to n - 1.", "3. Update maxSum = max(maxSum, currentSum).", "4. Return maxSum."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    long long maximumSumSubarray(int k, const vector<int>& arr) {
        long long sum = 0;
        for (int i = 0; i < k; i++) sum += arr[i];
        long long maxSum = sum;
        for (size_t i = k; i < arr.size(); i++) {
            sum += arr[i] - arr[i - k];
            maxSum = max(maxSum, sum);
        }
        return maxSum;
    }
};""",
        """public class Solution {
    public static long maximumSumSubarray(int k, int[] arr) {
        long sum = 0;
        for (int i = 0; i < k; i++) sum += arr[i];
        long maxSum = sum;
        for (int i = k; i < arr.length; i++) {
            sum += arr[i] - arr[i - k];
            maxSum = Math.max(maxSum, sum);
        }
        return maxSum;
    }
}""",
        """class Solution:
    def maximumSumSubarray(self, k: int, arr: list[int]) -> int:
        s = sum(arr[:k])
        max_s = s
        for i in range(k, len(arr)):
            s += arr[i] - arr[i - k]
            max_s = max(max_s, s)
        return max_s""",
        """function maximumSumSubarray(k: number, arr: number[]): number {
    let s = 0;
    for (let i = 0; i < k; i++) s += arr[i];
    let maxS = s;
    for (let i = k; i < arr.length; i++) {
        s += arr[i] - arr[i - k];
        if (s > maxS) maxS = s;
    }
    return maxS;
}"""
    )
]

# 20218: Max XOR of K size
BATCH3_SOLUTIONS[20218] = [
    make_app("20218-optimal", "1. Optimal Approach (Sliding Window XOR)", "Optimal Approach", "OPTIMAL", "Sliding Window XOR Invariant",
        "Because x ^ x = 0, sliding a window of size k can be done by XORing the new element and XORing the outgoing element.",
        ["1. Compute XOR of first k elements.", "2. Slide window: currXor ^= arr[i] ^ arr[i - k].", "3. Track maxXor = max(maxXor, currXor).", "4. Return maxXor."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxSubarrayXOR(const vector<int>& arr, int k) {
        int currXor = 0;
        for (int i = 0; i < k; i++) currXor ^= arr[i];
        int maxXor = currXor;
        for (size_t i = k; i < arr.size(); i++) {
            currXor ^= arr[i] ^ arr[i - k];
            maxXor = max(maxXor, currXor);
        }
        return maxXor;
    }
};""",
        """public class Solution {
    public static int maxSubarrayXOR(int[] arr, int k) {
        int currXor = 0;
        for (int i = 0; i < k; i++) currXor ^= arr[i];
        int maxXor = currXor;
        for (int i = k; i < arr.length; i++) {
            currXor ^= arr[i] ^ arr[i - k];
            maxXor = Math.max(maxXor, currXor);
        }
        return maxXor;
    }
}""",
        """class Solution:
    def maxSubarrayXOR(self, arr: list[int], k: int) -> int:
        curr = 0
        for x in arr[:k]: curr ^= x
        max_x = curr
        for i in range(k, len(arr)):
            curr ^= arr[i] ^ arr[i - k]
            max_x = max(max_x, curr)
        return max_x""",
        """function maxSubarrayXOR(arr: number[], k: number): number {
    let curr = 0;
    for (let i = 0; i < k; i++) curr ^= arr[i];
    let maxVal = curr;
    for (let i = k; i < arr.length; i++) {
        curr ^= arr[i] ^ arr[i - k];
        if (curr > maxVal) maxVal = curr;
    }
    return maxVal;
}"""
    )
]

# 20219: Distinct In Every Window
BATCH3_SOLUTIONS[20219] = [
    make_app("20219-optimal", "1. Optimal Approach (Hash Map Frequency Window)", "Optimal Approach", "OPTIMAL", "Sliding Window Map Cardinality",
        "Maintain a frequency map of size k window. Add incoming element, decrement and delete outgoing element if count drops to 0.",
        ["1. Populate map for first k elements.", "2. Record map.size() for window 0.", "3. For each step: map[arr[i]]++, decrement map[arr[i-k]] and erase if 0.", "4. Record map.size()."],
        "O(N)", "O(K)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    vector<int> countDistinct(vector<int>& arr, int k) {
        unordered_map<int, int> mp;
        vector<int> res;
        for (int i = 0; i < k; i++) mp[arr[i]]++;
        res.push_back(mp.size());
        for (size_t i = k; i < arr.size(); i++) {
            mp[arr[i]]++;
            int out = arr[i - k];
            if (--mp[out] == 0) mp.erase(out);
            res.push_back(mp.size());
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public ArrayList<Integer> countDistinct(int arr[], int k) {
        Map<Integer, Integer> mp = new HashMap<>();
        ArrayList<Integer> res = new ArrayList<>();
        for (int i = 0; i < k; i++) mp.put(arr[i], mp.getOrDefault(arr[i], 0) + 1);
        res.add(mp.size());
        for (int i = k; i < arr.length; i++) {
            mp.put(arr[i], mp.getOrDefault(arr[i], 0) + 1);
            int out = arr[i - k];
            if (mp.get(out) == 1) mp.remove(out);
            else mp.put(out, mp.get(out) - 1);
            res.add(mp.size());
        }
        return res;
    }
}""",
        """class Solution:
    def countDistinct(self, arr: list[int], k: int) -> list[int]:
        from collections import defaultdict
        mp = defaultdict(int)
        for x in arr[:k]: mp[x] += 1
        res = [len(mp)]
        for i in range(k, len(arr)):
            mp[arr[i]] += 1
            out = arr[i - k]
            mp[out] -= 1
            if mp[out] == 0: del mp[out]
            res.append(len(mp))
        return res""",
        """function countDistinct(arr: number[], k: number): number[] {
    const mp = new Map<number, number>();
    for (let i = 0; i < k; i++) mp.set(arr[i], (mp.get(arr[i]) || 0) + 1);
    const res: number[] = [mp.size];
    for (let i = k; i < arr.length; i++) {
        mp.set(arr[i], (mp.get(arr[i]) || 0) + 1);
        const out = arr[i - k];
        const c = mp.get(out)! - 1;
        if (c === 0) mp.delete(out);
        else mp.set(out, c);
        res.push(mp.size);
    }
    return res;
}"""
    )
]

# 20220: MEX Of Subarrays
BATCH3_SOLUTIONS[20220] = [
    make_app("20220-optimal", "1. Optimal Approach (Sliding Window Min-Excluded Element)", "Optimal Approach", "OPTIMAL", "Ordered Available Values Tracking",
        "Track frequency of elements in window of size k and maintain candidate missing integers.",
        ["1. Maintain frequencies in current window.", "2. Smallest non-negative integer with frequency 0 is the window MEX.", "3. Record MEX for each window."],
        "O(N)", "O(K)",
        """#include <vector>
#include <unordered_map>
#include <set>
using namespace std;
class Solution {
public:
    vector<int> mexOfSubarrays(const vector<int>& arr, int k) {
        unordered_map<int, int> freq;
        set<int> available;
        for (int i = 0; i <= k + 1; i++) available.insert(i);
        vector<int> res;
        for (int i = 0; i < k; i++) {
            freq[arr[i]]++;
            available.erase(arr[i]);
        }
        res.push_back(*available.begin());
        for (size_t i = k; i < arr.size(); i++) {
            freq[arr[i]]++;
            available.erase(arr[i]);
            int out = arr[i - k];
            if (--freq[out] == 0) available.insert(out);
            res.push_back(*available.begin());
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int[] mexOfSubarrays(int[] arr, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        TreeSet<Integer> avail = new TreeSet<>();
        for (int i = 0; i <= k + 1; i++) avail.add(i);
        for (int i = 0; i < k; i++) {
            freq.put(arr[i], freq.getOrDefault(arr[i], 0) + 1);
            avail.remove(arr[i]);
        }
        int[] res = new int[arr.length - k + 1];
        res[0] = avail.first();
        for (int i = k; i < arr.length; i++) {
            freq.put(arr[i], freq.getOrDefault(arr[i], 0) + 1);
            avail.remove(arr[i]);
            int out = arr[i - k];
            if (freq.get(out) == 1) { freq.remove(out); avail.add(out); }
            else freq.put(out, freq.get(out) - 1);
            res[i - k + 1] = avail.first();
        }
        return res;
    }
}""",
        """class Solution:
    def mexOfSubarrays(self, arr: list[int], k: int) -> list[int]:
        from collections import defaultdict
        import heapq
        freq = defaultdict(int)
        for x in arr[:k]: freq[x] += 1
        res = []
        curr_mex = 0
        while freq[curr_mex] > 0: curr_mex += 1
        res.append(curr_mex)
        for i in range(k, len(arr)):
            freq[arr[i]] += 1
            out = arr[i - k]
            freq[out] -= 1
            if freq[out] == 0 and out < curr_mex:
                curr_mex = out
            while freq[curr_mex] > 0:
                curr_mex += 1
            res.append(curr_mex)
        return res""",
        """function mexOfSubarrays(arr: number[], k: number): number[] {
    const freq = new Map<number, number>();
    for (let i = 0; i < k; i++) freq.set(arr[i], (freq.get(arr[i]) || 0) + 1);
    let currMex = 0;
    while ((freq.get(currMex) || 0) > 0) currMex++;
    const res: number[] = [currMex];
    for (let i = k; i < arr.length; i++) {
        freq.set(arr[i], (freq.get(arr[i]) || 0) + 1);
        const out = arr[i - k];
        const rem = freq.get(out)! - 1;
        if (rem === 0) {
            freq.delete(out);
            if (out < currMex) currMex = out;
        } else freq.set(out, rem);
        while ((freq.get(currMex) || 0) > 0) currMex++;
        res.push(currMex);
    }
    return res;
}"""
    )
]

# 20221: Min Swaps to group all 1's
BATCH3_SOLUTIONS[20221] = [
    make_app("20221-optimal", "1. Optimal Approach (Sliding Window of Size Total Ones)", "Optimal Approach", "OPTIMAL", "Maximum Ones in Window",
        "Total number of 1s in array is the window size W. The minimum swaps to group all 1s is W - (maximum 1s in any window of size W).",
        ["1. W = total count of 1s in arr. If W <= 1 return 0.", "2. Count 1s in first window of size W.", "3. Slide window of size W across circular/linear array to find max ones.", "4. Return W - maxOnes."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int minSwaps(vector<int>& arr) {
        int w = 0, n = arr.size();
        for (int x : arr) if (x == 1) w++;
        if (w <= 1) return 0;
        int curr = 0;
        for (int i = 0; i < w; i++) if (arr[i] == 1) curr++;
        int maxOnes = curr;
        for (int i = w; i < n; i++) {
            if (arr[i] == 1) curr++;
            if (arr[i - w] == 1) curr--;
            maxOnes = max(maxOnes, curr);
        }
        return w - maxOnes;
    }
};""",
        """public class Solution {
    public static int minSwaps(int[] arr) {
        int w = 0, n = arr.length;
        for (int x : arr) if (x == 1) w++;
        if (w <= 1) return 0;
        int curr = 0;
        for (int i = 0; i < w; i++) if (arr[i] == 1) curr++;
        int maxOnes = curr;
        for (int i = w; i < n; i++) {
            if (arr[i] == 1) curr++;
            if (arr[i - w] == 1) curr--;
            maxOnes = Math.max(maxOnes, curr);
        }
        return w - maxOnes;
    }
}""",
        """class Solution:
    def minSwaps(self, arr: list[int]) -> int:
        w = arr.count(1)
        if w <= 1: return 0
        curr = arr[:w].count(1)
        max_ones = curr
        for i in range(w, len(arr)):
            curr += (arr[i] == 1) - (arr[i - w] == 1)
            max_ones = max(max_ones, curr)
        return w - max_ones""",
        """function minSwaps(arr: number[]): number {
    const w = arr.filter(x => x === 1).length;
    if (w <= 1) return 0;
    let curr = 0;
    for (let i = 0; i < w; i++) if (arr[i] === 1) curr++;
    let maxOnes = curr;
    for (let i = w; i < arr.length; i++) {
        if (arr[i] === 1) curr++;
        if (arr[i - w] === 1) curr--;
        if (curr > maxOnes) maxOnes = curr;
    }
    return w - maxOnes;
}"""
    )
]

# 20222: First negative in every window
BATCH3_SOLUTIONS[20222] = [
    make_app("20222-optimal", "1. Optimal Approach (Queue of Negative Indices)", "Optimal Approach", "OPTIMAL", "Sliding Window Deque",
        "Maintain a queue of indices of negative numbers. For each window, remove indices outside the window, first negative is front of queue.",
        ["1. For first k elements, push negative indices into deque.", "2. Front of deque gives first negative for window (or 0 if empty).", "3. Slide window: pop out-of-bound index, push incoming index if negative.", "4. Record answer."],
        "O(N)", "O(K)",
        """#include <vector>
#include <deque>
using namespace std;
class Solution {
public:
    vector<long long> printFirstNegativeInteger(long long int arr[], long long int n, long long int k) {
        deque<long long> dq;
        vector<long long> res;
        for (long long i = 0; i < k; i++) if (arr[i] < 0) dq.push_back(i);
        res.push_back(dq.empty() ? 0 : arr[dq.front()]);
        for (long long i = k; i < n; i++) {
            if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
            if (arr[i] < 0) dq.push_back(i);
            res.push_back(dq.empty() ? 0 : arr[dq.front()]);
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public long[] printFirstNegativeInteger(long arr[], int n, int k) {
        Deque<Integer> dq = new LinkedList<>();
        long[] res = new long[n - k + 1];
        for (int i = 0; i < k; i++) if (arr[i] < 0) dq.addLast(i);
        res[0] = dq.isEmpty() ? 0 : arr[dq.peekFirst()];
        for (int i = k; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.removeFirst();
            if (arr[i] < 0) dq.addLast(i);
            res[i - k + 1] = dq.isEmpty() ? 0 : arr[dq.peekFirst()];
        }
        return res;
    }
}""",
        """class Solution:
    def printFirstNegativeInteger(self, arr: list[int], n: int, k: int) -> list[int]:
        from collections import deque
        dq = deque([i for i in range(k) if arr[i] < 0])
        res = [arr[dq[0]] if dq else 0]
        for i in range(k, n):
            if dq and dq[0] <= i - k: dq.popleft()
            if arr[i] < 0: dq.append(i)
            res.append(arr[dq[0]] if dq else 0)
        return res""",
        """function printFirstNegativeInteger(arr: number[], n: number, k: number): number[] {
    const dq: number[] = [];
    for (let i = 0; i < k; i++) if (arr[i] < 0) dq.push(i);
    const res: number[] = [dq.length > 0 ? arr[dq[0]] : 0];
    for (let i = k; i < n; i++) {
        if (dq.length > 0 && dq[0] <= i - k) dq.shift();
        if (arr[i] < 0) dq.push(i);
        res.push(dq.length > 0 ? arr[dq[0]] : 0);
    }
    return res;
}"""
    )
]

# 20223: Chocolate Distribution
BATCH3_SOLUTIONS[20223] = [
    make_app("20223-optimal", "1. Optimal Approach (Sort and Sliding Window of Size M)", "Optimal Approach", "OPTIMAL", "Sort and Minimize Range",
        "Sort the chocolate packets. A contiguous window of size m minimizes the difference between maximum and minimum packets.",
        ["1. If m == 0 or n == 0 return 0.", "2. Sort array ascending.", "3. Slide window of size m: minDiff = min(minDiff, arr[i + m - 1] - arr[i]).", "4. Return minDiff."],
        "O(N log N)", "O(1)",
        """#include <vector>
#include <algorithm>
#include <climits>
using namespace std;
class Solution {
public:
    long long findMinDiff(vector<long long>& arr, long long m) {
        sort(arr.begin(), arr.end());
        long long n = arr.size(), minDiff = LLONG_MAX;
        for (long long i = 0; i + m - 1 < n; i++) {
            minDiff = min(minDiff, arr[i + m - 1] - arr[i]);
        }
        return minDiff;
    }
};""",
        """import java.util.*;
public class Solution {
    public long findMinDiff(ArrayList<Integer> arr, int m) {
        Collections.sort(arr);
        long minDiff = Long.MAX_VALUE;
        for (int i = 0; i + m - 1 < arr.size(); i++) {
            minDiff = Math.min(minDiff, (long)arr.get(i + m - 1) - arr.get(i));
        }
        return minDiff;
    }
}""",
        """class Solution:
    def findMinDiff(self, arr: list[int], m: int) -> int:
        arr.sort()
        return min(arr[i + m - 1] - arr[i] for i in range(len(arr) - m + 1))""",
        """function findMinDiff(arr: number[], m: number): number {
    arr.sort((a, b) => a - b);
    let minDiff = Infinity;
    for (let i = 0; i + m - 1 < arr.length; i++) {
        minDiff = Math.min(minDiff, arr[i + m - 1] - arr[i]);
    }
    return minDiff;
}"""
    )
]

# 20224: Maximize Ones
BATCH3_SOLUTIONS[20224] = [
    make_app("20224-optimal", "1. Optimal Approach (Sliding Window with At Most K Zeroes)", "Optimal Approach", "OPTIMAL", "Variable Window with Zero Allowance",
        "Expand window with right pointer. If count of zeroes exceeds k, shrink window from left until zeroes <= k.",
        ["1. left = 0, zeroes = 0, maxLen = 0.", "2. For right from 0 to n - 1: if arr[right] == 0: zeroes++.", "3. While zeroes > k: if arr[left] == 0: zeroes--; left++.", "4. maxLen = max(maxLen, right - left + 1). Return maxLen."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int longestOnes(vector<int>& nums, int k) {
        int l = 0, zeroes = 0, maxLen = 0;
        for (size_t r = 0; r < nums.size(); r++) {
            if (nums[r] == 0) zeroes++;
            while (zeroes > k) {
                if (nums[l++] == 0) zeroes--;
            }
            maxLen = max(maxLen, (int)(r - l + 1));
        }
        return maxLen;
    }
};""",
        """public class Solution {
    public int longestOnes(int[] nums, int k) {
        int l = 0, zeroes = 0, maxLen = 0;
        for (int r = 0; r < nums.length; r++) {
            if (nums[r] == 0) zeroes++;
            while (zeroes > k) {
                if (nums[l++] == 0) zeroes--;
            }
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def longestOnes(self, nums: list[int], k: int) -> int:
        l = zeroes = max_len = 0
        for r, x in enumerate(nums):
            if x == 0: zeroes += 1
            while zeroes > k:
                if nums[l] == 0: zeroes -= 1
                l += 1
            max_len = max(max_len, r - l + 1)
        return max_len""",
        """function longestOnes(nums: number[], k: number): number {
    let l = 0, zeroes = 0, maxLen = 0;
    for (let r = 0; r < nums.length; r++) {
        if (nums[r] === 0) zeroes++;
        while (zeroes > k) {
            if (nums[l++] === 0) zeroes--;
        }
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

# 20225: Equal substring with cost less than K
BATCH3_SOLUTIONS[20225] = [
    make_app("20225-optimal", "1. Optimal Approach (Sliding Window Cost Accumulation)", "Optimal Approach", "OPTIMAL", "Variable Cost Window",
        "Cost to change s[i] to t[i] is abs(s[i] - t[i]). Use sliding window to find longest substring with sum of costs <= maxCost.",
        ["1. left = 0, currCost = 0, maxLen = 0.", "2. For right from 0 to n - 1: currCost += abs(s[right] - t[right]).", "3. While currCost > maxCost: currCost -= abs(s[left] - t[left]); left++.", "4. maxLen = max(maxLen, right - left + 1)."],
        "O(N)", "O(1)",
        """#include <string>
#include <cmath>
#include <algorithm>
using namespace std;
class Solution {
public:
    int equalSubstring(string s, string t, int maxCost) {
        int l = 0, cost = 0, maxLen = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            cost += abs(s[r] - t[r]);
            while (cost > maxCost) {
                cost -= abs(s[l] - t[l]);
                l++;
            }
            maxLen = max(maxLen, r - l + 1);
        }
        return maxLen;
    }
};""",
        """public class Solution {
    public int equalSubstring(String s, String t, int maxCost) {
        int l = 0, cost = 0, maxLen = 0;
        for (int r = 0; r < s.length(); r++) {
            cost += Math.abs(s.charAt(r) - t.charAt(r));
            while (cost > maxCost) {
                cost -= Math.abs(s.charAt(l) - t.charAt(l));
                l++;
            }
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def equalSubstring(self, s: str, t: str, maxCost: int) -> int:
        l = cost = max_len = 0
        for r in range(len(s)):
            cost += abs(ord(s[r]) - ord(t[r]))
            while cost > maxCost:
                cost -= abs(ord(s[l]) - ord(t[l]))
                l += 1
            max_len = max(max_len, r - l + 1)
        return max_len""",
        """function equalSubstring(s: string, t: string, maxCost: number): number {
    let l = 0, cost = 0, maxLen = 0;
    for (let r = 0; r < s.length; r++) {
        cost += Math.abs(s.charCodeAt(r) - t.charCodeAt(r));
        while (cost > maxCost) {
            cost -= Math.abs(s.charCodeAt(l) - t.charCodeAt(l));
            l++;
        }
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

# 20227: Subarray with given sum
BATCH3_SOLUTIONS[20227] = [
    make_app("20227-optimal", "1. Optimal Approach (Sliding Window Non-Negative Sum)", "Optimal Approach", "OPTIMAL", "Two Pointer Window Contraction",
        "For non-negative numbers, expand right pointer adding arr[right]. If sum > target, shrink left pointer until sum <= target.",
        ["1. l = 0, sum = 0.", "2. For r from 0 to n - 1: sum += arr[r].", "3. While sum > target and l < r: sum -= arr[l++].", "4. If sum == target return {l + 1, r + 1} (1-based); else return {-1}."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> subarraySum(vector<int>& arr, int target) {
        int l = 0, sum = 0, n = arr.size();
        for (int r = 0; r < n; r++) {
            sum += arr[r];
            while (sum > target && l < r) sum -= arr[l++];
            if (sum == target) return {l + 1, r + 1};
        }
        return {-1};
    }
};""",
        """import java.util.*;
public class Solution {
    public static ArrayList<Integer> subarraySum(int[] arr, int target) {
        int l = 0, sum = 0, n = arr.length;
        ArrayList<Integer> res = new ArrayList<>();
        for (int r = 0; r < n; r++) {
            sum += arr[r];
            while (sum > target && l < r) sum -= arr[l++];
            if (sum == target) { res.add(l + 1); res.add(r + 1); return res; }
        }
        res.add(-1);
        return res;
    }
}""",
        """class Solution:
    def subarraySum(self, arr: list[int], target: int) -> list[int]:
        l = s = 0
        for r in range(len(arr)):
            s += arr[r]
            while s > target and l < r:
                s -= arr[l]; l += 1
            if s == target: return [l + 1, r + 1]
        return [-1]""",
        """function subarraySum(arr: number[], target: number): number[] {
    let l = 0, sum = 0;
    for (let r = 0; r < arr.length; r++) {
        sum += arr[r];
        while (sum > target && l < r) sum -= arr[l++];
        if (sum === target) return [l + 1, r + 1];
    }
    return [-1];
}"""
    )
]

# 20230: Minimum Window Substring
BATCH3_SOLUTIONS[20230] = [
    make_app("20230-optimal", "1. Optimal Approach (Sliding Window with Frequency Match)", "Optimal Approach", "OPTIMAL", "Variable Window Character Satisfaction",
        "Track required character counts in t. Expand window with right pointer until all characters matched, then contract from left to find minimal valid length.",
        ["1. Build target character map of t.", "2. Expand right: if matched char satisfies target frequency, increment matched.", "3. While matched == required: update min window, contract from left.", "4. Return min substring."],
        "O(N + M)", "O(1)",
        """#include <string>
#include <vector>
#include <climits>
using namespace std;
class Solution {
public:
    string minWindow(string s, string t) {
        vector<int> target(128, 0), window(128, 0);
        for (char c : t) target[c]++;
        int required = 0;
        for (int count : target) if (count > 0) required++;
        int l = 0, matched = 0, minLen = INT_MAX, start = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            char c = s[r];
            window[c]++;
            if (target[c] > 0 && window[c] == target[c]) matched++;
            while (matched == required) {
                if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }
                char leftChar = s[l];
                window[leftChar]--;
                if (target[leftChar] > 0 && window[leftChar] < target[leftChar]) matched--;
                l++;
            }
        }
        return minLen == INT_MAX ? "" : s.substr(start, minLen);
    }
};""",
        """public class Solution {
    public String minWindow(String s, String t) {
        int[] target = new int[128], window = new int[128];
        for (char c : t.toCharArray()) target[c]++;
        int required = 0;
        for (int c : target) if (c > 0) required++;
        int l = 0, matched = 0, minLen = Integer.MAX_VALUE, start = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            window[c]++;
            if (target[c] > 0 && window[c] == target[c]) matched++;
            while (matched == required) {
                if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }
                char left = s.charAt(l);
                window[left]--;
                if (target[left] > 0 && window[left] < target[left]) matched--;
                l++;
            }
        }
        return minLen == Integer.MAX_VALUE ? "" : s.substring(start, start + minLen);
    }
}""",
        """class Solution:
    def minWindow(self, s: str, t: str) -> str:
        from collections import Counter
        target = Counter(t)
        required = len(target)
        window = Counter()
        l = matched = 0
        min_len = float('inf')
        res = ""
        for r, c in enumerate(s):
            window[c] += 1
            if c in target and window[c] == target[c]: matched += 1
            while matched == required:
                if r - l + 1 < min_len:
                    min_len = r - l + 1
                    res = s[l:r+1]
                left = s[l]
                window[left] -= 1
                if left in target and window[left] < target[left]: matched -= 1
                l += 1
        return res""",
        """function minWindow(s: string, t: string): string {
    const target = new Map<string, number>();
    for (const c of t) target.set(c, (target.get(c) || 0) + 1);
    const required = target.size;
    const window = new Map<string, number>();
    let l = 0, matched = 0, minLen = Infinity, start = 0;
    for (let r = 0; r < s.length; r++) {
        const c = s[r];
        window.set(c, (window.get(c) || 0) + 1);
        if (target.has(c) && window.get(c) === target.get(c)) matched++;
        while (matched === required) {
            if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }
            const leftChar = s[l];
            window.set(leftChar, window.get(leftChar)! - 1);
            if (target.has(leftChar) && window.get(leftChar)! < target.get(leftChar)!) matched--;
            l++;
        }
    }
    return minLen === Infinity ? '' : s.substring(start, start + minLen);
}"""
    )
]

# 20231: Smallest containing 0, 1 and 2
BATCH3_SOLUTIONS[20231] = [
    make_app("20231-optimal", "1. Optimal Approach (Last Seen Indices Tracking)", "Optimal Approach", "OPTIMAL", "Last Occurrence Window",
        "Track the last seen index of '0', '1', and '2'. Whenever all three have been seen, min substring length is max(idx) - min(idx) + 1.",
        ["1. last0 = -1, last1 = -1, last2 = -1, minLen = infinity.", "2. Traverse s: update last seen index of s[i].", "3. If all seen: minLen = min(minLen, max(last0, last1, last2) - min(last0, last1, last2) + 1).", "4. Return minLen."],
        "O(N)", "O(1)",
        """#include <string>
#include <algorithm>
#include <climits>
using namespace std;
class Solution {
public:
    int smallestSubstring(string S) {
        int last0 = -1, last1 = -1, last2 = -1, minLen = INT_MAX;
        for (int i = 0; i < (int)S.size(); i++) {
            if (S[i] == '0') last0 = i;
            else if (S[i] == '1') last1 = i;
            else if (S[i] == '2') last2 = i;
            if (last0 != -1 && last1 != -1 && last2 != -1) {
                int mn = min({last0, last1, last2});
                int mx = max({last0, last1, last2});
                minLen = min(minLen, mx - mn + 1);
            }
        }
        return minLen == INT_MAX ? -1 : minLen;
    }
};""",
        """public class Solution {
    public int smallestSubstring(String S) {
        int last0 = -1, last1 = -1, last2 = -1, minLen = Integer.MAX_VALUE;
        for (int i = 0; i < S.length(); i++) {
            char c = S.charAt(i);
            if (c == '0') last0 = i;
            else if (c == '1') last1 = i;
            else if (c == '2') last2 = i;
            if (last0 != -1 && last1 != -1 && last2 != -1) {
                int mn = Math.min(last0, Math.min(last1, last2));
                int mx = Math.max(last0, Math.max(last1, last2));
                minLen = Math.min(minLen, mx - mn + 1);
            }
        }
        return minLen == Integer.MAX_VALUE ? -1 : minLen;
    }
}""",
        """class Solution:
    def smallestSubstring(self, S: str) -> int:
        l0 = l1 = l2 = -1
        min_len = float('inf')
        for i, c in enumerate(S):
            if c == '0': l0 = i
            elif c == '1': l1 = i
            elif c == '2': l2 = i
            if l0 != -1 and l1 != -1 and l2 != -1:
                min_len = min(min_len, max(l0, l1, l2) - min(l0, l1, l2) + 1)
        return -1 if min_len == float('inf') else min_len""",
        """function smallestSubstring(S: string): number {
    let l0 = -1, l1 = -1, l2 = -1, minLen = Infinity;
    for (let i = 0; i < S.length; i++) {
        if (S[i] === '0') l0 = i;
        else if (S[i] === '1') l1 = i;
        else if (S[i] === '2') l2 = i;
        if (l0 !== -1 && l1 !== -1 && l2 !== -1) {
            const mn = Math.min(l0, l1, l2);
            const mx = Math.max(l0, l1, l2);
            minLen = Math.min(minLen, mx - mn + 1);
        }
    }
    return minLen === Infinity ? -1 : minLen;
}"""
    )
]

# 20232: Subarrays with k odds
BATCH3_SOLUTIONS[20232] = [
    make_app("20232-optimal", "1. Optimal Approach (atMost(k) - atMost(k - 1))", "Optimal Approach", "OPTIMAL", "Exact K Difference Technique",
        "Number of subarrays with exactly k odd numbers is countAtMost(k) - countAtMost(k - 1).",
        ["1. Helper atMost(limit): count subarrays with <= limit odds using sliding window.", "2. Return atMost(k) - atMost(k - 1)."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
    int atMost(const vector<int>& nums, int k) {
        if (k < 0) return 0;
        int l = 0, odds = 0, count = 0;
        for (int r = 0; r < (int)nums.size(); r++) {
            if (nums[r] % 2 != 0) odds++;
            while (odds > k) {
                if (nums[l++] % 2 != 0) odds--;
            }
            count += (r - l + 1);
        }
        return count;
    }
public:
    int numberOfSubarrays(vector<int>& nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }
};""",
        """public class Solution {
    private int atMost(int[] nums, int k) {
        if (k < 0) return 0;
        int l = 0, odds = 0, count = 0;
        for (int r = 0; r < nums.length; r++) {
            if (nums[r] % 2 != 0) odds++;
            while (odds > k) {
                if (nums[l++] % 2 != 0) odds--;
            }
            count += (r - l + 1);
        }
        return count;
    }
    public int numberOfSubarrays(int[] nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }
}""",
        """class Solution:
    def numberOfSubarrays(self, nums: list[int], k: int) -> int:
        def at_most(limit):
            if limit < 0: return 0
            l = odds = count = 0
            for r, x in enumerate(nums):
                if x % 2 != 0: odds += 1
                while odds > limit:
                    if nums[l] % 2 != 0: odds -= 1
                    l += 1
                count += r - l + 1
            return count
        return at_most(k) - at_most(k - 1)""",
        """function numberOfSubarrays(nums: number[], k: number): number {
    const atMost = (limit: number) => {
        if (limit < 0) return 0;
        let l = 0, odds = 0, count = 0;
        for (let r = 0; r < nums.length; r++) {
            if (nums[r] % 2 !== 0) odds++;
            while (odds > limit) {
                if (nums[l++] % 2 !== 0) odds--;
            }
            count += r - l + 1;
        }
        return count;
    };
    return atMost(k) - atMost(k - 1);
}"""
    )
]

# 20233: Subarrays Less Than K
BATCH3_SOLUTIONS[20233] = [
    make_app("20233-optimal", "1. Optimal Approach (Sliding Window Product / Sum)", "Optimal Approach", "OPTIMAL", "Expanding Window Monotonicity",
        "Maintain product of elements in sliding window. When product >= k, divide by arr[left]. Each valid window adds right - left + 1 subarrays.",
        ["1. If k <= 1 return 0.", "2. prod = 1, l = 0, count = 0.", "3. For r from 0 to n - 1: prod *= arr[r]; while prod >= k: prod /= arr[l++].", "4. count += (r - l + 1). Return count."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int numSubarrayProductLessThanK(vector<int>& nums, int k) {
        if (k <= 1) return 0;
        long long prod = 1;
        int l = 0, count = 0;
        for (size_t r = 0; r < nums.size(); r++) {
            prod *= nums[r];
            while (prod >= k) prod /= nums[l++];
            count += (r - l + 1);
        }
        return count;
    }
};""",
        """public class Solution {
    public int numSubarrayProductLessThanK(int[] nums, int k) {
        if (k <= 1) return 0;
        long prod = 1;
        int l = 0, count = 0;
        for (int r = 0; r < nums.length; r++) {
            prod *= nums[r];
            while (prod >= k) prod /= nums[l++];
            count += (r - l + 1);
        }
        return count;
    }
}""",
        """class Solution:
    def numSubarrayProductLessThanK(self, nums: list[int], k: int) -> int:
        if k <= 1: return 0
        prod = 1; l = count = 0
        for r, x in enumerate(nums):
            prod *= x
            while prod >= k:
                prod //= nums[l]; l += 1
            count += r - l + 1
        return count""",
        """function numSubarrayProductLessThanK(nums: number[], k: number): number {
    if (k <= 1) return 0;
    let prod = 1, l = 0, count = 0;
    for (let r = 0; r < nums.length; r++) {
        prod *= nums[r];
        while (prod >= k) prod /= nums[l++];
        count += r - l + 1;
    }
    return count;
}"""
    )
]

# 20234: Substrings with all vowels
BATCH3_SOLUTIONS[20234] = [
    make_app("20234-optimal", "1. Optimal Approach (Vowel Frequency & Last Seen Tracking)", "Optimal Approach", "OPTIMAL", "All Vowels Occurrence Window",
        "Track the last seen position of each vowel 'a', 'e', 'i', 'o', 'u'. When all 5 are present, count substrings.",
        ["1. Split into vowel-only blocks.", "2. In each block, count substrings containing all 5 vowels using sliding window.", "3. Return total count."],
        "O(N)", "O(1)",
        """#include <string>
#include <unordered_map>
using namespace std;
class Solution {
    bool isVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }
public:
    long long countVowelSubstrings(string word) {
        long long ans = 0;
        int n = word.size();
        for (int i = 0; i < n; i++) {
            unordered_map<char, int> mp;
            for (int j = i; j < n; j++) {
                if (!isVowel(word[j])) break;
                mp[word[j]]++;
                if (mp.size() == 5) ans++;
            }
        }
        return ans;
    }
};""",
        """import java.util.*;
public class Solution {
    private static boolean isVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }
    public static int countVowelSubstrings(String word) {
        int ans = 0, n = word.length();
        for (int i = 0; i < n; i++) {
            Set<Character> set = new HashSet<>();
            for (int j = i; j < n; j++) {
                if (!isVowel(word.charAt(j))) break;
                set.add(word.charAt(j));
                if (set.size() == 5) ans++;
            }
        }
        return ans;
    }
}""",
        """class Solution:
    def countVowelSubstrings(self, word: str) -> int:
        vowels = set("aeiou")
        ans = 0
        n = len(word)
        for i in range(n):
            seen = set()
            for j in range(i, n):
                if word[j] not in vowels: break
                seen.add(word[j])
                if len(seen) == 5: ans += 1
        return ans""",
        """function countVowelSubstrings(word: string): number {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
    let ans = 0, n = word.length;
    for (let i = 0; i < n; i++) {
        const seen = new Set<string>();
        for (let j = i; j < n; j++) {
            if (!vowels.has(word[j])) break;
            seen.add(word[j]);
            if (seen.size === 5) ans++;
        }
    }
    return ans;
}"""
    )
]

# 20235: Number of Subarrays having sum less than K
BATCH3_SOLUTIONS[20235] = [
    make_app("20235-optimal", "1. Optimal Approach (Two Pointer Sum Expansion)", "Optimal Approach", "OPTIMAL", "Linear Window Subarray Count",
        "Add arr[right]. If sum >= k, shrink left until sum < k. Then right - left + 1 valid subarrays end at index right.",
        ["1. l = 0, sum = 0, count = 0.", "2. For r from 0 to n - 1: sum += arr[r]; while sum >= k and l <= r: sum -= arr[l++].", "3. count += (r - l + 1).", "4. Return count."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    long long countSubarray(int n, vector<int>& arr, long long k) {
        long long sum = 0, count = 0;
        int l = 0;
        for (int r = 0; r < n; r++) {
            sum += arr[r];
            while (sum >= k && l <= r) sum -= arr[l++];
            count += (r - l + 1);
        }
        return count;
    }
};""",
        """public class Solution {
    public static long countSubarray(int n, int[] arr, long k) {
        long sum = 0, count = 0;
        int l = 0;
        for (int r = 0; r < n; r++) {
            sum += arr[r];
            while (sum >= k && l <= r) sum -= arr[l++];
            count += (r - l + 1);
        }
        return count;
    }
}""",
        """class Solution:
    def countSubarray(self, n: int, arr: list[int], k: int) -> int:
        s = l = count = 0
        for r, x in enumerate(arr):
            s += x
            while s >= k and l <= r:
                s -= arr[l]; l += 1
            count += r - l + 1
        return count""",
        """function countSubarray(n: number, arr: number[], k: number): number {
    let sum = 0, count = 0, l = 0;
    for (let r = 0; r < n; r++) {
        sum += arr[r];
        while (sum >= k && l <= r) sum -= arr[l++];
        count += r - l + 1;
    }
    return count;
}"""
    )
]

# 20236: Count Subarrays with K Equal Value Pairs
BATCH3_SOLUTIONS[20236] = [
    make_app("20236-optimal", "1. Optimal Approach (Sliding Window Pair Matching)", "Optimal Approach", "OPTIMAL", "Running Frequency Pair Count",
        "Maintain pairs of identical elements in current window: when adding an element with frequency f, it creates f new pairs. Shrink when pairs >= k.",
        ["1. Expand right, update frequency and pairs.", "2. Shrink left while pairs >= k.", "3. Accumulate answer."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    long long countSubarrays(vector<int>& nums, int k) {
        unordered_map<int, int> freq;
        long long pairs = 0, ans = 0;
        int l = 0;
        for (int r = 0; r < (int)nums.size(); r++) {
            pairs += freq[nums[r]]++;
            while (pairs >= k) {
                ans += (nums.size() - r);
                pairs -= --freq[nums[l++]];
            }
        }
        return ans;
    }
};""",
        """import java.util.*;
public class Solution {
    public long countSubarrays(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        long pairs = 0, ans = 0;
        int l = 0;
        for (int r = 0; r < nums.length; r++) {
            int count = freq.getOrDefault(nums[r], 0);
            pairs += count;
            freq.put(nums[r], count + 1);
            while (pairs >= k) {
                ans += (nums.length - r);
                int lCount = freq.get(nums[l]);
                pairs -= (lCount - 1);
                freq.put(nums[l], lCount - 1);
                l++;
            }
        }
        return ans;
    }
}""",
        """class Solution:
    def countSubarrays(self, nums: list[int], k: int) -> int:
        from collections import defaultdict
        freq = defaultdict(int)
        pairs = ans = l = 0
        n = len(nums)
        for r, x in enumerate(nums):
            pairs += freq[x]
            freq[x] += 1
            while pairs >= k:
                ans += n - r
                freq[nums[l]] -= 1
                pairs -= freq[nums[l]]
                l += 1
        return ans""",
        """function countSubarrays(nums: number[], k: number): number {
    const freq = new Map<number, number>();
    let pairs = 0, ans = 0, l = 0, n = nums.length;
    for (let r = 0; r < n; r++) {
        const c = freq.get(nums[r]) || 0;
        pairs += c;
        freq.set(nums[r], c + 1);
        while (pairs >= k) {
            ans += n - r;
            const lc = freq.get(nums[l])! - 1;
            pairs -= lc;
            freq.set(nums[l], lc);
            l++;
        }
    }
    return ans;
}"""
    )
]

# 20237: Longest substring with distinct
BATCH3_SOLUTIONS[20237] = [
    make_app("20237-optimal", "1. Optimal Approach (Hash Map Last Seen Index)", "Optimal Approach", "OPTIMAL", "Jump Left Pointer to Duplicate",
        "Store the last seen index of each character. When duplicate encountered at r, update left = max(left, lastSeen[c] + 1).",
        ["1. lastSeen array initialized to -1.", "2. l = 0, maxLen = 0.", "3. For r from 0 to n - 1: if lastSeen[s[r]] >= l: l = lastSeen[s[r]] + 1; lastSeen[s[r]] = r.", "4. maxLen = max(maxLen, r - l + 1). Return maxLen."],
        "O(N)", "O(1)",
        """#include <string>
#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> lastSeen(256, -1);
        int l = 0, maxLen = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            if (lastSeen[(unsigned char)s[r]] >= l) {
                l = lastSeen[(unsigned char)s[r]] + 1;
            }
            lastSeen[(unsigned char)s[r]] = r;
            maxLen = max(maxLen, r - l + 1);
        }
        return maxLen;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] lastSeen = new int[256];
        Arrays.fill(lastSeen, -1);
        int l = 0, maxLen = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (lastSeen[c] >= l) l = lastSeen[c] + 1;
            lastSeen[c] = r;
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}
        l = max_len = 0
        for r, c in enumerate(s):
            if c in last_seen and last_seen[c] >= l:
                l = last_seen[c] + 1
            last_seen[c] = r
            max_len = max(max_len, r - l + 1)
        return max_len""",
        """function lengthOfLongestSubstring(s: string): number {
    const lastSeen = new Map<string, number>();
    let l = 0, maxLen = 0;
    for (let r = 0; r < s.length; r++) {
        const c = s[r];
        if (lastSeen.has(c) && lastSeen.get(c)! >= l) {
            l = lastSeen.get(c)! + 1;
        }
        lastSeen.set(c, r);
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

# 20238: Substring character replacement
BATCH3_SOLUTIONS[20238] = [
    make_app("20238-optimal", "1. Optimal Approach (Sliding Window Max Frequency)", "Optimal Approach", "OPTIMAL", "Max Repeat Frequency Window",
        "A window of length L is valid if L - maxFrequency <= k. Maintain maxFrequency in current window.",
        ["1. l = 0, maxFreq = 0, maxLen = 0.", "2. For r from 0 to n - 1: freq[s[r]]++; maxFreq = max(maxFreq, freq[s[r]]).", "3. If (r - l + 1) - maxFreq > k: freq[s[l++]]--;", "4. maxLen = max(maxLen, r - l + 1). Return maxLen."],
        "O(N)", "O(1)",
        """#include <string>
#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int characterReplacement(string s, int k) {
        vector<int> count(26, 0);
        int maxCount = 0, l = 0, maxLen = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            maxCount = max(maxCount, ++count[s[r] - 'A']);
            while ((r - l + 1) - maxCount > k) {
                count[s[l++] - 'A']--;
            }
            maxLen = max(maxLen, r - l + 1);
        }
        return maxLen;
    }
};""",
        """public class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];
        int maxCount = 0, l = 0, maxLen = 0;
        for (int r = 0; r < s.length(); r++) {
            maxCount = Math.max(maxCount, ++count[s.charAt(r) - 'A']);
            while ((r - l + 1) - maxCount > k) {
                count[s.charAt(l++) - 'A']--;
            }
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        from collections import defaultdict
        count = defaultdict(int)
        max_c = l = max_len = 0
        for r, c in enumerate(s):
            count[c] += 1
            max_c = max(max_c, count[c])
            while (r - l + 1) - max_c > k:
                count[s[l]] -= 1
                l += 1
            max_len = max(max_len, r - l + 1)
        return max_len""",
        """function characterReplacement(s: string, k: number): number {
    const count = new Array(26).fill(0);
    let maxCount = 0, l = 0, maxLen = 0;
    for (let r = 0; r < s.length; r++) {
        const idx = s.charCodeAt(r) - 65;
        count[idx]++;
        maxCount = Math.max(maxCount, count[idx]);
        while ((r - l + 1) - maxCount > k) {
            count[s.charCodeAt(l++) - 65]--;
        }
        maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

# 20239: Longest Substring with K Uniques
BATCH3_SOLUTIONS[20239] = [
    make_app("20239-optimal", "1. Optimal Approach (Hash Map Unique Cardinality)", "Optimal Approach", "OPTIMAL", "K Distinct Character Window",
        "Expand window with r. Shrink with l when distinct characters exceed k. Update maxLen when distinct == k.",
        ["1. l = 0, maxLen = -1, map = empty.", "2. For r from 0 to n - 1: map[s[r]]++.", "3. While map.size() > k: if (--map[s[l]] == 0) map.erase(s[l]); l++.", "4. If map.size() == k: maxLen = max(maxLen, r - l + 1). Return maxLen."],
        "O(N)", "O(1)",
        """#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int longestKSubstr(string s, int k) {
        unordered_map<char, int> mp;
        int l = 0, maxLen = -1;
        for (int r = 0; r < (int)s.size(); r++) {
            mp[s[r]]++;
            while ((int)mp.size() > k) {
                if (--mp[s[l]] == 0) mp.erase(s[l]);
                l++;
            }
            if ((int)mp.size() == k) maxLen = max(maxLen, r - l + 1);
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int longestKSubstr(String s, int k) {
        Map<Character, Integer> mp = new HashMap<>();
        int l = 0, maxLen = -1;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            mp.put(c, mp.getOrDefault(c, 0) + 1);
            while (mp.size() > k) {
                char left = s.charAt(l++);
                if (mp.get(left) == 1) mp.remove(left);
                else mp.put(left, mp.get(left) - 1);
            }
            if (mp.size() == k) maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def longestKSubstr(self, s: str, k: int) -> int:
        from collections import defaultdict
        mp = defaultdict(int)
        l = 0; max_len = -1
        for r, c in enumerate(s):
            mp[c] += 1
            while len(mp) > k:
                mp[s[l]] -= 1
                if mp[s[l]] == 0: del mp[s[l]]
                l += 1
            if len(mp) == k: max_len = max(max_len, r - l + 1)
        return max_len""",
        """function longestKSubstr(s: string, k: number): number {
    const mp = new Map<string, number>();
    let l = 0, maxLen = -1;
    for (let r = 0; r < s.length; r++) {
        mp.set(s[r], (mp.get(s[r]) || 0) + 1);
        while (mp.size > k) {
            const out = s[l++];
            const count = mp.get(out)! - 1;
            if (count === 0) mp.delete(out);
            else mp.set(out, count);
        }
        if (mp.size === k) maxLen = Math.max(maxLen, r - l + 1);
    }
    return maxLen;
}"""
    )
]

# 20240: Substrings with k distinct
BATCH3_SOLUTIONS[20240] = [
    make_app("20240-optimal", "1. Optimal Approach (atMost(k) - atMost(k - 1))", "Optimal Approach", "OPTIMAL", "Exact Distinct Substring Counting",
        "Exact k distinct substrings = countAtMost(k) - countAtMost(k - 1).",
        ["1. Helper atMost(k): sliding window counting substrings with at most k distinct characters.", "2. Return atMost(k) - atMost(k - 1)."],
        "O(N)", "O(1)",
        """#include <string>
#include <vector>
using namespace std;
class Solution {
    long long atMost(const string& s, int k) {
        if (k <= 0) return 0;
        vector<int> freq(26, 0);
        int l = 0, distinct = 0;
        long long count = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            if (freq[s[r] - 'a']++ == 0) distinct++;
            while (distinct > k) {
                if (--freq[s[l++] - 'a'] == 0) distinct--;
            }
            count += (r - l + 1);
        }
        return count;
    }
public:
    long long countSubstr(string s, int k) {
        return atMost(s, k) - atMost(s, k - 1);
    }
};""",
        """public class Solution {
    private static long atMost(String s, int k) {
        if (k <= 0) return 0;
        int[] freq = new int[26];
        int l = 0, distinct = 0;
        long count = 0;
        for (int r = 0; r < s.length(); r++) {
            if (freq[s.charAt(r) - 'a']++ == 0) distinct++;
            while (distinct > k) {
                if (--freq[s.charAt(l++) - 'a'] == 0) distinct--;
            }
            count += (r - l + 1);
        }
        return count;
    }
    public static long countSubstr(String s, int k) {
        return atMost(s, k) - atMost(s, k - 1);
    }
}""",
        """class Solution:
    def countSubstr(self, s: str, k: int) -> int:
        def at_most(limit):
            if limit <= 0: return 0
            from collections import defaultdict
            freq = defaultdict(int)
            l = count = 0
            for r, c in enumerate(s):
                freq[c] += 1
                while len(freq) > limit:
                    freq[s[l]] -= 1
                    if freq[s[l]] == 0: del freq[s[l]]
                    l += 1
                count += r - l + 1
            return count
        return at_most(k) - at_most(k - 1)""",
        """function countSubstr(s: string, k: number): number {
    const atMost = (limit: number) => {
        if (limit <= 0) return 0;
        const freq = new Array(26).fill(0);
        let l = 0, distinct = 0, count = 0;
        for (let r = 0; r < s.length; r++) {
            const idx = s.charCodeAt(r) - 97;
            if (freq[idx]++ === 0) distinct++;
            while (distinct > limit) {
                if (--freq[s.charCodeAt(l++) - 97] === 0) distinct--;
            }
            count += r - l + 1;
        }
        return count;
    };
    return atMost(k) - atMost(k - 1);
}"""
    )
]

# 20241: Smallest with all characters
BATCH3_SOLUTIONS[20241] = [
    make_app("20241-optimal", "1. Optimal Approach (Sliding Window Covering Pattern)", "Optimal Approach", "OPTIMAL", "Covering Window Search",
        "Find smallest substring in s containing all characters of pattern p. Shrink from left whenever all characters are matched.",
        ["1. Build frequency map of p.", "2. Expand r, match characters.", "3. Contract l while valid, record min length window.", "4. Return result."],
        "O(N)", "O(1)",
        """#include <string>
#include <vector>
#include <climits>
using namespace std;
class Solution {
public:
    string smallestWindow(string s, string p) {
        vector<int> pat(256, 0), win(256, 0);
        for (char c : p) pat[(unsigned char)c]++;
        int count = 0, required = 0;
        for (int x : pat) if (x > 0) required++;
        int l = 0, minLen = INT_MAX, start = -1;
        for (int r = 0; r < (int)s.size(); r++) {
            char c = s[r];
            win[(unsigned char)c]++;
            if (pat[(unsigned char)c] > 0 && win[(unsigned char)c] == pat[(unsigned char)c]) count++;
            while (count == required) {
                if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }
                char lc = s[l];
                win[(unsigned char)lc]--;
                if (pat[(unsigned char)lc] > 0 && win[(unsigned char)lc] < pat[(unsigned char)lc]) count--;
                l++;
            }
        }
        return start == -1 ? "-1" : s.substr(start, minLen);
    }
};""",
        """public class Solution {
    public static String smallestWindow(String s, String p) {
        int[] pat = new int[256], win = new int[256];
        for (char c : p.toCharArray()) pat[c]++;
        int count = 0, required = 0;
        for (int x : pat) if (x > 0) required++;
        int l = 0, minLen = Integer.MAX_VALUE, start = -1;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            win[c]++;
            if (pat[c] > 0 && win[c] == pat[c]) count++;
            while (count == required) {
                if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }
                char lc = s.charAt(l);
                win[lc]--;
                if (pat[lc] > 0 && win[lc] < pat[lc]) count--;
                l++;
            }
        }
        return start == -1 ? "-1" : s.substring(start, start + minLen);
    }
}""",
        """class Solution:
    def smallestWindow(self, s: str, p: str) -> str:
        from collections import Counter
        target = Counter(p)
        required = len(target)
        win = Counter()
        l = count = 0; min_len = float('inf'); res = "-1"
        for r, c in enumerate(s):
            win[c] += 1
            if c in target and win[c] == target[c]: count += 1
            while count == required:
                if r - l + 1 < min_len:
                    min_len = r - l + 1
                    res = s[l:r+1]
                lc = s[l]
                win[lc] -= 1
                if lc in target and win[lc] < target[lc]: count -= 1
                l += 1
        return res""",
        """function smallestWindow(s: string, p: string): string {
    const pat = new Map<string, number>();
    for (const c of p) pat.set(c, (pat.get(c) || 0) + 1);
    const required = pat.size, win = new Map<string, number>();
    let l = 0, count = 0, minLen = Infinity, start = -1;
    for (let r = 0; r < s.length; r++) {
        const c = s[r];
        win.set(c, (win.get(c) || 0) + 1);
        if (pat.has(c) && win.get(c) === pat.get(c)) count++;
        while (count === required) {
            if (r - l + 1 < minLen) { minLen = r - l + 1; start = l; }
            const lc = s[l];
            win.set(lc, win.get(lc)! - 1);
            if (pat.has(lc) && win.get(lc)! < pat.get(lc)!) count--;
            l++;
        }
    }
    return start === -1 ? '-1' : s.substring(start, start + minLen);
}"""
    )
]

# 20242: Smallest distinct
BATCH3_SOLUTIONS[20242] = [
    make_app("20242-optimal", "1. Optimal Approach (Sliding Window Distinct Shrinking)", "Optimal Approach", "OPTIMAL", "Self Distinct Covering",
        "Total distinct characters in s is K = set(s).size. Find smallest window having K distinct characters.",
        ["1. k = set(s).size().", "2. Expand r, increment character frequencies in map.", "3. While map.size() == k: minLen = min(minLen, r - l + 1); shrink left.", "4. Return minLen."],
        "O(N)", "O(K)",
        """#include <string>
#include <unordered_set>
#include <unordered_map>
#include <algorithm>
#include <climits>
using namespace std;
class Solution {
public:
    int findSubString(string str) {
        unordered_set<char> distinct(str.begin(), str.end());
        int k = distinct.size(), n = str.size();
        unordered_map<char, int> mp;
        int l = 0, minLen = INT_MAX;
        for (int r = 0; r < n; r++) {
            mp[str[r]]++;
            while ((int)mp.size() == k) {
                minLen = min(minLen, r - l + 1);
                if (--mp[str[l]] == 0) mp.erase(str[l]);
                l++;
            }
        }
        return minLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int findSubString(String str) {
        Set<Character> set = new HashSet<>();
        for (char c : str.toCharArray()) set.add(c);
        int k = set.size(), l = 0, minLen = Integer.MAX_VALUE;
        Map<Character, Integer> mp = new HashMap<>();
        for (int r = 0; r < str.length(); r++) {
            char c = str.charAt(r);
            mp.put(c, mp.getOrDefault(c, 0) + 1);
            while (mp.size() == k) {
                minLen = Math.min(minLen, r - l + 1);
                char left = str.charAt(l++);
                if (mp.get(left) == 1) mp.remove(left);
                else mp.put(left, mp.get(left) - 1);
            }
        }
        return minLen;
    }
}""",
        """class Solution:
    def findSubString(self, str: str) -> int:
        k = len(set(str))
        from collections import defaultdict
        mp = defaultdict(int)
        l = 0; min_len = float('inf')
        for r, c in enumerate(str):
            mp[c] += 1
            while len(mp) == k:
                min_len = min(min_len, r - l + 1)
                mp[str[l]] -= 1
                if mp[str[l]] == 0: del mp[str[l]]
                l += 1
        return min_len""",
        """function findSubString(str: string): number {
    const k = new Set(str).size;
    const mp = new Map<string, number>();
    let l = 0, minLen = Infinity;
    for (let r = 0; r < str.length; r++) {
        mp.set(str[r], (mp.get(str[r]) || 0) + 1);
        while (mp.size === k) {
            minLen = Math.min(minLen, r - l + 1);
            const lc = str[l++];
            const count = mp.get(lc)! - 1;
            if (count === 0) mp.delete(lc);
            else mp.set(lc, count);
        }
    }
    return minLen;
}"""
    )
]

# 20243: Count Anagrams
BATCH3_SOLUTIONS[20243] = [
    make_app("20243-optimal", "1. Optimal Approach (Sliding Window Frequency Equality)", "Optimal Approach", "OPTIMAL", "Fixed Window Anagram Matches",
        "Window size is pat.length(). Compare rolling character frequency of window with pattern frequency in O(1).",
        ["1. Build frequency of pat.", "2. Build frequency of first pat.length() in txt.", "3. If equal, count++.", "4. Slide window: add incoming, remove outgoing, check equality."],
        "O(N)", "O(1)",
        """#include <string>
#include <vector>
using namespace std;
class Solution {
public:
    int search(string pat, string txt) {
        int k = pat.size(), n = txt.size();
        if (k > n) return 0;
        vector<int> patF(26, 0), winF(26, 0);
        for (int i = 0; i < k; i++) {
            patF[pat[i] - 'a']++;
            winF[txt[i] - 'a']++;
        }
        int count = (patF == winF) ? 1 : 0;
        for (int i = k; i < n; i++) {
            winF[txt[i] - 'a']++;
            winF[txt[i - k] - 'a']--;
            if (winF == patF) count++;
        }
        return count;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int search(String pat, String txt) {
        int k = pat.length(), n = txt.length();
        if (k > n) return 0;
        int[] patF = new int[26], winF = new int[26];
        for (int i = 0; i < k; i++) {
            patF[pat.charAt(i) - 'a']++;
            winF[txt.charAt(i) - 'a']++;
        }
        int count = Arrays.equals(patF, winF) ? 1 : 0;
        for (int i = k; i < n; i++) {
            winF[txt.charAt(i) - 'a']++;
            winF[txt.charAt(i - k) - 'a']--;
            if (Arrays.equals(winF, patF)) count++;
        }
        return count;
    }
}""",
        """class Solution:
    def search(self, pat: str, txt: str) -> int:
        from collections import Counter
        k, n = len(pat), len(txt)
        if k > n: return 0
        pF = Counter(pat)
        wF = Counter(txt[:k])
        count = 1 if pF == wF else 0
        for i in range(k, n):
            wF[txt[i]] += 1
            wF[txt[i - k]] -= 1
            if wF[txt[i - k]] == 0: del wF[txt[i - k]]
            if wF == pF: count += 1
        return count""",
        """function search(pat: string, txt: string): number {
    const k = pat.length, n = txt.length;
    if (k > n) return 0;
    const patF = new Array(26).fill(0), winF = new Array(26).fill(0);
    for (let i = 0; i < k; i++) {
        patF[pat.charCodeAt(i) - 97]++;
        winF[txt.charCodeAt(i) - 97]++;
    }
    const match = () => patF.every((v, i) => v === winF[i]);
    let count = match() ? 1 : 0;
    for (let i = k; i < n; i++) {
        winF[txt.charCodeAt(i) - 97]++;
        winF[txt.charCodeAt(i - k) - 97]--;
        if (match()) count++;
    }
    return count;
}"""
    )
]

# 20244: Full Distinct Subarrays
BATCH3_SOLUTIONS[20244] = [
    make_app("20244-optimal", "1. Optimal Approach (atMost(k) - atMost(k - 1) Distinct Numbers)", "Optimal Approach", "OPTIMAL", "Exact K Distinct Subarrays",
        "Subarrays having exactly k distinct elements = atMost(k) - atMost(k - 1).",
        ["1. Helper atMost(limit): count subarrays with <= limit distinct integers.", "2. Return atMost(k) - atMost(k - 1)."],
        "O(N)", "O(K)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
    int atMost(const vector<int>& nums, int k) {
        if (k <= 0) return 0;
        unordered_map<int, int> mp;
        int l = 0, count = 0;
        for (int r = 0; r < (int)nums.size(); r++) {
            mp[nums[r]]++;
            while ((int)mp.size() > k) {
                if (--mp[nums[l]] == 0) mp.erase(nums[l]);
                l++;
            }
            count += (r - l + 1);
        }
        return count;
    }
public:
    int subarraysWithKDistinct(vector<int>& nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }
};""",
        """import java.util.*;
public class Solution {
    private int atMost(int[] nums, int k) {
        if (k <= 0) return 0;
        Map<Integer, Integer> mp = new HashMap<>();
        int l = 0, count = 0;
        for (int r = 0; r < nums.length; r++) {
            mp.put(nums[r], mp.getOrDefault(nums[r], 0) + 1);
            while (mp.size() > k) {
                int out = nums[l++];
                if (mp.get(out) == 1) mp.remove(out);
                else mp.put(out, mp.get(out) - 1);
            }
            count += (r - l + 1);
        }
        return count;
    }
    public int subarraysWithKDistinct(int[] nums, int k) {
        return atMost(nums, k) - atMost(nums, k - 1);
    }
}""",
        """class Solution:
    def subarraysWithKDistinct(self, nums: list[int], k: int) -> int:
        def at_most(limit):
            if limit <= 0: return 0
            from collections import defaultdict
            mp = defaultdict(int)
            l = count = 0
            for r, x in enumerate(nums):
                mp[x] += 1
                while len(mp) > limit:
                    mp[nums[l]] -= 1
                    if mp[nums[l]] == 0: del mp[nums[l]]
                    l += 1
                count += r - l + 1
            return count
        return at_most(k) - at_most(k - 1)""",
        """function subarraysWithKDistinct(nums: number[], k: number): number {
    const atMost = (limit: number) => {
        if (limit <= 0) return 0;
        const mp = new Map<number, number>();
        let l = 0, count = 0;
        for (let r = 0; r < nums.length; r++) {
            mp.set(nums[r], (mp.get(nums[r]) || 0) + 1);
            while (mp.size > limit) {
                const out = nums[l++];
                const c = mp.get(out)! - 1;
                if (c === 0) mp.delete(out);
                else mp.set(out, c);
            }
            count += r - l + 1;
        }
        return count;
    };
    return atMost(k) - atMost(k - 1);
}"""
    )
]

# --- PREFIX SUM (24 problems) ---

# 20245: Prefix Sum
BATCH3_SOLUTIONS[20245] = [
    make_app("20245-optimal", "1. Optimal Approach (Cumulative Sum Array)", "Optimal Approach", "OPTIMAL", "Running Accumulation",
        "Construct prefix sum array where pref[i] = pref[i - 1] + arr[i]. Answer any range sum [L, R] in O(1) time.",
        ["1. pref[0] = arr[0].", "2. For i from 1 to n - 1: pref[i] = pref[i - 1] + arr[i].", "3. Return prefix array."],
        "O(N)", "O(N)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> prefixSum(const vector<int>& arr) {
        vector<int> pref(arr.size());
        if (arr.empty()) return pref;
        pref[0] = arr[0];
        for (size_t i = 1; i < arr.size(); i++) pref[i] = pref[i - 1] + arr[i];
        return pref;
    }
};""",
        """public class Solution {
    public static int[] prefixSum(int[] arr) {
        int[] pref = new int[arr.length];
        if (arr.length == 0) return pref;
        pref[0] = arr[0];
        for (int i = 1; i < arr.length; i++) pref[i] = pref[i - 1] + arr[i];
        return pref;
    }
}""",
        """class Solution:
    def prefixSum(self, arr: list[int]) -> list[int]:
        pref = []
        s = 0
        for x in arr:
            s += x
            pref.append(s)
        return pref""",
        """function prefixSum(arr: number[]): number[] {
    const pref: number[] = [];
    let s = 0;
    for (const x of arr) {
        s += x;
        pref.push(s);
    }
    return pref;
}"""
    )
]

# 20246: Prefix Sum Array
BATCH3_SOLUTIONS[20246] = [
    make_app("20246-optimal", "1. Optimal Approach (In-Place Prefix Sum)", "Optimal Approach", "OPTIMAL", "In-Place Cumulative Addition",
        "Compute prefix sum in-place without extra space: arr[i] += arr[i - 1].",
        ["1. For i from 1 to n - 1: arr[i] += arr[i - 1].", "2. Return arr."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> runningSum(vector<int>& nums) {
        for (size_t i = 1; i < nums.size(); i++) nums[i] += nums[i - 1];
        return nums;
    }
};""",
        """public class Solution {
    public int[] runningSum(int[] nums) {
        for (int i = 1; i < nums.length; i++) nums[i] += nums[i - 1];
        return nums;
    }
}""",
        """class Solution:
    def runningSum(self, nums: list[int]) -> list[int]:
        for i in range(1, len(nums)): nums[i] += nums[i - 1]
        return nums""",
        """function runningSum(nums: number[]): number[] {
    for (let i = 1; i < nums.length; i++) nums[i] += nums[i - 1];
    return nums;
}"""
    )
]

# 20247: Prefix Sum on 2D
BATCH3_SOLUTIONS[20247] = [
    make_app("20247-optimal", "1. Optimal Approach (2D Prefix Sum Formula)", "Optimal Approach", "OPTIMAL", "Inclusion-Exclusion 2D Prefix",
        "pref[r][c] = mat[r-1][c-1] + pref[r-1][c] + pref[r][c-1] - pref[r-1][c-1]. Query submatrix sum in O(1).",
        ["1. Construct (n+1) x (m+1) prefix matrix.", "2. Fill using inclusion-exclusion.", "3. Region (r1, c1) to (r2, c2) = pref[r2+1][c2+1] - pref[r1][c2+1] - pref[r2+1][c1] + pref[r1][c1]."],
        "O(N * M)", "O(N * M)",
        """#include <vector>
using namespace std;
class NumMatrix {
    vector<vector<int>> pref;
public:
    NumMatrix(vector<vector<int>>& matrix) {
        int n = matrix.size(), m = matrix[0].size();
        pref.assign(n + 1, vector<int>(m + 1, 0));
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                pref[r + 1][c + 1] = matrix[r][c] + pref[r][c + 1] + pref[r + 1][c] - pref[r][c];
            }
        }
    }
    int sumRegion(int r1, int c1, int r2, int c2) {
        return pref[r2 + 1][c2 + 1] - pref[r1][c2 + 1] - pref[r2 + 1][c1] + pref[r1][c1];
    }
};""",
        """public class NumMatrix {
    private int[][] pref;
    public NumMatrix(int[][] matrix) {
        int n = matrix.length, m = matrix[0].length;
        pref = new int[n + 1][m + 1];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                pref[r + 1][c + 1] = matrix[r][c] + pref[r][c + 1] + pref[r + 1][c] - pref[r][c];
            }
        }
    }
    public int sumRegion(int r1, int c1, int r2, int c2) {
        return pref[r2 + 1][c2 + 1] - pref[r1][c2 + 1] - pref[r2 + 1][c1] + pref[r1][c1];
    }
}""",
        """class NumMatrix:
    def __init__(self, matrix: list[list[int]]):
        n, m = len(matrix), len(matrix[0])
        self.pref = [[0] * (m + 1) for _ in range(n + 1)]
        for r in range(n):
            for c in range(m):
                self.pref[r + 1][c + 1] = matrix[r][c] + self.pref[r][c + 1] + self.pref[r + 1][c] - self.pref[r][c]
    def sumRegion(self, r1: int, c1: int, r2: int, c2: int) -> int:
        return self.pref[r2 + 1][c2 + 1] - self.pref[r1][c2 + 1] - self.pref[r2 + 1][c1] + self.pref[r1][c1]""",
        """class NumMatrix {
    private pref: number[][];
    constructor(matrix: number[][]) {
        const n = matrix.length, m = matrix[0].length;
        this.pref = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < m; c++) {
                this.pref[r + 1][c + 1] = matrix[r][c] + this.pref[r][c + 1] + this.pref[r + 1][c] - this.pref[r][c];
            }
        }
    }
    sumRegion(r1: number, c1: number, r2: number, c2: number): number {
        return this.pref[r2 + 1][c2 + 1] - this.pref[r1][c2 + 1] - this.pref[r2 + 1][c1] + this.pref[r1][c1];
    }
}"""
    )
]

# 20248: Range Queries
BATCH3_SOLUTIONS[20248] = [
    make_app("20248-optimal", "1. Optimal Approach (O(1) Range Sum Queries)", "Optimal Approach", "OPTIMAL", "Prefix Array Range Evaluation",
        "Precompute prefix sum array. For each range query [L, R], return pref[R + 1] - pref[L] in O(1).",
        ["1. pref[0] = 0.", "2. pref[i + 1] = pref[i] + arr[i].", "3. sumRange(L, R) = pref[R + 1] - pref[L]."],
        "O(N) build, O(1) query", "O(N)",
        """#include <vector>
using namespace std;
class NumArray {
    vector<int> pref;
public:
    NumArray(vector<int>& nums) {
        pref.assign(nums.size() + 1, 0);
        for (size_t i = 0; i < nums.size(); i++) pref[i + 1] = pref[i] + nums[i];
    }
    int sumRange(int left, int right) {
        return pref[right + 1] - pref[left];
    }
};""",
        """public class NumArray {
    private int[] pref;
    public NumArray(int[] nums) {
        pref = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i++) pref[i + 1] = pref[i] + nums[i];
    }
    public int sumRange(int left, int right) {
        return pref[right + 1] - pref[left];
    }
}""",
        """class NumArray:
    def __init__(self, nums: list[int]):
        self.pref = [0]
        for x in nums: self.pref.append(self.pref[-1] + x)
    def sumRange(self, left: int, right: int) -> int:
        return self.pref[right + 1] - self.pref[left]""",
        """class NumArray {
    private pref: number[] = [0];
    constructor(nums: number[]) {
        for (const x of nums) this.pref.push(this.pref[this.pref.length - 1] + x);
    }
    sumRange(left: number, right: number): number {
        return this.pref[right + 1] - this.pref[left];
    }
}"""
    )
]

# 20249: Equilibrium Index
BATCH3_SOLUTIONS[20249] = [
    make_app("20249-optimal", "1. Optimal Approach (Total Sum Minus Left Sum)", "Optimal Approach", "OPTIMAL", "Left and Right Sum Equality",
        "Compute totalSum. At index i, rightSum is totalSum - leftSum - arr[i]. If leftSum == rightSum, i is equilibrium.",
        ["1. totalSum = sum(arr), leftSum = 0.", "2. For i from 0 to n - 1: if leftSum == totalSum - leftSum - arr[i] return i + 1 (1-based); leftSum += arr[i].", "3. Return -1."],
        "O(N)", "O(1)",
        """#include <vector>
#include <numeric>
using namespace std;
class Solution {
public:
    int equilibriumPoint(vector<long long>& arr) {
        long long total = accumulate(arr.begin(), arr.end(), 0LL);
        long long left = 0;
        for (size_t i = 0; i < arr.size(); i++) {
            if (left == total - left - arr[i]) return i + 1;
            left += arr[i];
        }
        return -1;
    }
};""",
        """public class Solution {
    public static int equilibriumPoint(long arr[], int n) {
        long total = 0;
        for (long x : arr) total += x;
        long left = 0;
        for (int i = 0; i < n; i++) {
            if (left == total - left - arr[i]) return i + 1;
            left += arr[i];
        }
        return -1;
    }
}""",
        """class Solution:
    def equilibriumPoint(self, arr: list[int]) -> int:
        total = sum(arr)
        left = 0
        for i, x in enumerate(arr):
            if left == total - left - x: return i + 1
            left += x
        return -1""",
        """function equilibriumPoint(arr: number[]): number {
    const total = arr.reduce((a, b) => a + b, 0);
    let left = 0;
    for (let i = 0; i < arr.length; i++) {
        if (left === total - left - arr[i]) return i + 1;
        left += arr[i];
    }
    return -1;
}"""
    )
]

# 20250: Mean of range
BATCH3_SOLUTIONS[20250] = [
    make_app("20250-optimal", "1. Optimal Approach (Prefix Sum Average)", "Optimal Approach", "OPTIMAL", "Range Sum Division",
        "Compute prefix sum array. For query [L, R], mean is (pref[R + 1] - pref[L]) / (R - L + 1).",
        ["1. Precompute prefix sums.", "2. Answer query (pref[R+1] - pref[L]) / (R - L + 1)."],
        "O(N + Q)", "O(N)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> findMean(const vector<int>& arr, const vector<vector<int>>& queries) {
        int n = arr.size();
        vector<int> pref(n + 1, 0);
        for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + arr[i];
        vector<int> res;
        for (auto& q : queries) {
            int l = q[0], r = q[1];
            res.push_back((pref[r + 1] - pref[l]) / (r - l + 1));
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public static List<Integer> findMean(int[] arr, int[][] queries) {
        int n = arr.length;
        int[] pref = new int[n + 1];
        for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + arr[i];
        List<Integer> res = new ArrayList<>();
        for (int[] q : queries) {
            res.add((pref[q[1] + 1] - pref[q[0]]) / (q[1] - q[0] + 1));
        }
        return res;
    }
}""",
        """class Solution:
    def findMean(self, arr: list[int], queries: list[list[int]]) -> list[int]:
        pref = [0]
        for x in arr: pref.append(pref[-1] + x)
        return [(pref[r + 1] - pref[l]) // (r - l + 1) for l, r in queries]""",
        """function findMean(arr: number[], queries: number[][]): number[] {
    const pref = [0];
    for (const x of arr) pref.push(pref[pref.length - 1] + x);
    return queries.map(([l, r]) => Math.floor((pref[r + 1] - pref[l]) / (r - l + 1)));
}"""
    )
]

# 20251: Split array into equal sum parts
BATCH3_SOLUTIONS[20251] = [
    make_app("20251-optimal", "1. Optimal Approach (Total Sum Divisibility and Prefix Points)", "Optimal Approach", "OPTIMAL", "Thirds of Sum Identification",
        "If totalSum % 3 != 0 return false. Find first prefix with sum == totalSum / 3, then second prefix with sum == 2 * totalSum / 3.",
        ["1. If totalSum % 3 != 0 return false.", "2. target = totalSum / 3.", "3. Count parts reaching target.", "4. Return count >= 3."],
        "O(N)", "O(1)",
        """#include <vector>
#include <numeric>
using namespace std;
class Solution {
public:
    bool canThreePartsEqualSum(vector<int>& arr) {
        int total = accumulate(arr.begin(), arr.end(), 0);
        if (total % 3 != 0) return false;
        int target = total / 3, parts = 0, curr = 0;
        for (int x : arr) {
            curr += x;
            if (curr == target) { parts++; curr = 0; }
        }
        return parts >= 3;
    }
};""",
        """public class Solution {
    public boolean canThreePartsEqualSum(int[] arr) {
        int total = 0;
        for (int x : arr) total += x;
        if (total % 3 != 0) return false;
        int target = total / 3, parts = 0, curr = 0;
        for (int x : arr) {
            curr += x;
            if (curr == target) { parts++; curr = 0; }
        }
        return parts >= 3;
    }
}""",
        """class Solution:
    def canThreePartsEqualSum(self, arr: list[int]) -> bool:
        total = sum(arr)
        if total % 3 != 0: return False
        target, parts, curr = total // 3, 0, 0
        for x in arr:
            curr += x
            if curr == target:
                parts += 1; curr = 0
        return parts >= 3""",
        """function canThreePartsEqualSum(arr: number[]): boolean {
    const total = arr.reduce((a, b) => a + b, 0);
    if (total % 3 !== 0) return false;
    const target = total / 3;
    let parts = 0, curr = 0;
    for (const x of arr) {
        curr += x;
        if (curr === target) { parts++; curr = 0; }
    }
    return parts >= 3;
}"""
    )
]

# 20252: Largest Submatrix
BATCH3_SOLUTIONS[20252] = [
    make_app("20252-optimal", "1. Optimal Approach (Consecutive Ones Heights & Row Sort)", "Optimal Approach", "OPTIMAL", "Sort Heights by Row",
        "Compute height of consecutive ones for each column. For each row, sort heights descending and find max rectangle.",
        ["1. Compute column heights of consecutive 1s.", "2. For each row: sort heights descending.", "3. maxArea = max(maxArea, height[j] * (j + 1)).", "4. Return maxArea."],
        "O(M * N log N)", "O(N)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int largestSubmatrix(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size(), maxArea = 0;
        for (int i = 1; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (matrix[i][j] == 1) matrix[i][j] += matrix[i - 1][j];
            }
        }
        for (int i = 0; i < m; i++) {
            vector<int> row = matrix[i];
            sort(row.rbegin(), row.rend());
            for (int j = 0; j < n; j++) {
                maxArea = max(maxArea, row[j] * (j + 1));
            }
        }
        return maxArea;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public int largestSubmatrix(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length, maxArea = 0;
        for (int i = 1; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (matrix[i][j] == 1) matrix[i][j] += matrix[i - 1][j];
            }
        }
        for (int i = 0; i < m; i++) {
            int[] row = matrix[i].clone();
            Arrays.sort(row);
            for (int j = n - 1; j >= 0; j--) {
                maxArea = Math.max(maxArea, row[j] * (n - j));
            }
        }
        return maxArea;
    }
}""",
        """class Solution:
    def largestSubmatrix(self, matrix: list[list[int]]) -> int:
        m, n = len(matrix), len(matrix[0])
        for i in range(1, m):
            for j in range(n):
                if matrix[i][j] == 1: matrix[i][j] += matrix[i - 1][j]
        max_area = 0
        for row in matrix:
            row.sort(reverse=True)
            for j in range(n):
                max_area = max(max_area, row[j] * (j + 1))
        return max_area""",
        """function largestSubmatrix(matrix: number[][]): number {
    const m = matrix.length, n = matrix[0].length;
    for (let i = 1; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] === 1) matrix[i][j] += matrix[i - 1][j];
        }
    }
    let maxArea = 0;
    for (let i = 0; i < m; i++) {
        const row = [...matrix[i]].sort((a, b) => b - a);
        for (let j = 0; j < n; j++) {
            maxArea = Math.max(maxArea, row[j] * (j + 1));
        }
    }
    return maxArea;
}"""
    )
]

# 20253: Max sum rectangle
BATCH3_SOLUTIONS[20253] = [
    make_app("20253-optimal", "1. Optimal Approach (2D Kadane's Algorithm)", "Optimal Approach", "OPTIMAL", "Row Compression Kadane",
        "Fix left and right columns. Compress columns into a 1D array of row sums and apply Kadane's algorithm.",
        ["1. For left from 0 to C - 1: initialize temp[R] with 0.", "2. For right from left to C - 1: add matrix[i][right] to temp[i].", "3. Run Kadane on temp, track global max.", "4. Return global max."],
        "O(C^2 * R)", "O(R)",
        """#include <vector>
#include <algorithm>
#include <climits>
using namespace std;
class Solution {
    int kadane(const vector<int>& arr) {
        int maxSoFar = arr[0], currMax = arr[0];
        for (size_t i = 1; i < arr.size(); i++) {
            currMax = max(arr[i], currMax + arr[i]);
            maxSoFar = max(maxSoFar, currMax);
        }
        return maxSoFar;
    }
public:
    int maximumSumRectangle(int R, int C, vector<vector<int>> M) {
        int maxSum = INT_MIN;
        for (int l = 0; l < C; l++) {
            vector<int> temp(R, 0);
            for (int r = l; r < C; r++) {
                for (int i = 0; i < R; i++) temp[i] += M[i][r];
                maxSum = max(maxSum, kadane(temp));
            }
        }
        return maxSum;
    }
};""",
        """public class Solution {
    private static int kadane(int[] arr) {
        int maxSoFar = arr[0], currMax = arr[0];
        for (int i = 1; i < arr.length; i++) {
            currMax = Math.max(arr[i], currMax + arr[i]);
            maxSoFar = Math.max(maxSoFar, currMax);
        }
        return maxSoFar;
    }
    public static int maximumSumRectangle(int R, int C, int M[][]) {
        int maxSum = Integer.MIN_VALUE;
        for (int l = 0; l < C; l++) {
            int[] temp = new int[R];
            for (int r = l; r < C; r++) {
                for (int i = 0; i < R; i++) temp[i] += M[i][r];
                maxSum = Math.max(maxSum, kadane(temp));
            }
        }
        return maxSum;
    }
}""",
        """class Solution:
    def maximumSumRectangle(self, R: int, C: int, M: list[list[int]]) -> int:
        def kadane(arr):
            mx = curr = arr[0]
            for x in arr[1:]:
                curr = max(x, curr + x)
                mx = max(mx, curr)
            return mx
        max_sum = float('-inf')
        for l in range(C):
            temp = [0] * R
            for r in range(l, C):
                for i in range(R): temp[i] += M[i][r]
                max_sum = max(max_sum, kadane(temp))
        return max_sum""",
        """function maximumSumRectangle(R: number, C: number, M: number[][]): number {
    const kadane = (arr: number[]) => {
        let mx = arr[0], curr = arr[0];
        for (let i = 1; i < arr.length; i++) {
            curr = Math.max(arr[i], curr + arr[i]);
            mx = Math.max(mx, curr);
        }
        return mx;
    };
    let maxSum = -Infinity;
    for (let l = 0; l < C; l++) {
        const temp = new Array(R).fill(0);
        for (let r = l; r < C; r++) {
            for (let i = 0; i < R; i++) temp[i] += M[i][r];
            maxSum = Math.max(maxSum, kadane(temp));
        }
    }
    return maxSum;
}"""
    )
]

# 20255: Original Array
BATCH3_SOLUTIONS[20255] = [
    make_app("20255-optimal", "1. Optimal Approach (Adjacent Difference Reversal)", "Optimal Approach", "OPTIMAL", "Prefix Difference Recovery",
        "Original array element arr[i] = pref[i] - pref[i - 1] (with arr[0] = pref[0]).",
        ["1. orig[0] = pref[0].", "2. For i from 1 to n - 1: orig[i] = pref[i] - pref[i - 1].", "3. Return orig."],
        "O(N)", "O(N)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> findOriginal(const vector<int>& pref) {
        vector<int> orig(pref.size());
        if (pref.empty()) return orig;
        orig[0] = pref[0];
        for (size_t i = 1; i < pref.size(); i++) orig[i] = pref[i] - pref[i - 1];
        return orig;
    }
};""",
        """public class Solution {
    public static int[] findOriginal(int[] pref) {
        int[] orig = new int[pref.length];
        if (pref.length == 0) return orig;
        orig[0] = pref[0];
        for (int i = 1; i < pref.length; i++) orig[i] = pref[i] - pref[i - 1];
        return orig;
    }
}""",
        """class Solution:
    def findOriginal(self, pref: list[int]) -> list[int]:
        if not pref: return []
        return [pref[0]] + [pref[i] - pref[i - 1] for i in range(1, len(pref))]""",
        """function findOriginal(pref: number[]): number[] {
    if (pref.length === 0) return [];
    const orig = [pref[0]];
    for (let i = 1; i < pref.length; i++) orig.push(pref[i] - pref[i - 1]);
    return orig;
}"""
    )
]

# 20256: Longest Span
BATCH3_SOLUTIONS[20256] = [
    make_app("20256-optimal", "1. Optimal Approach (Difference Array Prefix Hash)", "Optimal Approach", "OPTIMAL", "Relative Difference Zero Sum",
        "Construct diff array where diff[i] = arr1[i] - arr2[i]. Problem reduces to finding the longest subarray with sum 0.",
        ["1. diff[i] = arr1[i] - arr2[i].", "2. Use hash map to find longest subarray with sum 0 in diff.", "3. Return max length."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int longestCommonSum(bool arr1[], bool arr2[], int n) {
        unordered_map<int, int> mp;
        mp[0] = -1;
        int maxLen = 0, diff = 0;
        for (int i = 0; i < n; i++) {
            diff += (arr1[i] - arr2[i]);
            if (mp.find(diff) != mp.end()) {
                maxLen = max(maxLen, i - mp[diff]);
            } else {
                mp[diff] = i;
            }
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int longestCommonSum(boolean arr1[], boolean arr2[], int n) {
        Map<Integer, Integer> mp = new HashMap<>();
        mp.put(0, -1);
        int maxLen = 0, diff = 0;
        for (int i = 0; i < n; i++) {
            diff += ((arr1[i] ? 1 : 0) - (arr2[i] ? 1 : 0));
            if (mp.containsKey(diff)) {
                maxLen = Math.max(maxLen, i - mp.get(diff));
            } else {
                mp.put(diff, i);
            }
        }
        return maxLen;
    }
}""",
        """class Solution:
    def longestCommonSum(self, arr1: list[int], arr2: list[int], n: int) -> int:
        mp = {0: -1}
        max_len = diff = 0
        for i in range(n):
            diff += (arr1[i] - arr2[i])
            if diff in mp:
                max_len = max(max_len, i - mp[diff])
            else:
                mp[diff] = i
        return max_len""",
        """function longestCommonSum(arr1: number[], arr2: number[], n: number): number {
    const mp = new Map<number, number>();
    mp.set(0, -1);
    let maxLen = 0, diff = 0;
    for (let i = 0; i < n; i++) {
        diff += (arr1[i] - arr2[i]);
        if (mp.has(diff)) {
            maxLen = Math.max(maxLen, i - mp.get(diff)!);
        } else {
            mp.set(diff, i);
        }
    }
    return maxLen;
}"""
    )
]

# 20257: Diff Array
BATCH3_SOLUTIONS[20257] = [
    make_app("20257-optimal", "1. Optimal Approach (Difference Array Range Update)", "Optimal Approach", "OPTIMAL", "O(1) Boundary Increment",
        "Add val to diff[L] and subtract val from diff[R + 1]. After all queries, prefix sum of diff array yields final values in O(N).",
        ["1. Initialize diff of size n + 1.", "2. For each query (L, R, val): diff[L] += val, diff[R + 1] -= val.", "3. Compute prefix sum of diff.", "4. Return result."],
        "O(N + Q)", "O(N)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> getModifiedArray(int length, vector<vector<int>>& updates) {
        vector<int> diff(length + 1, 0);
        for (auto& u : updates) {
            int l = u[0], r = u[1], val = u[2];
            diff[l] += val;
            diff[r + 1] -= val;
        }
        vector<int> res(length);
        int sum = 0;
        for (int i = 0; i < length; i++) {
            sum += diff[i];
            res[i] = sum;
        }
        return res;
    }
};""",
        """public class Solution {
    public int[] getModifiedArray(int length, int[][] updates) {
        int[] diff = new int[length + 1];
        for (int[] u : updates) {
            diff[u[0]] += u[2];
            diff[u[1] + 1] -= u[2];
        }
        int[] res = new int[length];
        int sum = 0;
        for (int i = 0; i < length; i++) {
            sum += diff[i];
            res[i] = sum;
        }
        return res;
    }
}""",
        """class Solution:
    def getModifiedArray(self, length: int, updates: list[list[int]]) -> list[int]:
        diff = [0] * (length + 1)
        for l, r, val in updates:
            diff[l] += val
            diff[r + 1] -= val
        res = []
        curr = 0
        for i in range(length):
            curr += diff[i]
            res.append(curr)
        return res""",
        """function getModifiedArray(length: number, updates: number[][]): number[] {
    const diff = new Array(length + 1).fill(0);
    for (const [l, r, val] of updates) {
        diff[l] += val;
        diff[r + 1] -= val;
    }
    const res: number[] = [];
    let curr = 0;
    for (let i = 0; i < length; i++) {
        curr += diff[i];
        res.push(curr);
    }
    return res;
}"""
    )
]

# 20258: 2D Diff
BATCH3_SOLUTIONS[20258] = [
    make_app("20258-optimal", "1. Optimal Approach (2D Difference Array Updates)", "Optimal Approach", "OPTIMAL", "4-Corner Marker Updates",
        "Mark 4 corners of rectangle: diff[r1][c1] += val, diff[r1][c2+1] -= val, diff[r2+1][c1] -= val, diff[r2+1][c2+1] += val. Then 2D prefix sum.",
        ["1. For each query: update 4 corners in diff matrix.", "2. Compute 2D prefix sum across rows and columns.", "3. Return matrix."],
        "O(M * N + Q)", "O(M * N)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<vector<int>> rangeAddQueries(int n, vector<vector<int>>& queries) {
        vector<vector<int>> diff(n + 1, vector<int>(n + 1, 0));
        for (auto& q : queries) {
            int r1 = q[0], c1 = q[1], r2 = q[2], c2 = q[3];
            diff[r1][c1] += 1;
            diff[r1][c2 + 1] -= 1;
            diff[r2 + 1][c1] -= 1;
            diff[r2 + 1][c2 + 1] += 1;
        }
        vector<vector<int>> mat(n, vector<int>(n, 0));
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                int left = c > 0 ? mat[r][c - 1] : 0;
                int top = r > 0 ? mat[r - 1][c] : 0;
                int diag = (r > 0 && c > 0) ? mat[r - 1][c - 1] : 0;
                mat[r][c] = diff[r][c] + left + top - diag;
            }
        }
        return mat;
    }
};""",
        """public class Solution {
    public int[][] rangeAddQueries(int n, int[][] queries) {
        int[][] diff = new int[n + 1][n + 1];
        for (int[] q : queries) {
            int r1 = q[0], c1 = q[1], r2 = q[2], c2 = q[3];
            diff[r1][c1] += 1;
            diff[r1][c2 + 1] -= 1;
            diff[r2 + 1][c1] -= 1;
            diff[r2 + 1][c2 + 1] += 1;
        }
        int[][] mat = new int[n][n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                int left = c > 0 ? mat[r][c - 1] : 0;
                int top = r > 0 ? mat[r - 1][c] : 0;
                int diag = (r > 0 && c > 0) ? mat[r - 1][c - 1] : 0;
                mat[r][c] = diff[r][c] + left + top - diag;
            }
        }
        return mat;
    }
}""",
        """class Solution:
    def rangeAddQueries(self, n: int, queries: list[list[int]]) -> list[list[int]]:
        diff = [[0] * (n + 1) for _ in range(n + 1)]
        for r1, c1, r2, c2 in queries:
            diff[r1][c1] += 1
            diff[r1][c2 + 1] -= 1
            diff[r2 + 1][c1] -= 1
            diff[r2 + 1][c2 + 1] += 1
        mat = [[0] * n for _ in range(n)]
        for r in range(n):
            for c in range(n):
                left = mat[r][c - 1] if c > 0 else 0
                top = mat[r - 1][c] if r > 0 else 0
                diag = mat[r - 1][c - 1] if r > 0 and c > 0 else 0
                mat[r][c] = diff[r][c] + left + top - diag
        return mat""",
        """function rangeAddQueries(n: number, queries: number[][]): number[][] {
    const diff = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
    for (const [r1, c1, r2, c2] of queries) {
        diff[r1][c1] += 1;
        diff[r1][c2 + 1] -= 1;
        diff[r2 + 1][c1] -= 1;
        diff[r2 + 1][c2 + 1] += 1;
    }
    const mat = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            const left = c > 0 ? mat[r][c - 1] : 0;
            const top = r > 0 ? mat[r - 1][c] : 0;
            const diag = (r > 0 && c > 0) ? mat[r - 1][c - 1] : 0;
            mat[r][c] = diff[r][c] + left + top - diag;
        }
    }
    return mat;
}"""
    )
]

# 20259: Max occurring in ranges
BATCH3_SOLUTIONS[20259] = [
    make_app("20259-optimal", "1. Optimal Approach (Prefix Difference Range Sweeping)", "Optimal Approach", "OPTIMAL", "Range Coordinate Sweep",
        "For each range [L[i], R[i]], increment diff[L[i]] and decrement diff[R[i] + 1]. Prefix sum reveals most frequent coordinate.",
        ["1. Find max coordinate maxR.", "2. diff array of size maxR + 2.", "3. For each i: diff[L[i]]++, diff[R[i] + 1]--.", "4. Run prefix sum, track coordinate with max count."],
        "O(N + maxR)", "O(maxR)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxOccured(int n, int l[], int r[], int maxx) {
        vector<int> diff(maxx + 2, 0);
        for (int i = 0; i < n; i++) {
            diff[l[i]]++;
            diff[r[i] + 1]--;
        }
        int maxOcc = diff[0], best = 0, curr = 0;
        for (int i = 0; i <= maxx; i++) {
            curr += diff[i];
            if (curr > maxOcc) {
                maxOcc = curr;
                best = i;
            }
        }
        return best;
    }
};""",
        """public class Solution {
    public static int maxOccured(int n, int L[], int R[], int maxx) {
        int[] diff = new int[maxx + 2];
        for (int i = 0; i < n; i++) {
            diff[L[i]]++;
            diff[R[i] + 1]--;
        }
        int maxOcc = 0, best = 0, curr = 0;
        for (int i = 0; i <= maxx; i++) {
            curr += diff[i];
            if (curr > maxOcc) {
                maxOcc = curr;
                best = i;
            }
        }
        return best;
    }
}""",
        """class Solution:
    def maxOccured(self, n: int, l: list[int], r: list[int], maxx: int) -> int:
        diff = [0] * (maxx + 2)
        for i in range(n):
            diff[l[i]] += 1
            diff[r[i] + 1] -= 1
        max_occ = best = curr = 0
        for i in range(maxx + 1):
            curr += diff[i]
            if curr > max_occ:
                max_occ = curr
                best = i
        return best""",
        """function maxOccured(n: number, l: number[], r: number[], maxx: number): number {
    const diff = new Array(maxx + 2).fill(0);
    for (let i = 0; i < n; i++) {
        diff[l[i]]++;
        diff[r[i] + 1]--;
    }
    let maxOcc = 0, best = 0, curr = 0;
    for (let i = 0; i <= maxx; i++) {
        curr += diff[i];
        if (curr > maxOcc) {
            maxOcc = curr;
            best = i;
        }
    }
    return best;
}"""
    )
]

# 20260: Compute before Matrix
BATCH3_SOLUTIONS[20260] = [
    make_app("20260-optimal", "1. Optimal Approach (Reverse 2D Prefix Sum)", "Optimal Approach", "OPTIMAL", "Inclusion-Exclusion Inversion",
        "Original before[i][j] = after[i][j] - after[i-1][j] - after[i][j-1] + after[i-1][j-1].",
        ["1. For i from 0 to n - 1, j from 0 to m - 1:", "2. before[i][j] = after[i][j] - (i > 0 ? after[i-1][j] : 0) - (j > 0 ? after[i][j-1] : 0) + (i > 0 && j > 0 ? after[i-1][j-1] : 0).", "3. Return before."],
        "O(N * M)", "O(N * M)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<vector<int>> computeBeforeMatrix(int N, int M, vector<vector<int>> after) {
        vector<vector<int>> before(N, vector<int>(M, 0));
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < M; j++) {
                int top = (i > 0) ? after[i - 1][j] : 0;
                int left = (j > 0) ? after[i][j - 1] : 0;
                int diag = (i > 0 && j > 0) ? after[i - 1][j - 1] : 0;
                before[i][j] = after[i][j] - top - left + diag;
            }
        }
        return before;
    }
};""",
        """public class Solution {
    public int[][] computeBeforeMatrix(int N, int M, int[][] after) {
        int[][] before = new int[N][M];
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < M; j++) {
                int top = (i > 0) ? after[i - 1][j] : 0;
                int left = (j > 0) ? after[i][j - 1] : 0;
                int diag = (i > 0 && j > 0) ? after[i - 1][j - 1] : 0;
                before[i][j] = after[i][j] - top - left + diag;
            }
        }
        return before;
    }
}""",
        """class Solution:
    def computeBeforeMatrix(self, N: int, M: int, after: list[list[int]]) -> list[list[int]]:
        before = [[0] * M for _ in range(N)]
        for i in range(N):
            for j in range(M):
                top = after[i - 1][j] if i > 0 else 0
                left = after[i][j - 1] if j > 0 else 0
                diag = after[i - 1][j - 1] if i > 0 and j > 0 else 0
                before[i][j] = after[i][j] - top - left + diag
        return before""",
        """function computeBeforeMatrix(N: number, M: number, after: number[][]): number[][] {
    const before = Array.from({ length: N }, () => new Array(M).fill(0));
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < M; j++) {
            const top = i > 0 ? after[i - 1][j] : 0;
            const left = j > 0 ? after[i][j - 1] : 0;
            const diag = (i > 0 && j > 0) ? after[i - 1][j - 1] : 0;
            before[i][j] = after[i][j] - top - left + diag;
        }
    }
    return before;
}"""
    )
]

# 20261: Point Counts from Intervals
BATCH3_SOLUTIONS[20261] = [
    make_app("20261-optimal", "1. Optimal Approach (Sweep-Line Event Sorting)", "Optimal Approach", "OPTIMAL", "Event Point Merging",
        "Convert each interval [start, end] into start event (+1) and end event (-1). Sweep through points to count covering intervals.",
        ["1. Map coordinate changes: mp[start]++, mp[end + 1]--.", "2. Accumulate running active count.", "3. Return point counts."],
        "O(N log N)", "O(N)",
        """#include <vector>
#include <map>
using namespace std;
class Solution {
public:
    int countPoints(const vector<vector<int>>& intervals, int point) {
        int count = 0;
        for (auto& iv : intervals) {
            if (point >= iv[0] && point <= iv[1]) count++;
        }
        return count;
    }
};""",
        """public class Solution {
    public static int countPoints(int[][] intervals, int point) {
        int count = 0;
        for (int[] iv : intervals) {
            if (point >= iv[0] && point <= iv[1]) count++;
        }
        return count;
    }
}""",
        """class Solution:
    def countPoints(self, intervals: list[list[int]], point: int) -> int:
        return sum(1 for s, e in intervals if s <= point <= e)""",
        """function countPoints(intervals: number[][], point: number): number {
    return intervals.filter(([s, e]) => point >= s && point <= e).length;
}"""
    )
]

# 20262: Subarray with 0 sum
BATCH3_SOLUTIONS[20262] = [
    make_app("20262-optimal", "1. Optimal Approach (Prefix Sum Hash Set)", "Optimal Approach", "OPTIMAL", "Prefix Collision Identity",
        "If prefix sum S repeats or becomes 0, the subarray between the two occurrences has sum 0.",
        ["1. s = set, sum = 0.", "2. For x in arr: sum += x.", "3. If sum == 0 or s.count(sum) return true.", "4. s.insert(sum). Return false if loop finishes."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_set>
using namespace std;
class Solution {
public:
    bool subArrayExists(const vector<int>& arr) {
        unordered_set<long long> s;
        long long sum = 0;
        for (int x : arr) {
            sum += x;
            if (sum == 0 || s.find(sum) != s.end()) return true;
            s.insert(sum);
        }
        return false;
    }
};""",
        """import java.util.*;
public class Solution {
    public static boolean subArrayExists(int arr[], int n) {
        Set<Integer> set = new HashSet<>();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += arr[i];
            if (sum == 0 || set.contains(sum)) return true;
            set.add(sum);
        }
        return false;
    }
}""",
        """class Solution:
    def subArrayExists(self, arr: list[int]) -> bool:
        seen = set()
        s = 0
        for x in arr:
            s += x
            if s == 0 or s in seen: return True
            seen.add(s)
        return False""",
        """function subArrayExists(arr: number[]): boolean {
    const seen = new Set<number>();
    let sum = 0;
    for (const x of arr) {
        sum += x;
        if (sum === 0 || seen.has(sum)) return true;
        seen.add(sum);
    }
    return false;
}"""
    )
]

# 20263: Largest with 0 sum
BATCH3_SOLUTIONS[20263] = [
    make_app("20263-optimal", "1. Optimal Approach (Hash Map First Occurrence Index)", "Optimal Approach", "OPTIMAL", "First Occurrence Distance Maximization",
        "Store the first index where each prefix sum appears. When prefix sum repeats at index i, subarray length is i - firstSeen[sum].",
        ["1. mp = empty map.", "2. For i from 0 to n - 1: sum += arr[i].", "3. If sum == 0: maxLen = i + 1. Else if sum in mp: maxLen = max(maxLen, i - mp[sum]); else mp[sum] = i.", "4. Return maxLen."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxLen(vector<int>& arr) {
        unordered_map<int, int> mp;
        int sum = 0, maxLen = 0;
        for (int i = 0; i < (int)arr.size(); i++) {
            sum += arr[i];
            if (sum == 0) maxLen = i + 1;
            else if (mp.find(sum) != mp.end()) maxLen = max(maxLen, i - mp[sum]);
            else mp[sum] = i;
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int maxLen(int arr[], int n) {
        Map<Integer, Integer> mp = new HashMap<>();
        int sum = 0, maxLen = 0;
        for (int i = 0; i < n; i++) {
            sum += arr[i];
            if (sum == 0) maxLen = i + 1;
            else if (mp.containsKey(sum)) maxLen = Math.max(maxLen, i - mp.get(sum));
            else mp.put(sum, i);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def maxLen(self, arr: list[int]) -> int:
        mp = {}
        s = max_len = 0
        for i, x in enumerate(arr):
            s += x
            if s == 0: max_len = i + 1
            elif s in mp: max_len = max(max_len, i - mp[s])
            else: mp[s] = i
        return max_len""",
        """function maxLen(arr: number[]): number {
    const mp = new Map<number, number>();
    let sum = 0, maxLen = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (sum === 0) maxLen = i + 1;
        else if (mp.has(sum)) maxLen = Math.max(maxLen, i - mp.get(sum)!);
        else mp.set(sum, i);
    }
    return maxLen;
}"""
    )
]

# 20264: Largest with Equal 0s and 1s
BATCH3_SOLUTIONS[20264] = [
    make_app("20264-optimal", "1. Optimal Approach (Replace 0 with -1 & Zero Sum Hash)", "Optimal Approach", "OPTIMAL", "Binary Parity Zero Sum",
        "Treat 0s as -1 and 1s as 1. Equal 0s and 1s corresponds to finding the longest subarray with sum 0.",
        ["1. Transform each 0 into -1.", "2. Track prefix sums in hash map.", "3. Return longest subarray with sum 0."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxLen(vector<int>& arr) {
        unordered_map<int, int> mp;
        int sum = 0, maxLen = 0;
        for (int i = 0; i < (int)arr.size(); i++) {
            sum += (arr[i] == 0 ? -1 : 1);
            if (sum == 0) maxLen = i + 1;
            else if (mp.find(sum) != mp.end()) maxLen = max(maxLen, i - mp[sum]);
            else mp[sum] = i;
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int maxLen(int[] arr) {
        Map<Integer, Integer> mp = new HashMap<>();
        int sum = 0, maxLen = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += (arr[i] == 0 ? -1 : 1);
            if (sum == 0) maxLen = i + 1;
            else if (mp.containsKey(sum)) maxLen = Math.max(maxLen, i - mp.get(sum));
            else mp.put(sum, i);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def maxLen(self, arr: list[int]) -> int:
        mp = {}
        s = max_len = 0
        for i, x in enumerate(arr):
            s += 1 if x == 1 else -1
            if s == 0: max_len = i + 1
            elif s in mp: max_len = max(max_len, i - mp[s])
            else: mp[s] = i
        return max_len""",
        """function maxLen(arr: number[]): number {
    const mp = new Map<number, number>();
    let sum = 0, maxLen = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i] === 0 ? -1 : 1;
        if (sum === 0) maxLen = i + 1;
        else if (mp.has(sum)) maxLen = Math.max(maxLen, i - mp.get(sum)!);
        else mp.set(sum, i);
    }
    return maxLen;
}"""
    )
]

# 20265: Largest with sum divisible by k
BATCH3_SOLUTIONS[20265] = [
    make_app("20265-optimal", "1. Optimal Approach (Remainder Hash Map First Occurrence)", "Optimal Approach", "OPTIMAL", "Modular Prefix First Index",
        "If prefix sums at index i and j have the same remainder modulo k, the subarray (i, j] is divisible by k.",
        ["1. mp = map of first occurrences of remainder.", "2. rem = (prefixSum % k + k) % k.", "3. If rem == 0 maxLen = i + 1; else if rem in mp: maxLen = max(maxLen, i - mp[rem]); else mp[rem] = i."],
        "O(N)", "O(K)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int longSubarrWthSumDivByK(const vector<int>& arr, int k) {
        unordered_map<int, int> mp;
        int sum = 0, maxLen = 0;
        for (int i = 0; i < (int)arr.size(); i++) {
            sum += arr[i];
            int rem = (sum % k + k) % k;
            if (rem == 0) maxLen = i + 1;
            else if (mp.find(rem) != mp.end()) maxLen = max(maxLen, i - mp[rem]);
            else mp[rem] = i;
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public int longSubarrWthSumDivByK(int arr[], int n, int k) {
        Map<Integer, Integer> mp = new HashMap<>();
        int sum = 0, maxLen = 0;
        for (int i = 0; i < n; i++) {
            sum += arr[i];
            int rem = ((sum % k) + k) % k;
            if (rem == 0) maxLen = i + 1;
            else if (mp.containsKey(rem)) maxLen = Math.max(maxLen, i - mp.get(rem));
            else mp.put(rem, i);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def longSubarrWthSumDivByK(self, arr: list[int], k: int) -> int:
        mp = {}
        s = max_len = 0
        for i, x in enumerate(arr):
            s += x
            rem = (s % k + k) % k
            if rem == 0: max_len = i + 1
            elif rem in mp: max_len = max(max_len, i - mp[rem])
            else: mp[rem] = i
        return max_len""",
        """function longSubarrWthSumDivByK(arr: number[], k: number): number {
    const mp = new Map<number, number>();
    let sum = 0, maxLen = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        const rem = ((sum % k) + k) % k;
        if (rem === 0) maxLen = i + 1;
        else if (mp.has(rem)) maxLen = Math.max(maxLen, i - mp.get(rem)!);
        else mp.set(rem, i);
    }
    return maxLen;
}"""
    )
]

# 20266: Longest with Sum K
BATCH3_SOLUTIONS[20266] = [
    make_app("20266-optimal", "1. Optimal Approach (Prefix Sum Complement Hash Map)", "Optimal Approach", "OPTIMAL", "Prefix Difference Maximization",
        "If prefixSum - k was first seen at index idx, then subarray from idx + 1 to i has sum k with length i - idx.",
        ["1. mp = map storing first seen index of prefix sum.", "2. If prefixSum == k: maxLen = i + 1.", "3. If (prefixSum - k) in mp: maxLen = max(maxLen, i - mp[prefixSum - k]).", "4. If prefixSum not in mp: mp[prefixSum] = i."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int lenOfLongSubarr(int A[], int N, int K) {
        unordered_map<int, int> mp;
        int sum = 0, maxLen = 0;
        for (int i = 0; i < N; i++) {
            sum += A[i];
            if (sum == K) maxLen = i + 1;
            if (mp.find(sum - K) != mp.end()) maxLen = max(maxLen, i - mp[sum - K]);
            if (mp.find(sum) == mp.end()) mp[sum] = i;
        }
        return maxLen;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int lenOfLongSubarr(int A[], int N, int K) {
        Map<Integer, Integer> mp = new HashMap<>();
        int sum = 0, maxLen = 0;
        for (int i = 0; i < N; i++) {
            sum += A[i];
            if (sum == K) maxLen = i + 1;
            if (mp.containsKey(sum - K)) maxLen = Math.max(maxLen, i - mp.get(sum - K));
            if (!mp.containsKey(sum)) mp.put(sum, i);
        }
        return maxLen;
    }
}""",
        """class Solution:
    def lenOfLongSubarr(self, A: list[int], N: int, K: int) -> int:
        mp = {}
        s = max_len = 0
        for i, x in enumerate(A[:N]):
            s += x
            if s == K: max_len = i + 1
            if s - K in mp: max_len = max(max_len, i - mp[s - K])
            if s not in mp: mp[s] = i
        return max_len""",
        """function lenOfLongSubarr(A: number[], N: number, K: number): number {
    const mp = new Map<number, number>();
    let sum = 0, maxLen = 0;
    for (let i = 0; i < N; i++) {
        sum += A[i];
        if (sum === K) maxLen = i + 1;
        if (mp.has(sum - K)) maxLen = Math.max(maxLen, i - mp.get(sum - K)!);
        if (!mp.has(sum)) mp.set(sum, i);
    }
    return maxLen;
}"""
    )
]

# 20267: Count with Sum Divisible By K
BATCH3_SOLUTIONS[20267] = [
    make_app("20267-optimal", "1. Optimal Approach (Remainder Frequency Hash)", "Optimal Approach", "OPTIMAL", "Modular Congruence Combinations",
        "If prefix sum remainder rem has occurred f times, it forms f valid subarrays ending at the current index.",
        ["1. mp[0] = 1.", "2. For each num in nums: rem = (prefixSum % k + k) % k; count += mp[rem]; mp[rem]++.", "3. Return count."],
        "O(N)", "O(K)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    int subarraysDivByK(vector<int>& nums, int k) {
        vector<int> rem(k, 0);
        rem[0] = 1;
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            int r = (sum % k + k) % k;
            count += rem[r];
            rem[r]++;
        }
        return count;
    }
};""",
        """public class Solution {
    public int subarraysDivByK(int[] nums, int k) {
        int[] rem = new int[k];
        rem[0] = 1;
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            int r = ((sum % k) + k) % k;
            count += rem[r];
            rem[r]++;
        }
        return count;
    }
}""",
        """class Solution:
    def subarraysDivByK(self, nums: list[int], k: int) -> int:
        from collections import defaultdict
        rem = defaultdict(int)
        rem[0] = 1
        s = count = 0
        for x in nums:
            s += x
            r = (s % k + k) % k
            count += rem[r]
            rem[r] += 1
        return count""",
        """function subarraysDivByK(nums: number[], k: number): number {
    const rem = new Array(k).fill(0);
    rem[0] = 1;
    let sum = 0, count = 0;
    for (const x of nums) {
        sum += x;
        const r = ((sum % k) + k) % k;
        count += rem[r];
        rem[r]++;
    }
    return count;
}"""
    )
]

# 20268: Count having Sum K
BATCH3_SOLUTIONS[20268] = [
    make_app("20268-optimal", "1. Optimal Approach (Prefix Sum Hash Map Counting)", "Optimal Approach", "OPTIMAL", "Prefix Difference Frequency",
        "Maintain frequency map of prefix sums. If prefixSum - k has occurred f times, add f to count.",
        ["1. mp[0] = 1, sum = 0, count = 0.", "2. For x in nums: sum += x; if (sum - k) in mp: count += mp[sum - k]; mp[sum]++.", "3. Return count."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int, int> mp;
        mp[0] = 1;
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            if (mp.find(sum - k) != mp.end()) count += mp[sum - k];
            mp[sum]++;
        }
        return count;
    }
};""",
        """import java.util.*;
public class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> mp = new HashMap<>();
        mp.put(0, 1);
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            count += mp.getOrDefault(sum - k, 0);
            mp.put(sum, mp.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}""",
        """class Solution:
    def subarraySum(self, nums: list[int], k: int) -> int:
        from collections import defaultdict
        mp = defaultdict(int)
        mp[0] = 1
        s = count = 0
        for x in nums:
            s += x
            count += mp[s - k]
            mp[s] += 1
        return count""",
        """function subarraySum(nums: number[], k: number): number {
    const mp = new Map<number, number>();
    mp.set(0, 1);
    let sum = 0, count = 0;
    for (const x of nums) {
        sum += x;
        count += mp.get(sum - k) || 0;
        mp.set(sum, (mp.get(sum) || 0) + 1);
    }
    return count;
}"""
    )
]

# 20269: Count with given XOR
BATCH3_SOLUTIONS[20269] = [
    make_app("20269-optimal", "1. Optimal Approach (Prefix XOR Hash Map)", "Optimal Approach", "OPTIMAL", "Prefix XOR Property",
        "If prefixXor ^ target = X was seen f times, then f subarrays ending at current index have XOR equal to target.",
        ["1. mp[0] = 1, pref = 0, count = 0.", "2. For x in arr: pref ^= x; count += mp[pref ^ target]; mp[pref]++.", "3. Return count."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    long long subarrayXor(vector<int>& arr, int k) {
        unordered_map<int, int> mp;
        mp[0] = 1;
        long long count = 0, pref = 0;
        for (int x : arr) {
            pref ^= x;
            if (mp.find(pref ^ k) != mp.end()) count += mp[pref ^ k];
            mp[pref]++;
        }
        return count;
    }
};""",
        """import java.util.*;
public class Solution {
    public long subarrayXor(int[] arr, int k) {
        Map<Integer, Integer> mp = new HashMap<>();
        mp.put(0, 1);
        long count = 0;
        int pref = 0;
        for (int x : arr) {
            pref ^= x;
            count += mp.getOrDefault(pref ^ k, 0);
            mp.put(pref, freq(mp, pref) + 1);
        }
        return count;
    }
    private int freq(Map<Integer, Integer> m, int k) {
        return m.getOrDefault(k, 0);
    }
}""",
        """class Solution:
    def subarrayXor(self, arr: list[int], k: int) -> int:
        from collections import defaultdict
        mp = defaultdict(int)
        mp[0] = 1
        pref = count = 0
        for x in arr:
            pref ^= x
            count += mp[pref ^ k]
            mp[pref] += 1
        return count""",
        """function subarrayXor(arr: number[], k: number): number {
    const mp = new Map<number, number>();
    mp.set(0, 1);
    let count = 0, pref = 0;
    for (const x of arr) {
        pref ^= x;
        count += mp.get(pref ^ k) || 0;
        mp.set(pref, (mp.get(pref) || 0) + 1);
    }
    return count;
}"""
    )
]

print(f"Loaded {len(BATCH3_SOLUTIONS)} Batch 3 solutions!")
