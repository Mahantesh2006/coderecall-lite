import { enhanceProblemWithKnownSolution, isCodeStub, isSyntheticHallucinatedCode } from './problemLibrary';
import { Problem } from './types';
import { generateGeminiExplanation, CodeWalkthroughStep } from './gemini';

export interface AIEnrichmentResult {
  intuition: string;
  bruteForce: string;
  betterApproach: string;
  optimalSolution: string;
  dryRun: string;
  strategy: string[];
  timeComplexity: string;
  spaceComplexity: string;
  edgeCases: string[];
  commonMistakes: string[];
  keyLearningPoints: string[];
  patternRecognition: string;
  interviewDiscussion: string;
  codeWalkthrough?: CodeWalkthroughStep[];
  code?: string;
  solutionCode?: {
    python?: string;
    typescript?: string;
    java?: string;
    cpp?: string;
    [key: string]: unknown;
  };
}

export function inferPatternFromDescription(
  title: string,
  description?: string,
  fallbackPattern?: string,
  topics?: string[],
  language?: string
): string {
  const text = `${title} ${description || ''}`.toLowerCase();
  const topicsText = (topics || []).join(' ').toLowerCase();
  const lang = (language || '').toLowerCase();

  // ── SQL / Database detection (check first — language is the strongest signal) ──
  const isSQLLanguage = lang === 'mysql' || lang === 'postgresql' || lang === 'mssql' || lang === 'oracle' || lang === 'sqlite' || lang === 'sql';
  const isSQLTopic = topicsText.includes('database') || topicsText.includes('sql');
  const isSQLInDescription = /sql schema|create table|table:/i.test(description || '') && !lang && !topicsText.length;

  if (isSQLLanguage || isSQLTopic || isSQLInDescription) {
    if (/(\brank\b|row_number|dense_rank|\blag\b|\blead\b|ntile|window function|over\s*\(|top\s*(three|\d+|n)|highest\s*\d+)/i.test(text)) return 'SQL Window Functions';
    if (/(\bcte\b|common table expression|\bwith\s+\w+\s+as\b|recursive)/.test(text)) return 'SQL CTEs';
    if (/(self[- ]join|\bjoin\b.*\bjoin\b|multiple.*join|n[+]?1|employees.*managers|department.*salary)/.test(text)) return 'SQL Joins';
    if (/(\bgroup by\b|\bhaving\b|aggregate|count|sum\(|avg\(|max\(|min\(|duplicate)/i.test(text)) return 'SQL Aggregation';
    if (/(subquery|\bexists\b|\bnot exists\b|\bin\s*\(select|correlated)/.test(text)) return 'SQL Subqueries';
    if (/(\bunion\b|\bintersect\b|\bexcept\b)/.test(text)) return 'SQL Set Operations';
    return 'Database / SQL';
  }

  // ── 1. Iconic Problem Titles (Absolute highest confidence) ──
  const titleLower = title.toLowerCase();
  if (/\b(flood fill|floodfill|number of islands|island|rotting oranges?|word ladder|clone graph|course schedule|surrounded regions|pacific atlantic|walls and gates|01 matrix|shortest path|network delay)\b/i.test(titleLower)) return 'Graph Traversal / Grid DFS';
  if (/\b(jump game|gas station|lemonade change|assign cookies|candy)\b/i.test(titleLower)) return 'Greedy';
  if (/\b(longest palindrome)\b/i.test(titleLower)) return 'Hash Table / Frequency Counting';
  if (/\b(word break|climbing stairs|coin change|house robber|longest increasing subsequence|knapsack|edit distance|unique paths|target sum|decode ways|maximum subarray|palindromic substrings)\b/i.test(titleLower)) return 'Dynamic Programming';
  if (/\b(binary search|search in rotated|first bad version|find peak|koko eating|capacity to ship|split array largest sum|search a 2d matrix|find minimum in rotated)\b/i.test(titleLower)) return 'Binary Search';
  if (/\b(longest substring without|min window|minimum window|longest repeating character|max consecutive ones|fruit into baskets)\b/i.test(titleLower)) return 'Sliding Window';
  if (/\b(container with most water|3sum|4sum|trapping rain|move zeroes|remove duplicates from sorted|valid palindrome|sort colors|boats to save people)\b/i.test(titleLower)) return 'Two Pointers';
  if (/\b(valid parentheses|daily temperatures|largest rectangle in histogram|online stock span|car fleet|evaluate reverse polish|min stack|asteroid collision|crawler log|baseball game|remove k digits)\b/i.test(titleLower)) return 'Stack / Simulation';
  if (/\b(reverse linked list|merge two sorted lists|reorder list|middle of the linked list|remove nth node|palindrome linked list|lru cache|add two numbers|copy list with random)\b/i.test(titleLower)) return 'Linked List';
  if (/\b(maximum depth of binary tree|invert binary tree|diameter of binary tree|lowest common ancestor|populating next right|validate binary search tree|construct binary tree)\b/i.test(titleLower)) return 'Binary Tree';
  if (/\b(kth largest|top k frequent|merge k sorted|find median from data stream|task scheduler|reorganize string|k closest)\b/i.test(titleLower)) return 'Heap / Priority Queue';
  if (/\b(merge intervals|insert interval|non-overlapping intervals|meeting rooms|minimum number of arrows)\b/i.test(titleLower)) return 'Intervals';
  if (/\b(combination sum|subsets|permutations|word search|n-queens|palindrome partitioning|letter combinations|generate parentheses|sudoku)\b/i.test(titleLower)) return 'Backtracking';
  if (/\b(single number|number of 1 bits|counting bits|reverse bits|hamming distance)\b/i.test(titleLower)) return 'Bit Manipulation';
  if (/\b(implement trie|prefix tree|design add and search words)\b/i.test(titleLower)) return 'Trie';
  if (/\b(redundant connection|number of connected components|accounts merge)\b/i.test(titleLower)) return 'Union Find / Disjoint Set';
  if (/\b(spiral matrix|rotate image|set matrix zeroes|diagonal traverse)\b/i.test(titleLower)) return 'Matrix Traversal';
  if (/\b(two sum|contains duplicate|majority element|group anagram|ransom note|isomorphic)\b/i.test(titleLower)) return 'Hash Map';

  // ── 2. If explicit specific pattern was provided (e.g. from Striver sheet), normalize it ──
  const genericLabels = /^(array|string|algorithm|general|other|easy|medium|hard|ds & algo|data structures & algorithms)$/i;
  if (fallbackPattern && !genericLabels.test(fallbackPattern.trim())) {
    const p = fallbackPattern.trim();
    if (/binary search/i.test(p)) return 'Binary Search';
    if (/two pointer/i.test(p)) return 'Two Pointers';
    if (/sliding window/i.test(p)) return 'Sliding Window';
    if (/tree|bst/i.test(p)) return 'Binary Tree';
    if (/graph|bfs|dfs|grid|flood/i.test(p)) return 'Graph Traversal / Grid DFS';
    if (/linked list/i.test(p)) return 'Linked List';
    if (/monotonic stack|stack/i.test(p)) return 'Stack / Simulation';
    if (/heap|priority queue/i.test(p)) return 'Heap / Priority Queue';
    if (/interval/i.test(p)) return 'Intervals';
    if (/backtrack/i.test(p)) return 'Backtracking';
    if (/dynamic programming|\bdp\b/i.test(p)) return 'Dynamic Programming';
    if (/greedy/i.test(p)) return 'Greedy';
    if (/trie|prefix tree/i.test(p)) return 'Trie';
    if (/bit manipulation|bitwise/i.test(p)) return 'Bit Manipulation';
    if (/union find|disjoint set|dsu/i.test(p)) return 'Union Find / Disjoint Set';
    if (/matrix/i.test(p)) return 'Matrix Traversal';
    if (/hash table|hash map/i.test(p)) return 'Hash Map';
    return p;
  }

  // ── 3. Check LeetCode Topics Tags (Highest ground-truth confidence) ──
  // Check Graph/Grid DFS/BFS first if grid/matrix or graph is involved
  if (topicsText.includes('graph') ||
      ((topicsText.includes('depth-first search') || topicsText.includes('breadth-first search')) && (topicsText.includes('matrix') || /grid|island|cell|matrix|board/i.test(text)))) {
    return 'Graph Traversal / Grid DFS';
  }
  if (topicsText.includes('trie') && (text.includes('trie') || text.includes('prefix') || text.includes('word search ii'))) return 'Trie';
  if (topicsText.includes('union find') || topicsText.includes('disjoint set')) return 'Union Find / Disjoint Set';
  if (topicsText.includes('binary tree') || topicsText.includes('binary search tree') || topicsText.includes('tree')) return 'Binary Tree';
  if (topicsText.includes('linked list')) return 'Linked List';
  if (topicsText.includes('heap (priority queue)') || topicsText.includes('heap') || topicsText.includes('priority queue')) return 'Heap / Priority Queue';
  if (topicsText.includes('monotonic stack')) return 'Stack / Simulation';
  if (topicsText.includes('backtracking')) return 'Backtracking';
  if (topicsText.includes('dynamic programming')) return 'Dynamic Programming';
  if (topicsText.includes('sliding window')) return 'Sliding Window';
  if (topicsText.includes('binary search')) return 'Binary Search';
  if (topicsText.includes('two pointers')) return 'Two Pointers';
  if (topicsText.includes('intervals')) return 'Intervals';
  if (topicsText.includes('bit manipulation')) return 'Bit Manipulation';
  if (topicsText.includes('stack')) return 'Stack / Simulation';
  if (topicsText.includes('greedy')) return 'Greedy';
  if (topicsText.includes('matrix') && !topicsText.includes('dynamic programming')) return 'Matrix Traversal';

  // ── 3. High-precision semantic matching from Title and Description ──
  // Specialized Structures
  if (/\b(trie|prefix tree|implement trie|word search ii|design add and search)\b/i.test(text)) return 'Trie';
  if (/\b(union find|disjoint set|dsu|connected components|redundant connection)\b/i.test(text)) return 'Union Find / Disjoint Set';

  // Binary Search (Check before Two Pointers to avoid 'sorted array' confusion)
  if (/\b(binary search|search in rotated|first bad version|find peak|koko eating|capacity to ship|split array largest sum|search a 2d matrix|find minimum in rotated)\b/i.test(text) ||
      (/\bsearch space\b/i.test(text) && /\bmonotonic\b/i.test(text))) {
    return 'Binary Search';
  }

  // Trees (Check before Two Pointers to avoid 'left/right pointer' confusion)
  if (/\b(binary tree|bst|inorder|preorder|postorder|level order|max depth|lowest common ancestor|diameter of binary tree|invert binary tree|same tree|subtree of another tree|validate binary search tree|kth smallest.*bst|construct binary tree|populating next right)\b/i.test(text)) {
    return 'Binary Tree';
  }

  // Linked List
  if (/\b(linked list|reverse linked|merge two sorted lists|reorder list|middle of the linked list|remove nth node|palindrome linked list|lru cache|add two numbers|copy list with random|listnode)\b/i.test(text)) {
    return 'Linked List';
  }

  // Graphs & Grid Traversal (DFS/BFS, Flood Fill, Islands)
  if (/\b(flood fill|floodfill|island|rotting oranges?|word ladder|clone graph|course schedule|surrounded regions|pacific atlantic|walls and gates|01 matrix|shortest path|cheapest flights|network delay|bipartite|topological sort)\b/i.test(text) ||
      (/\b(grid|matrix)\b/i.test(text) && /\b(dfs|bfs|row|col|boundary|recolor|component)\b/i.test(text))) {
    return 'Graph Traversal / Grid DFS';
  }

  // Sliding Window
  if (/\b(sliding window|longest substring without|min window|minimum window|longest repeating character|max consecutive ones|fruit into baskets)\b/i.test(text)) {
    return 'Sliding Window';
  }

  // Intervals
  if (/\b(merge intervals|insert interval|non-overlapping intervals|meeting rooms|minimum number of arrows)\b/i.test(text)) {
    return 'Intervals';
  }

  // Heap / Priority Queue
  if (/\b(kth largest|top k frequent|merge k sorted|find median from data stream|task scheduler|reorganize string|k closest|min-heap|max-heap|priority queue)\b/i.test(text)) {
    return 'Heap / Priority Queue';
  }

  // Backtracking
  if (/\b(combination sum|subsets|permutations|word search|n-queens|palindrome partitioning|letter combinations|generate parentheses|sudoku)\b/i.test(text)) {
    return 'Backtracking';
  }

  // Dynamic Programming
  if (/\b(climbing stairs|coin change|house robber|longest increasing subsequence|knapsack|edit distance|unique paths|target sum|decode ways|maximum subarray|word break|palindromic substrings)\b/i.test(text) ||
      (/\boptimal substructure\b/i.test(text) && /\boverlapping subproblems\b/i.test(text))) {
    return 'Dynamic Programming';
  }

  // Monotonic Stack / Stack (Ensure it is NOT just 'call stack' or 'recursion stack')
  if (/\b(monotonic stack|valid parentheses|daily temperatures|largest rectangle in histogram|online stock span|car fleet|evaluate reverse polish|min stack|asteroid collision|crawler log|baseball game|remove k digits)\b/i.test(text) ||
      (/(?<!call\s+|recursion\s+)\bstack\b/i.test(text) && /\b(push|pop|peek|lifo|bracket)\b/i.test(text))) {
    return 'Stack / Simulation';
  }

  // Two Pointers
  if (/\b(two pointers?|3sum|4sum|container with most water|trapping rain|move zeroes|remove duplicates from sorted|valid palindrome|sort colors|boats to save people)\b/i.test(text) ||
      (/\bleft and right\b/i.test(text) && /\bpointers?\b/i.test(text))) {
    return 'Two Pointers';
  }

  // Bit Manipulation
  if (/\b(bit manipulation|bitwise|number of 1 bits|counting bits|single number|reverse bits|hamming distance)\b/i.test(text)) {
    return 'Bit Manipulation';
  }

  // Greedy
  if (/\b(greedy|jump game|gas station|lemonade change|assign cookies)\b/i.test(text)) {
    return 'Greedy';
  }

  // Matrix Traversal
  if (/\b(spiral matrix|rotate image|set matrix zeroes|diagonal traverse|game of life)\b/i.test(text)) {
    return 'Matrix Traversal';
  }

  // Hash Map / Frequency Counting
  if (topicsText.includes('hash table') || topicsText.includes('hash map') || topicsText.includes('counting') ||
      /\b(two sum|contains duplicate|majority element|group anagram|ransom note|isomorphic|longest palindrome)\b/i.test(text)) {
    if (/longest palindrome|frequency/i.test(text)) return 'Hash Table / Frequency Counting';
    return 'Hash Map';
  }

  return fallbackPattern && !genericLabels.test(fallbackPattern) ? fallbackPattern : 'Algorithm';
}

/** Returns true if this pattern is SQL-based */
export function isSQLPattern(pattern: string): boolean {
  return pattern.startsWith('SQL') || pattern === 'Database / SQL';
}

// ─────────────────────────────────────────────────────────────────────────────
// SQL-specific helpers
// ─────────────────────────────────────────────────────────────────────────────

interface SQLCodeInfo {
  hasJoin: boolean;
  joinTypes: string[];
  hasGroupBy: boolean;
  hasHaving: boolean;
  hasWindowFn: boolean;
  windowFunctions: string[];
  hasCTE: boolean;
  hasSubquery: boolean;
  hasUnion: boolean;
  tables: string[];
  selectColumns: string[];
  rawSQL: string;
}

function parseSQLCode(code: string): SQLCodeInfo {
  const upper = code.toUpperCase();
  const joinTypes = ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN', 'CROSS JOIN', 'SELF JOIN']
    .filter(j => upper.includes(j));
  const windowFunctions = ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'LAG(', 'LEAD(', 'NTILE(', 'SUM(', 'AVG(', 'COUNT(']
    .filter(w => upper.includes(w.replace('(', '').toUpperCase()));

  // Extract table names (naive: words after FROM/JOIN)
  const tableMatches = Array.from(code.matchAll(/(?:FROM|JOIN)\s+([\w]+)/gi));
  const tables = Array.from(new Set(tableMatches.map(m => m[1])));

  // Extract SELECT columns
  const selectMatch = code.match(/SELECT\s+([\s\S]+?)\s+FROM/i);
  const selectColumns = selectMatch
    ? selectMatch[1].split(',').map(s => s.trim().split(/\s+AS\s+/i).pop()!.trim()).slice(0, 5)
    : [];

  return {
    hasJoin: joinTypes.length > 0 || upper.includes('JOIN'),
    joinTypes,
    hasGroupBy: upper.includes('GROUP BY'),
    hasHaving: upper.includes('HAVING'),
    hasWindowFn: /OVER\s*\(/.test(upper),
    windowFunctions,
    hasCTE: /^\s*WITH\s+/m.test(upper),
    hasSubquery: (upper.match(/SELECT/g) || []).length > 1,
    hasUnion: upper.includes('UNION'),
    tables,
    selectColumns,
    rawSQL: code,
  };
}

function generateSQLSpecificSteps(title: string, pattern: string, code: string): string[] {
  const info = parseSQLCode(code);
  const mainTable = info.tables[0] || 'table1';
  const secondTable = info.tables[1] || 'table2';

  if (pattern === 'SQL Window Functions' || info.hasWindowFn) {
    return [
      `Use a window function (e.g. \`RANK() OVER (PARTITION BY dept ORDER BY salary DESC)\`) to compute rank/row number within each partition without collapsing rows — unlike \`GROUP BY\`, you keep every row.`,
      `The \`PARTITION BY\` clause resets the ranking for each group (e.g. each department). \`ORDER BY\` inside \`OVER()\` sets the ranking direction within the partition.`,
      `Wrap the window function in a CTE or subquery: \`WITH ranked AS (SELECT *, RANK() OVER (...) AS rk FROM ${mainTable})\` so you can filter on \`rk\` in the outer query.`,
      `In the outer \`SELECT\`, apply \`WHERE rk = 1\` (or \`<= N\`) to extract the top-N rows per partition.`,
      `Key: \`RANK\` leaves gaps after ties; \`DENSE_RANK\` doesn't; \`ROW_NUMBER\` is always unique — choose based on how ties should be handled.`,
    ];
  }

  if (pattern === 'SQL CTEs' || info.hasCTE) {
    return [
      `Define a Common Table Expression (CTE) with \`WITH cte_name AS (SELECT ...)\` to name an intermediate result set and keep the query readable.`,
      `Reference \`${mainTable}\` in the CTE to compute the intermediate aggregation or filtered set once, then reuse it in the main query without repeating the subquery.`,
      `Chain multiple CTEs: \`WITH cte1 AS (...), cte2 AS (SELECT ... FROM cte1 ...)\` to build complex logic in readable, named steps.`,
      `For recursive problems (e.g. org hierarchy), use \`WITH RECURSIVE cte AS (base_case UNION ALL recursive_case)\` to traverse parent-child trees.`,
      `In the final \`SELECT\`, join or filter against the CTE as if it were a real table — the engine materializes it once.`,
    ];
  }

  if (pattern === 'SQL Joins' || info.hasJoin) {
    const joinType = info.joinTypes[0] || 'LEFT JOIN';
    return [
      `Identify the relationship: \`${mainTable}\` and \`${secondTable}\` share a key column (e.g. \`id\`, \`employee_id\`). A \`${joinType}\` keeps all rows from the left table even when no match exists on the right.`,
      `Write \`${joinType} ${secondTable} ON ${mainTable}.id = ${secondTable}.${mainTable}_id\` to combine the two tables on their shared key.`,
      `For self-joins (e.g. employee ↔ manager): alias the same table twice — \`FROM ${mainTable} e JOIN ${mainTable} m ON e.manager_id = m.id\`.`,
      `Apply \`WHERE\` or \`HAVING\` after the join to filter on computed or joined columns (e.g. \`WHERE m.salary > e.salary\`).`,
      `\`SELECT\` only the required columns. Use table aliases (\`e.name\`, \`m.name\`) to disambiguate identically-named columns from both tables.`,
    ];
  }

  if (pattern === 'SQL Aggregation' || info.hasGroupBy) {
    return [
      `Use \`GROUP BY column\` to collapse rows with the same value into one row per group, then apply aggregate functions (\`COUNT\`, \`SUM\`, \`AVG\`, \`MAX\`, \`MIN\`) to each group.`,
      `Every column in \`SELECT\` that is NOT inside an aggregate function MUST appear in \`GROUP BY\` — otherwise the query is invalid.`,
      `To filter on aggregated values, use \`HAVING aggregate_fn(...) > threshold\` (not \`WHERE\`, which runs before grouping).`,
      `Example for "${title}": \`SELECT ${info.selectColumns[0] || 'col'}, COUNT(*) AS cnt FROM ${mainTable} GROUP BY ${info.selectColumns[0] || 'col'} HAVING cnt > 1\`.`,
      `Performance: ensure the \`GROUP BY\` column is indexed. The engine sorts or hashes to form groups — O(N log N) for sort-based, O(N) average for hash-based aggregation.`,
    ];
  }

  if (pattern === 'SQL Subqueries' || info.hasSubquery) {
    return [
      `Write the inner \`SELECT\` first: \`SELECT MAX(salary) FROM ${mainTable}\` — this produces the scalar or set your outer query will compare against.`,
      `Reference the inner query in the outer \`WHERE\` clause: \`WHERE salary = (SELECT MAX(salary) FROM ${mainTable})\` to filter rows that match the computed value.`,
      `For correlated subqueries (row-by-row evaluation), reference the outer table inside the inner query: \`WHERE salary > (SELECT AVG(salary) FROM ${mainTable} WHERE department = e.department)\`.`,
      `Prefer \`NOT EXISTS\` over \`NOT IN\` when the subquery may return NULLs — \`NOT IN NULL\` always evaluates to UNKNOWN and filters out all rows.`,
      `Consider rewriting correlated subqueries as \`JOIN\` or \`WITH ... AS\` CTEs for better query planner optimization on large datasets.`,
    ];
  }

  // Generic SQL fallback
  return [
    `Identify the source tables and the relationship between them (foreign key, shared column).`,
    `Determine whether you need filtering (\`WHERE\`), grouping (\`GROUP BY\`), joining (\`JOIN\`), or a window function (\`OVER()\`) based on what the problem asks.`,
    `Write the \`SELECT\` clause last — first clarify what rows you need (\`FROM\` + \`JOIN\` + \`WHERE\`), then what columns to expose.`,
    `Apply \`ORDER BY\` only when the problem requires sorted output; it adds O(N log N) cost and is skipped by the engine otherwise.`,
    `Test with the given example input and verify NULLs, duplicates, and empty-table edge cases.`,
  ];
}

/**
 * Parse actual submitted code to extract variable names and structural patterns.
 */
function parseCodeForExplanation(code: string): {
  variables: string[];
  hasWhileLoop: boolean;
  hasForLoop: boolean;
  hasRecursion: boolean;
  hasHashMap: boolean;
  hasStack: boolean;
  hasDP: boolean;
  hasTwoPointers: boolean;
  hasSlidingWindow: boolean;
  returnStatement: string;
  firstLines: string[];
  functionSignature: string;
} {
  const lines = code.split('\n').map((l: string) => l.trim()).filter((l: string) => l.length > 0);
  const fullCode = code.toLowerCase();

  // Extract variable names from declarations
  const varPattern = /\b(int|long|bool|string|auto|let|const|var)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*[=;(]/g;
  const vars: string[] = [];
  let match;
  while ((match = varPattern.exec(code)) !== null) {
    const name = match[2];
    if (!['int','long','bool','string','auto','let','const','var','return','true','false','null','nullptr'].includes(name)) {
      vars.push(name);
    }
  }

  const funcLine = lines.find((l: string) =>
    l.includes('(') && l.includes(')') &&
    (l.includes('int ') || l.includes('bool ') || l.includes('string ') ||
     l.includes('vector') || l.includes('def ') || l.includes('function ') ||
     l.includes('public ') || l.includes('void '))
  ) || lines[0] || '';

  const returnLine = lines.find((l: string) => l.startsWith('return ')) || '';
  const returnStatement = returnLine.replace('return ', '').replace(';', '').trim();

  const meaningfulLines = lines.filter((l: string) =>
    !l.startsWith('class ') &&
    !l.startsWith('public:') &&
    !l.startsWith('private:') &&
    !l.startsWith('protected:') &&
    !l.startsWith('#include') &&
    !l.startsWith('using namespace') &&
    !l.startsWith('//') &&
    !l.startsWith('/*') &&
    !l.startsWith('*') &&
    l !== '{' && l !== '}' && l !== '};' &&
    l.length > 3
  ).slice(0, 6);

  const uniqueVars = Array.from(new Set(vars)).slice(0, 8);

  return {
    variables: uniqueVars,
    hasWhileLoop: /while\s*\(/.test(code),
    hasForLoop: /for\s*\(/.test(code) || /for\s+\w/.test(code),
    hasRecursion: lines.some((l: string) => {
      const fnName = funcLine.match(/\s(\w+)\s*\(/)?.[1] || '';
      return fnName.length > 2 && l.includes(`${fnName}(`);
    }),
    hasHashMap: /map|unordered_map|dict|hashmap|HashMap/i.test(code),
    hasStack: /stack|\.push\(|\.pop\(\)|deque/i.test(code),
    hasDP: /dp\[|memo\[|cache\[/.test(code),
    hasTwoPointers: /left.*right|right.*left|lo.*hi|hi.*lo/.test(fullCode) && /while|for/.test(fullCode),
    hasSlidingWindow: /(window|shrink|expand)/.test(fullCode) || (uniqueVars.includes('left') && uniqueVars.includes('right') && /\+\+/.test(code)),
    returnStatement,
    firstLines: meaningfulLines,
    functionSignature: funcLine,
  };
}

/**
 * Generate code-specific strategy steps by reading the actual submitted code.
 * References real variable names and code constructs.
 */
function generateCodeSpecificSteps(
  title: string,
  pattern: string,
  code: string
): string[] {
  const info = parseCodeForExplanation(code);
  const vars = info.variables;

  const leftVar  = vars.find((v: string) => /^(left|lo|l|start|i)$/.test(v)) || 'left';
  const rightVar = vars.find((v: string) => /^(right|hi|r|end|j)$/.test(v)) || 'right';
  const resVar   = vars.find((v: string) => /^(res|result|ans|maxWater|maxArea|max|min|count|sum|ret)$/.test(v)) || 'result';
  const mapVar   = vars.find((v: string) => /^(map|freq|count|seen|memo|cache|dp|hash)/.test(v)) || 'map';

  if (info.hasTwoPointers || pattern.includes('Two Pointer')) {
    return [
      `Initialize \`${leftVar} = 0\` and \`${rightVar} = n - 1\` as boundary pointers at opposite ends of the input.`,
      `Enter \`while (${leftVar} < ${rightVar})\`: evaluate the condition at both pointer positions and compute the current candidate value.`,
      `Update \`${resVar}\` whenever the current candidate is better than the best seen so far.`,
      `Move the pointer that gives a worse result inward — advance \`${leftVar}++\` or retreat \`${rightVar}--\` — to search for a better candidate. The key insight: moving the pointer with the smaller value can only improve results.`,
      `When \`${leftVar} >= ${rightVar}\`, all candidates are exhausted — return \`${resVar}\`.`,
    ];
  }

  if (info.hasSlidingWindow || pattern.includes('Sliding Window')) {
    return [
      `Initialize \`${leftVar} = 0\` as the window left boundary and \`${mapVar}\` to track elements currently inside the window.`,
      `Advance the right pointer, adding each new element to \`${mapVar}\` and expanding the window rightward.`,
      `When the window becomes invalid (e.g. \`${mapVar}\` contains a duplicate or exceeds size k), shrink from the left: remove \`arr[${leftVar}]\` from \`${mapVar}\`, then \`${leftVar}++\`.`,
      `After each valid expansion, update \`${resVar} = max(${resVar}, right - ${leftVar} + 1)\` to track the longest valid window.`,
      `Return \`${resVar}\` — each element enters and exits the window at most once, giving O(N) total time.`,
    ];
  }

  if (info.hasHashMap || pattern.includes('Hash')) {
    return [
      `Declare \`${mapVar}\` (hash map) to store elements you've already visited — this enables O(1) complement/frequency lookups.`,
      `Iterate through the input with index \`i\`. For each element, check if its required complement (\`target - nums[i]\`) already exists in \`${mapVar}\`.`,
      `If found: you have the answer — return the stored index/value from \`${mapVar}\` paired with the current index \`i\`.`,
      `If not found: store the current element as \`${mapVar}[nums[i]] = i\` for future iterations to look up.`,
      `This single O(N) pass replaces the O(N²) brute-force double loop — return the answer as soon as the complement is found.`,
    ];
  }

  if (info.hasDP || pattern.includes('Dynamic Programming')) {
    const dpVar = vars.find((v: string) => /^(dp|memo|cache|f)/.test(v)) || 'dp';
    return [
      `Define \`${dpVar}[i]\` as the optimal answer for the sub-problem ending at or up to index \`i\`.`,
      `Set base case(s): \`${dpVar}[0]\` (and \`${dpVar}[1]\` if needed) to the trivially correct starting value.`,
      `Fill the table iteratively: at each \`i\`, derive \`${dpVar}[i]\` from previously solved sub-states using the recurrence relation (e.g. \`${dpVar}[i] = max(${dpVar}[i-1] + nums[i], nums[i])\`).`,
      `Each state depends only on already-solved states — no redundant recursion, guaranteed O(N) time.`,
      `Return \`${dpVar}[n]\` or \`*max_element(${dpVar}, ${dpVar}+n)\` as the final answer.`,
    ];
  }

  if (pattern.includes('Binary Search')) {
    const loVar  = vars.find((v: string) => /^(lo|low|left|l|start)$/.test(v)) || 'lo';
    const hiVar  = vars.find((v: string) => /^(hi|high|right|r|end)$/.test(v)) || 'hi';
    const midVar = vars.find((v: string) => /^(mid|m)$/.test(v)) || 'mid';
    return [
      `Initialize \`${loVar} = 0\` and \`${hiVar} = n - 1\` as the search boundaries.`,
      `Compute \`${midVar} = ${loVar} + (${hiVar} - ${loVar}) / 2\` — integer midpoint, overflow-safe.`,
      `If \`arr[${midVar}]\` satisfies the condition: record \`${resVar} = ${midVar}\` and search the right half (\`${loVar} = ${midVar} + 1\`).`,
      `Otherwise discard the right half: \`${hiVar} = ${midVar} - 1\`, halving the search space each step.`,
      `When \`${loVar} > ${hiVar}\`, the loop exits — return \`${resVar}\` (or \`${loVar}\` for insertion-point problems).`,
    ];
  }

  if (info.hasStack || pattern.includes('Stack')) {
    const stackVar = vars.find((v: string) => /^(stack|st|stk|mono)/.test(v)) || 'stack';
    return [
      `Initialize an empty monotonic \`${stackVar}\` to track indices whose "next greater/smaller" element hasn't been found yet.`,
      `Iterate left to right. For each index \`i\`, while \`${stackVar}\` is non-empty and \`arr[${stackVar}.top()] < arr[i]\`, pop the top — \`i\` is its right boundary.`,
      `Use the popped index and the new top (left boundary) to compute the contribution to \`${resVar}\`.`,
      `Push \`i\` onto \`${stackVar}\` — it's now waiting for its own right boundary.`,
      `After the loop, any remaining elements in \`${stackVar}\` use the array end as their right boundary — process them and return \`${resVar}\`.`,
    ];
  }

  if (pattern.includes('Graph') || pattern.includes('Grid') || pattern.includes('Matrix') || pattern.includes('Flood Fill')) {
    return [
      `Validate coordinates: ensure current \`(r, c)\` is within grid boundaries and matches target traversal criteria (e.g. correct source color / unvisited).`,
      `Mark current cell: immediately update state or visited tracker to prevent infinite cycles.`,
      `Explore neighbors: systematically traverse all orthogonal directions (up, down, left, right) via recursive DFS or BFS queue.`,
      `Prune out-of-bounds or non-matching cells immediately at the start of each neighbor visit.`,
      `Return the transformed grid or accumulated component count once traversal of all connected cells completes.`,
    ];
  }

  if (pattern.includes('Tree')) {
    return [
      `Base case: if the current node is \`null\`, return the identity value (e.g., 0, null, or true).`,
      `Recursively traverse the left and right subtrees to compute sub-answers.`,
      `Combine the left and right subtree results according to the problem constraints (e.g. depth, path sum).`,
      `Update any global tracker if the current node's subtree combination establishes a new optimal answer.`,
      `Return the subtree's computed contribution back to the parent call.`,
    ];
  }

  if (pattern.includes('Linked List')) {
    return [
      `Initialize pointers (e.g. dummy head, \`prev = null\`, \`curr = head\`, or \`slow\` and \`fast\`) to traverse the list.`,
      `Traverse node-by-node: safely cache \`curr.next\` before modifying any link to avoid disconnecting the list.`,
      `Reassign pointers in-place without creating unnecessary copy nodes to maintain O(1) auxiliary space.`,
      `Advance pointers toward the tail until terminating condition (e.g. \`curr == null\` or runner detects collision) is reached.`,
      `Return the new head or dummy node's next pointer as the modified list head.`,
    ];
  }

  if (pattern.includes('Heap') || pattern.includes('Priority Queue')) {
    return [
      `Initialize a min-heap or max-heap depending on whether tracking top-k largest or smallest elements.`,
      `Stream through elements, pushing each candidate into the heap.`,
      `When the heap size exceeds \`k\`, pop the root element to maintain only the top-k optimal elements.`,
      `Continue through all elements — each heap operation takes O(log k) rather than O(N log N) full array sort.`,
      `The heap's root (or collected heap elements) yields the final answer in O(N log k) total time.`,
    ];
  }

  if (pattern.includes('Intervals')) {
    return [
      `Sort the intervals by their start coordinate (or end coordinate) to establish sequential timeline order.`,
      `Initialize the output with the first interval as the active candidate.`,
      `Iterate through remaining intervals: compare current interval's start with active candidate's end.`,
      `If overlapping (\`curr.start <= active.end\`), merge them by extending \`active.end = max(active.end, curr.end)\`.`,
      `If non-overlapping, commit active candidate to result and set current interval as the new active candidate.`,
    ];
  }

  if (pattern.includes('Backtracking')) {
    return [
      `Base case: check if the current path satisfies the goal (e.g. target length reached or sum met) — if so, save a copy to results.`,
      `Iterate through all feasible candidates at the current decision state.`,
      `Prune invalid candidates early to avoid wasting work on impossible branches.`,
      `Choose: add candidate to current path, make recursive call to explore next depth level.`,
      `Unchoose (backtrack): remove candidate from path to restore clean state for the next sibling choice.`,
    ];
  }

  if (pattern.includes('Bit Manipulation')) {
    return [
      `Identify the bitwise property that solves the problem (e.g. XOR cancellation \`x ^ x = 0\`, or bit isolation \`x & (-x)\`).`,
      `Initialize bit accumulator or bitmask to 0.`,
      `Iterate through elements or bit positions, applying bitwise operators (\`^\`, \`&\`, \`|\`, \`<<\`, \`>>\`) in O(1) time.`,
      `Compute the result directly in registers with zero auxiliary memory allocation.`,
      `Return the accumulated integer or bit count.`,
    ];
  }

  if (pattern.includes('Greedy')) {
    return [
      `Sort (or pre-process) the input to enable greedy local decisions (e.g. intervals by end time, tasks by deadline).`,
      `Iterate through elements, making the locally optimal choice at each step without reconsidering past decisions.`,
      `Maintain \`${resVar}\` to accumulate the greedy selections or running count.`,
      `After each greedy step, verify the invariant still holds — skip or update the current candidate if violated.`,
      `Return \`${resVar}\` after one pass — greedy local choices provably aggregate to the global optimum here.`,
    ];
  }

  if (pattern.includes('Trie')) {
    return [
      `Define a \`TrieNode\` structure with an array of child links (\`children[26]\`) and a terminal boolean flag \`isEndOfWord\`.`,
      `For \`insert(word)\`: iterate characters, descending through existing links or allocating new child nodes, marking the final node as end-of-word.`,
      `For \`search(word)\`: traverse character-by-character; return false if any branch is missing, otherwise check \`node.isEndOfWord\`.`,
      `For \`startsWith(prefix)\`: traverse prefix characters; return true as soon as all characters in the prefix match.`,
      `Prefix operations run in O(L) time proportional to word length L, completely independent of the total dictionary size.`,
    ];
  }

  if (pattern.includes('Union Find') || pattern.includes('Disjoint Set')) {
    return [
      `Initialize \`parent\` array where each element points to itself (\`parent[i] = i\`) and \`rank\`/\`size\` initialized to 1.`,
      `Implement \`find(i)\` with path compression: recursively point each visited node directly to the root for O(α(N)) future lookups.`,
      `Implement \`union(i, j)\` with union by rank/size: attach the shallower component under the deeper component root to keep trees flat.`,
      `Iterate through edges/connections: if \`find(u) == find(v)\`, a cycle or redundant connection is found; otherwise unite their components.`,
      `Return the number of connected components or the redundant edge in near-linear O(E * α(V)) time.`,
    ];
  }

  // Generic fallback — uses real variable names from the code
  return [
    `Initialize key variables${vars.length > 0 ? ` (\`${vars.slice(0, 3).join('`, `')}\`)` : ''} before the main loop.`,
    `${info.hasForLoop ? 'The `for` loop' : info.hasWhileLoop ? 'The `while` loop' : 'Iteration'} traverses the input, applying the core ${pattern} logic at each step.`,
    `At each iteration, evaluate the condition and update \`${resVar}\` if the current candidate is better.`,
    `${info.returnStatement ? `Return \`${info.returnStatement}\`` : 'Return the accumulated result'} — the final answer after traversal.`,
  ];
}

/** Detect if a string contains known generic boilerplate placeholder text. */
function isGenericBoilerplate(text: string): boolean {
  const genericPhrases = [
    'Initialize tracking variables and state structures tailored for',
    'Apply Array pattern logic to traverse and process the input elements efficiently',
    'Update boundaries, invariants, and intermediate results at each step',
    'Return the optimal computed result meeting all constraints',
    'state analysis to eliminate redundant evaluations',
    'Single-pass traversal computing result using',
  ];
  return genericPhrases.some(phrase => text.includes(phrase));
}

export function generateDetailedFallback(p: {
  title: string;
  leetcodeId?: number;
  pattern?: string;
  code?: string;
  language?: string;
  description?: string;
  topics?: string[];
}): AIEnrichmentResult {
  const inferredPattern = inferPatternFromDescription(p.title, p.description, p.pattern, p.topics, p.language);
  const realUserCode = p.code && !isCodeStub(p.code) && !isSyntheticHallucinatedCode(p.code) && p.code.trim().length > 10 ? p.code : undefined;

  // Generate code-specific strategy steps if we have real code
  let patternStrategy: string[];
  if (isSQLPattern(inferredPattern)) {
    // SQL: always use SQL-specific steps (code or no code)
    patternStrategy = generateSQLSpecificSteps(p.title, inferredPattern, realUserCode || '');
  } else if (realUserCode) {
    patternStrategy = generateCodeSpecificSteps(p.title, inferredPattern, realUserCode);
  } else {
    patternStrategy = [
      `Identify the core constraint in "${p.title}" that hints at the ${inferredPattern} approach.`,
      `Set up the required data structures and variables for the ${inferredPattern} traversal.`,
      `Iterate through the input, applying the ${inferredPattern} decision rule at each step.`,
      `Return the final accumulated answer after one complete traversal.`,
    ];
  }

  // Code-specific intuition, optimal, and dry-run text
  let intuitionText: string;
  let optimalText: string;
  let dryRunText: string;

  if (isSQLPattern(inferredPattern)) {
    // ── SQL-specific prose ──────────────────────────────────────────────────
    const sqlInfo = parseSQLCode(realUserCode || '');
    const mainTable = sqlInfo.tables[0] || 'source_table';

    if (inferredPattern === 'SQL Window Functions') {
      intuitionText = `Ranking problems can't use \`GROUP BY\` (which collapses rows). Instead, a window function (\`RANK() / DENSE_RANK() / ROW_NUMBER()\`) assigns a rank to each row within a partition while keeping all rows visible — then a outer filter selects the top-N rows per group.`;
      optimalText = `CTE + window function: \`WITH ranked AS (SELECT *, RANK() OVER (PARTITION BY group_col ORDER BY metric DESC) rk FROM ${mainTable}) SELECT * FROM ranked WHERE rk <= N\`. Runs in one pass — O(N log N) for sorting within partitions.`;
      dryRunText = `Example — Top salary per department:\n1. RANK() OVER (PARTITION BY dept ORDER BY salary DESC):\n   Engineering: Alice=1, Bob=2 | Sales: Carol=1\n2. WHERE rk = 1 → keeps Alice (Engineering), Carol (Sales)\nResult: one row per dept with highest salary.`;
    } else if (inferredPattern === 'SQL CTEs') {
      intuitionText = `A Common Table Expression (CTE) names an intermediate result so you can reference it like a real table. It makes multi-step logic readable — instead of nesting subqueries inside subqueries, each step has a name and builds on the previous.`;
      optimalText = `\`WITH step1 AS (...), step2 AS (SELECT ... FROM step1 ...) SELECT * FROM step2\`. The engine materializes each CTE once; subsequent references reuse the result. Equivalent in cost to a derived table but dramatically more readable.`;
      dryRunText = `Example — Employees earning more than their manager:\n1. CTE: compute manager salaries\n2. Main query: JOIN employees ON manager_id, filter WHERE emp.salary > mgr.salary\nResult: employees whose salary exceeds their direct manager's.`;
    } else if (inferredPattern === 'SQL Joins') {
      intuitionText = `SQL JOIN combines rows from two tables on a matching condition. A \`LEFT JOIN\` keeps every row from the left table even when no match exists on the right — perfect for "find employees WITHOUT a match" queries. A self-join treats the same table as two separate instances.`;
      optimalText = `\`SELECT e.name, m.name AS manager FROM ${mainTable} e LEFT JOIN ${mainTable} m ON e.manager_id = m.id WHERE condition\`. Index the join key (\`manager_id\`, \`id\`) for O(N) hash-join or O(N log N) merge-join performance.`;
      dryRunText = `Example — self-join for manager names:\nEmployee table: {id:1,name:'Alice',mgr:null},{id:2,name:'Bob',mgr:1}\nSELF JOIN ON e.manager_id = m.id:\n→ Bob's row: e={Bob,mgr=1}, m={Alice} → output 'Bob, Alice'\n→ Alice's row: no match (mgr=null) → excluded by INNER JOIN.`;
    } else if (inferredPattern === 'SQL Aggregation') {
      intuitionText = `\`GROUP BY\` collapses many rows into one row per group, letting aggregate functions (\`COUNT\`, \`SUM\`, \`AVG\`) operate on each group independently. \`HAVING\` then filters on those aggregated values — the equivalent of \`WHERE\` but applied after grouping.`;
      optimalText = `\`SELECT col, COUNT(*) cnt FROM ${mainTable} GROUP BY col HAVING COUNT(*) > 1\`. The engine builds a hash table of groups in O(N) average time, then applies the \`HAVING\` predicate to each group — much faster than a correlated subquery.`;
      dryRunText = `Example — find duplicate emails:\nInput: {1,a@b.com},{2,c@d.com},{3,a@b.com}\nGROUP BY email:\n  a@b.com → COUNT=2 ✓ (HAVING > 1)\n  c@d.com → COUNT=1 ✗\nOutput: a@b.com`;
    } else {
      intuitionText = `Apply SQL's relational model: identify the source table(s), the predicate that filters rows, and the aggregation or join that combines data. Write the query declaratively — state WHAT you want, not HOW to iterate.`;
      optimalText = `Use indexed columns in \`WHERE\` and \`JOIN\` conditions. Avoid \`SELECT *\` in production. Prefer \`EXISTS\` over \`IN\` for large subquery result sets. Use \`EXPLAIN\` to verify the query plan.`;
      dryRunText = `Trace the query with the given example rows: apply \`FROM\` → \`WHERE\` → \`GROUP BY\` → \`HAVING\` → \`SELECT\` → \`ORDER BY\` in that logical order.`;
    }
  } else if (realUserCode) {
    const info = parseCodeForExplanation(realUserCode);
    const resVar = info.variables.find((v: string) => /^(res|result|ans|maxWater|maxArea|max|min|count|sum|ret)$/.test(v)) || 'result';

    if (inferredPattern.includes('Two Pointer')) {
      intuitionText = `Instead of checking every pair (O(N²)), use two pointers from both ends. The key insight: moving the pointer at the smaller height inward is always at least as good — you can't do better by moving the taller one. This monotonic property lets you eliminate the inner loop entirely.`;
      optimalText = `Two pointers \`left=0\` and \`right=n-1\` converge inward. Each step: compute \`min(height[left], height[right]) * (right - left)\`, update \`${resVar}\`, then advance the smaller-height pointer. O(N) time, O(1) space.`;
      dryRunText = `Example: height = [1,8,6,2,5,4,8,3,7]\n` +
        `→ left=0(h=1), right=8(h=7): area=1*8=8 → ${resVar}=8. Move left++ (h[0]<h[8])\n` +
        `→ left=1(h=8), right=8(h=7): area=7*7=49 → ${resVar}=49. Move right-- (h[8]<h[1])\n` +
        `→ left=1(h=8), right=7(h=3): area=3*6=18 → no update. Move right--\n` +
        `→ Continue shrinking until left >= right → return ${resVar}=49`;
    } else if (inferredPattern.includes('Sliding Window')) {
      intuitionText = `Instead of re-examining every subarray from scratch, maintain a sliding window. Expand right to grow it; when the window becomes invalid (duplicate, size exceeded), shrink from the left. Each element enters and exits the window at most once → O(N) total.`;
      optimalText = `Sliding window with left pointer and frequency map. Expand right, absorb element into map. When map has duplicate/exceeds constraint: evict \`arr[left]\` from map, \`left++\`. Update \`${resVar}\` = max(${resVar}, right - left + 1). O(N) time, O(k) space.`;
      dryRunText = `Step-by-step:\n- right=0: add element, window valid → update ${resVar}\n- right=1: add element, window valid → update ${resVar}\n- right=2: duplicate found → shrink left until valid → update ${resVar}\n- Continue until right reaches end → return ${resVar}`;
    } else if (inferredPattern.includes('Hash')) {
      intuitionText = `Using a hash map turns the "did we see the complement before?" lookup from O(N) scan into O(1). By storing what we've already visited as we go, a single pass replaces the O(N²) brute-force double loop.`;
      optimalText = `Single O(N) pass: for each element at index \`i\`, check if \`target - nums[i]\` is in the hash map. If yes → answer found immediately. If no → store \`nums[i] → i\` in the map. O(N) time, O(N) space.`;
      dryRunText = `Example: nums=[2,7,11,15], target=9\n→ i=0: complement=7, not in map → map={2:0}\n→ i=1: complement=2, found at map[2]=0 → return [0, 1]\nTotal: 2 iterations, O(N) time`;
    } else if (inferredPattern.includes('Dynamic Programming')) {
      const dpVar = info.variables.find((v: string) => /^(dp|memo|cache|f)/.test(v)) || 'dp';
      intuitionText = `The key insight: the optimal answer for index \`i\` depends only on already-solved sub-problems. By storing those results in \`${dpVar}[]\`, we avoid re-computing them — turning exponential recursion into a linear table fill.`;
      optimalText = `Fill \`${dpVar}[i]\` bottom-up from the base case. Each cell uses the recurrence derived from the problem constraints. O(N) time, O(N) space (often reducible to O(1) with rolling variables).`;
      dryRunText = `Example trace:\n- Base: ${dpVar}[0]=${info.firstLines[0] || '?'}\n- Fill forward: ${dpVar}[i] = max(${dpVar}[i-1] + nums[i], nums[i])\n- Track running max → return final answer`;
    } else if (inferredPattern.includes('Stack') || inferredPattern.includes('Simulation')) {
      const depthVar = info.variables.find((v: string) => /^(depth|count|st|stack|ans|res|level|ops)$/.test(v)) || 'depth';
      intuitionText = `Simulate directory or operation traversal using LIFO stack semantics: moving to parent directory ("../") decreases depth (if > 0), remaining in current directory ("./") does nothing, and entering child directories increments depth. Using a single counter simulates the stack in O(1) auxiliary space.`;
      optimalText = `Single-pass simulation: maintain \`${depthVar}\` counter. If log is \`"../"\` decrement \`${depthVar}\` (floored at 0); if \`"./"\` continue; otherwise increment. Runs in O(N) time and O(1) space.`;
      dryRunText = `Step-by-step state trace:\n- Initialize \`${depthVar} = 0\`\n- Traverse logs evaluating boundary operations\n- Return final \`${depthVar}\``;
    } else if (inferredPattern.includes('Binary Search')) {
      intuitionText = `Instead of a linear scan in O(N), the search space exhibits a monotonic property (sorted values or condition feasibility). Checking the middle element allows discarding half the search space at each step, reducing time complexity exponentially from O(N) to O(log N).`;
      optimalText = `Binary search on range: maintain \`low\` and \`high\`. In each iteration, calculate \`mid = low + (high - low) / 2\`. If \`arr[mid]\` satisfies the predicate, record/shrink towards the target boundary; otherwise eliminate the invalid half. Terminates in O(log N) time and O(1) space.`;
      dryRunText = `Step-by-step trace:\n- Search space: [low=0, high=n-1]\n- Compute mid, evaluate condition at arr[mid]\n- Discard unpromising half: update low = mid + 1 or high = mid - 1\n- Converge: search terminates with optimal index in O(log N) steps`;
    } else if (inferredPattern.includes('Graph') || inferredPattern.includes('Grid') || inferredPattern.includes('Matrix') || inferredPattern.includes('Flood Fill')) {
      intuitionText = `Model the grid/graph as nodes and adjacent edges. To traverse or transform connected components (like Flood Fill or Island counting), visit the starting cell, update its state immediately to avoid re-visiting, and expand to all orthogonal valid neighbors via DFS recursion or BFS queue.`;
      optimalText = `Connected component traversal: explore cells from starting coordinates \`(r, c)\`. Verify boundary (\`0 <= r < rows\`, \`0 <= c < cols\`) and matching color/unvisited condition. Recolor or mark visited, then traverse 4-directionally. Runs in O(R * C) time where each cell is processed at most once.`;
      dryRunText = `Step-by-step coordinate trace:\n- Start at coordinate (sr, sc) with original color/state\n- Mark current cell visited or update to new target value\n- Recurse on 4 orthogonal neighbors: (sr+1, sc), (sr-1, sc), (sr, sc+1), (sr, sc-1)\n- Skip out-of-bounds or mismatched cells\n- Complete traversal when all reachable connected cells are updated`;
    } else if (inferredPattern.includes('Tree')) {
      intuitionText = `Tree problems decompose recursively into sub-problems on child nodes. By computing answers for the left and right subtrees and combining them at the root (divide and conquer or post-order traversal), we eliminate redundant traversals.`;
      optimalText = `Recursive tree traversal: base case handles null nodes. Recursively solve left and right children, combine results at current node (e.g. \`1 + max(left, right)\`), and return the combined subtree metric. Visits each node once in O(N) time and O(H) call stack space.`;
      dryRunText = `Step-by-step trace:\n- Start at root: recurse down toward leaf nodes\n- Base case: null child returns 0 / identity\n- Leaf node aggregates child returns and returns to parent\n- Bubble values up: parent computes final result from left and right subtrees`;
    } else if (inferredPattern.includes('Linked List')) {
      intuitionText = `Linked lists lack indexed access. We utilize pointer manipulation (e.g. fast & slow runners, dummy heads, or iterative reversing) to modify connections in-place without allocating auxiliary arrays.`;
      optimalText = `In-place pointer traversal: maintain reference pointers (\`prev\`, \`curr\`, \`next\`). Advance pointers while updating links in O(1) space, avoiding node copying. Runs in O(N) time.`;
      dryRunText = `Step-by-step pointer trace:\n- Initialize pointers: prev=null, curr=head\n- Cache curr.next, redirect pointer, advance prev and curr\n- Loop until curr reaches null → return new head in O(1) space`;
    } else if (inferredPattern.includes('Heap') || inferredPattern.includes('Priority Queue')) {
      intuitionText = `When searching for k-th extreme elements or streaming data, sorting entire arrays takes O(N log N). A heap bounded at size k maintains optimal candidates in O(log k) per element, yielding an optimal O(N log k) total time.`;
      optimalText = `Min/Max heap maintenance: stream elements through a priority queue bounded at size k. Pop root whenever size exceeds k. After one pass, the heap contains the desired optimal elements. O(N log k) time, O(k) space.`;
      dryRunText = `Step-by-step trace:\n- Initialize heap of capacity k\n- Add elements one by one; when size > k, evict root\n- Final state: heap contains top-k candidates, root is the k-th boundary`;
    } else if (inferredPattern.includes('Intervals')) {
      intuitionText = `Sorting intervals by start coordinate transforms a 2D overlap problem into a linear sweep: an interval can only overlap with its neighbor if \`current.start <= previous.end\`.`;
      optimalText = `Sort intervals by start coordinate. Iterate and compare current interval with previous. If overlapping, merge bounds (\`end = max(prev.end, curr.end)\`); if disjoint, commit previous to result and advance. O(N log N) time for sorting, O(N) space.`;
      dryRunText = `Step-by-step trace:\n- Sort intervals by start time\n- Interval 0 becomes active candidate\n- Compare next interval start with candidate end → merge if overlapping, append if disjoint\n- Continue through all intervals → return merged list`;
    } else if (inferredPattern.includes('Backtracking')) {
      intuitionText = `Systematically explore candidate solutions along a decision tree. Prune invalid branches early, make a choice, recurse deeper, and undo the choice (backtrack) upon returning to evaluate alternative paths without state corruption.`;
      optimalText = `Recursive backtracking with state reversal: evaluate base case (target reached or candidate complete). Loop through valid choices at depth, append choice, recurse, then pop choice. Time O(b^d) bounded by constraint pruning, O(d) recursion stack space.`;
      dryRunText = `Step-by-step state trace:\n- Path=[]: choose candidate 1 → Path=[1]\n- Recurse to next level: choose candidate 2 → Path=[1, 2]\n- Base case met: add [1, 2] to results\n- Backtrack: remove 2, explore alternate candidate at current level`;
    } else if (inferredPattern.includes('Bit Manipulation')) {
      intuitionText = `Numbers are stored as binary bit vectors. Bitwise operators (XOR, AND, OR, shifts) allow checking flags, counting set bits, or canceling duplicate pairs in O(1) hardware operations with zero extra memory.`;
      optimalText = `Direct bitwise evaluation: apply bitwise identities (such as \`x ^ x = 0\`, \`x & (x - 1)\` to clear lowest set bit). Runs in O(1) or O(log N) bit operations with O(1) auxiliary space.`;
      dryRunText = `Step-by-step trace:\n- Initialize bit accumulator = 0\n- For each value x, apply bitwise operation (e.g. acc ^= x)\n- Duplicates cancel out (x ^ x = 0), leaving unique result\n- Return accumulated binary value`;
    } else if (inferredPattern.includes('Greedy')) {
      intuitionText = `At each step, make the locally optimal choice that looks best right now without reconsidering past decisions. Because the problem exhibits optimal substructure and greedy-choice property, local choices guarantee the global optimum.`;
      optimalText = `Greedy linear traversal: sort or scan input, selecting the best valid candidate at each index and updating running result. O(N log N) if sorting needed, O(N) traversal, O(1) extra space.`;
      dryRunText = `Step-by-step trace:\n- Evaluate candidates sequentially\n- Pick best immediate choice satisfying constraint\n- Accumulate in \`${resVar}\` and advance\n- Return total optimal selection`;
    } else if (inferredPattern.includes('Trie')) {
      intuitionText = `Standard hash maps require O(L) string comparison and cannot perform prefix matching. A Trie (prefix tree) shares common prefixes across words, enabling prefix lookups and auto-completion in O(L) time proportional to word length.`;
      optimalText = `Trie tree traversal: root branches into 26 alphabet children. Traverse node-by-node along word characters. O(L) insertion and search time where L is word length, with prefix sharing saving space.`;
      dryRunText = `Step-by-step trace:\n- Insert "apple": root → 'a' → 'p' → 'p' → 'l' → 'e' (set isEnd = true)\n- Search "app": node exists, but isEnd is false → return false\n- StartsWith "app": prefix path exists → return true`;
    } else if (inferredPattern.includes('Union Find') || inferredPattern.includes('Disjoint Set')) {
      intuitionText = `Determining dynamic connectivity or detecting cycles in an undirected graph requires grouping vertices into disjoint components. Disjoint Set Union (DSU) with path compression and union by rank provides near-constant O(α(N)) amortized operations.`;
      optimalText = `Disjoint Set Union (DSU): maintain \`parent\` and \`rank\` arrays. For each edge (u, v), check if \`find(u) == find(v)\`. If equal, a cycle is detected or redundant connection found; otherwise unite components with \`union(u, v)\`. Runs in O(E * α(V)) time.`;
      dryRunText = `Step-by-step trace:\n- Initialize parent: [0, 1, 2, 3], components = 4\n- Edge (0, 1): find(0) != find(1) → union(0, 1), components = 3\n- Edge (1, 2): find(1) != find(2) → union(1, 2), components = 2\n- Edge (0, 2): find(0) == find(2) → cycle detected!`;
    } else {
      intuitionText = `The key insight for "${p.title}": ${inferredPattern} eliminates redundant work. Instead of a naive O(N²) approach, maintain state variables to resolve each sub-problem in O(1) time during a single pass.`;
      optimalText = `${inferredPattern} approach: iterate through elements once, updating \`${resVar}\` at each step according to the invariant. Returns \`${resVar}\` in O(N) time with minimal extra space.`;
      dryRunText = `Step-by-step state trace for "${p.title}":\n- Initialize result accumulator (\`${resVar}\`) and loop invariants\n- Iterate through input elements, evaluating candidate values against constraints\n- Update running state and record optimal candidate\n- Traversal complete → return accumulated \`${resVar}\``;
    }
  } else {
    intuitionText = `To solve "${p.title}" optimally, apply ${inferredPattern} to eliminate redundant evaluations and achieve efficient linear performance.`;
    optimalText = `${inferredPattern} approach: single-pass traversal with O(N) time and O(1) or O(N) extra space.`;
    dryRunText = `Trace input elements step-by-step, updating state variables according to the ${inferredPattern} rules at each step.`;
  }

  const dummyProb: Problem = {
    id: `temp-${Date.now()}`,
    leetcodeId: p.leetcodeId || 1,
    title: p.title,
    slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    difficulty: 'MEDIUM',
    pattern: inferredPattern,
    summary: p.title,
    examples: [],
    code: realUserCode,
    language: p.language || 'cpp',
    intuition: intuitionText,
    strategy: patternStrategy,
    timeComplexity: '$O(N)$',
    spaceComplexity: '$O(1)$',
    solutionCode: realUserCode ? { [p.language || 'cpp']: realUserCode } : {},
    edgeCases: ['Empty or single-element input', 'All identical elements', 'All distinct elements', 'Maximum constraint size (overflow check)'],
    interval: 1,
    repetition: 0,
    efactor: 2.5,
    nextReview: new Date().toISOString(),
    status: 'NEW',
  };

  const enhanced = enhanceProblemWithKnownSolution(dummyProb);

  // Use curated data from problemLibrary only if it's not generic boilerplate
  const useEnhancedStrategy =
    enhanced.strategy &&
    enhanced.strategy.length >= 3 &&
    !enhanced.strategy[0].includes('Initialize tracking variables');

  const useEnhancedIntuition =
    enhanced.intuition &&
    !enhanced.intuition.includes('state analysis to eliminate redundant');

  const useEnhancedOptimal =
    enhanced.optimalSolution &&
    !enhanced.optimalSolution.includes('Single-pass traversal computing result');

  // ── SQL overrides: skip DSA-specific enhanced data ──────────────────────
  if (isSQLPattern(inferredPattern)) {
    const sqlInfo = parseSQLCode(realUserCode || '');
    return {
      intuition: intuitionText,
      bruteForce: `The naive approach — using a correlated subquery or nested loops — re-evaluates the inner query for every row of the outer query, giving O(N²) total work. This is acceptable for small tables but degrades badly at scale.`,
      betterApproach: `Replace correlated subqueries with a single \`JOIN\` or \`GROUP BY\` pass. Pre-filtering with \`WHERE\` before joining reduces the working set. Adding an index on the join/group-by column converts a sequential scan to an index seek.`,
      optimalSolution: optimalText,
      dryRun: dryRunText,
      strategy: patternStrategy,
      timeComplexity: sqlInfo.hasWindowFn
        ? '$O(N \\log N)$ — window functions require sorting within each partition'
        : sqlInfo.hasGroupBy
        ? '$O(N)$ average (hash aggregation) · $O(N \\log N)$ (sort-based)'
        : sqlInfo.hasJoin
        ? '$O(N + M)$ with hash join · $O(N \\log N + M \\log M)$ with merge join'
        : '$O(N)$ — single table sequential scan',
      spaceComplexity: sqlInfo.hasCTE
        ? '$O(N)$ — CTE result materialized in memory'
        : sqlInfo.hasGroupBy
        ? '$O(K)$ where K = number of distinct groups'
        : '$O(1)$ auxiliary (result set aside)',
      edgeCases: [
        'NULL values — SQL three-valued logic: NULL ≠ NULL, use IS NULL / IS NOT NULL',
        'Empty table — aggregates on empty sets return NULL (not 0); wrap with COALESCE',
        'Ties — RANK() leaves gaps, DENSE_RANK() doesn\'t; choose based on requirements',
        'Duplicate rows — decide whether to deduplicate with DISTINCT before grouping',
        'Case sensitivity — string comparisons may be case-insensitive depending on collation',
      ],
      commonMistakes: [
        'Using WHERE instead of HAVING to filter on aggregated values — WHERE runs before GROUP BY',
        'NOT IN with a subquery that can return NULL — always returns empty result; use NOT EXISTS instead',
        'Missing GROUP BY for non-aggregated columns in SELECT — causes error in strict SQL modes',
        'Forgetting that window functions keep all rows (unlike GROUP BY which collapses them)',
        'Joining without an index on the foreign key — causes full table scan on every join',
      ],
      keyLearningPoints: [
        `${inferredPattern}: identify which SQL clause (JOIN / GROUP BY / OVER) matches the aggregation or relationship the problem describes`,
        'SQL execution order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY — understanding this prevents filtering mistakes',
        'In interviews: explain your query plan out loud — "This avoids a correlated subquery by pre-aggregating with GROUP BY, giving O(N) instead of O(N²)"',
      ],
      patternRecognition: `Reach for ${inferredPattern} when: (1) the problem asks for ranked/top-N rows per group → Window Functions, (2) data from two related tables needs combining → JOIN, (3) the answer requires counting or summing per category → GROUP BY + HAVING, (4) a multi-step intermediate result → CTE.`,
      interviewDiscussion: `For "${p.title}":\n1. Clarify: "Is this a ranking, aggregation, or join problem?"\n2. State the naive approach: "A correlated subquery works but is O(N²)."\n3. Optimize: "Using ${inferredPattern} we do this in O(N log N) or better."\n4. Walk through 2 example rows.\n5. Edge cases: NULLs, ties, empty table.`,
      code: realUserCode,
      solutionCode: realUserCode ? { mysql: realUserCode, postgresql: realUserCode } : {},
    };
  }

  return {
    intuition: useEnhancedIntuition ? enhanced.intuition! : intuitionText,
    bruteForce: enhanced.bruteForce ||
      `For "${p.title}", the naive approach tries all pairs/subsets in O(N²) or O(2^N) time — checking every combination from scratch without reusing prior results.`,
    betterApproach: enhanced.betterApproach ||
      `Sort the input (O(N log N)) or cache intermediate results with a hash map to avoid repeated linear scans.`,
    optimalSolution: useEnhancedOptimal ? enhanced.optimalSolution! : optimalText,
    dryRun: (enhanced.dryRun && enhanced.dryRun.length > 50) ? enhanced.dryRun : dryRunText,
    strategy: useEnhancedStrategy ? enhanced.strategy! : patternStrategy,
    timeComplexity: enhanced.timeComplexity,
    spaceComplexity: enhanced.spaceComplexity,
    edgeCases: enhanced.edgeCases,
    commonMistakes: enhanced.commonMistakes && enhanced.commonMistakes.length > 0
      ? enhanced.commonMistakes
      : [
        'Off-by-one: use `n-1` not `n` for the initial right pointer boundary',
        'Forgetting to handle empty input — add a guard at the top of the function',
        'Not updating `result` before moving the pointer — always update first, then move',
      ],
    keyLearningPoints: enhanced.keyLearningPoints && enhanced.keyLearningPoints.length > 0
      ? enhanced.keyLearningPoints
      : [
        `${inferredPattern}: recognize when the brute-force has O(N²) nested loops that can be collapsed`,
        'Derive time complexity from number of passes × per-step work; space from auxiliary structures only',
        'In interviews: state "I see a monotonic property here" or "I can use a hash map for O(1) lookup" early',
      ],
    patternRecognition: enhanced.patternRecognition ||
      `Reach for ${inferredPattern} when: (1) brute-force is O(N²) with nested loops, (2) the problem asks for optimal pairs/subarrays, or (3) moving one side of a range monotonically improves the result.`,
    interviewDiscussion: enhanced.interviewDiscussion ||
      `For "${p.title}":\n1. Brute force first: "Checking every pair is O(N²) — we can do better."\n2. Key insight: "${inferredPattern} works because [monotonic property / complement lookup]."\n3. Walk through 2–3 steps on the first example.\n4. Complexity: O(N) time, O(1) space.\n5. Edge cases: empty array → return 0; single element → return trivial value.`,
    code: realUserCode || (enhanced.code && !isCodeStub(enhanced.code) && !isSyntheticHallucinatedCode(enhanced.code) ? enhanced.code : undefined),
    solutionCode: enhanced.solutionCode || (realUserCode ? { [p.language || 'cpp']: realUserCode } : {}),
  };
}

export async function enrichWithGemini(p: {
  title: string;
  description: string;
  code?: string;
  language?: string;
  pattern?: string;
  topics?: string[];
  leetcodeId?: number;
}): Promise<AIEnrichmentResult> {
  const inferredPattern = inferPatternFromDescription(p.title, p.description, p.pattern, p.topics, p.language);

  // SQL problems: skip Gemini (it often hallucinates about SQL complexity/patterns)
  // and go straight to the SQL-specific fallback generator
  if (isSQLPattern(inferredPattern)) {
    console.log(`[aiEnrich] SQL problem detected for "${p.title}" (pattern: ${inferredPattern}). Using SQL-specific generator.`);
    return generateDetailedFallback({ ...p, pattern: inferredPattern });
  }

  const fallback = generateDetailedFallback(p);

  if (!p.code || p.code.trim().length === 0 || isCodeStub(p.code)) {
    console.log(`[aiEnrich] Bypassing AI enrichment for "${p.title}": code is missing, empty, or a default stub.`);
    return fallback;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey && !groqKey) {
    console.warn('[aiEnrich] Neither GEMINI_API_KEY nor GROQ_API_KEY is configured. Using code-specific fallback generator.');
    return fallback;
  }

  try {
    const res = await generateGeminiExplanation({
      title: p.title,
      problemId: p.leetcodeId,
      description: p.description,
      code: p.code,
      language: p.language || 'cpp',
      topics: p.topics,
      pattern: p.pattern,
    });

    // Reject generic boilerplate responses — use code-specific fallback instead
    const genericPhrases = [
      'Initialize tracking variables and state structures tailored for',
      'Apply Array pattern logic to traverse and process the input elements efficiently',
      'Update boundaries, invariants, and intermediate results at each step',
      'Return the optimal computed result meeting all constraints',
      'state analysis to eliminate redundant evaluations',
    ];
    const isGeneric = (text: string) => genericPhrases.some(phrase => text.includes(phrase));

    if (
      (res.strategy && res.strategy.some((s: string) => isGeneric(s))) ||
      (res.intuition && isGeneric(res.intuition)) ||
      (res.optimalSolution && isGeneric(res.optimalSolution || ''))
    ) {
      console.warn(`[aiEnrich] AI returned generic boilerplate for "${p.title}". Falling back to code-specific generator.`);
      return fallback;
    }

    const hasRealCode = Boolean(p.code && !isCodeStub(p.code) && !isSyntheticHallucinatedCode(p.code));
    const solCode = {
      cpp: res.solutionCode?.cpp || (hasRealCode ? p.code : undefined) || fallback.solutionCode?.cpp || '',
      python: res.solutionCode?.python || fallback.solutionCode?.python,
      typescript: res.solutionCode?.typescript || fallback.solutionCode?.typescript,
      java: res.solutionCode?.java || fallback.solutionCode?.java,
    };

    return {
      intuition: res.intuition || fallback.intuition,
      bruteForce: res.bruteForce || fallback.bruteForce,
      betterApproach: res.betterApproach || fallback.betterApproach,
      optimalSolution: res.optimalSolution || fallback.optimalSolution,
      dryRun: res.dryRun || fallback.dryRun,
      strategy: Array.isArray(res.strategy) && res.strategy.length >= 3 ? res.strategy : fallback.strategy,
      timeComplexity: res.timeComplexity || fallback.timeComplexity,
      spaceComplexity: res.spaceComplexity || fallback.spaceComplexity,
      edgeCases: Array.isArray(res.edgeCases) && res.edgeCases.length > 0 ? res.edgeCases : fallback.edgeCases,
      commonMistakes: Array.isArray(res.commonMistakes) && res.commonMistakes.length > 0 ? res.commonMistakes : fallback.commonMistakes,
      keyLearningPoints: Array.isArray(res.keyLearningPoints) && res.keyLearningPoints.length > 0 ? res.keyLearningPoints : fallback.keyLearningPoints,
      patternRecognition: res.patternRecognition || fallback.patternRecognition,
      interviewDiscussion: res.interviewDiscussion || fallback.interviewDiscussion,
      codeWalkthrough: res.codeWalkthrough,
      code: hasRealCode ? p.code : undefined,
      solutionCode: solCode,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('429') || msg.includes('Rate-limited') || msg.includes('Quota')) {
      console.warn(`[aiEnrich] AI API rate-limited for "${p.title}". Using code-specific offline generator.`);
    } else {
      console.error('[aiEnrich] Error generating AI enrichment, using code-specific fallback:', err);
    }
    return fallback;
  }
}
