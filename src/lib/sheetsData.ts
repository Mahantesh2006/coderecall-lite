import striverCompleteTopics from '@/data/striverCompleteTopics.json';
import gfgCompleteTopics from '@/data/gfgCompleteTopics.json';
import { Problem } from './types';
import { getStriverArticleData } from './striverArticleData';
import { isCodeStub, isSyntheticHallucinatedCode, isTextStub } from './problemLibrary';

export interface SheetProblem {
  id?: string;
  leetcodeId: number;
  title: string;
  slug: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  pattern: string;
  topic: string;
  subcategory?: string;
  url?: string;
  articleUrl?: string;
  youtubeUrl?: string;
  bruteForce?: string;
  betterApproach?: string;
  optimalSolution?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
}

export interface SheetSubcategory {
  title: string;
  problems: SheetProblem[];
}

export interface SheetTopic {
  subcategories?: SheetSubcategory[];
  title: string;
  step?: string;
  problems: SheetProblem[];
}

export interface RoadmapSheet {
  id: string;
  title: string;
  badge: string;
  description: string;
  topics: SheetTopic[];
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. NEETCODE 150
// ─────────────────────────────────────────────────────────────────────────────
export const NEETCODE_150: RoadmapSheet = {
  id: 'neetcode150',
  title: 'NeetCode 150',
  badge: 'Core 150',
  description: 'The most popular curated list of 150 essential LeetCode coding interview patterns and questions.',
  topics: [
    {
      title: 'Arrays & Hashing',
      problems: [
        { leetcodeId: 217, title: 'Contains Duplicate', slug: 'contains-duplicate', difficulty: 'EASY', pattern: 'Hash Set', topic: 'Arrays & Hashing' },
        {
          leetcodeId: 242,
          title: 'Valid Anagram',
          slug: 'valid-anagram',
          difficulty: 'EASY',
          pattern: 'Hash Map',
          topic: 'Arrays & Hashing',
          articleUrl: "https://takeuforward.org/data-structure/check-if-two-strings-are-anagrams-of-each-other/",
        },
        {
          leetcodeId: 1,
          title: 'Two Sum',
          slug: 'two-sum',
          difficulty: 'EASY',
          pattern: 'Hash Map',
          topic: 'Arrays & Hashing',
          articleUrl: "https://takeuforward.org/data-structure/two-sum-check-if-a-pair-with-given-sum-exists-in-array/",
          youtubeUrl: "https://youtu.be/UXDSeD9mN-k",
          bruteForce: "Check every possible pair (i, j) using two nested loops. If nums[i] + nums[j] == target, return indices. Time: O(N^2), Space: O(1).",
          betterApproach: "Sort the array and use Two Pointers from left and right. Note: To return original indices, pair each element with its initial index before sorting. Time: O(N log N), Space: O(N).",
          optimalSolution: "Use an unordered hash map. In a single pass, for each element compute rem = target - nums[i]. If rem exists in map, return {map[rem], i}. Otherwise, store map[nums[i]] = i. Time: O(N), Space: O(N)."
        },
        { leetcodeId: 49, title: 'Group Anagrams', slug: 'group-anagrams', difficulty: 'MEDIUM', pattern: 'Hash Map', topic: 'Arrays & Hashing' },
        {
          leetcodeId: 347,
          title: 'Top K Frequent Elements',
          slug: 'top-k-frequent-elements',
          difficulty: 'MEDIUM',
          pattern: 'Bucket Sort / Heap',
          topic: 'Arrays & Hashing',
          articleUrl: "https://takeuforward.org/data-structure/top-k-frequent-elements",
        },
        { leetcodeId: 238, title: 'Product of Array Except Self', slug: 'product-of-array-except-self', difficulty: 'MEDIUM', pattern: 'Prefix Sums', topic: 'Arrays & Hashing' },
        { leetcodeId: 36, title: 'Valid Sudoku', slug: 'valid-sudoku', difficulty: 'MEDIUM', pattern: 'Hash Set / Matrix', topic: 'Arrays & Hashing' },
        { leetcodeId: 271, title: 'Encode and Decode Strings', slug: 'encode-and-decode-strings', difficulty: 'MEDIUM', pattern: 'Length-Prefix Encoding', topic: 'Arrays & Hashing' },
        {
          leetcodeId: 128,
          title: 'Longest Consecutive Sequence',
          slug: 'longest-consecutive-sequence',
          difficulty: 'MEDIUM',
          pattern: 'Hash Set',
          topic: 'Arrays & Hashing',
          articleUrl: "https://takeuforward.org/data-structure/longest-consecutive-sequence-in-an-array/",
          youtubeUrl: "https://youtu.be/oO5uLE7EUlM",
          bruteForce: "For every element x, linearly search for x+1, x+2, ... in the array to determine sequence length. Time: O(N^2), Space: O(1).",
          betterApproach: "Sort the array. Keep track of current consecutive streak by comparing adjacent elements, skipping duplicates. Time: O(N log N), Space: O(1).",
          optimalSolution: "Hash Set Lookup: Insert all elements into an unordered_set. Only start counting a sequence if (num - 1) is NOT in set (identifying the sequence start). Count consecutive elements with set.count(num + 1). Each element is visited at most twice. Time: O(N), Space: O(N)."
        },
      ],
    },
    {
      title: 'Two Pointers',
      problems: [
        {
          leetcodeId: 125,
          title: 'Valid Palindrome',
          slug: 'valid-palindrome',
          difficulty: 'EASY',
          pattern: 'Two Pointers',
          topic: 'Two Pointers',
          articleUrl: "https://takeuforward.org/data-structure/check-if-the-given-string-is-palindrome-or-not/",
          youtubeUrl: "https://www.youtube.com/watch?v=twuC1F6gLI8&list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9&index=4",
        },
        { leetcodeId: 167, title: 'Two Sum II - Input Array Is Sorted', slug: 'two-sum-ii-input-array-is-sorted', difficulty: 'MEDIUM', pattern: 'Two Pointers', topic: 'Two Pointers' },
        {
          leetcodeId: 15,
          title: '3Sum',
          slug: '3sum',
          difficulty: 'MEDIUM',
          pattern: 'Two Pointers',
          topic: 'Two Pointers',
          articleUrl: "https://takeuforward.org/data-structure/3-sum-find-triplets-that-add-up-to-a-zero/",
          youtubeUrl: "https://youtu.be/DhFh8Kw7ymk",
        },
        { leetcodeId: 11, title: 'Container With Most Water', slug: 'container-with-most-water', difficulty: 'MEDIUM', pattern: 'Two Pointers', topic: 'Two Pointers' },
        {
          leetcodeId: 42,
          title: 'Trapping Rain Water',
          slug: 'trapping-rain-water',
          difficulty: 'HARD',
          pattern: 'Two Pointers',
          topic: 'Two Pointers',
          articleUrl: "https://takeuforward.org/data-structure/trapping-rainwater/",
          youtubeUrl: "https://youtu.be/1_5VuquLbXg?si=NFG6df318_6OtGvg",
        },
      ],
    },
    {
      title: 'Sliding Window',
      problems: [
        {
          leetcodeId: 121,
          title: 'Best Time to Buy and Sell Stock',
          slug: 'best-time-to-buy-and-sell-stock',
          difficulty: 'EASY',
          pattern: 'Sliding Window',
          topic: 'Sliding Window',
          articleUrl: "https://takeuforward.org/data-structure/stock-buy-and-sell/",
          youtubeUrl: "https://youtu.be/excAOvwF_Wk",
        },
        {
          leetcodeId: 3,
          title: 'Longest Substring Without Repeating Characters',
          slug: 'longest-substring-without-repeating-characters',
          difficulty: 'MEDIUM',
          pattern: 'Sliding Window',
          topic: 'Sliding Window',
          articleUrl: "https://takeuforward.org/data-structure/length-of-longest-substring-without-any-repeating-character/",
          youtubeUrl: "https://youtu.be/-zSxTJkcdAo?si=I2zfR-vlDMg0zU9z",
        },
        {
          leetcodeId: 424,
          title: 'Longest Repeating Character Replacement',
          slug: 'longest-repeating-character-replacement',
          difficulty: 'MEDIUM',
          pattern: 'Sliding Window',
          topic: 'Sliding Window',
          articleUrl: "https://takeuforward.org/data-structure/longest-repeating-character-replacement",
          youtubeUrl: "https://youtu.be/_eNhaDCr6P0?si=pBWcEjozF5poom0p",
        },
        { leetcodeId: 567, title: 'Permutation in String', slug: 'permutation-in-string', difficulty: 'MEDIUM', pattern: 'Sliding Window', topic: 'Sliding Window' },
        {
          leetcodeId: 76,
          title: 'Minimum Window Substring',
          slug: 'minimum-window-substring',
          difficulty: 'HARD',
          pattern: 'Sliding Window',
          topic: 'Sliding Window',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
          youtubeUrl: "https://youtu.be/WJaij9ffOIY?si=-xnsWIH84zWU0ICd",
        },
        {
          leetcodeId: 239,
          title: 'Sliding Window Maximum',
          slug: 'sliding-window-maximum',
          difficulty: 'HARD',
          pattern: 'Monotonic Queue',
          topic: 'Sliding Window',
          articleUrl: "https://takeuforward.org/data-structure/sliding-window-maximum/",
          youtubeUrl: "https://youtu.be/NwBvene4Imo?si=eU1PY-bcQfk5wdog",
        },
      ],
    },
    {
      title: 'Stack',
      problems: [
        {
          leetcodeId: 20,
          title: 'Valid Parentheses',
          slug: 'valid-parentheses',
          difficulty: 'EASY',
          pattern: 'Stack',
          topic: 'Stack',
          articleUrl: "https://takeuforward.org/data-structure/check-for-balanced-parentheses/",
          youtubeUrl: "https://youtu.be/xwjS0iZhw4I?si=UoyKpFn4Q3nf5h2R",
        },
        {
          leetcodeId: 155,
          title: 'Min Stack',
          slug: 'min-stack',
          difficulty: 'MEDIUM',
          pattern: 'Stack Design',
          topic: 'Stack',
          articleUrl: "https://takeuforward.org/data-structure/implement-min-stack-o2n-and-on-space-complexity/",
          youtubeUrl: "https://youtu.be/NdDIaH91P0g?si=4_Jbsq5trFvfSdUY",
        },
        { leetcodeId: 150, title: 'Evaluate Reverse Polish Notation', slug: 'evaluate-reverse-polish-notation', difficulty: 'MEDIUM', pattern: 'Stack', topic: 'Stack' },
        {
          leetcodeId: 22,
          title: 'Generate Parentheses',
          slug: 'generate-parentheses',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking / Stack',
          topic: 'Stack',
          articleUrl: "https://takeuforward.org/data-structure/generate-parenthesis",
        },
        { leetcodeId: 739, title: 'Daily Temperatures', slug: 'daily-temperatures', difficulty: 'MEDIUM', pattern: 'Monotonic Stack', topic: 'Stack' },
        { leetcodeId: 853, title: 'Car Fleet', slug: 'car-fleet', difficulty: 'MEDIUM', pattern: 'Monotonic Stack', topic: 'Stack' },
        {
          leetcodeId: 84,
          title: 'Largest Rectangle in Histogram',
          slug: 'largest-rectangle-in-histogram',
          difficulty: 'HARD',
          pattern: 'Monotonic Stack',
          topic: 'Stack',
          articleUrl: "https://takeuforward.org/data-structure/area-of-largest-rectangle-in-histogram/",
          youtubeUrl: "https://youtu.be/Bzat9vgD0fs?si=DiBlLejXcr6EJoyB",
        },
      ],
    },
    {
      title: 'Binary Search',
      problems: [
        {
          leetcodeId: 704,
          title: 'Binary Search',
          slug: 'binary-search',
          difficulty: 'EASY',
          pattern: 'Binary Search',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/data-structure/binary-search-explained/",
          youtubeUrl: "https://youtu.be/MHf6awe89xw",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 74,
          title: 'Search a 2D Matrix',
          slug: 'search-a-2d-matrix',
          difficulty: 'MEDIUM',
          pattern: 'Binary Search',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/data-structure/search-in-a-sorted-2d-matrix/",
          youtubeUrl: "https://youtu.be/ZYpYur0znng",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 875,
          title: 'Koko Eating Bananas',
          slug: 'koko-eating-bananas',
          difficulty: 'MEDIUM',
          pattern: 'Binary Search on Answer',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/binary-search/koko-eating-bananas/",
          youtubeUrl: "https://youtu.be/qyfekrNni90",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 153,
          title: 'Find Minimum in Rotated Sorted Array',
          slug: 'find-minimum-in-rotated-sorted-array',
          difficulty: 'MEDIUM',
          pattern: 'Binary Search',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/data-structure/minimum-in-rotated-sorted-array/",
          youtubeUrl: "https://youtu.be/nhEMDKMB44g",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 33,
          title: 'Search in Rotated Sorted Array',
          slug: 'search-in-rotated-sorted-array',
          difficulty: 'MEDIUM',
          pattern: 'Binary Search',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/data-structure/search-element-in-a-rotated-sorted-array/",
          youtubeUrl: "https://www.youtube.com/watch?v=r3pMQ8-Ad5s&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=64",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 981,
          title: 'Time Based Key-Value Store',
          slug: 'time-based-key-value-store',
          difficulty: 'MEDIUM',
          pattern: 'Binary Search Design',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
        },
        {
          leetcodeId: 4,
          title: 'Median of Two Sorted Arrays',
          slug: 'median-of-two-sorted-arrays',
          difficulty: 'HARD',
          pattern: 'Binary Search Partition',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
          youtubeUrl: "https://www.youtube.com/watch?v=NTop3VTjmxk&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=65",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
      ],
    },
    {
      title: 'Linked List',
      problems: [
        {
          leetcodeId: 206,
          title: 'Reverse Linked List',
          slug: 'reverse-linked-list',
          difficulty: 'EASY',
          pattern: 'In-place Pointer Reversal',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/reverse-a-linked-list/",
          youtubeUrl: "https://youtu.be/D2vI2DNJGd8?si=RCaLSx01qR21IBdh",
        },
        { leetcodeId: 21, title: 'Merge Two Sorted Lists', slug: 'merge-two-sorted-lists', difficulty: 'EASY', pattern: 'Two Pointers', topic: 'Linked List' },
        {
          leetcodeId: 141,
          title: 'Linked List Cycle',
          slug: 'linked-list-cycle',
          difficulty: 'EASY',
          pattern: 'Fast & Slow Pointers',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/detect-a-cycle-in-a-linked-list/",
          youtubeUrl: "https://youtu.be/wiOo4DC5G",
        },
        {
          leetcodeId: 143,
          title: 'Reorder List',
          slug: 'reorder-list',
          difficulty: 'MEDIUM',
          pattern: 'Fast & Slow / Reversal',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/arrays/find-the-number-that-appears-once-and-the-other-numbers-twice/",
          youtubeUrl: "https://youtu.be/bYWLJb3vCWY?t=1369",
        },
        {
          leetcodeId: 19,
          title: 'Remove Nth Node From End of List',
          slug: 'remove-nth-node-from-end-of-list',
          difficulty: 'MEDIUM',
          pattern: 'Two Pointers',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/remove-n-th-node-from-the-end-of-a-linked-list/",
          youtubeUrl: "https://youtu.be/3kMKYQ2wNIU?si=DtFDnPU7z9HMz_GM",
        },
        {
          leetcodeId: 138,
          title: 'Copy List with Random Pointer',
          slug: 'copy-list-with-random-pointer',
          difficulty: 'MEDIUM',
          pattern: 'Hash Map / In-place',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/clone-linked-list-with-random-and-next-pointer/",
          youtubeUrl: "https://youtu.be/q570bKdrnlw?si=epZtpWvtNwuTf23o",
        },
        {
          leetcodeId: 2,
          title: 'Add Two Numbers',
          slug: 'add-two-numbers',
          difficulty: 'MEDIUM',
          pattern: 'Elementary Math',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/add-two-numbers-represented-as-linked-lists/",
          youtubeUrl: "https://www.youtube.com/watch?v=LBVsXSMOIk4&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=32",
        },
        {
          leetcodeId: 287,
          title: 'Find the Duplicate Number',
          slug: 'find-the-duplicate-number',
          difficulty: 'MEDIUM',
          pattern: 'Floyd Cycle Detection',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/dynamic-programming-climbing-stairs/",
          youtubeUrl: "https://youtu.be/mLfjzJsN8us",
        },
        {
          leetcodeId: 146,
          title: 'LRU Cache',
          slug: 'lru-cache',
          difficulty: 'MEDIUM',
          pattern: 'Doubly Linked List + Hash Map',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/program-for-least-recently-used-lru-page-replacement-algorithm",
        },
        {
          leetcodeId: 23,
          title: 'Merge k Sorted Lists',
          slug: 'merge-k-sorted-lists',
          difficulty: 'HARD',
          pattern: 'Min Heap / Divide & Conquer',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/merge-m-sorted-lists",
        },
        {
          leetcodeId: 25,
          title: 'Reverse Nodes in k-Group',
          slug: 'reverse-nodes-in-k-group',
          difficulty: 'HARD',
          pattern: 'Pointer Manipulation',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/reverse-linked-list-in-groups-of-size-k/",
          youtubeUrl: "https://youtu.be/lIar1skcQYI?si=_jFghHKX4eaK36a1",
        },
      ],
    },
    {
      title: 'Trees',
      problems: [
        { leetcodeId: 226, title: 'Invert Binary Tree', slug: 'invert-binary-tree', difficulty: 'EASY', pattern: 'DFS', topic: 'Trees' },
        {
          leetcodeId: 104,
          title: 'Maximum Depth of Binary Tree',
          slug: 'maximum-depth-of-binary-tree',
          difficulty: 'EASY',
          pattern: 'DFS / BFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/maximum-depth-of-a-binary-tree/",
          youtubeUrl: "https://youtu.be/eD3tmO66aBA",
        },
        {
          leetcodeId: 543,
          title: 'Diameter of Binary Tree',
          slug: 'diameter-of-binary-tree',
          difficulty: 'EASY',
          pattern: 'DFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/calculate-the-diameter-of-a-binary-tree/",
          youtubeUrl: "https://youtu.be/Rezetez59Nk",
        },
        {
          leetcodeId: 110,
          title: 'Balanced Binary Tree',
          slug: 'balanced-binary-tree',
          difficulty: 'EASY',
          pattern: 'DFS Postorder',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/check-if-the-binary-tree-is-balanced-binary-tree/",
          youtubeUrl: "https://youtu.be/Yt50Jfbd8Po",
        },
        {
          leetcodeId: 100,
          title: 'Same Tree',
          slug: 'same-tree',
          difficulty: 'EASY',
          pattern: 'DFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/check-if-two-trees-are-identical/",
          youtubeUrl: "https://youtu.be/BhuvF_-PWS0",
        },
        {
          leetcodeId: 572,
          title: 'Subtree of Another Tree',
          slug: 'subtree-of-another-tree',
          difficulty: 'EASY',
          pattern: 'DFS Recursion',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
        },
        {
          leetcodeId: 235,
          title: 'Lowest Common Ancestor of a BST',
          slug: 'lowest-common-ancestor-of-a-binary-search-tree',
          difficulty: 'MEDIUM',
          pattern: 'BST Invariant',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/lowest-common-ancestor-in-binary-search-tree/",
          youtubeUrl: "https://youtu.be/cX_kPV_foZc",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 102,
          title: 'Binary Tree Level Order Traversal',
          slug: 'binary-tree-level-order-traversal',
          difficulty: 'MEDIUM',
          pattern: 'BFS Queue',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/level-order-traversal-of-a-binary-tree/",
          youtubeUrl: "https://youtu.be/EoAsWbO7sqg",
        },
        {
          leetcodeId: 199,
          title: 'Binary Tree Right Side View',
          slug: 'binary-tree-right-side-view',
          difficulty: 'MEDIUM',
          pattern: 'BFS / DFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/right-left-view-of-binary-tree/",
          youtubeUrl: "https://youtu.be/KV4mRzTjlAk",
        },
        { leetcodeId: 1448, title: 'Count Good Nodes in Binary Tree', slug: 'count-good-nodes-in-binary-tree', difficulty: 'MEDIUM', pattern: 'DFS Preorder', topic: 'Trees' },
        {
          leetcodeId: 98,
          title: 'Validate Binary Search Tree',
          slug: 'validate-binary-search-tree',
          difficulty: 'MEDIUM',
          pattern: 'BST Inorder / Range DFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
          youtubeUrl: "https://youtu.be/f-sj7I5oXEI",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 230,
          title: 'Kth Smallest Element in a BST',
          slug: 'kth-smallest-element-in-a-bst',
          difficulty: 'MEDIUM',
          pattern: 'Inorder Traversal',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/kth-largest-smallest-element-in-binary-search-tree/",
          youtubeUrl: "https://youtu.be/9TJYWh0adfk",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 105,
          title: 'Construct Binary Tree from Preorder and Inorder Traversal',
          slug: 'construct-binary-tree-from-preorder-and-inorder-traversal',
          difficulty: 'MEDIUM',
          pattern: 'Divide & Conquer',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/construct-a-binary-tree-from-inorder-and-preorder-traversal/",
          youtubeUrl: "https://youtu.be/aZNaLrVebKQ",
        },
        {
          leetcodeId: 124,
          title: 'Binary Tree Maximum Path Sum',
          slug: 'binary-tree-maximum-path-sum',
          difficulty: 'HARD',
          pattern: 'Postorder DFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/maximum-sum-path-in-binary-tree/",
          youtubeUrl: "https://youtu.be/WszrfSwMz58",
        },
        {
          leetcodeId: 297,
          title: 'Serialize and Deserialize Binary Tree',
          slug: 'serialize-and-deserialize-binary-tree',
          difficulty: 'HARD',
          pattern: 'BFS / DFS Serialization',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/serialize-and-deserialize-a-binary-tree/",
          youtubeUrl: "https://youtu.be/-YbXySKJsX8",
        },
      ],
    },
    {
      title: 'Tries',
      problems: [
        {
          leetcodeId: 208,
          title: 'Implement Trie (Prefix Tree)',
          slug: 'implement-trie-prefix-tree',
          difficulty: 'MEDIUM',
          pattern: 'Trie Design',
          topic: 'Tries',
          articleUrl: "https://takeuforward.org/data-structure/implement-trie-1/",
          youtubeUrl: "https://www.youtube.com/watch?v=dBGUmUQhjaM&list=PLgUwDviBIf0pcIDCZnxhv0LkHf5KzG9zp",
        },
        { leetcodeId: 211, title: 'Design Add and Search Words Data Structure', slug: 'design-add-and-search-words-data-structure', difficulty: 'MEDIUM', pattern: 'Trie + DFS Backtracking', topic: 'Tries' },
        { leetcodeId: 212, title: 'Word Search II', slug: 'word-search-ii', difficulty: 'HARD', pattern: 'Trie + 2D Backtracking', topic: 'Tries' },
      ],
    },
    {
      title: 'Heap / Priority Queue',
      problems: [
        {
          leetcodeId: 703,
          title: 'Kth Largest Element in a Stream',
          slug: 'kth-largest-element-in-a-stream',
          difficulty: 'EASY',
          pattern: 'Min Heap',
          topic: 'Heap / Priority Queue',
          articleUrl: "https://takeuforward.org/data-structure/kth-largest-element-in-a-stream-of-running-integers",
        },
        { leetcodeId: 1046, title: 'Last Stone Weight', slug: 'last-stone-weight', difficulty: 'EASY', pattern: 'Max Heap', topic: 'Heap / Priority Queue' },
        { leetcodeId: 973, title: 'K Closest Points to Origin', slug: 'k-closest-points-to-origin', difficulty: 'MEDIUM', pattern: 'Max Heap / QuickSelect', topic: 'Heap / Priority Queue' },
        { leetcodeId: 215, title: 'Kth Largest Element in an Array', slug: 'kth-largest-element-in-an-array', difficulty: 'MEDIUM', pattern: 'QuickSelect / Min Heap', topic: 'Heap / Priority Queue' },
        {
          leetcodeId: 621,
          title: 'Task Scheduler',
          slug: 'task-scheduler',
          difficulty: 'MEDIUM',
          pattern: 'Greedy / Max Heap',
          topic: 'Heap / Priority Queue',
          articleUrl: "https://takeuforward.org/data-structure/task-scheduler",
        },
        {
          leetcodeId: 355,
          title: 'Design Twitter',
          slug: 'design-twitter',
          difficulty: 'MEDIUM',
          pattern: 'Min Heap Merge',
          topic: 'Heap / Priority Queue',
          articleUrl: "https://takeuforward.org/data-structure/design-twitter",
        },
        {
          leetcodeId: 295,
          title: 'Find Median from Data Stream',
          slug: 'find-median-from-data-stream',
          difficulty: 'HARD',
          pattern: 'Two Heaps (Min + Max)',
          topic: 'Heap / Priority Queue',
          articleUrl: "https://takeuforward.org/data-structure/find-median-from-data-stream",
        },
      ],
    },
    {
      title: 'Backtracking',
      problems: [
        {
          leetcodeId: 78,
          title: 'Subsets',
          slug: 'subsets',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/bit-manipulation/power-set-bit-manipulation",
          youtubeUrl: "https://youtu.be/LqKaUv1G3_I?si=UXU_T5OsHiokPRvP",
        },
        {
          leetcodeId: 39,
          title: 'Combination Sum',
          slug: 'combination-sum',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/data-structure/combination-sum-1/",
          youtubeUrl: "https://www.youtube.com/watch?v=OyZFFqQtu98&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=49",
        },
        { leetcodeId: 46, title: 'Permutations', slug: 'permutations', difficulty: 'MEDIUM', pattern: 'Backtracking', topic: 'Backtracking' },
        {
          leetcodeId: 90,
          title: 'Subsets II',
          slug: 'subsets-ii',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking with Sorting',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/data-structure/subset-ii-print-all-the-unique-subsets/",
          youtubeUrl: "https://www.youtube.com/watch?v=RIn3gOkbhQE&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=53",
        },
        {
          leetcodeId: 40,
          title: 'Combination Sum II',
          slug: 'combination-sum-ii',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking with Pruning',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/data-structure/combination-sum-ii-find-all-unique-combinations/",
          youtubeUrl: "https://www.youtube.com/watch?v=G1fRTGRxXU8&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=50",
        },
        {
          leetcodeId: 79,
          title: 'Word Search',
          slug: 'word-search',
          difficulty: 'MEDIUM',
          pattern: '2D Backtracking',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/data-structure/word-search-leetcode/",
        },
        {
          leetcodeId: 131,
          title: 'Palindrome Partitioning',
          slug: 'palindrome-partitioning',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
          youtubeUrl: "https://youtu.be/_H8V5hJUGd0",
        },
        {
          leetcodeId: 17,
          title: 'Letter Combinations of a Phone Number',
          slug: 'letter-combinations-of-a-phone-number',
          difficulty: 'MEDIUM',
          pattern: 'Backtracking',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/data-structure/letter-combinations-of-a-phone-number",
        },
        {
          leetcodeId: 51,
          title: 'N-Queens',
          slug: 'n-queens',
          difficulty: 'HARD',
          pattern: 'Backtracking Constraint',
          topic: 'Backtracking',
          articleUrl: "https://takeuforward.org/data-structure/n-queen-problem-return-all-distinct-solutions-to-the-n-queens-puzzle/",
          youtubeUrl: "https://www.y",
        },
      ],
    },
    {
      title: 'Graphs',
      problems: [
        {
          leetcodeId: 200,
          title: 'Number of Islands',
          slug: 'number-of-islands',
          difficulty: 'MEDIUM',
          pattern: 'BFS / DFS Matrix',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/data-structure/number-of-distinct-islands/",
          youtubeUrl: "https://www.youtube.com/watch?v=muncqlKJrH0&list=PLgUwDviBIf0oE3gA41TKO2H5bHpPd7fzn&index=8",
        },
        { leetcodeId: 133, title: 'Clone Graph', slug: 'clone-graph', difficulty: 'MEDIUM', pattern: 'DFS with Hash Map', topic: 'Graphs' },
        { leetcodeId: 695, title: 'Max Area of Island', slug: 'max-area-of-island', difficulty: 'MEDIUM', pattern: 'DFS Matrix', topic: 'Graphs' },
        {
          leetcodeId: 417,
          title: 'Pacific Atlantic Water Flow',
          slug: 'pacific-atlantic-water-flow',
          difficulty: 'MEDIUM',
          pattern: 'Multi-source BFS/DFS',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
          youtubeUrl: "https://www.youtube.com/watch?v=tNm_NNSB3_w&list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz&index=3",
        },
        {
          leetcodeId: 130,
          title: 'Surrounded Regions',
          slug: 'surrounded-regions',
          difficulty: 'MEDIUM',
          pattern: 'Boundary Flood Fill',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/graph/surrounded-regions-replace-os-with-xs/",
          youtubeUrl: "https://youtu.be/BtdgAys4yMk",
        },
        {
          leetcodeId: 994,
          title: 'Rotting Oranges',
          slug: 'rotting-oranges',
          difficulty: 'MEDIUM',
          pattern: 'Multi-source BFS',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/data-structure/rotten-oranges-min-time-to-rot-all-oranges-bfs/",
          youtubeUrl: "https://www.youtube.com/watch?v=yf3oUhkvqA0",
        },
        { leetcodeId: 286, title: 'Walls and Gates', slug: 'walls-and-gates', difficulty: 'MEDIUM', pattern: 'Multi-source BFS', topic: 'Graphs' },
        {
          leetcodeId: 207,
          title: 'Course Schedule',
          slug: 'course-schedule',
          difficulty: 'MEDIUM',
          pattern: 'Topological Sort / Cycle Detection',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/data-structure/detect-cycle-in-an-undirected-graph-using-dfs/",
          youtubeUrl: "https://youtu.be/zQ3zgFypzX4",
        },
        {
          leetcodeId: 210,
          title: 'Course Schedule II',
          slug: 'course-schedule-ii',
          difficulty: 'MEDIUM',
          pattern: 'Kahn Algorithm / DFS Topo',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/data-structure/detect-cycle-in-a-directed-graph-using-dfs-g-19/",
          youtubeUrl: "https://youtu.be/9twcmtQj4DU",
        },
        { leetcodeId: 684, title: 'Redundant Connection', slug: 'redundant-connection', difficulty: 'MEDIUM', pattern: 'Union-Find / Disjoint Set', topic: 'Graphs' },
        { leetcodeId: 323, title: 'Number of Connected Components in an Undirected Graph', slug: 'number-of-connected-components-in-an-undirected-graph', difficulty: 'MEDIUM', pattern: 'Union-Find / BFS', topic: 'Graphs' },
        { leetcodeId: 261, title: 'Graph Valid Tree', slug: 'graph-valid-tree', difficulty: 'MEDIUM', pattern: 'Union-Find / Cycle Check', topic: 'Graphs' },
        {
          leetcodeId: 127,
          title: 'Word Ladder',
          slug: 'word-ladder',
          difficulty: 'HARD',
          pattern: 'Shortest Path BFS',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/graph/word-ladder-i-g-29/",
          youtubeUrl: "https://youtu.be/tRPda0rcf8E",
        },
      ],
    },
    {
      title: 'Advanced Graphs',
      problems: [
        { leetcodeId: 1584, title: 'Min Cost to Connect All Points', slug: 'min-cost-to-connect-all-points', difficulty: 'MEDIUM', pattern: 'Kruskal / Prim MST', topic: 'Advanced Graphs' },
        {
          leetcodeId: 743,
          title: 'Network Delay Time',
          slug: 'network-delay-time',
          difficulty: 'MEDIUM',
          pattern: 'Dijkstra Algorithm',
          topic: 'Advanced Graphs',
          articleUrl: "https://takeuforward.org/data-structure/network-delay-time",
        },
        {
          leetcodeId: 787,
          title: 'Cheapest Flights Within K Stops',
          slug: 'cheapest-flights-within-k-stops',
          difficulty: 'MEDIUM',
          pattern: 'Bellman-Ford / BFS',
          topic: 'Advanced Graphs',
          articleUrl: "https://takeuforward.org/data-structure/g-38-cheapest-flights-within-k-stops/",
          youtubeUrl: "https://youtu.be/9XybHVqTHcQ",
        },
        {
          leetcodeId: 778,
          title: 'Swim in Rising Water',
          slug: 'swim-in-rising-water',
          difficulty: 'HARD',
          pattern: 'Dijkstra / Binary Search',
          topic: 'Advanced Graphs',
          articleUrl: "https://takeuforward.org/data-structure/swim-in-rising-water",
        },
        {
          leetcodeId: 269,
          title: 'Alien Dictionary',
          slug: 'alien-dictionary',
          difficulty: 'HARD',
          pattern: 'Topological Sort',
          topic: 'Advanced Graphs',
          articleUrl: "https://takeuforward.org/data-structure/alien-dictionary-topological-sort-g-26/",
          youtubeUrl: "https://youtu.be/U3N_je7tWAs",
        },
        { leetcodeId: 332, title: 'Reconstruct Itinerary', slug: 'reconstruct-itinerary', difficulty: 'HARD', pattern: 'Hierholzer Eulerian Path', topic: 'Advanced Graphs' },
      ],
    },
    {
      title: '1-D Dynamic Programming',
      problems: [
        {
          leetcodeId: 70,
          title: 'Climbing Stairs',
          slug: 'climbing-stairs',
          difficulty: 'EASY',
          pattern: 'Fibonacci DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/dynamic-programming-climbing-stairs/",
          youtubeUrl: "https://youtu.be/mLfjzJsN8us",
        },
        { leetcodeId: 746, title: 'Min Cost Climbing Stairs', slug: 'min-cost-climbing-stairs', difficulty: 'EASY', pattern: '1D DP State', topic: '1-D Dynamic Programming' },
        {
          leetcodeId: 198,
          title: 'House Robber',
          slug: 'house-robber',
          difficulty: 'MEDIUM',
          pattern: 'Choice DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/maximum-sum-of-non-adjacent-elements-dp-5/",
          youtubeUrl: "https://www.youtube.com/watch?v=GrMBfJNk_NY",
        },
        {
          leetcodeId: 213,
          title: 'House Robber II',
          slug: 'house-robber-ii',
          difficulty: 'MEDIUM',
          pattern: 'Circular Choice DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/dynamic-programming-house-robber-dp-6/",
          youtubeUrl: "https://www.youtube.com/watch?v=3WaxQMELSkw",
        },
        {
          leetcodeId: 5,
          title: 'Longest Palindromic Substring',
          slug: 'longest-palindromic-substring',
          difficulty: 'MEDIUM',
          pattern: 'Expand Around Center / DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
        },
        { leetcodeId: 647, title: 'Palindromic Substrings', slug: 'palindromic-substrings', difficulty: 'MEDIUM', pattern: 'Center Expansion', topic: '1-D Dynamic Programming' },
        {
          leetcodeId: 91,
          title: 'Decode Ways',
          slug: 'decode-ways',
          difficulty: 'MEDIUM',
          pattern: '1D Prefix DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/nth-root-of-a-number-using-binary-search/",
          youtubeUrl: "https://www.youtube.com/watch?v=WjpswYrS2nY&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=62",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 322,
          title: 'Coin Change',
          slug: 'coin-change',
          difficulty: 'MEDIUM',
          pattern: 'Unbounded Knapsack DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/minimum-coins-dp-20/",
          youtubeUrl: "https://www.youtube.com/watch?v=myPeWb3Y68A",
        },
        {
          leetcodeId: 152,
          title: 'Maximum Product Subarray',
          slug: 'maximum-product-subarray',
          difficulty: 'MEDIUM',
          pattern: 'Min/Max Tracking DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/maximum-product-subarray-in-an-array/",
        },
        {
          leetcodeId: 139,
          title: 'Word Break',
          slug: 'word-break',
          difficulty: 'MEDIUM',
          pattern: 'Trie / DP Substring',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
        },
        {
          leetcodeId: 300,
          title: 'Longest Increasing Subsequence',
          slug: 'longest-increasing-subsequence',
          difficulty: 'MEDIUM',
          pattern: 'Patience Sorting / DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/longest-increasing-subsequence-binary-search-dp-43/",
          youtubeUrl: "https://youtu.be/on2hvxBXJH4",
        },
        {
          leetcodeId: 416,
          title: 'Partition Equal Subset Sum',
          slug: 'partition-equal-subset-sum',
          difficulty: 'MEDIUM',
          pattern: '0/1 Knapsack DP',
          topic: '1-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/partition-equal-subset-sum-dp-15/",
          youtubeUrl: "https://www.youtube.com/watch?v=7win3dcgo3k",
        },
      ],
    },
    {
      title: '2-D Dynamic Programming',
      problems: [
        {
          leetcodeId: 62,
          title: 'Unique Paths',
          slug: 'unique-paths',
          difficulty: 'MEDIUM',
          pattern: 'Grid Combinatorics / DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/grid-unique-paths-dp-on-grids-dp8/",
          youtubeUrl: "https://www.youtube.com/watch?v=sdE0A2Oxofw",
        },
        {
          leetcodeId: 1143,
          title: 'Longest Common Subsequence',
          slug: 'longest-common-subsequence',
          difficulty: 'MEDIUM',
          pattern: '2D Grid DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/print-longest-common-subsequence-dp-26/",
          youtubeUrl: "https://youtu.be/-zI4mrF2Pb4",
        },
        {
          leetcodeId: 309,
          title: 'Best Time to Buy and Sell Stock with Cooldown',
          slug: 'best-time-to-buy-and-sell-stock-with-cooldown',
          difficulty: 'MEDIUM',
          pattern: 'State Machine DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/buy-and-sell-stocks-with-cooldown-dp-39/",
          youtubeUrl: "https://youtu.be/IGIe46xw3YY",
        },
        { leetcodeId: 518, title: 'Coin Change II', slug: 'coin-change-ii', difficulty: 'MEDIUM', pattern: '2D Unbounded Knapsack', topic: '2-D Dynamic Programming' },
        {
          leetcodeId: 494,
          title: 'Target Sum',
          slug: 'target-sum',
          difficulty: 'MEDIUM',
          pattern: 'Subset Sum DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/target-sum-dp-21/",
          youtubeUrl: "https://www.youtube.com/watch?v=b3GD8263-PQ",
        },
        {
          leetcodeId: 97,
          title: 'Interleaving String',
          slug: 'interleaving-string',
          difficulty: 'MEDIUM',
          pattern: '2D Grid DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
          youtubeUrl: "https://youtu.be/ZWGW7FminDM",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 329,
          title: 'Longest Increasing Path in a Matrix',
          slug: 'longest-increasing-path-in-a-matrix',
          difficulty: 'HARD',
          pattern: 'Memoized DFS 2D',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/palindrome-partitioning-ii-front-partition-dp-53/",
          youtubeUrl: "https://youtu.be/_H8V5hJUGd0",
        },
        {
          leetcodeId: 115,
          title: 'Distinct Subsequences',
          slug: 'distinct-subsequences',
          difficulty: 'HARD',
          pattern: '2D Subsequence DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/distinct-subsequences-dp-32/",
          youtubeUrl: "https://youtu.be/nVG7eTiD2bY",
        },
        {
          leetcodeId: 72,
          title: 'Edit Distance',
          slug: 'edit-distance',
          difficulty: 'HARD',
          pattern: 'Levenshtein 2D DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/edit-distance-dp-33/",
          youtubeUrl: "https://youtu.be/fJaKO8FbDdo",
        },
        {
          leetcodeId: 312,
          title: 'Burst Balloons',
          slug: 'burst-balloons',
          difficulty: 'HARD',
          pattern: 'Interval Matrix Chain DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/burst-balloons-partition-dp-dp-51/",
          youtubeUrl: "https://youtu.be/Yz4LlDSlkns",
        },
        { leetcodeId: 10, title: 'Regular Expression Matching', slug: 'regular-expression-matching', difficulty: 'HARD', pattern: '2D State Machine DP', topic: '2-D Dynamic Programming' },
      ],
    },
    {
      title: 'Greedy',
      problems: [
        {
          leetcodeId: 53,
          title: 'Maximum Subarray',
          slug: 'maximum-subarray',
          difficulty: 'MEDIUM',
          pattern: 'Kadane Algorithm',
          topic: 'Greedy',
          articleUrl: "https://takeuforward.org/data-structure/kadanes-algorithm-maximum-subarray-sum-in-an-array/",
          youtubeUrl: "https://youtu.be/AHZpyENo7k4?si=QJpof4R1hHokm1hw",
          bruteForce: "Calculate the sum of all possible subarrays using three nested loops. Time: O(N^3), Space: O(1).",
          betterApproach: "Use two nested loops to compute running subarray sums from i to j without re-summing from scratch. Time: O(N^2), Space: O(1).",
          optimalSolution: "Kadane’s Algorithm: Iterate through the array maintaining running sum. Update maxi = max(maxi, sum). If sum drops below 0, reset sum = 0 because a negative prefix can never contribute to a maximum future sum. Time: O(N), Space: O(1)."
        },
        {
          leetcodeId: 55,
          title: 'Jump Game',
          slug: 'jump-game',
          difficulty: 'MEDIUM',
          pattern: 'Greedy Reach',
          topic: 'Greedy',
          articleUrl: "https://takeuforward.org/Greedy/jump-game-i",
          youtubeUrl: "https://youtu.be/tZAa_jJ3SwQ?si=voKd7n9VTLDRRNzJ",
        },
        {
          leetcodeId: 45,
          title: 'Jump Game II',
          slug: 'jump-game-ii',
          difficulty: 'MEDIUM',
          pattern: 'Greedy Range BFS',
          topic: 'Greedy',
          articleUrl: "https://takeuforward.org/data-structure/jump-game-2",
          youtubeUrl: "https://youtu.be/7SBVnw7GSTk?si=9uUouBELh9K3m2jZ",
        },
        {
          leetcodeId: 134,
          title: 'Gas Station',
          slug: 'gas-station',
          difficulty: 'MEDIUM',
          pattern: 'Accumulator Greedy',
          topic: 'Greedy',
          articleUrl: "https://takeuforward.org/data-structure/level-order-traversal-of-a-binary-tree/",
          youtubeUrl: "https://youtu.be/EoAsWbO7sqg",
        },
        {
          leetcodeId: 846,
          title: 'Hand of Straights',
          slug: 'hand-of-straights',
          difficulty: 'MEDIUM',
          pattern: 'Ordered Map Greedy',
          topic: 'Greedy',
          articleUrl: "https://takeuforward.org/data-structure/hands-of-straights",
        },
        { leetcodeId: 1899, title: 'Merge Triplets to Form Target Triplet', slug: 'merge-triplets-to-form-target-triplet', difficulty: 'MEDIUM', pattern: 'Greedy Filtering', topic: 'Greedy' },
        { leetcodeId: 763, title: 'Partition Labels', slug: 'partition-labels', difficulty: 'MEDIUM', pattern: 'Greedy Last Occurrence', topic: 'Greedy' },
        {
          leetcodeId: 678,
          title: 'Valid Parenthesis String',
          slug: 'valid-parenthesis-string',
          difficulty: 'MEDIUM',
          pattern: 'Range Greedy',
          topic: 'Greedy',
          articleUrl: "https://takeuforward.org/data-structure/valid-paranthesis-checker",
          youtubeUrl: "https://youtu.be/cHT6sG_hUZI?si=XRHeyh7jOaLaTy3g",
        },
      ],
    },
    {
      title: 'Intervals',
      problems: [
        {
          leetcodeId: 57,
          title: 'Insert Interval',
          slug: 'insert-interval',
          difficulty: 'MEDIUM',
          pattern: 'Interval Merge',
          topic: 'Intervals',
          articleUrl: "https://takeuforward.org/data-structure/insert-new-interval",
          youtubeUrl: "https://youtu.be/xxRE-46OCC8?si=a7aPuIw16zDx2lAa",
        },
        {
          leetcodeId: 56,
          title: 'Merge Intervals',
          slug: 'merge-intervals',
          difficulty: 'MEDIUM',
          pattern: 'Interval Sorting',
          topic: 'Intervals',
          articleUrl: "https://takeuforward.org/data-structure/merge-overlapping-sub-intervals/",
          youtubeUrl: "https://www.youtube.com/watch?v=2JzRBPFYbKE&list=PLgUwDviBIf0rPG3Ictpu74YWBQ1CaBkm2&index=6",
          bruteForce: "Sort intervals by start time. For each interval, check every other interval to see if they overlap and can be merged. Time: O(N^2), Space: O(N).",
          betterApproach: "Sort intervals by start time. Group overlapping intervals in temporary lists before condensing. Time: O(N log N) + O(N), Space: O(N).",
          optimalSolution: "Single-pass sweep: Sort intervals by start time. Iterate through intervals: if result list is empty or current interval starts after previous ends (current[0] > last[1]), push current. Otherwise, merge by updating last[1] = max(last[1], current[1]). Time: O(N log N) + O(N), Space: O(N)."
        },
        {
          leetcodeId: 435,
          title: 'Non-overlapping Intervals',
          slug: 'non-overlapping-intervals',
          difficulty: 'MEDIUM',
          pattern: 'Greedy Activity Selection',
          topic: 'Intervals',
          articleUrl: "https://takeuforward.org/data-structure/non-overlapping-intervals",
          youtubeUrl: "https://youtu.be/HDHQ8lAWakY?si=JVtLqboGdpUTOVjf",
        },
        {
          leetcodeId: 252,
          title: 'Meeting Rooms',
          slug: 'meeting-rooms',
          difficulty: 'EASY',
          pattern: 'Interval Overlap',
          topic: 'Intervals',
          articleUrl: "https://takeuforward.org/data-structure/count-frequency-of-each-element-in-the-array/",
        },
        { leetcodeId: 253, title: 'Meeting Rooms II', slug: 'meeting-rooms-ii', difficulty: 'MEDIUM', pattern: 'Sweep-Line / Min Heap', topic: 'Intervals' },
        { leetcodeId: 1851, title: 'Minimum Interval to Include Each Query', slug: 'minimum-interval-to-include-each-query', difficulty: 'HARD', pattern: 'Offline Sorting + Min Heap', topic: 'Intervals' },
      ],
    },
    {
      title: 'Math & Geometry',
      problems: [
        {
          leetcodeId: 48,
          title: 'Rotate Image',
          slug: 'rotate-image',
          difficulty: 'MEDIUM',
          pattern: 'Transpose & Reflect',
          topic: 'Math & Geometry',
          articleUrl: "https://takeuforward.org/data-structure/rotate-image-by-90-degree/",
          youtubeUrl: "https://youtu.be/Z0R2u6gd3GU",
          bruteForce: "Use an extra N x N answer matrix. Set ans[j][n - 1 - i] = matrix[i][j] for all i, j. Time: O(N^2), Space: O(N^2).",
          betterApproach: "Rotate layer-by-layer four cells simultaneously using a temporary variable. Time: O(N^2), Space: O(1).",
          optimalSolution: "Transpose then Reverse: Step 1: Transpose the matrix in-place by swapping matrix[i][j] with matrix[j][i]. Step 2: Reverse every row of the transposed matrix. Time: O(N^2), Space: O(1)."
        },
        {
          leetcodeId: 54,
          title: 'Spiral Matrix',
          slug: 'spiral-matrix',
          difficulty: 'MEDIUM',
          pattern: 'Boundary Simulation',
          topic: 'Math & Geometry',
          articleUrl: "https://takeuforward.org/data-structure/spiral-traversal-of-matrix/",
          youtubeUrl: "https://youtu.be/3Zv-s9UUrFM",
        },
        {
          leetcodeId: 73,
          title: 'Set Matrix Zeroes',
          slug: 'set-matrix-zeroes',
          difficulty: 'MEDIUM',
          pattern: 'In-place Markers',
          topic: 'Math & Geometry',
          articleUrl: "https://takeuforward.org/data-structure/set-matrix-zero/",
          youtubeUrl: "https://youtu.be/N0MgLvceX7M",
          bruteForce: "For every matrix cell with 0, traverse its entire row and column in a copy of matrix and mark non-zero cells with a special placeholder. Then replace placeholders with 0. Time: O((N*M)*(N+M)), Space: O(N*M).",
          betterApproach: "Use two dummy 1D tracking arrays: row[N] and col[M] initialized to 0. In first pass, mark row[i] = 1 and col[j] = 1 whenever matrix[i][j] == 0. In second pass, set matrix[i][j] = 0 if row[i] or col[j] is 1. Time: O(2*N*M), Space: O(N + M).",
          optimalSolution: "In-place matrix flagging: Use the first row and first column of the matrix itself as the dummy arrays. Use a separate variable col0 = 1 for the 0th column. Traverse and update from (1, 1) backward. Time: O(2*N*M), Space: O(1)."
        },
        { leetcodeId: 202, title: 'Happy Number', slug: 'happy-number', difficulty: 'EASY', pattern: 'Fast & Slow / Set', topic: 'Math & Geometry' },
        {
          leetcodeId: 66,
          title: 'Plus One',
          slug: 'plus-one',
          difficulty: 'EASY',
          pattern: 'Elementary Addition',
          topic: 'Math & Geometry',
          articleUrl: "https://takeuforward.org/arrays/find-the-row-with-maximum-number-of-1s/",
          youtubeUrl: "https://youtu.be/SCz-1TtYxDI",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 50,
          title: 'Pow(x, n)',
          slug: 'powx-n',
          difficulty: 'MEDIUM',
          pattern: 'Binary Exponentiation',
          topic: 'Math & Geometry',
          articleUrl: "https://takeuforward.org/data-structure/implement-powxn-x-raised-to-the-power-n/",
          youtubeUrl: "https://youtu.be/l0YC3876qxg",
        },
        {
          leetcodeId: 43,
          title: 'Multiply Strings',
          slug: 'multiply-strings',
          difficulty: 'MEDIUM',
          pattern: 'Elementary Multiplication',
          topic: 'Math & Geometry',
          articleUrl: "https://takeuforward.org/data-structure/find-second-smallest-and-second-largest-element-in-an-array/",
          youtubeUrl: "https://youtu.be/37E9ckMDdTk?t=810",
        },
        { leetcodeId: 2013, title: 'Detect Squares', slug: 'detect-squares', difficulty: 'MEDIUM', pattern: 'Hash Map Geometry', topic: 'Math & Geometry' },
      ],
    },
    {
      title: 'Bit Manipulation',
      problems: [
        {
          leetcodeId: 136,
          title: 'Single Number',
          slug: 'single-number',
          difficulty: 'EASY',
          pattern: 'XOR',
          topic: 'Bit Manipulation',
          articleUrl: "https://takeuforward.org/arrays/find-the-number-that-appears-once-and-the-other-numbers-twice/",
          youtubeUrl: "https://youtu.be/bYWLJb3vCWY?t=1369",
        },
        { leetcodeId: 191, title: 'Number of 1 Bits', slug: 'number-of-1-bits', difficulty: 'EASY', pattern: 'Brian Kernighan', topic: 'Bit Manipulation' },
        { leetcodeId: 338, title: 'Counting Bits', slug: 'counting-bits', difficulty: 'EASY', pattern: 'Bit DP', topic: 'Bit Manipulation' },
        { leetcodeId: 190, title: 'Reverse Bits', slug: 'reverse-bits', difficulty: 'EASY', pattern: 'Bit Shifting', topic: 'Bit Manipulation' },
        { leetcodeId: 268, title: 'Missing Number', slug: 'missing-number', difficulty: 'EASY', pattern: 'XOR / Gauss Sum', topic: 'Bit Manipulation' },
        {
          leetcodeId: 371,
          title: 'Sum of Two Integers',
          slug: 'sum-of-two-integers',
          difficulty: 'MEDIUM',
          pattern: 'Bitwise Add without +',
          topic: 'Bit Manipulation',
          articleUrl: "https://takeuforward.org/data-structure/factorial-of-a-number-iterative-and-recursive",
          youtubeUrl: "https://www.youtube.com/watch?v=69ZCDFy-OUo&list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9&index=3",
        },
        {
          leetcodeId: 7,
          title: 'Reverse Integer',
          slug: 'reverse-integer',
          difficulty: 'MEDIUM',
          pattern: 'Modulo Overflow Check',
          topic: 'Bit Manipulation',
          articleUrl: "https://takeuforward.org/maths/reverse-digits-of-a-number/",
          youtubeUrl: "https://youtu.be/1xNbjMdbjug?t=930",
          optimalSolution: "Optimal Approach (Math Modulo): Single-pass traversal maintaining invariant state variables, two pointers, or mathematical formula. Time: O(N), Space: O(1)."
        },
      ],
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. STRIVER A2Z DSA SHEET (Official takeUforward Curriculum: 18 Steps, 460 Problems)
// ─────────────────────────────────────────────────────────────────────────────
export const STRIVER_A2Z: RoadmapSheet = {
  id: 'striverA2Z',
  title: 'Striver A2Z DSA Sheet',
  badge: 'Comprehensive Roadmap',
  description: 'Complete step-by-step beginner to advanced Data Structures & Algorithms sheet by Striver (takeUforward) with Brute, Better, and Optimal solutions.',
  topics: striverCompleteTopics as unknown as SheetTopic[],
};

// 3. NEETCODE 250
// ─────────────────────────────────────────────────────────────────────────────
// Combines NeetCode 150 + supplementary key high-frequency interview problems
export const NEETCODE_250: RoadmapSheet = {
  id: 'neetcode250',
  title: 'NeetCode 250',
  badge: 'Complete 250',
  description: 'The expanded NeetCode collection covering comprehensive interview patterns and edge cases.',
  topics: [
    ...NEETCODE_150.topics,
    {
      title: 'Supplementary Masterclass Problems',
      problems: [
        {
          leetcodeId: 2996,
          title: 'Smallest Missing Integer Greater Than Sequential Prefix Sum',
          slug: 'smallest-missing-integer-greater-than-sequential-prefix-sum',
          difficulty: 'EASY',
          pattern: 'Sequential Prefix + Hash Set',
          topic: 'Arrays & Hashing',
          articleUrl: "https://takeuforward.org/data-structure/find-the-repeating-and-missing-numbers/",
          youtubeUrl: "https://youtu.be/2D0D8HE6uak",
          optimalSolution: "Optimal Approach (Prefix & Math): Single-pass traversal maintaining invariant state variables, two pointers, or mathematical formula. Time: O(N), Space: O(1)."
        },
        { leetcodeId: 58, title: 'Length of Last Word', slug: 'length-of-last-word', difficulty: 'EASY', pattern: 'String Scanning', topic: 'Arrays & Hashing' },
        {
          leetcodeId: 14,
          title: 'Longest Common Prefix',
          slug: 'longest-common-prefix',
          difficulty: 'EASY',
          pattern: 'Horizontal Scan',
          topic: 'Arrays & Hashing',
          articleUrl: "https://takeuforward.org/data-structure/longest-common-prefix",
        },
        {
          leetcodeId: 28,
          title: 'Find the Index of the First Occurrence in a String',
          slug: 'find-the-index-of-the-first-occurrence-in-a-string',
          difficulty: 'EASY',
          pattern: 'Two Pointers / KMP',
          topic: 'Two Pointers',
          articleUrl: "https://takeuforward.org/data-structure/4-sum-find-quads-that-add-up-to-a-target-value/",
          youtubeUrl: "https://youtu.be/eD95WRfh81c",
        },
        {
          leetcodeId: 26,
          title: 'Remove Duplicates from Sorted Array',
          slug: 'remove-duplicates-from-sorted-array',
          difficulty: 'EASY',
          pattern: 'Two Pointers',
          topic: 'Two Pointers',
          articleUrl: "https://takeuforward.org/data-structure/remove-duplicates-in-place-from-sorted-array/",
          youtubeUrl: "https://youtu.be/37E9ckMDdTk?t=1887",
        },
        {
          leetcodeId: 27,
          title: 'Remove Element',
          slug: 'remove-element',
          difficulty: 'EASY',
          pattern: 'In-place Overwrite',
          topic: 'Two Pointers',
          articleUrl: "https://takeuforward.org/data-structure/3-sum-find-triplets-that-add-up-to-a-zero/",
          youtubeUrl: "https://youtu.be/DhFh8Kw7ymk",
        },
        { leetcodeId: 209, title: 'Minimum Size Subarray Sum', slug: 'minimum-size-subarray-sum', difficulty: 'MEDIUM', pattern: 'Sliding Window', topic: 'Sliding Window' },
        { leetcodeId: 71, title: 'Simplify Path', slug: 'simplify-path', difficulty: 'MEDIUM', pattern: 'Stack Parsing', topic: 'Stack' },
        {
          leetcodeId: 394,
          title: 'Decode String',
          slug: 'decode-string',
          difficulty: 'MEDIUM',
          pattern: 'Nested Stack',
          topic: 'Stack',
          articleUrl: "https://takeuforward.org/data-structure/largest-odd-number-in-a-string",
        },
        {
          leetcodeId: 69,
          title: 'Sqrt(x)',
          slug: 'sqrtx',
          difficulty: 'EASY',
          pattern: 'Binary Search',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/data-structure/search-in-a-sorted-2d-matrix/",
          youtubeUrl: "https://youtu.be/ZYpYur0znng",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 162,
          title: 'Find Peak Element',
          slug: 'find-peak-element',
          difficulty: 'MEDIUM',
          pattern: 'Binary Search',
          topic: 'Binary Search',
          articleUrl: "https://takeuforward.org/data-structure/peak-element-in-array/",
          youtubeUrl: "https://youtu.be/cXxmbemS6XM",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 876,
          title: 'Middle of the Linked List',
          slug: 'middle-of-the-linked-list',
          difficulty: 'EASY',
          pattern: 'Fast & Slow',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/find-middle-element-in-a-linked-list/",
          youtubeUrl: "https://youtu.be/7LjQ57RqgEc?si=ir_rRDio38rhamU_",
        },
        {
          leetcodeId: 83,
          title: 'Remove Duplicates from Sorted List',
          slug: 'remove-duplicates-from-sorted-list',
          difficulty: 'EASY',
          pattern: 'Pointer Invariant',
          topic: 'Linked List',
          articleUrl: "https://takeuforward.org/data-structure/minimum-in-rotated-sorted-array/",
          youtubeUrl: "https://youtu.be/nhEMDKMB44g",
          optimalSolution: "Binary Search: Maintain search boundaries low and high. Calculate mid = low + (high - low) / 2. Discard half of the search space at each step based on sorted invariant. Time: O(log N), Space: O(1)."
        },
        {
          leetcodeId: 94,
          title: 'Binary Tree Inorder Traversal',
          slug: 'binary-tree-inorder-traversal',
          difficulty: 'EASY',
          pattern: 'Traversal',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/inorder-traversal-of-binary-tree/",
          youtubeUrl: "https://youtu.be/Z_NEgBgbRVI",
        },
        {
          leetcodeId: 101,
          title: 'Symmetric Tree',
          slug: 'symmetric-tree',
          difficulty: 'EASY',
          pattern: 'Mirror DFS',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/check-for-symmetrical-binary-tree/",
          youtubeUrl: "https://www.youtube.com/watch?v=nKggNAiEpBE",
        },
        {
          leetcodeId: 111,
          title: 'Minimum Depth of Binary Tree',
          slug: 'minimum-depth-of-binary-tree',
          difficulty: 'EASY',
          pattern: 'BFS Level',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/strivers-a2z-dsa-course/",
          youtubeUrl: "https://youtu.be/9GMECGQgWrQ",
        },
        {
          leetcodeId: 112,
          title: 'Path Sum',
          slug: 'path-sum',
          difficulty: 'EASY',
          pattern: 'DFS Target Reduction',
          topic: 'Trees',
          articleUrl: "https://takeuforward.org/data-structure/serialize-and-deserialize-a-binary-tree/",
          youtubeUrl: "https://youtu.be/-YbXySKJsX8",
        },
        { leetcodeId: 108, title: 'Convert Sorted Array to Binary Search Tree', slug: 'convert-sorted-array-to-binary-search-tree', difficulty: 'EASY', pattern: 'BST Balanced Divide & Conquer', topic: 'Trees' },
        {
          leetcodeId: 785,
          title: 'Is Graph Bipartite?',
          slug: 'is-graph-bipartite',
          difficulty: 'MEDIUM',
          pattern: '2-Coloring BFS',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/graph/bipartite-graph-dfs-implementation/",
          youtubeUrl: "https://youtu.be/KG5YFfR0j8A",
        },
        {
          leetcodeId: 1091,
          title: 'Shortest Path in Binary Matrix',
          slug: 'shortest-path-in-binary-matrix',
          difficulty: 'MEDIUM',
          pattern: '8-Directional BFS',
          topic: 'Graphs',
          articleUrl: "https://takeuforward.org/data-structure/g-36-shortest-distance-in-a-binary-maze/",
          youtubeUrl: "https://www.youtube.com/watch?v=U5Mw4eyUmw4&list=PLgUwDviBIf0oE3gA41TKO2H5bHpPd7fzn&ind",
        },
        {
          leetcodeId: 64,
          title: 'Minimum Path Sum',
          slug: 'minimum-path-sum',
          difficulty: 'MEDIUM',
          pattern: 'Grid DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/minimum-path-sum-in-a-grid-dp-10/",
          youtubeUrl: "https://youtu.be/_rgTlyky1uQ",
        },
        {
          leetcodeId: 120,
          title: 'Triangle',
          slug: 'triangle',
          difficulty: 'MEDIUM',
          pattern: 'Bottom-up DP',
          topic: '2-D Dynamic Programming',
          articleUrl: "https://takeuforward.org/data-structure/minimum-path-sum-in-triangular-grid-dp-11/",
          youtubeUrl: "https://www.youtube.com/watch?v=SrP-PiLSYC0",
        },
      ],
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. GEEKSFORGEEKS DSA (Official GfG Tutorial Roadmap: 28 Steps, 555 Articles & Problems)
// ─────────────────────────────────────────────────────────────────────────────
export const GEEKSFORGEEKS_DSA: RoadmapSheet = {
  id: 'geeksforgeeks',
  title: 'GeeksforGeeks DSA',
  badge: 'GFG Roadmap',
  description: 'Complete step-by-step Data Structures & Algorithms tutorial and interview preparation roadmap by GeeksforGeeks covering 28 comprehensive topics from Fundamentals, Mathematics, Patterns, Recursion, Arrays, Strings to Range Queries.',
  topics: gfgCompleteTopics as unknown as SheetTopic[],
};

export const ALL_SHEETS: RoadmapSheet[] = [NEETCODE_150, STRIVER_A2Z, NEETCODE_250, GEEKSFORGEEKS_DSA];

// ─────────────────────────────────────────────────────────────────────────────
// UTILITIES & PROGRESS CALCULATORS (Client-Side, 0 DB queries)
// ─────────────────────────────────────────────────────────────────────────────

export interface SheetProgress {
  sheetId: string;
  sheetTitle: string;
  totalProblems: number;
  solvedCount: number;
  dueCount: number;
  percentage: number;
  easySolved: number;
  easyTotal: number;
  medSolved: number;
  medTotal: number;
  hardSolved: number;
  hardTotal: number;
  topicProgress: {
    title: string;
    step?: string;
    total: number;
    solved: number;
    dueCount: number;
    percentage: number;
  }[];
}

/**
 * Checks if a user solved problem matches a sheet problem
 */
export function isProblemInSheet(userProb: Problem, sheetProb: SheetProblem): boolean {
  const userSlug = (userProb.slug || (userProb.title ? userProb.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '')).toLowerCase().trim();
  const sheetSlug = sheetProb.slug ? sheetProb.slug.toLowerCase().trim() : '';

  // 1. Slug match
  if (userSlug && sheetSlug && userSlug === sheetSlug) {
    return true;
  }

  // 2. LeetCode URL slug match
  if (sheetProb.url && sheetProb.url.includes('leetcode.com/problems/')) {
    const urlMatch = sheetProb.url.match(/leetcode\.com\/problems\/([^/?#]+)/);
    if (urlMatch && userSlug === urlMatch[1].toLowerCase().trim()) {
      return true;
    }
  }

  // 3. Exact normalized alphanumeric title match
  const userNorm = userProb.title ? userProb.title.toLowerCase().replace(/[^a-z0-9]/g, '') : '';
  const sheetNorm = sheetProb.title ? sheetProb.title.toLowerCase().replace(/[^a-z0-9]/g, '') : '';
  if (userNorm && sheetNorm && userNorm === sheetNorm) {
    return true;
  }

  // 4. Numeric ID match ONLY if slugs and titles are compatible (not conflicting!)
  if (userProb.leetcodeId && userProb.leetcodeId > 0 && sheetProb.leetcodeId > 0) {
    if (userProb.leetcodeId === sheetProb.leetcodeId) {
      if (userSlug && sheetSlug && userSlug !== sheetSlug) {
        return false; // False collision between different problems!
      }
      return true;
    }
  }

  return false;
}

/**
 * Finds the matching solved user problem for a sheet problem
 */
export function findUserSolvedMatch(sheetProb: SheetProblem, userProblems: Problem[]): Problem | undefined {
  return userProblems.find((u) => isProblemInSheet(u, sheetProb));
}

/**
 * Computes live sheet progress without making any database queries
 */
export function calculateSheetProgress(sheet: RoadmapSheet, userProblems: Problem[]): SheetProgress {
  const now = Date.now();

  let totalProblems = 0;
  let solvedCount = 0;
  let dueCount = 0;

  let easyTotal = 0;
  let easySolved = 0;
  let medTotal = 0;
  let medSolved = 0;
  let hardTotal = 0;
  let hardSolved = 0;

  const topicProgress = sheet.topics.map((t) => {
    let tSolved = 0;
    let tDue = 0;

    for (const prob of t.problems) {
      totalProblems++;
      if (prob.difficulty === 'EASY') easyTotal++;
      else if (prob.difficulty === 'MEDIUM') medTotal++;
      else if (prob.difficulty === 'HARD') hardTotal++;

      const match = findUserSolvedMatch(prob, userProblems);
      if (match) {
        solvedCount++;
        tSolved++;
        if (prob.difficulty === 'EASY') easySolved++;
        else if (prob.difficulty === 'MEDIUM') medSolved++;
        else if (prob.difficulty === 'HARD') hardSolved++;

        const isDue = match.nextReview ? new Date(match.nextReview).getTime() <= now : false;
        if (isDue) {
          dueCount++;
          tDue++;
        }
      }
    }

    const tTotal = t.problems.length;
    const tPct = tTotal > 0 ? Math.round((tSolved / tTotal) * 100) : 0;

    return {
      title: t.title,
      step: t.step,
      total: tTotal,
      solved: tSolved,
      dueCount: tDue,
      percentage: tPct,
    };
  });

  const percentage = totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0;

  return {
    sheetId: sheet.id,
    sheetTitle: sheet.title,
    totalProblems,
    solvedCount,
    dueCount,
    percentage,
    easySolved,
    easyTotal,
    medSolved,
    medTotal,
    hardSolved,
    hardTotal,
    topicProgress,
  };
}

/**
 * Constructs a fully hydrated Problem object combining authentic curriculum content
 * (TakeUForward / NeetCode) with any personal user submission metrics and code.
 */
export function hydrateSheetProblemData(
  sp: SheetProblem,
  sheet: RoadmapSheet,
  step?: string,
  match?: Problem
): Problem {
  const curriculum = getStriverArticleData(sp);

  const bruteApproach = curriculum.bruteForce || curriculum.approaches?.find(a => a.tag === 'BRUTE' || a.type?.toLowerCase().includes('brute'));
  const betterApproach = curriculum.betterApproach || curriculum.approaches?.find(a => a.tag === 'BETTER' || a.type?.toLowerCase().includes('better'));
  const optApproach = curriculum.optimalSolution || curriculum.approaches?.find(a => a.tag === 'OPTIMAL' || a.type?.toLowerCase().includes('optimal')) || curriculum.approaches?.[curriculum.approaches.length - 1];

  const formatApproach = (app: typeof bruteApproach, label: string) => {
    if (!app) return undefined;
    let text = app.intuition || '';
    if (app.algorithmSteps && app.algorithmSteps.length > 0) {
      text += `\n\n${label} Steps:\n` + app.algorithmSteps.join('\n');
    }
    if (app.timeComplexity || app.spaceComplexity) {
      text += `\n\nComplexity: Time: ${app.timeComplexity || 'O(N)'} | Space: ${app.spaceComplexity || 'O(1)'}`;
    }
    return text;
  };

  const isBinarySearchStubOnNonBs = Boolean(
    sp.optimalSolution &&
    sp.optimalSolution.includes('Binary Search: Maintain search boundaries') &&
    !sp.title.toLowerCase().includes('search') &&
    !sp.pattern.toLowerCase().includes('binary')
  );

  const bruteForceText = (bruteApproach && bruteApproach.intuition)
    ? formatApproach(bruteApproach, 'Brute Force Algorithm')
    : (sp.bruteForce && !isTextStub(sp.bruteForce))
    ? sp.bruteForce
    : formatApproach(bruteApproach, 'Brute Force Algorithm');

  const betterApproachText = (betterApproach && betterApproach.intuition)
    ? formatApproach(betterApproach, 'Better Approach Optimization')
    : (sp.betterApproach && !isTextStub(sp.betterApproach))
    ? sp.betterApproach
    : formatApproach(betterApproach, 'Better Approach Optimization');

  const optimalSolutionText = (!isBinarySearchStubOnNonBs && optApproach && optApproach.intuition)
    ? formatApproach(optApproach, 'Optimal Algorithm')
    : (sp.optimalSolution && !isTextStub(sp.optimalSolution) && !isBinarySearchStubOnNonBs)
    ? sp.optimalSolution
    : formatApproach(optApproach, 'Optimal Algorithm');

  const fullStatement = (!isTextStub(curriculum.statement) && curriculum.statement && curriculum.statement.length > 15)
    ? curriculum.statement
    : (match?.statement && !isTextStub(match.statement) && match.statement.length > 15)
    ? match.statement
    : (match?.description && !isTextStub(match.description) && match.description.length > 15 && !match.description.includes('<!--'))
    ? match.description
    : `Solve ${sp.title} using the optimal ${sp.pattern || 'algorithm'} strategy.`;

  const solutionCode: Record<string, string> = {};
  if (optApproach?.code?.cpp) solutionCode.cpp = optApproach.code.cpp;
  if (optApproach?.code?.python) solutionCode.python = optApproach.code.python;
  if (optApproach?.code?.typescript) solutionCode.typescript = optApproach.code.typescript;
  if (optApproach?.code?.java) solutionCode.java = optApproach.code.java;

  // If optimal code missing some language, check other approaches
  for (const app of curriculum.approaches || []) {
    if (!solutionCode.cpp && app.code?.cpp) solutionCode.cpp = app.code.cpp;
    if (!solutionCode.python && app.code?.python) solutionCode.python = app.code.python;
    if (!solutionCode.typescript && app.code?.typescript) solutionCode.typescript = app.code.typescript;
    if (!solutionCode.java && app.code?.java) solutionCode.java = app.code.java;
  }

  const userCode = (match?.code && !isCodeStub(match.code) && !isSyntheticHallucinatedCode(match.code))
    ? match.code
    : undefined;

  const userLang = match?.language || 'cpp';

  const mappedApproaches = (curriculum.approaches || []).map((app, idx) => ({
    id: app.id || `approach-${idx}`,
    name: app.name,
    type: app.type,
    tag: app.tag,
    badgeColor: app.badgeColor,
    intuition: app.intuition,
    algorithmSteps: app.algorithmSteps,
    timeComplexity: app.timeComplexity,
    spaceComplexity: app.spaceComplexity,
    code: {
      cpp: app.code?.cpp || '',
      java: app.code?.java || '',
      python: app.code?.python || '',
      typescript: app.code?.typescript || '',
    },
  }));

  const bruteForceCode = bruteApproach?.code ? {
    cpp: bruteApproach.code.cpp || '',
    java: bruteApproach.code.java || '',
    python: bruteApproach.code.python || '',
    typescript: bruteApproach.code.typescript || '',
  } : undefined;

  const betterApproachCode = betterApproach?.code ? {
    cpp: betterApproach.code.cpp || '',
    java: betterApproach.code.java || '',
    python: betterApproach.code.python || '',
    typescript: betterApproach.code.typescript || '',
  } : undefined;

  const optimalSolutionCode = optApproach?.code ? {
    cpp: optApproach.code.cpp || '',
    java: optApproach.code.java || '',
    python: optApproach.code.python || '',
    typescript: optApproach.code.typescript || '',
  } : undefined;

  return {
    id: match?.id || `roadmap-${sheet.id}-${sp.leetcodeId}`,
    leetcodeId: sp.leetcodeId,
    title: sp.title,
    slug: sp.slug,
    difficulty: sp.difficulty,
    pattern: sp.pattern || curriculum.pattern || 'Algorithm',
    topics: Array.from(new Set([...(match?.topics || []), sp.topic, step].filter(Boolean) as string[])),
    description: fullStatement,
    statement: fullStatement,
    code: userCode,
    language: userLang,
    status: match?.status || 'NEW',
    solvedAt: match?.solvedAt,
    createdAt: match?.createdAt || new Date().toISOString(),
    interval: match?.interval ?? 1,
    repetition: match?.repetition ?? 0,
    efactor: match?.efactor ?? 2.5,
    nextReview: match?.nextReview ?? new Date().toISOString(),
    recallScore: match?.recallScore,
    reviewHistory: match?.reviewHistory || [],
    runtime: match?.runtime,
    runtimePercentile: match?.runtimePercentile,
    memory: match?.memory,
    memoryPercentile: match?.memoryPercentile,
    aiExplained: match?.aiExplained || false,
    bruteForce: bruteForceText,
    betterApproach: betterApproachText,
    optimalSolution: optimalSolutionText,
    articleUrl: sp.articleUrl || curriculum.articleUrl,
    youtubeUrl: sp.youtubeUrl || curriculum.youtubeUrl,
    sheetId: sheet.id,
    sheetTitle: sheet.title,
    sheetStep: step,
    subcategory: sp.subcategory,
    summary: `LeetCode #${sp.leetcodeId}: ${sp.title} (${sp.difficulty}) - ${sp.pattern}`,
    examples: (curriculum.examples && curriculum.examples.length > 0) ? curriculum.examples : (match?.examples || []),
    constraints: (curriculum.constraints && curriculum.constraints.length > 0) ? curriculum.constraints : undefined,
    isTheory: curriculum.isTheory,
    strategy: optApproach?.algorithmSteps && optApproach.algorithmSteps.length > 0 ? optApproach.algorithmSteps : (match?.strategy || []),
    intuition: optApproach?.intuition || (optimalSolutionText ? `Optimal Strategy:\n${optimalSolutionText}` : ''),
    edgeCases: curriculum.edgeCases && curriculum.edgeCases.length > 0 ? curriculum.edgeCases : ['Empty or single element inputs', 'Boundary duplicates'],
    timeComplexity: optApproach?.timeComplexity || sp.timeComplexity || 'O(N)',
    spaceComplexity: optApproach?.spaceComplexity || sp.spaceComplexity || 'O(1)',
    solutionCode,
    approaches: mappedApproaches,
    bruteForceCode,
    betterApproachCode,
    optimalSolutionCode,
  };
}

/**
 * Filters user solved problems by sheet or topic for targeted revision sessions.
 * Complete authentic TakeUForward and NeetCode data is attached without corrupting user submissions.
 */
export function filterSolvedProblemsBySheet(
  sheet: RoadmapSheet,
  userProblems: Problem[],
  topicTitle?: string,
  mode: 'solved' | 'all' | 'due' = 'solved'
): Problem[] {
  const targetTopic = topicTitle
    ? sheet.topics.find((t) => {
        const normT = t.title.toLowerCase().replace(/[^a-z0-9]/g, '');
        const normTarget = topicTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanTarget = topicTitle.toLowerCase().replace(/^step\s*\d+[\s:.-]*/i, '').trim();
        const normCleanTarget = cleanTarget.replace(/[^a-z0-9]/g, '');
        return (
          normT === normTarget ||
          normT === normCleanTarget ||
          t.title.toLowerCase() === topicTitle.toLowerCase() ||
          t.title.toLowerCase() === cleanTarget ||
          normTarget.includes(normT) ||
          normT.includes(normTarget) ||
          (t.step && (topicTitle.toLowerCase().includes(t.step.toLowerCase()) || t.step.toLowerCase().includes(topicTitle.toLowerCase())))
        );
      })
    : undefined;

  const targetSheetProblems = targetTopic
    ? targetTopic.problems
    : sheet.topics.flatMap((t) => t.problems);

  const now = Date.now();
  const results: Problem[] = [];
  const seenIds = new Set<string>();

  for (const sp of targetSheetProblems) {
    const match = findUserSolvedMatch(sp, userProblems);
    const parentTopic = targetTopic || sheet.topics.find((t) => t.problems.some((p) => p.leetcodeId === sp.leetcodeId));

    if (match) {
      const isDue = match.nextReview ? new Date(match.nextReview).getTime() <= now : false;
      if (mode === 'due' && !isDue) continue;

      const mergedId = match.id || `sheet-${sheet.id}-${sp.leetcodeId}`;
      if (!seenIds.has(mergedId)) {
        seenIds.add(mergedId);
        results.push(hydrateSheetProblemData(sp, sheet, parentTopic?.step, match));
      }
    } else if (mode === 'all') {
      // In 'all' mode, include unsolved roadmap problems as interactive revision/study cards
      const fallbackId = `roadmap-${sheet.id}-${sp.leetcodeId}`;
      if (!seenIds.has(fallbackId)) {
        seenIds.add(fallbackId);
        results.push(hydrateSheetProblemData(sp, sheet, parentTopic?.step));
      }
    }
  }

  // If solved mode requested with a specific step, but 0 solved in this step yet:
  // Gracefully fallback to all problems in this step so the user can study rather than hitting an empty screen!
  if (mode === 'solved' && targetTopic && results.length === 0 && targetSheetProblems.length > 0) {
    return targetSheetProblems.map((sp) => hydrateSheetProblemData(sp, sheet, targetTopic.step));
  }

  return results;
}

/**
 * Constructs a complete, valid Problem object for an unsolved roadmap problem
 * ensuring authentic TakeUForward or NeetCode curriculum is loaded.
 */
export function createFallbackProblem(prob: SheetProblem, sheet?: RoadmapSheet, step?: string): Problem {
  return hydrateSheetProblemData(prob, sheet || STRIVER_A2Z, step);
}
