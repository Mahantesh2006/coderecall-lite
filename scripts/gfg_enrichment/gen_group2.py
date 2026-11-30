import json
import os
import sys

# Load current authentic data
with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

# Group 2 database of authentic definitions
g2_defs = {
    # ---------------- SEARCHING ----------------
    20090: {
        "statement": "Searching is the process of locating a specific element or value within a data collection. Understand the difference between linear scan O(N) on unordered data and divide-and-conquer binary search O(log N) on ordered domains.",
        "examples": [{"input": "arr = [10, 50, 30, 70, 80, 20], target = 30", "output": "2", "explanation": "Target 30 is found at index 2."}],
        "title": "Linear and Binary Search Fundamentals",
        "intuition": "Examine elements sequentially when unsorted. On sorted collections, compare target with midpoint to eliminate half the candidate search space.",
        "steps": ["1. Check if array is sorted.", "2. If sorted, initialize low = 0, high = n - 1 and halve search space iteratively.", "3. If unsorted, scan sequentially from index 0 to n - 1."]
    },
    20091: {
        "statement": "Given an array arr of n integers, find and return the largest (maximum) element in the array.",
        "examples": [{"input": "arr = [1, 8, 7, 56, 90]", "output": "90", "explanation": "90 is the largest integer present in the array."}],
        "title": "Single Pass Linear Scan",
        "intuition": "Maintain the maximum value observed so far across a single pass over the array.",
        "steps": ["1. Initialize max_val with arr[0].", "2. Iterate through elements from index 1 to n - 1.", "3. If arr[i] > max_val, update max_val = arr[i].", "4. Return max_val."]
    },
    20092: {
        "statement": "Given an array of integers arr, return the second largest distinct element in the array. If no such element exists (e.g. all elements are identical or array size < 2), return -1.",
        "examples": [{"input": "arr = [12, 35, 1, 10, 34, 1]", "output": "34", "explanation": "The largest distinct element is 35 and the second largest is 34."}],
        "title": "Simultaneous Dual Maxima Tracking",
        "intuition": "Track first and second largest elements in a single pass without sorting.",
        "steps": ["1. Initialize first = -1, second = -1.", "2. Traverse array: if x > first, second = first and first = x; else if x > second and x < first, second = x.", "3. Return second."]
    },
    20093: {
        "statement": "Given an array of integers arr, find all points that are local minima (smaller than adjacent neighbors) and local maxima (greater than adjacent neighbors).",
        "examples": [{"input": "arr = [10, 20, 15, 14, 115]", "output": "Local Maxima: [20, 115], Local Minima: [10, 14]", "explanation": "20 is greater than 10 and 15; 14 is smaller than 15 and 115."}],
        "title": "Neighbor Boundary Comparison",
        "intuition": "Inspect each element relative to its left neighbor (if present) and right neighbor (if present).",
        "steps": ["1. Check boundary elements arr[0] and arr[n-1] with their single neighbor.", "2. For interior elements 1 to n-2, compare arr[i] with arr[i-1] and arr[i+1].", "3. Classify as local min, local max, or neither."]
    },
    20094: {
        "statement": "Given a sorted array of distinct integers arr and a target value, return the index if target is found. If not, return the index where it would be if it were inserted in order. Solve in O(log N).",
        "examples": [{"input": "arr = [1, 3, 5, 6], target = 5", "output": "2", "explanation": "5 is found at index 2."}, {"input": "arr = [1, 3, 5, 6], target = 2", "output": "1", "explanation": "2 should be inserted at index 1."}],
        "title": "Lower Bound Binary Search",
        "intuition": "Binary search for the smallest index where arr[i] >= target.",
        "steps": ["1. Initialize l = 0, r = n - 1, ans = n.", "2. While l <= r, mid = l + (r - l) / 2.", "3. If arr[mid] >= target, record ans = mid and shrink r = mid - 1; else l = mid + 1.", "4. Return ans."]
    },
    20097: {
        "statement": "Given a sorted array where every element appears exactly twice except for one unique element that appears once, find and return that single element in O(log N) time and O(1) auxiliary space.",
        "examples": [{"input": "arr = [1, 1, 2, 3, 3, 4, 4, 8, 8]", "output": "2", "explanation": "2 appears only once while all other elements appear twice."}],
        "title": "Index Parity Binary Search",
        "intuition": "Before the unique element, duplicate pairs start at even indices. After the unique element, duplicate pairs start at odd indices.",
        "steps": ["1. Initialize l = 0, r = n - 2.", "2. Compute mid = l + (r - l) / 2.", "3. If arr[mid] == arr[mid ^ 1], search right: l = mid + 1; else search left: r = mid - 1.", "4. Return arr[l]."]
    },
    20098: {
        "statement": "Given an array arr of size n - 1 containing distinct integers from 1 to n, find the single missing number in O(N) time and O(1) extra space.",
        "examples": [{"input": "arr = [1, 2, 4, 6, 3, 7, 8], n = 8", "output": "5", "explanation": "5 is missing from the sequence 1 to 8."}],
        "title": "Expected Sum Difference",
        "intuition": "Sum of numbers from 1 to n is n * (n + 1) / 2. The difference between this expected sum and the array sum is the missing number.",
        "steps": ["1. Calculate expected = n * (n + 1) / 2.", "2. Compute the sum of all elements in arr.", "3. Return expected - array_sum."]
    },
    20099: {
        "statement": "Given a sorted array arr of n integers and a target value x, return the frequency of occurrence of x in arr in O(log N) time.",
        "examples": [{"input": "arr = [1, 1, 2, 2, 2, 2, 3], x = 2", "output": "4", "explanation": "2 appears 4 times in the array."}],
        "title": "First and Last Occurrence Binary Search",
        "intuition": "Find the first occurrence index using lower_bound and the last occurrence index using upper_bound. The count is last - first + 1.",
        "steps": ["1. Binary search to find the first index where arr[i] == x.", "2. Binary search to find the last index where arr[i] == x.", "3. If x is not found return 0, else return last - first + 1."]
    },
    20100: {
        "statement": "Given an m x n matrix where every row is sorted in non-decreasing order and the first element of each row is strictly greater than the last element of the previous row, determine if target exists in O(log(m * n)) time.",
        "examples": [{"input": "matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3", "output": "true", "explanation": "3 is present at row 0, column 1."}],
        "title": "Virtual 1D Array Binary Search",
        "intuition": "Treat the m x n 2D matrix as a virtual 1D sorted array of length m * n. Cell index mid maps to row = mid / n and col = mid % n.",
        "steps": ["1. Initialize low = 0, high = m * n - 1.", "2. Compute mid = low + (high - low) / 2.", "3. Compare matrix[mid / n][mid % n] with target; branch left or right accordingly."]
    },
    20101: {
        "statement": "Given a rotated sorted array nums of distinct values and an integer target, return the index of target if found, else -1 in O(log N) time.",
        "examples": [{"input": "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", "output": "4", "explanation": "0 is located at index 4."}],
        "title": "Sorted Half Partitioning Binary Search",
        "intuition": "At any midpoint in a rotated sorted array, at least one of the two halves [low..mid] or [mid..high] is guaranteed to be strictly sorted.",
        "steps": ["1. If nums[low] <= nums[mid], the left half is sorted. Check if target lies within [nums[low], nums[mid]].", "2. Otherwise the right half is sorted. Check if target lies within [nums[mid], nums[high]].", "3. Narrow the search space to the appropriate half."]
    },
    20102: {
        "statement": "Given a rotated sorted array nums that may contain duplicates and a target value, return true if target exists in nums, or false if it does not.",
        "examples": [{"input": "nums = [2, 5, 6, 0, 0, 1, 2], target = 0", "output": "true", "explanation": "0 is present in nums."}],
        "title": "Duplicate Truncation Binary Search",
        "intuition": "When nums[low] == nums[mid] == nums[high], we cannot determine which half is sorted. Safely shrink search boundaries by incrementing low and decrementing high.",
        "steps": ["1. If nums[mid] == target, return true.", "2. If nums[low] == nums[mid] == nums[high], low++, high-- and continue.", "3. Apply sorted half partition on remaining range."]
    },
    20103: {
        "statement": "Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array sorted in ascending order.",
        "examples": [{"input": "arr = [1, 2, 3, 4, 5], k = 4, x = 3", "output": "[1, 2, 3, 4]", "explanation": "The 4 closest integers to 3 are 1, 2, 3, and 4."}],
        "title": "Binary Search on Window Left Boundary",
        "intuition": "Binary search for the optimal left boundary l in range [0, n - k]. Compare distance x - arr[mid] with arr[mid + k] - x to decide window shift.",
        "steps": ["1. Set l = 0, r = n - k.", "2. While l < r: if x - arr[mid] > arr[mid + k] - x, set l = mid + 1; else r = mid.", "3. Return sub-array arr[l..l+k-1]."]
    },
    20104: {
        "statement": "Given an array arr where each element was originally sorted but has been moved to at most one position away (i.e. arr[i] may be at index i, i - 1, or i + 1), search for a given target x and return its index. Return -1 if not found. Solve in O(log N).",
        "examples": [{"input": "arr = [10, 3, 40, 20, 50, 80, 70], target = 40", "output": "2", "explanation": "40 is present at index 2."}],
        "title": "Tri-Point Midpoint Comparison",
        "intuition": "Compare target with arr[mid], arr[mid - 1], and arr[mid + 1]. If no match, step by 2 in either direction.",
        "steps": ["1. If arr[mid] == target return mid.", "2. Check arr[mid - 1] and arr[mid + 1] if within bounds.", "3. If target < arr[mid], r = mid - 2; else l = mid + 2."]
    },
    20105: {
        "statement": "A peak element is an element that is strictly greater than its neighbors. Given an integer array nums where nums[i] != nums[i + 1] for all valid i, find a peak element and return its index in O(log N) time.",
        "examples": [{"input": "nums = [1, 2, 3, 1]", "output": "2", "explanation": "3 is a peak element at index 2."}],
        "title": "Slope Climbing Binary Search",
        "intuition": "If nums[mid] < nums[mid + 1], an ascending slope exists to the right, guaranteeing at least one peak in [mid + 1, r]. Otherwise, a peak exists in [l, mid].",
        "steps": ["1. l = 0, r = n - 1.", "2. If nums[mid] < nums[mid + 1], l = mid + 1; else r = mid.", "3. Return l."]
    },
    20106: {
        "statement": "A peak element in a 2D grid is an element that is strictly greater than all of its adjacent neighbors to the left, right, top, and bottom. Find any peak element and return its coordinates [row, col] in O(m * log n) time.",
        "examples": [{"input": "mat = [[1, 4], [3, 2]]", "output": "[0, 1]", "explanation": "4 at [0, 1] is greater than 1 (left) and 2 (bottom)."}],
        "title": "Binary Search on Columns with Global Row Maximum",
        "intuition": "Find the maximum element in middle column mid. If it is greater than left and right neighbors, it is a 2D peak.",
        "steps": ["1. l = 0, r = n - 1.", "2. Find row with max value in column mid.", "3. Compare with adjacent columns and binary search left or right."]
    },
    20107: {
        "statement": "Given a sorted array arr of integers and a range [L, R], count the number of elements x in arr such that L <= x <= R.",
        "examples": [{"input": "arr = [1, 3, 5, 7, 9], L = 3, R = 8", "output": "3", "explanation": "Elements in range [3, 8] are 3, 5, 7 (3 elements)."}],
        "title": "Upper Bound Minus Lower Bound",
        "intuition": "Use binary search to find the first position >= L and the first position > R. The count is upper_bound(R) - lower_bound(L).",
        "steps": ["1. low = lower_bound(arr, L).", "2. high = upper_bound(arr, R).", "3. Return high - low."]
    },
    20108: {
        "statement": "Given an array arr of positive integers sorted in strictly increasing order and an integer k, return the kth positive integer that is missing from this array. Solve in O(log N) time.",
        "examples": [{"input": "arr = [2, 3, 4, 7, 11], k = 5", "output": "9", "explanation": "The missing positive numbers are [1, 5, 6, 8, 9, 10, ...]. The 5th missing is 9."}],
        "title": "Missing Count Monotonicity Binary Search",
        "intuition": "At index i, the number of missing positive integers is arr[i] - (i + 1). Use binary search to find the largest index where missing < k.",
        "steps": ["1. l = 0, r = n - 1.", "2. missing = arr[mid] - (mid + 1).", "3. If missing < k, l = mid + 1; else r = mid - 1.", "4. Return l + k."]
    },
    20109: {
        "statement": "Given an n x m matrix where every row and column is sorted in increasing order, search for a target value x. Return true if found, else false. Solve in O(n + m) time.",
        "examples": [{"input": "mat = [[10, 20, 30, 40], [15, 25, 35, 45], [27, 29, 37, 48]], x = 29", "output": "true", "explanation": "29 is found at row 2, column 1."}],
        "title": "Top-Right Corner Staircase Traversal",
        "intuition": "Start at the top-right corner. If value > target move left; if value < target move down.",
        "steps": ["1. r = 0, c = m - 1.", "2. While r < n and c >= 0: if mat[r][c] == x return true.", "3. If mat[r][c] > x, c--; else r++.", "4. Return false."]
    },
    20110: {
        "statement": "Given a positive integer n, find and return its square root rounded down to the nearest integer (floor(sqrt(n))). Solve in O(log n) time.",
        "examples": [{"input": "n = 11", "output": "3", "explanation": "The square root of 11 is approximately 3.3166, whose floor is 3."}],
        "title": "Binary Search on Value Domain",
        "intuition": "The integer square root of n lies in [1, n]. If mid * mid <= n, mid is a candidate answer and we search higher.",
        "steps": ["1. l = 1, r = n, ans = 0.", "2. While l <= r: mid = l + (r - l) / 2.", "3. If mid * mid <= n: ans = mid, l = mid + 1; else r = mid - 1.", "4. Return ans."]
    },
    20111: {
        "statement": "Given two numbers n and m, find the nth root of m (i.e. an integer x such that x^n = m). If no such integer exists, return -1.",
        "examples": [{"input": "n = 3, m = 27", "output": "3", "explanation": "3^3 = 27, so the 3rd root of 27 is 3."}],
        "title": "Power Binary Search",
        "intuition": "Binary search on [1, m]. Compute mid^n safely handling overflow to test if mid^n == m.",
        "steps": ["1. l = 1, r = m.", "2. If mid^n == m return mid.", "3. If mid^n < m, l = mid + 1; else r = mid - 1.", "4. Return -1 if not found."]
    },
    20112: {
        "statement": "Given two positive integers x and y, determine whether y is a power of x (i.e. x^k = y for some non-negative integer k).",
        "examples": [{"input": "x = 10, y = 1000", "output": "true", "explanation": "10^3 = 1000, so 1000 is a power of 10."}],
        "title": "Logarithmic Repeated Division",
        "intuition": "Repeatedly divide y by x as long as y is divisible by x. If y becomes 1, it is a power of x.",
        "steps": ["1. If x == 1, return y == 1.", "2. While y % x == 0, divide y /= x.", "3. Return y == 1."]
    },
    20113: {
        "statement": "Given an array arr of integers and an integer k, select k elements such that the minimum difference between any pair of selected elements is maximized. Return this maximum possible minimum difference.",
        "examples": [{"input": "arr = [1, 2, 8, 4, 9], k = 3", "output": "3", "explanation": "Pick elements [1, 4, 8] or [1, 4, 9]. The minimum difference is 3."}],
        "title": "Binary Search on Answer (Aggressive Cows)",
        "intuition": "Sort the array. Binary search for distance d in [1, max - min]. Check greedily if k elements can be picked with gap >= d.",
        "steps": ["1. Sort array arr.", "2. low = 1, high = arr[n-1] - arr[0].", "3. Test if distance mid can place k elements.", "4. If feasible, record ans = mid and increase low; else decrease high."]
    },
    20114: {
        "statement": "Given a number n, find the smallest non-negative integer whose factorial has at least n trailing zeroes.",
        "examples": [{"input": "n = 1", "output": "5", "explanation": "5! = 120 has 1 trailing zero."}],
        "title": "Binary Search on Legendre's Formula",
        "intuition": "Trailing zeroes in x! equals sum(floor(x / 5^k)). This count is monotonically increasing with x, allowing binary search on [0, 5*n].",
        "steps": ["1. Helper countZeroes(x) computes floor(x/5) + floor(x/25) + ...", "2. Binary search low = 0, high = 5 * n.", "3. Find smallest x with countZeroes(x) >= n."]
    },
    20115: {
        "statement": "Given an array of books arr where arr[i] denotes the number of pages in the i-th book, and an integer m representing students, allocate books to m students such that maximum pages assigned to a student is minimized. Each student must get at least one book and books must be allocated contiguously.",
        "examples": [{"input": "arr = [12, 34, 67, 90], m = 2", "output": "113", "explanation": "Allocation: [12, 34, 67] (113 pages) and [90] (90 pages). Maximum pages is 113."}],
        "title": "Binary Search on Allocation Capacity",
        "intuition": "Answer lies in [max(arr), sum(arr)]. Binary search for capacity C and greedily check if books can be allocated to <= m students.",
        "steps": ["1. If m > n return -1.", "2. low = max(arr), high = sum(arr).", "3. While low <= high: check feasibility of mid; update low or high.", "4. Return low."]
    },
    20116: {
        "statement": "Koko loves to eat bananas. There are piles of bananas, where piles[i] is the number of bananas in the i-th pile. Return the minimum integer speed k such that Koko can eat all bananas within h hours.",
        "examples": [{"input": "piles = [3, 6, 7, 11], h = 8", "output": "4", "explanation": "At speed 4, Koko takes 1 + 2 + 2 + 3 = 8 hours to finish all bananas."}],
        "title": "Binary Search on Eating Rate",
        "intuition": "Eating speed k ranges from 1 to max(piles). Hours needed is sum(ceil(p / k)). As speed increases, hours decrease monotonically.",
        "steps": ["1. low = 1, high = max(piles).", "2. While low <= high: compute total hours at speed mid.", "3. If hours <= h, ans = mid and high = mid - 1; else low = mid + 1.", "4. Return ans."]
    },
    20118: {
        "statement": "Given an r x c row-wise sorted matrix where r and c are odd numbers, find the median of the matrix in O(32 * r * log c) time.",
        "examples": [{"input": "matrix = [[1, 3, 5], [2, 6, 9], [3, 6, 9]]", "output": "5", "explanation": "Sorted elements: [1, 2, 3, 3, 5, 6, 6, 9, 9]. Median is 5."}],
        "title": "Binary Search on Value Range with Row Upper Bounds",
        "intuition": "The median has exactly (r * c) / 2 elements smaller than or equal to it. Binary search the value range [min, max] and count elements <= mid across all rows using upper_bound.",
        "steps": ["1. low = min element, high = max element, target = (r * c + 1) / 2.", "2. While low <= high: count = sum(upper_bound(row, mid)).", "3. If count < target, low = mid + 1; else high = mid - 1.", "4. Return low."]
    },
    20119: {
        "statement": "Given an n x n matrix where each row and column is sorted in ascending order, find the kth smallest element in the matrix.",
        "examples": [{"input": "matrix = [[1, 5, 9], [10, 11, 13], [12, 13, 15]], k = 8", "output": "13", "explanation": "The 8th smallest element is 13."}],
        "title": "Binary Search on Value with Staircase Counting",
        "intuition": "Binary search on range [mat[0][0], mat[n-1][n-1]]. Count elements <= mid in O(n) using staircase traversal from bottom-left.",
        "steps": ["1. low = mat[0][0], high = mat[n-1][n-1].", "2. Count elements <= mid using staircase traversal.", "3. If count < k, low = mid + 1; else high = mid - 1.", "4. Return low."]
    },
    20120: {
        "statement": "You are given an integer array bloomDay, an integer m and an integer k. You want to make m bouquets. To make a bouquet, you need to use k adjacent flowers from the garden. Return the minimum number of days you need to wait to make m bouquets, or -1 if impossible.",
        "examples": [{"input": "bloomDay = [1, 10, 3, 10, 2], m = 3, k = 1", "output": "3", "explanation": "On day 3, flowers at indices 0, 2, 4 are bloomed, giving 3 bouquets of 1 flower."}],
        "title": "Binary Search on Days",
        "intuition": "If m * k > n, return -1. Otherwise, binary search for day D in [min(bloomDay), max(bloomDay)] and greedily count adjacent bloomed flowers.",
        "steps": ["1. If (long)m * k > n return -1.", "2. low = min(bloomDay), high = max(bloomDay).", "3. Check if day mid can make >= m bouquets.", "4. Update low or high accordingly."]
    },
    20121: {
        "statement": "Nearly everyone knows the Multiplication Table. Given m and n, the table contains m * n values where table[i][j] = i * j (1-indexed). Find the kth smallest number in the table.",
        "examples": [{"input": "m = 3, n = 3, k = 5", "output": "3", "explanation": "Table elements sorted: [1, 2, 2, 3, 3, 4, 6, 6, 9]. The 5th smallest is 3."}],
        "title": "Binary Search with Row Division Counting",
        "intuition": "In row i, number of values <= mid is min(mid / i, n). Sum this count over all rows i from 1 to m.",
        "steps": ["1. low = 1, high = m * n.", "2. count = sum(min(mid // i, n) for i in range(1, m+1)).", "3. If count < k, low = mid + 1; else high = mid.", "4. Return low."]
    },
    20122: {
        "statement": "Given an array arr of n integers and an integer k, maximize the median of the array after performing at most k increment operations on array elements.",
        "examples": [{"input": "arr = [1, 3, 5], k = 2", "output": "5", "explanation": "Increment median 3 by 2 to get [1, 5, 5], median is 5."}],
        "title": "Binary Search on Target Median",
        "intuition": "Sort the array. Only elements from index n/2 to n-1 need to be raised to reach a target median M. Count required increments and binary search M.",
        "steps": ["1. Sort arr.", "2. Operations needed to make median M is sum(max(0, M - arr[i])) for i from n/2 to n-1.", "3. Binary search for maximum M where cost <= k."]
    },
    20123: {
        "statement": "Given n orders and an array of chief ranks, find the minimum time needed to fulfill all n orders. A chef with rank R takes R * (1 + 2 + ... + k) time to make k items.",
        "examples": [{"input": "n = 10, ranks = [1, 2, 3, 4]", "output": "12", "explanation": "In 12 units of time, chef 1 makes 4, chef 2 makes 3, chef 3 makes 2, chef 4 makes 1 (total 10 items)."}],
        "title": "Binary Search on Fulfillment Time",
        "intuition": "Binary search time T. In time T, a chef with rank R can make floor((-1 + sqrt(1 + 8*T/R)) / 2) donuts.",
        "steps": ["1. low = 0, high = min_rank * n * (n + 1) / 2.", "2. For given mid, sum items made by all chefs.", "3. If total >= n, ans = mid and high = mid - 1; else low = mid + 1."]
    },
    20124: {
        "statement": "Given heights of towers, find the minimum cost to equalize all tower heights if changing height by 1 unit costs given values.",
        "examples": [{"input": "heights = [1, 2, 3], cost = [10, 100, 1000]", "output": "120", "explanation": "Equalizing to height 3 gives cost 10 * 2 + 100 * 1 = 120."}],
        "title": "Ternary Search / Weighted Median",
        "intuition": "The cost function is convex. We can find the optimal height using weighted median or binary/ternary search.",
        "steps": ["1. Binary search target height between min and max heights.", "2. Evaluate cost at height h and h + 1 to determine gradient.", "3. Return minimal total cost."]
    },
    20125: {
        "statement": "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays in O(log(min(m, n))) time.",
        "examples": [{"input": "nums1 = [1, 3], nums2 = [2]", "output": "2.0", "explanation": "Merged array = [1, 2, 3] and median is 2.0."}],
        "title": "Binary Search on Partition Cut",
        "intuition": "Partition both arrays such that left half has (m + n + 1) / 2 elements and all left elements <= all right elements.",
        "steps": ["1. Binary search partition cut on smaller array.", "2. Derive cut in second array.", "3. Verify boundary conditions max(left) <= min(right)."]
    },
    20126: {
        "statement": "Given two sorted arrays arr1 and arr2 of size m and n respectively, and an element k, find the element that would be at the kth position in the merged sorted array.",
        "examples": [{"input": "arr1 = [2, 3, 6, 7, 9], arr2 = [1, 4, 8, 10], k = 5", "output": "6", "explanation": "Merged sorted: [1, 2, 3, 4, 6, 7, 8, 9, 10]. 5th element is 6."}],
        "title": "Partition Binary Search for Kth Element",
        "intuition": "Binary search number of elements taken from arr1 in range [max(0, k - n), min(k, m)].",
        "steps": ["1. cut1 in [max(0, k - n), min(k, m)], cut2 = k - cut1.", "2. Compare l1, l2 with r1, r2.", "3. Return max(l1, l2) when partition is valid."]
    },

    # ---------------- SORTING ----------------
    20127: {
        "statement": "Sorting is the algorithmic technique of rearranging a sequence of elements into a specified order (e.g. ascending numerical or lexicographical). Master comparison sorts (Merge, Quick, Heap) and linear-time non-comparison sorts (Counting, Radix).",
        "examples": [{"input": "arr = [4, 1, 3, 9, 7]", "output": "[1, 3, 4, 7, 9]", "explanation": "Array elements rearranged in ascending order."}],
        "title": "Sorting Paradigms Overview",
        "intuition": "Comparison-based sorting has an information-theoretic lower bound of Omega(N log N). Divide and conquer (Merge/Quick sort) achieves optimal average performance.",
        "steps": ["1. Choose sorting strategy based on data constraints.", "2. Use divide-and-conquer for general data; counting/radix for bounded integer domains."]
    },
    20128: {
        "statement": "Given an unsorted array of integers, sort the array into a wave-like array such that arr[0] >= arr[1] <= arr[2] >= arr[3] <= arr[4]...",
        "examples": [{"input": "arr = [1, 2, 3, 4, 5]", "output": "[2, 1, 4, 3, 5]", "explanation": "2 >= 1 <= 4 >= 3 <= 5 forms a valid wave array."}],
        "title": "Single Pass Even Index Swap",
        "intuition": "Traverse all even positioned elements. Ensure each even positioned element is greater than or equal to both its adjacent odd neighbors.",
        "steps": ["1. Iterate through even indices i = 0, 2, 4, ...", "2. If arr[i] < arr[i-1], swap arr[i] and arr[i-1].", "3. If arr[i] < arr[i+1], swap arr[i] and arr[i+1]."]
    },
    20129: {
        "statement": "Given an array of strings arr, sort the strings in ascending order according to their lengths. If two strings have identical lengths, preserve their relative order.",
        "examples": [{"input": "arr = [\"You\", \"are\", \"beautiful\", \"looking\"]", "output": "[\"You\", \"are\", \"looking\", \"beautiful\"]", "explanation": "\"You\" and \"are\" have length 3, \"looking\" has 7, \"beautiful\" has 9."}],
        "title": "Stable Custom Comparator Sort",
        "intuition": "Sort using a stable comparator comparing string lengths (a.length() < b.length()).",
        "steps": ["1. Use stable sort with comparator comparing string length.", "2. Preserve original order for strings of equal length."]
    },
    20130: {
        "statement": "Given an unsorted array of integers arr, find the minimum absolute difference between any two elements in the array.",
        "examples": [{"input": "arr = [2, 4, 5, 9, 7]", "output": "1", "explanation": "Minimum difference is between 4 and 5 (5 - 4 = 1)."}],
        "title": "Sort and Adjacent Scan",
        "intuition": "The two closest elements in any collection will be adjacent when the collection is sorted.",
        "steps": ["1. Sort the array arr.", "2. Scan adjacent pairs arr[i] - arr[i-1].", "3. Return the minimum difference found."]
    },
    20131: {
        "statement": "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
        "examples": [{"input": "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]", "output": "[[1, 6], [8, 10], [15, 18]]", "explanation": "Intervals [1, 3] and [2, 6] overlap, merging into [1, 6]."}],
        "title": "Start-Time Sorting and Interval Merging",
        "intuition": "Sort intervals by start time. If the current interval start is <= last merged interval end, extend the end; otherwise append a new interval.",
        "steps": ["1. Sort intervals by start time.", "2. For each interval, compare start with current end.", "3. Merge if overlapping, else start new interval."]
    },
    20132: {
        "statement": "Given a list of non-negative integers arr, arrange them such that they form the largest possible number and return it as a string.",
        "examples": [{"input": "arr = [3, 30, 34, 5, 9]", "output": "\"9534330\"", "explanation": "Concatenating 9 + 5 + 34 + 3 + 30 yields the maximum value 9534330."}],
        "title": "Custom Lexicographical Concatenation Comparator",
        "intuition": "For any two string representations A and B, sort based on whether (B + A) < (A + B).",
        "steps": ["1. Convert numbers to strings.", "2. Sort using comparator: A + B vs B + A.", "3. Join and handle edge case where leading digit is '0'."]
    },
    20133: {
        "statement": "Tywin Lannister needs to win a war. Given an array of castle troop counts and a lucky number k, determine the minimum number of extra soldiers Tywin needs to add such that at least ceil(n / 2) castles have troop counts divisible by k.",
        "examples": [{"input": "arr = [2, 3, 4, 9, 8, 7], k = 4", "output": "1", "explanation": "Castles 4 and 8 are already divisible by 4. Need 1 more: adding 1 soldier to castle 3 gives 4, achieving 3 castles divisible by 4."}],
        "title": "Greedy Remainder Deficit Sorting",
        "intuition": "For each castle, the cost to make it divisible by k is (k - (arr[i] % k)) % k. Sort these costs ascending and greedily take the smallest until ceil(n / 2) castles are satisfied.",
        "steps": ["1. Compute deficits for each castle.", "2. Sort deficits ascending.", "3. Sum smallest ceil(n / 2) deficits."]
    },
    20134: {
        "statement": "In a candy store, there are n different candies of given costs. An offer states that for every candy you buy at cost, you can get k other candies for free. Find the minimum and maximum amount needed to buy all n candies.",
        "examples": [{"input": "candies = [3, 2, 1, 4], k = 2", "output": "[3, 7]", "explanation": "Min cost: Buy 1 (free 4, 3), buy 2 (free remaining) -> 1 + 2 = 3. Max cost: Buy 4 (free 1, 2), buy 3 -> 4 + 3 = 7."}],
        "title": "Two-Pointer Greedy Extremes",
        "intuition": "Sort candies. For minimum cost, buy cheapest from the left and take k most expensive from the right for free. For maximum cost, reverse the strategy.",
        "steps": ["1. Sort candies ascending.", "2. Min cost: buy from left, decrement right by k.", "3. Max cost: buy from right, increment left by k."]
    },
    20135: {
        "statement": "Given prices of n candies, calculate the minimum and maximum money needed to acquire all candies when buying 1 candy allows taking up to k candies of any cost for free.",
        "examples": [{"input": "candies = [3, 2, 1, 4, 5], k = 4", "output": "[1, 5]", "explanation": "Buying cheapest (1) gives all 4 others free. Buying dearest (5) gives all 4 others free."}],
        "title": "Greedy Boundary Consumption",
        "intuition": "Sorting the array allows choosing the optimal items to purchase while eliminating the most expensive/cheapest items as freebies.",
        "steps": ["1. Sort array.", "2. Greedily pair each purchase with k free candies from the opposite end."]
    },
    20136: {
        "statement": "Given an array of meeting time intervals consisting of start and end times [[s1, e1], [s2, e2], ...], determine if a person could attend all meetings without overlap.",
        "examples": [{"input": "intervals = [[0, 30], [5, 10], [15, 20]]", "output": "false", "explanation": "Meeting [0, 30] conflicts with [5, 10] and [15, 20]."}],
        "title": "Start Time Sort and Overlap Check",
        "intuition": "Sort meetings by start time. If meeting i starts before meeting i - 1 finishes (intervals[i][0] < intervals[i-1][1]), an overlap occurs.",
        "steps": ["1. Sort intervals by start time.", "2. For each meeting i from 1 to n - 1, verify intervals[i][0] >= intervals[i-1][1].", "3. Return false if any conflict occurs, else true."]
    },
    20137: {
        "statement": "Given a set of non-overlapping intervals sorted by their start time, insert a new interval into the intervals (merge if necessary) so that the list remains sorted and non-overlapping.",
        "examples": [{"input": "intervals = [[1, 3], [6, 9]], newInterval = [2, 5]", "output": "[[1, 5], [6, 9]]", "explanation": "New interval [2, 5] overlaps with [1, 3], producing [1, 5]."}],
        "title": "Three-Phase Linear Insertion",
        "intuition": "Add all intervals ending before newInterval starts. Then merge all overlapping intervals with newInterval. Finally append remaining intervals.",
        "steps": ["1. Append intervals with end < newInterval.start.", "2. Merge overlapping intervals: newInterval.start = min, newInterval.end = max.", "3. Append merged interval and all remaining intervals."]
    },
    20138: {
        "statement": "There are n seats and n passengers. You are given an array seats and an array passengers. In one move, you can increase or decrease the position of the i-th passenger by 1. Return the minimum number of moves required to seat each passenger in a seat such that no two passengers are in the same seat.",
        "examples": [{"input": "seats = [3, 1, 5], passengers = [2, 7, 4]", "output": "4", "explanation": "Match passengers [2, 4, 7] with seats [1, 3, 5]: |2-1| + |4-3| + |7-5| = 1 + 1 + 2 = 4."}],
        "title": "Dual Sort Greedy Matching",
        "intuition": "Sorting both seats and passengers guarantees that matching the i-th passenger to the i-th seat minimizes total absolute distance.",
        "steps": ["1. Sort seats and passengers arrays.", "2. Sum abs(seats[i] - passengers[i]) for all i.", "3. Return total sum."]
    },
    20139: {
        "statement": "Given an array arr of n integers, find the maximum value of sum(i * arr[i]) among all possible rotations of the given array.",
        "examples": [{"input": "arr = [8, 3, 1, 2]", "output": "29", "explanation": "Rotations: [8,3,1,2]=11, [3,1,2,8]=29, [1,2,8,3]=23, [2,8,3,1]=17. Maximum is 29."}],
        "title": "Rotation Contribution Recurrence",
        "intuition": "When rotating the array, R_j = R_{j-1} + sum(arr) - n * arr[n - j]. Compute initial R_0 and update in O(1) per rotation.",
        "steps": ["1. Compute S = sum(arr) and R_0 = sum(i * arr[i]).", "2. For each rotation, R_j = R_{j-1} + S - n * arr[n - j].", "3. Track and return the maximum value."]
    },
    20141: {
        "statement": "Given an array arr containing only 0s and 1s, segregate the 0s on the left side and 1s on the right side in a single pass O(N) time.",
        "examples": [{"input": "arr = [0, 1, 0, 1, 1, 1, 0]", "output": "[0, 0, 0, 1, 1, 1, 1]", "explanation": "All 0s moved to the left and 1s to the right."}],
        "title": "Two-Pointer Inward Partition",
        "intuition": "Maintain left pointer seeking 1 and right pointer seeking 0. Swap when left < right.",
        "steps": ["1. left = 0, right = n - 1.", "2. Advance left while arr[left] == 0; decrement right while arr[right] == 1.", "3. Swap arr[left] and arr[right] if left < right."]
    },
    20142: {
        "statement": "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements in-place in O(N) time.",
        "examples": [{"input": "nums = [0, 1, 0, 3, 12]", "output": "[1, 3, 12, 0, 0]", "explanation": "Non-zero elements retain order [1, 3, 12] with zeroes at end."}],
        "title": "Two-Pointer Non-Zero Compaction",
        "intuition": "Maintain insertPos pointer for next non-zero. When encountering a non-zero, swap with insertPos and increment.",
        "steps": ["1. insertPos = 0.", "2. Traverse i from 0 to n-1: if nums[i] != 0, swap nums[insertPos++] and nums[i].", "3. All zeroes naturally migrate to end."]
    },
    20143: {
        "statement": "Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with colors in the order red (0), white (1), and blue (2). Solve in a single pass.",
        "examples": [{"input": "nums = [2, 0, 2, 1, 1, 0]", "output": "[0, 0, 1, 1, 2, 2]", "explanation": "Sorted into [0, 0, 1, 1, 2, 2]."}],
        "title": "Dutch National Flag Algorithm",
        "intuition": "Maintain three pointers: low, mid, and high. [0..low-1] are 0s, [low..mid-1] are 1s, and [high+1..n-1] are 2s.",
        "steps": ["1. low = 0, mid = 0, high = n - 1.", "2. If nums[mid] == 0: swap(low++, mid++).", "3. If nums[mid] == 1: mid++.", "4. If nums[mid] == 2: swap(mid, high--)."]
    },
    20145: {
        "statement": "Given two sorted arrays a and b of size n and m, return an array containing the union of both arrays in sorted order without duplicates.",
        "examples": [{"input": "a = [1, 2, 3, 4, 5], b = [1, 2, 3, 6, 7]", "output": "[1, 2, 3, 4, 5, 6, 7]", "explanation": "Distinct elements present across both arrays in sorted order."}],
        "title": "Two-Pointer Sorted Union Merge",
        "intuition": "Traverse both arrays with two pointers. Append the smaller element avoiding consecutive duplicate additions.",
        "steps": ["1. i = 0, j = 0.", "2. Compare a[i] and b[j], pick smaller, add to result if not already present at back.", "3. Flush remaining elements."]
    },
    20146: {
        "statement": "Given two sorted arrays a and b, find the intersection of the two arrays. The intersection should contain all common elements appearing in both arrays.",
        "examples": [{"input": "a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]", "output": "[2, 2, 4]", "explanation": "Common elements are 2, 2, and 4."}],
        "title": "Two-Pointer Sorted Intersection",
        "intuition": "Traverse with two pointers. If a[i] == b[j], record match and advance both. If a[i] < b[j], advance i; else advance j.",
        "steps": ["1. i = 0, j = 0.", "2. If a[i] == b[j]: record element, i++, j++.", "3. If a[i] < b[j]: i++; else j++."]
    },
    20147: {
        "statement": "Given two sorted arrays arr1 and arr2 of size n and m, merge them in-place with O(1) extra space such that after merging, arr1 contains the first n smallest elements and arr2 contains the remaining m elements in sorted order.",
        "examples": [{"input": "arr1 = [1, 3, 5, 7], arr2 = [0, 2, 6, 8, 9]", "output": "arr1 = [0, 1, 2, 3], arr2 = [5, 6, 7, 8, 9]", "explanation": "Both arrays merged in sorted order without additional memory."}],
        "title": "Gap Method (Shell Sort Variant)",
        "intuition": "Initialize gap = ceil((n + m) / 2). Compare elements at distance gap, swapping if out of order, and halve the gap until gap reaches 0.",
        "steps": ["1. gap = ceil((n + m) / 2).", "2. Compare pairs at distance gap across arr1 and arr2.", "3. Reduce gap = ceil(gap / 2) until gap == 0."]
    },
    20148: {
        "statement": "Given arrival and departure times of all trains that reach a railway station, find the minimum number of platforms required for the railway station so that no train is kept waiting.",
        "examples": [{"input": "arr = [900, 940, 950, 1100, 1500, 1800], dep = [910, 1200, 1120, 1130, 1900, 2000]", "output": "3", "explanation": "At time 950-1100, 3 trains are simultaneously present at the station."}],
        "title": "Event Chronological Timeline Sorting",
        "intuition": "Sort arrival and departure times independently. A platform is needed whenever a train arrives before the earliest train departs.",
        "steps": ["1. Sort arrivals and departures.", "2. If arr[i] <= dep[j], plat++, i++; else plat--, j++.", "3. Track and return the maximum plat count."]
    },
    20149: {
        "statement": "Given an array of integers arr, count the number of inversions in the array. Two elements arr[i] and arr[j] form an inversion if arr[i] > arr[j] and i < j.",
        "examples": [{"input": "arr = [2, 4, 1, 3, 5]", "output": "3", "explanation": "The 3 inversions are (2, 1), (4, 1), and (4, 3)."}],
        "title": "Modified Merge Sort Inversion Counting",
        "intuition": "During the merge step of merge sort, when arr[j] < arr[i], arr[j] forms inversions with all remaining elements in the left sub-array (mid - i + 1).",
        "steps": ["1. Divide array recursively as in merge sort.", "2. In merge step, when an element from right sub-array is placed before left, add (mid - i + 1) to inversion count.", "3. Sum cross inversions with left and right inversions."]
    },
    20150: {
        "statement": "Given an array of distinct integers, find the surpasser count of each element. The surpasser count of arr[i] is the number of elements to its right that are strictly greater than arr[i].",
        "examples": [{"input": "arr = [2, 7, 5, 3, 0, 8, 1]", "output": "[4, 1, 1, 1, 2, 0, 0]", "explanation": "For 2: [7, 5, 3, 8] are 4 surpassers."}],
        "title": "Merge Sort with Inversion Inversion Tracking",
        "intuition": "During merge sort on pairs (value, original_index), count how many elements from the right half are greater when merging from right to left.",
        "steps": ["1. Store original indices alongside values.", "2. During merge step, track count of elements greater from the right.", "3. Accumulate surpasser counts for each original index."]
    },
    20151: {
        "statement": "Given an array of n distinct elements from 1 to n, sort the array in-place in O(N) time and O(1) memory using Cycle Sort.",
        "examples": [{"input": "arr = [3, 5, 2, 1, 4]", "output": "[1, 2, 3, 4, 5]", "explanation": "Elements sorted in-place with minimal writes."}],
        "title": "Cycle Sort In-Place Permutation",
        "intuition": "Place each element at its correct target index arr[i] - 1. If not at correct position, swap with the element currently occupying that position.",
        "steps": ["1. i = 0.", "2. correct_idx = arr[i] - 1.", "3. If arr[i] != arr[correct_idx], swap(arr[i], arr[correct_idx]); else i++."]
    },
    20152: {
        "statement": "Given an unsorted integer array nums, return the smallest missing positive integer in O(N) time and O(1) auxiliary space.",
        "examples": [{"input": "nums = [3, 4, -1, 1]", "output": "2", "explanation": "1 is in nums, but 2 is missing."}],
        "title": "Index As Hash Key Placement",
        "intuition": "The first missing positive must be in range [1, n + 1]. Place each valid value x at index x - 1.",
        "steps": ["1. For each i, while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i], swap nums[i] with nums[nums[i] - 1].", "2. Find first index where nums[i] != i + 1.", "3. Return i + 1 (or n + 1 if all present)."]
    },
    20153: {
        "statement": "Given an array of n distinct elements, find the minimum number of swaps required to sort the array in strictly ascending order.",
        "examples": [{"input": "arr = [2, 8, 5, 4]", "output": "1", "explanation": "Swap 8 with 4 to get [2, 4, 5, 8], which is sorted."}],
        "title": "Graph Cycle Decomposition",
        "intuition": "Pair elements with original indices and sort. View mapping from current index to target index as directed cycles. A cycle of length L requires L - 1 swaps.",
        "steps": ["1. Pair each element with its index: pairs[i] = (arr[i], i).", "2. Sort pairs by value.", "3. Traverse unvisited permutation cycles; for cycle size L, add L - 1 swaps."]
    },

    # ---------------- TWO-POINTER ----------------
    20201: {
        "statement": "The Two-Pointer Technique is an algorithmic paradigm that uses two indices to traverse a data structure simultaneously, typically converging from opposite ends or moving in tandem, achieving O(N) runtime by avoiding quadratic nested iterations.",
        "examples": [{"input": "arr = [1, 2, 3, 4, 6], target = 6", "output": "[2, 4]", "explanation": "Pointers at 2 and 4 sum to 6 in a single linear pass."}],
        "title": "Opposite End Converging Pointers",
        "intuition": "On sorted data, if current sum is too small, advance left pointer to increase sum; if too large, decrement right pointer to decrease sum.",
        "steps": ["1. Initialize left = 0, right = n - 1.", "2. Evaluate sum = arr[left] + arr[right].", "3. Adjust left or right based on comparison with target."]
    },
    20202: {
        "statement": "Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Return their 1-based indices.",
        "examples": [{"input": "numbers = [2, 7, 11, 15], target = 9", "output": "[1, 2]", "explanation": "2 + 7 = 9. Indices are 1 and 2."}],
        "title": "Two-Pointer Target Sum Search",
        "intuition": "Initialize left = 0 and right = n - 1. If numbers[left] + numbers[right] == target return indices. If < target left++; else right--.",
        "steps": ["1. left = 0, right = n - 1.", "2. sum = numbers[left] + numbers[right].", "3. If sum == target return [left + 1, right + 1]; if sum < target left++; else right--."]
    },
    20203: {
        "statement": "Given an array of positive integers nums and a positive integer target, return the minimal length of a contiguous subarray of which the sum is greater than or equal to target. If there is no such subarray, return 0.",
        "examples": [{"input": "nums = [2, 3, 1, 2, 4, 3], target = 7", "output": "2", "explanation": "Subarray [4, 3] has minimal length 2 with sum >= 7."}],
        "title": "Dynamic Sliding Window Expansion and Contraction",
        "intuition": "Expand right pointer adding elements until sum >= target. Then contract left pointer while maintaining sum >= target to minimize window length.",
        "steps": ["1. Expand right, adding nums[right] to current_sum.", "2. While current_sum >= target, record min_len = min(min_len, right - left + 1) and subtract nums[left++].", "3. Return min_len if found, else 0."]
    },
    20204: {
        "statement": "Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. Return the number of unique elements k.",
        "examples": [{"input": "nums = [1, 1, 2]", "output": "2, nums = [1, 2, _]", "explanation": "Two unique elements: 1 and 2."}],
        "title": "Fast and Slow Pointer In-Place Overwrite",
        "intuition": "Maintain slow pointer i for position of last unique element. Advance fast pointer j; whenever nums[j] != nums[i], increment i and copy nums[i] = nums[j].",
        "steps": ["1. If empty, return 0.", "2. i = 0.", "3. For j from 1 to n-1: if nums[j] != nums[i]: nums[++i] = nums[j].", "4. Return i + 1."]
    },
    20205: {
        "statement": "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Determine if given string s is a palindrome.",
        "examples": [{"input": "s = \"A man, a plan, a canal: Panama\"", "output": "true", "explanation": "\"amanaplanacanalpanama\" is a palindrome."}],
        "title": "Converging Alphanumeric Pointers",
        "intuition": "Initialize left = 0, right = n - 1. Skip non-alphanumeric characters. Compare lowercased characters; if any mismatch, return false.",
        "steps": ["1. While left < right:", "2. Advance left past non-alphanumeric chars; decrement right past non-alphanumeric chars.", "3. If tolower(s[left]) != tolower(s[right]) return false; else left++, right--.", "4. Return true."]
    },
    20208: {
        "statement": "Given two sorted arrays arr1 and arr2, and a target number x, find a pair (one element from arr1, one from arr2) whose sum is closest to x.",
        "examples": [{"input": "arr1 = [1, 4, 5, 7], arr2 = [10, 20, 30, 40], x = 32", "output": "[1, 30]", "explanation": "1 + 30 = 31, which is closest to 32 (difference of 1)."}],
        "title": "Opposite Arrays Two-Pointer Traversal",
        "intuition": "Start with left = 0 in arr1 and right = m - 1 in arr2. Track minimum abs(arr1[left] + arr2[right] - x). If sum < x, left++; else right--.",
        "steps": ["1. left = 0, right = m - 1.", "2. If abs(sum - x) < min_diff, update best pair.", "3. If sum < x, left++; else right--."]
    },
    20210: {
        "statement": "Given three sorted arrays A, B, and C, find all common elements present in all three arrays.",
        "examples": [{"input": "A = [1, 5, 10, 20, 40, 80], B = [6, 7, 20, 80, 100], C = [3, 4, 15, 20, 30, 70, 80, 120]", "output": "[20, 80]", "explanation": "20 and 80 appear in all three arrays."}],
        "title": "Three-Pointer Simultaneous Traversal",
        "intuition": "Maintain pointers i, j, k. If A[i] == B[j] == C[k], record common element and advance all three. Otherwise advance pointer with the smallest element.",
        "steps": ["1. i = 0, j = 0, k = 0.", "2. If A[i] == B[j] == C[k]: add to result, advance all.", "3. Else advance the pointer corresponding to min(A[i], B[j], C[k])."]
    },
    20211: {
        "statement": "Given an input string s, reverse the order of the words. A word is defined as a sequence of non-space characters. Return a string of the words in reverse order concatenated by a single space.",
        "examples": [{"input": "s = \"the sky is blue\"", "output": "\"blue is sky the\"", "explanation": "Words reversed in order."}],
        "title": "Two-Pointer Word Tokenization",
        "intuition": "Scan from right to left using two pointers to locate word boundaries, extracting words and appending them with a space.",
        "steps": ["1. Trim whitespace.", "2. Scan from right: find word end, then word start.", "3. Append extracted word and continue leftward."]
    },
    20212: {
        "statement": "Given an array of characters where 'P' denotes a policeman and 'T' denotes a thief, and an integer k representing max distance a policeman can catch a thief, find the maximum number of thieves that can be caught.",
        "examples": [{"input": "arr = ['P', 'T', 'T', 'P', 'T'], k = 1", "output": "2", "explanation": "Police at index 0 catches thief at 1; police at 3 catches thief at 2."}],
        "title": "Two-Pointer Greedy Matching",
        "intuition": "Track police and thief indices using two pointers. Pair police with nearest reachable thief (|police - thief| <= k).",
        "steps": ["1. Store indices of all 'P' and all 'T'.", "2. If |p[i] - t[j]| <= k, match made: i++, j++, count++.", "3. If p[i] < t[j], i++; else j++."]
    },
    20214: {
        "statement": "Given an integer array nums of length n and an integer target, find three integers in nums such that the sum is closest to target. Return the sum of the three integers.",
        "examples": [{"input": "nums = [-1, 2, 1, -4], target = 1", "output": "2", "explanation": "The sum that is closest to the target is 2 (-1 + 2 + 1 = 2)."}],
        "title": "Sort and Two-Pointer Scan",
        "intuition": "Sort nums. For each i, use two pointers left = i + 1, right = n - 1. If abs(sum - target) is smaller than previous minimum, update closest sum.",
        "steps": ["1. Sort nums.", "2. For i from 0 to n-3: left = i + 1, right = n - 1.", "3. While left < right: update closest; if sum < target left++; else right--."]
    },
    20215: {
        "statement": "Given a sorted array of distinct integers arr and a target value, count the number of triplets (i, j, k) with i < j < k such that arr[i] + arr[j] + arr[k] <= target.",
        "examples": [{"input": "arr = [5, 1, 3, 4, 7], target = 12", "output": "4", "explanation": "Triplets with sum <= 12 are (1, 3, 4), (1, 3, 5), (1, 3, 7), and (1, 4, 5)."}],
        "title": "Fixed Anchor with Inward Pointer Count",
        "intuition": "Sort arr. For fixed arr[i], if arr[i] + arr[left] + arr[right] <= target, then all elements between left and right also satisfy the condition (adding right - left triplets).",
        "steps": ["1. Sort arr.", "2. For i from 0 to n-3: left = i + 1, right = n - 1.", "3. If sum <= target: count += (right - left), left++; else right--."]
    },

    # ---------------- SLIDING WINDOW ----------------
    20216: {
        "statement": "The Sliding Window technique is an algorithmic approach used to solve subarray/substring optimization problems in O(N) time by maintaining a window that expands or contracts incrementally across the data collection.",
        "examples": [{"input": "arr = [2, 1, 5, 1, 3, 2], k = 3", "output": "9", "explanation": "Subarray [5, 1, 3] gives max sum 9 for window size 3."}],
        "title": "Fixed vs Variable Sliding Window",
        "intuition": "Instead of recomputing from scratch for each window, add the newly entering element and subtract the exiting element in O(1).",
        "steps": ["1. Compute initial window state.", "2. Slide window rightward: add arr[r], remove arr[r - k].", "3. Track target metric at each step."]
    },
    20217: {
        "statement": "Given an array of integers arr and a number k, find the maximum sum of a contiguous subarray of size k.",
        "examples": [{"input": "arr = [100, 200, 300, 400], k = 2", "output": "700", "explanation": "Subarray [300, 400] has maximum sum 700."}],
        "title": "Fixed-Size Rolling Sum",
        "intuition": "Compute sum of first k elements. Then for each subsequent element, add arr[i] and subtract arr[i - k] in O(1).",
        "steps": ["1. current_sum = sum(arr[0..k-1]), max_sum = current_sum.", "2. For i from k to n - 1: current_sum += arr[i] - arr[i - k], max_sum = max(max_sum, current_sum).", "3. Return max_sum."]
    },
    20218: {
        "statement": "Given an array arr of positive integers and an integer k, find the maximum XOR sum achievable among all contiguous subarrays of size k.",
        "examples": [{"input": "arr = [2, 5, 8, 1, 3], k = 3", "output": "15", "explanation": "Subarray [2, 5, 8] has XOR: 2 ^ 5 ^ 8 = 15."}],
        "title": "Fixed Window XOR Rolling",
        "intuition": "Because XOR is self-inversive (x ^ x = 0), sliding the window by 1 step updates current_xor = current_xor ^ arr[i - k] ^ arr[i].",
        "steps": ["1. Compute XOR of first k elements.", "2. Slide window: current_xor ^= arr[i - k] ^ arr[i].", "3. Track maximum XOR."]
    },
    20219: {
        "statement": "Given an array of integers arr and a number k, find the count of distinct elements in every sliding window of size k in the array.",
        "examples": [{"input": "arr = [1, 2, 1, 3, 4, 2, 3], k = 4", "output": "[3, 4, 4, 3]", "explanation": "Windows: [1,2,1,3] has 3, [2,1,3,4] has 4, [1,3,4,2] has 4, [3,4,2,3] has 3."}],
        "title": "Sliding Window Hash Map Frequency Tracking",
        "intuition": "Maintain frequency map of elements in current window. Increment count for entering element; decrement count for exiting element (remove if count becomes 0).",
        "steps": ["1. Populate frequency map for first k elements.", "2. Record map.size() for each window.", "3. Slide window updating map in O(1)."]
    },
    20220: {
        "statement": "Given an array of integers arr and an integer k, find the maximum Minimum Excluded (MEX) value across all contiguous subarrays of size k. The MEX of a subarray is the smallest non-negative integer not present in the subarray.",
        "examples": [{"input": "arr = [0, 1, 2, 4], k = 3", "output": "3", "explanation": "Subarray [0, 1, 2] has MEX 3."}],
        "title": "Sliding Window Frequency & Available Set",
        "intuition": "Maintain frequencies of elements in window and track candidate MEX values using a set of available smallest numbers.",
        "steps": ["1. Maintain frequencies in window of size k.", "2. Update smallest non-present number when window slides.", "3. Return maximum MEX found."]
    },
    20221: {
        "statement": "Given a binary array nums, return the minimum number of swaps required to group all 1's present in the array together at any location.",
        "examples": [{"input": "nums = [1, 0, 1, 0, 1]", "output": "1", "explanation": "Total 1s is 3. Window [1, 0, 1] has 2 ones and 1 zero. 1 swap gives [1, 1, 1, 0, 0]."}],
        "title": "Fixed Window of Size Total_Ones",
        "intuition": "Count total number of 1s, say T. Any grouping of all 1s must occupy a window of size T. The minimum swaps equals the minimum number of 0s in any window of size T.",
        "steps": ["1. T = total number of 1s in nums.", "2. Find window of size T with maximum count of 1s.", "3. Return T - max_ones_in_window."]
    },
    20222: {
        "statement": "Given an array arr of integers and a positive integer k, find the first negative integer for each and every contiguous window of size k. If a window does not contain a negative integer, output 0 for that window.",
        "examples": [{"input": "arr = [-8, 2, 3, -6, 10], k = 2", "output": "[-8, 0, -6, -6]", "explanation": "Windows: [-8, 2]->-8, [2, 3]->0, [3, -6]->-6, [-6, 10]->-6."}],
        "title": "Sliding Window Queue of Negative Indices",
        "intuition": "Maintain a queue storing indices of negative numbers. For each window, pop front if expired (< i - k + 1). Front is the first negative.",
        "steps": ["1. Queue stores indices of negative elements.", "2. For each window, remove elements outside [i - k + 1, i].", "3. Front of queue is the first negative, or 0 if queue empty."]
    },
    20223: {
        "statement": "Given an array arr of positive integers representing chocolates in packets and an integer m representing students, distribute packets such that each student gets one packet and the difference between the maximum and minimum chocolates given to students is minimized.",
        "examples": [{"input": "arr = [7, 3, 2, 4, 9, 12, 56], m = 3", "output": "2", "explanation": "Pick packets [2, 3, 4]. Minimum difference is 4 - 2 = 2."}],
        "title": "Sorted Array Fixed Window Difference",
        "intuition": "Sort the packets. In any sorted selection of m packets, min difference is minimized when packets are contiguous: arr[i + m - 1] - arr[i].",
        "steps": ["1. Sort arr.", "2. Slide window of size m: min_diff = min(arr[i + m - 1] - arr[i]).", "3. Return min_diff."]
    },
    20224: {
        "statement": "Given a binary array nums and an integer k, return the maximum number of consecutive 1's in the array if you can flip at most k 0's to 1's.",
        "examples": [{"input": "nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2", "output": "6", "explanation": "Flipping 2 zeroes yields [1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1] with 6 consecutive 1s."}],
        "title": "Variable Window Zero-Count Constraint",
        "intuition": "Expand right pointer. If nums[right] == 0, zero_count++. If zero_count > k, advance left until zero_count <= k. Window length right - left + 1 is candidate.",
        "steps": ["1. left = 0, zero_count = 0, max_len = 0.", "2. For right from 0 to n-1: if nums[right] == 0: zero_count++.", "3. While zero_count > k: if nums[left] == 0: zero_count--; left++.", "4. max_len = max(max_len, right - left + 1)."]
    },
    20225: {
        "statement": "You are given two strings s and t of the same length and an integer maxCost. Changing s[i] to t[i] costs |s[i] - t[i]|. Return the maximum length of a substring of s that can be transformed into the corresponding substring of t with cost <= maxCost.",
        "examples": [{"input": "s = \"abcd\", t = \"bcdf\", maxCost = 3", "output": "3", "explanation": "\"abc\" of s can change to \"bcd\" of t with cost 1 + 1 + 1 = 3."}],
        "title": "Variable Window Cumulative Cost Budget",
        "intuition": "Compute cost array cost[i] = abs(s[i] - t[i]). Find the longest subarray with sum(cost) <= maxCost using sliding window.",
        "steps": ["1. left = 0, current_cost = 0, max_len = 0.", "2. Expand right: current_cost += abs(s[right] - t[right]).", "3. While current_cost > maxCost: current_cost -= abs(s[left] - t[left]); left++.", "4. max_len = max(max_len, right - left + 1)."]
    },
    20227: {
        "statement": "Given an unsorted array arr of non-negative integers and an integer target, find a continuous sub-array that adds up to target. Return 1-based start and end indices, or -1 if no such subarray exists.",
        "examples": [{"input": "arr = [1, 2, 3, 7, 5], target = 12", "output": "[2, 4]", "explanation": "The sum of elements from 2nd position to 4th position is 2 + 3 + 7 = 12."}],
        "title": "Two-Pointer Expanding and Contracting Window",
        "intuition": "Since all numbers are non-negative, expanding right increases sum, contracting left decreases sum monotonically.",
        "steps": ["1. left = 0, current_sum = 0.", "2. Expand right adding arr[right].", "3. While current_sum > target and left < right: current_sum -= arr[left++].", "4. If current_sum == target return [left + 1, right + 1]."]
    },
    20228: {
        "statement": "Given an array of integers arr and a number x, find the smallest subarray with sum greater than x. Return the minimum length, or 0 if no such subarray exists.",
        "examples": [{"input": "arr = [1, 4, 45, 6, 0, 19], x = 51", "output": "3", "explanation": "Subarray [4, 45, 6] has sum 55 > 51, length is 3."}],
        "title": "Minimal Window Contracting Search",
        "intuition": "Add elements until sum > x. Then shrink window from left as much as possible while maintaining sum > x, recording minimum length.",
        "steps": ["1. left = 0, sum = 0, min_len = infinity.", "2. Expand right: sum += arr[right].", "3. While sum > x: min_len = min(min_len, right - left + 1); sum -= arr[left++].", "4. Return min_len."]
    },
    20231: {
        "statement": "Given a string S consisting of the characters '0', '1', and '2', find the length of the smallest substring containing at least one occurrence of all three characters.",
        "examples": [{"input": "S = \"10212\"", "output": "3", "explanation": "Substring \"102\" contains '0', '1', and '2' and has length 3."}],
        "title": "Last Seen Indices Tracking",
        "intuition": "Maintain the last seen indices of '0', '1', and '2'. Whenever all three have been seen, the valid window ending at current index has length i - min(last0, last1, last2) + 1.",
        "steps": ["1. last0 = -1, last1 = -1, last2 = -1, min_len = infinity.", "2. Traverse string updating last seen index.", "3. If all seen: min_len = min(min_len, i - min(last0, last1, last2) + 1).", "4. Return min_len."]
    },
    20232: {
        "statement": "Given an array of integers nums and an integer k, return the number of continuous subarrays with exactly k odd numbers.",
        "examples": [{"input": "nums = [1, 1, 2, 1, 1], k = 3", "output": "2", "explanation": "Subarrays with 3 odd numbers are [1, 1, 2, 1] and [1, 2, 1, 1]."}],
        "title": "At Most K Minus At Most K - 1",
        "intuition": "Count of subarrays with exactly k odds equals (subarrays with at most k odds) - (subarrays with at most k - 1 odds).",
        "steps": ["1. Helper atMost(k) counts subarrays with <= k odd numbers using sliding window.", "2. Return atMost(k) - atMost(k - 1)."]
    },
    20233: {
        "statement": "Given an array of positive integers nums and an integer k, return the number of contiguous subarrays where the product of all elements is strictly less than k.",
        "examples": [{"input": "nums = [10, 5, 2, 6], k = 100", "output": "8", "explanation": "Subarrays: [10], [5], [2], [6], [10, 5], [5, 2], [2, 6], [5, 2, 6]."}],
        "title": "Sliding Window Product Accumulator",
        "intuition": "Multiply by nums[right]. While product >= k and left <= right, divide by nums[left++]. Number of valid subarrays ending at right is right - left + 1.",
        "steps": ["1. If k <= 1 return 0.", "2. Expand right: prod *= nums[right].", "3. While prod >= k: prod /= nums[left++].", "4. total += right - left + 1."]
    },
    20234: {
        "statement": "Given a string of lowercase letters, find the number of substrings that contain all five English vowels ('a', 'e', 'i', 'o', 'u') at least once and no consonants.",
        "examples": [{"input": "s = \"aeiouu\"", "output": "2", "explanation": "Substrings \"aeiou\" and \"aeiouu\" contain all five vowels and no consonants."}],
        "title": "Vowel Run Segmentation and Window Counting",
        "intuition": "Split string on consonants. For each pure vowel segment, count substrings with all 5 vowels using atMost(5) - atMost(4).",
        "steps": ["1. Segment string into contiguous vowel blocks.", "2. For each block, count substrings containing at least 5 distinct vowels.", "3. Sum counts across all blocks."]
    },
    20235: {
        "statement": "Given an array of non-negative integers arr and an integer k, count the number of contiguous subarrays having sum less than k.",
        "examples": [{"input": "arr = [1, 11, 2, 3, 15], k = 10", "output": "4", "explanation": "Subarrays with sum < 10 are [1], [2], [3], [2, 3]."}],
        "title": "Sliding Window Right-End Contribution",
        "intuition": "Maintain sliding window with sum < k. For each right pointer position, right - left + 1 subarrays ending at right satisfy the condition.",
        "steps": ["1. left = 0, sum = 0, count = 0.", "2. Add arr[right] to sum.", "3. While sum >= k: sum -= arr[left++].", "4. count += right - left + 1."]
    },
    20236: {
        "statement": "Given an array of integers arr and an integer k, count the number of subarrays having at least k pairs of equal elements.",
        "examples": [{"input": "arr = [1, 2, 1, 2, 1], k = 2", "output": "2", "explanation": "Subarrays [1, 2, 1, 2, 1] and [1, 2, 1, 2] contain >= 2 equal value pairs."}],
        "title": "Frequency Map Pair Counting Window",
        "intuition": "Adding x increases pairs by count[x]. Shrink left pointer while pairs >= k; for each valid state, all extensions to end are also valid.",
        "steps": ["1. Track element frequencies and current pairs count.", "2. When pairs >= k, all subarrays from right to n-1 are valid (add n - right).", "3. Shrink left pointer."]
    },
    20237: {
        "statement": "Given a string s, find the length of the longest substring without repeating characters.",
        "examples": [{"input": "s = \"abcabcbb\"", "output": "3", "explanation": "The answer is \"abc\", with the length of 3."}],
        "title": "Last Seen Index Jump Window",
        "intuition": "Map each character to its last seen index. When a duplicate is seen at right, jump left = max(left, last_seen[char] + 1) in O(1).",
        "steps": ["1. Maintain map of char -> last seen index.", "2. For each right: if s[right] in map, left = max(left, map[s[right]] + 1).", "3. max_len = max(max_len, right - left + 1)."]
    },
    20238: {
        "statement": "You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character at most k times. Return the length of the longest substring containing the same letter you can get.",
        "examples": [{"input": "s = \"AABABBA\", k = 1", "output": "4", "explanation": "Replace one 'A' with 'B' to form \"AABBBBA\", substring \"BBBB\" has length 4."}],
        "title": "Max Frequency Sliding Window",
        "intuition": "Window is valid if (window_length - max_char_frequency) <= k. Maintain max_frequency across the window; if invalid, shift left pointer.",
        "steps": ["1. Track frequencies of chars in window.", "2. max_freq = max(max_freq, ++count[s[right]]).", "3. If (right - left + 1) - max_freq > k: count[s[left++]]--;", "4. Return right - left + 1."]
    },
    20239: {
        "statement": "Given a string s and an integer k, find the length of the longest substring that contains exactly k unique characters. Return -1 if no such substring exists.",
        "examples": [{"input": "s = \"aabacbebebe\", k = 3", "output": "7", "explanation": "\"cbebebe\" has exactly 3 unique characters and length 7."}],
        "title": "Hash Map Unique Counter Window",
        "intuition": "Maintain character count in a hash map. While map.size() > k, decrement frequency and remove characters from left.",
        "steps": ["1. Expand right adding chars to map.", "2. While map.size() > k: remove chars from left.", "3. If map.size() == k: max_len = max(max_len, right - left + 1)."]
    },
    20240: {
        "statement": "Given a string s of lowercase letters and an integer k, return the count of all substrings that contain exactly k distinct characters.",
        "examples": [{"input": "s = \"aba\", k = 2", "output": "3", "explanation": "Substrings with 2 distinct characters are \"ab\", \"ba\", and \"aba\"."}],
        "title": "Exact K as AtMost(K) - AtMost(K - 1)",
        "intuition": "Counting exact distinct characters directly is difficult because window shrinkage is not monotonic. Use atMost(k) - atMost(k - 1).",
        "steps": ["1. Helper atMost(k) returns number of substrings with <= k distinct chars.", "2. Return atMost(k) - atMost(k - 1)."]
    },
    20241: {
        "statement": "Given two strings s and t, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If no such substring exists, return \"\".",
        "examples": [{"input": "s = \"ADOBECODEBANC\", t = \"ABC\"", "output": "\"BANC\"", "explanation": "Minimum substring containing 'A', 'B', and 'C' is \"BANC\"."}],
        "title": "Character Need Count and Sliding Window",
        "intuition": "Maintain remaining needed character counts in a hash map. When all characters are matched, shrink left pointer to find minimum window.",
        "steps": ["1. Count target character frequencies in t.", "2. Expand right pointer: decrement need count.", "3. When all satisfied, advance left pointer to minimize window length.", "4. Return minimal substring found."]
    },
    20242: {
        "statement": "Given a string s, find the length of the smallest substring consisting of all distinct characters present in the entire string.",
        "examples": [{"input": "s = \"aabcbcdbca\"", "output": "4", "explanation": "All distinct characters are {'a', 'b', 'c', 'd'}. Substring \"dbca\" has length 4."}],
        "title": "All-Distinct Character Set Minimization",
        "intuition": "Total distinct characters k = set(s).size(). Use minimum window substring algorithm to find the smallest window containing all k characters.",
        "steps": ["1. k = set(s).size().", "2. Expand right until window contains k distinct characters.", "3. Shrink left to minimize window while maintaining k characters."]
    },
    20243: {
        "statement": "Given a text string txt and a pattern pat, count the occurrences of all anagrams (permutations) of pat in txt.",
        "examples": [{"input": "txt = \"forxxorfxdofr\", pat = \"for\"", "output": "3", "explanation": "Anagrams of \"for\" are \"for\", \"orf\", and \"ofr\" (3 occurrences)."}],
        "title": "Fixed Window Character Frequency Matching",
        "intuition": "Maintain frequency counts for window of size pat.length(). Compare with pat frequency array in O(1) by tracking match count.",
        "steps": ["1. Compute target frequency of pat.", "2. Maintain rolling frequency of size pat.length() in txt.", "3. Increment answer whenever frequencies match."]
    },
    20244: {
        "statement": "Given an integer array nums and an integer k, return the number of good subarrays of nums. A good subarray is a subarray that has exactly k distinct integers.",
        "examples": [{"input": "nums = [1, 2, 1, 2, 3], k = 2", "output": "7", "explanation": "Subarrays with 2 distinct integers are [1,2], [2,1], [1,2], [2,3], [1,2,1], [2,1,2], [1,2,1,2]."}],
        "title": "Exact K Subarrays via AtMost Difference",
        "intuition": "Number of subarrays with exactly k distinct integers = atMost(k) - atMost(k - 1).",
        "steps": ["1. Helper atMost(k) counts subarrays with <= k distinct elements in O(N).", "2. Return atMost(k) - atMost(k - 1)."]
    }
}

# Apply definitions
updated_count = 0
for pid, d in g2_defs.items():
    spid = str(pid)
    if spid in gfg:
        entry = gfg[spid]
        entry["statement"] = d["statement"]
        entry["examples"] = d["examples"]
        if entry.get("approaches"):
            app = entry["approaches"][0]
            app["name"] = f"1. {d['title']}"
            app["title"] = d["title"]
            app["intuition"] = d["intuition"]
            app["algorithmSteps"] = d["steps"]
        
        # Sync all aliases in gfg
        for key in list(gfg.keys()):
            if gfg[key].get("id") == pid or key == entry.get("articleUrl") or key == entry.get("slug"):
                gfg[key] = entry
        updated_count += 1

with open('./src/data/gfgAuthenticArticles.json', 'w', encoding='utf-8') as f:
    json.dump(gfg, f, indent=2, ensure_ascii=False)

print(f"Applied Group 2 enrichments to {updated_count} problems successfully!")
