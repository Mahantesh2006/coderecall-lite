import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

g3_defs = {
    # ---------------- BIT MANIPULATION (26) ----------------
    20154: {
        "statement": "Bitwise algorithms operate directly at the level of individual binary digits (bits) using operators like AND (&), OR (|), XOR (^), NOT (~), and bit shifts (<<, >>). These operations execute in a single CPU cycle, providing maximal computational speed and memory efficiency.",
        "examples": [{"input": "a = 5 (0101_2), b = 3 (0011_2)", "output": "a & b = 1, a | b = 7, a ^ b = 6", "explanation": "0101 & 0011 = 0001 (1); 0101 | 0011 = 0111 (7); 0101 ^ 0011 = 0110 (6)."}],
        "title": "Bitwise Operators and Bit Manipulation Fundamentals",
        "intuition": "Manipulate bit representations directly to perform parity checks, set/unset operations, bit masking, and rapid arithmetic.",
        "steps": ["1. Understand fundamental truth tables for &, |, ^, and ~.", "2. Use left shift (1 << k) to create bit masks for position k.", "3. Combine bitwise masks to query or modify specific bit positions in O(1) time."]
    },
    20155: {
        "statement": "Given two integers a and b, swap their values in-place without using any temporary or third variable using bitwise XOR.",
        "examples": [{"input": "a = 9, b = 5", "output": "a = 5, b = 9", "explanation": "Values of a and b are exchanged."}],
        "title": "XOR Self-Inversion Swapping",
        "intuition": "Since x ^ x = 0 and x ^ 0 = x, three sequential XOR operations swap variables without extra storage or risk of arithmetic overflow.",
        "steps": ["1. a = a ^ b (a now holds combined parity).", "2. b = a ^ b (b becomes original a).", "3. a = a ^ b (a becomes original b)."]
    },
    20156: {
        "statement": "Given two integers n and k, check whether the kth bit of n is set (1) or not (0). Assume 0-indexed from the right (least significant bit).",
        "examples": [{"input": "n = 5, k = 0", "output": "true", "explanation": "Binary representation of 5 is 101. Bit at index 0 is 1 (set)."}, {"input": "n = 5, k = 1", "output": "false", "explanation": "Bit at index 1 is 0 (not set)."}],
        "title": "Bitmask AND Testing",
        "intuition": "Right shift n by k bits and check the least significant bit (n >> k) & 1, or test (n & (1 << k)) != 0.",
        "steps": ["1. Create mask by shifting 1 to position k: (1 << k).", "2. Compute bitwise AND with n: (n & (1 << k)).", "3. If non-zero, kth bit is set; otherwise it is unset."]
    },
    20157: {
        "statement": "Given a number n with only one set bit in its binary representation, find and return the 1-based position of this only set bit from the right. If n is not a power of 2 (has 0 or more than 1 set bit), return -1.",
        "examples": [{"input": "n = 16", "output": "5", "explanation": "16 in binary is 10000. The set bit is at position 5 from the right."}],
        "title": "Power of Two Verification and Log2 Position",
        "intuition": "Verify single set bit using (n > 0) && ((n & (n - 1)) == 0). The 1-based position is log2(n) + 1.",
        "steps": ["1. Check if n <= 0 or (n & (n - 1)) != 0. If so, return -1.", "2. Count shifts: initialize pos = 1.", "3. While (n & 1) == 0: n >>= 1, pos++.", "4. Return pos."]
    },
    20159: {
        "statement": "Given an array of integers arr, sort the array in descending order according to the count of set bits in each element. If two integers have the same number of set bits, preserve their original relative order (stable sort).",
        "examples": [{"input": "arr = [5, 2, 3, 9, 4, 6, 7, 15, 32]", "output": "[15, 7, 5, 3, 9, 6, 2, 4, 32]", "explanation": "15 has 4 set bits; 7 has 3; 5, 3, 9, 6 have 2; 2, 4, 32 have 1 set bit."}],
        "title": "Set Bit Counting with Stable Sort",
        "intuition": "Count set bits using built-in popcount or Brian Kernighan's algorithm. Use a stable sort with custom comparator.",
        "steps": ["1. Compute set bit count for each integer.", "2. Use stable_sort with comparator: count(a) > count(b).", "3. Preserve original relative ordering for ties."]
    },
    20160: {
        "statement": "Given an integer n, determine whether it is a power of 4 (i.e. n == 4^k for some integer k >= 0).",
        "examples": [{"input": "n = 16", "output": "true", "explanation": "16 = 4^2."}, {"input": "n = 8", "output": "false", "explanation": "8 is a power of 2, but not a power of 4."}],
        "title": "Power of 2 with Even-Bit Mask",
        "intuition": "A power of 4 must first be a power of 2 ((n & (n - 1)) == 0) and its only set bit must reside at an even index (0, 2, 4, ...), checked by n & 0x55555555 != 0.",
        "steps": ["1. Check if n > 0.", "2. Check power of 2: (n & (n - 1)) == 0.", "3. Verify set bit position: (n & 0x55555555) != 0."]
    },
    20161: {
        "statement": "Given an integer n, determine whether the binary representation of n is a palindrome (reads the same forwards and backwards, ignoring leading zeros).",
        "examples": [{"input": "n = 9", "output": "true", "explanation": "9 in binary is 1001, which is a palindrome."}, {"input": "n = 10", "output": "false", "explanation": "10 in binary is 1010, which is not a palindrome."}],
        "title": "Reversed Bit Comparison",
        "intuition": "Reverse the binary representation of n (starting from its most significant bit down to LSB) and check if reversed equals original n.",
        "steps": ["1. Find the position of the most significant bit MSB.", "2. Check bits from opposite ends: bit i vs bit (MSB - i).", "3. Return true if all paired bits match, else false."]
    },
    20162: {
        "statement": "Given an integer n and a number of positions d, rotate the bits of n left and right by d positions. Assume 16-bit or 32-bit unsigned representation.",
        "examples": [{"input": "n = 16 (00010000_2), d = 2", "output": "Left: 64 (01000000_2), Right: 4 (00000100_2)", "explanation": "Shifting left by 2 yields 64; shifting right by 2 yields 4."}],
        "title": "Bitwise Circular Shift Masking",
        "intuition": "Left rotation by d on 16 bits is (n << d) | (n >> (16 - d)). Right rotation is (n >> d) | (n << (16 - d)).",
        "steps": ["1. Clamp d = d % 16 (or % 32).", "2. Left rotate: (n << d) | (n >> (16 - d)) masked to 16 bits.", "3. Right rotate: (n >> d) | (n << (16 - d)) masked to 16 bits."]
    },
    20163: {
        "statement": "Given an unsigned 32-bit integer n, swap all odd bits with even bits. For example, bit 0 and bit 1 are swapped, bit 2 and bit 3 are swapped, and so on.",
        "examples": [{"input": "n = 23 (00010111_2)", "output": "43 (00101011_2)", "explanation": "Even bits and odd bits are swapped pairwise."}],
        "title": "Alternating Mask Shifts",
        "intuition": "Mask even bits with 0xAAAAAAAA and right shift by 1. Mask odd bits with 0x55555555 and left shift by 1. Bitwise OR gives the swapped result.",
        "steps": ["1. even_bits = (n & 0xAAAAAAAA) >> 1.", "2. odd_bits = (n & 0x55555555) << 1.", "3. Return even_bits | odd_bits."]
    },
    20164: {
        "statement": "Given an integer n, count and return the number of set bits (1s) in its binary representation (Hamming weight).",
        "examples": [{"input": "n = 6", "output": "2", "explanation": "6 in binary is 110, containing 2 set bits."}],
        "title": "Brian Kernighan's Algorithm",
        "intuition": "n & (n - 1) always clears the lowest set bit. Repeating this operation clears bits one by one in O(number of set bits) time.",
        "steps": ["1. Initialize count = 0.", "2. While n > 0: n = n & (n - 1), count++.", "3. Return count."]
    },
    20165: {
        "statement": "Given an integer n, count the total number of set bits in the binary representations of all numbers from 1 to n.",
        "examples": [{"input": "n = 4", "output": "5", "explanation": "1 (1) + 2 (1) + 3 (2) + 4 (1) = 5 total set bits."}],
        "title": "Bit Column Cycle Counting",
        "intuition": "At bit position i (value 2^i), bits alternate in blocks of size 2^i. Full cycles contribute (n + 1) / (2^(i+1)) * 2^i ones, plus remainder ones.",
        "steps": ["1. Initialize total = 0.", "2. For each bit i from 0 up to 30: count full periods and remaining ones.", "3. Sum contributions across all bit positions."]
    },
    20166: {
        "statement": "Implement pow(x, y) to compute x raised to the power y iteratively in O(log y) time and O(1) space.",
        "examples": [{"input": "x = 2, y = 10", "output": "1024", "explanation": "2^10 = 1024."}],
        "title": "Binary Exponentiation (Exponent Bit Inspection)",
        "intuition": "Inspect binary bits of y. If LSB is 1, multiply result by x. Square x (x = x * x) and shift y >>= 1 at each step.",
        "steps": ["1. res = 1.", "2. While y > 0: if y & 1, res *= x; x *= x; y >>= 1.", "3. Return res."]
    },
    20167: {
        "statement": "Given a binary array nums, return the maximum number of consecutive 1's present in the array.",
        "examples": [{"input": "nums = [1, 1, 0, 1, 1, 1]", "output": "3", "explanation": "The maximum number of consecutive 1s is 3."}],
        "title": "Single Pass Running Counter",
        "intuition": "Traverse array. Increment current count on 1; reset to 0 on 0. Track max count.",
        "steps": ["1. count = 0, max_count = 0.", "2. For x in nums: count = count + 1 if x == 1 else 0; max_count = max(max_count, count).", "3. Return max_count."]
    },
    20168: {
        "statement": "Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array using bitwise XOR in O(N) time and O(1) space.",
        "examples": [{"input": "nums = [3, 0, 1]", "output": "2", "explanation": "n = 3, numbers are in [0, 3]. 2 is missing."}],
        "title": "XOR Cancellation",
        "intuition": "XORing all numbers from 0 to n with all numbers in nums cancels out every duplicate number, leaving only the missing number.",
        "steps": ["1. xor_val = n.", "2. For i from 0 to n-1: xor_val ^= i ^ nums[i].", "3. Return xor_val."]
    },
    20169: {
        "statement": "Given an array where all elements appear an even number of times except for one element which appears an odd number of times, find and return that single element in O(N) time and O(1) space.",
        "examples": [{"input": "arr = [1, 2, 3, 2, 3, 1, 3]", "output": "3", "explanation": "3 occurs 3 times (odd), all others occur 2 times (even)."}],
        "title": "Cumulative XOR Odd Accumulation",
        "intuition": "Because x ^ x = 0 and x ^ 0 = x, XORing all elements together eliminates all numbers with even occurrences, leaving only the number with odd frequency.",
        "steps": ["1. ans = 0.", "2. For each x in arr: ans ^= x.", "3. Return ans."]
    },
    20170: {
        "statement": "Given an array in which all elements appear an even number of times except two numbers which appear an odd number of times, find and return both numbers in ascending order.",
        "examples": [{"input": "arr = [4, 2, 4, 5, 2, 3, 3, 1]", "output": "[1, 5]", "explanation": "1 and 5 appear once (odd); 2, 3, and 4 appear twice (even)."}],
        "title": "Rightmost Set Bit Partitioning",
        "intuition": "XOR of all elements gives X = a ^ b. Find a set bit in X (where a and b differ). Divide elements into two groups based on this bit and XOR each group.",
        "steps": ["1. xor_all = XOR of all elements.", "2. diff_bit = xor_all & (-xor_all).", "3. Separate elements into two buckets based on diff_bit and XOR each bucket to find a and b."]
    },
    20171: {
        "statement": "Given a string s, determine whether any permutation of the string could form a palindrome.",
        "examples": [{"input": "s = \"code\"", "output": "false", "explanation": "No permutation forms a palindrome."}, {"input": "s = \"carerac\"", "output": "true", "explanation": "\"racecar\" is a valid palindrome permutation."}],
        "title": "Bitmask Parity Toggling",
        "intuition": "A string can form a palindrome if and only if at most one character has an odd frequency. Toggle bit (c - 'a') in a 32-bit integer for each character.",
        "steps": ["1. mask = 0.", "2. For each char c in s: mask ^= (1 << (c - 'a')).", "3. Return (mask & (mask - 1)) == 0 (at most one bit set)."]
    },
    20172: {
        "statement": "Given an unsorted array of size n containing numbers from 1 to n where one number appears twice (repeating) and one number is missing, find both the repeating and missing numbers.",
        "examples": [{"input": "arr = [3, 1, 3]", "output": "Repeating: 3, Missing: 2", "explanation": "3 appears twice and 2 is missing from 1..3."}],
        "title": "XOR Partitioning from 1 to N",
        "intuition": "XOR all elements and numbers 1 to n. The result is X = repeating ^ missing. Differentiate them using the lowest set bit of X.",
        "steps": ["1. xor_val = XOR(arr) ^ XOR(1..n).", "2. lowest_bit = xor_val & (-xor_val).", "3. Partition arr and 1..n into two sets by lowest_bit; XOR each set to identify the two numbers."]
    },
    20173: {
        "statement": "Given an array in which exactly two elements appear once and all other elements appear twice, find the two non-repeating elements in ascending order.",
        "examples": [{"input": "nums = [1, 2, 1, 3, 2, 5]", "output": "[3, 5]", "explanation": "3 and 5 appear once, others appear twice."}],
        "title": "Two Non-Repeating Elements Bit Partition",
        "intuition": "Compute overall XOR sum. Isolate the rightmost set bit to distinguish the two unique numbers. Partition elements into two groups and compute their separate XOR sums.",
        "steps": ["1. total_xor = XOR of all elements.", "2. mask = total_xor & (-total_xor).", "3. Distribute elements into group 1 and group 2; XOR separately to recover both numbers."]
    },
    20174: {
        "statement": "Given an integer n, generate the n-bit Gray code sequence. A Gray code sequence is a sequence of 2^n integers where adjacent numbers differ by exactly one bit.",
        "examples": [{"input": "n = 2", "output": "[0, 1, 3, 2]", "explanation": "00 -> 01 -> 11 -> 10 differ by 1 bit at each step."}],
        "title": "Direct Binary to Gray Code Formula",
        "intuition": "For each integer i from 0 to 2^n - 1, its Gray code is given by i ^ (i >> 1).",
        "steps": ["1. Generate array of size 2^n.", "2. For i from 0 to 2^n - 1: ans[i] = i ^ (i >> 1).", "3. Return ans."]
    },
    20175: {
        "statement": "The Hamming distance between two integers is the number of positions at which the corresponding bits are different. Given an integer array nums, return the sum of Hamming distances between all pairs of the integers in nums.",
        "examples": [{"input": "nums = [4, 14, 2]", "output": "6", "explanation": "Distances: (4, 14)=2, (4, 2)=2, (14, 2)=2. Total sum is 6."}],
        "title": "Bit-by-Bit Column Contribution",
        "intuition": "For each bit position i (from 0 to 30), count how many numbers have that bit set (say k) and unset (n - k). This bit contributes k * (n - k) to the total distance.",
        "steps": ["1. total = 0, n = nums.length.", "2. For bit i from 0 to 30: count k numbers with i-th bit set.", "3. total += k * (n - k).", "4. Return total."]
    },
    20176: {
        "statement": "Given an array of integers arr, calculate the sum of XOR of all possible pairs (arr[i] ^ arr[j]) for all 0 <= i < j < n.",
        "examples": [{"input": "arr = [7, 3, 5]", "output": "12", "explanation": "(7^3) + (7^5) + (3^5) = 4 + 2 + 6 = 12."}],
        "title": "Column-wise Bit Pair Counting",
        "intuition": "At each bit position i, if k elements have bit i set and n - k elements have bit i unset, the bit contributes k * (n - k) * (1 << i) to the total sum.",
        "steps": ["1. total_sum = 0.", "2. For bit i from 0 to 31: count ones.", "3. total_sum += (ones * (n - ones)) * (1LL << i).", "4. Return total_sum."]
    },
    20177: {
        "statement": "Given an array of integers arr, find the sum of XOR of all possible non-empty subsets of arr.",
        "examples": [{"input": "arr = [1, 5, 6]", "output": "28", "explanation": "Sum of XOR of all 2^3 subsets is 28."}],
        "title": "Bitwise OR Multiplied by 2^(n-1)",
        "intuition": "If any element has bit i set, exactly half of the 2^n subsets (2^(n-1)) will have an odd number of elements with bit i set, contributing 2^(n-1) * (1 << i).",
        "steps": ["1. If n == 0 return 0.", "2. Compute total_or = OR of all elements.", "3. Return total_or * (1LL << (n - 1))."]
    },
    20178: {
        "statement": "Given an array arr of integers, find the XOR sum of all subarray XORs (i.e. XOR of XORs of all continuous subarrays).",
        "examples": [{"input": "arr = [1, 2, 3]", "output": "2", "explanation": "Subarrays: [1]=1, [2]=2, [3]=3, [1,2]=3, [2,3]=1, [1,2,3]=0. 1^2^3^3^1^0 = 2."}],
        "title": "Element Frequency Parity in Subarrays",
        "intuition": "Element arr[i] appears in (i + 1) * (n - i) subarrays. If (i + 1) * (n - i) is odd, arr[i] contributes to the total XOR; if even, it cancels out to 0.",
        "steps": ["1. ans = 0.", "2. For i from 0 to n-1: if ((i + 1) * (n - i)) % 2 == 1: ans ^= arr[i].", "3. Return ans."]
    },
    20179: {
        "statement": "Determine if a 9 x 9 Sudoku board is valid. Only the filled cells need to be validated according to standard rules: each row, each column, and each 3x3 sub-box must contain the digits 1-9 without repetition.",
        "examples": [{"input": "board = 9x9 matrix containing '1'-'9' and '.'", "output": "true", "explanation": "No duplicate digits found in any row, column, or 3x3 block."}],
        "title": "Bitmask Row, Column, and Box Tracking",
        "intuition": "Use 9-bit bitmasks for each row, column, and 3x3 box. Set bit (digit - 1); if bit is already set, the board configuration is invalid.",
        "steps": ["1. rows = [0]*9, cols = [0]*9, boxes = [0]*9.", "2. For each cell: if not '.', bit = 1 << (val - 1).", "3. If already present in rows[r], cols[c], or boxes[box_idx], return false; else set bit."]
    },
    20181: {
        "statement": "Given a string s, print or return all possible subsequences of s in lexicographical or power-set order using bit manipulation.",
        "examples": [{"input": "s = \"abc\"", "output": "[\"\", \"a\", \"ab\", \"abc\", \"ac\", \"b\", \"bc\", \"c\"]", "explanation": "All 2^3 = 8 subsequences generated from bitmasks 0 to 7."}],
        "title": "Power Set Bitmask Iteration",
        "intuition": "Every number from 0 to 2^n - 1 represents a subset. If bit i is set in mask, include s[i] in the subsequence.",
        "steps": ["1. Total subsets = 1 << n.", "2. For mask from 0 to (1 << n) - 1: construct string including s[i] where (mask & (1 << i)) != 0.", "3. Add constructed string to result."]
    },

    # ---------------- HASHING (17) ----------------
    20182: {
        "statement": "Hashing is an efficient data organization technique that maps keys to indices in a hash table using a hash function, achieving expected O(1) time complexity for insertions, deletions, and lookups.",
        "examples": [{"input": "keys = [\"apple\", \"banana\", \"cherry\"]", "output": "hash(\"apple\") -> bucket 4", "explanation": "Hash function distributes keys across buckets for O(1) access."}],
        "title": "Hash Table Architecture and Collision Resolution",
        "intuition": "A uniform hash function minimizes collisions, resolved using open addressing (probing) or closed addressing (separate chaining).",
        "steps": ["1. Compute hash code = hash(key) % capacity.", "2. Handle collisions via linked lists or probing sequences.", "3. Maintain load factor below threshold to avoid degradation."]
    },
    20183: {
        "statement": "Implement open addressing hash table collision resolution using Linear Probing. In linear probing, if a collision occurs at index h, probe sequentially: (h + i) % table_size for i = 1, 2, ...",
        "examples": [{"input": "keys = [10, 20, 30], table_size = 7", "output": "[10, 20, 30] placed at indices [3, 6, 0]", "explanation": "30 collides at index 2 % 7 = 2, probes sequentially to empty slots."}],
        "title": "Linear Probing Open Addressing",
        "intuition": "When slot hash(key) % m is occupied, scan sequentially (hash(key) + i) % m until an empty slot is encountered.",
        "steps": ["1. idx = key % table_size.", "2. While table[idx] is occupied and table[idx] != key: idx = (idx + 1) % table_size.", "3. Insert key at first vacant slot."]
    },
    20184: {
        "statement": "Implement collision resolution using Separate Chaining. Each bucket in the hash table maintains a linked list of entries that map to the same hash index.",
        "examples": [{"input": "keys = [15, 22, 95], table_size = 7", "output": "bucket 1 -> [15 -> 22 -> 95]", "explanation": "15, 22, and 95 all yield 1 % 7 = 1, chained together in bucket 1."}],
        "title": "Separate Chaining Linked Buckets",
        "intuition": "Allow multiple keys in each bucket by chaining them into a singly linked list.",
        "steps": ["1. Hash key to index: idx = key % capacity.", "2. Search linked list at table[idx].", "3. If found update value, else prepend/append new node."]
    },
    20185: {
        "statement": "Implement Quadratic Probing for collision handling in open addressing. The probe sequence is (h + i^2) % table_size for probe attempt i = 0, 1, 2, ...",
        "examples": [{"input": "keys = [21, 28, 35], table_size = 7", "output": "quadratic slots probed", "explanation": "Quadratic offsets i^2 eliminate primary clustering."}],
        "title": "Quadratic Probing Resolution",
        "intuition": "Step by i^2 on collision to spread out clustered keys much more effectively than linear probing.",
        "steps": ["1. h = key % table_size.", "2. Probe slot (h + i * i) % table_size for i = 0, 1, 2, ...", "3. Place key at first empty or deleted slot."]
    },
    20186: {
        "statement": "Given an integer array arr, return the count or list of all distinct elements in the array in O(N) expected time.",
        "examples": [{"input": "arr = [10, 20, 10, 30, 20]", "output": "[10, 20, 30] (3 distinct)", "explanation": "10 and 20 are duplicated, leaving 3 distinct integers."}],
        "title": "Hash Set Unique Filtering",
        "intuition": "Insert elements into an unordered hash set. The set automatically deduplicates keys in O(1) average time per element.",
        "steps": ["1. Initialize empty hash set.", "2. For each element x: insert into set.", "3. Return set size or elements."]
    },
    20187: {
        "statement": "Given two arrays a and b, determine whether b is a subset of a. An array b is a subset of a if all elements of b are present in a (considering frequencies).",
        "examples": [{"input": "a = [11, 1, 13, 21, 3, 7], b = [11, 3, 7, 1]", "output": "true", "explanation": "All elements of b are present in a."}],
        "title": "Hash Map Frequency Accounting",
        "intuition": "Count frequencies of elements in a using a hash map. For each element in b, check if count > 0 and decrement; if not present, b is not a subset.",
        "steps": ["1. Build frequency map for array a.", "2. For each element in b: check if count in map > 0; decrement.", "3. If any element missing or depleted, return false; else true."]
    },
    20188: {
        "statement": "Given two arrays a and b, find the number of elements in the union of both arrays. The union contains all distinct elements from both arrays.",
        "examples": [{"input": "a = [1, 2, 3, 4, 5], b = [1, 2, 3]", "output": "5", "explanation": "Union elements are {1, 2, 3, 4, 5}, count is 5."}],
        "title": "Hash Set Combined Insertion",
        "intuition": "Insert all elements from both a and b into a single hash set. The size of the set represents the count of unique elements in the union.",
        "steps": ["1. Initialize hash set.", "2. Insert all elements of a.", "3. Insert all elements of b.", "4. Return set.size()."]
    },
    20189: {
        "statement": "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must be unique and may be returned in any order.",
        "examples": [{"input": "nums1 = [1, 2, 2, 1], nums2 = [2, 2]", "output": "[2]", "explanation": "2 is the only distinct element present in both arrays."}],
        "title": "Hash Set Lookup Filtering",
        "intuition": "Store elements of nums1 in a hash set. Traverse nums2; if an element is in the set, add to result and remove from set to prevent duplicate additions.",
        "steps": ["1. Insert nums1 into set1.", "2. For x in nums2: if x in set1, add to result and erase from set1.", "3. Return result array."]
    },
    20190: {
        "statement": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Each input has exactly one solution, and you may not use the same element twice.",
        "examples": [{"input": "nums = [2, 7, 11, 15], target = 9", "output": "[0, 1]", "explanation": "nums[0] + nums[1] = 2 + 7 = 9."}],
        "title": "Complement Hash Map Single Pass",
        "intuition": "For each number x, its complement target - x is queried in a hash map. If present, return indices immediately; otherwise store x with its index.",
        "steps": ["1. Initialize empty hash map (value -> index).", "2. For i, x in enumerate(nums): complement = target - x.", "3. If complement in map: return [map[complement], i]; else map[x] = i."]
    },
    20191: {
        "statement": "Given an integer n, return a string array answer (1-indexed) where: answer[i] == \"FizzBuzz\" if i is divisible by 3 and 5, answer[i] == \"Fizz\" if divisible by 3, answer[i] == \"Buzz\" if divisible by 5, and answer[i] == to_string(i) otherwise.",
        "examples": [{"input": "n = 5", "output": "[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]", "explanation": "3 is Fizz, 5 is Buzz."}],
        "title": "Modulo Divisibility Simulation",
        "intuition": "Check divisibility by 15 (3 and 5), 3, and 5 in priority order.",
        "steps": ["1. Loop i from 1 to n.", "2. If i % 15 == 0 append \"FizzBuzz\".", "3. Else if i % 3 == 0 append \"Fizz\"; else if i % 5 == 0 append \"Buzz\"; else append str(i)."]
    },
    20192: {
        "statement": "Given an array of integers arr and a number k, determine if the array can be divided into pairs such that the sum of every pair is divisible by k.",
        "examples": [{"input": "arr = [9, 5, 7, 3], k = 6", "output": "true", "explanation": "Pairs: (9, 3) sum 12 (divisible by 6), (5, 7) sum 12 (divisible by 6)."}],
        "title": "Remainder Frequency Parity Matching",
        "intuition": "Compute remainder frequencies modulo k. For each remainder r, count[r] must equal count[k - r]. Remainder 0 (and k/2 if k is even) must have even frequency.",
        "steps": ["1. Count rem[x % k] for all x in arr.", "2. Verify rem[0] % 2 == 0.", "3. For r from 1 to k/2: verify rem[r] == rem[k - r].", "4. If all hold, return true; else false."]
    },
    20195: {
        "statement": "Given an array arr of integers, count the frequency of each distinct element in the array.",
        "examples": [{"input": "arr = [10, 20, 20, 10, 10, 20, 5, 20]", "output": "10: 3, 20: 4, 5: 1", "explanation": "10 occurs 3 times, 20 occurs 4 times, 5 occurs once."}],
        "title": "Hash Map Frequency Accumulation",
        "intuition": "Iterate through the array and increment counts in a hash map.",
        "steps": ["1. Initialize map freq.", "2. For x in arr: freq[x]++.", "3. Return freq entries."]
    },
    20196: {
        "statement": "Given an array of integers arr, find the most frequent element in the array. If multiple elements have the same maximum frequency, return any of them.",
        "examples": [{"input": "arr = [1, 3, 2, 1, 4, 1]", "output": "1", "explanation": "1 occurs 3 times, which is more frequent than any other element."}],
        "title": "Max Frequency Key Tracking",
        "intuition": "Count frequencies with a hash map. Track the key with the maximum count observed.",
        "steps": ["1. Build frequency map.", "2. Find entry with max frequency value.", "3. Return key."]
    },
    20197: {
        "statement": "Given an array of integers arr, divide the array into the minimum number of subsets such that each subset contains only distinct elements.",
        "examples": [{"input": "arr = [1, 2, 3, 2, 3, 1, 3]", "output": "3", "explanation": "3 appears 3 times. Thus, at least 3 subsets are required."}],
        "title": "Pigeonhole Principle on Max Frequency",
        "intuition": "By the Pigeonhole Principle, if an element appears F times, each occurrence must be placed into a distinct subset. Thus the answer is the maximum frequency of any element.",
        "steps": ["1. Count frequency of every element.", "2. Find max_frequency.", "3. Return max_frequency."]
    },
    20198: {
        "statement": "Given two strings s and t, return true if t is an anagram of s, and false otherwise. An anagram is a word formed by rearranging the letters of another word using all original letters exactly once.",
        "examples": [{"input": "s = \"anagram\", t = \"nagaram\"", "output": "true", "explanation": "Both strings contain identical character counts."}],
        "title": "Frequency Array Comparison",
        "intuition": "If lengths differ, return false. Count character frequencies for s and decrement for t. If all counts return to zero, they are anagrams.",
        "steps": ["1. If s.length != t.length return false.", "2. Maintain count array of size 26.", "3. Increment for s[i], decrement for t[i].", "4. Verify all counts are 0."]
    },
    20199: {
        "statement": "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(N) time.",
        "examples": [{"input": "nums = [100, 4, 200, 1, 3, 2]", "output": "4", "explanation": "The longest consecutive sequence is [1, 2, 3, 4], length 4."}],
        "title": "Hash Set Sequence Streak Starting Points",
        "intuition": "Put all elements in a set. An element x starts a streak if x - 1 is not in the set. Only count streaks from their starting elements.",
        "steps": ["1. Insert all numbers into hash set.", "2. For x in set: if (x - 1) not in set: count streak x, x+1, x+2...", "3. Track and return max streak length."]
    },
    20200: {
        "statement": "Given an array of integers, count the minimum number of subsets required such that each subset consists of consecutive numbers.",
        "examples": [{"input": "arr = [100, 56, 5, 6, 102, 58, 101, 57, 7, 103]", "output": "3", "explanation": "Subsets: {5,6,7}, {56,57,58}, {100,101,102,103} (3 subsets)."}],
        "title": "Sorted Array Discontinuity Counting",
        "intuition": "Sort and deduplicate elements. A new consecutive group begins whenever arr[i] != arr[i - 1] + 1.",
        "steps": ["1. Sort distinct elements.", "2. Count groups: increment count whenever arr[i] != arr[i-1] + 1.", "3. Return group count."]
    },

    # ---------------- PREFIX SUM (24) ----------------
    20245: {
        "statement": "Prefix Sum is a precomputation technique where prefix[i] stores the sum of elements from index 0 to i. It allows answering range sum queries query(L, R) = prefix[R] - prefix[L - 1] in O(1) time.",
        "examples": [{"input": "arr = [10, 20, 10, 5, 15]", "output": "prefix = [10, 30, 40, 45, 60]", "explanation": "Sum of range [1, 3] = prefix[3] - prefix[0] = 45 - 10 = 35."}],
        "title": "Prefix Sum Array Precomputation",
        "intuition": "Precompute cumulative sums in O(N) once. Then answer any arbitrary sub-array sum query in O(1) time without looping.",
        "steps": ["1. prefix[0] = arr[0].", "2. For i from 1 to n-1: prefix[i] = prefix[i-1] + arr[i].", "3. Query range [L, R] = prefix[R] - (L > 0 ? prefix[L-1] : 0)."]
    },
    20246: {
        "statement": "Given an array arr of size n, construct and return its prefix sum array where each element at index i is the sum of all elements from index 0 to index i.",
        "examples": [{"input": "arr = [1, 2, 3, 4, 5]", "output": "[1, 3, 6, 10, 15]", "explanation": "Cumulative sums: [1, 1+2, 1+2+3, 1+2+3+4, 1+2+3+4+5]."}],
        "title": "Linear Cumulative Accumulation",
        "intuition": "Traverse array from left to right, maintaining a running total and storing it at each index.",
        "steps": ["1. pref[0] = arr[0].", "2. For i = 1 to n-1: pref[i] = pref[i-1] + arr[i].", "3. Return pref."]
    },
    20247: {
        "statement": "Given a 2D matrix of size m x n, construct a 2D prefix sum matrix such that pref[i][j] stores the sum of all elements in the rectangle from top-left (0, 0) to bottom-right (i, j).",
        "examples": [{"input": "mat = [[1, 2], [3, 4]]", "output": "pref = [[1, 3], [4, 10]]", "explanation": "pref[1][1] = 1 + 2 + 3 + 4 = 10."}],
        "title": "Inclusion-Exclusion 2D Prefix Sum",
        "intuition": "pref[i][j] = mat[i][j] + pref[i-1][j] + pref[i][j-1] - pref[i-1][j-1] using 2D inclusion-exclusion principle.",
        "steps": ["1. Pad matrix with 1-based indexing.", "2. pref[i][j] = mat[i-1][j-1] + pref[i-1][j] + pref[i][j-1] - pref[i-1][j-1].", "3. Query rectangle [r1..r2, c1..c2] in O(1)."]
    },
    20248: {
        "statement": "Given an array arr of n integers and q range sum queries [L, R], return the sum of elements from index L to R for each query in O(1) query time.",
        "examples": [{"input": "arr = [2, 4, 1, 3, 5], queries = [[1, 3], [0, 4]]", "output": "[8, 15]", "explanation": "Sum [1..3] = 4 + 1 + 3 = 8; sum [0..4] = 15."}],
        "title": "O(1) Range Sum Evaluation",
        "intuition": "Precompute prefix sum array. For each query [L, R], evaluate prefix[R] - (L > 0 ? prefix[L - 1] : 0).",
        "steps": ["1. Build prefix sum array in O(N).", "2. For each query [L, R]: return prefix[R] - (L > 0 ? prefix[L-1] : 0)."]
    },
    20249: {
        "statement": "Given an array of integers arr, find an equilibrium index such that the sum of elements at lower indices equals the sum of elements at higher indices. Return -1 if no such index exists.",
        "examples": [{"input": "arr = [-7, 1, 5, 2, -4, 3, 0]", "output": "3", "explanation": "arr[3] = 2. Left sum: -7 + 1 + 5 = -1. Right sum: -4 + 3 + 0 = -1."}],
        "title": "Total Sum Difference Equilibrium Check",
        "intuition": "Compute total sum. Maintain left_sum. At index i, right_sum = total_sum - left_sum - arr[i]. If left_sum == right_sum, i is equilibrium.",
        "steps": ["1. total_sum = sum(arr), left_sum = 0.", "2. For i from 0 to n-1: if left_sum == total_sum - left_sum - arr[i] return i; left_sum += arr[i].", "3. Return -1."]
    },
    20250: {
        "statement": "Given an array arr of n integers and q queries [L, R], calculate the floor of the arithmetic mean of elements in the range [L, R] for each query.",
        "examples": [{"input": "arr = [1, 2, 3, 4, 5], queries = [[0, 2], [1, 3]]", "output": "[2, 3]", "explanation": "Mean [0..2] = (1+2+3)/3 = 2; Mean [1..3] = (2+3+4)/3 = 3."}],
        "title": "Range Sum Division by Range Length",
        "intuition": "Compute range sum in O(1) via prefix sum. Divide by range length (R - L + 1).",
        "steps": ["1. Compute prefix sums.", "2. For each [L, R]: sum = pref[R] - (L > 0 ? pref[L-1] : 0).", "3. Mean = sum / (R - L + 1)."]
    },
    20251: {
        "statement": "Given an array of integers arr, determine if the array can be split into two contiguous non-empty parts such that the sum of elements in both parts is equal.",
        "examples": [{"input": "arr = [1, 2, 3, 4, 5, 5]", "output": "true", "explanation": "Split after index 3: [1, 2, 3, 4] sum = 10, [5, 5] sum = 10."}],
        "title": "Running Sum Half Total Check",
        "intuition": "Array can be split if there exists a prefix sum equal to total_sum / 2 (where total_sum must be even).",
        "steps": ["1. total = sum(arr). If total % 2 != 0 return false.", "2. left = 0.", "3. For x in arr: left += x; if left == total / 2 return true.", "4. Return false."]
    },
    20252: {
        "statement": "Given a 2D matrix of integers, find the largest rectangular submatrix (by area) whose elements sum to 0. Return the area or coordinates.",
        "examples": [{"input": "mat = [[9, 7, 16, 5], [1, -6, -7, 3], [1, 8, 7, 9], [7, -2, 0, 10]]", "output": "Area = 6", "explanation": "Submatrix with rows 1 to 2 and cols 1 to 3 sums to 0."}],
        "title": "Column Pair Compression to 1D Zero Sum",
        "intuition": "Fix pairs of columns (c1, c2). Maintain row sum array compressed to 1D. Apply maximum subarray with sum 0 using a hash map.",
        "steps": ["1. For column pair (c1, c2): compress matrix into 1D row sums.", "2. Find longest subarray with sum 0 using hash map of prefix sums.", "3. Update maximum rectangular area."]
    },
    20253: {
        "statement": "Given a 2D matrix of integers, find the maximum sum of any rectangular submatrix.",
        "examples": [{"input": "mat = [[1, 2, -1, -4, -20], [-8, -3, 4, 2, 1], [3, 8, 10, 1, 3], [-4, -1, 1, 7, -6]]", "output": "29", "explanation": "Submatrix from row 1, col 1 to row 2, col 3 has sum 29."}],
        "title": "2D Kadane's Algorithm",
        "intuition": "Fix column boundaries (left, right). Sum rows across column range into a 1D array. Apply Kadane's algorithm on the 1D array in O(rows).",
        "steps": ["1. For left from 0 to cols-1:", "2. Initialize temp row sum array.", "3. For right from left to cols-1: add col[right] to temp; run Kadane's on temp; track max sum."]
    },
    20255: {
        "statement": "Given a prefix sum array pref of size n, reconstruct and return the original array arr.",
        "examples": [{"input": "pref = [10, 30, 60, 100]", "output": "[10, 20, 30, 40]", "explanation": "arr[0] = pref[0] = 10, arr[1] = 30-10 = 20, arr[2] = 60-30 = 30, arr[3] = 100-60 = 40."}],
        "title": "Inverse Prefix Difference",
        "intuition": "arr[0] = pref[0], and for i >= 1, arr[i] = pref[i] - pref[i - 1].",
        "steps": ["1. arr[0] = pref[0].", "2. For i from 1 to n-1: arr[i] = pref[i] - pref[i-1].", "3. Return arr."]
    },
    20256: {
        "statement": "Given two binary arrays arr1 and arr2 of the same size n, find the length of the longest common span (i, j) such that sum(arr1[i..j]) == sum(arr2[i..j]).",
        "examples": [{"input": "arr1 = [0, 1, 0, 0, 0, 0], arr2 = [1, 0, 1, 0, 0, 1]", "output": "4", "explanation": "From index 1 to 4: arr1 has sum 1, arr2 has sum 1."}],
        "title": "Difference Array Prefix Hash Map",
        "intuition": "Define diff[k] = arr1[k] - arr2[k]. Equal span sum in arr1 and arr2 corresponds to a subarray in diff with sum 0.",
        "steps": ["1. diff[k] = arr1[k] - arr2[k].", "2. Find longest subarray in diff with sum 0 using prefix sum map.", "3. Return max length."]
    },
    20257: {
        "statement": "Implement a Difference Array data structure to perform range increment updates [L, R, val] in O(1) time and reconstruct the final array in O(N) time.",
        "examples": [{"input": "arr = [10, 5, 20, 40], updates: [0, 1, 10], [1, 3, 20]", "output": "[20, 35, 40, 60]", "explanation": "Updates applied in O(1) per query via diff array."}],
        "title": "O(1) Range Update Difference Array",
        "intuition": "To add val to [L, R], increment diff[L] += val and diff[R + 1] -= val. Taking the prefix sum of diff yields the updated array.",
        "steps": ["1. diff[L] += val, diff[R + 1] -= val for each update.", "2. Compute prefix sum of diff array to materialize updates.", "3. Return updated array."]
    },
    20258: {
        "statement": "Implement 2D Difference Array for O(1) range updates on submatrices [r1..r2, c1..c2] with value val.",
        "examples": [{"input": "matrix 3x3 of zeros, update [0..1, 0..1, +5]", "output": "2x2 submatrix incremented by 5", "explanation": "2D difference array applies updates in O(1)."}],
        "title": "2D Difference Array Four-Corner Update",
        "intuition": "Update submatrix [r1..r2, c1..c2]: diff[r1][c1] += v, diff[r1][c2+1] -= v, diff[r2+1][c1] -= v, diff[r2+1][c2+1] += v.",
        "steps": ["1. Apply 4-corner updates in diff array in O(1).", "2. Compute 2D prefix sums to recover the final matrix."]
    },
    20259: {
        "statement": "Given n ranges [L[i], R[i]], find the maximum occurred integer in all ranges. If multiple integers have maximum occurrence, return the smallest one.",
        "examples": [{"input": "L = [1, 4, 3, 1], R = [15, 8, 5, 4]", "output": "4", "explanation": "4 occurs in all 4 ranges."}],
        "title": "Difference Array Sweep-Line",
        "intuition": "Use difference array on the coordinate domain: diff[L[i]]++, diff[R[i] + 1]--. Running prefix sum gives count at each point.",
        "steps": ["1. Increment diff[L[i]], decrement diff[R[i] + 1].", "2. Run prefix sum tracking maximum occurrence.", "3. Return smallest coordinate with max occurrence."]
    },
    20260: {
        "statement": "Given a 2D matrix after representing the prefix sums of an original matrix before, reconstruct the before matrix.",
        "examples": [{"input": "after = [[1, 3], [4, 10]]", "output": "before = [[1, 2], [3, 4]]", "explanation": "Inverted 2D prefix sum."}],
        "title": "Inverted 2D Prefix Sum Formula",
        "intuition": "before[i][j] = after[i][j] - after[i-1][j] - after[i][j-1] + after[i-1][j-1].",
        "steps": ["1. Traverse cells from (0, 0) to (m-1, n-1).", "2. before[i][j] = after[i][j] - (i>0?after[i-1][j]:0) - (j>0?after[i][j-1]:0) + (i>0&&j>0?after[i-1][j-1]:0).", "3. Return before."]
    },
    20261: {
        "statement": "Given a set of intervals and a collection of query points, determine for each query point how many intervals contain it.",
        "examples": [{"input": "intervals = [[1, 4], [2, 6], [8, 10]], points = [3, 7]", "output": "[2, 0]", "explanation": "Point 3 is in [1, 4] and [2, 6] (2 intervals); point 7 is in none (0)."}],
        "title": "Coordinate Sweep / Binary Search",
        "intuition": "Count intervals starting <= point minus intervals ending < point using binary search (upper_bound on starts - lower_bound on ends).",
        "steps": ["1. Sort starts and ends arrays independently.", "2. Count starts <= p using upper_bound.", "3. Subtract ends < p using lower_bound."]
    },
    20262: {
        "statement": "Given an array of integers arr, determine if there is a non-empty subarray with a sum equal to 0.",
        "examples": [{"input": "arr = [4, 2, -3, 1, 6]", "output": "true", "explanation": "Subarray [-3, 1] + 2 = 0 (sum is 0 from index 1 to 3)."}],
        "title": "Prefix Sum Hash Set Duplicate Check",
        "intuition": "If prefix sum repeats (sum seen before) or equals 0, the subarray between the two occurrences sums to 0.",
        "steps": ["1. Initialize empty set seen = {0}.", "2. running_sum = 0.", "3. For x in arr: running_sum += x; if running_sum in seen return true; seen.add(running_sum).", "4. Return false."]
    },
    20263: {
        "statement": "Given an array of integers arr, find the length of the largest subarray with sum equal to 0.",
        "examples": [{"input": "arr = [15, -2, 2, -8, 1, 7, 10, 23]", "output": "5", "explanation": "Subarray [-2, 2, -8, 1, 7] has sum 0 and length 5."}],
        "title": "First-Occurrence Prefix Sum Hash Map",
        "intuition": "Record the first occurrence index of each prefix sum in a hash map. When the same sum is seen again at index i, subarray length is i - map[sum].",
        "steps": ["1. map = {0: -1}, max_len = 0, sum = 0.", "2. For i, x in enumerate(arr): sum += x; if sum in map: max_len = max(max_len, i - map[sum]); else map[sum] = i.", "3. Return max_len."]
    },
    20264: {
        "statement": "Given a binary array nums consisting of 0s and 1s, find the maximum length of a contiguous subarray with an equal number of 0 and 1.",
        "examples": [{"input": "nums = [0, 1, 0]", "output": "2", "explanation": "[0, 1] (or [1, 0]) has equal 0s and 1s, length 2."}],
        "title": "Zero as -1 Transform to Zero-Sum Subarray",
        "intuition": "Treat 0 as -1. The problem transforms directly into finding the longest subarray with sum 0.",
        "steps": ["1. Replace 0 with -1.", "2. Find longest subarray with sum 0 using prefix sum map.", "3. Return max length."]
    },
    20265: {
        "statement": "Given an array of integers arr and a positive integer k, find the length of the longest subarray with sum divisible by k.",
        "examples": [{"input": "arr = [2, 7, 6, 1, 4, 5], k = 3", "output": "4", "explanation": "Subarray [7, 6, 1, 4] has sum 18, which is divisible by 3 (length 4)."}],
        "title": "Modulo K Remainder First-Occurrence Map",
        "intuition": "If (sum1 % k) == (sum2 % k), the subarray between them has sum divisible by k. Store first occurrence of each remainder (sum % k + k) % k.",
        "steps": ["1. map = {0: -1}, max_len = 0, sum = 0.", "2. For i, x in enumerate(arr): sum += x; rem = (sum % k + k) % k.", "3. If rem in map: max_len = max(max_len, i - map[rem]); else map[rem] = i.", "4. Return max_len."]
    },
    20266: {
        "statement": "Given an array of integers arr and an integer k, find the length of the longest sub-array having sum equal to k.",
        "examples": [{"input": "arr = [10, 5, 2, 7, 1, 9], k = 15", "output": "4", "explanation": "Subarray [5, 2, 7, 1] has sum 15, length 4."}],
        "title": "Prefix Sum Target Complement Map",
        "intuition": "At each index i with cumulative sum S, search if S - k exists in the prefix sum map. If it exists at index j, subarray (j..i] has sum k.",
        "steps": ["1. map = {0: -1}, sum = 0, max_len = 0.", "2. For i, x in enumerate(arr): sum += x; if sum - k in map: max_len = max(max_len, i - map[sum - k]).", "3. If sum not in map: map[sum] = i.", "4. Return max_len."]
    },
    20267: {
        "statement": "Given an array of integers nums and an integer k, return the total number of continuous subarrays whose sum is divisible by k.",
        "examples": [{"input": "nums = [4, 5, 0, -2, -3, 1], k = 5", "output": "7", "explanation": "7 subarrays have sum divisible by 5."}],
        "title": "Remainder Frequency Combinations",
        "intuition": "Maintain frequency of each remainder (rem % k). Each time remainder rem appears, it can pair with all previous occurrences (adding count[rem] to answer).",
        "steps": ["1. rem_count = {0: 1}, sum = 0, total = 0.", "2. For x in nums: sum += x; rem = (sum % k + k) % k; total += rem_count.get(rem, 0); rem_count[rem] = rem_count.get(rem, 0) + 1.", "3. Return total."]
    },
    20268: {
        "statement": "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.",
        "examples": [{"input": "nums = [1, 1, 1], k = 2", "output": "2", "explanation": "Subarrays [1, 1] at indices [0, 1] and [1, 2] both sum to 2."}],
        "title": "Prefix Sum Frequency Map",
        "intuition": "Maintain a hash map of prefix sum frequencies. For current prefix sum S, add map[S - k] to total answer, then increment map[S].",
        "steps": ["1. freq = {0: 1}, sum = 0, ans = 0.", "2. For x in nums: sum += x; ans += freq.get(sum - k, 0); freq[sum] = freq.get(sum, 0) + 1.", "3. Return ans."]
    },
    20269: {
        "statement": "Given an array of integers A and an integer B, find the total number of subarrays having bitwise XOR of all elements equal to B.",
        "examples": [{"input": "A = [4, 2, 2, 6, 4], B = 6", "output": "4", "explanation": "Subarrays with XOR 6: [4, 2], [4, 2, 2, 6, 4], [2, 2, 6], [6]."}],
        "title": "Prefix XOR Frequency Matching",
        "intuition": "Prefix XOR xr has XOR sum B if there exists previous prefix XOR p such that xr ^ p = B, which means p = xr ^ B. Count frequencies in a hash map.",
        "steps": ["1. freq = {0: 1}, xr = 0, ans = 0.", "2. For x in A: xr ^= x; ans += freq.get(xr ^ B, 0); freq[xr] = freq.get(xr, 0) + 1.", "3. Return ans."]
    },

    # ---------------- NUMBER THEORY (4) ----------------
    20521: {
        "statement": "Given two integers n and r, calculate the combination value nCr = n! / (r! * (n - r)!). Return the answer modulo 10^9 + 7.",
        "examples": [{"input": "n = 5, r = 2", "output": "10", "explanation": "5C2 = (5 * 4) / (2 * 1) = 10."}],
        "title": "Multiplicative Combination with Modulo",
        "intuition": "Use Pascal's triangle DP nCr = (n-1)C(r-1) + (n-1)Cr or modular inverse with precomputed factorials.",
        "steps": ["1. If r > n return 0; if r == 0 or r == n return 1.", "2. r = min(r, n - r).", "3. Compute using DP array or modular inverse."]
    },
    20522: {
        "statement": "Given an integer n, calculate Euler's Totient Function phi(n), which counts the positive integers up to n that are relatively prime to n (gcd(k, n) == 1).",
        "examples": [{"input": "n = 6", "output": "2", "explanation": "Numbers coprime to 6 are 1 and 5 (total 2)."}],
        "title": "Euler's Product Formula",
        "intuition": "phi(n) = n * prod(1 - 1/p) for each distinct prime factor p of n.",
        "steps": ["1. result = n, p = 2.", "2. While p * p <= n: if p divides n, while n % p == 0: n /= p; result -= result / p; p++.", "3. If n > 1: result -= result / n.", "4. Return result."]
    },
    20525: {
        "statement": "Given three integers x, y, and p, compute (x^y) % p (modular exponentiation) in O(log y) time and O(1) space.",
        "examples": [{"input": "x = 2, y = 5, p = 13", "output": "6", "explanation": "2^5 = 32. 32 % 13 = 6."}],
        "title": "Binary Exponentiation with Modular Arithmetic",
        "intuition": "Repeatedly square x and reduce modulo p while processing bits of exponent y.",
        "steps": ["1. res = 1, x = x % p.", "2. While y > 0: if y & 1: res = (res * x) % p; x = (x * x) % p; y >>= 1.", "3. Return res."]
    },
    20526: {
        "statement": "Given two numbers L and R, find all prime numbers in the range [L, R] using Segmented Sieve in O((R - L + 1) * log(log R) + sqrt(R)) time.",
        "examples": [{"input": "L = 10, R = 20", "output": "[11, 13, 17, 19]", "explanation": "Primes between 10 and 20 are 11, 13, 17, 19."}],
        "title": "Segmented Sieve of Eratosthenes",
        "intuition": "Find all primes up to sqrt(R) using standard sieve. Use these base primes to mark multiples in range [L, R] on a boolean segment array of size R - L + 1.",
        "steps": ["1. Compute primes up to sqrt(R) using Sieve of Eratosthenes.", "2. Create boolean array is_prime of size R - L + 1 initialized to true.", "3. For each prime p: mark multiples in [L, R] as false.", "4. Collect all unmarked numbers >= 2."]
    }
}

updated_count = 0
for pid, d in g3_defs.items():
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
        
        for key in list(gfg.keys()):
            if gfg[key].get("id") == pid or key == entry.get("articleUrl") or key == entry.get("slug"):
                gfg[key] = entry
        updated_count += 1

with open('./src/data/gfgAuthenticArticles.json', 'w', encoding='utf-8') as f:
    json.dump(gfg, f, indent=2, ensure_ascii=False)

print(f"Applied Group 3 enrichments to {updated_count} problems successfully!")
