import { StriverProblemData } from '../striverSolutionsLibrary';

export const HEAPS_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'kth-largest-element-in-an-array': {
    step: 'Step 11.2',
    statement: 'Given an integer array `nums` and an integer `k`, return the `k-th` largest element in the array. Note that it is the `k-th` largest element in sorted order, not the `k-th` distinct element.',
    examples: [
      { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
      { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' }
    ],
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    optimalSolution: {
      title: 'Min-Heap of Size K',
      intuition: 'Maintain a min-heap containing only the top `k` largest elements encountered so far. When size exceeds `k`, pop the minimum element. At the end, the top of the heap is the `k-th` largest element.',
      steps: [
        '1. Initialize min-heap priority queue.',
        '2. For each num in nums: push num to min-heap. If size > k: pop top.',
        '3. Return min-heap top.'
      ],
      timeComplexity: 'O(N log K)',
      spaceComplexity: 'O(K) auxiliary heap space',
      code: {
        cpp: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> minHeap;
        for (int x : nums) {
            minHeap.push(x);
            if (minHeap.size() > k) {
                minHeap.pop();
            }
        }
        return minHeap.top();
    }
};`,
        java: `import java.util.PriorityQueue;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : nums) {
            minHeap.offer(x);
            if (minHeap.size() > k) {
                minHeap.poll();
            }
        }
        return minHeap.peek();
    }
}`,
        python: `import heapq

class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        min_heap = []
        for x in nums:
            heapq.heappush(min_heap, x)
            if len(min_heap) > k:
                heapq.heappop(min_heap)
        return min_heap[0]`,
        typescript: `function findKthLargest(nums: number[], k: number): number {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}`
      }
    }
  },

  'find-median-from-data-stream': {
    step: 'Step 11.3',
    statement: 'The median is the middle value in an ordered integer list. Implement the `MedianFinder` class with `addNum(num)` and `findMedian()` in `O(log N)` and `O(1)` time respectively.',
    examples: [
      { input: 'addNum(1), addNum(2), findMedian() -> 1.5, addNum(3), findMedian() -> 2.0', output: '[null, null, 1.5, null, 2.0]' }
    ],
    constraints: ['At most 5 * 10^4 calls will be made to addNum and findMedian.'],
    optimalSolution: {
      title: 'Two Heaps (Max-Heap Left + Min-Heap Right)',
      intuition: 'Partition numbers into smaller half (max-heap `left`) and larger half (min-heap `right`). Balance sizes such that `left.size == right.size` or `left.size == right.size + 1`. Median is either `left.top` or `(left.top + right.top) / 2.0`.',
      steps: [
        '1. addNum(num): push to left (max-heap), transfer top of left to right (min-heap). If right.size > left.size, transfer top of right back to left.',
        '2. findMedian(): if left.size > right.size return left.top else return (left.top + right.top) / 2.0.'
      ],
      timeComplexity: 'O(log N) addNum | O(1) findMedian',
      spaceComplexity: 'O(N)',
      code: {
        cpp: `class MedianFinder {
    priority_queue<int> maxHeap; // Smaller half
    priority_queue<int, vector<int>, greater<int>> minHeap; // Larger half
public:
    MedianFinder() {}
    void addNum(int num) {
        maxHeap.push(num);
        minHeap.push(maxHeap.top());
        maxHeap.pop();
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.push(minHeap.top());
            minHeap.pop();
        }
    }
    double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.top();
        }
        return (maxHeap.top() + minHeap.top()) / 2.0;
    }
};`,
        java: `import java.util.PriorityQueue;
import java.util.Collections;

class MedianFinder {
    private PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    private PriorityQueue<Integer> minHeap = new PriorityQueue<>();

    public MedianFinder() {}
    public void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }
    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.peek();
        }
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`,
        python: `import heapq

class MedianFinder:
    def __init__(self):
        self.max_heap = [] # smaller half (inverted)
        self.min_heap = [] # larger half

    def addNum(self, num: int) -> None:
        heapq.heappush(self.max_heap, -num)
        heapq.heappush(self.min_heap, -heapq.heappop(self.max_heap))
        if len(self.min_heap) > len(self.max_heap):
            heapq.heappush(self.max_heap, -heapq.heappop(self.min_heap))

    def findMedian(self) -> float:
        if len(self.max_heap) > len(self.min_heap):
            return -self.max_heap[0]
        return (-self.max_heap[0] + self.min_heap[0]) / 2.0`,
        typescript: `class MedianFinder {
    private nums: number[] = [];
    addNum(num: number): void {
        let l = 0, r = this.nums.length;
        while (l < r) {
            const mid = Math.floor((l + r) / 2);
            if (this.nums[mid] < num) l = mid + 1;
            else r = mid;
        }
        this.nums.splice(l, 0, num);
    }
    findMedian(): number {
        const n = this.nums.length;
        if (n % 2 === 1) return this.nums[Math.floor(n / 2)];
        return (this.nums[n / 2 - 1] + this.nums[n / 2]) / 2;
    }
}`
      }
    }
  }
};
