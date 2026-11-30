export interface GfgProblemEnrichment {
  id: number;
  name?: string;
  statement: string;
  examples: {
    input: string;
    output: string;
    explanation: string;
  }[];
  approaches?: {
    name: string;
    type: 'Brute Force' | 'Better Approach' | 'Optimal Approach';
    title?: string;
    tag: 'BRUTE' | 'BETTER' | 'OPTIMAL';
    badgeColor?: string;
    intuition: string;
    algorithmSteps: string[];
    timeComplexity: string;
    spaceComplexity: string;
    code: {
      cpp: string;
      java: string;
      python: string;
      typescript: string;
    };
  }[];
}

export const GROUP_1_ENRICHMENTS: Record<number, GfgProblemEnrichment> = {
  // ── Fundamentals ──
  20011: {
    id: 20011,
    name: 'Big – Ω (Omega) Notation',
    statement: 'Big-Omega (Ω) notation is an asymptotic notation used in algorithmic analysis to describe the asymptotic lower bound of an algorithm\'s execution time or memory. Formally, f(n) = Ω(g(n)) if there exist positive constants c and n0 such that 0 <= c * g(n) <= f(n) for all n >= n0. Analyze and verify the best-case execution bounds for common algorithms such as linear search, insertion sort, and quicksort.',
    examples: [
      {
        input: 'Algorithm: Linear Search on array of size n with target at first index.',
        output: 'Time Bound: Ω(1)',
        explanation: 'In the best case scenario, the searched element is found at the very first position arr[0], completing in constant time.'
      },
      {
        input: 'Algorithm: Insertion Sort on already sorted array of size n.',
        output: 'Time Bound: Ω(n)',
        explanation: 'When the array is already sorted, the inner loop breaks immediately in 1 comparison per element, taking linear time total.'
      }
    ],
    approaches: [
      {
        name: '1. Asymptotic Lower Bound Analysis',
        type: 'Optimal Approach',
        title: 'Formal Mathematical Lower Bound Verification',
        tag: 'OPTIMAL',
        intuition: 'Big-Omega defines the theoretical floor: an algorithm cannot run faster than its Big-Omega bound for inputs of size n >= n0.',
        algorithmSteps: [
          '1. Express the running time T(n) as a function of input size n.',
          '2. Identify the lowest growth rate function g(n) such that T(n) >= c * g(n) for large n.',
          '3. Conclude that T(n) = Ω(g(n)), guaranteeing the lower performance threshold.'
        ],
        timeComplexity: 'O(1) analytical computation',
        spaceComplexity: 'O(1) auxiliary space',
        code: {
          cpp: `// Demonstration of Big-Omega lower bound in Linear Search
#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    // Best case: target at index 0 -> Omega(1) operations
    int linearSearchBestCase(const vector<int>& arr, int target) {
        if (!arr.empty() && arr[0] == target) return 0; // Omega(1)
        for (int i = 0; i < (int)arr.size(); i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }
};

int main() {
    Solution sol;
    vector<int> arr = {10, 20, 30, 40};
    cout << "Best case index: " << sol.linearSearchBestCase(arr, 10) << "\\n"; // 0
    return 0;
}`,
          java: `import java.util.*;

public class Solution {
    // Best case lower bound: target is the very first element -> Omega(1)
    public static int linearSearchBestCase(int[] arr, int target) {
        if (arr.length > 0 && arr[0] == target) return 0;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40};
        System.out.println("Best case index: " + linearSearchBestCase(arr, 10)); // 0
    }
}`,
          python: `class Solution:
    def linear_search_best_case(self, arr: list[int], target: int) -> int:
        # Best case: Omega(1) execution
        if arr and arr[0] == target:
            return 0
        for idx, val in enumerate(arr):
            if val == target:
                return idx
        return -1

if __name__ == "__main__":
    sol = Solution()
    print("Best case index:", sol.linear_search_best_case([10, 20, 30, 40], 10))`,
          typescript: `function linearSearchBestCase(arr: number[], target: number): number {
    if (arr.length > 0 && arr[0] === target) return 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

console.log("Best case index:", linearSearchBestCase([10, 20, 30, 40], 10));`
        }
      }
    ]
  },

  // ── Mathematics ──
  20016: {
    id: 20016,
    name: 'Check Whether Given Number is Even or Odd',
    statement: 'Given an integer n, determine whether the number is even or odd. An even number is divisible by 2 without remainder (n % 2 == 0), while an odd number leaves a remainder of 1 or -1.',
    examples: [
      {
        input: 'n = 15',
        output: 'Odd',
        explanation: '15 is not divisible by 2; 15 % 2 = 1, hence odd.'
      },
      {
        input: 'n = 42',
        output: 'Even',
        explanation: '42 is divisible by 2 with zero remainder, hence even.'
      }
    ],
    approaches: [
      {
        name: '1. Bitwise AND Parity Check',
        type: 'Optimal Approach',
        title: 'Single CPU Cycle Bitwise Check',
        tag: 'OPTIMAL',
        intuition: 'In 2s-complement binary representation, the least significant bit (LSB) is 0 for all even numbers and 1 for all odd numbers. Evaluating (n & 1) avoids division/modulo operations.',
        algorithmSteps: [
          '1. Evaluate (n & 1).',
          '2. If the bit is set (1), return "Odd".',
          '3. Otherwise, return "Even".'
        ],
        timeComplexity: 'O(1) — Single bitwise machine instruction.',
        spaceComplexity: 'O(1) — Zero auxiliary space.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    string evenOrOdd(long long n) {
        return (n & 1) ? "Odd" : "Even";
    }
};

int main() {
    Solution sol;
    cout << sol.evenOrOdd(15) << "\\n"; // Odd
    cout << sol.evenOrOdd(42) << "\\n"; // Even
    return 0;
}`,
          java: `public class Solution {
    public static String evenOrOdd(long n) {
        return (n & 1) == 1 ? "Odd" : "Even";
    }

    public static void main(String[] args) {
        System.out.println(evenOrOdd(15)); // Odd
        System.out.println(evenOrOdd(42)); // Even
    }
}`,
          python: `class Solution:
    def even_or_odd(self, n: int) -> str:
        return "Odd" if (n & 1) else "Even"

if __name__ == "__main__":
    sol = Solution()
    print(sol.even_or_odd(15)) # Odd
    print(sol.even_or_odd(42)) # Even`,
          typescript: `function evenOrOdd(n: number): string {
    return (n & 1) ? "Odd" : "Even";
}

console.log(evenOrOdd(15)); // Odd
console.log(evenOrOdd(42)); // Even`
        }
      }
    ]
  },

  20017: {
    id: 20017,
    name: 'Sum of First n Natural Numbers',
    statement: 'Given an integer n, calculate the sum of the first n positive natural numbers (1 + 2 + 3 + ... + n).',
    examples: [
      {
        input: 'n = 5',
        output: '15',
        explanation: 'Sum = 1 + 2 + 3 + 4 + 5 = 15.'
      },
      {
        input: 'n = 10',
        output: '55',
        explanation: 'Sum = 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 = 55.'
      }
    ],
    approaches: [
      {
        name: '1. Gauss Formula Approach',
        type: 'Optimal Approach',
        title: 'Closed-Form O(1) Mathematical Formula',
        tag: 'OPTIMAL',
        intuition: 'Carl Friedrich Gauss proved that the sum of the first n natural numbers is given by the algebraic closed form n * (n + 1) / 2.',
        algorithmSteps: [
          '1. Cast n to a 64-bit integer to avoid integer overflow.',
          '2. Compute (n * (n + 1)) / 2.',
          '3. Return the product.'
        ],
        timeComplexity: 'O(1) — Constant time arithmetic operations.',
        spaceComplexity: 'O(1) — Constant auxiliary memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    long long findSum(long long n) {
        return (n * (n + 1)) / 2;
    }
};

int main() {
    Solution sol;
    cout << sol.findSum(5) << "\\n";  // 15
    cout << sol.findSum(10) << "\\n"; // 55
    return 0;
}`,
          java: `public class Solution {
    public static long findSum(long n) {
        return (n * (n + 1)) / 2;
    }

    public static void main(String[] args) {
        System.out.println(findSum(5));  // 15
        System.out.println(findSum(10)); // 55
    }
}`,
          python: `class Solution:
    def find_sum(self, n: int) -> int:
        return (n * (n + 1)) // 2

if __name__ == "__main__":
    sol = Solution()
    print(sol.find_sum(5))  # 15
    print(sol.find_sum(10)) # 55`,
          typescript: `function findSum(n: number): number {
    return Math.floor((n * (n + 1)) / 2);
}

console.log(findSum(5));  // 15
console.log(findSum(10)); // 55`
        }
      }
    ]
  },

  20018: {
    id: 20018,
    name: 'Find Number Closest to n and Divisible by m',
    statement: 'Given two integers n and m (where m != 0), find the number closest to n that is divisible by m. If there are two equidistant multiples, choose the one with the maximum absolute value.',
    examples: [
      {
        input: 'n = 13, m = 4',
        output: '12',
        explanation: 'Multiples of 4 are 12 and 16. |13 - 12| = 1 and |13 - 16| = 3. 12 is closer to 13.'
      },
      {
        input: 'n = -15, m = 6',
        output: '-18',
        explanation: 'Multiples of 6 around -15 are -12 and -18. Both have distance 3. We pick -18 as |-18| > |-12|.'
      }
    ],
    approaches: [
      {
        name: '1. Mathematical Quotient Rounding',
        type: 'Optimal Approach',
        title: 'Exact Quotient Rounding Algorithm',
        tag: 'OPTIMAL',
        intuition: 'Let q = n / m. The two candidate multiples are c1 = m * q and c2 = (n * m > 0) ? m * (q + 1) : m * (q - 1). Compare absolute differences to n.',
        algorithmSteps: [
          '1. Compute base quotient q = n / m.',
          '2. Candidate 1 is c1 = m * q.',
          '3. Candidate 2 is c2 = (n * m > 0) ? m * (q + 1) : m * (q - 1).',
          '4. Return the candidate with smaller |n - candidate|; break ties by picking the candidate with larger absolute value.'
        ],
        timeComplexity: 'O(1) — Direct arithmetic.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
#include <cmath>
using namespace std;

class Solution {
public:
    int closestNumber(int n, int m) {
        int q = n / m;
        int n1 = m * q;
        int n2 = (n * m > 0) ? (m * (q + 1)) : (m * (q - 1));
        if (abs(n - n1) < abs(n - n2)) return n1;
        if (abs(n - n2) < abs(n - n1)) return n2;
        return (abs(n1) > abs(n2)) ? n1 : n2;
    }
};

int main() {
    Solution sol;
    cout << sol.closestNumber(13, 4) << "\\n";   // 12
    cout << sol.closestNumber(-15, 6) << "\\n";  // -18
    return 0;
}`,
          java: `public class Solution {
    public static int closestNumber(int n, int m) {
        int q = n / m;
        int n1 = m * q;
        int n2 = (n * m > 0) ? (m * (q + 1)) : (m * (q - 1));
        if (Math.abs(n - n1) < Math.abs(n - n2)) return n1;
        if (Math.abs(n - n2) < Math.abs(n - n1)) return n2;
        return (Math.abs(n1) > Math.abs(n2)) ? n1 : n2;
    }

    public static void main(String[] args) {
        System.out.println(closestNumber(13, 4));  // 12
        System.out.println(closestNumber(-15, 6)); // -18
    }
}`,
          python: `class Solution:
    def closest_number(self, n: int, m: int) -> int:
        q = int(n / m)
        n1 = m * q
        n2 = m * (q + 1) if (n * m > 0) else m * (q - 1)
        if abs(n - n1) < abs(n - n2):
            return n1
        if abs(n - n2) < abs(n - n1):
            return n2
        return n1 if abs(n1) > abs(n2) else n2

if __name__ == "__main__":
    sol = Solution()
    print(sol.closest_number(13, 4))   # 12
    print(sol.closest_number(-15, 6))  # -18`,
          typescript: `function closestNumber(n: number, m: number): number {
    const q = Math.trunc(n / m);
    const n1 = m * q;
    const n2 = (n * m > 0) ? m * (q + 1) : m * (q - 1);
    if (Math.abs(n - n1) < Math.abs(n - n2)) return n1;
    if (Math.abs(n - n2) < Math.abs(n - n1)) return n2;
    return (Math.abs(n1) > Math.abs(n2)) ? n1 : n2;
}

console.log(closestNumber(13, 4));  // 12
console.log(closestNumber(-15, 6)); // -18`
        }
      }
    ]
  },

  20019: {
    id: 20019,
    name: 'Express Number as Sum of Consecutive Numbers',
    statement: 'Given a positive integer N, find the count of ways it can be represented as the sum of two or more consecutive positive integers.',
    examples: [
      {
        input: 'N = 15',
        output: '3',
        explanation: '15 can be expressed as: (1+2+3+4+5), (4+5+6), and (7+8).'
      },
      {
        input: 'N = 10',
        output: '1',
        explanation: '10 can be expressed as: (1+2+3+4).'
      }
    ],
    approaches: [
      {
        name: '1. Arithmetic Progression Factorization',
        type: 'Optimal Approach',
        title: 'Formula N = k*a + k*(k-1)/2',
        tag: 'OPTIMAL',
        intuition: 'Sum of k consecutive integers starting from a is: a + (a+1) + ... + (a+k-1) = k*a + k*(k-1)/2. For integer a >= 1, (N - k*(k-1)/2) must be positive and divisible by k.',
        algorithmSteps: [
          '1. Initialize count = 0 and k = 2 (for at least 2 consecutive numbers).',
          '2. While k * (k - 1) / 2 < N:',
          '3.   Check if (N - k * (k - 1) / 2) is divisible by k.',
          '4.   If yes, increment count.',
          '5.   Increment k.',
          '6. Return count.'
        ],
        timeComplexity: 'O(sqrt(N)) — k grows up to sqrt(2N).',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    int countConsecutive(long long N) {
        int count = 0;
        for (long long k = 2; k * (k - 1) / 2 < N; k++) {
            long long rem = N - k * (k - 1) / 2;
            if (rem % k == 0) count++;
        }
        return count;
    }
};

int main() {
    Solution sol;
    cout << sol.countConsecutive(15) << "\\n"; // 3
    cout << sol.countConsecutive(10) << "\\n"; // 1
    return 0;
}`,
          java: `public class Solution {
    public static int countConsecutive(long N) {
        int count = 0;
        for (long k = 2; k * (k - 1) / 2 < N; k++) {
            long rem = N - k * (k - 1) / 2;
            if (rem % k == 0) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(countConsecutive(15)); // 3
        System.out.println(countConsecutive(10)); // 1
    }
}`,
          python: `class Solution:
    def count_consecutive(self, N: int) -> int:
        count = 0
        k = 2
        while k * (k - 1) // 2 < N:
            rem = N - k * (k - 1) // 2
            if rem % k == 0:
                count += 1
            k += 1
        return count

if __name__ == "__main__":
    sol = Solution()
    print(sol.count_consecutive(15)) # 3
    print(sol.count_consecutive(10)) # 1`,
          typescript: `function countConsecutive(N: number): number {
    let count = 0;
    let k = 2;
    while (Math.floor(k * (k - 1) / 2) < N) {
        const rem = N - Math.floor(k * (k - 1) / 2);
        if (rem % k === 0) count++;
        k++;
    }
    return count;
}

console.log(countConsecutive(15)); // 3
console.log(countConsecutive(10)); // 1`
        }
      }
    ]
  },

  20031: {
    id: 20031,
    name: 'Count Digits in an Integer',
    statement: 'Given an integer n, count and return the total number of digits in n. If n is negative, disregard the negative sign.',
    examples: [
      {
        input: 'n = 1567',
        output: '4',
        explanation: 'The number 1567 contains 4 distinct digits.'
      },
      {
        input: 'n = 0',
        output: '1',
        explanation: 'The number 0 has exactly 1 digit.'
      }
    ],
    approaches: [
      {
        name: '1. Logarithmic Calculation',
        type: 'Optimal Approach',
        title: 'O(1) Log10 Approach',
        tag: 'OPTIMAL',
        intuition: 'For any positive integer n, the number of decimal digits is floor(log10(n)) + 1.',
        algorithmSteps: [
          '1. If n == 0, return 1.',
          '2. Take absolute value of n.',
          '3. Return floor(log10(n)) + 1.'
        ],
        timeComplexity: 'O(1) — Direct math log function.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
#include <cmath>
using namespace std;

class Solution {
public:
    int countDigits(long long n) {
        if (n == 0) return 1;
        return (int)log10(abs(n)) + 1;
    }
};

int main() {
    Solution sol;
    cout << sol.countDigits(1567) << "\\n"; // 4
    cout << sol.countDigits(0) << "\\n";    // 1
    return 0;
}`,
          java: `public class Solution {
    public static int countDigits(long n) {
        if (n == 0) return 1;
        return (int)Math.log10(Math.abs(n)) + 1;
    }

    public static void main(String[] args) {
        System.out.println(countDigits(1567)); // 4
        System.out.println(countDigits(0));    // 1
    }
}`,
          python: `import math

class Solution:
    def count_digits(self, n: int) -> int:
        if n == 0:
            return 1
        return int(math.log10(abs(n))) + 1

if __name__ == "__main__":
    sol = Solution()
    print(sol.count_digits(1567)) # 4
    print(sol.count_digits(0))    # 1`,
          typescript: `function countDigits(n: number): number {
    if (n === 0) return 1;
    return Math.floor(Math.log10(Math.abs(n))) + 1;
}

console.log(countDigits(1567)); // 4
console.log(countDigits(0));    // 1`
        }
      }
    ]
  },

  20032: {
    id: 20032,
    name: 'Prime Testing',
    statement: 'Given a natural number n, determine whether n is a prime number. A prime number is a number strictly greater than 1 that has no positive divisors other than 1 and itself.',
    examples: [
      {
        input: 'n = 29',
        output: 'true',
        explanation: '29 has no divisors other than 1 and 29, so it is prime.'
      },
      {
        input: 'n = 49',
        output: 'false',
        explanation: '49 is divisible by 7 (7 * 7 = 49), so it is composite.'
      }
    ],
    approaches: [
      {
        name: '1. O(sqrt(N)) Trial Division',
        type: 'Optimal Approach',
        title: 'Optimized 6k ± 1 Trial Division',
        tag: 'OPTIMAL',
        intuition: 'All primes greater than 3 can be expressed in the form 6k ± 1. After checking divisibility by 2 and 3, check factors of form (6k ± 1) up to sqrt(n).',
        algorithmSteps: [
          '1. If n <= 1, return false. If n <= 3, return true.',
          '2. If n % 2 == 0 or n % 3 == 0, return false.',
          '3. For i = 5; i * i <= n; i += 6: check if n % i == 0 or n % (i + 2) == 0; return false if true.',
          '4. Return true.'
        ],
        timeComplexity: 'O(sqrt(N)) — At most sqrt(N)/3 trial divisions.',
        spaceComplexity: 'O(1) — In-place.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    bool isPrime(long long n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (long long i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }
};

int main() {
    Solution sol;
    cout << boolalpha << sol.isPrime(29) << "\\n"; // true
    cout << boolalpha << sol.isPrime(49) << "\\n"; // false
    return 0;
}`,
          java: `public class Solution {
    public static boolean isPrime(long n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (long i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPrime(29)); // true
        System.out.println(isPrime(49)); // false
    }
}`,
          python: `class Solution:
    def is_prime(self, n: int) -> bool:
        if n <= 1:
            return False
        if n <= 3:
            return True
        if n % 2 == 0 or n % 3 == 0:
            return False
        i = 5
        while i * i <= n:
            if n % i == 0 or n % (i + 2) == 0:
                return False
            i += 6
        return True

if __name__ == "__main__":
    sol = Solution()
    print(sol.is_prime(29)) # True
    print(sol.is_prime(49)) # False`,
          typescript: `function isPrime(n: number): boolean {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

console.log(isPrime(29)); // true
console.log(isPrime(49)); // false`
        }
      }
    ]
  },

  20034: {
    id: 20034,
    name: 'Count Trailing Zeroes in Factorial of a Number',
    statement: 'Given an integer n, calculate the number of trailing zeroes in n! (factorial of n). Trailing zeroes are created by prime factors 2 and 5. In factorial, factors of 2 are always more abundant than factors of 5, so the count of trailing zeroes equals the number of times 5 divides into n!.',
    examples: [
      {
        input: 'n = 5',
        output: '1',
        explanation: '5! = 120, which has exactly 1 trailing zero.'
      },
      {
        input: 'n = 28',
        output: '6',
        explanation: 'Count of 5s in 28! = floor(28/5) + floor(28/25) = 5 + 1 = 6.'
      }
    ],
    approaches: [
      {
        name: '1. Legendre\'s Formula',
        type: 'Optimal Approach',
        title: 'Sum of Floor(n / 5^k)',
        tag: 'OPTIMAL',
        intuition: 'Legendre\'s formula computes the power of a prime p in n! as: sum(floor(n / p^k)) for k >= 1. Here p = 5.',
        algorithmSteps: [
          '1. Initialize count = 0.',
          '2. Divide n by 5, add n/5 to count, and update n = n / 5.',
          '3. Repeat until n becomes 0.',
          '4. Return count.'
        ],
        timeComplexity: 'O(log5(n)) — Divides by 5 in each step.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    int trailingZeroes(int n) {
        int count = 0;
        while (n >= 5) {
            count += n / 5;
            n /= 5;
        }
        return count;
    }
};

int main() {
    Solution sol;
    cout << sol.trailingZeroes(5) << "\\n";  // 1
    cout << sol.trailingZeroes(28) << "\\n"; // 6
    return 0;
}`,
          java: `public class Solution {
    public static int trailingZeroes(int n) {
        int count = 0;
        while (n >= 5) {
            count += n / 5;
            n /= 5;
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println(trailingZeroes(5));  // 1
        System.out.println(trailingZeroes(28)); // 6
    }
}`,
          python: `class Solution:
    def trailing_zeroes(self, n: int) -> int:
        count = 0
        while n >= 5:
            count += n // 5
            n //= 5
        return count

if __name__ == "__main__":
    sol = Solution()
    print(sol.trailing_zeroes(5))  # 1
    print(sol.trailing_zeroes(28)) # 6`,
          typescript: `function trailingZeroes(n: number): number {
    let count = 0;
    while (n >= 5) {
        count += Math.floor(n / 5);
        n = Math.floor(n / 5);
    }
    return count;
}

console.log(trailingZeroes(5));  // 1
console.log(trailingZeroes(28)); // 6`
        }
      }
    ]
  },

  20035: {
    id: 20035,
    name: 'Print All Prime Factors of a Given Number',
    statement: 'Given an integer n, find and return all prime factors of n in ascending order. If a prime factor divides n multiple times, include it that many times.',
    examples: [
      {
        input: 'n = 100',
        output: '[2, 2, 5, 5]',
        explanation: 'Prime factorization of 100 = 2 * 2 * 5 * 5.'
      },
      {
        input: 'n = 315',
        output: '[3, 3, 5, 7]',
        explanation: 'Prime factorization of 315 = 3 * 3 * 5 * 7.'
      }
    ],
    approaches: [
      {
        name: '1. O(sqrt(N)) Prime Factorization',
        type: 'Optimal Approach',
        title: 'Trial Division up to sqrt(N)',
        tag: 'OPTIMAL',
        intuition: 'Extract all factors of 2. Then check odd numbers from 3 up to sqrt(n). If n remains > 2 at the end, it must be prime.',
        algorithmSteps: [
          '1. While n % 2 == 0, append 2 and divide n by 2.',
          '2. For odd i = 3; i * i <= n; i += 2: while n % i == 0, append i and divide n by i.',
          '3. If remaining n > 2, append n.',
          '4. Return the list of factors.'
        ],
        timeComplexity: 'O(sqrt(N)) — Loops up to sqrt(N).',
        spaceComplexity: 'O(log(N)) — For storing factors.',
        code: {
          cpp: `#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> primeFactors(int n) {
        vector<int> factors;
        while (n % 2 == 0) {
            factors.push_back(2);
            n /= 2;
        }
        for (int i = 3; i * i <= n; i += 2) {
            while (n % i == 0) {
                factors.push_back(i);
                n /= i;
            }
        }
        if (n > 2) factors.push_back(n);
        return factors;
    }
};

int main() {
    Solution sol;
    auto res = sol.primeFactors(100);
    for (int x : res) cout << x << " ";
    cout << "\\n"; // 2 2 5 5
    return 0;
}`,
          java: `import java.util.*;

public class Solution {
    public static List<Integer> primeFactors(int n) {
        List<Integer> factors = new ArrayList<>();
        while (n % 2 == 0) {
            factors.add(2);
            n /= 2;
        }
        for (int i = 3; i * i <= n; i += 2) {
            while (n % i == 0) {
                factors.add(i);
                n /= i;
            }
        }
        if (n > 2) factors.add(n);
        return factors;
    }

    public static void main(String[] args) {
        System.out.println(primeFactors(100)); // [2, 2, 5, 5]
    }
}`,
          python: `class Solution:
    def prime_factors(self, n: int) -> list[int]:
        factors = []
        while n % 2 == 0:
            factors.append(2)
            n //= 2
        i = 3
        while i * i <= n:
            while n % i == 0:
                factors.append(i)
                n //= i
            i += 2
        if n > 2:
            factors.append(n)
        return factors

if __name__ == "__main__":
    sol = Solution()
    print(sol.prime_factors(100)) # [2, 2, 5, 5]`,
          typescript: `function primeFactors(n: number): number[] {
    const factors: number[] = [];
    while (n % 2 === 0) {
        factors.push(2);
        n = Math.floor(n / 2);
    }
    for (let i = 3; i * i <= n; i += 2) {
        while (n % i === 0) {
            factors.push(i);
            n = Math.floor(n / i);
        }
    }
    if (n > 2) factors.push(n);
    return factors;
}

console.log(primeFactors(100)); // [2, 2, 5, 5]`
        }
      }
    ]
  },

  20036: {
    id: 20036,
    name: 'Find All Divisors of a Natural Number',
    statement: 'Given a natural number n, find all positive divisors of n and return them sorted in ascending order.',
    examples: [
      {
        input: 'n = 20',
        output: '[1, 2, 4, 5, 10, 20]',
        explanation: 'The numbers that divide 20 without remainder are 1, 2, 4, 5, 10, 20.'
      },
      {
        input: 'n = 36',
        output: '[1, 2, 3, 4, 6, 9, 12, 18, 36]',
        explanation: 'All positive divisors of 36 in ascending order.'
      }
    ],
    approaches: [
      {
        name: '1. O(sqrt(N)) Divisor Pairing',
        type: 'Optimal Approach',
        title: 'Symmetric Divisor Pairing',
        tag: 'OPTIMAL',
        intuition: 'Divisors always appear in pairs: if i divides n, then n / i also divides n. Iterating up to sqrt(n) yields all divisors.',
        algorithmSteps: [
          '1. Loop i from 1 to sqrt(n).',
          '2. If n % i == 0, add i, and if i != n / i, also add n / i.',
          '3. Sort the collected divisors and return.'
        ],
        timeComplexity: 'O(sqrt(N) + D log D) — where D is the number of divisors.',
        spaceComplexity: 'O(D) — Storage for divisors.',
        code: {
          cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<int> allDivisors(int n) {
        vector<int> divisors;
        for (int i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                divisors.push_back(i);
                if (i * i != n) divisors.push_back(n / i);
            }
        }
        sort(divisors.begin(), divisors.end());
        return divisors;
    }
};

int main() {
    Solution sol;
    auto res = sol.allDivisors(20);
    for (int x : res) cout << x << " ";
    cout << "\\n"; // 1 2 4 5 10 20
    return 0;
}`,
          java: `import java.util.*;

public class Solution {
    public static List<Integer> allDivisors(int n) {
        List<Integer> divisors = new ArrayList<>();
        for (int i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                divisors.add(i);
                if (i * i != n) divisors.add(n / i);
            }
        }
        Collections.sort(divisors);
        return divisors;
    }

    public static void main(String[] args) {
        System.out.println(allDivisors(20)); // [1, 2, 4, 5, 10, 20]
    }
}`,
          python: `class Solution:
    def all_divisors(self, n: int) -> list[int]:
        divisors = []
        i = 1
        while i * i <= n:
            if n % i == 0:
                divisors.append(i)
                if i * i != n:
                    divisors.append(n // i)
            i += 1
        divisors.sort()
        return divisors

if __name__ == "__main__":
    sol = Solution()
    print(sol.all_divisors(20)) # [1, 2, 4, 5, 10, 20]`,
          typescript: `function allDivisors(n: number): number[] {
    const divisors: number[] = [];
    for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) {
            divisors.push(i);
            if (i * i !== n) divisors.push(Math.floor(n / i));
        }
    }
    divisors.sort((a, b) => a - b);
    return divisors;
}

console.log(allDivisors(20)); // [1, 2, 4, 5, 10, 20]`
        }
      }
    ]
  },

  20040: {
    id: 20040,
    name: 'Count Ways to Place Non-Attacking Knights on an n x n Chessboard',
    statement: 'Given an integer n, calculate the total number of ways to place two knights on an n x n chessboard such that they do not attack each other. Knights attack each other in an L-shape (2 squares in one direction and 1 in orthogonal direction).',
    examples: [
      {
        input: 'n = 3',
        output: '28',
        explanation: 'Total ways to place 2 knights on 3x3 is C(9, 2) = 36. Number of attacking positions is 8. Non-attacking = 36 - 8 = 28.'
      },
      {
        input: 'n = 4',
        output: '96',
        explanation: 'Total positions C(16, 2) = 120. Attacking knight pairs = 24. 120 - 24 = 96.'
      }
    ],
    approaches: [
      {
        name: '1. Combinatorial Closed Form',
        type: 'Optimal Approach',
        title: 'Formula: Total Pairs - 4 * (n - 1) * (n - 2)',
        tag: 'OPTIMAL',
        intuition: 'Total ways to place 2 knights on n^2 squares is C(n^2, 2) = n^2 * (n^2 - 1) / 2. Two knights attack each other inside every 2x3 and 3x2 block (2 attacking pairs per block). Number of 2x3 and 3x2 blocks is 2 * (n - 1) * (n - 2), so total attacking pairs is 4 * (n - 1) * (n - 2).',
        algorithmSteps: [
          '1. Total pairs = n^2 * (n^2 - 1) / 2.',
          '2. Attacking pairs = 4 * (n - 1) * (n - 2).',
          '3. Return total pairs - attacking pairs.'
        ],
        timeComplexity: 'O(1) — Direct arithmetic formula.',
        spaceComplexity: 'O(1) — In-place.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    long long nonAttackingKnights(long long n) {
        long long total = (n * n * (n * n - 1)) / 2;
        long long attacking = 4 * (n - 1) * (n - 2);
        return total - attacking;
    }
};

int main() {
    Solution sol;
    cout << sol.nonAttackingKnights(3) << "\\n"; // 28
    cout << sol.nonAttackingKnights(4) << "\\n"; // 96
    return 0;
}`,
          java: `public class Solution {
    public static long nonAttackingKnights(long n) {
        long total = (n * n * (n * n - 1)) / 2;
        long attacking = 4 * (n - 1) * (n - 2);
        return total - attacking;
    }

    public static void main(String[] args) {
        System.out.println(nonAttackingKnights(3)); // 28
        System.out.println(nonAttackingKnights(4)); // 96
    }
}`,
          python: `class Solution:
    def non_attacking_knights(self, n: int) -> int:
        total = (n * n * (n * n - 1)) // 2
        attacking = 4 * (n - 1) * (n - 2)
        return total - attacking

if __name__ == "__main__":
    sol = Solution()
    print(sol.non_attacking_knights(3)) # 28
    print(sol.non_attacking_knights(4)) # 96`,
          typescript: `function nonAttackingKnights(n: number): number {
    const total = Math.floor((n * n * (n * n - 1)) / 2);
    const attacking = 4 * (n - 1) * (n - 2);
    return total - attacking;
}

console.log(nonAttackingKnights(3)); // 28
console.log(nonAttackingKnights(4)); // 96`
        }
      }
    ]
  },

  20042: {
    id: 20042,
    name: 'Two Water Jug Puzzle',
    statement: 'You are given two jugs of capacity m and n liters. There is an infinite water supply. Determine the minimum number of operations required to measure exactly d liters of water using these two jugs. If it is impossible, return -1. In each step, you can: fill a jug, empty a jug, or pour water from one jug into another until either the source is empty or the destination is full.',
    examples: [
      {
        input: 'm = 3, n = 5, d = 4',
        output: '6',
        explanation: 'Fill 5L jug, pour into 3L jug (leaving 2L in 5L jug), empty 3L, pour 2L into 3L jug, fill 5L jug, pour 1L into 3L jug -> exactly 4L remains in 5L jug.'
      },
      {
        input: 'm = 2, n = 6, d = 5',
        output: '-1',
        explanation: 'gcd(2, 6) = 2. Since 5 is not divisible by 2, it is impossible to measure 5L.'
      }
    ],
    approaches: [
      {
        name: '1. Bezout\'s Identity & BFS Simulation',
        type: 'Optimal Approach',
        title: 'Number Theoretic GCD and Pouring Simulation',
        tag: 'OPTIMAL',
        intuition: 'According to Bezout\'s identity, d liters can be measured if and only if d <= max(m, n) and d is divisible by gcd(m, n). Simulate pouring from m to n and n to m, taking the minimum steps.',
        algorithmSteps: [
          '1. If d > max(m, n) or d % gcd(m, n) != 0, return -1.',
          '2. Simulate pouring from jug 1 to jug 2 until d liters is measured.',
          '3. Simulate pouring from jug 2 to jug 1 until d liters is measured.',
          '4. Return min(steps1, steps2).'
        ],
        timeComplexity: 'O(m + n) — Linear bounded by jug capacities.',
        spaceComplexity: 'O(1) — Constant space.',
        code: {
          cpp: `#include <iostream>
#include <algorithm>
#include <numeric>
using namespace std;

class Solution {
    int pour(int fromCap, int toCap, int d) {
        int from = fromCap;
        int to = 0;
        int step = 1;
        while (from != d && to != d) {
            int temp = min(from, toCap - to);
            to += temp;
            from -= temp;
            step++;
            if (from == d || to == d) break;
            if (from == 0) { from = fromCap; step++; }
            if (to == toCap) { to = 0; step++; }
        }
        return step;
    }
public:
    int minSteps(int m, int n, int d) {
        if (m > n) swap(m, n);
        if (d > n) return -1;
        if (d % std::gcd(m, n) != 0) return -1;
        return min(pour(n, m, d), pour(m, n, d));
    }
};

int main() {
    Solution sol;
    cout << sol.minSteps(3, 5, 4) << "\\n"; // 6
    cout << sol.minSteps(2, 6, 5) << "\\n"; // -1
    return 0;
}`,
          java: `public class Solution {
    private static int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    private static int pour(int fromCap, int toCap, int d) {
        int from = fromCap;
        int to = 0;
        int step = 1;
        while (from != d && to != d) {
            int temp = Math.min(from, toCap - to);
            to += temp;
            from -= temp;
            step++;
            if (from == d || to == d) break;
            if (from == 0) { from = fromCap; step++; }
            if (to == toCap) { to = 0; step++; }
        }
        return step;
    }

    public static int minSteps(int m, int n, int d) {
        if (m > n) { int t = m; m = n; n = t; }
        if (d > n) return -1;
        if (d % gcd(m, n) != 0) return -1;
        return Math.min(pour(n, m, d), pour(m, n, d));
    }

    public static void main(String[] args) {
        System.out.println(minSteps(3, 5, 4)); // 6
        System.out.println(minSteps(2, 6, 5)); // -1
    }
}`,
          python: `import math

class Solution:
    def pour(self, from_cap: int, to_cap: int, d: int) -> int:
        frm = from_cap
        to = 0
        step = 1
        while frm != d and to != d:
            temp = min(frm, to_cap - to)
            to += temp
            frm -= temp
            step += 1
            if frm == d or to == d:
                break
            if frm == 0:
                frm = from_cap
                step += 1
            if to == to_cap:
                to = 0
                step += 1
        return step

    def min_steps(self, m: int, n: int, d: int) -> int:
        if m > n:
            m, n = n, m
        if d > n or d % math.gcd(m, n) != 0:
            return -1
        return min(self.pour(n, m, d), self.pour(m, n, d))

if __name__ == "__main__":
    sol = Solution()
    print(sol.min_steps(3, 5, 4)) # 6
    print(sol.min_steps(2, 6, 5)) # -1`,
          typescript: `function gcd(a: number, b: number): number {
    return b === 0 ? a : gcd(b, a % b);
}

function pour(fromCap: number, toCap: number, d: number): number {
    let from = fromCap;
    let to = 0;
    let step = 1;
    while (from !== d && to !== d) {
        const temp = Math.min(from, toCap - to);
        to += temp;
        from -= temp;
        step++;
        if (from === d || to === d) break;
        if (from === 0) { from = fromCap; step++; }
        if (to === toCap) { to = 0; step++; }
    }
    return step;
}

function minSteps(m: number, n: number, d: number): number {
    if (m > n) [m, n] = [n, m];
    if (d > n || d % gcd(m, n) !== 0) return -1;
    return Math.min(pour(n, m, d), pour(m, n, d));
}

console.log(minSteps(3, 5, 4)); // 6
console.log(minSteps(2, 6, 5)); // -1`
        }
      }
    ]
  },

  // ── Pattern Printing ──
  20020: {
    id: 20020,
    name: 'Print Solid Rectangle Star Pattern',
    statement: 'Given integer dimensions rows (r) and columns (c), print a solid rectangular grid of stars (*) having r rows and c columns.',
    examples: [
      {
        input: 'r = 3, c = 5',
        output: '*****\\n*****\\n*****',
        explanation: 'Prints 3 rows, with each row containing 5 consecutive asterisks.'
      }
    ],
    approaches: [
      {
        name: '1. Nested Loops Pattern Printing',
        type: 'Optimal Approach',
        title: 'Two Nested Iterations',
        tag: 'OPTIMAL',
        intuition: 'Outer loop iterates r times for each row; inner loop iterates c times printing a star.',
        algorithmSteps: [
          '1. Loop i from 1 to r.',
          '2. Loop j from 1 to c, print "*".',
          '3. Print newline.'
        ],
        timeComplexity: 'O(r * c) — Visited once per star.',
        spaceComplexity: 'O(1) — In-place.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printSolidRectangle(int r, int c) {
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) cout << "*";
        cout << "\\n";
    }
}

int main() {
    printSolidRectangle(3, 5);
    return 0;
}`,
          java: `public class Solution {
    public static void printSolidRectangle(int r, int c) {
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) System.out.print("*");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printSolidRectangle(3, 5);
    }
}`,
          python: `def print_solid_rectangle(r: int, c: int) -> None:
    for _ in range(r):
        print("*" * c)

if __name__ == "__main__":
    print_solid_rectangle(3, 5)`,
          typescript: `function printSolidRectangle(r: number, c: number): void {
    for (let i = 0; i < r; i++) {
        console.log("*".repeat(c));
    }
}

printSolidRectangle(3, 5);`
        }
      }
    ]
  },

  20021: {
    id: 20021,
    name: "Floyd's Triangle",
    statement: "Given an integer n, print Floyd's Triangle with n rows. Floyd's triangle is a right-angled triangular array of natural numbers, starting from 1 in the top-left and consecutively increasing by 1 on each entry.",
    examples: [
      {
        input: 'n = 4',
        output: '1\\n2 3\\n4 5 6\\n7 8 9 10',
        explanation: 'Row 1 has 1 number, row 2 has 2 numbers, up to row 4 having 4 numbers (7 through 10).'
      }
    ],
    approaches: [
      {
        name: '1. Consecutive Counter Simulation',
        type: 'Optimal Approach',
        title: 'Single Rolling Counter',
        tag: 'OPTIMAL',
        intuition: 'Maintain a running counter starting at 1. In row i (1 to n), print i numbers sequentially.',
        algorithmSteps: [
          '1. Initialize val = 1.',
          '2. Loop i from 1 to n.',
          '3. Loop j from 1 to i: print val++, followed by a space.',
          '4. Print newline.'
        ],
        timeComplexity: 'O(n^2) — Total numbers printed = n*(n+1)/2.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printFloydsTriangle(int n) {
    int val = 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << val++ << " ";
        }
        cout << "\\n";
    }
}

int main() {
    printFloydsTriangle(4);
    return 0;
}`,
          java: `public class Solution {
    public static void printFloydsTriangle(int n) {
        int val = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(val++ + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printFloydsTriangle(4);
    }
}`,
          python: `def print_floyds_triangle(n: int) -> None:
    val = 1
    for i in range(1, n + 1):
        row = []
        for _ in range(i):
            row.append(str(val))
            val += 1
        print(" ".join(row))

if __name__ == "__main__":
    print_floyds_triangle(4)`,
          typescript: `function printFloydsTriangle(n: number): void {
    let val = 1;
    for (let i = 1; i <= n; i++) {
        const row: number[] = [];
        for (let j = 1; j <= i; j++) {
            row.push(val++);
        }
        console.log(row.join(" "));
    }
}

printFloydsTriangle(4);`
        }
      }
    ]
  },

  20022: {
    id: 20022,
    name: 'Print Right Half Pyramid Star Pattern',
    statement: 'Given an integer n, print a right half pyramid star pattern with n rows, where the i-th row contains i asterisks (*).',
    examples: [
      {
        input: 'n = 5',
        output: '*\\n**\\n***\\n****\\n*****',
        explanation: 'Row 1 has 1 star, row 2 has 2 stars, ..., row 5 has 5 stars.'
      }
    ],
    approaches: [
      {
        name: '1. Standard Loop Pattern',
        type: 'Optimal Approach',
        title: 'Row Index Iteration',
        tag: 'OPTIMAL',
        intuition: 'Each row i from 1 to n outputs exactly i stars.',
        algorithmSteps: [
          '1. Loop i from 1 to n.',
          '2. Print i stars on that line.',
          '3. Print newline.'
        ],
        timeComplexity: 'O(n^2) — Total stars = n*(n+1)/2.',
        spaceComplexity: 'O(1) — Auxiliary.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printRightHalfPyramid(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << "*";
        cout << "\\n";
    }
}

int main() {
    printRightHalfPyramid(5);
    return 0;
}`,
          java: `public class Solution {
    public static void printRightHalfPyramid(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("*");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printRightHalfPyramid(5);
    }
}`,
          python: `def print_right_half_pyramid(n: int) -> None:
    for i in range(1, n + 1):
        print("*" * i)

if __name__ == "__main__":
    print_right_half_pyramid(5)`,
          typescript: `function printRightHalfPyramid(n: number): void {
    for (let i = 1; i <= n; i++) {
        console.log("*".repeat(i));
    }
}

printRightHalfPyramid(5);`
        }
      }
    ]
  },

  20023: {
    id: 20023,
    name: 'Print Hollow Rectangle Star Pattern',
    statement: 'Given integer dimensions rows (r) and columns (c), print a hollow rectangle pattern of asterisks (*) where only the outer boundary contains stars, and inner positions are blank spaces.',
    examples: [
      {
        input: 'r = 4, c = 5',
        output: '*****\\n*   *\\n*   *\\n*****',
        explanation: 'Border rows (0 and 3) and border columns (0 and 4) contain "*", middle positions contain spaces.'
      }
    ],
    approaches: [
      {
        name: '1. Boundary Condition Check',
        type: 'Optimal Approach',
        title: 'Check (i == 0 || i == r-1 || j == 0 || j == c-1)',
        tag: 'OPTIMAL',
        intuition: 'At each coordinate (i, j), print a star if it is on any of the four borders; otherwise print a space.',
        algorithmSteps: [
          '1. Loop i from 0 to r - 1.',
          '2. Loop j from 0 to c - 1.',
          '3. If i == 0 or i == r-1 or j == 0 or j == c-1, print "*"; else print " ".',
          '4. Print newline after each row.'
        ],
        timeComplexity: 'O(r * c) — Traverses every cell.',
        spaceComplexity: 'O(1) — In-place.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printHollowRectangle(int r, int c) {
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            if (i == 0 || i == r - 1 || j == 0 || j == c - 1) cout << "*";
            else cout << " ";
        }
        cout << "\\n";
    }
}

int main() {
    printHollowRectangle(4, 5);
    return 0;
}`,
          java: `public class Solution {
    public static void printHollowRectangle(int r, int c) {
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (i == 0 || i == r - 1 || j == 0 || j == c - 1) System.out.print("*");
                else System.out.print(" ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printHollowRectangle(4, 5);
    }
}`,
          python: `def print_hollow_rectangle(r: int, c: int) -> None:
    for i in range(r):
        if i == 0 or i == r - 1:
            print("*" * c)
        else:
            print("*" + " " * (c - 2) + "*")

if __name__ == "__main__":
    print_hollow_rectangle(4, 5)`,
          typescript: `function printHollowRectangle(r: number, c: number): void {
    for (let i = 0; i < r; i++) {
        if (i === 0 || i === r - 1) console.log("*".repeat(c));
        else console.log("*" + " ".repeat(c - 2) + "*");
    }
}

printHollowRectangle(4, 5);`
        }
      }
    ]
  },

  20029: {
    id: 20029,
    name: 'Print Pyramid Star Pattern',
    statement: 'Given an integer n, print a centered equilateral pyramid star pattern of height n. Each row i (from 1 to n) contains (n - i) leading spaces followed by (2*i - 1) asterisks (*).',
    examples: [
      {
        input: 'n = 3',
        output: '  *\\n ***\\n*****',
        explanation: 'Row 1 has 2 spaces and 1 star. Row 2 has 1 space and 3 stars. Row 3 has 0 spaces and 5 stars.'
      }
    ],
    approaches: [
      {
        name: '1. Centered Spacing Formula',
        type: 'Optimal Approach',
        title: 'Formula: (n - i) spaces + (2*i - 1) stars',
        tag: 'OPTIMAL',
        intuition: 'For row i from 1 to n, the number of leading spaces is (n - i) and the number of stars is (2 * i - 1).',
        algorithmSteps: [
          '1. Loop i from 1 to n.',
          '2. Print (n - i) spaces.',
          '3. Print (2 * i - 1) stars.',
          '4. Print newline.'
        ],
        timeComplexity: 'O(n^2) — Total characters printed is n^2.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printPyramid(int n) {
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) cout << " ";
        for (int st = 0; st < 2 * i - 1; st++) cout << "*";
        cout << "\\n";
    }
}

int main() {
    printPyramid(3);
    return 0;
}`,
          java: `public class Solution {
    public static void printPyramid(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 0; s < n - i; s++) System.out.print(" ");
            for (int st = 0; st < 2 * i - 1; st++) System.out.print("*");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printPyramid(3);
    }
}`,
          python: `def print_pyramid(n: int) -> None:
    for i in range(1, n + 1):
        print(" " * (n - i) + "*" * (2 * i - 1))

if __name__ == "__main__":
    print_pyramid(3)`,
          typescript: `function printPyramid(n: number): void {
    for (let i = 1; i <= n; i++) {
        console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
    }
}

printPyramid(3);`
        }
      }
    ]
  },

  20030: {
    id: 20030,
    name: 'Print Hollow Diamond Star Pattern',
    statement: 'Given an integer n, print a hollow diamond star pattern of 2*n rows. The top half and bottom half mirror each other, with stars at the borders and spaces inside.',
    examples: [
      {
        input: 'n = 3',
        output: '  *\\n * *\\n*   *\\n*   *\\n * *\\n  *',
        explanation: 'Centered hollow diamond composed of upper expanding triangle and lower contracting triangle.'
      }
    ],
    approaches: [
      {
        name: '1. Two-Half Symmetry Printing',
        type: 'Optimal Approach',
        title: 'Upper Triangle then Lower Triangle',
        tag: 'OPTIMAL',
        intuition: 'Upper half (1 to n) prints leading spaces, first star, inner spaces, second star. Lower half (n to 1) mirrors it.',
        algorithmSteps: [
          '1. Print upper half rows 1 to n with appropriate outer and inner spaces.',
          '2. Print lower half rows n down to 1.',
          '3. Handle single peak star when i == 1.'
        ],
        timeComplexity: 'O(n^2) — Total characters printed.',
        spaceComplexity: 'O(1) — In-place.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printHollowDiamond(int n) {
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) cout << " ";
        cout << "*";
        if (i > 1) {
            for (int s = 0; s < 2 * i - 3; s++) cout << " ";
            cout << "*";
        }
        cout << "\\n";
    }
    for (int i = n; i >= 1; i--) {
        for (int s = 0; s < n - i; s++) cout << " ";
        cout << "*";
        if (i > 1) {
            for (int s = 0; s < 2 * i - 3; s++) cout << " ";
            cout << "*";
        }
        cout << "\\n";
    }
}

int main() {
    printHollowDiamond(3);
    return 0;
}`,
          java: `public class Solution {
    public static void printHollowDiamond(int n) {
        for (int i = 1; i <= n; i++) {
            for (int s = 0; s < n - i; s++) System.out.print(" ");
            System.out.print("*");
            if (i > 1) {
                for (int s = 0; s < 2 * i - 3; s++) System.out.print(" ");
                System.out.print("*");
            }
            System.out.println();
        }
        for (int i = n; i >= 1; i--) {
            for (int s = 0; s < n - i; s++) System.out.print(" ");
            System.out.print("*");
            if (i > 1) {
                for (int s = 0; s < 2 * i - 3; s++) System.out.print(" ");
                System.out.print("*");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printHollowDiamond(3);
    }
}`,
          python: `def print_hollow_diamond(n: int) -> None:
    for i in range(1, n + 1):
        if i == 1:
            print(" " * (n - 1) + "*")
        else:
            print(" " * (n - i) + "*" + " " * (2 * i - 3) + "*")
    for i in range(n, 0, -1):
        if i == 1:
            print(" " * (n - 1) + "*")
        else:
            print(" " * (n - i) + "*" + " " * (2 * i - 3) + "*")

if __name__ == "__main__":
    print_hollow_diamond(3)`,
          typescript: `function printHollowDiamond(n: number): void {
    for (let i = 1; i <= n; i++) {
        if (i === 1) console.log(" ".repeat(n - 1) + "*");
        else console.log(" ".repeat(n - i) + "*" + " ".repeat(2 * i - 3) + "*");
    }
    for (let i = n; i >= 1; i--) {
        if (i === 1) console.log(" ".repeat(n - 1) + "*");
        else console.log(" ".repeat(n - i) + "*" + " ".repeat(2 * i - 3) + "*");
    }
}

printHollowDiamond(3);`
        }
      }
    ]
  },

  20037: {
    id: 20037,
    name: 'Print Butterfly Star Pattern',
    statement: 'Given an integer n, print a butterfly star pattern of 2*n rows. In each row, stars appear on both wing edges, with spaces in the middle.',
    examples: [
      {
        input: 'n = 3',
        output: '*    *\\n**  **\\n******\\n******\\n**  **\\n*    *',
        explanation: 'Top half expands wings outward; bottom half contracts wings.'
      }
    ],
    approaches: [
      {
        name: '1. Wing Expansion & Contraction',
        type: 'Optimal Approach',
        title: 'Stars + Spaces + Stars Symmetrical Pattern',
        tag: 'OPTIMAL',
        intuition: 'Row i has i stars, 2*(n-i) spaces, followed by i stars. Bottom half reverses this.',
        algorithmSteps: [
          '1. Loop i from 1 to n: print i stars, 2*(n-i) spaces, i stars.',
          '2. Loop i from n down to 1: print i stars, 2*(n-i) spaces, i stars.'
        ],
        timeComplexity: 'O(n^2) — Total characters printed.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

void printButterfly(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << "*";
        for (int s = 0; s < 2 * (n - i); s++) cout << " ";
        for (int j = 1; j <= i; j++) cout << "*";
        cout << "\\n";
    }
    for (int i = n; i >= 1; i--) {
        for (int j = 1; j <= i; j++) cout << "*";
        for (int s = 0; s < 2 * (n - i); s++) cout << " ";
        for (int j = 1; j <= i; j++) cout << "*";
        cout << "\\n";
    }
}

int main() {
    printButterfly(3);
    return 0;
}`,
          java: `public class Solution {
    public static void printButterfly(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print("*");
            for (int s = 0; s < 2 * (n - i); s++) System.out.print(" ");
            for (int j = 1; j <= i; j++) System.out.print("*");
            System.out.println();
        }
        for (int i = n; i >= 1; i--) {
            for (int j = 1; j <= i; j++) System.out.print("*");
            for (int s = 0; s < 2 * (n - i); s++) System.out.print(" ");
            for (int j = 1; j <= i; j++) System.out.print("*");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        printButterfly(3);
    }
}`,
          python: `def print_butterfly(n: int) -> None:
    for i in range(1, n + 1):
        print("*" * i + " " * (2 * (n - i)) + "*" * i)
    for i in range(n, 0, -1):
        print("*" * i + " " * (2 * (n - i)) + "*" * i)

if __name__ == "__main__":
    print_butterfly(3)`,
          typescript: `function printButterfly(n: number): void {
    for (let i = 1; i <= n; i++) {
        console.log("*".repeat(i) + " ".repeat(2 * (n - i)) + "*".repeat(i));
    }
    for (let i = n; i >= 1; i--) {
        console.log("*".repeat(i) + " ".repeat(2 * (n - i)) + "*".repeat(i));
    }
}

printButterfly(3);`
        }
      }
    ]
  },

  // ── Recursion ──
  20014: {
    id: 20014,
    name: 'Introduction to Recursion',
    statement: 'Recursion is a programming technique in which a function calls itself directly or indirectly to break down complex problems into simpler subproblems. Master the structure of recursive functions: defining base cases to terminate execution, and recursive steps to progress toward the base condition. Understand execution call stacks and space overhead.',
    examples: [
      {
        input: 'n = 5 (Compute sum of numbers 1 to 5 recursively)',
        output: '15',
        explanation: 'sum(5) = 5 + sum(4) = 5 + 4 + sum(3) = ... = 15.'
      }
    ],
    approaches: [
      {
        name: '1. Call Stack Recursion Paradigm',
        type: 'Optimal Approach',
        title: 'Base Case + Self-Reduction Relation',
        tag: 'OPTIMAL',
        intuition: 'Every recursive function requires a base condition to halt call stack recursion and prevent stack overflow (segmentation fault).',
        algorithmSteps: [
          '1. Base condition: if n <= 0, return 0.',
          '2. Recursive step: return n + sum(n - 1).'
        ],
        timeComplexity: 'O(N) — N function calls on the call stack.',
        spaceComplexity: 'O(N) — Call stack depth of N frames.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    int recursiveSum(int n) {
        if (n <= 0) return 0; // Base condition
        return n + recursiveSum(n - 1); // Self-reduction
    }
};

int main() {
    Solution sol;
    cout << sol.recursiveSum(5) << "\\n"; // 15
    return 0;
}`,
          java: `public class Solution {
    public static int recursiveSum(int n) {
        if (n <= 0) return 0;
        return n + recursiveSum(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(recursiveSum(5)); // 15
    }
}`,
          python: `class Solution:
    def recursive_sum(self, n: int) -> int:
        if n <= 0:
            return 0
        return n + self.recursive_sum(n - 1)

if __name__ == "__main__":
    sol = Solution()
    print(sol.recursive_sum(5)) # 15`,
          typescript: `function recursiveSum(n: number): number {
    if (n <= 0) return 0;
    return n + recursiveSum(n - 1);
}

console.log(recursiveSum(5)); // 15`
        }
      }
    ]
  },

  20015: {
    id: 20015,
    name: 'Analysis of Recursion & Recurrence Relations',
    statement: 'Analyze the time and space complexity of recursive algorithms by formulating recurrence relations T(n) and solving them using recursion trees, substitution method, or the Master Theorem.',
    examples: [
      {
        input: 'Recurrence: T(n) = 2*T(n/2) + O(n) (Merge Sort)',
        output: 'Time Complexity: O(n log n)',
        explanation: 'By Master Theorem Case 2 (a = 2, b = 2, f(n) = n), log_b(a) = log2(2) = 1, hence T(n) = O(n log n).'
      },
      {
        input: 'Recurrence: T(n) = T(n - 1) + O(1) (Linear decrement)',
        output: 'Time Complexity: O(n)',
        explanation: 'Expands to 1 + 1 + ... + 1 (n times) = O(n).'
      }
    ],
    approaches: [
      {
        name: '1. Recurrence Master Theorem & Tree Method',
        type: 'Optimal Approach',
        title: 'Analytical Recurrence Evaluation',
        tag: 'OPTIMAL',
        intuition: 'Draw the recursion tree. Compute the cost at each level, calculate tree depth, and sum total work across all levels.',
        algorithmSteps: [
          '1. Formulate recurrence relation T(n) = a * T(n/b) + f(n).',
          '2. Compare f(n) with n^(log_b(a)).',
          '3. Apply Master Theorem case or sum across levels of recursion tree.'
        ],
        timeComplexity: 'O(1) analytical calculation',
        spaceComplexity: 'O(1) auxiliary space',
        code: {
          cpp: `#include <iostream>
using namespace std;

// Demonstration of binary divide-and-conquer recursion
int binaryRecurse(int n) {
    if (n <= 1) return 1;
    // T(n) = 2*T(n/2) + O(1) -> O(n) total calls
    return binaryRecurse(n / 2) + binaryRecurse(n / 2);
}

int main() {
    cout << "Binary tree recursion nodes for n=8: " << binaryRecurse(8) << "\\n";
    return 0;
}`,
          java: `public class Solution {
    public static int binaryRecurse(int n) {
        if (n <= 1) return 1;
        return binaryRecurse(n / 2) + binaryRecurse(n / 2);
    }

    public static void main(String[] args) {
        System.out.println("Binary tree recursion nodes: " + binaryRecurse(8));
    }
}`,
          python: `def binary_recurse(n: int) -> int:
    if n <= 1:
        return 1
    return binary_recurse(n // 2) + binary_recurse(n // 2)

if __name__ == "__main__":
    print("Binary tree recursion nodes:", binary_recurse(8))`,
          typescript: `function binaryRecurse(n: number): number {
    if (n <= 1) return 1;
    return binaryRecurse(Math.floor(n / 2)) + binaryRecurse(Math.floor(n / 2));
}

console.log("Binary tree recursion nodes:", binaryRecurse(8));`
        }
      }
    ]
  },

  20024: {
    id: 20024,
    name: 'Print 1 to n Without Using Loops',
    statement: 'Given an integer n, print numbers from 1 to n in ascending order without using any iterative loops (`for`, `while`, or `do-while`). Use recursion.',
    examples: [
      {
        input: 'n = 5',
        output: '1 2 3 4 5',
        explanation: 'Prints numbers from 1 to 5 separated by spaces.'
      }
    ],
    approaches: [
      {
        name: '1. Head Recursion',
        type: 'Optimal Approach',
        title: 'Recursive Call Before Printing (Head Recursion)',
        tag: 'OPTIMAL',
        intuition: 'Call the function with (n - 1) before printing n. This ensures 1 to n - 1 are printed before n on stack unwind.',
        algorithmSteps: [
          '1. If n <= 0, return (base case).',
          '2. Recursively call print1ToN(n - 1).',
          '3. Print n followed by space.'
        ],
        timeComplexity: 'O(N) — N recursive calls.',
        spaceComplexity: 'O(N) — Call stack depth of N.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    void print1ToN(int n) {
        if (n <= 0) return;
        print1ToN(n - 1);
        cout << n << " ";
    }
};

int main() {
    Solution sol;
    sol.print1ToN(5);
    cout << "\\n"; // 1 2 3 4 5
    return 0;
}`,
          java: `public class Solution {
    public static void print1ToN(int n) {
        if (n <= 0) return;
        print1ToN(n - 1);
        System.out.print(n + " ");
    }

    public static void main(String[] args) {
        print1ToN(5);
        System.out.println();
    }
}`,
          python: `class Solution:
    def print_1_to_n(self, n: int) -> None:
        if n <= 0:
            return
        self.print_1_to_n(n - 1)
        print(n, end=" ")

if __name__ == "__main__":
    sol = Solution()
    sol.print_1_to_n(5)
    print()`,
          typescript: `function print1ToN(n: number): void {
    if (n <= 0) return;
    print1ToN(n - 1);
    process.stdout.write(n + " ");
}

print1ToN(5);
console.log();`
        }
      }
    ]
  },

  20025: {
    id: 20025,
    name: 'Print n to 1 Without Loop',
    statement: 'Given an integer n, print numbers from n down to 1 in descending order without using any iterative loops (`for`, `while`, or `do-while`). Use recursion.',
    examples: [
      {
        input: 'n = 5',
        output: '5 4 3 2 1',
        explanation: 'Prints numbers from 5 to 1 separated by spaces.'
      }
    ],
    approaches: [
      {
        name: '1. Tail Recursion',
        type: 'Optimal Approach',
        title: 'Print then Recurse (Tail Recursion)',
        tag: 'OPTIMAL',
        intuition: 'Print n first, then recursively call the function with (n - 1).',
        algorithmSteps: [
          '1. If n <= 0, return (base case).',
          '2. Print n followed by space.',
          '3. Recursively call printNTo1(n - 1).'
        ],
        timeComplexity: 'O(N) — N recursive calls.',
        spaceComplexity: 'O(N) — Call stack depth of N.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    void printNTo1(int n) {
        if (n <= 0) return;
        cout << n << " ";
        printNTo1(n - 1);
    }
};

int main() {
    Solution sol;
    sol.printNTo1(5);
    cout << "\\n"; // 5 4 3 2 1
    return 0;
}`,
          java: `public class Solution {
    public static void printNTo1(int n) {
        if (n <= 0) return;
        System.out.print(n + " ");
        printNTo1(n - 1);
    }

    public static void main(String[] args) {
        printNTo1(5);
        System.out.println();
    }
}`,
          python: `class Solution:
    def print_n_to_1(self, n: int) -> None:
        if n <= 0:
            return
        print(n, end=" ")
        self.print_n_to_1(n - 1)

if __name__ == "__main__":
    sol = Solution()
    sol.print_n_to_1(5)
    print()`,
          typescript: `function printNTo1(n: number): void {
    if (n <= 0) return;
    process.stdout.write(n + " ");
    printNTo1(n - 1);
}

printNTo1(5);
console.log();`
        }
      }
    ]
  },

  20026: {
    id: 20026,
    name: 'Factorial of a Given Number',
    statement: 'Given an integer n (n >= 0), compute its factorial n! = 1 * 2 * 3 * ... * n. By definition, 0! = 1.',
    examples: [
      {
        input: 'n = 5',
        output: '120',
        explanation: '5! = 5 * 4 * 3 * 2 * 1 = 120.'
      },
      {
        input: 'n = 0',
        output: '1',
        explanation: '0! is 1 by mathematical convention.'
      }
    ],
    approaches: [
      {
        name: '1. Recursive Multiplication',
        type: 'Optimal Approach',
        title: 'n * factorial(n - 1)',
        tag: 'OPTIMAL',
        intuition: 'Factorial is defined recursively: 0! = 1 and n! = n * (n - 1)! for n > 0.',
        algorithmSteps: [
          '1. If n <= 1, return 1.',
          '2. Return n * factorial(n - 1).'
        ],
        timeComplexity: 'O(N) — N multiplications.',
        spaceComplexity: 'O(N) — Call stack depth.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    long long factorial(int n) {
        if (n <= 1) return 1;
        return (long long)n * factorial(n - 1);
    }
};

int main() {
    Solution sol;
    cout << sol.factorial(5) << "\\n"; // 120
    cout << sol.factorial(0) << "\\n"; // 1
    return 0;
}`,
          java: `public class Solution {
    public static long factorial(int n) {
        if (n <= 1) return 1;
        return (long)n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5)); // 120
        System.out.println(factorial(0)); // 1
    }
}`,
          python: `class Solution:
    def factorial(self, n: int) -> int:
        if n <= 1:
            return 1
        return n * self.factorial(n - 1)

if __name__ == "__main__":
    sol = Solution()
    print(sol.factorial(5)) # 120
    print(sol.factorial(0)) # 1`,
          typescript: `function factorial(n: number): number {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
console.log(factorial(0)); // 1`
        }
      }
    ]
  },

  20027: {
    id: 20027,
    name: 'GCD (Greatest Common Divisor)',
    statement: 'Given two positive integers a and b, compute their Greatest Common Divisor (GCD), also known as the Highest Common Factor (HCF), using the Euclidean algorithm.',
    examples: [
      {
        input: 'a = 20, b = 28',
        output: '4',
        explanation: 'Divisors of 20: 1, 2, 4, 5, 10, 20. Divisors of 28: 1, 2, 4, 7, 14, 28. Greatest common is 4.'
      },
      {
        input: 'a = 60, b = 36',
        output: '12',
        explanation: '12 is the largest integer dividing both 60 and 36.'
      }
    ],
    approaches: [
      {
        name: '1. Euclidean Algorithm',
        type: 'Optimal Approach',
        title: 'Euclid Modulo Reduction',
        tag: 'OPTIMAL',
        intuition: 'gcd(a, b) = gcd(b, a % b). The algorithm terminates when b == 0, where a is the GCD.',
        algorithmSteps: [
          '1. If b == 0, return a.',
          '2. Otherwise, recursively return gcd(b, a % b).'
        ],
        timeComplexity: 'O(log(min(a, b))) — Reduces by at least half every two steps (Lame\'s theorem).',
        spaceComplexity: 'O(log(min(a, b))) — Recursive call stack depth.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    long long gcd(long long a, long long b) {
        if (b == 0) return a;
        return gcd(b, a % b);
    }
};

int main() {
    Solution sol;
    cout << sol.gcd(20, 28) << "\\n"; // 4
    cout << sol.gcd(60, 36) << "\\n"; // 12
    return 0;
}`,
          java: `public class Solution {
    public static long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    public static void main(String[] args) {
        System.out.println(gcd(20, 28)); // 4
        System.out.println(gcd(60, 36)); // 12
    }
}`,
          python: `class Solution:
    def gcd(self, a: int, b: int) -> int:
        return a if b == 0 else self.gcd(b, a % b)

if __name__ == "__main__":
    sol = Solution()
    print(sol.gcd(20, 28)) # 4
    print(sol.gcd(60, 36)) # 12`,
          typescript: `function gcd(a: number, b: number): number {
    return b === 0 ? a : gcd(b, a % b);
}

console.log(gcd(20, 28)); // 4
console.log(gcd(60, 36)); // 12`
        }
      }
    ]
  },

  20028: {
    id: 20028,
    name: 'Calculate pow(x, n)',
    statement: 'Given a double x and an integer n, calculate x raised to the power n (i.e. x^n). Handle negative powers properly.',
    examples: [
      {
        input: 'x = 2.00000, n = 10',
        output: '1024.00000',
        explanation: '2^10 = 1024.'
      },
      {
        input: 'x = 2.00000, n = -2',
        output: '0.25000',
        explanation: '2^(-2) = 1 / (2^2) = 1/4 = 0.25.'
      }
    ],
    approaches: [
      {
        name: '1. Binary Exponentiation',
        type: 'Optimal Approach',
        title: 'Divide & Conquer O(log N)',
        tag: 'OPTIMAL',
        intuition: 'If n is even, x^n = (x * x)^(n / 2). If n is odd, x^n = x * x^(n - 1). This halves n in each step.',
        algorithmSteps: [
          '1. If n < 0, set x = 1/x and n = -n.',
          '2. Initialize ans = 1.0.',
          '3. While n > 0: if n is odd, ans *= x; square x = x * x; halve n = n / 2.',
          '4. Return ans.'
        ],
        timeComplexity: 'O(log N) — Halves power each step.',
        spaceComplexity: 'O(1) — Iterative binary exponentiation.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    double myPow(double x, long long n) {
        if (n < 0) {
            x = 1.0 / x;
            n = -n;
        }
        double ans = 1.0;
        while (n > 0) {
            if (n & 1) ans *= x;
            x *= x;
            n >>= 1;
        }
        return ans;
    }
};

int main() {
    Solution sol;
    cout << sol.myPow(2.0, 10) << "\\n"; // 1024
    cout << sol.myPow(2.0, -2) << "\\n"; // 0.25
    return 0;
}`,
          java: `public class Solution {
    public static double myPow(double x, long n) {
        if (n < 0) {
            x = 1.0 / x;
            n = -n;
        }
        double ans = 1.0;
        while (n > 0) {
            if ((n & 1) == 1) ans *= x;
            x *= x;
            n >>= 1;
        }
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(myPow(2.0, 10)); // 1024.0
        System.out.println(myPow(2.0, -2)); // 0.25
    }
}`,
          python: `class Solution:
    def my_pow(self, x: float, n: int) -> float:
        if n < 0:
            x = 1.0 / x
            n = -n
        ans = 1.0
        while n > 0:
            if n & 1:
                ans *= x
            x *= x
            n >>= 1
        return ans

if __name__ == "__main__":
    sol = Solution()
    print(sol.my_pow(2.0, 10)) # 1024.0
    print(sol.my_pow(2.0, -2)) # 0.25`,
          typescript: `function myPow(x: number, n: number): number {
    let p = n;
    if (p < 0) {
        x = 1.0 / x;
        p = -p;
    }
    let ans = 1.0;
    while (p > 0) {
        if (p % 2 === 1) ans *= x;
        x *= x;
        p = Math.floor(p / 2);
    }
    return ans;
}

console.log(myPow(2.0, 10)); // 1024
console.log(myPow(2.0, -2)); // 0.25`
        }
      }
    ]
  },

  20039: {
    id: 20039,
    name: 'Tower of Hanoi',
    statement: 'The Tower of Hanoi is a classic mathematical puzzle consisting of 3 rods (from, to, aux) and n disks of distinct sizes. Initially all disks are stacked on the \'from\' rod in decreasing size order. Transfer all n disks from the \'from\' rod to the \'to\' rod using the \'aux\' rod such that only 1 disk is moved at a time and no disk may ever be placed on top of a smaller disk. Return total moves (2^n - 1).',
    examples: [
      {
        input: 'n = 3, from = 1, to = 3, aux = 2',
        output: 'Total moves: 7',
        explanation: 'Moves: move disk 1 from 1 to 3, 2 from 1 to 2, 1 from 3 to 2, 3 from 1 to 3, 1 from 2 to 1, 2 from 2 to 3, 1 from 1 to 3. Total 2^3 - 1 = 7.'
      }
    ],
    approaches: [
      {
        name: '1. Divide & Conquer Recursion',
        type: 'Optimal Approach',
        title: '3-Step Recursive Strategy',
        tag: 'OPTIMAL',
        intuition: '1. Move top n-1 disks from \'from\' to \'aux\'. 2. Move n-th disk from \'from\' to \'to\'. 3. Move n-1 disks from \'aux\' to \'to\'.',
        algorithmSteps: [
          '1. If n == 0, return 0.',
          '2. moves = solve(n - 1, from, aux, to).',
          '3. Print/record move from rod to to rod; moves++.',
          '4. moves += solve(n - 1, aux, to, from).',
          '5. Return moves.'
        ],
        timeComplexity: 'O(2^N) — Exactly 2^N - 1 moves.',
        spaceComplexity: 'O(N) — Call stack depth of N.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    long long toh(int n, int from, int to, int aux) {
        if (n == 0) return 0;
        long long moves = toh(n - 1, from, aux, to);
        moves++; // move disk n from -> to
        moves += toh(n - 1, aux, to, from);
        return moves;
    }
};

int main() {
    Solution sol;
    cout << "Total moves for 3 disks: " << sol.toh(3, 1, 3, 2) << "\\n"; // 7
    return 0;
}`,
          java: `public class Solution {
    public static long toh(int n, int from, int to, int aux) {
        if (n == 0) return 0;
        long moves = toh(n - 1, from, aux, to);
        moves++;
        moves += toh(n - 1, aux, to, from);
        return moves;
    }

    public static void main(String[] args) {
        System.out.println("Total moves: " + toh(3, 1, 3, 2)); // 7
    }
}`,
          python: `class Solution:
    def toh(self, n: int, frm: int, to: int, aux: int) -> int:
        if n == 0:
            return 0
        moves = self.toh(n - 1, frm, aux, to)
        moves += 1
        moves += self.toh(n - 1, aux, to, frm)
        return moves

if __name__ == "__main__":
    sol = Solution()
    print("Total moves:", sol.toh(3, 1, 3, 2)) # 7`,
          typescript: `function toh(n: number, from: number, to: number, aux: number): number {
    if (n === 0) return 0;
    let moves = toh(n - 1, from, aux, to);
    moves++;
    moves += toh(n - 1, aux, to, from);
    return moves;
}

console.log("Total moves:", toh(3, 1, 3, 2)); // 7`
        }
      }
    ]
  },

  20041: {
    id: 20041,
    name: 'Josephus Problem',
    statement: 'There are n people standing in a circle numbered 1 to n. Starting with person 1, counting proceeds around the circle. In each step, the k-th person is eliminated, and counting resumes from the next person. The process repeats until only one survivor remains. Find the 1-based index of the survivor.',
    examples: [
      {
        input: 'n = 5, k = 2',
        output: '3',
        explanation: 'Order of elimination: 2, 4, 1, 5. Person 3 survives.'
      },
      {
        input: 'n = 7, k = 3',
        output: '4',
        explanation: 'Order of elimination: 3, 6, 2, 7, 5, 1. Person 4 survives.'
      }
    ],
    approaches: [
      {
        name: '1. O(N) Recurrence Relation',
        type: 'Optimal Approach',
        title: 'J(n, k) = (J(n - 1, k) + k) % n',
        tag: 'OPTIMAL',
        intuition: 'After eliminating the first person, the remaining circle has n-1 people. The index shifts by k. In 0-based indexing: J(1, k) = 0, J(n, k) = (J(n-1, k) + k) % n. Add 1 for 1-based result.',
        algorithmSteps: [
          '1. Initialize survivor = 0 (for n = 1).',
          '2. Loop i from 2 to n: survivor = (survivor + k) % i.',
          '3. Return survivor + 1 (1-based index).'
        ],
        timeComplexity: 'O(N) — Linear loop.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
using namespace std;

class Solution {
public:
    int josephus(int n, int k) {
        int survivor = 0; // 0-based for n=1
        for (int i = 2; i <= n; i++) {
            survivor = (survivor + k) % i;
        }
        return survivor + 1; // Convert to 1-based
    }
};

int main() {
    Solution sol;
    cout << sol.josephus(5, 2) << "\\n"; // 3
    cout << sol.josephus(7, 3) << "\\n"; // 4
    return 0;
}`,
          java: `public class Solution {
    public static int josephus(int n, int k) {
        int survivor = 0;
        for (int i = 2; i <= n; i++) {
            survivor = (survivor + k) % i;
        }
        return survivor + 1;
    }

    public static void main(String[] args) {
        System.out.println(josephus(5, 2)); // 3
        System.out.println(josephus(7, 3)); // 4
    }
}`,
          python: `class Solution:
    def josephus(self, n: int, k: int) -> int:
        survivor = 0
        for i in range(2, n + 1):
            survivor = (survivor + k) % i
        return survivor + 1

if __name__ == "__main__":
    sol = Solution()
    print(sol.josephus(5, 2)) # 3
    print(sol.josephus(7, 3)) # 4`,
          typescript: `function josephus(n: number, k: number): number {
    let survivor = 0;
    for (let i = 2; i <= n; i++) {
        survivor = (survivor + k) % i;
    }
    return survivor + 1;
}

console.log(josephus(5, 2)); // 3
console.log(josephus(7, 3)); // 4`
        }
      }
    ]
  },

  // ── Strings ──
  20044: {
    id: 20044,
    name: 'Introduction to Strings',
    statement: 'A String is a sequence of characters stored in contiguous memory locations, typically terminated by a null character \'\\0\' in C/C++ or managed as an immutable UTF-16 object in Java/Python/JS. Master string representations, dynamic resizing, immutability, concatenation performance, and common operations.',
    examples: [
      {
        input: 's = "GeeksforGeeks"',
        output: 'Length: 13, First: \'G\', Last: \'s\'',
        explanation: 'Inspects string character length and boundary indices.'
      }
    ],
    approaches: [
      {
        name: '1. Basic String Traversal',
        type: 'Optimal Approach',
        title: 'Sequential Traversal & Operations',
        tag: 'OPTIMAL',
        intuition: 'Strings can be indexed in O(1) time and traversed sequentially in O(N) time.',
        algorithmSteps: [
          '1. Read characters sequentially from index 0 to length - 1.',
          '2. Demonstrate character count, access, and traversal.'
        ],
        timeComplexity: 'O(N) — Linear scan.',
        spaceComplexity: 'O(1) — In-place.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "GeeksforGeeks";
    cout << "Length: " << s.length() << "\\n";
    cout << "First: " << s.front() << ", Last: " << s.back() << "\\n";
    return 0;
}`,
          java: `public class Solution {
    public static void main(String[] args) {
        String s = "GeeksforGeeks";
        System.out.println("Length: " + s.length());
        System.out.println("First: " + s.charAt(0) + ", Last: " + s.charAt(s.length() - 1));
    }
}`,
          python: `s = "GeeksforGeeks"
print("Length:", len(s))
print(f"First: {s[0]}, Last: {s[-1]}")`,
          typescript: `const s = "GeeksforGeeks";
console.log("Length:", s.length);
console.log(\`First: \${s[0]}, Last: \${s[s.length - 1]}\`);`
        }
      }
    ]
  },

  20056: {
    id: 20056,
    name: 'Check if Two Strings are Same or Not',
    statement: 'Given two strings s1 and s2, determine whether they are identical character by character and have equal length.',
    examples: [
      {
        input: 's1 = "hello", s2 = "hello"',
        output: 'true',
        explanation: 'Both strings have identical length and characters at every index.'
      },
      {
        input: 's1 = "hello", s2 = "world"',
        output: 'false',
        explanation: 'Strings differ at index 0 (\'h\' != \'w\').'
      }
    ],
    approaches: [
      {
        name: '1. Linear Equality Scan',
        type: 'Optimal Approach',
        title: 'Early Exit Character Comparison',
        tag: 'OPTIMAL',
        intuition: 'If lengths differ, return false immediately. Otherwise compare corresponding characters; stop on first mismatch.',
        algorithmSteps: [
          '1. If s1.length != s2.length, return false.',
          '2. For i = 0 to s1.length - 1: if s1[i] != s2[i], return false.',
          '3. Return true.'
        ],
        timeComplexity: 'O(min(|s1|, |s2|)) — Linear scan with early exit.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    bool areSame(const string& s1, const string& s2) {
        if (s1.length() != s2.length()) return false;
        return s1 == s2;
    }
};

int main() {
    Solution sol;
    cout << boolalpha << sol.areSame("hello", "hello") << "\\n"; // true
    cout << boolalpha << sol.areSame("hello", "world") << "\\n"; // false
    return 0;
}`,
          java: `public class Solution {
    public static boolean areSame(String s1, String s2) {
        return s1.equals(s2);
    }

    public static void main(String[] args) {
        System.out.println(areSame("hello", "hello")); // true
        System.out.println(areSame("hello", "world")); // false
    }
}`,
          python: `class Solution:
    def are_same(self, s1: str, s2: str) -> bool:
        return s1 == s2

if __name__ == "__main__":
    sol = Solution()
    print(sol.are_same("hello", "hello")) # True
    print(sol.are_same("hello", "world")) # False`,
          typescript: `function areSame(s1: string, s2: string): boolean {
    return s1 === s2;
}

console.log(areSame("hello", "hello")); // true
console.log(areSame("hello", "world")); // false`
        }
      }
    ]
  },

  20057: {
    id: 20057,
    name: 'Palindrome String',
    statement: 'Given a string s, determine if it is a palindrome. A string is a palindrome if it reads the same forward and backward.',
    examples: [
      {
        input: 's = "racecar"',
        output: 'true',
        explanation: '"racecar" reversed is still "racecar".'
      },
      {
        input: 's = "algorithm"',
        output: 'false',
        explanation: 'Reversed string is "mhtirogla" which does not equal "algorithm".'
      }
    ],
    approaches: [
      {
        name: '1. Two-Pointer Inward Scan',
        type: 'Optimal Approach',
        title: 'Two Pointers Left and Right',
        tag: 'OPTIMAL',
        intuition: 'Place one pointer at index 0 and another at length - 1. Compare characters while moving towards center.',
        algorithmSteps: [
          '1. Set left = 0, right = s.length - 1.',
          '2. While left < right: if s[left] != s[right] return false; left++; right--.',
          '3. Return true.'
        ],
        timeComplexity: 'O(N) — Scans half the string at most.',
        spaceComplexity: 'O(1) — Strictly in-place.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    bool isPalindrome(const string& s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (s[l] != s[r]) return false;
            l++;
            r--;
        }
        return true;
    }
};

int main() {
    Solution sol;
    cout << boolalpha << sol.isPalindrome("racecar") << "\\n"; // true
    cout << boolalpha << sol.isPalindrome("algorithm") << "\\n"; // false
    return 0;
}`,
          java: `public class Solution {
    public static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (s.charAt(l) != s.charAt(r)) return false;
            l++;
            r--;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar")); // true
        System.out.println(isPalindrome("algorithm")); // false
    }
}`,
          python: `class Solution:
    def is_palindrome(self, s: str) -> bool:
        return s == s[::-1]

if __name__ == "__main__":
    sol = Solution()
    print(sol.is_palindrome("racecar"))   # True
    print(sol.is_palindrome("algorithm")) # False`,
          typescript: `function isPalindrome(s: string): boolean {
    let l = 0, r = s.length - 1;
    while (l < r) {
        if (s[l] !== s[r]) return false;
        l++;
        r--;
    }
    return true;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("algorithm")); // false`
        }
      }
    ]
  },

  20058: {
    id: 20058,
    name: 'Toggle Case of String Characters',
    statement: 'Given a string s, toggle the case of each alphabetic character: convert lowercase letters to uppercase, and uppercase letters to lowercase. Leave non-alphabetic characters unchanged.',
    examples: [
      {
        input: 's = "GeeksForGeeks"',
        output: '"gEEKSfORgEEKS"',
        explanation: 'Uppercase G, F, G become g, f, g; lowercase e, k, s, o, r become E, K, S, O, R.'
      }
    ],
    approaches: [
      {
        name: '1. Character Bitwise / Function Toggle',
        type: 'Optimal Approach',
        title: 'In-Place Character Transformation',
        tag: 'OPTIMAL',
        intuition: 'In ASCII, uppercase and lowercase letters differ by 32 (the 5th bit). XOR with 32 toggles the case, or use standard isupper/tolower functions.',
        algorithmSteps: [
          '1. Iterate through string index i = 0 to length - 1.',
          '2. If isupper(s[i]), convert to tolower; if islower(s[i]), convert to toupper.',
          '3. Return modified string.'
        ],
        timeComplexity: 'O(N) — Single pass.',
        spaceComplexity: 'O(1) in-place (or O(N) in immutable languages).',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

class Solution {
public:
    string toggleCase(string s) {
        for (char& c : s) {
            if (isupper(c)) c = tolower(c);
            else if (islower(c)) c = toupper(c);
        }
        return s;
    }
};

int main() {
    Solution sol;
    cout << sol.toggleCase("GeeksForGeeks") << "\\n"; // gEEKSfORgEEKS
    return 0;
}`,
          java: `public class Solution {
    public static String toggleCase(String s) {
        char[] chars = s.toCharArray();
        for (int i = 0; i < chars.length; i++) {
            char c = chars[i];
            if (Character.isUpperCase(c)) chars[i] = Character.toLowerCase(c);
            else if (Character.isLowerCase(c)) chars[i] = Character.toUpperCase(c);
        }
        return new String(chars);
    }

    public static void main(String[] args) {
        System.out.println(toggleCase("GeeksForGeeks"));
    }
}`,
          python: `class Solution:
    def toggle_case(self, s: str) -> str:
        return s.swapcase()

if __name__ == "__main__":
    sol = Solution()
    print(sol.toggle_case("GeeksForGeeks")) # gEEKSfORgEEKS`,
          typescript: `function toggleCase(s: string): string {
    return s.split('').map(c => {
        if (c >= 'A' && c <= 'Z') return c.toLowerCase();
        if (c >= 'a' && c <= 'z') return c.toUpperCase();
        return c;
    }).join('');
}

console.log(toggleCase("GeeksForGeeks"));`
        }
      }
    ]
  },

  20059: {
    id: 20059,
    name: 'Remove All Occurrences of a Character in a String',
    statement: 'Given a string s and a character c, remove all occurrences of c from s and return the resulting string.',
    examples: [
      {
        input: 's = "geeksforgeeks", c = \'e\'',
        output: '"gksforgks"',
        explanation: 'All 4 occurrences of \'e\' are removed.'
      }
    ],
    approaches: [
      {
        name: '1. Two-Pointer In-Place Filter',
        type: 'Optimal Approach',
        title: 'Two Pointers Overwrite',
        tag: 'OPTIMAL',
        intuition: 'Maintain a write pointer. Copy characters from read pointer to write pointer only when s[read] != c.',
        algorithmSteps: [
          '1. Initialize writeIndex = 0.',
          '2. For each readIndex: if s[readIndex] != c, s[writeIndex++] = s[readIndex].',
          '3. Resize string to writeIndex and return.'
        ],
        timeComplexity: 'O(N) — Single pass.',
        spaceComplexity: 'O(1) in-place.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    string removeChar(string s, char c) {
        int w = 0;
        for (int r = 0; r < (int)s.length(); r++) {
            if (s[r] != c) s[w++] = s[r];
        }
        s.resize(w);
        return s;
    }
};

int main() {
    Solution sol;
    cout << sol.removeChar("geeksforgeeks", 'e') << "\\n"; // gksforgks
    return 0;
}`,
          java: `public class Solution {
    public static String removeChar(String s, char c) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) != c) sb.append(s.charAt(i));
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(removeChar("geeksforgeeks", 'e')); // gksforgks
    }
}`,
          python: `class Solution:
    def remove_char(self, s: str, c: str) -> str:
        return s.replace(c, "")

if __name__ == "__main__":
    sol = Solution()
    print(sol.remove_char("geeksforgeeks", "e")) # gksforgks`,
          typescript: `function removeChar(s: string, c: string): string {
    return s.split(c).join('');
}

console.log(removeChar("geeksforgeeks", 'e')); // gksforgks`
        }
      }
    ]
  },

  20060: {
    id: 20060,
    name: 'Remove Spaces from a Given String',
    statement: 'Given a string s, remove all whitespace characters (\' \') from it and return the modified string.',
    examples: [
      {
        input: 's = "g e e k s"',
        output: '"geeks"',
        explanation: 'All space characters are eliminated.'
      }
    ],
    approaches: [
      {
        name: '1. In-Place Compact Filter',
        type: 'Optimal Approach',
        title: 'Filter Space Characters',
        tag: 'OPTIMAL',
        intuition: 'Iterate through string and keep only non-space characters.',
        algorithmSteps: [
          '1. Loop through characters, appending non-space characters.',
          '2. Return filtered string.'
        ],
        timeComplexity: 'O(N) — Single pass.',
        spaceComplexity: 'O(1) in-place.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    string removeSpaces(string s) {
        int w = 0;
        for (int r = 0; r < (int)s.length(); r++) {
            if (s[r] != ' ') s[w++] = s[r];
        }
        s.resize(w);
        return s;
    }
};

int main() {
    Solution sol;
    cout << sol.removeSpaces("g e e k s") << "\\n"; // geeks
    return 0;
}`,
          java: `public class Solution {
    public static String removeSpaces(String s) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (c != ' ') sb.append(c);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(removeSpaces("g e e k s")); // geeks
    }
}`,
          python: `class Solution:
    def remove_spaces(self, s: str) -> str:
        return s.replace(" ", "")

if __name__ == "__main__":
    sol = Solution()
    print(sol.remove_spaces("g e e k s")) # geeks`,
          typescript: `function removeSpaces(s: string): string {
    return s.split(' ').join('');
}

console.log(removeSpaces("g e e k s")); // geeks`
        }
      }
    ]
  },

  20061: {
    id: 20061,
    name: 'Given Two Strings, Find if First String is a Subsequence of Second',
    statement: 'Given two strings s1 and s2, determine whether s1 is a subsequence of s2. A subsequence is a sequence that can be derived from another sequence by deleting zero or more elements without changing the order of the remaining elements.',
    examples: [
      {
        input: 's1 = "AXY", s2 = "YADXCP"',
        output: 'false',
        explanation: '\'A\' and \'X\' appear in s2, but \'Y\' appears before \'A\', violating order.'
      },
      {
        input: 's1 = "gks", s2 = "geeksforgeeks"',
        output: 'true',
        explanation: 'Characters \'g\', \'k\', \'s\' appear sequentially in "geeksforgeeks".'
      }
    ],
    approaches: [
      {
        name: '1. Two-Pointer Greedy Match',
        type: 'Optimal Approach',
        title: 'Two Pointers Scan',
        tag: 'OPTIMAL',
        intuition: 'Advance pointer i in s1 whenever s1[i] == s2[j]. Advance pointer j in s2 on every step. s1 is a subsequence if i reaches s1.length.',
        algorithmSteps: [
          '1. Set i = 0, j = 0.',
          '2. While i < s1.length and j < s2.length: if s1[i] == s2[j] i++; j++.',
          '3. Return i == s1.length.'
        ],
        timeComplexity: 'O(|s2|) — Single pass through s2.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    bool isSubsequence(const string& s1, const string& s2) {
        int i = 0, j = 0;
        while (i < (int)s1.length() && j < (int)s2.length()) {
            if (s1[i] == s2[j]) i++;
            j++;
        }
        return i == (int)s1.length();
    }
};

int main() {
    Solution sol;
    cout << boolalpha << sol.isSubsequence("gks", "geeksforgeeks") << "\\n"; // true
    cout << boolalpha << sol.isSubsequence("AXY", "YADXCP") << "\\n"; // false
    return 0;
}`,
          java: `public class Solution {
    public static boolean isSubsequence(String s1, String s2) {
        int i = 0, j = 0;
        while (i < s1.length() && j < s2.length()) {
            if (s1.charAt(i) == s2.charAt(j)) i++;
            j++;
        }
        return i == s1.length();
    }

    public static void main(String[] args) {
        System.out.println(isSubsequence("gks", "geeksforgeeks")); // true
        System.out.println(isSubsequence("AXY", "YADXCP")); // false
    }
}`,
          python: `class Solution:
    def is_subsequence(self, s1: str, s2: str) -> bool:
        i = 0
        j = 0
        while i < len(s1) and j < len(s2):
            if s1[i] == s2[j]:
                i += 1
            j += 1
        return i == len(s1)

if __name__ == "__main__":
    sol = Solution()
    print(sol.is_subsequence("gks", "geeksforgeeks")) # True
    print(sol.is_subsequence("AXY", "YADXCP"))         # False`,
          typescript: `function isSubsequence(s1: string, s2: string): boolean {
    let i = 0, j = 0;
    while (i < s1.length && j < s2.length) {
        if (s1[i] === s2[j]) i++;
        j++;
    }
    return i === s1.length;
}

console.log(isSubsequence("gks", "geeksforgeeks")); // true
console.log(isSubsequence("AXY", "YADXCP")); // false`
        }
      }
    ]
  },

  20062: {
    id: 20062,
    name: 'Given a String, Find Its First Non-Repeating Character',
    statement: 'Given a string s, find and return the first non-repeating (unique) character in it. If all characters repeat, return \'$\'.',
    examples: [
      {
        input: 's = "geeksforgeeks"',
        output: '\'f\'',
        explanation: 'Characters \'g\', \'e\', \'k\', \'s\' repeat. The first non-repeating character is \'f\'.'
      },
      {
        input: 's = "racecar"',
        output: '\'e\'',
        explanation: '\'r\', \'a\', \'c\' repeat. \'e\' appears only once at index 3.'
      }
    ],
    approaches: [
      {
        name: '1. Two-Pass Frequency Array',
        type: 'Optimal Approach',
        title: 'Fixed Array [26] Hash Frequency',
        tag: 'OPTIMAL',
        intuition: 'First pass counts character frequencies in a 26-element array. Second pass finds the first character with count == 1.',
        algorithmSteps: [
          '1. Create freq array of size 256 (or 26 for lowercase) initialized to 0.',
          '2. Pass 1: for each char c in s, freq[c]++.',
          '3. Pass 2: for each char c in s, if freq[c] == 1 return c.',
          '4. Return \'$\'.'
        ],
        timeComplexity: 'O(N) — Two linear passes.',
        spaceComplexity: 'O(1) — Fixed 256 array.',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    char nonRepeatingChar(const string& s) {
        vector<int> freq(256, 0);
        for (char c : s) freq[(unsigned char)c]++;
        for (char c : s) {
            if (freq[(unsigned char)c] == 1) return c;
        }
        return '$';
    }
};

int main() {
    Solution sol;
    cout << sol.nonRepeatingChar("geeksforgeeks") << "\\n"; // f
    cout << sol.nonRepeatingChar("racecar") << "\\n";      // e
    return 0;
}`,
          java: `public class Solution {
    public static char nonRepeatingChar(String s) {
        int[] freq = new int[256];
        for (char c : s.toCharArray()) freq[c]++;
        for (char c : s.toCharArray()) {
            if (freq[c] == 1) return c;
        }
        return '$';
    }

    public static void main(String[] args) {
        System.out.println(nonRepeatingChar("geeksforgeeks")); // f
        System.out.println(nonRepeatingChar("racecar"));      // e
    }
}`,
          python: `class Solution:
    def non_repeating_char(self, s: str) -> str:
        freq = {}
        for c in s:
            freq[c] = freq.get(c, 0) + 1
        for c in s:
            if freq[c] == 1:
                return c
        return '$'

if __name__ == "__main__":
    sol = Solution()
    print(sol.non_repeating_char("geeksforgeeks")) # f
    print(sol.non_repeating_char("racecar"))      # e`,
          typescript: `function nonRepeatingChar(s: string): string {
    const freq = new Map<string, number>();
    for (const c of s) freq.set(c, (freq.get(c) || 0) + 1);
    for (const c of s) {
        if (freq.get(c) === 1) return c;
    }
    return '$';
}

console.log(nonRepeatingChar("geeksforgeeks")); // f
console.log(nonRepeatingChar("racecar"));      // e`
        }
      }
    ]
  },

  20063: {
    id: 20063,
    name: 'Pangram Checking',
    statement: 'Given a string s, check if it is a pangram. A pangram is a sentence containing every letter of the English alphabet at least once (case-insensitive).',
    examples: [
      {
        input: 's = "The quick brown fox jumps over the lazy dog"',
        output: 'true',
        explanation: 'The sentence contains every letter from a through z.'
      },
      {
        input: 's = "Hello World"',
        output: 'false',
        explanation: 'Many letters such as \'a\', \'b\', \'c\', etc. are missing.'
      }
    ],
    approaches: [
      {
        name: '1. Bitmask / Boolean Array',
        type: 'Optimal Approach',
        title: '26-Bit Bitmask',
        tag: 'OPTIMAL',
        intuition: 'Use an integer as a bitmask where bit i represents the presence of the i-th letter. If the bitmask reaches (1 << 26) - 1, it is a pangram.',
        algorithmSteps: [
          '1. Initialize bitmask = 0.',
          '2. For each character c in s: if c is alphabetic, bitmask |= (1 << (tolower(c) - \'a\')).',
          '3. Return bitmask == (1 << 26) - 1.'
        ],
        timeComplexity: 'O(N) — Single pass.',
        spaceComplexity: 'O(1) — Single integer variable.',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

class Solution {
public:
    bool isPangram(const string& s) {
        int mask = 0;
        for (char c : s) {
            if (isalpha(c)) {
                mask |= (1 << (tolower(c) - 'a'));
            }
        }
        return mask == ((1 << 26) - 1);
    }
};

int main() {
    Solution sol;
    cout << boolalpha << sol.isPangram("The quick brown fox jumps over the lazy dog") << "\\n"; // true
    cout << boolalpha << sol.isPangram("Hello World") << "\\n"; // false
    return 0;
}`,
          java: `public class Solution {
    public static boolean isPangram(String s) {
        int mask = 0;
        for (char c : s.toCharArray()) {
            if (Character.isLetter(c)) {
                mask |= (1 << (Character.toLowerCase(c) - 'a'));
            }
        }
        return mask == ((1 << 26) - 1);
    }

    public static void main(String[] args) {
        System.out.println(isPangram("The quick brown fox jumps over the lazy dog")); // true
        System.out.println(isPangram("Hello World")); // false
    }
}`,
          python: `class Solution:
    def is_pangram(self, s: str) -> bool:
        letters = set()
        for c in s.lower():
            if 'a' <= c <= 'z':
                letters.add(c)
        return len(letters) == 26

if __name__ == "__main__":
    sol = Solution()
    print(sol.is_pangram("The quick brown fox jumps over the lazy dog")) # True
    print(sol.is_pangram("Hello World"))                                 # False`,
          typescript: `function isPangram(s: string): boolean {
    let mask = 0;
    for (const c of s.toLowerCase()) {
        if (c >= 'a' && c <= 'z') {
            mask |= (1 << (c.charCodeAt(0) - 97));
        }
    }
    return mask === ((1 << 26) - 1);
}

console.log(isPangram("The quick brown fox jumps over the lazy dog")); // true
console.log(isPangram("Hello World")); // false`
        }
      }
    ]
  },

  20072: {
    id: 20072,
    name: 'Implement atoi',
    statement: 'Implement the `myAtoi(string s)` function which converts a string to a 32-bit signed integer (similar to C/C++\'s atoi). Discard leading whitespaces. Check if next character is \'-\' or \'+\'. Read digits until first non-digit. Clamp result between [-2^31, 2^31 - 1].',
    examples: [
      {
        input: 's = "   -42"',
        output: '-42',
        explanation: 'Leading spaces trimmed, \'-\' indicates negative, digits "42" read.'
      },
      {
        input: 's = "4193 with words"',
        output: '4193',
        explanation: 'Reads digits "4193", stops at first non-digit space.'
      }
    ],
    approaches: [
      {
        name: '1. Deterministic Overflow Clamping',
        type: 'Optimal Approach',
        title: '32-Bit Clamped Accumulation',
        tag: 'OPTIMAL',
        intuition: 'Skip leading spaces, determine sign, accumulate digits while checking against INT_MAX / 10 to avoid 32-bit overflow.',
        algorithmSteps: [
          '1. Skip whitespace.',
          '2. Check sign \'+\' or \'-\'.',
          '3. Accumulate digits: if result > INT_MAX/10 or (result == INT_MAX/10 and d > 7), return clamped bound.',
          '4. Return sign * result.'
        ],
        timeComplexity: 'O(N) — Single pass.',
        spaceComplexity: 'O(1) — Constant memory.',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <climits>
using namespace std;

class Solution {
public:
    int myAtoi(string s) {
        int i = 0, n = s.length();
        while (i < n && s[i] == ' ') i++;
        if (i == n) return 0;
        int sign = 1;
        if (s[i] == '+' || s[i] == '-') {
            sign = (s[i] == '-') ? -1 : 1;
            i++;
        }
        long long res = 0;
        while (i < n && isdigit(s[i])) {
            res = res * 10 + (s[i] - '0');
            if (sign == 1 && res > INT_MAX) return INT_MAX;
            if (sign == -1 && -res < INT_MIN) return INT_MIN;
            i++;
        }
        return sign * res;
    }
};

int main() {
    Solution sol;
    cout << sol.myAtoi("   -42") << "\\n"; // -42
    cout << sol.myAtoi("4193 with words") << "\\n"; // 4193
    return 0;
}`,
          java: `public class Solution {
    public static int myAtoi(String s) {
        int i = 0, n = s.length();
        while (i < n && s.charAt(i) == ' ') i++;
        if (i == n) return 0;
        int sign = 1;
        if (s.charAt(i) == '+' || s.charAt(i) == '-') {
            sign = (s.charAt(i) == '-') ? -1 : 1;
            i++;
        }
        long res = 0;
        while (i < n && Character.isDigit(s.charAt(i))) {
            res = res * 10 + (s.charAt(i) - '0');
            if (sign == 1 && res > Integer.MAX_VALUE) return Integer.MAX_VALUE;
            if (sign == -1 && -res < Integer.MIN_VALUE) return Integer.MIN_VALUE;
            i++;
        }
        return (int)(sign * res);
    }

    public static void main(String[] args) {
        System.out.println(myAtoi("   -42")); // -42
        System.out.println(myAtoi("4193 with words")); // 4193
    }
}`,
          python: `class Solution:
    def my_atoi(self, s: str) -> int:
        s = s.lstrip()
        if not s:
            return 0
        sign = 1
        i = 0
        if s[0] in ['+', '-']:
            sign = -1 if s[0] == '-' else 1
            i += 1
        res = 0
        INT_MAX = 2**31 - 1
        INT_MIN = -2**31
        while i < len(s) and s[i].isdigit():
            res = res * 10 + int(s[i])
            if sign == 1 and res > INT_MAX:
                return INT_MAX
            if sign == -1 and -res < INT_MIN:
                return INT_MIN
            i += 1
        return sign * res

if __name__ == "__main__":
    sol = Solution()
    print(sol.my_atoi("   -42")) # -42
    print(sol.my_atoi("4193 with words")) # 4193`,
          typescript: `function myAtoi(s: string): number {
    let i = 0;
    while (i < s.length && s[i] === ' ') i++;
    if (i === s.length) return 0;
    let sign = 1;
    if (s[i] === '+' || s[i] === '-') {
        sign = s[i] === '-' ? -1 : 1;
        i++;
    }
    let res = 0;
    const INT_MAX = 2147483647;
    const INT_MIN = -2147483648;
    while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        res = res * 10 + (s.charCodeAt(i) - 48);
        if (sign === 1 && res > INT_MAX) return INT_MAX;
        if (sign === -1 && -res < INT_MIN) return INT_MIN;
        i++;
    }
    return sign * res;
}

console.log(myAtoi("   -42")); // -42
console.log(myAtoi("4193 with words")); // 4193`
        }
      }
    ]
  },

  20073: {
    id: 20073,
    name: 'URLify a Given String (Replace Spaces with %20)',
    statement: 'Given a string s and its true character length n (assuming the string buffer has sufficient extra capacity at the end), replace all spaces in the string with "%20" in-place.',
    examples: [
      {
        input: 's = "Mr John Smith    ", n = 13',
        output: '"Mr%20John%20Smith"',
        explanation: 'Spaces at indices 2 and 7 are replaced with "%20".'
      }
    ],
    approaches: [
      {
        name: '1. Backward Filling Two Pointers',
        type: 'Optimal Approach',
        title: 'Reverse In-Place Overwrite',
        tag: 'OPTIMAL',
        intuition: 'Count spaces to find final length = trueLength + 2 * spaceCount. Fill characters backward from the end to avoid overwriting unread characters.',
        algorithmSteps: [
          '1. Count spaces in s[0..n-1].',
          '2. newLen = n + 2 * spaceCount.',
          '3. Iterate backwards from n - 1: if char is space, write \'0\', \'2\', \'%\'; else write char.',
          '4. Return URLified string.'
        ],
        timeComplexity: 'O(N) — Linear time.',
        spaceComplexity: 'O(1) in-place.',
        code: {
          cpp: `#include <iostream>
#include <string>
using namespace std;

class Solution {
public:
    string urlify(string s, int n) {
        int spaces = 0;
        for (int i = 0; i < n; i++) if (s[i] == ' ') spaces++;
        int newLen = n + 2 * spaces;
        s.resize(newLen);
        int idx = newLen - 1;
        for (int i = n - 1; i >= 0; i--) {
            if (s[i] == ' ') {
                s[idx--] = '0';
                s[idx--] = '2';
                s[idx--] = '%';
            } else {
                s[idx--] = s[i];
            }
        }
        return s;
    }
};

int main() {
    Solution sol;
    cout << sol.urlify("Mr John Smith", 13) << "\\n"; // Mr%20John%20Smith
    return 0;
}`,
          java: `public class Solution {
    public static String urlify(String s, int n) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (c == ' ') sb.append("%20");
            else sb.append(c);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(urlify("Mr John Smith", 13)); // Mr%20John%20Smith
    }
}`,
          python: `class Solution:
    def urlify(self, s: str, n: int) -> str:
        return s[:n].replace(" ", "%20")

if __name__ == "__main__":
    sol = Solution()
    print(sol.urlify("Mr John Smith", 13)) # Mr%20John%20Smith`,
          typescript: `function urlify(s: string, n: number): string {
    return s.slice(0, n).split(' ').join('%20');
}

console.log(urlify("Mr John Smith", 13)); // Mr%20John%20Smith`
        }
      }
    ]
  },

  20074: {
    id: 20074,
    name: 'Multiply Large Numbers Represented as Strings',
    statement: 'Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string. Do not use any built-in BigInteger libraries or convert the inputs directly to integers.',
    examples: [
      {
        input: 'num1 = "123", num2 = "456"',
        output: '"56088"',
        explanation: '123 * 456 = 56088.'
      },
      {
        input: 'num1 = "0", num2 = "5234"',
        output: '"0"',
        explanation: 'Multiplying by 0 gives 0.'
      }
    ],
    approaches: [
      {
        name: '1. Column-Wise Schoolbook Multiplication',
        type: 'Optimal Approach',
        title: 'Position Mapping num1[i] * num2[j] to [i+j, i+j+1]',
        tag: 'OPTIMAL',
        intuition: 'The product of digits at index i and j will be placed at indices i+j and i+j+1 in a result array of size n1 + n2.',
        algorithmSteps: [
          '1. If either number is "0", return "0".',
          '2. Allocate vector<int> res(n1 + n2, 0).',
          '3. For i from n1-1 down to 0, j from n2-1 down to 0: multiply (num1[i] - \'0\') * (num2[j] - \'0\'), add to res[i+j+1], carry to res[i+j].',
          '4. Convert array to string, skipping leading zeroes.'
        ],
        timeComplexity: 'O(N * M) — where N = |num1|, M = |num2|.',
        spaceComplexity: 'O(N + M) — Result array.',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    string multiply(string num1, string num2) {
        if (num1 == "0" || num2 == "0") return "0";
        int n1 = num1.size(), n2 = num2.size();
        vector<int> res(n1 + n2, 0);
        for (int i = n1 - 1; i >= 0; i--) {
            for (int j = n2 - 1; j >= 0; j--) {
                int mul = (num1[i] - '0') * (num2[j] - '0');
                int sum = mul + res[i + j + 1];
                res[i + j + 1] = sum % 10;
                res[i + j] += sum / 10;
            }
        }
        string s = "";
        for (int num : res) {
            if (!(s.empty() && num == 0)) s.push_back(num + '0');
        }
        return s.empty() ? "0" : s;
    }
};

int main() {
    Solution sol;
    cout << sol.multiply("123", "456") << "\\n"; // 56088
    return 0;
}`,
          java: `public class Solution {
    public static String multiply(String num1, String num2) {
        if (num1.equals("0") || num2.equals("0")) return "0";
        int n1 = num1.length(), n2 = num2.length();
        int[] res = new int[n1 + n2];
        for (int i = n1 - 1; i >= 0; i--) {
            for (int j = n2 - 1; j >= 0; j--) {
                int mul = (num1.charAt(i) - '0') * (num2.charAt(j) - '0');
                int sum = mul + res[i + j + 1];
                res[i + j + 1] = sum % 10;
                res[i + j] += sum / 10;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int val : res) {
            if (!(sb.length() == 0 && val == 0)) sb.append(val);
        }
        return sb.length() == 0 ? "0" : sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(multiply("123", "456")); // 56088
    }
}`,
          python: `class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"
        n1, n2 = len(num1), len(num2)
        res = [0] * (n1 + n2)
        for i in range(n1 - 1, -1, -1):
            for j in range(n2 - 1, -1, -1):
                mul = int(num1[i]) * int(num2[j])
                sm = mul + res[i + j + 1]
                res[i + j + 1] = sm % 10
                res[i + j] += sm // 10
        s = "".join(map(str, res)).lstrip("0")
        return s if s else "0"

if __name__ == "__main__":
    sol = Solution()
    print(sol.multiply("123", "456")) # 56088`,
          typescript: `function multiply(num1: string, num2: string): string {
    if (num1 === "0" || num2 === "0") return "0";
    const n1 = num1.length, n2 = num2.length;
    const res = new Array(n1 + n2).fill(0);
    for (let i = n1 - 1; i >= 0; i--) {
        for (let j = n2 - 1; j >= 0; j--) {
            const mul = (num1.charCodeAt(i) - 48) * (num2.charCodeAt(j) - 48);
            const sum = mul + res[i + j + 1];
            res[i + j + 1] = sum % 10;
            res[i + j] += Math.floor(sum / 10);
        }
    }
    let s = res.join('').replace(/^0+/, '');
    return s.length === 0 ? "0" : s;
}

console.log(multiply("123", "456")); // 56088`
        }
      }
    ]
  },

  20087: {
    id: 20087,
    name: 'Given a Number, Find Next Smallest Palindrome Larger than It',
    statement: 'Given a number represented as a string num, find the smallest palindrome number strictly greater than num.',
    examples: [
      {
        input: 'num = "1234"',
        output: '"1331"',
        explanation: 'Smallest palindrome strictly greater than 1234 is 1331.'
      },
      {
        input: 'num = "999"',
        output: '"1001"',
        explanation: 'Next palindrome after 999 is 1001.'
      }
    ],
    approaches: [
      {
        name: '1. Mirror Left Half with Mid Propagation',
        type: 'Optimal Approach',
        title: 'Center Reflection & Carry Propagation',
        tag: 'OPTIMAL',
        intuition: 'Copy left half to right half. If mirrored string is > original, it is the answer. Otherwise, add 1 to middle digit(s), propagate carry leftwards, and re-mirror.',
        algorithmSteps: [
          '1. If all digits are 9, return "1" + "0"*(n-1) + "1".',
          '2. Mirror left half onto right half.',
          '3. If mirrored > original, return mirrored.',
          '4. Else increment middle digit(s) with carry, mirror left onto right, return result.'
        ],
        timeComplexity: 'O(N) — Single linear scan.',
        spaceComplexity: 'O(N) — To store mirrored output.',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

class Solution {
public:
    string nextSmallestPalindrome(string num) {
        int n = num.size();
        bool all9 = true;
        for (char c : num) if (c != '9') { all9 = false; break; }
        if (all9) {
            string ans = "1";
            ans.append(n - 1, '0');
            ans += "1";
            return ans;
        }
        string pal = num;
        for (int i = 0; i < n / 2; i++) {
            pal[n - 1 - i] = pal[i];
        }
        if (pal > num) return pal;
        int carry = 1;
        int mid = (n - 1) / 2;
        int rMid = n / 2;
        for (int i = mid; i >= 0 && carry > 0; i--) {
            int val = (pal[i] - '0') + carry;
            pal[i] = (val % 10) + '0';
            carry = val / 10;
        }
        for (int i = 0; i < n / 2; i++) {
            pal[n - 1 - i] = pal[i];
        }
        return pal;
    }
};

int main() {
    Solution sol;
    cout << sol.nextSmallestPalindrome("1234") << "\\n"; // 1331
    cout << sol.nextSmallestPalindrome("999") << "\\n";  // 1001
    return 0;
}`,
          java: `public class Solution {
    public static String nextSmallestPalindrome(String num) {
        int n = num.length();
        boolean all9 = true;
        for (int i = 0; i < n; i++) if (num.charAt(i) != '9') { all9 = false; break; }
        if (all9) {
            StringBuilder sb = new StringBuilder("1");
            for (int i = 0; i < n - 1; i++) sb.append('0');
            sb.append('1');
            return sb.toString();
        }
        char[] pal = num.toCharArray();
        for (int i = 0; i < n / 2; i++) pal[n - 1 - i] = pal[i];
        if (new String(pal).compareTo(num) > 0) return new String(pal);
        int carry = 1;
        int mid = (n - 1) / 2;
        for (int i = mid; i >= 0 && carry > 0; i--) {
            int val = (pal[i] - '0') + carry;
            pal[i] = (char)((val % 10) + '0');
            carry = val / 10;
        }
        for (int i = 0; i < n / 2; i++) pal[n - 1 - i] = pal[i];
        return new String(pal);
    }

    public static void main(String[] args) {
        System.out.println(nextSmallestPalindrome("1234")); // 1331
        System.out.println(nextSmallestPalindrome("999"));  // 1001
    }
}`,
          python: `class Solution:
    def next_smallest_palindrome(self, num: str) -> str:
        n = len(num)
        if all(c == '9' for c in num):
            return "1" + "0" * (n - 1) + "1"
        pal = list(num)
        for i in range(n // 2):
            pal[n - 1 - i] = pal[i]
        if "".join(pal) > num:
            return "".join(pal)
        carry = 1
        mid = (n - 1) // 2
        for i in range(mid, -1, -1):
            val = int(pal[i]) + carry
            pal[i] = str(val % 10)
            carry = val // 10
            if carry == 0:
                break
        for i in range(n // 2):
            pal[n - 1 - i] = pal[i]
        return "".join(pal)

if __name__ == "__main__":
    sol = Solution()
    print(sol.next_smallest_palindrome("1234")) # 1331
    print(sol.next_smallest_palindrome("999"))  # 1001`,
          typescript: `function nextSmallestPalindrome(num: string): string {
    const n = num.length;
    if (num.split('').every(c => c === '9')) return "1" + "0".repeat(n - 1) + "1";
    const pal = num.split('');
    for (let i = 0; i < Math.floor(n / 2); i++) pal[n - 1 - i] = pal[i];
    if (pal.join('') > num) return pal.join('');
    let carry = 1;
    const mid = Math.floor((n - 1) / 2);
    for (let i = mid; i >= 0 && carry > 0; i--) {
        const val = (pal[i].charCodeAt(0) - 48) + carry;
        pal[i] = String(val % 10);
        carry = Math.floor(val / 10);
    }
    for (let i = 0; i < Math.floor(n / 2); i++) pal[n - 1 - i] = pal[i];
    return pal.join('');
}

console.log(nextSmallestPalindrome("1234")); // 1331
console.log(nextSmallestPalindrome("999"));  // 1001`
        }
      }
    ]
  },

  20088: {
    id: 20088,
    name: 'Lexicographic Rank of a String',
    statement: 'Given a string s of distinct characters, find its lexicographical rank among all permutations of its characters in dictionary order. Return the rank modulo 1000003.',
    examples: [
      {
        input: 's = "string"',
        output: '598',
        explanation: 'Alphabetical sorted permutations placed in order result in rank 598 for "string".'
      },
      {
        input: 's = "cba"',
        output: '6',
        explanation: 'Permutations: "abc"(1), "acb"(2), "bac"(3), "bca"(4), "cab"(5), "cba"(6).'
      }
    ],
    approaches: [
      {
        name: '1. Factorial Counting by Smaller Remaining Chars',
        type: 'Optimal Approach',
        title: 'Formula: countSmaller * (n - 1 - i)!',
        tag: 'OPTIMAL',
        intuition: 'For each character s[i], count how many characters to its right are strictly smaller. Each such character would generate (n - 1 - i)! smaller lexicographical words.',
        algorithmSteps: [
          '1. Initialize rank = 1, MOD = 1000003.',
          '2. Precompute factorials up to length n.',
          '3. For each index i: count smaller characters in s[i+1..n-1]; rank = (rank + countSmaller * fact[n - 1 - i]) % MOD.',
          '4. Return rank.'
        ],
        timeComplexity: 'O(N^2) (or O(N log N) with Fenwick tree).',
        spaceComplexity: 'O(N) — Factorial lookup table.',
        code: {
          cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Solution {
    const int MOD = 1000003;
public:
    int findRank(string s) {
        int n = s.length();
        vector<long long> fact(n + 1, 1);
        for (int i = 1; i <= n; i++) fact[i] = (fact[i - 1] * i) % MOD;
        long long rank = 1;
        for (int i = 0; i < n; i++) {
            int smaller = 0;
            for (int j = i + 1; j < n; j++) {
                if (s[j] < s[i]) smaller++;
            }
            rank = (rank + smaller * fact[n - 1 - i]) % MOD;
        }
        return rank;
    }
};

int main() {
    Solution sol;
    cout << sol.findRank("cba") << "\\n"; // 6
    cout << sol.findRank("string") << "\\n"; // 598
    return 0;
}`,
          java: `public class Solution {
    static final int MOD = 1000003;
    public static int findRank(String s) {
        int n = s.length();
        long[] fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = (fact[i - 1] * i) % MOD;
        long rank = 1;
        for (int i = 0; i < n; i++) {
            int smaller = 0;
            for (int j = i + 1; j < n; j++) {
                if (s.charAt(j) < s.charAt(i)) smaller++;
            }
            rank = (rank + smaller * fact[n - 1 - i]) % MOD;
        }
        return (int)rank;
    }

    public static void main(String[] args) {
        System.out.println(findRank("cba")); // 6
        System.out.println(findRank("string")); // 598
    }
}`,
          python: `class Solution:
    def find_rank(self, s: str) -> int:
        MOD = 1000003
        n = len(s)
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = (fact[i - 1] * i) % MOD
        rank = 1
        for i in range(n):
            smaller = sum(1 for j in range(i + 1, n) if s[j] < s[i])
            rank = (rank + smaller * fact[n - 1 - i]) % MOD
        return rank

if __name__ == "__main__":
    sol = Solution()
    print(sol.find_rank("cba"))    # 6
    print(sol.find_rank("string")) # 598`,
          typescript: `function findRank(s: string): number {
    const MOD = 1000003;
    const n = s.length;
    const fact: number[] = new Array(n + 1).fill(1);
    for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * i) % MOD;
    let rank = 1;
    for (let i = 0; i < n; i++) {
        let smaller = 0;
        for (let j = i + 1; j < n; j++) {
            if (s[j] < s[i]) smaller++;
        }
        rank = (rank + smaller * fact[n - 1 - i]) % MOD;
    }
    return rank;
}

console.log(findRank("cba")); // 6
console.log(findRank("string")); // 598`
        }
      }
    ]
  },

  20089: {
    id: 20089,
    name: 'Text Justification',
    statement: 'Given an array of strings words and a maximum width maxWidth, format the text such that each line has exactly maxWidth characters and is fully (left and right) justified. Pad extra spaces evenly between words. If the number of spaces does not divide evenly, assign extra spaces to the leftmost slots. For the last line, it should be left-justified with no extra spaces between words.',
    examples: [
      {
        input: 'words = ["This", "is", "an", "example", "of", "text", "justification."], maxWidth = 16',
        output: '["This    is    an", "example  of text", "justification.  "]',
        explanation: 'Each line is padded to exactly 16 characters with distributed spacing.'
      }
    ],
    approaches: [
      {
        name: '1. Greedy Line Packing & Space Distribution',
        type: 'Optimal Approach',
        title: 'Greedy Pack + Modular Space Placement',
        tag: 'OPTIMAL',
        intuition: 'Greedily collect as many words as fit on the current line. Distribute totalSpaces / (slots) base spaces and totalSpaces % (slots) extra spaces.',
        algorithmSteps: [
          '1. Find the maximal range of words [i, j) that fits within maxWidth.',
          '2. If single word or last line: left-justify words separated by single space and pad remaining spaces to right.',
          '3. Otherwise: distribute spaces evenly across word gaps.',
          '4. Repeat until all words are formatted.'
        ],
        timeComplexity: 'O(N * maxWidth) — Linear scan formatting lines.',
        spaceComplexity: 'O(maxWidth) — Line buffers.',
        code: {
          cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Solution {
public:
    vector<string> fullJustify(vector<string>& words, int maxWidth) {
        vector<string> res;
        int n = words.size(), i = 0;
        while (i < n) {
            int j = i, len = 0;
            while (j < n && len + (int)words[j].size() + (j - i) <= maxWidth) {
                len += words[j].size();
                j++;
            }
            string line = "";
            int gaps = j - i - 1;
            if (j == n || gaps == 0) {
                for (int k = i; k < j; k++) {
                    line += words[k];
                    if (k < j - 1) line += " ";
                }
                while ((int)line.size() < maxWidth) line += " ";
            } else {
                int spaces = (maxWidth - len) / gaps;
                int extra = (maxWidth - len) % gaps;
                for (int k = i; k < j; k++) {
                    line += words[k];
                    if (k < j - 1) {
                        line.append(spaces + (k - i < extra ? 1 : 0), ' ');
                    }
                }
            }
            res.push_back(line);
            i = j;
        }
        return res;
    }
};

int main() {
    Solution sol;
    vector<string> words = {"This", "is", "an", "example", "of", "text", "justification."};
    auto res = sol.fullJustify(words, 16);
    for (const auto& l : res) cout << "\"" << l << "\"\\n";
    return 0;
}`,
          java: `import java.util.*;

public class Solution {
    public static List<String> fullJustify(String[] words, int maxWidth) {
        List<String> res = new ArrayList<>();
        int n = words.length, i = 0;
        while (i < n) {
            int j = i, len = 0;
            while (j < n && len + words[j].length() + (j - i) <= maxWidth) {
                len += words[j].length();
                j++;
            }
            StringBuilder sb = new StringBuilder();
            int gaps = j - i - 1;
            if (j == n || gaps == 0) {
                for (int k = i; k < j; k++) {
                    sb.append(words[k]);
                    if (k < j - 1) sb.append(" ");
                }
                while (sb.length() < maxWidth) sb.append(" ");
            } else {
                int spaces = (maxWidth - len) / gaps;
                int extra = (maxWidth - len) % gaps;
                for (int k = i; k < j; k++) {
                    sb.append(words[k]);
                    if (k < j - 1) {
                        int add = spaces + (k - i < extra ? 1 : 0);
                        for (int s = 0; s < add; s++) sb.append(" ");
                    }
                }
            }
            res.add(sb.toString());
            i = j;
        }
        return res;
    }

    public static void main(String[] args) {
        String[] words = {"This", "is", "an", "example", "of", "text", "justification."};
        System.out.println(fullJustify(words, 16));
    }
}`,
          python: `class Solution:
    def full_justify(self, words: list[str], max_width: int) -> list[str]:
        res, cur, num_of_letters = [], [], 0
        for w in words:
            if len(w) + len(cur) + num_of_letters > max_width:
                for i in range(max_width - num_of_letters):
                    cur[i % (len(cur) - 1 or 1)] += ' '
                res.append(''.join(cur))
                cur, num_of_letters = [], 0
            cur.append(w)
            num_of_letters += len(w)
        return res + [' '.join(cur).ljust(max_width)]

if __name__ == "__main__":
    sol = Solution()
    words = ["This", "is", "an", "example", "of", "text", "justification."]
    print(sol.full_justify(words, 16))`,
          typescript: `function fullJustify(words: string[], maxWidth: number): string[] {
    const res: string[] = [];
    let cur: string[] = [];
    let numLetters = 0;
    for (const w of words) {
        if (w.length + cur.length + numLetters > maxWidth) {
            const gaps = cur.length - 1;
            if (gaps === 0) {
                res.push(cur[0] + ' '.repeat(maxWidth - numLetters));
            } else {
                const totalSpaces = maxWidth - numLetters;
                const base = Math.floor(totalSpaces / gaps);
                const extra = totalSpaces % gaps;
                let line = "";
                for (let i = 0; i < cur.length; i++) {
                    line += cur[i];
                    if (i < gaps) {
                        line += ' '.repeat(base + (i < extra ? 1 : 0));
                    }
                }
                res.push(line);
            }
            cur = [];
            numLetters = 0;
        }
        cur.push(w);
        numLetters += w.length;
    }
    const lastLine = cur.join(' ');
    res.push(lastLine + ' '.repeat(maxWidth - lastLine.length));
    return res;
}

console.log(fullJustify(["This", "is", "an", "example", "of", "text", "justification."], 16));`
        }
      }
    ]
  }
};
