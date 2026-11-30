/**
 * Authentic Striver's A2Z DSA Sheet Solutions Library
 * Contains exact Striver TakeUForward intuition, algorithms, and multi-language code
 * (C++, Java, Python, TypeScript) for all A2Z and NeetCode roadmap problems.
 */

import { StriverProblemData, StriverApproach } from './striverSolutions/types';
import { ARRAY_SOLUTIONS } from './striverSolutions/arrays';
import { BINARY_SEARCH_SOLUTIONS as STRIVER_BS } from './striverSolutions/binarySearch';
import { LINKED_LIST_SOLUTIONS as STRIVER_LL } from './striverSolutions/linkedList';
import { STRING_SOLUTIONS } from './striverSolutions/strings';
import { STACK_QUEUE_SOLUTIONS } from './striverSolutions/stacksQueues';
import { SLIDING_WINDOW_SOLUTIONS as STRIVER_SW } from './striverSolutions/slidingWindow';
import { TREE_SOLUTIONS as STRIVER_TREES } from './striverSolutions/trees';
import { GRAPH_SOLUTIONS as STRIVER_GRAPHS } from './striverSolutions/graphs';
import { DP_SOLUTIONS as STRIVER_DP } from './striverSolutions/dynamicProgramming';
import { GREEDY_HEAP_TRIE_SOLUTIONS } from './striverSolutions/greedyHeapsTries';

// Enhanced domain modules
import { BASICS_SOLUTIONS } from './solutions/basicsSolutions';
import { SORTING_SOLUTIONS } from './solutions/sortingSolutions';
import { ARRAYS_SOLUTIONS } from './solutions/arraysSolutions';
import { TWO_POINTERS_SOLUTIONS } from './solutions/twoPointersSolutions';
import { SLIDING_WINDOW_SOLUTIONS } from './solutions/slidingWindowSolutions';
import { STACK_SOLUTIONS } from './solutions/stackSolutions';
import { STACKS_QUEUES_ENHANCED_SOLUTIONS } from './solutions/stacksQueuesSolutions';
import { BINARY_SEARCH_SOLUTIONS } from './solutions/binarySearchSolutions';
import { LINKED_LIST_SOLUTIONS } from './solutions/linkedListSolutions';
import { TREES_SOLUTIONS } from './solutions/treesSolutions';
import { TREES_BST_ENHANCED_SOLUTIONS } from './solutions/treesBstSolutions';
import { DP_SOLUTIONS } from './solutions/dpSolutions';
import { DP_ENHANCED_SOLUTIONS } from './solutions/dpEnhancedSolutions';
import { GRAPHS_SOLUTIONS } from './solutions/graphsSolutions';
import { GRAPHS_ENHANCED_SOLUTIONS } from './solutions/graphsEnhancedSolutions';
import { INTERVALS_SOLUTIONS } from './solutions/intervalsSolutions';
import { BACKTRACKING_SOLUTIONS } from './solutions/backtrackingSolutions';
import { RECURSION_BACKTRACKING_SOLUTIONS } from './solutions/recursionBacktrackingSolutions';
import { HEAP_SOLUTIONS } from './solutions/heapSolutions';
import { HEAPS_ENHANCED_SOLUTIONS } from './solutions/heapsEnhancedSolutions';
import { GREEDY_SOLUTIONS } from './solutions/greedySolutions';
import { GREEDY_ENHANCED_SOLUTIONS } from './solutions/greedyEnhancedSolutions';
import { BIT_SOLUTIONS } from './solutions/bitSolutions';
import { BIT_MANIPULATION_SOLUTIONS } from './solutions/bitManipulationSolutions';
import { TRIE_SOLUTIONS } from './solutions/trieSolutions';
import { TRIES_ENHANCED_SOLUTIONS } from './solutions/triesEnhancedSolutions';
import { ADVANCED_STRINGS_SOLUTIONS } from './solutions/advancedStringsSolutions';
import { NEETCODE_SUPPLEMENTARY_SOLUTIONS } from './solutions/neetcodeSupplementarySolutions';
import { STRIVER_SUPPLEMENTARY_SOLUTIONS } from './solutions/striverSupplementarySolutions';

export type { StriverProblemData, StriverApproach } from './striverSolutions/types';

function isSyntheticDummyEntry(v: StriverProblemData): boolean {
  if (!v) return true;
  const optInt = v.optimalSolution?.intuition || '';
  const bruteInt = v.bruteForce?.intuition || '';
  const betterInt = v.betterApproach?.intuition || '';
  const stmt = v.statement || '';

  if (
    stmt.includes('canonical TakeUForward algorithmic strategy') ||
    stmt.includes('implement the optimal algorithmic solution using the') ||
    optInt.includes('canonical TakeUForward algorithmic strategy') ||
    bruteInt.includes('Exhaustively inspect all possible combinations') ||
    betterInt.includes('Pre-process the input with sorting, a frequency Hash Map')
  ) {
    return true;
  }

  const optCode = v.optimalSolution?.code?.cpp || '';
  const bruteCode = v.bruteForce?.code?.cpp || '';
  if (
    optCode.includes('// Optimal Algorithm Strategy implementation') ||
    bruteCode.includes('// Brute force check')
  ) {
    return true;
  }

  return false;
}

function synthesizeApproachesIfNeeded(v: StriverProblemData): StriverApproach[] | undefined {
  if (Array.isArray(v.approaches) && v.approaches.length > 0) {
    // Check if approaches have dummy stubs
    const isDummy = v.approaches.some(
      (a) =>
        a.intuition?.includes('Exhaustively inspect all possible combinations') ||
        a.code?.cpp?.includes('// Brute force check') ||
        a.code?.cpp?.includes('// Optimal Algorithm Strategy implementation')
    );
    if (!isDummy) {
      return v.approaches;
    }
  }

  const apps: StriverApproach[] = [];
  if (v.bruteForce && v.bruteForce.code) {
    apps.push({
      title: v.bruteForce.title || 'Brute Force Approach',
      type: 'Brute Force',
      intuition: v.bruteForce.intuition,
      steps: v.bruteForce.steps || [],
      timeComplexity: v.bruteForce.timeComplexity || 'O(N^2)',
      spaceComplexity: v.bruteForce.spaceComplexity || 'O(1)',
      code: v.bruteForce.code,
    });
  }
  if (v.betterApproach && v.betterApproach.code) {
    apps.push({
      title: v.betterApproach.title || 'Better Approach',
      type: 'Better Approach',
      intuition: v.betterApproach.intuition,
      steps: v.betterApproach.steps || [],
      timeComplexity: v.betterApproach.timeComplexity || 'O(N)',
      spaceComplexity: v.betterApproach.spaceComplexity || 'O(1)',
      code: v.betterApproach.code,
    });
  }
  if (v.optimalSolution && v.optimalSolution.code) {
    apps.push({
      title: v.optimalSolution.title || 'Optimal Solution',
      type: 'Optimal Approach',
      intuition: v.optimalSolution.intuition,
      steps: v.optimalSolution.steps || [],
      timeComplexity: v.optimalSolution.timeComplexity || 'O(N)',
      spaceComplexity: v.optimalSolution.spaceComplexity || 'O(1)',
      code: v.optimalSolution.code,
    });
  }

  return apps.length > 0 ? apps : undefined;
}

function mergeSolutions(...sources: Record<string, StriverProblemData>[]): Record<string, StriverProblemData> {
  const result: Record<string, StriverProblemData> = {};
  for (const src of sources) {
    if (!src) continue;
    for (const [k, v] of Object.entries(src)) {
      if (!v || isSyntheticDummyEntry(v)) continue;

      const approaches = synthesizeApproachesIfNeeded(v);
      const cleanedEntry: StriverProblemData = {
        ...v,
        approaches: approaches || v.approaches,
      };

      const existing = result[k];
      if (!existing) {
        result[k] = cleanedEntry;
      } else {
        result[k] = {
          ...existing,
          ...cleanedEntry,
          statement: cleanedEntry.statement || existing.statement,
          examples:
            Array.isArray(cleanedEntry.examples) && cleanedEntry.examples.length > 0
              ? cleanedEntry.examples
              : existing.examples,
          constraints:
            Array.isArray(cleanedEntry.constraints) && cleanedEntry.constraints.length > 0
              ? cleanedEntry.constraints
              : existing.constraints,
          isTheory: cleanedEntry.isTheory ?? existing.isTheory,
          bruteForce: cleanedEntry.bruteForce || existing.bruteForce,
          betterApproach: cleanedEntry.betterApproach || existing.betterApproach,
          optimalSolution: cleanedEntry.optimalSolution || existing.optimalSolution,
          approaches: cleanedEntry.approaches || existing.approaches,
        };
      }
    }
  }
  return result;
}

export const STRIVER_SOLUTIONS_LIBRARY: Record<string, StriverProblemData> = mergeSolutions(
  // Hand-curated TakeUForward authentic solutions
  STRIVER_SUPPLEMENTARY_SOLUTIONS,
  BASICS_SOLUTIONS,
  SORTING_SOLUTIONS,
  ARRAY_SOLUTIONS,
  STRIVER_BS,
  STRIVER_LL,
  STRING_SOLUTIONS,
  ADVANCED_STRINGS_SOLUTIONS,
  STACK_QUEUE_SOLUTIONS,
  STACKS_QUEUES_ENHANCED_SOLUTIONS,
  STRIVER_SW,
  STRIVER_TREES,
  TREES_BST_ENHANCED_SOLUTIONS,
  STRIVER_GRAPHS,
  GRAPHS_ENHANCED_SOLUTIONS,
  STRIVER_DP,
  DP_ENHANCED_SOLUTIONS,
  GREEDY_HEAP_TRIE_SOLUTIONS,
  TRIES_ENHANCED_SOLUTIONS,
  HEAPS_ENHANCED_SOLUTIONS,
  GREEDY_ENHANCED_SOLUTIONS,
  BIT_MANIPULATION_SOLUTIONS,
  RECURSION_BACKTRACKING_SOLUTIONS,

  // Enhanced NeetCode & Core modules
  ARRAYS_SOLUTIONS,
  TWO_POINTERS_SOLUTIONS,
  SLIDING_WINDOW_SOLUTIONS,
  STACK_SOLUTIONS,
  BINARY_SEARCH_SOLUTIONS,
  LINKED_LIST_SOLUTIONS,
  TREES_SOLUTIONS,
  DP_SOLUTIONS,
  GRAPHS_SOLUTIONS,
  INTERVALS_SOLUTIONS,
  BACKTRACKING_SOLUTIONS,
  HEAP_SOLUTIONS,
  GREEDY_SOLUTIONS,
  BIT_SOLUTIONS,
  TRIE_SOLUTIONS,
  NEETCODE_SUPPLEMENTARY_SOLUTIONS
);
