import { StriverProblemData } from '../striverSolutionsLibrary';

export const SORTING_SOLUTIONS: Record<string, StriverProblemData> = {
  'selection-sort': {
    step: 'Step 2.1',
    statement: 'Given an unsorted array of `N` integers, sort the array in non-decreasing order using the Selection Sort algorithm.',
    examples: [
      { input: 'arr = [13, 46, 24, 52, 20, 9]', output: '[9, 13, 20, 24, 46, 52]', explanation: 'Find minimum element in unsorted portion and swap with start of unsorted portion.' },
      { input: 'arr = [5, 4, 3, 2, 1]', output: '[1, 2, 3, 4, 5]' }
    ],
    constraints: ['1 <= N <= 10^4', '-10^5 <= arr[i] <= 10^5'],
    optimalSolution: {
      title: 'Selection Sort (Select Minimum & Swap)',
      intuition: 'At step i (0 to N-2), find the minimum element in range [i, N-1] and swap it with arr[i]. After step i, the prefix arr[0..i] is strictly sorted.',
      steps: [
        '1. Loop i from 0 to N-2 (outer loop).',
        '2. minIdx = i.',
        '3. Loop j from i+1 to N-1: if arr[j] < arr[minIdx], minIdx = j.',
        '4. Swap arr[i] with arr[minIdx].'
      ],
      timeComplexity: 'O(N^2) best, average, and worst case',
      spaceComplexity: 'O(1) in-place auxiliary memory',
      code: {
        cpp: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}`,
        java: `public class Solution {
    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }
}`,
        python: `def selection_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
        typescript: `function selectionSort(arr: number[]): number[] {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        const temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
    }
    return arr;
}`
      }
    }
  },

  'bubble-sort': {
    step: 'Step 2.1',
    statement: 'Given an array of `N` integers, sort the array in non-decreasing order using Bubble Sort (with early exit optimization for already-sorted inputs).',
    examples: [
      { input: 'arr = [13, 46, 24, 52, 20, 9]', output: '[9, 13, 20, 24, 46, 52]' }
    ],
    constraints: ['1 <= N <= 10^4'],
    optimalSolution: {
      title: 'Optimized Bubble Sort (Adjacent Element Swaps)',
      intuition: 'Repeatedly step through the list, compare adjacent elements and swap them if they are in the wrong order. Use a `didSwap` boolean flag to achieve O(N) best-case time if array is already sorted.',
      steps: [
        '1. Loop i from N-1 down to 1.',
        '2. didSwap = false.',
        '3. Loop j from 0 to i-1: if arr[j] > arr[j+1], swap(arr[j], arr[j+1]), didSwap = true.',
        '4. If !didSwap, break early.'
      ],
      timeComplexity: 'O(N^2) worst/average | O(N) best case (already sorted)',
      spaceComplexity: 'O(1) auxiliary space',
      code: {
        cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = n - 1; i >= 1; i--) {
        bool didSwap = false;
        for (int j = 0; j < i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                didSwap = true;
            }
        }
        if (!didSwap) break; // Early termination
    }
}`,
        java: `public class Solution {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = n - 1; i >= 1; i--) {
            boolean didSwap = false;
            for (int j = 0; j < i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    didSwap = true;
                }
            }
            if (!didSwap) break;
        }
    }
}`,
        python: `def bubble_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(n - 1, 0, -1):
        did_swap = False
        for j in range(i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                did_swap = True
        if not did_swap:
            break
    return arr`,
        typescript: `function bubbleSort(arr: number[]): number[] {
    const n = arr.length;
    for (let i = n - 1; i >= 1; i--) {
        let didSwap = false;
        for (let j = 0; j < i; j++) {
            if (arr[j] > arr[j + 1]) {
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                didSwap = true;
            }
        }
        if (!didSwap) break;
    }
    return arr;
}`
      }
    }
  },

  'insertion-sort': {
    step: 'Step 2.1',
    statement: 'Given an array of `N` integers, sort the array in non-decreasing order using the Insertion Sort algorithm.',
    examples: [
      { input: 'arr = [13, 46, 24, 52, 20, 9]', output: '[9, 13, 20, 24, 46, 52]', explanation: 'Insert each element into its proper position in the sorted prefix.' }
    ],
    constraints: ['1 <= N <= 10^4'],
    optimalSolution: {
      title: 'Insertion Sort (Place in Sorted Prefix)',
      intuition: 'Take an element from the unsorted part and insert it into its correct position in the sorted prefix by shifting larger elements one position to the right.',
      steps: [
        '1. Loop i from 1 to N-1.',
        '2. key = arr[i], j = i - 1.',
        '3. While j >= 0 and arr[j] > key: arr[j + 1] = arr[j], j--.',
        '4. arr[j + 1] = key.'
      ],
      timeComplexity: 'O(N^2) worst/average | O(N) best case',
      spaceComplexity: 'O(1) in-place',
      code: {
        cpp: `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
        java: `public class Solution {
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}`,
        python: `def insertion_sort(arr: list[int]) -> list[int]:
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
        typescript: `function insertionSort(arr: number[]): number[] {
    const n = arr.length;
    for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}`
      }
    }
  },

  'merge-sort': {
    step: 'Step 2.2',
    statement: 'Given an array of `N` integers, sort the array using Divide and Conquer Merge Sort algorithm.',
    examples: [
      { input: 'arr = [4, 1, 3, 9, 7]', output: '[1, 3, 4, 7, 9]', explanation: 'Divide into halves, recursively sort, and merge in O(N).' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: 'Divide & Conquer Merge Sort',
      intuition: 'Recursively split the array into halves until single-element subarrays remain. Then merge two sorted halves using two pointers into a temporary buffer.',
      steps: [
        '1. mergeSort(low, high): if low >= high return.',
        '2. mid = (low + high) / 2.',
        '3. mergeSort(low, mid), mergeSort(mid + 1, high).',
        '4. merge(low, mid, high): merge two sorted sorted subarrays in linear O(N) time.'
      ],
      timeComplexity: 'O(N log N) in all cases (best, average, worst)',
      spaceComplexity: 'O(N) auxiliary space for temp merge array',
      code: {
        cpp: `void merge(vector<int>& arr, int low, int mid, int high) {
    vector<int> temp;
    int left = low, right = mid + 1;
    while (left <= mid && right <= high) {
        if (arr[left] <= arr[right]) {
            temp.push_back(arr[left++]);
        } else {
            temp.push_back(arr[right++]);
        }
    }
    while (left <= mid) temp.push_back(arr[left++]);
    while (right <= high) temp.push_back(arr[right++]);
    for (int i = low; i <= high; i++) {
        arr[i] = temp[i - low];
    }
}

void mergeSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}`,
        java: `import java.util.ArrayList;

public class Solution {
    private static void merge(int[] arr, int low, int mid, int high) {
        ArrayList<Integer> temp = new ArrayList<>();
        int left = low, right = mid + 1;
        while (left <= mid && right <= high) {
            if (arr[left] <= arr[right]) temp.add(arr[left++]);
            else temp.add(arr[right++]);
        }
        while (left <= mid) temp.add(arr[left++]);
        while (right <= high) temp.add(arr[right++]);
        for (int i = low; i <= high; i++) arr[i] = temp.get(i - low);
    }

    public static void mergeSort(int[] arr, int low, int high) {
        if (low >= high) return;
        int mid = low + (high - low) / 2;
        mergeSort(arr, low, mid);
        mergeSort(arr, mid + 1, high);
        merge(arr, low, mid, high);
    }
}`,
        python: `def merge(arr: list[int], low: int, mid: int, high: int) -> None:
    temp = []
    left, right = low, mid + 1
    while left <= mid and right <= high:
        if arr[left] <= arr[right]:
            temp.append(arr[left])
            left += 1
        else:
            temp.append(arr[right])
            right += 1
    while left <= mid:
        temp.append(arr[left])
        left += 1
    while right <= high:
        temp.append(arr[right])
        right += 1
    for i in range(low, high + 1):
        arr[i] = temp[i - low]

def merge_sort(arr: list[int], low: int, high: int) -> None:
    if low >= high:
        return
    mid = (low + high) // 2
    merge_sort(arr, low, mid)
    merge_sort(arr, mid + 1, high)
    merge(arr, low, mid, high)`,
        typescript: `function merge(arr: number[], low: number, mid: number, high: number): void {
    const temp: number[] = [];
    let left = low, right = mid + 1;
    while (left <= mid && right <= high) {
        if (arr[left] <= arr[right]) temp.push(arr[left++]);
        else temp.push(arr[right++]);
    }
    while (left <= mid) temp.push(arr[left++]);
    while (right <= high) temp.push(arr[right++]);
    for (let i = low; i <= high; i++) {
        arr[i] = temp[i - low];
    }
}

function mergeSort(arr: number[], low: number, high: number): void {
    if (low >= high) return;
    const mid = Math.floor((low + high) / 2);
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}`
      }
    }
  },

  'recursive-bubble-sort': {
    step: 'Step 2.2',
    statement: 'Implement Bubble Sort recursively by placing the maximum element in `arr[0..n-1]` at index `n-1` per recursive frame.',
    examples: [
      { input: 'arr = [13, 46, 24, 52, 20, 9]', output: '[9, 13, 20, 24, 46, 52]' }
    ],
    constraints: ['1 <= N <= 10^3'],
    optimalSolution: {
      title: 'Recursive Bubble Sort',
      intuition: 'Each recursive call bubbles the largest element in the range [0..n-1] to index n-1, then reduces problem size to n-1.',
      steps: [
        '1. Base case: If n == 1 return.',
        '2. For j from 0 to n-2: if arr[j] > arr[j+1], swap(arr[j], arr[j+1]).',
        '3. Recurse recursiveBubbleSort(arr, n - 1).'
      ],
      timeComplexity: 'O(N^2) average/worst | O(N) with didSwap check',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `void recursiveBubbleSort(vector<int>& arr, int n) {
    if (n == 1) return;
    bool didSwap = false;
    for (int j = 0; j < n - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            swap(arr[j], arr[j + 1]);
            didSwap = true;
        }
    }
    if (!didSwap) return;
    recursiveBubbleSort(arr, n - 1);
}`,
        java: `public class Solution {
    public static void recursiveBubbleSort(int[] arr, int n) {
        if (n == 1) return;
        boolean didSwap = false;
        for (int j = 0; j < n - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                didSwap = true;
            }
        }
        if (!didSwap) return;
        recursiveBubbleSort(arr, n - 1);
    }
}`,
        python: `def recursive_bubble_sort(arr: list[int], n: int) -> None:
    if n == 1:
        return
    did_swap = False
    for j in range(n - 1):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]
            did_swap = True
    if not did_swap:
        return
    recursive_bubble_sort(arr, n - 1)`,
        typescript: `function recursiveBubbleSort(arr: number[], n: number): void {
    if (n === 1) return;
    let didSwap = false;
    for (let j = 0; j < n - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            const temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
            didSwap = true;
        }
    }
    if (!didSwap) return;
    recursiveBubbleSort(arr, n - 1);
}`
      }
    }
  },

  'recursive-insertion-sort': {
    step: 'Step 2.2',
    statement: 'Implement Insertion Sort recursively by recursively sorting `arr[0..n-2]` and then inserting `arr[n-1]` into its sorted position.',
    examples: [
      { input: 'arr = [13, 46, 24, 52, 20, 9]', output: '[9, 13, 20, 24, 46, 52]' }
    ],
    constraints: ['1 <= N <= 10^3'],
    optimalSolution: {
      title: 'Recursive Insertion Sort',
      intuition: 'Assume prefix arr[0..n-2] is sorted by recursion. Insert the last element arr[n-1] into its proper location.',
      steps: [
        '1. Base case: If i == n return.',
        '2. Insert arr[i] into sorted prefix arr[0..i-1].',
        '3. Recurse for i + 1.'
      ],
      timeComplexity: 'O(N^2) average/worst | O(N) best case',
      spaceComplexity: 'O(N) recursion stack',
      code: {
        cpp: `void recursiveInsertionSort(vector<int>& arr, int i, int n) {
    if (i == n) return;
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
    }
    arr[j + 1] = key;
    recursiveInsertionSort(arr, i + 1, n);
}`,
        java: `public class Solution {
    public static void recursiveInsertionSort(int[] arr, int i, int n) {
        if (i == n) return;
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
        recursiveInsertionSort(arr, i + 1, n);
    }
}`,
        python: `def recursive_insertion_sort(arr: list[int], i: int, n: int) -> None:
    if i == n:
        return
    key = arr[i]
    j = i - 1
    while j >= 0 and arr[j] > key:
        arr[j + 1] = arr[j]
        j -= 1
    arr[j + 1] = key
    recursive_insertion_sort(arr, i + 1, n)`,
        typescript: `function recursiveInsertionSort(arr: number[], i: number, n: number): void {
    if (i === n) return;
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
    }
    arr[j + 1] = key;
    recursiveInsertionSort(arr, i + 1, n);
}`
      }
    }
  },

  'quick-sort': {
    step: 'Step 2.2',
    statement: 'Given an array of `N` integers, sort the array in non-decreasing order using Quick Sort with partition indexing.',
    examples: [
      { input: 'arr = [4, 6, 2, 5, 7, 9, 1, 3]', output: '[1, 2, 3, 4, 5, 6, 7, 9]', explanation: 'Pick pivot (arr[low]), place elements smaller than pivot to left and larger to right.' }
    ],
    constraints: ['1 <= N <= 10^5'],
    optimalSolution: {
      title: 'Hoare / Lomuto QuickSort Partitioning',
      intuition: 'Pick a pivot element. Partition the array such that all elements <= pivot are to its left, and elements > pivot are to its right. Place pivot at its exact sorted position and recurse on left and right sub-arrays.',
      steps: [
        '1. partition(low, high): pivot = arr[low], i = low, j = high.',
        '2. while i < j:',
        '   a. while arr[i] <= pivot && i <= high - 1: i++.',
        '   b. while arr[j] > pivot && j >= low + 1: j--.',
        '   c. if i < j: swap(arr[i], arr[j]).',
        '3. swap(arr[low], arr[j]). Return partition index j.',
        '4. quickSort(low, pIndex - 1), quickSort(pIndex + 1, high).'
      ],
      timeComplexity: 'O(N log N) average case | O(N^2) worst case',
      spaceComplexity: 'O(log N) auxiliary recursion call stack',
      code: {
        cpp: `int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[low];
    int i = low, j = high;
    while (i < j) {
        while (arr[i] <= pivot && i <= high - 1) i++;
        while (arr[j] > pivot && j >= low + 1) j--;
        if (i < j) swap(arr[i], arr[j]);
    }
    swap(arr[low], arr[j]);
    return j;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pIndex = partition(arr, low, high);
        quickSort(arr, low, pIndex - 1);
        quickSort(arr, pIndex + 1, high);
    }
}`,
        java: `public class Solution {
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[low];
        int i = low, j = high;
        while (i < j) {
            while (arr[i] <= pivot && i <= high - 1) i++;
            while (arr[j] > pivot && j >= low + 1) j--;
            if (i < j) {
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[low];
        arr[low] = arr[j];
        arr[j] = temp;
        return j;
    }

    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pIndex = partition(arr, low, high);
            quickSort(arr, low, pIndex - 1);
            quickSort(arr, pIndex + 1, high);
        }
    }
}`,
        python: `def partition(arr: list[int], low: int, high: int) -> int:
    pivot = arr[low]
    i, j = low, high
    while i < j:
        while i <= high - 1 and arr[i] <= pivot:
            i += 1
        while j >= low + 1 and arr[j] > pivot:
            j -= 1
        if i < j:
            arr[i], arr[j] = arr[j], arr[i]
    arr[low], arr[j] = arr[j], arr[low]
    return j

def quick_sort(arr: list[int], low: int, high: int) -> None:
    if low < high:
        p_index = partition(arr, low, high)
        quick_sort(arr, low, p_index - 1)
        quick_sort(arr, p_index + 1, high)`,
        typescript: `function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[low];
    let i = low, j = high;
    while (i < j) {
        while (i <= high - 1 && arr[i] <= pivot) i++;
        while (j >= low + 1 && arr[j] > pivot) j--;
        if (i < j) {
            const temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    const temp = arr[low];
    arr[low] = arr[j];
    arr[j] = temp;
    return j;
}

function quickSort(arr: number[], low: number, high: number): void {
    if (low < high) {
        const pIndex = partition(arr, low, high);
        quickSort(arr, low, pIndex - 1);
        quickSort(arr, pIndex + 1, high);
    }
}`
      }
    }
  }
};
