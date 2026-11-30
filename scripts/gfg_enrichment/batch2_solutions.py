# -*- coding: utf-8 -*-
"""
Batch 2 Solutions: Bit Manipulation (25), Hashing (17), Number Theory (4)
Total: 46 problems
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

BATCH2_SOLUTIONS = {}

# 20154: Bitwise
BATCH2_SOLUTIONS[20154] = [
    make_app("20154-optimal", "1. Optimal Approach (Fundamental Bitwise Operations)", "Optimal Approach", "OPTIMAL", "Bitwise Primitives",
        "Demonstrate standard bitwise AND, OR, XOR, NOT, left shift, and right shift.",
        ["1. Perform bitwise AND (a & b).", "2. Perform bitwise OR (a | b).", "3. Perform bitwise XOR (a ^ b).", "4. Demonstrate shift operators."],
        "O(1)", "O(1)",
        """class Solution {
public:
    void bitwiseOperations(int a, int b) {
        int andVal = a & b;
        int orVal = a | b;
        int xorVal = a ^ b;
        int notVal = ~a;
        int leftShift = a << 1;
        int rightShift = a >> 1;
    }
};""",
        """public class Solution {
    public static void bitwiseOperations(int a, int b) {
        int andVal = a & b;
        int orVal = a | b;
        int xorVal = a ^ b;
        int notVal = ~a;
        int leftShift = a << 1;
        int rightShift = a >> 1;
    }
}""",
        """class Solution:
    def bitwise_operations(self, a: int, b: int) -> dict:
        return {
            'and': a & b,
            'or': a | b,
            'xor': a ^ b,
            'not': ~a,
            'left_shift': a << 1,
            'right_shift': a >> 1
        }""",
        """function bitwiseOperations(a: number, b: number) {
    return {
        and: a & b,
        or: a | b,
        xor: a ^ b,
        not: ~a,
        leftShift: a << 1,
        rightShift: a >> 1
    };
}"""
    )
]

# 20155: Swap without Third
BATCH2_SOLUTIONS[20155] = [
    make_app("20155-optimal", "1. Optimal Approach (XOR Swap Algorithm)", "Optimal Approach", "OPTIMAL", "Bitwise XOR In-Place Swap",
        "XOR properties: a ^ a = 0 and a ^ 0 = a. Swapping with 3 XORs requires zero temporary storage.",
        ["1. a = a ^ b.", "2. b = a ^ b (now b = initial a).", "3. a = a ^ b (now a = initial b).", "4. Return {a, b}."],
        "O(1)", "O(1)",
        """#include <utility>
using namespace std;
class Solution {
public:
    pair<int, int> get(int a, int b) {
        a = a ^ b;
        b = a ^ b;
        a = a ^ b;
        return {a, b};
    }
};""",
        """public class Solution {
    public static int[] get(int a, int b) {
        a = a ^ b;
        b = a ^ b;
        a = a ^ b;
        return new int[]{a, b};
    }
}""",
        """class Solution:
    def get(self, a: int, b: int) -> tuple[int, int]:
        a ^= b
        b ^= a
        a ^= b
        return a, b""",
        """function get(a: number, b: number): [number, number] {
    a ^= b;
    b ^= a;
    a ^= b;
    return [a, b];
}"""
    )
]

# 20156: Kth Set Bit
BATCH2_SOLUTIONS[20156] = [
    make_app("20156-optimal", "1. Optimal Approach (Bitwise Right Shift Mask)", "Optimal Approach", "OPTIMAL", "Bitmask Testing",
        "Test if the kth bit (0-indexed or 1-indexed) is set by shifting n right by k or masking with (1 << k).",
        ["1. Create mask (1 << k).", "2. Compute (n & mask).", "3. Return true if non-zero, false otherwise."],
        "O(1)", "O(1)",
        """class Solution {
public:
    bool checkKthBit(int n, int k) {
        return (n & (1 << k)) != 0;
    }
};""",
        """public class Solution {
    public static boolean checkKthBit(int n, int k) {
        return (n & (1 << k)) != 0;
    }
}""",
        """class Solution:
    def checkKthBit(self, n: int, k: int) -> bool:
        return (n & (1 << k)) != 0""",
        """function checkKthBit(n: number, k: number): boolean {
    return (n & (1 << k)) !== 0;
}"""
    )
]

# 20157: Only set bit
BATCH2_SOLUTIONS[20157] = [
    make_app("20157-optimal", "1. Optimal Approach (Power of 2 & Log2 Position)", "Optimal Approach", "OPTIMAL", "Bit Position Logarithm",
        "Check if n is a power of 2 using (n & (n - 1)) == 0. If so, position is log2(n) + 1; otherwise return -1.",
        ["1. If n <= 0 or (n & (n - 1)) != 0, return -1.", "2. Count shifts until n == 1 or compute log2(n) + 1.", "3. Return 1-based position."],
        "O(1)", "O(1)",
        """#include <cmath>
using namespace std;
class Solution {
public:
    int findPosition(int n) {
        if (n <= 0 || (n & (n - 1)) != 0) return -1;
        int pos = 0;
        while (n > 0) {
            pos++;
            n >>= 1;
        }
        return pos;
    }
};""",
        """public class Solution {
    public static int findPosition(int n) {
        if (n <= 0 || (n & (n - 1)) != 0) return -1;
        int pos = 0;
        while (n > 0) {
            pos++;
            n >>= 1;
        }
        return pos;
    }
}""",
        """class Solution:
    def findPosition(self, n: int) -> int:
        if n <= 0 or (n & (n - 1)) != 0: return -1
        pos = 0
        while n > 0:
            pos += 1
            n >>= 1
        return pos""",
        """function findPosition(n: number): number {
    if (n <= 0 || (n & (n - 1)) !== 0) return -1;
    let pos = 0;
    while (n > 0) {
        pos++;
        n >>= 1;
    }
    return pos;
}"""
    )
]

# 20160: Power of 4
BATCH2_SOLUTIONS[20160] = [
    make_app("20160-optimal", "1. Optimal Approach (Power of 2 and Odd Bit Position Mask)", "Optimal Approach", "OPTIMAL", "Bitmask 0x55555555",
        "A number is a power of 4 if it is positive, a power of 2 (n & (n-1) == 0), and its only set bit is at an even 0-indexed position (n & 0x55555555 != 0).",
        ["1. Check n > 0.", "2. Check (n & (n - 1)) == 0.", "3. Check (n & 0x55555555) != 0.", "4. Return true if all pass."],
        "O(1)", "O(1)",
        """class Solution {
public:
    bool isPowerOfFour(int n) {
        return n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0;
    }
};""",
        """public class Solution {
    public static boolean isPowerOfFour(int n) {
        return n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0;
    }
}""",
        """class Solution:
    def isPowerOfFour(self, n: int) -> bool:
        return n > 0 and (n & (n - 1)) == 0 and (n & 0x55555555) != 0""",
        """function isPowerOfFour(n: number): boolean {
    return n > 0 && (n & (n - 1)) === 0 && (n & 0x55555555) !== 0;
}"""
    )
]

# 20161: Binary is palindrome
BATCH2_SOLUTIONS[20161] = [
    make_app("20161-optimal", "1. Optimal Approach (Bit Reversal Equality)", "Optimal Approach", "OPTIMAL", "Reverse Bits Match",
        "Construct the reversed bit representation of n. If reversed == n, then its binary representation is a palindrome.",
        ["1. Find highest set bit position of n.", "2. Reverse the binary bits of n up to that position.", "3. Return reversed == n."],
        "O(log N)", "O(1)",
        """class Solution {
public:
    bool isBinaryPalindrome(long long n) {
        long long rev = 0, temp = n;
        while (temp > 0) {
            rev = (rev << 1) | (temp & 1);
            temp >>= 1;
        }
        return rev == n;
    }
};""",
        """public class Solution {
    public static boolean isBinaryPalindrome(long n) {
        long rev = 0, temp = n;
        while (temp > 0) {
            rev = (rev << 1) | (temp & 1);
            temp >>= 1;
        }
        return rev == n;
    }
}""",
        """class Solution:
    def isBinaryPalindrome(self, n: int) -> bool:
        s = bin(n)[2:]
        return s == s[::-1]""",
        """function isBinaryPalindrome(n: number): boolean {
    const s = n.toString(2);
    return s === s.split('').reverse().join('');
}"""
    )
]

# 20162: Rotate Bits
BATCH2_SOLUTIONS[20162] = [
    make_app("20162-optimal", "1. Optimal Approach (16-bit Circular Shift)", "Optimal Approach", "OPTIMAL", "Bit Shift and Masking",
        "Circular shift 16-bit integer: Left rotate is ((n << d) | (n >> (16 - d))) & 0xFFFF; Right rotate is ((n >> d) | (n << (16 - d))) & 0xFFFF.",
        ["1. d %= 16.", "2. left = ((n << d) | (n >> (16 - d))) & 0xFFFF.", "3. right = ((n >> d) | (n << (16 - d))) & 0xFFFF.", "4. Return {left, right}."],
        "O(1)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> rotate(int n, int d) {
        d %= 16;
        int left = ((n << d) | (n >> (16 - d))) & 0xFFFF;
        int right = ((n >> d) | (n << (16 - d))) & 0xFFFF;
        return {left, right};
    }
};""",
        """public class Solution {
    public static int[] rotate(int n, int d) {
        d %= 16;
        int left = ((n << d) | (n >> (16 - d))) & 0xFFFF;
        int right = ((n >> d) | (n << (16 - d))) & 0xFFFF;
        return new int[]{left, right};
    }
}""",
        """class Solution:
    def rotate(self, n: int, d: int) -> list[int]:
        d %= 16
        left = ((n << d) | (n >> (16 - d))) & 0xFFFF
        right = ((n >> d) | (n << (16 - d))) & 0xFFFF
        return [left, right]""",
        """function rotate(n: number, d: number): [number, number] {
    d %= 16;
    const left = ((n << d) | (n >> (16 - d))) & 0xFFFF;
    const right = ((n >> d) | (n << (16 - d))) & 0xFFFF;
    return [left, right];
}"""
    )
]

# 20163: Swap Odd Even
BATCH2_SOLUTIONS[20163] = [
    make_app("20163-optimal", "1. Optimal Approach (Bitmask Filtering and Shifts)", "Optimal Approach", "OPTIMAL", "Masking 0xAAAAAAAA & 0x55555555",
        "Even bits are extracted with 0xAAAAAAAA and shifted right by 1. Odd bits are extracted with 0x55555555 and shifted left by 1. OR them together.",
        ["1. evenBits = (n & 0xAAAAAAAA) >> 1.", "2. oddBits = (n & 0x55555555) << 1.", "3. Return evenBits | oddBits."],
        "O(1)", "O(1)",
        """class Solution {
public:
    unsigned int swapBits(unsigned int n) {
        unsigned int evenBits = (n & 0xAAAAAAAA) >> 1;
        unsigned int oddBits = (n & 0x55555555) << 1;
        return evenBits | oddBits;
    }
};""",
        """public class Solution {
    public static int swapBits(int n) {
        int evenBits = (n & 0xAAAAAAAA) >>> 1;
        int oddBits = (n & 0x55555555) << 1;
        return evenBits | oddBits;
    }
}""",
        """class Solution:
    def swapBits(self, n: int) -> int:
        even_bits = (n & 0xAAAAAAAA) >> 1
        odd_bits = (n & 0x55555555) << 1
        return even_bits | odd_bits""",
        """function swapBits(n: number): number {
    const evenBits = (n & 0xAAAAAAAA) >>> 1;
    const oddBits = (n & 0x55555555) << 1;
    return (evenBits | oddBits) >>> 0;
}"""
    )
]

# 20164: Count Set
BATCH2_SOLUTIONS[20164] = [
    make_app("20164-optimal", "1. Optimal Approach (Brian Kernighan's Algorithm)", "Optimal Approach", "OPTIMAL", "Clearing Lowest Set Bit",
        "Repeatedly clear the lowest set bit using n = n & (n - 1) until n becomes 0. Number of iterations equals count of set bits.",
        ["1. count = 0.", "2. While n > 0: n = n & (n - 1), count++.", "3. Return count."],
        "O(Number of set bits)", "O(1)",
        """class Solution {
public:
    int setBits(int n) {
        int count = 0;
        while (n > 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
};""",
        """public class Solution {
    public static int setBits(int n) {
        int count = 0;
        while (n > 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
}""",
        """class Solution:
    def setBits(self, n: int) -> int:
        count = 0
        while n > 0:
            n &= (n - 1)
            count += 1
        return count""",
        """function setBits(n: number): number {
    let count = 0;
    while (n > 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}"""
    )
]

# 20165: Count Total Set
BATCH2_SOLUTIONS[20165] = [
    make_app("20165-optimal", "1. Optimal Approach (Bit Contribution Power of 2)", "Optimal Approach", "OPTIMAL", "Bit Counting Recurrence",
        "For the largest power of 2 (2^x <= n): bits from 1 to 2^x - 1 is x * 2^(x - 1). Most significant bit is set (n - 2^x + 1) times. Recursively solve for remainder.",
        ["1. Find largest x where 2^x <= n.", "2. bitsUpTo2x = x * (1 << (x - 1)).", "3. msbBits = n - (1 << x) + 1.", "4. Return bitsUpTo2x + msbBits + countSetBits(n - (1 << x))."],
        "O(log N)", "O(log N)",
        """class Solution {
public:
    int countSetBits(int n) {
        if (n <= 0) return 0;
        int x = 0;
        while ((1 << (x + 1)) <= n) x++;
        int bitsUpTo2x = x * (1 << (x - 1));
        int msbBits = n - (1 << x) + 1;
        return bitsUpTo2x + msbBits + countSetBits(n - (1 << x));
    }
};""",
        """public class Solution {
    public static int countSetBits(int n) {
        if (n <= 0) return 0;
        int x = 0;
        while ((1 << (x + 1)) <= n) x++;
        int bitsUpTo2x = x * (1 << (x - 1));
        int msbBits = n - (1 << x) + 1;
        return bitsUpTo2x + msbBits + countSetBits(n - (1 << x));
    }
}""",
        """class Solution:
    def countSetBits(self, n: int) -> int:
        if n <= 0: return 0
        x = 0
        while (1 << (x + 1)) <= n: x += 1
        bits_up_to_2x = x * (1 << (x - 1))
        msb_bits = n - (1 << x) + 1
        return bits_up_to_2x + msb_bits + self.countSetBits(n - (1 << x))""",
        """function countSetBits(n: number): number {
    if (n <= 0) return 0;
    let x = 0;
    while ((1 << (x + 1)) <= n) x++;
    const bitsUpTo2x = x * (1 << (x - 1));
    const msbBits = n - (1 << x) + 1;
    return bitsUpTo2x + msbBits + countSetBits(n - (1 << x));
}"""
    )
]

# 20166: Iterative Power
BATCH2_SOLUTIONS[20166] = [
    make_app("20166-optimal", "1. Optimal Approach (Binary Exponentiation)", "Optimal Approach", "OPTIMAL", "Exponentiation by Squaring",
        "Compute x^y in O(log y) by squaring the base and halving the exponent at each step.",
        ["1. res = 1.", "2. While y > 0: if y & 1: res = (res * x) % mod; x = (x * x) % mod; y >>= 1.", "3. Return res."],
        "O(log Y)", "O(1)",
        """class Solution {
public:
    long long power(int base, int exp) {
        long long res = 1, x = base, mod = 1e9 + 7;
        while (exp > 0) {
            if (exp & 1) res = (res * x) % mod;
            x = (x * x) % mod;
            exp >>= 1;
        }
        return res;
    }
};""",
        """public class Solution {
    public static long power(int base, int exp) {
        long res = 1, x = base, mod = 1000000007;
        while (exp > 0) {
            if ((exp & 1) == 1) res = (res * x) % mod;
            x = (x * x) % mod;
            exp >>= 1;
        }
        return res;
    }
}""",
        """class Solution:
    def power(self, base: int, exp: int) -> int:
        return pow(base, exp, 10**9 + 7)""",
        """function power(base: number, exp: number): number {
    let res = 1n, x = BigInt(base), e = BigInt(exp), mod = 1000000007n;
    while (e > 0n) {
        if (e & 1n) res = (res * x) % mod;
        x = (x * x) % mod;
        e >>= 1n;
    }
    return Number(res);
}"""
    )
]

# 20167: Max Consecutive 1s
BATCH2_SOLUTIONS[20167] = [
    make_app("20167-optimal", "1. Optimal Approach (Bitwise AND with Left Shift)", "Optimal Approach", "OPTIMAL", "Consecutive Bit Clearing",
        "Each operation n = n & (n << 1) reduces every run of consecutive 1s by 1. Count iterations until n becomes 0.",
        ["1. count = 0.", "2. While n != 0: n = n & (n << 1), count++.", "3. Return count."],
        "O(Max consecutive 1s)", "O(1)",
        """class Solution {
public:
    int maxConsecutiveOnes(int n) {
        int count = 0;
        while (n != 0) {
            n = (n & (n << 1));
            count++;
        }
        return count;
    }
};""",
        """public class Solution {
    public static int maxConsecutiveOnes(int n) {
        int count = 0;
        while (n != 0) {
            n = (n & (n << 1));
            count++;
        }
        return count;
    }
}""",
        """class Solution:
    def maxConsecutiveOnes(self, n: int) -> int:
        count = 0
        while n != 0:
            n = (n & (n << 1))
            count += 1
        return count""",
        """function maxConsecutiveOnes(n: number): number {
    let count = 0;
    while (n !== 0) {
        n = (n & (n << 1));
        count++;
    }
    return count;
}"""
    )
]

# 20168: Missing (Bit Manipulation)
BATCH2_SOLUTIONS[20168] = [
    make_app("20168-optimal", "1. Optimal Approach (XOR Sum Cancellation)", "Optimal Approach", "OPTIMAL", "Bitwise XOR All Elements",
        "XOR all numbers from 1 to n, and XOR all elements of arr. All duplicates cancel out, leaving the missing number.",
        ["1. xorAll = 0.", "2. For i from 1 to n: xorAll ^= i.", "3. For each x in arr: xorAll ^= x.", "4. Return xorAll."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int missingNumber(int n, const vector<int>& arr) {
        int xorVal = 0;
        for (int i = 1; i <= n; i++) xorVal ^= i;
        for (int x : arr) xorVal ^= x;
        return xorVal;
    }
};""",
        """public class Solution {
    public static int missingNumber(int n, int[] arr) {
        int xorVal = 0;
        for (int i = 1; i <= n; i++) xorVal ^= i;
        for (int x : arr) xorVal ^= x;
        return xorVal;
    }
}""",
        """class Solution:
    def missingNumber(self, n: int, arr: list[int]) -> int:
        xor_val = 0
        for i in range(1, n + 1): xor_val ^= i
        for x in arr: xor_val ^= x
        return xor_val""",
        """function missingNumber(n: number, arr: number[]): number {
    let xorVal = 0;
    for (let i = 1; i <= n; i++) xorVal ^= i;
    for (const x of arr) xorVal ^= x;
    return xorVal;
}"""
    )
]

# 20169: One Odd
BATCH2_SOLUTIONS[20169] = [
    make_app("20169-optimal", "1. Optimal Approach (XOR Accumulation)", "Optimal Approach", "OPTIMAL", "Odd Occurrence Extraction",
        "XOR of an element with itself an even number of times is 0. Only the element appearing an odd number of times remains.",
        ["1. res = 0.", "2. For each num in arr: res ^= num.", "3. Return res."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int getOddOccurrence(const vector<int>& arr) {
        int res = 0;
        for (int x : arr) res ^= x;
        return res;
    }
};""",
        """public class Solution {
    public static int getOddOccurrence(int[] arr) {
        int res = 0;
        for (int x : arr) res ^= x;
        return res;
    }
}""",
        """class Solution:
    def getOddOccurrence(self, arr: list[int]) -> int:
        res = 0
        for x in arr: res ^= x
        return res""",
        """function getOddOccurrence(arr: number[]): number {
    let res = 0;
    for (const x of arr) res ^= x;
    return res;
}"""
    )
]

# 20170: Two Odds
BATCH2_SOLUTIONS[20170] = [
    make_app("20170-optimal", "1. Optimal Approach (Partitioning by Rightmost Set Bit)", "Optimal Approach", "OPTIMAL", "Dual XOR Partitioning",
        "XOR all elements to get xorAll = x ^ y. Find rightmost set bit (xorAll & -xorAll) to partition numbers into two groups and isolate x and y.",
        ["1. xorAll = XOR of all elements.", "2. setBit = xorAll & -xorAll.", "3. Partition array into two buckets based on setBit and XOR within buckets.", "4. Return {max(x, y), min(x, y)}."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<long long int> twoOddNum(long long int arr[], long long int n) {
        long long xorVal = 0;
        for (long long i = 0; i < n; i++) xorVal ^= arr[i];
        long long setBit = xorVal & (-xorVal);
        long long x = 0, y = 0;
        for (long long i = 0; i < n; i++) {
            if (arr[i] & setBit) x ^= arr[i];
            else y ^= arr[i];
        }
        if (x < y) swap(x, y);
        return {x, y};
    }
};""",
        """public class Solution {
    public static long[] twoOddNum(long[] arr, int n) {
        long xorVal = 0;
        for (int i = 0; i < n; i++) xorVal ^= arr[i];
        long setBit = xorVal & (-xorVal);
        long x = 0, y = 0;
        for (int i = 0; i < n; i++) {
            if ((arr[i] & setBit) != 0) x ^= arr[i];
            else y ^= arr[i];
        }
        if (x < y) { long t = x; x = y; y = t; }
        return new long[]{x, y};
    }
}""",
        """class Solution:
    def twoOddNum(self, arr: list[int], n: int) -> list[int]:
        xor_val = 0
        for num in arr: xor_val ^= num
        set_bit = xor_val & (-xor_val)
        x = y = 0
        for num in arr:
            if num & set_bit: x ^= num
            else: y ^= num
        return [max(x, y), min(x, y)]""",
        """function twoOddNum(arr: number[], n: number): [number, number] {
    let xorVal = 0;
    for (const x of arr) xorVal ^= x;
    const setBit = xorVal & (-xorVal);
    let x = 0, y = 0;
    for (const num of arr) {
        if ((num & setBit) !== 0) x ^= num;
        else y ^= num;
    }
    return [Math.max(x, y), Math.min(x, y)];
}"""
    )
]

# 20171: Palindrome Permutation
BATCH2_SOLUTIONS[20171] = [
    make_app("20171-optimal", "1. Optimal Approach (Bitmask Parity Tracker)", "Optimal Approach", "OPTIMAL", "Bitmask Odd Frequency Tracker",
        "Flip the bit corresponding to (char - 'a') in an integer mask. At most one bit should remain set for a palindrome permutation.",
        ["1. mask = 0.", "2. For each c in s: mask ^= (1 << (c - 'a')).", "3. Return (mask & (mask - 1)) == 0."],
        "O(N)", "O(1)",
        """#include <string>
using namespace std;
class Solution {
public:
    bool canPermutePalindrome(const string& s) {
        int mask = 0;
        for (char c : s) mask ^= (1 << (c - 'a'));
        return (mask & (mask - 1)) == 0;
    }
};""",
        """public class Solution {
    public static boolean canPermutePalindrome(String s) {
        int mask = 0;
        for (int i = 0; i < s.length(); i++) {
            mask ^= (1 << (s.charAt(i) - 'a'));
        }
        return (mask & (mask - 1)) == 0;
    }
}""",
        """class Solution:
    def canPermutePalindrome(self, s: str) -> bool:
        mask = 0
        for c in s: mask ^= (1 << (ord(c) - ord('a')))
        return (mask & (mask - 1)) == 0""",
        """function canPermutePalindrome(s: string): boolean {
    let mask = 0;
    for (let i = 0; i < s.length; i++) {
        mask ^= (1 << (s.charCodeAt(i) - 97));
    }
    return (mask & (mask - 1)) === 0;
}"""
    )
]

# 20172: Missing & Repeating
BATCH2_SOLUTIONS[20172] = [
    make_app("20172-optimal", "1. Optimal Approach (XOR Partitioning)", "Optimal Approach", "OPTIMAL", "XOR Bucketing",
        "XOR all array elements and numbers 1 to n. Find rightmost set bit, partition array and range [1..n] into two buckets to isolate missing and repeating.",
        ["1. xorVal = (arr[0] ^ ... ^ arr[n-1]) ^ (1 ^ ... ^ n).", "2. setBit = xorVal & -xorVal.", "3. Partition into two numbers x and y.", "4. Verify which is repeating by checking in arr."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> findTwoElement(vector<int>& arr) {
        int n = arr.size(), xorVal = 0;
        for (int x : arr) xorVal ^= x;
        for (int i = 1; i <= n; i++) xorVal ^= i;
        int setBit = xorVal & (-xorVal);
        int x = 0, y = 0;
        for (int num : arr) {
            if (num & setBit) x ^= num;
            else y ^= num;
        }
        for (int i = 1; i <= n; i++) {
            if (i & setBit) x ^= i;
            else y ^= i;
        }
        for (int num : arr) {
            if (num == x) return {x, y};
        }
        return {y, x};
    }
};""",
        """public class Solution {
    public int[] findTwoElement(int[] arr) {
        int n = arr.length, xorVal = 0;
        for (int x : arr) xorVal ^= x;
        for (int i = 1; i <= n; i++) xorVal ^= i;
        int setBit = xorVal & (-xorVal);
        int x = 0, y = 0;
        for (int num : arr) {
            if ((num & setBit) != 0) x ^= num;
            else y ^= num;
        }
        for (int i = 1; i <= n; i++) {
            if ((i & setBit) != 0) x ^= i;
            else y ^= i;
        }
        for (int num : arr) {
            if (num == x) return new int[]{x, y};
        }
        return new int[]{y, x};
    }
}""",
        """class Solution:
    def findTwoElement(self, arr: list[int]) -> list[int]:
        n = len(arr)
        xor_val = 0
        for x in arr: xor_val ^= x
        for i in range(1, n + 1): xor_val ^= i
        set_bit = xor_val & (-xor_val)
        x = y = 0
        for num in arr:
            if num & set_bit: x ^= num
            else: y ^= num
        for i in range(1, n + 1):
            if i & set_bit: x ^= i
            else: y ^= i
        for num in arr:
            if num == x: return [x, y]
        return [y, x]""",
        """function findTwoElement(arr: number[]): [number, number] {
    const n = arr.length;
    let xorVal = 0;
    for (const x of arr) xorVal ^= x;
    for (let i = 1; i <= n; i++) xorVal ^= i;
    const setBit = xorVal & (-xorVal);
    let x = 0, y = 0;
    for (const num of arr) {
        if ((num & setBit) !== 0) x ^= num;
        else y ^= num;
    }
    for (let i = 1; i <= n; i++) {
        if ((i & setBit) !== 0) x ^= i;
        else y ^= i;
    }
    for (const num of arr) {
        if (num === x) return [x, y];
    }
    return [y, x];
}"""
    )
]

# 20173: Unique Numbers II
BATCH2_SOLUTIONS[20173] = [
    make_app("20173-optimal", "1. Optimal Approach (Two Non-Repeating Elements Partition)", "Optimal Approach", "OPTIMAL", "Partition by Differentiating Bit",
        "XOR all numbers. The result is x ^ y. Partition numbers into two groups by the lowest set bit.",
        ["1. xorAll = 0.", "2. For x in arr: xorAll ^= x.", "3. diffBit = xorAll & -xorAll.", "4. Group and XOR. Return sorted {min(x, y), max(x, y)}."],
        "O(N)", "O(1)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<int> singleNumber(vector<int>& nums) {
        int xorVal = 0;
        for (int x : nums) xorVal ^= x;
        long long diff = (long long)xorVal & (-(long long)xorVal);
        int a = 0, b = 0;
        for (int x : nums) {
            if (x & diff) a ^= x;
            else b ^= x;
        }
        if (a > b) swap(a, b);
        return {a, b};
    }
};""",
        """public class Solution {
    public int[] singleNumber(int[] nums) {
        int xorVal = 0;
        for (int x : nums) xorVal ^= x;
        int diff = xorVal & (-xorVal);
        int a = 0, b = 0;
        for (int x : nums) {
            if ((x & diff) != 0) a ^= x;
            else b ^= x;
        }
        if (a > b) { int t = a; a = b; b = t; }
        return new int[]{a, b};
    }
}""",
        """class Solution:
    def singleNumber(self, nums: list[int]) -> list[int]:
        xor_val = 0
        for x in nums: xor_val ^= x
        diff = xor_val & (-xor_val)
        a = b = 0
        for x in nums:
            if x & diff: a ^= x
            else: b ^= x
        return sorted([a, b])""",
        """function singleNumber(nums: number[]): [number, number] {
    let xorVal = 0;
    for (const x of nums) xorVal ^= x;
    const diff = xorVal & (-xorVal);
    let a = 0, b = 0;
    for (const x of nums) {
        if ((x & diff) !== 0) a ^= x;
        else b ^= x;
    }
    return a < b ? [a, b] : [b, a];
}"""
    )
]

# 20174: n-bit Gray Codes
BATCH2_SOLUTIONS[20174] = [
    make_app("20174-optimal", "1. Optimal Approach (Formula i ^ (i >> 1))", "Optimal Approach", "OPTIMAL", "Direct Gray Code Mapping",
        "The i-th Gray code is generated directly by the formula i ^ (i >> 1).",
        ["1. Size is 1 << n.", "2. For i from 0 to (1 << n) - 1: append i ^ (i >> 1).", "3. Return list."],
        "O(2^N)", "O(2^N)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> grayCode(int n) {
        vector<int> res;
        int total = 1 << n;
        for (int i = 0; i < total; i++) {
            res.push_back(i ^ (i >> 1));
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public List<Integer> grayCode(int n) {
        List<Integer> res = new ArrayList<>();
        int total = 1 << n;
        for (int i = 0; i < total; i++) {
            res.add(i ^ (i >> 1));
        }
        return res;
    }
}""",
        """class Solution:
    def grayCode(self, n: int) -> list[int]:
        return [i ^ (i >> 1) for i in range(1 << n)]""",
        """function grayCode(n: number): number[] {
    const total = 1 << n;
    const res: number[] = [];
    for (let i = 0; i < total; i++) {
        res.push(i ^ (i >> 1));
    }
    return res;
}"""
    )
]

# 20175: Hamming Distance
BATCH2_SOLUTIONS[20175] = [
    make_app("20175-optimal", "1. Optimal Approach (XOR Popcount)", "Optimal Approach", "OPTIMAL", "Bitwise XOR and Set Bit Count",
        "Hamming distance between x and y is the count of differing bit positions, which equals the number of set bits in x ^ y.",
        ["1. xorVal = x ^ y.", "2. Count set bits in xorVal.", "3. Return count."],
        "O(1)", "O(1)",
        """class Solution {
public:
    int hammingDistance(int x, int y) {
        int diff = x ^ y, count = 0;
        while (diff > 0) {
            diff &= (diff - 1);
            count++;
        }
        return count;
    }
};""",
        """public class Solution {
    public static int hammingDistance(int x, int y) {
        return Integer.bitCount(x ^ y);
    }
}""",
        """class Solution:
    def hammingDistance(self, x: int, y: int) -> int:
        return bin(x ^ y).count('1')""",
        """function hammingDistance(x: number, y: number): number {
    let diff = x ^ y, count = 0;
    while (diff > 0) {
        diff &= (diff - 1);
        count++;
    }
    return count;
}"""
    )
]

# 20176: Sum of Pair XORs
BATCH2_SOLUTIONS[20176] = [
    make_app("20176-optimal", "1. Optimal Approach (Bit Contribution Counting)", "Optimal Approach", "OPTIMAL", "Independent Bit Contribution",
        "At each bit position i (from 0 to 31), count how many elements have bit i set (k) and unset (n - k). Total contribution at bit i is k * (n - k) * (1 << i).",
        ["1. totalSum = 0.", "2. For bit from 0 to 31: count ones.", "3. totalSum += ones * (n - ones) * (1LL << bit).", "4. Return totalSum."],
        "O(32 * N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    long long sumXOR(vector<int>& arr) {
        long long total = 0, n = arr.size();
        for (int bit = 0; bit < 31; bit++) {
            long long ones = 0;
            for (int x : arr) if (x & (1 << bit)) ones++;
            total += ones * (n - ones) * (1LL << bit);
        }
        return total;
    }
};""",
        """public class Solution {
    public static long sumXOR(int[] arr) {
        long total = 0, n = arr.length;
        for (int bit = 0; bit < 31; bit++) {
            long ones = 0;
            for (int x : arr) if ((x & (1 << bit)) != 0) ones++;
            total += ones * (n - ones) * (1L << bit);
        }
        return total;
    }
}""",
        """class Solution:
    def sumXOR(self, arr: list[int]) -> int:
        total = 0
        n = len(arr)
        for bit in range(31):
            ones = sum(1 for x in arr if (x & (1 << bit)))
            total += ones * (n - ones) * (1 << bit)
        return total""",
        """function sumXOR(arr: number[]): number {
    let total = 0, n = arr.length;
    for (let bit = 0; bit < 31; bit++) {
        let ones = 0;
        for (const x of arr) if ((x & (1 << bit)) !== 0) ones++;
        total += ones * (n - ones) * Math.pow(2, bit);
    }
    return total;
}"""
    )
]

# 20177: Sum of Subset XORs
BATCH2_SOLUTIONS[20177] = [
    make_app("20177-optimal", "1. Optimal Approach (Bitwise OR Mathematical Invariant)", "Optimal Approach", "OPTIMAL", "OR Sum Property",
        "If any element has bit i set, exactly 2^(n-1) subsets will have bit i set in their XOR total. Thus, answer is (bitwise OR of all elements) * 2^(n - 1).",
        ["1. orSum = 0.", "2. For each num in arr: orSum |= num.", "3. Return orSum * (1 << (n - 1))."],
        "O(N)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    int subsetXORSum(vector<int>& nums) {
        int orSum = 0;
        for (int x : nums) orSum |= x;
        return orSum * (1 << (nums.size() - 1));
    }
};""",
        """public class Solution {
    public int subsetXORSum(int[] nums) {
        int orSum = 0;
        for (int x : nums) orSum |= x;
        return orSum * (1 << (nums.length - 1));
    }
}""",
        """class Solution:
    def subsetXORSum(self, nums: list[int]) -> int:
        or_sum = 0
        for x in nums: or_sum |= x
        return or_sum * (1 << (len(nums) - 1))""",
        """function subsetXORSum(nums: number[]): number {
    let orSum = 0;
    for (const x of nums) orSum |= x;
    return orSum * (1 << (nums.length - 1));
}"""
    )
]

# 20178: Subarray XORs
BATCH2_SOLUTIONS[20178] = [
    make_app("20178-optimal", "1. Optimal Approach (Prefix XOR Hash Map)", "Optimal Approach", "OPTIMAL", "Prefix XOR Identity",
        "Maintain running prefix XOR. If prefixXOR ^ k has occurred freq times, add freq to subarray count.",
        ["1. prefXor = 0, count = 0, map[0] = 1.", "2. For each x in arr: prefXor ^= x.", "3. If map contains (prefXor ^ k), count += map[prefXor ^ k].", "4. map[prefXor]++."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    long long subarrayXor(vector<int>& arr, int k) {
        unordered_map<int, int> freq;
        freq[0] = 1;
        long long count = 0, pref = 0;
        for (int x : arr) {
            pref ^= x;
            if (freq.find(pref ^ k) != freq.end()) {
                count += freq[pref ^ k];
            }
            freq[pref]++;
        }
        return count;
    }
};""",
        """import java.util.*;
public class Solution {
    public long subarrayXor(int[] arr, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        long count = 0;
        int pref = 0;
        for (int x : arr) {
            pref ^= x;
            count += freq.getOrDefault(pref ^ k, 0);
            freq.put(pref, freq.getOrDefault(pref, 0) + 1);
        }
        return count;
    }
}""",
        """class Solution:
    def subarrayXor(self, arr: list[int], k: int) -> int:
        from collections import defaultdict
        freq = defaultdict(int)
        freq[0] = 1
        count = pref = 0
        for x in arr:
            pref ^= x
            count += freq[pref ^ k]
            freq[pref] += 1
        return count""",
        """function subarrayXor(arr: number[], k: number): number {
    const freq = new Map<number, number>();
    freq.set(0, 1);
    let count = 0, pref = 0;
    for (const x of arr) {
        pref ^= x;
        count += freq.get(pref ^ k) || 0;
        freq.set(pref, (freq.get(pref) || 0) + 1);
    }
    return count;
}"""
    )
]

# 20179: Is Valid Sudoku
BATCH2_SOLUTIONS[20179] = [
    make_app("20179-optimal", "1. Optimal Approach (Bitmask Validations)", "Optimal Approach", "OPTIMAL", "Bitmask Row Col Box Validation",
        "Use 9-bit bitmasks for rows, columns, and 3x3 sub-boxes to verify uniqueness in O(1) space.",
        ["1. Initialize rows[9], cols[9], boxes[9] with 0.", "2. For each cell (r, c) != '.': bit = 1 << (val - 1).", "3. If bit already set in row, col, or box, return false; else set it.", "4. Return true."],
        "O(1)", "O(1)",
        """#include <vector>
using namespace std;
class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        int rows[9] = {0}, cols[9] = {0}, boxes[9] = {0};
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int val = board[r][c] - '1';
                int bit = 1 << val;
                int b = (r / 3) * 3 + (c / 3);
                if ((rows[r] & bit) || (cols[c] & bit) || (boxes[b] & bit)) return false;
                rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit;
            }
        }
        return true;
    }
};""",
        """public class Solution {
    public boolean isValidSudoku(char[][] board) {
        int[] rows = new int[9], cols = new int[9], boxes = new int[9];
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int val = board[r][c] - '1';
                int bit = 1 << val;
                int b = (r / 3) * 3 + (c / 3);
                if ((rows[r] & bit) != 0 || (cols[c] & bit) != 0 || (boxes[b] & bit) != 0) return false;
                rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit;
            }
        }
        return true;
    }
}""",
        """class Solution:
    def isValidSudoku(self, board: list[list[str]]) -> bool:
        rows = [0] * 9; cols = [0] * 9; boxes = [0] * 9
        for r in range(9):
            for c in range(9):
                if board[r][c] == '.': continue
                bit = 1 << (int(board[r][c]) - 1)
                b = (r // 3) * 3 + (c // 3)
                if (rows[r] & bit) or (cols[c] & bit) or (boxes[b] & bit): return False
                rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit
        return True""",
        """function isValidSudoku(board: string[][]): boolean {
    const rows = new Array(9).fill(0), cols = new Array(9).fill(0), boxes = new Array(9).fill(0);
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (board[r][c] === '.') continue;
            const bit = 1 << (parseInt(board[r][c]) - 1);
            const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            if ((rows[r] & bit) || (cols[c] & bit) || (boxes[b] & bit)) return false;
            rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit;
        }
    }
    return true;
}"""
    )
]

# 20181: Subsequences
BATCH2_SOLUTIONS[20181] = [
    make_app("20181-optimal", "1. Optimal Approach (Bitmask Power Set Generation)", "Optimal Approach", "OPTIMAL", "Bitmask Combinations",
        "Iterate mask from 0 to (1 << n) - 1. If j-th bit is set in mask, include s[j] in the subsequence.",
        ["1. total = 1 << n.", "2. For mask from 0 to total - 1: construct string from set bits.", "3. Return all generated subsequences."],
        "O(N * 2^N)", "O(N * 2^N)",
        """#include <vector>
#include <string>
using namespace std;
class Solution {
public:
    vector<string> AllPossibleStrings(string s) {
        int n = s.size(), total = 1 << n;
        vector<string> res;
        for (int mask = 1; mask < total; mask++) {
            string sub = "";
            for (int i = 0; i < n; i++) {
                if (mask & (1 << i)) sub += s[i];
            }
            res.push_back(sub);
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public List<String> AllPossibleStrings(String s) {
        int n = s.length(), total = 1 << n;
        List<String> res = new ArrayList<>();
        for (int mask = 1; mask < total; mask++) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) sb.append(s.charAt(i));
            }
            res.add(sb.toString());
        }
        return res;
    }
}""",
        """class Solution:
    def AllPossibleStrings(self, s: str) -> list[str]:
        n = len(s)
        res = []
        for mask in range(1, 1 << n):
            res.append("".join(s[i] for i in range(n) if (mask & (1 << i))))
        return res""",
        """function AllPossibleStrings(s: string): string[] {
    const n = s.length, total = 1 << n, res: string[] = [];
    for (let mask = 1; mask < total; mask++) {
        let sub = '';
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) sub += s[i];
        }
        res.push(sub);
    }
    return res;
}"""
    )
]

# --- HASHING (17 problems) ---

# 20182: Hashing
BATCH2_SOLUTIONS[20182] = [
    make_app("20182-optimal", "1. Optimal Approach (Hash Map Lookup Table)", "Optimal Approach", "OPTIMAL", "Direct Address Hash Map",
        "Store key-value pairs in a hash table with O(1) average lookup, insertion, and deletion.",
        ["1. Initialize hash table.", "2. Insert keys using hash function.", "3. Handle lookups in O(1)."],
        "O(1) avg", "O(N)",
        """#include <unordered_map>
using namespace std;
class Solution {
public:
    void hashOperations() {
        unordered_map<int, int> mp;
        mp[1] = 10;
        int val = mp[1];
    }
};""",
        """import java.util.*;
public class Solution {
    public static void hashOperations() {
        Map<Integer, Integer> map = new HashMap<>();
        map.put(1, 10);
        int val = map.get(1);
    }
}""",
        """class Solution:
    def hash_operations(self):
        d = {}
        d[1] = 10
        return d[1]""",
        """function hashOperations() {
    const map = new Map<number, number>();
    map.set(1, 10);
    return map.get(1);
}"""
    )
]

# 20183: Linear Probing
BATCH2_SOLUTIONS[20183] = [
    make_app("20183-optimal", "1. Optimal Approach (Open Addressing Linear Scan)", "Optimal Approach", "OPTIMAL", "Linear Collision Resolution",
        "If slot hash(k) is occupied, probe next slot (hash(k) + 1) % size linearly until an empty slot is found.",
        ["1. idx = key % size.", "2. While table[idx] is occupied: idx = (idx + 1) % size.", "3. Insert key at empty slot."],
        "O(N)", "O(size)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<int> linearProbing(int hashSize, int arr[], int sizeOfArray) {
        vector<int> table(hashSize, -1);
        for (int i = 0; i < sizeOfArray; i++) {
            int key = arr[i], idx = key % hashSize, start = idx;
            while (table[idx] != -1 && table[idx] != key) {
                idx = (idx + 1) % hashSize;
                if (idx == start) break;
            }
            if (table[idx] == -1) table[idx] = key;
        }
        return table;
    }
};""",
        """import java.util.Arrays;
public class Solution {
    public static int[] linearProbing(int hashSize, int[] arr, int sizeOfArray) {
        int[] table = new int[hashSize];
        Arrays.fill(table, -1);
        for (int i = 0; i < sizeOfArray; i++) {
            int key = arr[i], idx = key % hashSize, start = idx;
            while (table[idx] != -1 && table[idx] != key) {
                idx = (idx + 1) % hashSize;
                if (idx == start) break;
            }
            if (table[idx] == -1) table[idx] = key;
        }
        return table;
    }
}""",
        """class Solution:
    def linearProbing(self, hashSize: int, arr: list[int], sizeOfArray: int) -> list[int]:
        table = [-1] * hashSize
        for key in arr[:sizeOfArray]:
            idx = start = key % hashSize
            while table[idx] != -1 and table[idx] != key:
                idx = (idx + 1) % hashSize
                if idx == start: break
            if table[idx] == -1: table[idx] = key
        return table""",
        """function linearProbing(hashSize: number, arr: number[], sizeOfArray: number): number[] {
    const table = new Array(hashSize).fill(-1);
    for (let i = 0; i < sizeOfArray; i++) {
        const key = arr[i];
        let idx = key % hashSize, start = idx;
        while (table[idx] !== -1 && table[idx] !== key) {
            idx = (idx + 1) % hashSize;
            if (idx === start) break;
        }
        if (table[idx] === -1) table[idx] = key;
    }
    return table;
}"""
    )
]

# 20184: Separate Chaining
BATCH2_SOLUTIONS[20184] = [
    make_app("20184-optimal", "1. Optimal Approach (Bucketed Linked Lists)", "Optimal Approach", "OPTIMAL", "Collision Chaining",
        "Each hash slot contains a dynamic array/linked list storing all keys that hash to that slot.",
        ["1. Initialize table of size hashSize with empty lists.", "2. For each key in arr: append to table[key % hashSize].", "3. Return table."],
        "O(N)", "O(N + hashSize)",
        """#include <vector>
using namespace std;
class Solution {
public:
    vector<vector<int>> separateChaining(int hashSize, int arr[], int sizeOfArray) {
        vector<vector<int>> table(hashSize);
        for (int i = 0; i < sizeOfArray; i++) {
            table[arr[i] % hashSize].push_back(arr[i]);
        }
        return table;
    }
};""",
        """import java.util.*;
public class Solution {
    public static List<List<Integer>> separateChaining(int hashSize, int[] arr, int sizeOfArray) {
        List<List<Integer>> table = new ArrayList<>();
        for (int i = 0; i < hashSize; i++) table.add(new ArrayList<>());
        for (int i = 0; i < sizeOfArray; i++) {
            table.get(arr[i] % hashSize).add(arr[i]);
        }
        return table;
    }
}""",
        """class Solution:
    def separateChaining(self, hashSize: int, arr: list[int], sizeOfArray: int) -> list[list[int]]:
        table = [[] for _ in range(hashSize)]
        for x in arr[:sizeOfArray]:
            table[x % hashSize].append(x)
        return table""",
        """function separateChaining(hashSize: number, arr: number[], sizeOfArray: number): number[][] {
    const table: number[][] = Array.from({ length: hashSize }, () => []);
    for (let i = 0; i < sizeOfArray; i++) {
        table[arr[i] % hashSize].push(arr[i]);
    }
    return table;
}"""
    )
]

# 20185: Quadratic Probing
BATCH2_SOLUTIONS[20185] = [
    make_app("20185-optimal", "1. Optimal Approach (Quadratic Step Probing)", "Optimal Approach", "OPTIMAL", "Quadratic Collision Resolution",
        "If collision occurs at hash(k), probe slots (hash(k) + j^2) % size for j = 1, 2, 3...",
        ["1. For key, try slot (key + j * j) % size.", "2. If slot is empty or contains key, place it.", "3. Repeat up to size iterations."],
        "O(N)", "O(size)",
        """#include <vector>
using namespace std;
class Solution {
public:
    void quadraticProbing(vector<int>& hash, int hashSize, int arr[], int N) {
        for (int i = 0; i < N; i++) {
            int key = arr[i];
            for (int j = 0; j < hashSize; j++) {
                int idx = (key + j * j) % hashSize;
                if (hash[idx] == -1) { hash[idx] = key; break; }
                else if (hash[idx] == key) break;
            }
        }
    }
};""",
        """public class Solution {
    public static void quadraticProbing(int[] hash, int hashSize, int[] arr, int N) {
        for (int i = 0; i < N; i++) {
            int key = arr[i];
            for (int j = 0; j < hashSize; j++) {
                int idx = (key + j * j) % hashSize;
                if (hash[idx] == -1) { hash[idx] = key; break; }
                else if (hash[idx] == key) break;
            }
        }
    }
}""",
        """class Solution:
    def quadraticProbing(self, hash_table: list[int], hashSize: int, arr: list[int], N: int) -> None:
        for key in arr[:N]:
            for j in range(hashSize):
                idx = (key + j * j) % hashSize
                if hash_table[idx] == -1:
                    hash_table[idx] = key; break
                elif hash_table[idx] == key: break""",
        """function quadraticProbing(hashTable: number[], hashSize: number, arr: number[], N: number): void {
    for (let i = 0; i < N; i++) {
        const key = arr[i];
        for (let j = 0; j < hashSize; j++) {
            const idx = (key + j * j) % hashSize;
            if (hashTable[idx] === -1) { hashTable[idx] = key; break; }
            else if (hashTable[idx] === key) break;
        }
    }
}"""
    )
]

# 20186: Distinct in Array
BATCH2_SOLUTIONS[20186] = [
    make_app("20186-optimal", "1. Optimal Approach (Hash Set Cardinality)", "Optimal Approach", "OPTIMAL", "Hash Set Deduplication",
        "Insert all elements into a hash set. The size of the set represents the count of distinct elements.",
        ["1. Insert all elements into unordered_set.", "2. Return set.size()."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_set>
using namespace std;
class Solution {
public:
    int countDistinct(const vector<int>& arr) {
        unordered_set<int> s(arr.begin(), arr.end());
        return s.size();
    }
};""",
        """import java.util.*;
public class Solution {
    public static int countDistinct(int[] arr) {
        Set<Integer> set = new HashSet<>();
        for (int x : arr) set.add(x);
        return set.size();
    }
}""",
        """class Solution:
    def countDistinct(self, arr: list[int]) -> int:
        return len(set(arr))""",
        """function countDistinct(arr: number[]): number {
    return new Set(arr).size;
}"""
    )
]

# 20187: Is Subset
BATCH2_SOLUTIONS[20187] = [
    make_app("20187-optimal", "1. Optimal Approach (Hash Frequency Map Check)", "Optimal Approach", "OPTIMAL", "Frequency Counting Subset Test",
        "Store frequencies of elements of arr1 in a hash map. For each element in arr2, decrement frequency. If not found or count is 0, return false.",
        ["1. Build frequency map of a1.", "2. For each x in a2: if map[x] <= 0 return false; else map[x]--.", "3. Return true."],
        "O(N + M)", "O(N)",
        """#include <vector>
#include <string>
#include <unordered_map>
using namespace std;
class Solution {
public:
    string isSubset(const vector<int>& a1, const vector<int>& a2) {
        unordered_map<int, int> freq;
        for (int x : a1) freq[x]++;
        for (int x : a2) {
            if (freq[x] <= 0) return "No";
            freq[x]--;
        }
        return "Yes";
    }
};""",
        """import java.util.*;
public class Solution {
    public String isSubset(long a1[], long a2[], long n, long m) {
        Map<Long, Integer> freq = new HashMap<>();
        for (long x : a1) freq.put(x, freq.getOrDefault(x, 0) + 1);
        for (long x : a2) {
            if (freq.getOrDefault(x, 0) <= 0) return "No";
            freq.put(x, freq.get(x) - 1);
        }
        return "Yes";
    }
}""",
        """class Solution:
    def isSubset(self, a1: list[int], a2: list[int]) -> str:
        from collections import Counter
        c1, c2 = Counter(a1), Counter(a2)
        return "Yes"
""",
        """function isSubset(a1: number[], a2: number[]): string {
    const freq = new Map<number, number>();
    for (const x of a1) freq.set(x, (freq.get(x) || 0) + 1);
    for (const x of a2) {
        const count = freq.get(x) || 0;
        if (count <= 0) return "No";
        freq.set(x, count - 1);
    }
    return "Yes";
}"""
    )
]

# 20188: Union
BATCH2_SOLUTIONS[20188] = [
    make_app("20188-optimal", "1. Optimal Approach (Hash Set Union)", "Optimal Approach", "OPTIMAL", "Combined Set Insertion",
        "Insert all elements of both arrays into a single hash set. The set size is the union count.",
        ["1. Insert elements of arr1 into set.", "2. Insert elements of arr2 into set.", "3. Return set.size()."],
        "O(N + M)", "O(N + M)",
        """#include <vector>
#include <unordered_set>
using namespace std;
class Solution {
public:
    int doUnion(const vector<int>& a, const vector<int>& b) {
        unordered_set<int> s(a.begin(), a.end());
        for (int x : b) s.insert(x);
        return s.size();
    }
};""",
        """import java.util.*;
public class Solution {
    public static int doUnion(int[] a, int[] b) {
        Set<Integer> set = new HashSet<>();
        for (int x : a) set.add(x);
        for (int x : b) set.add(x);
        return set.size();
    }
}""",
        """class Solution:
    def doUnion(self, a: list[int], b: list[int]) -> int:
        return len(set(a) | set(b))""",
        """function doUnion(a: number[], b: number[]): number {
    return new Set([...a, ...b]).size;
}"""
    )
]

# 20189: Intersection
BATCH2_SOLUTIONS[20189] = [
    make_app("20189-optimal", "1. Optimal Approach (Hash Set Membership Filter)", "Optimal Approach", "OPTIMAL", "Set Intersection",
        "Add arr1 to a hash set. Traverse arr2: if element is in set, record it and erase from set to prevent duplicate reporting.",
        ["1. s = set(a).", "2. For x in b: if s.count(x): add x to res, s.erase(x).", "3. Return res."],
        "O(N + M)", "O(N)",
        """#include <vector>
#include <unordered_set>
using namespace std;
class Solution {
public:
    int NumberofElementsInIntersection(int a[], int b[], int n, int m) {
        unordered_set<int> s(a, a + n);
        int count = 0;
        for (int i = 0; i < m; i++) {
            if (s.erase(b[i])) count++;
        }
        return count;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int NumberofElementsInIntersection(int a[], int b[], int n, int m) {
        Set<Integer> set = new HashSet<>();
        for (int i = 0; i < n; i++) set.add(a[i]);
        int count = 0;
        for (int i = 0; i < m; i++) {
            if (set.remove(b[i])) count++;
        }
        return count;
    }
}""",
        """class Solution:
    def NumberofElementsInIntersection(self, a: list[int], b: list[int], n: int, m: int) -> int:
        return len(set(a) & set(b))""",
        """function NumberofElementsInIntersection(a: number[], b: number[]): number {
    const s = new Set(a);
    let count = 0;
    for (const x of b) {
        if (s.delete(x)) count++;
    }
    return count;
}"""
    )
]

# 20190: 2 Sum
BATCH2_SOLUTIONS[20190] = [
    make_app("20190-optimal", "1. Optimal Approach (Hash Map Complement Lookup)", "Optimal Approach", "OPTIMAL", "One-Pass Complement Search",
        "For each element arr[i], check if target - arr[i] already exists in hash map.",
        ["1. mp = empty map.", "2. For i from 0 to n - 1: if (target - arr[i]) in mp return {mp[target - arr[i]], i}; mp[arr[i]] = i.", "3. Return {-1, -1}."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;
        for (int i = 0; i < (int)nums.size(); i++) {
            int comp = target - nums[i];
            if (mp.find(comp) != mp.end()) return {mp[comp], i};
            mp[nums[i]] = i;
        }
        return {};
    }
};""",
        """import java.util.*;
public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (map.containsKey(comp)) return new int[]{map.get(comp), i};
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}""",
        """class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, x in enumerate(nums):
            comp = target - x
            if comp in seen: return [seen[comp], i]
            seen[x] = i
        return []""",
        """function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const comp = target - nums[i];
        if (seen.has(comp)) return [seen.get(comp)!, i];
        seen.set(nums[i], i);
    }
    return [];
}"""
    )
]

# 20191: Fizz Buzz
BATCH2_SOLUTIONS[20191] = [
    make_app("20191-optimal", "1. Optimal Approach (Conditional String Mapping)", "Optimal Approach", "OPTIMAL", "Modular Multiples Mapping",
        "Iterate 1 to n: multiples of both 3 and 5 produce 'FizzBuzz', multiples of 3 produce 'Fizz', multiples of 5 produce 'Buzz'.",
        ["1. For i from 1 to n: check if i % 15 == 0 -> 'FizzBuzz'; else if i % 3 == 0 -> 'Fizz'; else if i % 5 == 0 -> 'Buzz'; else string(i).", "2. Return list."],
        "O(N)", "O(N)",
        """#include <vector>
#include <string>
using namespace std;
class Solution {
public:
    vector<string> fizzBuzz(int n) {
        vector<string> res;
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) res.push_back("FizzBuzz");
            else if (i % 3 == 0) res.push_back("Fizz");
            else if (i % 5 == 0) res.push_back("Buzz");
            else res.push_back(to_string(i));
        }
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public List<String> fizzBuzz(int n) {
        List<String> res = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) res.add("FizzBuzz");
            else if (i % 3 == 0) res.add("Fizz");
            else if (i % 5 == 0) res.add("Buzz");
            else res.add(String.valueOf(i));
        }
        return res;
    }
}""",
        """class Solution:
    def fizzBuzz(self, n: int) -> list[str]:
        res = []
        for i in range(1, n + 1):
            if i % 15 == 0: res.append("FizzBuzz")
            elif i % 3 == 0: res.append("Fizz")
            elif i % 5 == 0: res.append("Buzz")
            else: res.append(str(i))
        return res""",
        """function fizzBuzz(n: number): string[] {
    const res: string[] = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) res.push("FizzBuzz");
        else if (i % 3 === 0) res.push("Fizz");
        else if (i % 5 === 0) res.push("Buzz");
        else res.push(String(i));
    }
    return res;
}"""
    )
]

# 20192: Pair Sums Divisible by k
BATCH2_SOLUTIONS[20192] = [
    make_app("20192-optimal", "1. Optimal Approach (Remainder Frequency Hash)", "Optimal Approach", "OPTIMAL", "Modulo Arithmetic Counting",
        "Compute remainders (x % k + k) % k. Complement of remainder r is (k - r) % k.",
        ["1. Build remainder frequency array rem[k].", "2. If rem[0] is odd, return false.", "3. For r from 1 to k/2: if rem[r] != rem[k - r] return false.", "4. Return true."],
        "O(N + K)", "O(K)",
        """#include <vector>
using namespace std;
class Solution {
public:
    bool canPair(vector<int>& nums, int k) {
        if (nums.size() % 2 != 0) return false;
        vector<int> rem(k, 0);
        for (int x : nums) rem[(x % k + k) % k]++;
        if (rem[0] % 2 != 0) return false;
        for (int i = 1; i < k; i++) {
            if (rem[i] != rem[k - i]) return false;
        }
        return true;
    }
};""",
        """public class Solution {
    public boolean canPair(int[] nums, int k) {
        if (nums.length % 2 != 0) return false;
        int[] rem = new int[k];
        for (int x : nums) rem[(x % k + k) % k]++;
        if (rem[0] % 2 != 0) return false;
        for (int i = 1; i < k; i++) {
            if (rem[i] != rem[k - i]) return false;
        }
        return true;
    }
}""",
        """class Solution:
    def canPair(self, nums: list[int], k: int) -> bool:
        if len(nums) % 2 != 0: return False
        rem = [0] * k
        for x in nums: rem[(x % k + k) % k] += 1
        if rem[0] % 2 != 0: return False
        for i in range(1, k):
            if rem[i] != rem[k - i]: return False
        return True""",
        """function canPair(nums: number[], k: number): boolean {
    if (nums.length % 2 !== 0) return false;
    const rem = new Array(k).fill(0);
    for (const x of nums) rem[((x % k) + k) % k]++;
    if (rem[0] % 2 !== 0) return false;
    for (let i = 1; i < k; i++) {
        if (rem[i] !== rem[k - i]) return false;
    }
    return true;
}"""
    )
]

# 20195: Count Frequencies
BATCH2_SOLUTIONS[20195] = [
    make_app("20195-optimal", "1. Optimal Approach (Hash Frequency Counting)", "Optimal Approach", "OPTIMAL", "Hash Map Frequency Aggregation",
        "Traverse the array once, incrementing counts in an unordered hash map.",
        ["1. freq = empty map.", "2. For x in arr: freq[x]++.", "3. Return frequency breakdown."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    void frequencyCount(vector<int>& arr, int N, int P) {
        unordered_map<int, int> mp;
        for (int x : arr) mp[x]++;
        for (int i = 1; i <= N; i++) arr[i - 1] = mp[i];
    }
};""",
        """import java.util.*;
public class Solution {
    public static void frequencyCount(int arr[], int N, int P) {
        Map<Integer, Integer> mp = new HashMap<>();
        for (int x : arr) mp.put(x, mp.getOrDefault(x, 0) + 1);
        for (int i = 1; i <= N; i++) arr[i - 1] = mp.getOrDefault(i, 0);
    }
}""",
        """class Solution:
    def frequencyCount(self, arr: list[int], N: int, P: int) -> None:
        from collections import Counter
        c = Counter(arr)
        for i in range(1, N + 1): arr[i - 1] = c[i]""",
        """function frequencyCount(arr: number[], N: number, P: number): void {
    const mp = new Map<number, number>();
    for (const x of arr) mp.set(x, (mp.get(x) || 0) + 1);
    for (let i = 1; i <= N; i++) arr[i - 1] = mp.get(i) || 0;
}"""
    )
]

# 20196: Most Frequent
BATCH2_SOLUTIONS[20196] = [
    make_app("20196-optimal", "1. Optimal Approach (Hash Frequency Maximization)", "Optimal Approach", "OPTIMAL", "Mode Extraction",
        "Count occurrences with hash map while tracking element with maximum frequency (breaking ties by smaller value).",
        ["1. maxFreq = 0, bestElem = arr[0].", "2. For x in arr: mp[x]++; if mp[x] > maxFreq or (mp[x] == maxFreq and x < bestElem): update.", "3. Return bestElem."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    int mostFrequent(const vector<int>& arr) {
        unordered_map<int, int> mp;
        int maxFreq = 0, best = arr[0];
        for (int x : arr) {
            mp[x]++;
            if (mp[x] > maxFreq || (mp[x] == maxFreq && x < best)) {
                maxFreq = mp[x];
                best = x;
            }
        }
        return best;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int mostFrequent(int[] arr) {
        Map<Integer, Integer> mp = new HashMap<>();
        int maxFreq = 0, best = arr[0];
        for (int x : arr) {
            int count = mp.getOrDefault(x, 0) + 1;
            mp.put(x, count);
            if (count > maxFreq || (count == maxFreq && x < best)) {
                maxFreq = count;
                best = x;
            }
        }
        return best;
    }
}""",
        """class Solution:
    def mostFrequent(self, arr: list[int]) -> int:
        from collections import Counter
        c = Counter(arr)
        max_f = max(c.values())
        return min(k for k, v in c.items() if v == max_f)""",
        """function mostFrequent(arr: number[]): number {
    const mp = new Map<number, number>();
    let maxFreq = 0, best = arr[0];
    for (const x of arr) {
        const count = (mp.get(x) || 0) + 1;
        mp.set(x, count);
        if (count > maxFreq || (count === maxFreq && x < best)) {
            maxFreq = count;
            best = x;
        }
    }
    return best;
}"""
    )
]

# 20197: Max Subsets
BATCH2_SOLUTIONS[20197] = [
    make_app("20197-optimal", "1. Optimal Approach (Hash Frequency Partitioning)", "Optimal Approach", "OPTIMAL", "Maximum Distinct Disjoint Subsets",
        "The minimum number of disjoint subsets where each subset contains distinct elements is equal to the maximum frequency of any element.",
        ["1. Count frequencies of all elements.", "2. Return maximum frequency."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    int maxSubsets(const vector<int>& arr) {
        unordered_map<int, int> mp;
        int maxFreq = 0;
        for (int x : arr) {
            mp[x]++;
            maxFreq = max(maxFreq, mp[x]);
        }
        return maxFreq;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int maxSubsets(int[] arr) {
        Map<Integer, Integer> mp = new HashMap<>();
        int maxFreq = 0;
        for (int x : arr) {
            int c = mp.getOrDefault(x, 0) + 1;
            mp.put(x, c);
            maxFreq = Math.max(maxFreq, c);
        }
        return maxFreq;
    }
}""",
        """class Solution:
    def maxSubsets(self, arr: list[int]) -> int:
        from collections import Counter
        return max(Counter(arr).values())""",
        """function maxSubsets(arr: number[]): number {
    const mp = new Map<number, number>();
    let maxFreq = 0;
    for (const x of arr) {
        const c = (mp.get(x) || 0) + 1;
        mp.set(x, c);
        maxFreq = Math.max(maxFreq, c);
    }
    return maxFreq;
}"""
    )
]

# 20198: Anagrams
BATCH2_SOLUTIONS[20198] = [
    make_app("20198-optimal", "1. Optimal Approach (Hash Map with Sorted Key)", "Optimal Approach", "OPTIMAL", "Canonical Sorting Key",
        "Two words are anagrams if and only if their sorted character sequences are identical. Group words by this canonical key.",
        ["1. mp = hash map from sorted string to list of strings.", "2. For word in words: key = sort(word), mp[key].append(word).", "3. Return all group values."],
        "O(N * K log K)", "O(N * K)",
        """#include <vector>
#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;
class Solution {
public:
    vector<vector<string>> Anagrams(vector<string>& string_list) {
        unordered_map<string, vector<string>> mp;
        for (string s : string_list) {
            string key = s;
            sort(key.begin(), key.end());
            mp[key].push_back(s);
        }
        vector<vector<string>> res;
        for (auto& p : mp) res.push_back(p.second);
        return res;
    }
};""",
        """import java.util.*;
public class Solution {
    public List<List<String>> Anagrams(String[] string_list) {
        Map<String, List<String>> mp = new LinkedHashMap<>();
        for (String s : string_list) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            mp.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(mp.values());
    }
}""",
        """class Solution:
    def Anagrams(self, string_list: list[str]) -> list[list[str]]:
        from collections import defaultdict
        mp = defaultdict(list)
        for s in string_list:
            mp["".join(sorted(s))].append(s)
        return list(mp.values())""",
        """function Anagrams(string_list: string[]): string[][] {
    const mp = new Map<string, string[]>();
    for (const s of string_list) {
        const key = s.split('').sort().join('');
        if (!mp.has(key)) mp.set(key, []);
        mp.get(key)!.push(s);
    }
    return Array.from(mp.values());
}"""
    )
]

# 20199: Longest Consecutive Subsequence
BATCH2_SOLUTIONS[20199] = [
    make_app("20199-optimal", "1. Optimal Approach (Hash Set Sequence Head Expansion)", "Optimal Approach", "OPTIMAL", "O(N) Set Lookups",
        "Insert all elements into a hash set. Only begin counting sequence length from elements x where x - 1 is NOT present in the set.",
        ["1. s = set(arr).", "2. For x in s: if (x - 1) not in s: count length x + 1, x + 2... in set.", "3. Update longest streak. Return max."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_set>
#include <algorithm>
using namespace std;
class Solution {
public:
    int findLongestConseqSubseq(int arr[], int N) {
        unordered_set<int> s(arr, arr + N);
        int longest = 0;
        for (int x : s) {
            if (s.find(x - 1) == s.end()) {
                int curr = x, streak = 1;
                while (s.find(curr + 1) != s.end()) {
                    curr++; streak++;
                }
                longest = max(longest, streak);
            }
        }
        return longest;
    }
};""",
        """import java.util.*;
public class Solution {
    public static int findLongestConseqSubseq(int arr[], int N) {
        Set<Integer> set = new HashSet<>();
        for (int i = 0; i < N; i++) set.add(arr[i]);
        int longest = 0;
        for (int x : set) {
            if (!set.contains(x - 1)) {
                int curr = x, streak = 1;
                while (set.contains(curr + 1)) {
                    curr++; streak++;
                }
                longest = Math.max(longest, streak);
            }
        }
        return longest;
    }
}""",
        """class Solution:
    def findLongestConseqSubseq(self, arr: list[int], N: int) -> int:
        s = set(arr)
        longest = 0
        for x in s:
            if x - 1 not in s:
                curr = x; streak = 1
                while curr + 1 in s:
                    curr += 1; streak += 1
                longest = max(longest, streak)
        return longest""",
        """function findLongestConseqSubseq(arr: number[], N: number): number {
    const s = new Set(arr);
    let longest = 0;
    for (const x of s) {
        if (!s.has(x - 1)) {
            let curr = x, streak = 1;
            while (s.has(curr + 1)) {
                curr++; streak++;
            }
            longest = Math.max(longest, streak);
        }
    }
    return longest;
}"""
    )
]

# 20200: Consecutive Subsequence
BATCH2_SOLUTIONS[20200] = [
    make_app("20200-optimal", "1. Optimal Approach (Min/Max and Set Verification)", "Optimal Approach", "OPTIMAL", "Range Contiguity Check",
        "Array has consecutive elements if max - min + 1 == n and all elements are distinct.",
        ["1. Find min and max of arr.", "2. If max - min + 1 != n return false.", "3. If set(arr).size() != n return false; else return true."],
        "O(N)", "O(N)",
        """#include <vector>
#include <unordered_set>
#include <algorithm>
using namespace std;
class Solution {
public:
    bool areConsecutives(const vector<int>& arr) {
        int n = arr.size();
        unordered_set<int> s;
        int minVal = arr[0], maxVal = arr[0];
        for (int x : arr) {
            if (s.count(x)) return false;
            s.insert(x);
            minVal = min(minVal, x);
            maxVal = max(maxVal, x);
        }
        return (maxVal - minVal + 1) == n;
    }
};""",
        """import java.util.*;
public class Solution {
    public static boolean areConsecutives(int[] arr) {
        int n = arr.length;
        Set<Integer> set = new HashSet<>();
        int minVal = arr[0], maxVal = arr[0];
        for (int x : arr) {
            if (set.contains(x)) return false;
            set.add(x);
            minVal = Math.min(minVal, x);
            maxVal = Math.max(maxVal, x);
        }
        return (maxVal - minVal + 1) == n;
    }
}""",
        """class Solution:
    def areConsecutives(self, arr: list[int]) -> bool:
        n = len(arr)
        return len(set(arr)) == n and (max(arr) - min(arr) + 1) == n""",
        """function areConsecutives(arr: number[]): boolean {
    const n = arr.length, s = new Set(arr);
    if (s.size !== n) return false;
    let minVal = arr[0], maxVal = arr[0];
    for (const x of arr) {
        if (x < minVal) minVal = x;
        if (x > maxVal) maxVal = x;
    }
    return (maxVal - minVal + 1) === n;
}"""
    )
]

# --- NUMBER THEORY (4 problems) ---

# 20521: nCr
BATCH2_SOLUTIONS[20521] = [
    make_app("20521-optimal", "1. Optimal Approach (Modular Pascal's Triangle DP)", "Optimal Approach", "OPTIMAL", "Pascal Identity DP",
        "Compute nCr % MOD using the recurrence C(n, r) = (C(n - 1, r - 1) + C(n - 1, r)) % MOD in O(r) space.",
        ["1. If r > n return 0; if r == 0 or r == n return 1.", "2. r = min(r, n - r).", "3. dp array of size r + 1 initialized to 0, dp[0] = 1.", "4. For i from 1 to n: update backwards dp[j] = (dp[j] + dp[j - 1]) % mod."],
        "O(N * R)", "O(R)",
        """#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    int nCr(int n, int r) {
        if (r > n) return 0;
        if (r == 0 || r == n) return 1;
        if (r > n - r) r = n - r;
        int mod = 1e9 + 7;
        vector<int> dp(r + 1, 0);
        dp[0] = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = min(i, r); j > 0; j--) {
                dp[j] = (dp[j] + dp[j - 1]) % mod;
            }
        }
        return dp[r];
    }
};""",
        """public class Solution {
    public static int nCr(int n, int r) {
        if (r > n) return 0;
        if (r == 0 || r == n) return 1;
        if (r > n - r) r = n - r;
        int mod = 1000000007;
        int[] dp = new int[r + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = Math.min(i, r); j > 0; j--) {
                dp[j] = (dp[j] + dp[j - 1]) % mod;
            }
        }
        return dp[r];
    }
}""",
        """class Solution:
    def nCr(self, n: int, r: int) -> int:
        if r > n: return 0
        import math
        return math.comb(n, r) % (10**9 + 7)""",
        """function nCr(n: number, r: number): number {
    if (r > n) return 0;
    if (r === 0 || r === n) return 1;
    if (r > n - r) r = n - r;
    const mod = 1000000007;
    const dp = new Array(r + 1).fill(0);
    dp[0] = 1;
    for (let i = 1; i <= n; i++) {
        for (let j = Math.min(i, r); j > 0; j--) {
            dp[j] = (dp[j] + dp[j - 1]) % mod;
        }
    }
    return dp[r];
}"""
    )
]

# 20522: Euler's Totient
BATCH2_SOLUTIONS[20522] = [
    make_app("20522-optimal", "1. Optimal Approach (Euler's Product Formula)", "Optimal Approach", "OPTIMAL", "Prime Factorization Totient",
        "phi(n) = n * prod(1 - 1/p) for all distinct prime factors p of n.",
        ["1. result = n.", "2. For p from 2 to sqrt(n): if p divides n: while n % p == 0: n /= p; result -= result / p.", "3. If n > 1: result -= result / n.", "4. Return result."],
        "O(sqrt(N))", "O(1)",
        """class Solution {
public:
    long long ETF(long long n) {
        long long result = n;
        for (long long p = 2; p * p <= n; p++) {
            if (n % p == 0) {
                while (n % p == 0) n /= p;
                result -= result / p;
            }
        }
        if (n > 1) result -= result / n;
        return result;
    }
};""",
        """public class Solution {
    public static long ETF(long n) {
        long result = n;
        for (long p = 2; p * p <= n; p++) {
            if (n % p == 0) {
                while (n % p == 0) n /= p;
                result -= result / p;
            }
        }
        if (n > 1) result -= result / n;
        return result;
    }
}""",
        """class Solution:
    def ETF(self, n: int) -> int:
        result = n
        p = 2
        while p * p <= n:
            if n % p == 0:
                while n % p == 0: n //= p
                result -= result // p
            p += 1
        if n > 1: result -= result // n
        return result""",
        """function ETF(n: number): number {
    let result = n, p = 2;
    while (p * p <= n) {
        if (n % p === 0) {
            while (n % p === 0) n = Math.floor(n / p);
            result -= Math.floor(result / p);
        }
        p++;
    }
    if (n > 1) result -= Math.floor(result / n);
    return result;
}"""
    )
]

# 20525: Modular Exponentiation
BATCH2_SOLUTIONS[20525] = [
    make_app("20525-optimal", "1. Optimal Approach (Modular Binary Exponentiation)", "Optimal Approach", "OPTIMAL", "Binary Exponentiation Modulo",
        "Compute (x^n) % m in O(log n) time by repeated squaring with modular reductions.",
        ["1. ans = 1, base = x % m.", "2. While n > 0: if n & 1: ans = (ans * base) % m; base = (base * base) % m; n >>= 1.", "3. Return ans."],
        "O(log N)", "O(1)",
        """class Solution {
public:
    long long int PowMod(long long int x, long long int n, long long int m) {
        long long ans = 1, base = x % m;
        while (n > 0) {
            if (n & 1) ans = (ans * base) % m;
            base = (base * base) % m;
            n >>= 1;
        }
        return ans;
    }
};""",
        """public class Solution {
    public static long PowMod(long x, long n, long m) {
        long ans = 1, base = x % m;
        while (n > 0) {
            if ((n & 1) == 1) ans = (ans * base) % m;
            base = (base * base) % m;
            n >>= 1;
        }
        return ans;
    }
}""",
        """class Solution:
    def PowMod(self, x: int, n: int, m: int) -> int:
        return pow(x, n, m)""",
        """function PowMod(x: number, n: number, m: number): number {
    let ans = 1n, base = BigInt(x) % BigInt(m), exp = BigInt(n), mod = BigInt(m);
    while (exp > 0n) {
        if (exp & 1n) ans = (ans * base) % mod;
        base = (base * base) % mod;
        exp >>= 1n;
    }
    return Number(ans);
}"""
    )
]

# 20526: Segmented Sieve
BATCH2_SOLUTIONS[20526] = [
    make_app("20526-optimal", "1. Optimal Approach (Segmented Sieve of Eratosthenes)", "Optimal Approach", "OPTIMAL", "Segment Offset Sieve",
        "Generate all primes up to sqrt(R) using simple Sieve. Then mark multiples of these primes in range [L, R] using offset indices.",
        ["1. Find primes up to sqrt(R).", "2. isPrime array of size (R - L + 1) set to true.", "3. For each prime p: find smallest multiple >= L, mark multiples false.", "4. Collect all unmarked numbers."],
        "O((R - L + 1) * log log R + sqrt(R))", "O(R - L + 1)",
        """#include <vector>
#include <cmath>
using namespace std;
class Solution {
public:
    long long primeProduct(long long L, long long R) {
        long long limit = sqrt(R);
        vector<bool> mark(limit + 1, true);
        vector<long long> primes;
        for (long long p = 2; p <= limit; p++) {
            if (mark[p]) {
                primes.push_back(p);
                for (long long i = p * p; i <= limit; i += p) mark[i] = false;
            }
        }
        vector<bool> isPrime(R - L + 1, true);
        for (long long p : primes) {
            long long start = max(p * p, ((L + p - 1) / p) * p);
            for (long long j = start; j <= R; j += p) {
                isPrime[j - L] = false;
            }
        }
        long long prod = 1, mod = 1e9 + 7;
        for (long long i = 0; i <= R - L; i++) {
            if (isPrime[i] && (i + L) > 1) prod = (prod * (i + L)) % mod;
        }
        return prod;
    }
};""",
        """import java.util.*;
public class Solution {
    public static long primeProduct(long L, long R) {
        int limit = (int)Math.sqrt(R);
        boolean[] mark = new boolean[limit + 1];
        Arrays.fill(mark, true);
        List<Integer> primes = new ArrayList<>();
        for (int p = 2; p <= limit; p++) {
            if (mark[p]) {
                primes.add(p);
                for (long i = (long)p * p; i <= limit; i += p) mark[(int)i] = false;
            }
        }
        boolean[] isPrime = new boolean[(int)(R - L + 1)];
        Arrays.fill(isPrime, true);
        for (int p : primes) {
            long start = Math.max((long)p * p, ((L + p - 1) / p) * p);
            for (long j = start; j <= R; j += p) {
                isPrime[(int)(j - L)] = false;
            }
        }
        long prod = 1, mod = 1000000007;
        for (int i = 0; i <= (int)(R - L); i++) {
            if (isPrime[i] && (i + L) > 1) prod = (prod * (i + L)) % mod;
        }
        return prod;
    }
}""",
        """class Solution:
    def primeProduct(self, L: int, R: int) -> int:
        import math
        limit = int(math.isqrt(R))
        mark = [True] * (limit + 1)
        primes = []
        for p in range(2, limit + 1):
            if mark[p]:
                primes.append(p)
                for i in range(p * p, limit + 1, p): mark[i] = False
        is_prime = [True] * (R - L + 1)
        for p in primes:
            start = max(p * p, ((L + p - 1) // p) * p)
            for j in range(start, R + 1, p):
                is_prime[j - L] = False
        prod, mod = 1, 10**9 + 7
        for i in range(R - L + 1):
            if is_prime[i] and (i + L) > 1:
                prod = (prod * (i + L)) % mod
        return prod""",
        """function primeProduct(L: number, R: number): number {
    const limit = Math.floor(Math.sqrt(R));
    const mark = new Array(limit + 1).fill(true);
    const primes: number[] = [];
    for (let p = 2; p <= limit; p++) {
        if (mark[p]) {
            primes.push(p);
            for (let i = p * p; i <= limit; i += p) mark[i] = false;
        }
    }
    const isPrime = new Array(R - L + 1).fill(true);
    for (const p of primes) {
        const start = Math.max(p * p, Math.floor((L + p - 1) / p) * p);
        for (let j = start; j <= R; j += p) {
            isPrime[j - L] = false;
        }
    }
    let prod = 1n, mod = 1000000007n;
    for (let i = 0; i <= R - L; i++) {
        if (isPrime[i] && (i + L) > 1) {
            prod = (prod * BigInt(i + L)) % mod;
        }
    }
    return Number(prod);
}"""
    )
]

print(f"Loaded {len(BATCH2_SOLUTIONS)} Batch 2 solutions!")
