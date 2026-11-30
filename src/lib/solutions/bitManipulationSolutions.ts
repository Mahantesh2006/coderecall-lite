import { StriverProblemData } from '../striverSolutionsLibrary';

export const BIT_MANIPULATION_SOLUTIONS: Record<string, StriverProblemData> = {
  'introduction-to-bit-manipulation': {
    step: 'Step 8.1',
    statement: 'Given an integer `N` and a 1-based bit index `i`: (1) Check if the `i-th` bit is set, (2) Set the `i-th` bit, (3) Clear/Unset the `i-th` bit.',
    examples: [
      { input: 'N = 70 (binary 1000110), i = 3', output: 'Check: 1, Set: 70, Clear: 66' }
    ],
    constraints: ['1 <= N <= 10^9', '1 <= i <= 31'],
    optimalSolution: {
      title: 'Bitwise Shift Masks',
      intuition: 'Use bit mask `(1 << (i - 1))`. Check with `&`, set with `|`, and clear with `& ~(1 << (i - 1))`.',
      steps: [
        '1. Check: (N & (1 << (i - 1))) != 0',
        '2. Set: N | (1 << (i - 1))',
        '3. Clear: N & ~(1 << (i - 1))'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `struct BitOps {
    bool checkBit(int n, int i) { return (n & (1 << (i - 1))) != 0; }
    int setBit(int n, int i) { return n | (1 << (i - 1)); }
    int clearBit(int n, int i) { return n & ~(1 << (i - 1)); }
};`,
        java: `public class Solution {
    public static boolean checkBit(int n, int i) { return (n & (1 << (i - 1))) != 0; }
    public static int setBit(int n, int i) { return n | (1 << (i - 1)); }
    public static int clearBit(int n, int i) { return n & ~(1 << (i - 1)); }
}`,
        python: `def bit_ops(n: int, i: int) -> tuple[bool, int, int]:
    check = (n & (1 << (i - 1))) != 0
    set_bit = n | (1 << (i - 1))
    clear_bit = n & ~(1 << (i - 1))
    return check, set_bit, clear_bit`,
        typescript: `function bitOps(n: number, i: number): { check: boolean; set: number; clear: number } {
    const mask = 1 << (i - 1);
    return {
        check: (n & mask) !== 0,
        set: n | mask,
        clear: n & ~mask
    };
}`
      }
    }
  },

  'check-if-a-number-is-odd-or-not': {
    step: 'Step 8.1',
    statement: 'Given an integer `N`, determine if it is odd or even using bitwise operators without using the modulo `%` operator.',
    examples: [
      { input: 'N = 15', output: 'Odd', explanation: '15 & 1 == 1.' },
      { input: 'N = 44', output: 'Even', explanation: '44 & 1 == 0.' }
    ],
    constraints: ['0 <= N <= 10^9'],
    optimalSolution: {
      title: 'Least Significant Bit Check',
      intuition: 'The least significant bit (LSB) of any odd number is 1. Checking `(N & 1) != 0` evaluates odd in 1 CPU cycle.',
      steps: [
        '1. If (N & 1) != 0 return "Odd".',
        '2. Else return "Even".'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `string oddEven(int n) {
    return (n & 1) ? "Odd" : "Even";
}`,
        java: `public class Solution {
    public static String oddEven(int n) {
        return (n & 1) == 1 ? "Odd" : "Even";
    }
}`,
        python: `def odd_even(n: int) -> str:
    return "Odd" if (n & 1) else "Even"`,
        typescript: `function oddEven(n: number): string {
    return (n & 1) ? "Odd" : "Even";
}`
      }
    }
  },

  'check-if-a-number-is-power-of-2-or-not': {
    step: 'Step 8.1',
    statement: 'Given an integer `n`, return `true` if it is a power of two. An integer `n` is a power of two if there exists an integer `x` such that `n == 2^x`.',
    examples: [
      { input: 'n = 16', output: 'true', explanation: '2^4 = 16.' },
      { input: 'n = 3', output: 'false' }
    ],
    constraints: ['-2^31 <= n <= 2^31 - 1'],
    optimalSolution: {
      title: 'Brian Kernighan\'s Bitwise Trick',
      intuition: 'A power of 2 has exactly one set bit in binary. Subtracting 1 flips all bits from the rightmost set bit onward. Thus `(n & (n - 1)) == 0` for all powers of 2 (with n > 0).',
      steps: [
        '1. If n <= 0 return false.',
        '2. Return (n & (n - 1)) == 0.'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool isPowerOfTwo(int n) {
        return n > 0 && (n & (1LL * n - 1)) == 0;
    }
};`,
        java: `class Solution {
    public boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
}`,
        python: `class Solution:
    def isPowerOfTwo(self, n: int) -> bool:
        return n > 0 and (n & (n - 1)) == 0`,
        typescript: `function isPowerOfTwo(n: number): boolean {
    return n > 0 && (n & (n - 1)) === 0;
}`
      }
    }
  },

  'count-number-of-set-bits': {
    step: 'Step 8.1',
    statement: 'Write a function that takes the binary representation of a positive integer and returns the number of set bits it has (also known as the Hamming weight).',
    examples: [
      { input: 'n = 11 (binary 1011)', output: '3' },
      { input: 'n = 128 (binary 10000000)', output: '1' }
    ],
    constraints: ['1 <= n <= 2^31 - 1'],
    optimalSolution: {
      title: 'Brian Kernighan’s Set Bit Elimination',
      intuition: 'Executing `n = n & (n - 1)` clears the lowest set bit in exactly 1 operation. The loop runs strictly equal to the number of set bits.',
      steps: [
        '1. Initialize count = 0.',
        '2. While n > 0: n = n & (n - 1), count++.',
        '3. Return count.'
      ],
      timeComplexity: 'O(K) where K is number of set bits (<= 32)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1); // Clears the lowest set bit
            count++;
        }
        return count;
    }
};`,
        java: `class Solution {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1);
            count++;
        }
        return count;
    }
}`,
        python: `class Solution:
    def hammingWeight(self, n: int) -> int:
        count = 0
        while n:
            n &= (n - 1)
            count += 1
        return count`,
        typescript: `function hammingWeight(n: number): number {
    let count = 0;
    while (n !== 0) {
        n = n & (n - 1);
        count++;
    }
    return count;
}`
      }
    }
  },

  'set-the-rightmost-unset-bit': {
    step: 'Step 8.1',
    statement: 'Given a non-negative integer `N`, set the rightmost unset bit (0) to 1.',
    examples: [
      { input: 'N = 6 (binary 110)', output: '7 (binary 111)' },
      { input: 'N = 15 (binary 1111)', output: '15 (all bits set)' }
    ],
    constraints: ['1 <= N <= 10^9'],
    optimalSolution: {
      title: 'Bitwise N | (N + 1)',
      intuition: 'Adding 1 to N flips the rightmost unset bit to 1 and all bits to its right to 0. Taking bitwise OR with original N sets the rightmost unset bit.',
      steps: [
        '1. Return N | (N + 1).'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int setRightmostUnsetBit(int n) {
    return n | (n + 1);
}`,
        java: `public class Solution {
    public static int setRightmostUnsetBit(int n) {
        return n | (n + 1);
    }
}`,
        python: `def set_rightmost_unset_bit(n: int) -> int:
    return n | (n + 1)`,
        typescript: `function setRightmostUnsetBit(n: number): number {
    return n | (n + 1);
}`
      }
    }
  },

  'swap-two-numbers': {
    step: 'Step 8.1',
    statement: 'Swap two integers `a` and `b` without using any third temporary variable.',
    examples: [
      { input: 'a = 5, b = 7', output: 'a = 7, b = 5' }
    ],
    constraints: ['-10^9 <= a, b <= 10^9'],
    optimalSolution: {
      title: 'XOR Swap Algorithm',
      intuition: 'Using XOR properties: `x ^ x = 0` and `x ^ 0 = x`. (1) `a = a ^ b`, (2) `b = a ^ b` (results in original a), (3) `a = a ^ b` (results in original b).',
      steps: [
        '1. a = a ^ b',
        '2. b = a ^ b',
        '3. a = a ^ b',
        '4. Return {a, b}.'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `pair<int, int> swapXor(int a, int b) {
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    return {a, b};
}`,
        java: `public class Solution {
    public static int[] swapXor(int a, int b) {
        a = a ^ b;
        b = a ^ b;
        a = a ^ b;
        return new int[]{a, b};
    }
}`,
        python: `def swap_xor(a: int, b: int) -> tuple[int, int]:
    a ^= b
    b ^= a
    a ^= b
    return a, b`,
        typescript: `function swapXor(a: number, b: number): [number, number] {
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    return [a, b];
}`
      }
    }
  },

  'divide-two-integers': {
    step: 'Step 8.1',
    statement: 'Given two integers `dividend` and `divisor`, divide two integers without using multiplication, division, and mod operators. Truncate toward zero.',
    examples: [
      { input: 'dividend = 10, divisor = 3', output: '3' },
      { input: 'dividend = 7, divisor = -3', output: '-2' }
    ],
    constraints: ['-2^31 <= dividend, divisor <= 2^31 - 1', 'divisor != 0'],
    optimalSolution: {
      title: 'Bitwise Exponential Subtraction (Powers of 2)',
      intuition: 'Find the largest power of 2 such that `(divisor << count) <= dividend`. Subtract `(divisor << count)` from dividend, add `(1 << count)` to quotient, and repeat.',
      steps: [
        '1. Handle 32-bit overflow edge case: if dividend == INT_MIN && divisor == -1 return INT_MAX.',
        '2. Determine sign of result.',
        '3. Work with absolute 64-bit values n = |dividend|, d = |divisor|.',
        '4. While n >= d:',
        '   a. Find max count where n >= (d << (count + 1)).',
        '   b. ans += (1LL << count), n -= (d << count).',
        '5. Return clamped sign * ans.'
      ],
      timeComplexity: 'O((log N)^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int divide(int dividend, int divisor) {
        if (dividend == INT_MIN && divisor == -1) return INT_MAX;
        if (dividend == divisor) return 1;
        bool sign = (dividend >= 0) == (divisor >= 0);
        long long n = abs((long long)dividend);
        long long d = abs((long long)divisor);
        long long ans = 0;
        while (n >= d) {
            int count = 0;
            while (n >= (d << (count + 1))) {
                count++;
            }
            ans += 1LL << count;
            n -= d << count;
        }
        if (ans >= (1LL << 31) && sign) return INT_MAX;
        if (ans >= (1LL << 31) && !sign) return INT_MIN;
        return sign ? ans : -ans;
    }
};`,
        java: `class Solution {
    public int divide(int dividend, int divisor) {
        if (dividend == Integer.MIN_VALUE && divisor == -1) return Integer.MAX_VALUE;
        if (dividend == divisor) return 1;
        boolean sign = (dividend >= 0) == (divisor >= 0);
        long n = Math.abs((long) dividend);
        long d = Math.abs((long) divisor);
        long ans = 0;
        while (n >= d) {
            int count = 0;
            while (n >= (d << (count + 1))) {
                count++;
            }
            ans += 1L << count;
            n -= d << count;
        }
        if (ans >= (1L << 31) && sign) return Integer.MAX_VALUE;
        if (ans >= (1L << 31) && !sign) return Integer.MIN_VALUE;
        return sign ? (int) ans : (int) -ans;
    }
}`,
        python: `class Solution:
    def divide(self, dividend: int, divisor: int) -> int:
        if dividend == -2**31 and divisor == -1:
            return 2**31 - 1
        sign = (dividend >= 0) == (divisor >= 0)
        n, d = abs(dividend), abs(divisor)
        ans = 0
        while n >= d:
            count = 0
            while n >= (d << (count + 1)):
                count += 1
            ans += 1 << count
            n -= d << count
        res = ans if sign else -ans
        return min(max(-2**31, res), 2**31 - 1)`,
        typescript: `function divide(dividend: number, divisor: number): number {
    if (dividend === -Math.pow(2, 31) && divisor === -1) return Math.pow(2, 31) - 1;
    const sign = (dividend >= 0) === (divisor >= 0);
    let n = Math.abs(dividend);
    const d = Math.abs(divisor);
    let ans = 0;
    while (n >= d) {
        let count = 0;
        while (n >= (d * Math.pow(2, count + 1))) {
            count++;
        }
        ans += Math.pow(2, count);
        n -= d * Math.pow(2, count);
    }
    const res = sign ? ans : -ans;
    return Math.min(Math.max(-Math.pow(2, 31), res), Math.pow(2, 31) - 1);
}`
      }
    }
  },

  'find-xor-of-numbers-from-l-to-r': {
    step: 'Step 8.2',
    statement: 'Given two integers `L` and `R`, find the XOR sum of all numbers from `L` to `R` in O(1) time.',
    examples: [
      { input: 'L = 4, R = 8', output: '8', explanation: '4 ^ 5 ^ 6 ^ 7 ^ 8 = 8.' }
    ],
    constraints: ['1 <= L <= R <= 10^9'],
    optimalSolution: {
      title: 'Modulo-4 XOR Pattern & Prefix Reduction',
      intuition: 'XOR from 1 to N follows a repeating 4-period pattern: if N % 4 == 0 -> N, if 1 -> 1, if 2 -> N + 1, if 3 -> 0. XOR(L..R) = XOR(1..L-1) ^ XOR(1..R).',
      steps: [
        '1. f(N): compute XOR(1..N) via N % 4 pattern in O(1).',
        '2. Return f(L - 1) ^ f(R).'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int xor1ToN(int n) {
    if (n % 4 == 0) return n;
    if (n % 4 == 1) return 1;
    if (n % 4 == 2) return n + 1;
    return 0;
}

int findXOR(int l, int r) {
    return xor1ToN(l - 1) ^ xor1ToN(r);
}`,
        java: `public class Solution {
    private static int xor1ToN(int n) {
        if (n % 4 == 0) return n;
        if (n % 4 == 1) return 1;
        if (n % 4 == 2) return n + 1;
        return 0;
    }

    public static int findXOR(int l, int r) {
        return xor1ToN(l - 1) ^ xor1ToN(r);
    }
}`,
        python: `def xor_1_to_n(n: int) -> int:
    if n % 4 == 0: return n
    if n % 4 == 1: return 1
    if n % 4 == 2: return n + 1
    return 0

def find_xor(l: int, r: int) -> int:
    return xor_1_to_n(l - 1) ^ xor_1_to_n(r)`,
        typescript: `function xor1ToN(n: number): number {
    if (n % 4 === 0) return n;
    if (n % 4 === 1) return 1;
    if (n % 4 === 2) return n + 1;
    return 0;
}

function findXOR(l: number, r: number): number {
    return xor1ToN(l - 1) ^ xor1ToN(r);
}`
      }
    }
  },

  'prime-factorisation-of-a-number': {
    step: 'Step 8.3',
    statement: 'Given a number `N`, return its prime factorization in non-decreasing sorted order.',
    examples: [
      { input: 'N = 60', output: '[2, 2, 3, 5]', explanation: '2 * 2 * 3 * 5 = 60.' }
    ],
    constraints: ['2 <= N <= 10^9'],
    optimalSolution: {
      title: 'Trial Division up to Sqrt(N)',
      intuition: 'Test divisibility starting from 2 up to `sqrt(N)`. Whenever `i` divides N, divide out all factors of `i`. Any remaining N > 1 must itself be prime.',
      steps: [
        '1. For i from 2 up to sqrt(N):',
        '   a. While N % i == 0: add i to factors, N /= i.',
        '2. If N > 1: add N to factors.',
        '3. Return factors.'
      ],
      timeComplexity: 'O(sqrt(N))',
      spaceComplexity: 'O(log N) factors storage',
      code: {
        cpp: `vector<int> primeFactors(int n) {
    vector<int> factors;
    for (int i = 2; i * i <= n; i++) {
        while (n % i == 0) {
            factors.push_back(i);
            n /= i;
        }
    }
    if (n > 1) factors.push_back(n);
    return factors;
}`,
        java: `import java.util.*;

public class Solution {
    public static List<Integer> primeFactors(int n) {
        List<Integer> factors = new ArrayList<>();
        for (int i = 2; i * i <= n; i++) {
            while (n % i == 0) {
                factors.add(i);
                n /= i;
            }
        }
        if (n > 1) factors.add(n);
        return factors;
    }
}`,
        python: `def prime_factors(n: int) -> list[int]:
    factors = []
    i = 2
    while i * i <= n:
        while n % i == 0:
            factors.append(i)
            n //= i
        i += 1
    if n > 1:
        factors.append(n)
    return factors`,
        typescript: `function primeFactors(n: number): number[] {
    const factors: number[] = [];
    for (let i = 2; i * i <= n; i++) {
        while (n % i === 0) {
            factors.push(i);
            n = Math.floor(n / i);
        }
    }
    if (n > 1) factors.push(n);
    return factors;
}`
      }
    }
  },

  'sieve-of-eratosthenes': {
    step: 'Step 8.3',
    statement: 'Given an integer `n`, return the number of prime numbers strictly less than `n` using the Sieve of Eratosthenes.',
    examples: [
      { input: 'n = 10', output: '4', explanation: 'Primes less than 10: 2, 3, 5, 7.' },
      { input: 'n = 0', output: '0' }
    ],
    constraints: ['0 <= n <= 5 * 10^6'],
    optimalSolution: {
      title: 'Sieve of Eratosthenes',
      intuition: 'Initialize boolean array isPrime of size n with true. For each prime `p` up to `sqrt(n)`, mark all multiples `p*p, p*p + p, ...` as false.',
      steps: [
        '1. If n <= 2 return 0.',
        '2. isPrime array of size n filled with 1.',
        '3. For i from 2 up to sqrt(n): if isPrime[i] == 1, for j from i*i to n-1 step i: isPrime[j] = 0.',
        '4. Count 1s in isPrime from 2 to n-1.'
      ],
      timeComplexity: 'O(N log(log N))',
      spaceComplexity: 'O(N) boolean sieve array',
      code: {
        cpp: `class Solution {
public:
    int countPrimes(int n) {
        if (n <= 2) return 0;
        vector<bool> isPrime(n, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i * i < n; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j < n; j += i) {
                    isPrime[j] = false;
                }
            }
        }
        int count = 0;
        for (int i = 2; i < n; i++) if (isPrime[i]) count++;
        return count;
    }
};`,
        java: `import java.util.Arrays;

class Solution {
    public int countPrimes(int n) {
        if (n <= 2) return 0;
        boolean[] isPrime = new boolean[n];
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i * i < n; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j < n; j += i) {
                    isPrime[j] = false;
                }
            }
        }
        int count = 0;
        for (int i = 2; i < n; i++) if (isPrime[i]) count++;
        return count;
    }
}`,
        python: `class Solution:
    def countPrimes(self, n: int) -> int:
        if n <= 2:
            return 0
        is_prime = [True] * n
        is_prime[0] = is_prime[1] = False
        for i in range(2, int(n**0.5) + 1):
            if is_prime[i]:
                for j in range(i * i, n, i):
                    is_prime[j] = False
        return sum(is_prime)`,
        typescript: `function countPrimes(n: number): number {
    if (n <= 2) return 0;
    const isPrime = new Uint8Array(n).fill(1);
    isPrime[0] = isPrime[1] = 0;
    for (let i = 2; i * i < n; i++) {
        if (isPrime[i] === 1) {
            for (let j = i * i; j < n; j += i) {
                isPrime[j] = 0;
            }
        }
    }
    let count = 0;
    for (let i = 2; i < n; i++) if (isPrime[i] === 1) count++;
    return count;
}`
      }
    }
  }
};
