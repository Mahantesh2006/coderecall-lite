import { StriverProblemData } from '../striverSolutionsLibrary';

export const BASICS_SOLUTIONS: Record<string, StriverProblemData> = {
  // ── Step 1.1: Things to Know in C++/Java/Python ──
  'input-output': {
    step: 'Step 1.1',
    statement: 'Learn how standard input and output work in programming languages (C++, Java, Python, JavaScript). Read user inputs and print formatted outputs to standard console.',
    examples: [
      { input: 'Input: 42 "Hello Striver"', output: 'Output: Number: 42, Text: Hello Striver', explanation: 'Read integer and string from standard input stream.' }
    ],
    constraints: ['Standard competitive programming I/O conventions.'],
    optimalSolution: {
      title: 'Fast Standard I/O',
      intuition: 'In competitive programming and technical interviews, efficient input/output operations prevent Time Limit Exceeded (TLE) on large inputs.',
      steps: [
        '1. In C++, use `cin.tie(NULL)` and `ios_base::sync_with_stdio(false)` to decouple standard streams.',
        '2. In Java, use `BufferedReader` and `StringTokenizer` instead of `Scanner` for fast input processing.',
        '3. In Python, use `sys.stdin.read` or `sys.stdin.readline` for high-throughput stream ingestion.',
        '4. In JS/TS, use `readline` or `fs.readFileSync(0, "utf-8")`.'
      ],
      timeComplexity: 'O(1) per I/O token',
      spaceComplexity: 'O(1) buffer space',
      code: {
        cpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    
    int x;
    string s;
    if (cin >> x >> s) {
        cout << "Number: " << x << ", Text: " << s << "\\n";
    }
    return 0;
}`,
        java: `import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;
import java.util.StringTokenizer;

public class Solution {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line != null) {
            StringTokenizer st = new StringTokenizer(line);
            int x = Integer.parseInt(st.nextToken());
            String s = st.nextToken();
            System.out.println("Number: " + x + ", Text: " + s);
        }
    }
}`,
        python: `import sys

def main():
    input_data = sys.stdin.read().split()
    if len(input_data) >= 2:
        x = int(input_data[0])
        s = input_data[1]
        print(f"Number: {x}, Text: {s}")

if __name__ == "__main__":
    main()`,
        typescript: `import * as readline from 'readline';

function readInput(): void {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.on('line', (line: string) => {
        const parts = line.trim().split(/\\s+/);
        if (parts.length >= 2) {
            console.log(\`Number: \${parts[0]}, Text: \${parts[1]}\`);
        }
        rl.close();
    });
}`
      }
    }
  },

  'cpp-basics': {
    step: 'Step 1.1',
    statement: 'Master core fundamental language primitives including data types (int, long long, float, double, char, string), variables, type casting, and standard library namespaces.',
    examples: [
      { input: 'Data types: int a = 10, double d = 3.14, char c = \'A\'', output: 'Memory footprints: int (4B), double (8B), char (1B)' }
    ],
    constraints: ['Platform-dependent word sizes: 32-bit vs 64-bit architectures.'],
    optimalSolution: {
      title: 'Type Safety and Numeric Limits',
      intuition: 'Always choose data types according to domain bounds (e.g. use 64-bit `long long` in C++ / `long` in Java to prevent arithmetic overflow when sums exceed 2*10^9).',
      steps: [
        '1. Use 32-bit signed integers for values up to 2*10^9.',
        '2. Use 64-bit integers for product/sum accumulations up to 9*10^18.',
        '3. Use precise floating point (double) when decimal accuracy is critical.'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `#include <iostream>
#include <climits>
using namespace std;

int main() {
    int maxInt = INT_MAX; // 2^31 - 1
    long long largeVal = 1LL * maxInt * 2; // Prevents integer overflow
    cout << "Int: " << maxInt << ", 64-bit: " << largeVal << "\\n";
    return 0;
}`,
        java: `public class Solution {
    public static void main(String[] args) {
        int maxInt = Integer.MAX_VALUE;
        long largeVal = (long) maxInt * 2;
        System.out.println("Int: " + maxInt + ", 64-bit: " + largeVal);
    }
}`,
        python: `def check_types():
    max_int = 2**31 - 1
    large_val = max_int * 2  # Python automatically manages arbitrary precision integers
    print(f"Int: {max_int}, 64-bit: {large_val}")`,
        typescript: `function checkTypes(): void {
    const maxInt = Number.MAX_SAFE_INTEGER; // 2^53 - 1
    const bigIntVal = BigInt(maxInt) * 2n;
    console.log(\`Max Safe Int: \${maxInt}, BigInt: \${bigIntVal}\`);
}`
      }
    }
  },

  'if-elseif': {
    step: 'Step 1.1',
    statement: 'Given a student’s marks, determine their grade based on grading tiers: >=90: Grade A, 80-89: Grade B, 70-79: Grade C, 60-69: Grade D, <60: Grade F.',
    examples: [
      { input: 'marks = 85', output: 'Grade B', explanation: '85 lies in the range [80, 89], so Grade B.' },
      { input: 'marks = 92', output: 'Grade A', explanation: '92 is >= 90, so Grade A.' }
    ],
    constraints: ['0 <= marks <= 100'],
    optimalSolution: {
      title: 'Conditional Branching',
      intuition: 'Evaluate conditions in top-down descending order to avoid redundant range boundary checks in each branch.',
      steps: [
        '1. If marks >= 90 return "Grade A"',
        '2. Else if marks >= 80 return "Grade B"',
        '3. Else if marks >= 70 return "Grade C"',
        '4. Else if marks >= 60 return "Grade D"',
        '5. Else return "Grade F"'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `string getGrade(int marks) {
    if (marks >= 90) return "Grade A";
    else if (marks >= 80) return "Grade B";
    else if (marks >= 70) return "Grade C";
    else if (marks >= 60) return "Grade D";
    else return "Grade F";
}`,
        java: `public class Solution {
    public static String getGrade(int marks) {
        if (marks >= 90) return "Grade A";
        else if (marks >= 80) return "Grade B";
        else if (marks >= 70) return "Grade C";
        else if (marks >= 60) return "Grade D";
        else return "Grade F";
    }
}`,
        python: `def get_grade(marks: int) -> str:
    if marks >= 90:
        return "Grade A"
    elif marks >= 80:
        return "Grade B"
    elif marks >= 70:
        return "Grade C"
    elif marks >= 60:
        return "Grade D"
    return "Grade F"`,
        typescript: `function getGrade(marks: number): string {
    if (marks >= 90) return "Grade A";
    if (marks >= 80) return "Grade B";
    if (marks >= 70) return "Grade C";
    if (marks >= 60) return "Grade D";
    return "Grade F";
}`
      }
    }
  },

  'switch-case': {
    step: 'Step 1.1',
    statement: 'Given an integer `day` (1 to 7), print the corresponding day of the week (1: Monday, 2: Tuesday, ..., 7: Sunday). Return "Invalid" for numbers outside [1, 7].',
    examples: [
      { input: 'day = 3', output: 'Wednesday', explanation: '3 corresponds to Wednesday.' },
      { input: 'day = 8', output: 'Invalid', explanation: 'Out of range 1-7.' }
    ],
    constraints: ['1 <= day <= 10'],
    optimalSolution: {
      title: 'Switch Statement / Jump Table',
      intuition: 'Switch statements allow constant time O(1) jump-table branching across discrete integer case values.',
      steps: [
        '1. Match day with case values 1 through 7.',
        '2. Provide break / direct returns for each case.',
        '3. Handle default case for out-of-range inputs.'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `string getDayOfWeek(int day) {
    switch (day) {
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        case 7: return "Sunday";
        default: return "Invalid";
    }
}`,
        java: `public class Solution {
    public static String getDayOfWeek(int day) {
        switch (day) {
            case 1: return "Monday";
            case 2: return "Tuesday";
            case 3: return "Wednesday";
            case 4: return "Thursday";
            case 5: return "Friday";
            case 6: return "Saturday";
            case 7: return "Sunday";
            default: return "Invalid";
        }
    }
}`,
        python: `def get_day_of_week(day: int) -> str:
    days = {
        1: "Monday", 2: "Tuesday", 3: "Wednesday",
        4: "Thursday", 5: "Friday", 6: "Saturday", 7: "Sunday"
    }
    return days.get(day, "Invalid")`,
        typescript: `function getDayOfWeek(day: number): string {
    switch (day) {
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        case 7: return "Sunday";
        default: return "Invalid";
    }
}`
      }
    }
  },

  'what-are-arrays-strings': {
    step: 'Step 1.1',
    statement: 'Understand the fundamental memory model of arrays (contiguous sequential memory addresses) and strings (null-terminated char arrays or immutable heap objects).',
    examples: [
      { input: 'Array: [10, 20, 30], String: "hello"', output: 'Access arr[1] = 20, s[0] = "h" in O(1) time.' }
    ],
    constraints: ['Array elements occupy consecutive memory slots: Address(arr[i]) = Base + (i * elementSize).'],
    optimalSolution: {
      title: 'Contiguous Memory & Random Access',
      intuition: 'Because arrays store elements in contiguous blocks, any element arr[i] is accessible in O(1) time through pointer arithmetic without traversing previous elements.',
      steps: [
        '1. Arrays offer O(1) index-based read/write access.',
        '2. Insertion and deletion at arbitrary positions require O(N) element shifting.',
        '3. Strings in Java/Python are immutable (new allocation on modification), whereas in C++ std::string is mutable.'
      ],
      timeComplexity: 'O(1) Access | O(N) Search/Insert/Delete',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<int> arr = {10, 20, 30, 40};
    string s = "takeUforward";
    
    // O(1) random access
    cout << "arr[2] = " << arr[2] << "\\n";
    cout << "s[4] = " << s[4] << "\\n";
    return 0;
}`,
        java: `public class Solution {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40};
        String s = "takeUforward";
        
        System.out.println("arr[2] = " + arr[2]);
        System.out.println("s.charAt(4) = " + s.charAt(4));
    }
}`,
        python: `def demonstrate_arrays_strings():
    arr = [10, 20, 30, 40]
    s = "takeUforward"
    print(f"arr[2] = {arr[2]}")
    print(f"s[4] = {s[4]}")`,
        typescript: `function demonstrateArrays(): void {
    const arr: number[] = [10, 20, 30, 40];
    const s: string = "takeUforward";
    console.log(\`arr[2] = \${arr[2]}\`);
    console.log(\`s[4] = \${s[4]}\`);
}`
      }
    }
  },

  'for-loops': {
    step: 'Step 1.1',
    statement: 'Given an integer `n`, compute the sum of the first `n` natural numbers and print the sequence using a `for` loop.',
    examples: [
      { input: 'n = 5', output: 'Sum = 15', explanation: '1 + 2 + 3 + 4 + 5 = 15' }
    ],
    constraints: ['1 <= n <= 10^5'],
    optimalSolution: {
      title: 'Deterministic Loop Iteration',
      intuition: 'Use a counter-controlled loop to iterate through a predetermined range [1, n]. Note: Formula (n * (n + 1)) / 2 computes sum in O(1), but loop demonstrates iterative accumulation.',
      steps: [
        '1. Initialize sum = 0.',
        '2. For i from 1 up to n: sum += i.',
        '3. Return sum.'
      ],
      timeComplexity: 'O(N) Iterative | O(1) Mathematical',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `long long sumFirstN(int n) {
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}`,
        java: `public class Solution {
    public static long sumFirstN(int n) {
        long total = 0;
        for (int i = 1; i <= n; i++) {
            total += i;
        }
        return total;
    }
}`,
        python: `def sum_first_n(n: int) -> int:
    total = 0
    for i in range(1, n + 1):
        total += i
    return total`,
        typescript: `function sumFirstN(n: number): number {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}`
      }
    }
  },

  'while-loops': {
    step: 'Step 1.1',
    statement: 'Given an integer `n`, reverse its digits and calculate the sum of its digits using a `while` loop.',
    examples: [
      { input: 'n = 1234', output: 'Reverse = 4321, Digit Sum = 10', explanation: '1+2+3+4 = 10' }
    ],
    constraints: ['0 <= n <= 10^9'],
    optimalSolution: {
      title: 'Digit Extraction via Modulo & Division',
      intuition: 'Extract the last digit using `n % 10`, process it, and shrink `n` by integer division `n /= 10` until `n == 0`.',
      steps: [
        '1. Initialize rev = 0, sum = 0.',
        '2. While n > 0:',
        '   a. digit = n % 10',
        '   b. rev = rev * 10 + digit',
        '   c. sum += digit',
        '   d. n = n / 10',
        '3. Return {rev, sum}.'
      ],
      timeComplexity: 'O(log10 N) — number of digits',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `pair<long long, int> processDigits(int n) {
    long long rev = 0;
    int sum = 0;
    while (n > 0) {
        int digit = n % 10;
        rev = rev * 10 + digit;
        sum += digit;
        n /= 10;
    }
    return {rev, sum};
}`,
        java: `public class Solution {
    public static int[] processDigits(int n) {
        int rev = 0;
        int sum = 0;
        while (n > 0) {
            int digit = n % 10;
            rev = rev * 10 + digit;
            sum += digit;
            n /= 10;
        }
        return new int[]{rev, sum};
    }
}`,
        python: `def process_digits(n: int) -> tuple[int, int]:
    rev, digit_sum = 0, 0
    while n > 0:
        digit = n % 10
        rev = rev * 10 + digit
        digit_sum += digit
        n //= 10
    return rev, digit_sum`,
        typescript: `function processDigits(n: number): { rev: number; sum: number } {
    let rev = 0;
    let sum = 0;
    while (n > 0) {
        const digit = n % 10;
        rev = rev * 10 + digit;
        sum += digit;
        n = Math.floor(n / 10);
    }
    return { rev, sum };
}`
      }
    }
  },

  'functions-pass-by-reference-and-value': {
    step: 'Step 1.1',
    statement: 'Understand the difference between Pass by Value (creates an independent copy) and Pass by Reference (passes memory reference allowing caller state mutation).',
    examples: [
      { input: 'Pass by value: swap(a, b) does not change originals in caller. Pass by reference: swap(&a, &b) alters original caller values.', output: 'Original a and b swapped in caller scope.' }
    ],
    constraints: ['Primitive values vs Object references across languages.'],
    optimalSolution: {
      title: 'Memory Reference vs Value Semantics',
      intuition: 'In C++, `&` allows direct reference passing. In Java/Python/JS, primitives are passed by value, whereas objects and arrays pass object reference by value (allowing internal state mutation).',
      steps: [
        '1. Pass by value copies the variable into the function frame.',
        '2. Pass by reference modifies the original variable directly.',
        '3. For large vectors/objects, pass `const vector<int>&` in C++ to avoid expensive O(N) deep copies.'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `#include <iostream>
using namespace std;

// Pass by reference using &
void swapByRef(int &a, int &b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 5, y = 10;
    swapByRef(x, y);
    cout << "x = " << x << ", y = " << y << "\\n"; // Output: x=10, y=5
    return 0;
}`,
        java: `public class Solution {
    // In Java, array elements mutate caller state
    public static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,
        python: `def swap_list_elements(arr: list[int], i: int, j: int) -> None:
    # Mutates the caller list in-place
    arr[i], arr[j] = arr[j], arr[i]`,
        typescript: `function swapArrayElements(arr: number[], i: number, j: number): void {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}`
      }
    }
  },

  'time-and-space-complexity': {
    step: 'Step 1.1',
    statement: 'Learn Asymptotic Analysis (Big-O, Big-Omega, Big-Theta notation), master time complexity calculations (O(1), O(log N), O(N), O(N log N), O(N^2), O(2^N)), and space complexity (auxiliary memory vs total memory).',
    examples: [
      { input: 'Loop 1 to N inside Loop 1 to N', output: 'Time Complexity: O(N^2)', explanation: 'N iterations * N iterations = N^2 operations.' },
      { input: 'Binary search halving space', output: 'Time Complexity: O(log N)', explanation: 'Dividing problem size by 2 at each step gives log2(N) steps.' }
    ],
    constraints: ['Rule of thumb: In competitive platforms, 10^8 operations take ~1.0 second.'],
    optimalSolution: {
      title: 'Asymptotic Complexity Analysis',
      intuition: 'Analyze the worst-case dominant term as input size N grows towards infinity. Discard lower-order terms and constant coefficients.',
      steps: [
        '1. O(1): Constant time (hash table lookup, math formulas).',
        '2. O(log N): Logarithmic time (binary search, balanced BST operations).',
        '3. O(N): Linear time (single pass through array).',
        '4. O(N log N): Linearithmic time (Merge Sort, Quick Sort average, Heap Sort).',
        '5. O(N^2): Quadratic time (nested double loops, bubble sort).',
        '6. O(2^N) / O(N!): Exponential / Factorial (subsets, permutations, brute force search).'
      ],
      timeComplexity: 'O(1) Evaluation',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `// Reference guide for Time Complexity Limits (1 second CPU):
// N <= 10^8: O(N) or O(log N)
// N <= 10^6: O(N log N)
// N <= 10^4: O(N^2)
// N <= 500:  O(N^3)
// N <= 20:   O(2^N)
// N <= 11:   O(N!)`,
        java: `// Reference guide for 1-second benchmark limits:
// 10^8 operations per second is the golden rule for Online Judges.`,
        python: `# In Python, aim for ~10^7 operations per second due to interpreter overhead.`,
        typescript: `// In V8/Node.js, JIT compilation handles ~5*10^7 operations per second.`
      }
    }
  },

  // ── Step 1.2: Pattern Printing (Patterns 1 to 22) ──
  'pattern-1': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a square pattern of `N x N` stars (*).',
    examples: [
      { input: 'N = 4', output: '****\n****\n****\n****', explanation: '4 rows and 4 columns of *.' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Nested Loops for Grid',
      intuition: 'Run an outer loop for N rows and an inner loop for N columns, printing * at each coordinate.',
      steps: [
        '1. Loop i from 0 to N-1 (rows).',
        '2. Loop j from 0 to N-1 (columns) and print "*".',
        '3. Print newline after inner loop.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern1(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << "*";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern1(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern1(n: int) -> None:
    for i in range(n):
        print("*" * n)`,
        typescript: `function pattern1(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log("*".repeat(n));
    }
}`
      }
    }
  },

  'pattern-2': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a right-angled triangle pattern of `N` rows where row `i` contains `i` stars.',
    examples: [
      { input: 'N = 4', output: '*\n**\n***\n****', explanation: 'Row 1 has 1 star, Row 4 has 4 stars.' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Right-Angled Triangle',
      intuition: 'The number of stars in row i (1-indexed) is exactly i.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. Loop j from 1 to i and print "*".',
        '3. Print newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern2(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern2(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern2(n: int) -> None:
    for i in range(1, n + 1):
        print("*" * i)`,
        typescript: `function pattern2(n: number): void {
    for (let i = 1; i <= n; i++) {
        console.log("*".repeat(i));
    }
}`
      }
    }
  },

  'pattern-3': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a right-angled triangle with numbers `1` to `i` in row `i`.',
    examples: [
      { input: 'N = 4', output: '1\n1 2\n1 2 3\n1 2 3 4' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Numbered Triangle',
      intuition: 'In row i, iterate j from 1 to i and print j.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. Loop j from 1 to i and print j.',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern3(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << j << " ";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern3(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print(j + " ");
            System.out.println();
        }
    }
}`,
        python: `def pattern3(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(str(j) for j in range(1, i + 1)))`,
        typescript: `function pattern3(n: number): void {
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 1; j <= i; j++) row.push(j);
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-4': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a right-angled triangle where row `i` repeats the number `i`, `i` times.',
    examples: [
      { input: 'N = 4', output: '1\n2 2\n3 3 3\n4 4 4 4' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Repeated Row Number Triangle',
      intuition: 'In row i, print the value i repeatedly i times.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. Loop j from 1 to i and print i.',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern4(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << i << " ";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern4(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print(i + " ");
            System.out.println();
        }
    }
}`,
        python: `def pattern4(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join([str(i)] * i))`,
        typescript: `function pattern4(n: number): void {
    for (let i = 1; i <= n; i++) {
        console.log(Array(i).fill(i).join(" "));
    }
}`
      }
    }
  },

  'pattern-5': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an inverted right-angled star triangle of `N` rows.',
    examples: [
      { input: 'N = 4', output: '****\n***\n**\n*' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Inverted Triangle',
      intuition: 'Row i (from 0 to N-1) contains N - i stars.',
      steps: [
        '1. Loop i from 0 to N-1.',
        '2. Loop j from 0 to N - i - 1 and print "*".',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern5(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern5(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern5(n: int) -> None:
    for i in range(n):
        print("*" * (n - i))`,
        typescript: `function pattern5(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log("*".repeat(n - i));
    }
}`
      }
    }
  },

  'pattern-6': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an inverted numbered triangle with numbers from `1` to `N - i + 1`.',
    examples: [
      { input: 'N = 4', output: '1 2 3 4\n1 2 3\n1 2\n1' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Inverted Numbered Triangle',
      intuition: 'In row i (1 to N), print numbers from 1 to N - i + 1.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. Loop j from 1 to N - i + 1 and print j.',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern6(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i + 1; j++) cout << j << " ";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern6(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n - i + 1; j++) System.out.print(j + " ");
            System.out.println();
        }
    }
}`,
        python: `def pattern6(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(str(j) for j in range(1, n - i + 2)))`,
        typescript: `function pattern6(n: number): void {
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 1; j <= n - i + 1; j++) row.push(j);
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-7': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an equilateral star pyramid of height `N`.',
    examples: [
      { input: 'N = 4', output: '   *   \n  ***  \n ***** \n*******' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Star Pyramid',
      intuition: 'In row i (0-indexed), there are (N - i - 1) leading spaces, (2 * i + 1) stars, and (N - i - 1) trailing spaces.',
      steps: [
        '1. Loop i from 0 to N-1.',
        '2. Print N - i - 1 spaces.',
        '3. Print 2 * i + 1 stars.',
        '4. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern7(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        for (int j = 0; j < 2 * i + 1; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern7(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i - 1; j++) System.out.print(" ");
            for (int j = 0; j < 2 * i + 1; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern7(n: int) -> None:
    for i in range(n):
        print(" " * (n - i - 1) + "*" * (2 * i + 1))`,
        typescript: `function pattern7(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log(" ".repeat(n - i - 1) + "*".repeat(2 * i + 1));
    }
}`
      }
    }
  },

  'pattern-8': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an inverted star pyramid of height `N`.',
    examples: [
      { input: 'N = 4', output: '*******\n ***** \n  ***  \n   *   ' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Inverted Star Pyramid',
      intuition: 'In row i (0 to N-1), print i leading spaces followed by 2 * (N - i) - 1 stars.',
      steps: [
        '1. Loop i from 0 to N-1.',
        '2. Print i spaces.',
        '3. Print 2 * (N - i) - 1 stars.',
        '4. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern8(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) cout << " ";
        for (int j = 0; j < 2 * (n - i) - 1; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern8(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) System.out.print(" ");
            for (int j = 0; j < 2 * (n - i) - 1; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern8(n: int) -> None:
    for i in range(n):
        print(" " * i + "*" * (2 * (n - i) - 1))`,
        typescript: `function pattern8(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log(" ".repeat(i) + "*".repeat(2 * (n - i) - 1));
    }
}`
      }
    }
  },

  'pattern-9': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a diamond star pattern combining an erect pyramid (Pattern 7) and an inverted pyramid (Pattern 8).',
    examples: [
      { input: 'N = 4', output: '   *   \n  ***  \n ***** \n*******\n*******\n ***** \n  ***  \n   *   ' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Diamond Pattern',
      intuition: 'Combine upright pyramid of N rows with inverted pyramid of N rows.',
      steps: [
        '1. Print pattern 7 (upright pyramid of size N).',
        '2. Print pattern 8 (inverted pyramid of size N).'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern9(int n) {
    // Upper half
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        for (int j = 0; j < 2 * i + 1; j++) cout << "*";
        cout << "\\n";
    }
    // Lower half
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) cout << " ";
        for (int j = 0; j < 2 * (n - i) - 1; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern9(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i - 1; j++) System.out.print(" ");
            for (int j = 0; j < 2 * i + 1; j++) System.out.print("*");
            System.out.println();
        }
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) System.out.print(" ");
            for (int j = 0; j < 2 * (n - i) - 1; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern9(n: int) -> None:
    for i in range(n):
        print(" " * (n - i - 1) + "*" * (2 * i + 1))
    for i in range(n):
        print(" " * i + "*" * (2 * (n - i) - 1))`,
        typescript: `function pattern9(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log(" ".repeat(n - i - 1) + "*".repeat(2 * i + 1));
    }
    for (let i = 0; i < n; i++) {
        console.log(" ".repeat(i) + "*".repeat(2 * (n - i) - 1));
    }
}`
      }
    }
  },

  'pattern-10': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a half-diamond star pattern of `2*N - 1` rows.',
    examples: [
      { input: 'N = 4', output: '*\n**\n***\n****\n***\n**\n*' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Half Diamond',
      intuition: 'Total rows = 2*N - 1. For row i (1 to 2*N - 1), number of stars is i if i <= N else 2*N - i.',
      steps: [
        '1. Loop i from 1 to 2*N - 1.',
        '2. stars = (i <= N) ? i : (2*N - i).',
        '3. Print stars number of "*".'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern10(int n) {
    for (int i = 1; i <= 2 * n - 1; i++) {
        int stars = (i <= n) ? i : (2 * n - i);
        for (int j = 1; j <= stars; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern10(int n) {
        for (int i = 1; i <= 2 * n - 1; i++) {
            int stars = (i <= n) ? i : (2 * n - i);
            for (int j = 1; j <= stars; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern10(n: int) -> None:
    for i in range(1, 2 * n):
        stars = i if i <= n else (2 * n - i)
        print("*" * stars)`,
        typescript: `function pattern10(n: number): void {
    for (let i = 1; i <= 2 * n - 1; i++) {
        const stars = i <= n ? i : 2 * n - i;
        console.log("*".repeat(stars));
    }
}`
      }
    }
  },

  'pattern-11': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a binary right-angled triangle where alternating values 1 and 0 start each row.',
    examples: [
      { input: 'N = 4', output: '1\n0 1\n1 0 1\n0 1 0 1' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Alternating Binary Triangle',
      intuition: 'Value at (i, j) is 1 if (i + j) is even, and 0 if (i + j) is odd.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. Loop j from 1 to i.',
        '3. Print ((i + j) % 2 == 0) ? 1 : 0.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern11(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << ((i + j) % 2 == 0 ? 1 : 0) << " ";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern11(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(((i + j) % 2 == 0 ? 1 : 0) + " ");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern11(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(str(1 if (i + j) % 2 == 0 else 0) for j in range(1, i + 1)))`,
        typescript: `function pattern11(n: number): void {
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 1; j <= i; j++) row.push((i + j) % 2 === 0 ? 1 : 0);
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-12': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print the number crown pattern with increasing numbers, spaces, and decreasing numbers.',
    examples: [
      { input: 'N = 4', output: '1      1\n12    21\n123  321\n12344321' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Number Crown',
      intuition: 'In row i (1 to N): numbers 1..i, followed by 2*(N-i) spaces, followed by numbers i..1.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. Print 1..i.',
        '3. Print 2 * (N - i) spaces.',
        '4. Print i..1.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern12(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << j;
        for (int j = 1; j <= 2 * (n - i); j++) cout << " ";
        for (int j = i; j >= 1; j--) cout << j;
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern12(int n) {
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) System.out.print(j);
            for (int j = 1; j <= 2 * (n - i); j++) System.out.print(" ");
            for (int j = i; j >= 1; j--) System.out.print(j);
            System.out.println();
        }
    }
}`,
        python: `def pattern12(n: int) -> None:
    for i in range(1, n + 1):
        left = "".join(str(j) for j in range(1, i + 1))
        spaces = " " * (2 * (n - i))
        right = "".join(str(j) for j in range(i, 0, -1))
        print(left + spaces + right)`,
        typescript: `function pattern12(n: number): void {
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) row += j;
        row += " ".repeat(2 * (n - i));
        for (let j = i; j >= 1; j--) row += j;
        console.log(row);
    }
}`
      }
    }
  },

  'pattern-13': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a continuous increasing number triangle starting from 1.',
    examples: [
      { input: 'N = 4', output: '1\n2 3\n4 5 6\n7 8 9 10' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Floyd\'s Triangle Pattern',
      intuition: 'Maintain a running counter starting from 1. In row i, print and increment counter i times.',
      steps: [
        '1. Initialize num = 1.',
        '2. Loop i from 1 to N.',
        '3. Loop j from 1 to i: print num++, then space.',
        '4. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern13(int n) {
    int num = 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << num++ << " ";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern13(int n) {
        int num = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print((num++) + " ");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern13(n: int) -> None:
    num = 1
    for i in range(1, n + 1):
        row = []
        for _ in range(i):
            row.append(str(num))
            num += 1
        print(" ".join(row))`,
        typescript: `function pattern13(n: number): void {
    let num = 1;
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 1; j <= i; j++) row.push(num++);
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-14': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an alphabet triangle with letters `A` to `A + i - 1` in row `i`.',
    examples: [
      { input: 'N = 4', output: 'A\nA B\nA B C\nA B C D' }
    ],
    constraints: ['1 <= N <= 26'],
    optimalSolution: {
      title: 'Alphabet Triangle',
      intuition: 'In row i, iterate char ch from \'A\' to \'A\' + i - 1.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. For ch from \'A\' to \'A\' + i - 1: print ch.',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern14(int n) {
    for (int i = 1; i <= n; i++) {
        for (char ch = 'A'; ch < 'A' + i; ch++) cout << ch << " ";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern14(int n) {
        for (int i = 1; i <= n; i++) {
            for (char ch = 'A'; ch < 'A' + i; ch++) System.out.print(ch + " ");
            System.out.println();
        }
    }
}`,
        python: `def pattern14(n: int) -> None:
    for i in range(1, n + 1):
        print(" ".join(chr(ord('A') + j) for j in range(i)))`,
        typescript: `function pattern14(n: number): void {
    for (let i = 1; i <= n; i++) {
        const row = [];
        for (let j = 0; j < i; j++) row.push(String.fromCharCode(65 + j));
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-15': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an inverted alphabet triangle from `A` to `A + N - i`.',
    examples: [
      { input: 'N = 4', output: 'A B C D\nA B C\nA B\nA' }
    ],
    constraints: ['1 <= N <= 26'],
    optimalSolution: {
      title: 'Inverted Alphabet Triangle',
      intuition: 'In row i (0 to N-1), print characters from \'A\' to \'A\' + N - i - 1.',
      steps: [
        '1. Loop i from 0 to N-1.',
        '2. For ch from \'A\' to \'A\' + N - i - 1: print ch.',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern15(int n) {
    for (int i = 0; i < n; i++) {
        for (char ch = 'A'; ch < 'A' + (n - i); ch++) cout << ch << " ";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern15(int n) {
        for (int i = 0; i < n; i++) {
            for (char ch = 'A'; ch < 'A' + (n - i); ch++) System.out.print(ch + " ");
            System.out.println();
        }
    }
}`,
        python: `def pattern15(n: int) -> None:
    for i in range(n):
        print(" ".join(chr(ord('A') + j) for j in range(n - i)))`,
        typescript: `function pattern15(n: number): void {
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n - i; j++) row.push(String.fromCharCode(65 + j));
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-16': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an alphabet triangle where row `i` contains repeated character `chr(\'A\' + i - 1)`.',
    examples: [
      { input: 'N = 4', output: 'A\nB B\nC C C\nD D D D' }
    ],
    constraints: ['1 <= N <= 26'],
    optimalSolution: {
      title: 'Repeated Alphabet Triangle',
      intuition: 'In row i (1 to N), print character chr(\'A\' + i - 1) repeated i times.',
      steps: [
        '1. Loop i from 1 to N.',
        '2. ch = \'A\' + i - 1.',
        '3. Print ch repeated i times.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern16(int n) {
    for (int i = 1; i <= n; i++) {
        char ch = 'A' + i - 1;
        for (int j = 1; j <= i; j++) cout << ch << " ";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern16(int n) {
        for (int i = 1; i <= n; i++) {
            char ch = (char) ('A' + i - 1);
            for (int j = 1; j <= i; j++) System.out.print(ch + " ");
            System.out.println();
        }
    }
}`,
        python: `def pattern16(n: int) -> None:
    for i in range(1, n + 1):
        ch = chr(ord('A') + i - 1)
        print(" ".join([ch] * i))`,
        typescript: `function pattern16(n: number): void {
    for (let i = 1; i <= n; i++) {
        const ch = String.fromCharCode(65 + i - 1);
        console.log(Array(i).fill(ch).join(" "));
    }
}`
      }
    }
  },

  'pattern-17': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print an alphabet pyramid where characters increase to the peak and then decrease symmetrically.',
    examples: [
      { input: 'N = 4', output: '   A   \n  ABA  \n ABCBA \nABCDCBA' }
    ],
    constraints: ['1 <= N <= 26'],
    optimalSolution: {
      title: 'Symmetric Alphabet Pyramid',
      intuition: 'In row i (0 to N-1), print N - i - 1 spaces, increase chars from \'A\' to \'A\' + i, and decrease back down to \'A\'.',
      steps: [
        '1. Print N - i - 1 spaces.',
        '2. Loop j from 0 to 2*i: ch increases until midpoint i, then decreases.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern17(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        char ch = 'A';
        int breakpoint = i;
        for (int j = 1; j <= 2 * i + 1; j++) {
            cout << ch;
            if (j <= breakpoint) ch++;
            else ch--;
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern17(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i - 1; j++) System.out.print(" ");
            char ch = 'A';
            int breakpoint = i;
            for (int j = 1; j <= 2 * i + 1; j++) {
                System.out.print(ch);
                if (j <= breakpoint) ch++;
                else ch--;
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern17(n: int) -> None:
    for i in range(n):
        spaces = " " * (n - i - 1)
        left = "".join(chr(ord('A') + j) for j in range(i + 1))
        right = "".join(chr(ord('A') + j) for j in range(i - 1, -1, -1))
        print(spaces + left + right)`,
        typescript: `function pattern17(n: number): void {
    for (let i = 0; i < n; i++) {
        let spaces = " ".repeat(n - i - 1);
        let left = "";
        for (let j = 0; j <= i; j++) left += String.fromCharCode(65 + j);
        let right = "";
        for (let j = i - 1; j >= 0; j--) right += String.fromCharCode(65 + j);
        console.log(spaces + left + right);
    }
}`
      }
    }
  },

  'pattern-18': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a decreasing letter triangle starting from character `chr(\'A\' + N - 1)` down to `A`.',
    examples: [
      { input: 'N = 4', output: 'D\nC D\nB C D\nA B C D' }
    ],
    constraints: ['1 <= N <= 26'],
    optimalSolution: {
      title: 'Decreasing Letter Triangle',
      intuition: 'In row i (0 to N-1), start at char \'A\' + N - 1 - i and iterate up to \'A\' + N - 1.',
      steps: [
        '1. Loop i from 0 to N-1.',
        '2. For ch from \'A\' + N - 1 - i to \'A\' + N - 1: print ch.',
        '3. Output newline.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern18(int n) {
    for (int i = 0; i < n; i++) {
        for (char ch = 'A' + n - 1 - i; ch <= 'A' + n - 1; ch++) {
            cout << ch << " ";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern18(int n) {
        for (int i = 0; i < n; i++) {
            for (char ch = (char) ('A' + n - 1 - i); ch <= 'A' + n - 1; ch++) {
                System.out.print(ch + " ");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern18(n: int) -> None:
    for i in range(n):
        print(" ".join(chr(ord('A') + n - 1 - i + j) for j in range(i + 1)))`,
        typescript: `function pattern18(n: number): void {
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j <= i; j++) row.push(String.fromCharCode(65 + n - 1 - i + j));
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  'pattern-19': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a symmetric butterfly / hollow diamond star pattern.',
    examples: [
      { input: 'N = 4', output: '********\n***  ***\n**    **\n*      *\n*      *\n**    **\n***  ***\n********' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Symmetric Hollow Diamond / Butterfly',
      intuition: 'Upper half: (N-i) stars, 2*i spaces, (N-i) stars. Lower half: (i+1) stars, 2*(N-1-i) spaces, (i+1) stars.',
      steps: [
        '1. Upper half: i from 0 to N-1.',
        '2. Lower half: i from 0 to N-1.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern19(int n) {
    // Top half
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i; j++) cout << "*";
        for (int j = 0; j < 2 * i; j++) cout << " ";
        for (int j = 0; j < n - i; j++) cout << "*";
        cout << "\\n";
    }
    // Bottom half
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) cout << "*";
        for (int j = 0; j < 2 * (n - 1 - i); j++) cout << " ";
        for (int j = 0; j <= i; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern19(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i; j++) System.out.print("*");
            for (int j = 0; j < 2 * i; j++) System.out.print(" ");
            for (int j = 0; j < n - i; j++) System.out.print("*");
            System.out.println();
        }
        for (int i = 0; i < n; i++) {
            for (int j = 0; j <= i; j++) System.out.print("*");
            for (int j = 0; j < 2 * (n - 1 - i); j++) System.out.print(" ");
            for (int j = 0; j <= i; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern19(n: int) -> None:
    for i in range(n):
        print("*" * (n - i) + " " * (2 * i) + "*" * (n - i))
    for i in range(n):
        print("*" * (i + 1) + " " * (2 * (n - 1 - i)) + "*" * (i + 1))`,
        typescript: `function pattern19(n: number): void {
    for (let i = 0; i < n; i++) {
        console.log("*".repeat(n - i) + " ".repeat(2 * i) + "*".repeat(n - i));
    }
    for (let i = 0; i < n; i++) {
        console.log("*".repeat(i + 1) + " ".repeat(2 * (n - 1 - i)) + "*".repeat(i + 1));
    }
}`
      }
    }
  },

  'pattern-20': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a butterfly star pattern of `2*N - 1` rows.',
    examples: [
      { input: 'N = 4', output: '*      *\n**    **\n***  ***\n********\n***  ***\n**    **\n*      *' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Butterfly Pattern',
      intuition: 'Total rows = 2*N - 1. For row i (1 to 2*N - 1): stars = (i <= N) ? i : 2*N - i, spaces = 2 * (N - stars).',
      steps: [
        '1. Loop i from 1 to 2*N - 1.',
        '2. stars = (i <= N) ? i : (2*N - i).',
        '3. spaces = 2 * (N - stars).',
        '4. Print stars, spaces, stars.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern20(int n) {
    for (int i = 1; i <= 2 * n - 1; i++) {
        int stars = (i <= n) ? i : (2 * n - i);
        int spaces = 2 * (n - stars);
        for (int j = 1; j <= stars; j++) cout << "*";
        for (int j = 1; j <= spaces; j++) cout << " ";
        for (int j = 1; j <= stars; j++) cout << "*";
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern20(int n) {
        for (int i = 1; i <= 2 * n - 1; i++) {
            int stars = (i <= n) ? i : (2 * n - i);
            int spaces = 2 * (n - stars);
            for (int j = 1; j <= stars; j++) System.out.print("*");
            for (int j = 1; j <= spaces; j++) System.out.print(" ");
            for (int j = 1; j <= stars; j++) System.out.print("*");
            System.out.println();
        }
    }
}`,
        python: `def pattern20(n: int) -> None:
    for i in range(1, 2 * n):
        stars = i if i <= n else (2 * n - i)
        spaces = 2 * (n - stars)
        print("*" * stars + " " * spaces + "*" * stars)`,
        typescript: `function pattern20(n: number): void {
    for (let i = 1; i <= 2 * n - 1; i++) {
        const stars = i <= n ? i : 2 * n - i;
        const spaces = 2 * (n - stars);
        console.log("*".repeat(stars) + " ".repeat(spaces) + "*".repeat(stars));
    }
}`
      }
    }
  },

  'pattern-21': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a hollow square border pattern of size `N x N`.',
    examples: [
      { input: 'N = 4', output: '****\n*  *\n*  *\n****' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Hollow Square Border',
      intuition: 'Print \'*\' if current cell is on the perimeter (i == 0 || i == N-1 || j == 0 || j == N-1), else print space.',
      steps: [
        '1. Loop i from 0 to N-1 (rows).',
        '2. Loop j from 0 to N-1 (cols).',
        '3. If boundary cell, print \'*\', else \' \'.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern21(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) cout << "*";
            else cout << " ";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern21(int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i == 0 || i == n - 1 || j == 0 || j == n - 1) System.out.print("*");
                else System.out.print(" ");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern21(n: int) -> None:
    for i in range(n):
        if i == 0 or i == n - 1:
            print("*" * n)
        else:
            print("*" + " " * (n - 2) + "*")`,
        typescript: `function pattern21(n: number): void {
    for (let i = 0; i < n; i++) {
        if (i === 0 || i === n - 1) console.log("*".repeat(n));
        else console.log("*" + " ".repeat(n - 2) + "*");
    }
}`
      }
    }
  },

  'pattern-22': {
    step: 'Step 1.2',
    statement: 'Given an integer `N`, print a concentric number matrix of size `(2*N - 1) x (2*N - 1)` where outer border is `N` and center is `1`.',
    examples: [
      { input: 'N = 3', output: '3 3 3 3 3\n3 2 2 2 3\n3 2 1 2 3\n3 2 2 2 3\n3 3 3 3 3' }
    ],
    constraints: ['1 <= N <= 100'],
    optimalSolution: {
      title: 'Concentric Number Box Pattern',
      intuition: 'The value at cell (i, j) in a (2N-1) grid equals N minus the minimum distance to any of the 4 borders (top, bottom, left, right): `N - min({i, j, 2N-2-i, 2N-2-j})`.',
      steps: [
        '1. Grid size = 2 * N - 1.',
        '2. Loop i from 0 to 2*N - 2.',
        '3. Loop j from 0 to 2*N - 2.',
        '4. minDist = min(min(i, j), min(2*N - 2 - i, 2*N - 2 - j)).',
        '5. Print N - minDist.'
      ],
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `void pattern22(int n) {
    int size = 2 * n - 1;
    for (int i = 0; i < size; i++) {
        for (int j = 0; j < size; j++) {
            int top = i, left = j;
            int bottom = size - 1 - i, right = size - 1 - j;
            int dist = min(min(top, bottom), min(left, right));
            cout << (n - dist) << " ";
        }
        cout << "\\n";
    }
}`,
        java: `public class Solution {
    public static void pattern22(int n) {
        int size = 2 * n - 1;
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {
                int top = i, left = j;
                int bottom = size - 1 - i, right = size - 1 - j;
                int dist = Math.min(Math.min(top, bottom), Math.min(left, right));
                System.out.print((n - dist) + " ");
            }
            System.out.println();
        }
    }
}`,
        python: `def pattern22(n: int) -> None:
    size = 2 * n - 1
    for i in range(size):
        row = []
        for j in range(size):
            dist = min(i, j, size - 1 - i, size - 1 - j)
            row.append(str(n - dist))
        print(" ".join(row))`,
        typescript: `function pattern22(n: number): void {
    const size = 2 * n - 1;
    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            const dist = Math.min(i, j, size - 1 - i, size - 1 - j);
            row.push(n - dist);
        }
        console.log(row.join(" "));
    }
}`
      }
    }
  },

  // ── Step 1.3: C++ STL / Java Collections ──
  'c-stl-tutorial-most-frequent-used-stl-containers': {
    step: 'Step 1.3',
    statement: 'Comprehensive reference for C++ Standard Template Library (STL) containers: `vector`, `pair`, `list`, `deque`, `stack`, `queue`, `priority_queue`, `set`, `multiset`, `unordered_set`, `map`, `unordered_map`, and STL algorithms (`sort`, `lower_bound`, `upper_bound`, `next_permutation`, `__builtin_popcount`).',
    examples: [
      { input: 'Containers & Algorithms', output: 'O(1) / O(log N) operations with standardized syntax' }
    ],
    constraints: ['Core standard competitive programming library toolset.'],
    optimalSolution: {
      title: 'C++ STL Master Guide',
      intuition: 'Leveraging STL containers and algorithms drastically reduces implementation time and bugs.',
      steps: [
        '1. vector: Dynamic array with O(1) amortized push_back and O(1) random access.',
        '2. priority_queue: Max-heap by default; use `greater<int>` for min-heap. O(log N) push/pop.',
        '3. unordered_map / unordered_set: Hash tables with O(1) average lookup.',
        '4. set / map: Red-Black self-balancing BST with O(log N) operations and sorted iteration.',
        '5. sort(v.begin(), v.end()): Introsort (QuickSort + HeapSort + InsertionSort) in O(N log N).'
      ],
      timeComplexity: 'Container-dependent (O(1) to O(log N))',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `#include <iostream>
#include <vector>
#include <queue>
#include <set>
#include <unordered_map>
#include <algorithm>
using namespace std;

void stlDemo() {
    // 1. Vector
    vector<int> v = {3, 1, 4, 1, 5};
    sort(v.begin(), v.end()); // 1, 1, 3, 4, 5

    // 2. Min-Heap
    priority_queue<int, vector<int>, greater<int>> minHeap;
    minHeap.push(10); minHeap.push(5); // minHeap.top() == 5

    // 3. Unordered Map (Hash Table)
    unordered_map<string, int> freq;
    freq["striver"] = 100;

    // 4. Binary Search Helpers
    auto lb = lower_bound(v.begin(), v.end(), 3); // First element >= 3
}`,
        java: `// Equivalent Java Collections Guide:
// ArrayList, PriorityQueue, HashMap, HashSet, TreeMap, TreeSet, Collections.sort()`,
        python: `# Equivalent Python Standard Library:
# list, heapq, dict, set, collections.deque, collections.Counter, bisect.bisect_left`,
        typescript: `// Equivalent TypeScript / JS Standard Library:
// Array, Map, Set, custom PriorityQueue, Array.prototype.sort()`
      }
    }
  },

  'java-collections': {
    step: 'Step 1.3',
    statement: 'Comprehensive reference for Java Collections Framework: `ArrayList`, `LinkedList`, `ArrayDeque`, `Stack`, `PriorityQueue`, `HashSet`, `LinkedHashSet`, `TreeSet`, `HashMap`, `TreeMap`, and `Collections` utility methods.',
    examples: [
      { input: 'Java Collection Framework', output: 'Iterable interfaces, type-safe Generics, comparator lambda sorting.' }
    ],
    constraints: ['Java Collections Framework interfaces.'],
    optimalSolution: {
      title: 'Java Collections Framework Master Guide',
      intuition: 'Mastering the Collections Framework hierarchy (List, Queue, Set, Map) enables clean, object-oriented, efficient DSA implementations.',
      steps: [
        '1. List: ArrayList (resizing array) vs LinkedList (doubly linked).',
        '2. Queue / Deque: ArrayDeque for fast LIFO stack and FIFO queue.',
        '3. Set: HashSet (O(1)), TreeSet (O(log N) NavigableSet).',
        '4. Map: HashMap (O(1) buckets), TreeMap (O(log N) Red-Black tree).',
        '5. Sorting: Collections.sort(list, (a, b) -> Integer.compare(a, b)).'
      ],
      timeComplexity: 'O(1) to O(log N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `// C++ STL equivalent: vector, deque, priority_queue, unordered_map, map`,
        java: `import java.util.*;

public class CollectionsDemo {
    public static void main(String[] args) {
        // List
        List<Integer> list = new ArrayList<>(Arrays.asList(5, 2, 8, 1));
        Collections.sort(list); // O(N log N) TimSort

        // Min-Heap
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        minHeap.offer(10); minHeap.offer(3); // minHeap.peek() == 3

        // Map
        Map<String, Integer> map = new HashMap<>();
        map.put("takeUforward", 1);
    }
}`,
        python: `# Python equivalent: list, heapq, dict, set`,
        typescript: `// TypeScript equivalent: Array, Map, Set`
      }
    }
  },

  // ── Step 1.4: Basic Maths ──
  'count-digits-in-a-number': {
    step: 'Step 1.4',
    statement: 'Given an integer `N`, return the count of digits in `N`.',
    examples: [
      { input: 'N = 7789', output: '4', explanation: '7789 has 4 digits.' },
      { input: 'N = 1000', output: '4', explanation: '1000 has 4 digits.' }
    ],
    constraints: ['0 <= N <= 10^9'],
    bruteForce: {
      intuition: 'Continuously divide N by 10 in a loop and increment count until N becomes 0.',
      steps: ['1. count = 0.', '2. while n > 0: count++, n /= 10.', '3. Return count.'],
      timeComplexity: 'O(log10 N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) { count++; n /= 10; }
    return count;
}`,
        java: `public class Solution {
    public static int countDigits(int n) {
        if (n == 0) return 1;
        int count = 0;
        while (n > 0) { count++; n /= 10; }
        return count;
    }
}`,
        python: `def count_digits(n: int) -> int:
    if n == 0:
        return 1
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count`,
        typescript: `function countDigits(n: number): number {
    if (n === 0) return 1;
    let count = 0;
    while (n > 0) { count++; n = Math.floor(n / 10); }
    return count;
}`
      }
    },
    optimalSolution: {
      title: 'Mathematical Logarithm',
      intuition: 'The number of digits in base 10 is equal to `floor(log10(N)) + 1`.',
      steps: [
        '1. If N == 0 return 1.',
        '2. Return (int)(log10(N)) + 1.'
      ],
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int countDigits(int n) {
    if (n == 0) return 1;
    return (int)(log10(n)) + 1;
}`,
        java: `public class Solution {
    public static int countDigits(int n) {
        if (n == 0) return 1;
        return (int)(Math.log10(n)) + 1;
    }
}`,
        python: `import math

def count_digits(n: int) -> int:
    if n == 0:
        return 1
    return int(math.log10(n)) + 1`,
        typescript: `function countDigits(n: number): number {
    if (n === 0) return 1;
    return Math.floor(Math.log10(n)) + 1;
}`
      }
    }
  },

  'reverse-digits-of-a-number': {
    step: 'Step 1.4',
    statement: 'Given a signed 32-bit integer `x`, return `x` with its digits reversed. If reversing `x` causes the value to go outside the signed 32-bit integer range `[-2^31, 2^31 - 1]`, return 0.',
    examples: [
      { input: 'x = 123', output: '321' },
      { input: 'x = -123', output: '-321' },
      { input: 'x = 120', output: '21' }
    ],
    constraints: ['-2^31 <= x <= 2^31 - 1'],
    optimalSolution: {
      title: 'Modulo Digit Extraction with Overflow Detection',
      intuition: 'Extract digits using `x % 10` and accumulate into `rev = rev * 10 + digit`. Check for 32-bit integer overflow before multiplying by 10.',
      steps: [
        '1. Initialize rev = 0.',
        '2. While x != 0:',
        '   a. pop = x % 10, x /= 10.',
        '   b. If rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7) return 0.',
        '   c. If rev < INT_MIN / 10 || (rev == INT_MIN / 10 && pop < -8) return 0.',
        '   d. rev = rev * 10 + pop.',
        '3. Return rev.'
      ],
      timeComplexity: 'O(log10 |X|)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int reverse(int x) {
        int rev = 0;
        while (x != 0) {
            int pop = x % 10;
            x /= 10;
            if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7)) return 0;
            if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && pop < -8)) return 0;
            rev = rev * 10 + pop;
        }
        return rev;
    }
};`,
        java: `class Solution {
    public int reverse(int x) {
        int rev = 0;
        while (x != 0) {
            int pop = x % 10;
            x /= 10;
            if (rev > Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 && pop > 7)) return 0;
            if (rev < Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 && pop < -8)) return 0;
            rev = rev * 10 + pop;
        }
        return rev;
    }
}`,
        python: `class Solution:
    def reverse(self, x: int) -> int:
        sign = -1 if x < 0 else 1
        x = abs(x)
        rev = 0
        while x != 0:
            pop = x % 10
            x //= 10
            rev = rev * 10 + pop
        rev *= sign
        if rev < -2**31 or rev > 2**31 - 1:
            return 0
        return rev`,
        typescript: `function reverse(x: number): number {
    const isNeg = x < 0;
    let n = Math.abs(x);
    let rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    const result = isNeg ? -rev : rev;
    if (result < -Math.pow(2, 31) || result > Math.pow(2, 31) - 1) return 0;
    return result;
}`
      }
    }
  },

  'check-if-a-number-is-palindrome-or-not': {
    step: 'Step 1.4',
    statement: 'Given an integer `x`, return `true` if `x` is a palindrome (reads same backwards and forwards), and `false` otherwise.',
    examples: [
      { input: 'x = 121', output: 'true', explanation: '121 reads 121 backwards.' },
      { input: 'x = -121', output: 'false', explanation: 'Reads 121- from right to left.' }
    ],
    constraints: ['-2^31 <= x <= 2^31 - 1'],
    optimalSolution: {
      title: 'Revert Half of the Number',
      intuition: 'Negative numbers and numbers ending in 0 (except 0 itself) cannot be palindromes. Reverse only the second half of the number to avoid 32-bit overflow.',
      steps: [
        '1. If x < 0 or (x % 10 == 0 && x != 0) return false.',
        '2. Initialize revertedNumber = 0.',
        '3. While x > revertedNumber: revertedNumber = revertedNumber * 10 + x % 10, x /= 10.',
        '4. Return x == revertedNumber || x == revertedNumber / 10 (for odd number of digits).'
      ],
      timeComplexity: 'O(log10 N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool isPalindrome(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        int revertedNumber = 0;
        while (x > revertedNumber) {
            revertedNumber = revertedNumber * 10 + (x % 10);
            x /= 10;
        }
        return x == revertedNumber || x == revertedNumber / 10;
    }
};`,
        java: `class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        int revertedNumber = 0;
        while (x > revertedNumber) {
            revertedNumber = revertedNumber * 10 + (x % 10);
            x /= 10;
        }
        return x == revertedNumber || x == revertedNumber / 10;
    }
}`,
        python: `class Solution:
    def isPalindrome(self, x: int) -> bool:
        if x < 0 or (x % 10 == 0 and x != 0):
            return False
        reverted = 0
        while x > reverted:
            reverted = reverted * 10 + (x % 10)
            x //= 10
        return x == reverted or x == reverted // 10`,
        typescript: `function isPalindrome(x: number): boolean {
    if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
    let reverted = 0;
    while (x > reverted) {
        reverted = reverted * 10 + (x % 10);
        x = Math.floor(x / 10);
    }
    return x === reverted || x === Math.floor(reverted / 10);
}`
      }
    }
  },

  'find-gcd-of-two-numbers': {
    step: 'Step 1.4',
    statement: 'Given two integers `a` and `b`, find their Greatest Common Divisor (GCD / HCF).',
    examples: [
      { input: 'a = 20, b = 15', output: '5', explanation: 'Factors of 20: 1, 2, 4, 5, 10, 20. Factors of 15: 1, 3, 5, 15. Common max = 5.' },
      { input: 'a = 13, b = 7', output: '1', explanation: 'Prime numbers, coprime.' }
    ],
    constraints: ['1 <= a, b <= 10^9'],
    optimalSolution: {
      title: 'Euclidean Algorithm by Modulo',
      intuition: '`gcd(a, b) = gcd(b, a % b)` until `b == 0`. The remainder operation rapidly reduces the numbers in logarithmic steps.',
      steps: [
        '1. While b > 0: a, b = b, a % b.',
        '2. Return a.'
      ],
      timeComplexity: 'O(log(min(a, b)))',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}`,
        java: `public class Solution {
    public static int gcd(int a, int b) {
        while (b != 0) {
            int rem = a % b;
            a = b;
            b = rem;
        }
        return a;
    }
}`,
        python: `def gcd(a: int, b: int) -> int:
    while b != 0:
        a, b = b, a % b
    return a`,
        typescript: `function gcd(a: number, b: number): number {
    while (b !== 0) {
        const rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}`
      }
    }
  },

  'check-if-a-number-is-armstrong-number-or-not': {
    step: 'Step 1.4',
    statement: 'Given an integer `N`, determine if it is an Armstrong number (an Armstrong number of `k` digits is an integer such that the sum of its digits raised to power `k` equals the number itself).',
    examples: [
      { input: 'N = 153', output: 'true', explanation: '3 digits: 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.' },
      { input: 'N = 371', output: 'true', explanation: '3^3 + 7^3 + 1^3 = 27 + 343 + 1 = 371.' }
    ],
    constraints: ['1 <= N <= 10^9'],
    optimalSolution: {
      title: 'Digit Extraction & Power Summation',
      intuition: 'Count the number of digits `k`, extract each digit, compute `digit^k`, and sum them up.',
      steps: [
        '1. k = (int)(log10(N)) + 1.',
        '2. temp = N, sum = 0.',
        '3. While temp > 0: digit = temp % 10, sum += pow(digit, k), temp /= 10.',
        '4. Return sum == N.'
      ],
      timeComplexity: 'O(log10 N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `bool isArmstrong(int n) {
    int k = to_string(n).length();
    int temp = n;
    long long sum = 0;
    while (temp > 0) {
        int d = temp % 10;
        sum += round(pow(d, k));
        temp /= 10;
    }
    return sum == n;
}`,
        java: `public class Solution {
    public static boolean isArmstrong(int n) {
        int k = String.valueOf(n).length();
        int temp = n;
        long sum = 0;
        while (temp > 0) {
            int d = temp % 10;
            sum += Math.pow(d, k);
            temp /= 10;
        }
        return sum == n;
    }
}`,
        python: `def is_armstrong(n: int) -> bool:
    s = str(n)
    k = len(s)
    return sum(int(d)**k for d in s) == n`,
        typescript: `function isArmstrong(n: number): boolean {
    const s = n.toString();
    const k = s.length;
    let sum = 0;
    let temp = n;
    while (temp > 0) {
        const d = temp % 10;
        sum += Math.pow(d, k);
        temp = Math.floor(temp / 10);
    }
    return sum === n;
}`
      }
    }
  },

  'print-all-divisors-of-a-given-number': {
    step: 'Step 1.4',
    statement: 'Given an integer `N`, find and return all divisors of `N` in sorted order.',
    examples: [
      { input: 'N = 36', output: '[1, 2, 3, 4, 6, 9, 12, 18, 36]', explanation: 'All numbers that divide 36 evenly.' }
    ],
    constraints: ['1 <= N <= 10^9'],
    optimalSolution: {
      title: 'Square Root Divisor Pairs',
      intuition: 'Divisors appear in pairs `(i, N / i)`. By iterating only up to `sqrt(N)`, both `i` and `N / i` can be collected in O(sqrt(N)) time.',
      steps: [
        '1. Loop i from 1 to sqrt(N).',
        '2. If N % i == 0:',
        '   a. Add i to divisors.',
        '   b. If (N / i != i) add N / i to divisors.',
        '3. Sort and return divisors list.'
      ],
      timeComplexity: 'O(sqrt(N) + D log D) where D is divisor count',
      spaceComplexity: 'O(D)',
      code: {
        cpp: `vector<int> getDivisors(int n) {
    vector<int> divisors;
    for (int i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            divisors.push_back(i);
            if (n / i != i) divisors.push_back(n / i);
        }
    }
    sort(divisors.begin(), divisors.end());
    return divisors;
}`,
        java: `import java.util.*;

public class Solution {
    public static List<Integer> getDivisors(int n) {
        List<Integer> divisors = new ArrayList<>();
        for (int i = 1; i * i <= n; i++) {
            if (n % i == 0) {
                divisors.add(i);
                if (n / i != i) divisors.add(n / i);
            }
        }
        Collections.sort(divisors);
        return divisors;
    }
}`,
        python: `def get_divisors(n: int) -> list[int]:
    divisors = []
    for i in range(1, int(n**0.5) + 1):
        if n % i == 0:
            divisors.append(i)
            if n // i != i:
                divisors.append(n // i)
    divisors.sort()
    return divisors`,
        typescript: `function getDivisors(n: number): number[] {
    const divisors: number[] = [];
    for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) {
            divisors.push(i);
            if (Math.floor(n / i) !== i) divisors.push(Math.floor(n / i));
        }
    }
    divisors.sort((a, b) => a - b);
    return divisors;
}`
      }
    }
  },

  'check-for-prime-number': {
    step: 'Step 1.4',
    statement: 'Given an integer `N`, check whether it is a prime number (has exactly 2 distinct factors: 1 and itself).',
    examples: [
      { input: 'N = 11', output: 'true', explanation: 'Factors are only 1 and 11.' },
      { input: 'N = 12', output: 'false', explanation: 'Divisible by 2, 3, 4, 6.' }
    ],
    constraints: ['1 <= N <= 10^9'],
    optimalSolution: {
      title: 'Square Root Primality Test',
      intuition: 'If N has a factor greater than `sqrt(N)`, its paired cofactor must be strictly less than `sqrt(N)`. Checking up to `sqrt(N)` is sufficient.',
      steps: [
        '1. If N <= 1 return false. If N == 2 or N == 3 return true.',
        '2. If N % 2 == 0 or N % 3 == 0 return false.',
        '3. For i from 5 up to sqrt(N) step by 6: if N % i == 0 || N % (i + 2) == 0 return false.',
        '4. Return true.'
      ],
      timeComplexity: 'O(sqrt(N))',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `bool isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}`,
        java: `public class Solution {
    public static boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (int i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }
}`,
        python: `def is_prime(n: int) -> bool:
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
    return True`,
        typescript: `function isPrime(n: number): boolean {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}`
      }
    }
  },

  // ── Step 1.5: Recursion Basics ──
  'understand-recursion-by-printing-something-n-times': {
    step: 'Step 1.5',
    statement: 'Print "takeUforward" `N` times using recursion without loops.',
    examples: [
      { input: 'N = 3', output: 'takeUforward\ntakeUforward\ntakeUforward' }
    ],
    constraints: ['1 <= N <= 10^4'],
    optimalSolution: {
      title: 'Head/Tail Recursion Base Case',
      intuition: 'Define base condition when counter equals N. At each call frame, perform print and recurse with count + 1.',
      steps: [
        '1. Base case: If count > N, return.',
        '2. Print "takeUforward".',
        '3. Recurse f(count + 1, N).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N) recursion call stack',
      code: {
        cpp: `void printNTimes(int count, int n) {
    if (count > n) return;
    cout << "takeUforward\\n";
    printNTimes(count + 1, n);
}`,
        java: `public class Solution {
    public static void printNTimes(int count, int n) {
        if (count > n) return;
        System.out.println("takeUforward");
        printNTimes(count + 1, n);
    }
}`,
        python: `def print_n_times(count: int, n: int) -> None:
    if count > n:
        return
    print("takeUforward")
    print_n_times(count + 1, n)`,
        typescript: `function printNTimes(count: number, n: number): void {
    if (count > n) return;
    console.log("takeUforward");
    printNTimes(count + 1, n);
}`
      }
    }
  },

  'print-1-to-n-using-recursion': {
    step: 'Step 1.5',
    statement: 'Print numbers from 1 to N using recursion (and by backtracking).',
    examples: [
      { input: 'N = 4', output: '1 2 3 4' }
    ],
    constraints: ['1 <= N <= 10^4'],
    optimalSolution: {
      title: 'Recursion with Backtracking',
      intuition: 'To print 1 to N using backtracking starting from N: recurse down to 1 first, then print upon unwinding the call stack.',
      steps: [
        '1. If i < 1 return.',
        '2. Recurse f(i - 1, n).',
        '3. Print i (prints during stack unwinding).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N) call stack',
      code: {
        cpp: `void print1ToN(int i) {
    if (i < 1) return;
    print1ToN(i - 1);
    cout << i << " ";
}`,
        java: `public class Solution {
    public static void print1ToN(int i) {
        if (i < 1) return;
        print1ToN(i - 1);
        System.out.print(i + " ");
    }
}`,
        python: `def print_1_to_n(i: int) -> None:
    if i < 1:
        return
    print_1_to_n(i - 1)
    print(i, end=" ")`,
        typescript: `function print1ToN(i: number): void {
    if (i < 1) return;
    print1ToN(i - 1);
    process.stdout.write(i + " ");
}`
      }
    }
  },

  'print-n-to-1-using-recursion': {
    step: 'Step 1.5',
    statement: 'Print numbers from N to 1 using recursion.',
    examples: [
      { input: 'N = 4', output: '4 3 2 1' }
    ],
    constraints: ['1 <= N <= 10^4'],
    optimalSolution: {
      title: 'Forward Recursive Print',
      intuition: 'Print i immediately, then call f(i - 1).',
      steps: [
        '1. If i < 1 return.',
        '2. Print i.',
        '3. Recurse f(i - 1).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `void printNTo1(int i) {
    if (i < 1) return;
    cout << i << " ";
    printNTo1(i - 1);
}`,
        java: `public class Solution {
    public static void printNTo1(int i) {
        if (i < 1) return;
        System.out.print(i + " ");
        printNTo1(i - 1);
    }
}`,
        python: `def print_n_to_1(i: int) -> None:
    if i < 1:
        return
    print(i, end=" ")
    print_n_to_1(i - 1)`,
        typescript: `function printNTo1(i: number): void {
    if (i < 1) return;
    process.stdout.write(i + " ");
    printNTo1(i - 1);
}`
      }
    }
  },

  'sum-of-first-n-natural-numbers': {
    step: 'Step 1.5',
    statement: 'Find the sum of the first N natural numbers using parameterized and functional recursion.',
    examples: [
      { input: 'N = 5', output: '15', explanation: '1 + 2 + 3 + 4 + 5 = 15' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: 'Functional Recursion',
      intuition: '`f(n) = n + f(n - 1)` with base case `f(0) = 0`.',
      steps: [
        '1. If n == 0 return 0.',
        '2. Return n + f(n - 1).'
      ],
      timeComplexity: 'O(N) Recursive | O(1) Math formula N*(N+1)/2',
      spaceComplexity: 'O(N) call stack',
      code: {
        cpp: `long long sumN(int n) {
    if (n == 0) return 0;
    return n + sumN(n - 1);
}`,
        java: `public class Solution {
    public static long sumN(int n) {
        if (n == 0) return 0;
        return n + sumN(n - 1);
    }
}`,
        python: `def sum_n(n: int) -> int:
    if n == 0:
        return 0
    return n + sum_n(n - 1)`,
        typescript: `function sumN(n: number): number {
    if (n === 0) return 0;
    return n + sumN(n - 1);
}`
      }
    }
  },

  'factorial-of-a-number': {
    step: 'Step 1.5',
    statement: 'Given a non-negative integer `N`, compute `N!` (N factorial) using recursion.',
    examples: [
      { input: 'N = 5', output: '120', explanation: '5 * 4 * 3 * 2 * 1 = 120' }
    ],
    constraints: ['0 <= N <= 20'],
    optimalSolution: {
      title: 'Factorial Recursion',
      intuition: '`N! = N * (N - 1)!` with base condition `0! = 1`.',
      steps: [
        '1. If n == 0 or n == 1 return 1.',
        '2. Return n * factorial(n - 1).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `long long factorial(int n) {
    if (n <= 1) return 1;
    return 1LL * n * factorial(n - 1);
}`,
        java: `public class Solution {
    public static long factorial(int n) {
        if (n <= 1) return 1;
        return (long) n * factorial(n - 1);
    }
}`,
        python: `def factorial(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial(n - 1)`,
        typescript: `function factorial(n: number): number {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}`
      }
    }
  },

  'reverse-a-given-array': {
    step: 'Step 1.5',
    statement: 'Reverse an array in-place using two-pointer recursion.',
    examples: [
      { input: 'arr = [1, 2, 3, 4, 5]', output: '[5, 4, 3, 2, 1]' }
    ],
    constraints: ['1 <= arr.length <= 10^5'],
    optimalSolution: {
      title: 'Recursive Two-Pointer Swap',
      intuition: 'Swap `arr[left]` with `arr[right]` and recurse on subsegment `(left + 1, right - 1)` until `left >= right`.',
      steps: [
        '1. Base case: If left >= right, return.',
        '2. Swap arr[left] and arr[right].',
        '3. Recurse reverseArray(arr, left + 1, right - 1).'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `void reverseArray(vector<int>& arr, int left, int right) {
    if (left >= right) return;
    swap(arr[left], arr[right]);
    reverseArray(arr, left + 1, right - 1);
}`,
        java: `public class Solution {
    public static void reverseArray(int[] arr, int left, int right) {
        if (left >= right) return;
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        reverseArray(arr, left + 1, right - 1);
    }
}`,
        python: `def reverse_array(arr: list[int], left: int, right: int) -> None:
    if left >= right:
        return
    arr[left], arr[right] = arr[right], arr[left]
    reverse_array(arr, left + 1, right - 1)`,
        typescript: `function reverseArray(arr: number[], left: number, right: number): void {
    if (left >= right) return;
    const temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    reverseArray(arr, left + 1, right - 1);
}`
      }
    }
  },

  'check-if-a-string-is-palindrome-or-not': {
    step: 'Step 1.5',
    statement: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
      { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' }
    ],
    constraints: ['1 <= s.length <= 2 * 10^5'],
    optimalSolution: {
      title: 'Two Pointers Skipping Non-Alphanumeric',
      intuition: 'Maintain left and right pointers. Skip non-alphanumeric characters and compare case-insensitively.',
      steps: [
        '1. Initialize left = 0, right = s.length() - 1.',
        '2. While left < right:',
        '   a. While left < right and !isalnum(s[left]): left++.',
        '   b. While left < right and !isalnum(s[right]): right--.',
        '   c. If tolower(s[left]) != tolower(s[right]) return false.',
        '   d. left++, right--.',
        '3. Return true.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        int left = 0, right = s.size() - 1;
        while (left < right) {
            while (left < right && !isalnum(s[left])) left++;
            while (left < right && !isalnum(s[right])) right--;
            if (tolower(s[left]) != tolower(s[right])) return false;
            left++;
            right--;
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) return false;
            left++;
            right--;
        }
        return true;
    }
}`,
        python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True`,
        typescript: `function isPalindrome(s: string): boolean {
    let left = 0, right = s.length - 1;
    while (left < right) {
        while (left < right && !/[a-zA-Z0-9]/.test(s[left])) left++;
        while (left < right && !/[a-zA-Z0-9]/.test(s[right])) right--;
        if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
        left++;
        right--;
    }
    return true;
}`
      }
    }
  },

  'fibonacci-number': {
    step: 'Step 1.5',
    statement: 'The Fibonacci numbers form a sequence where `F(0) = 0, F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)` for `n > 1`. Given `n`, calculate `F(n)`.',
    examples: [
      { input: 'n = 4', output: '3', explanation: 'F(4) = F(3) + F(2) = 2 + 1 = 3.' },
      { input: 'n = 2', output: '1', explanation: 'F(2) = F(1) + F(0) = 1 + 0 = 1.' }
    ],
    constraints: ['0 <= n <= 30'],
    bruteForce: {
      intuition: 'Plain recursive tree with two recursive calls f(n-1) + f(n-2). Generates redundant subproblems.',
      steps: ['1. Base cases: n <= 1 return n.', '2. Return fib(n - 1) + fib(n - 2).'],
      timeComplexity: 'O(2^N) — Exponential recursive tree',
      spaceComplexity: 'O(N) recursion call stack',
      code: {
        cpp: `int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
        java: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}`,
        python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1:
            return n
        return self.fib(n - 1) + self.fib(n - 2)`,
        typescript: `function fib(n: number): number {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`
      }
    },
    optimalSolution: {
      title: 'Space-Optimized Iterative DP',
      intuition: 'Keep track of only the previous two Fibonacci values `prev2` and `prev1` in constant space.',
      steps: [
        '1. If n <= 1 return n.',
        '2. prev2 = 0, prev1 = 1.',
        '3. For i from 2 to n: curr = prev1 + prev2, prev2 = prev1, prev1 = curr.',
        '4. Return prev1.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int fib(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};`,
        java: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
        python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1:
            return n
        prev2, prev1 = 0, 1
        for _ in range(2, n + 1):
            prev2, prev1 = prev1, prev1 + prev2
        return prev1`,
        typescript: `function fib(n: number): number {
    if (n <= 1) return n;
    let prev2 = 0, prev1 = 1;
    for (let i = 2; i <= n; i++) {
        const curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`
      }
    }
  },

  // ── Step 1.6: Hashing Basics ──
  'count-frequency-of-each-element-in-the-array': {
    step: 'Step 1.6',
    statement: 'Given an array of integers, count the frequency of each element in the array.',
    examples: [
      { input: 'arr = [10, 5, 10, 15, 10, 5]', output: '10: 3, 5: 2, 15: 1' }
    ],
    constraints: ['1 <= arr.length <= 10^5', '-10^9 <= arr[i] <= 10^9'],
    optimalSolution: {
      title: 'Hash Map Frequency Counter',
      intuition: 'Use an unordered hash map to record counts in a single pass in O(1) average time per element.',
      steps: [
        '1. Initialize unordered_map<int, int> freq.',
        '2. For each element x in arr: freq[x]++.',
        '3. Iterate through map and print/return frequencies.'
      ],
      timeComplexity: 'O(N) time',
      spaceComplexity: 'O(N) space',
      code: {
        cpp: `unordered_map<int, int> countFrequency(const vector<int>& arr) {
    unordered_map<int, int> freq;
    for (int x : arr) freq[x]++;
    return freq;
}`,
        java: `import java.util.*;

public class Solution {
    public static Map<Integer, Integer> countFrequency(int[] arr) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : arr) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        return freq;
    }
}`,
        python: `from collections import Counter

def count_frequency(arr: list[int]) -> dict[int, int]:
    return dict(Counter(arr))`,
        typescript: `function countFrequency(arr: number[]): Map<number, number> {
    const freq = new Map<number, number>();
    for (const x of arr) {
        freq.set(x, (freq.get(x) || 0) + 1);
    }
    return freq;
}`
      }
    }
  },

  'find-the-highest-lowest-frequency-element': {
    step: 'Step 1.6',
    statement: 'Given an array of size `N`, find the elements with the highest and lowest frequencies. If multiple elements have identical frequency, pick the minimum value element.',
    examples: [
      { input: 'arr = [10, 5, 10, 15, 10, 5]', output: 'Highest: 10 (freq 3), Lowest: 15 (freq 1)' }
    ],
    constraints: ['1 <= arr.length <= 10^5'],
    optimalSolution: {
      title: 'Hash Map with Min/Max Extremum Tracking',
      intuition: 'Compute frequencies with a hash map, then traverse entries maintaining the maximum and minimum frequency values.',
      steps: [
        '1. Populate freq map in O(N).',
        '2. Initialize maxFreq = 0, minFreq = N, maxElem, minElem.',
        '3. Traverse map entries: update maxElem if freq > maxFreq (or smaller value if equal), update minElem if freq < minFreq.',
        '4. Return {maxElem, minElem}.'
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `pair<int, int> getHighestAndLowestFreq(const vector<int>& arr) {
    unordered_map<int, int> freq;
    for (int x : arr) freq[x]++;
    
    int maxFreq = 0, minFreq = arr.size();
    int maxElem = arr[0], minElem = arr[0];
    
    for (auto& [val, count] : freq) {
        if (count > maxFreq || (count == maxFreq && val < maxElem)) {
            maxFreq = count;
            maxElem = val;
        }
        if (count < minFreq || (count == minFreq && val < minElem)) {
            minFreq = count;
            minElem = val;
        }
    }
    return {maxElem, minElem};
}`,
        java: `import java.util.*;

public class Solution {
    public static int[] getHighestAndLowestFreq(int[] arr) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : arr) freq.put(x, freq.getOrDefault(x, 0) + 1);
        
        int maxFreq = 0, minFreq = arr.length;
        int maxElem = arr[0], minElem = arr[0];
        
        for (Map.Entry<Integer, Integer> entry : freq.entrySet()) {
            int val = entry.getKey(), count = entry.getValue();
            if (count > maxFreq || (count == maxFreq && val < maxElem)) {
                maxFreq = count;
                maxElem = val;
            }
            if (count < minFreq || (count == minFreq && val < minElem)) {
                minFreq = count;
                minElem = val;
            }
        }
        return new int[]{maxElem, minElem};
    }
}`,
        python: `from collections import Counter

def get_highest_and_lowest_freq(arr: list[int]) -> tuple[int, int]:
    freq = Counter(arr)
    max_elem = min([k for k, v in freq.items() if v == max(freq.values())])
    min_elem = min([k for k, v in freq.items() if v == min(freq.values())])
    return max_elem, min_elem`,
        typescript: `function getHighestAndLowestFreq(arr: number[]): [number, number] {
    const freq = new Map<number, number>();
    for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
    
    let maxFreq = 0, minFreq = arr.length;
    let maxElem = arr[0], minElem = arr[0];
    
    for (const [val, count] of freq.entries()) {
        if (count > maxFreq || (count === maxFreq && val < maxElem)) {
            maxFreq = count;
            maxElem = val;
        }
        if (count < minFreq || (count === minFreq && val < minElem)) {
            minFreq = count;
            minElem = val;
        }
    }
    return [maxElem, minElem];
}`
      }
    }
  }
};
