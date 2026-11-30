import { StriverProblemData } from '../striverSolutionsLibrary';

export const HEAP_SOLUTIONS: Record<string, StriverProblemData> = {
  'kth-largest-element-in-an-array': {
    statement: 'Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in the sorted order, not the kth distinct element. Can you solve it without sorting?',
    examples: [
      { input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' },
      { input: 'nums = [3,2,3,1,2,4,5,5,6], k = 4', output: '4' }
    ],
    constraints: [
      '1 <= k <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4'
    ],
    optimalSolution: {
      intuition: 'Min-Heap of Size K (Striver TakeUForward): Maintain a min-heap of size `k`. For every element `x` in `nums`, push `x` into the heap. If the heap size exceeds `k`, pop the smallest element. After processing all numbers, the top of the min-heap is the kth largest element.',
      steps: [
        '1. Initialize a min-heap `minHeap`.',
        '2. For each number x in nums:',
        '   - `minHeap.push(x)`.',
        '   - If `minHeap.size() > k`: `minHeap.pop()`.',
        '3. Return `minHeap.top()`.'
      ],
      timeComplexity: 'O(N log K) — Push and pop in min-heap of size K.',
      spaceComplexity: 'O(K) — Memory for K heap elements.',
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
    statement: 'The median is the middle value in an ordered integer list. If the size of the list is even, there is no middle value, and the median is the mean of the two middle values. Implement the MedianFinder class with addNum(int num) and findMedian().',
    examples: [
      {
        input: '["MedianFinder", "addNum", "addNum", "findMedian", "addNum", "findMedian"]\n[[], [1], [2], [], [3], []]',
        output: '[null, null, null, 1.5, null, 2.0]'
      }
    ],
    constraints: [
      '-10^5 <= num <= 10^5',
      'There will be at least one element in the data structure before calling findMedian.',
      'At most 5 * 10^4 calls will be made to addNum and findMedian.'
    ],
    optimalSolution: {
      intuition: 'Two Heaps (Max-Heap for lower half + Min-Heap for upper half / Striver TakeUForward): `maxHeap` stores smaller half of numbers, `minHeap` stores larger half. Invariant: `maxHeap.size() == minHeap.size()` or `maxHeap.size() == minHeap.size() + 1`. Median is either `maxHeap.top()` or average of both tops.',
      steps: [
        '1. `addNum(num)`: push to `maxHeap`. Move `maxHeap.top()` to `minHeap`.',
        '2. Balance sizes: if `minHeap.size() > maxHeap.size()`, move `minHeap.top()` to `maxHeap`.',
        '3. `findMedian()`: if `maxHeap.size() > minHeap.size()`, return `maxHeap.top()`. Else return `(maxHeap.top() + minHeap.top()) / 2.0`.'
      ],
      timeComplexity: 'O(log N) per `addNum`, O(1) per `findMedian`.',
      spaceComplexity: 'O(N) — Storage across two heaps.',
      code: {
        cpp: `class MedianFinder {
    priority_queue<int> maxHeap; // lower half
    priority_queue<int, vector<int>, greater<int>> minHeap; // upper half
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
        java: `import java.util.*;

class MedianFinder {
    private PriorityQueue<Integer> maxHeap;
    private PriorityQueue<Integer> minHeap;

    public MedianFinder() {
        maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        minHeap = new PriorityQueue<>();
    }
    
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
        self.max_heap = [] # lower half (negated)
        self.min_heap = [] # upper half

    def addNum(self, num: int) -> None:
        heapq.heappush(self.max_heap, -num)
        heapq.heappush(self.min_heap, -heapq.heappop(self.max_heap))
        
        if len(self.min_heap) > len(self.max_heap):
            heapq.heappush(self.max_heap, -heapq.heappop(self.min_heap))

    def findMedian(self) -> float:
        if len(self.max_heap) > len(self.min_heap):
            return float(-self.max_heap[0])
        return (-self.max_heap[0] + self.min_heap[0]) / 2.0`,
        typescript: `class MedianFinder {
  private nums: number[] = [];

  addNum(num: number): void {
    let low = 0, high = this.nums.length - 1;
    let idx = this.nums.length;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (this.nums[mid] >= num) {
        idx = mid;
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
    this.nums.splice(idx, 0, num);
  }

  findMedian(): number {
    const n = this.nums.length;
    if (n % 2 === 1) {
      return this.nums[Math.floor(n / 2)];
    }
    return (this.nums[n / 2 - 1] + this.nums[n / 2]) / 2;
  }
}`
      }
    }
  }
};
