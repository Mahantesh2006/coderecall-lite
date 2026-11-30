import { StriverProblemData } from './types';

export const GREEDY_HEAP_TRIE_SOLUTIONS: Record<string, StriverProblemData> = {
  "assign-cookies": {
    "statement": "Assume you are an awesome parent and want to give your children some cookies. Each child i has a greed factor g[i], and each cookie j has a size s[j]. Maximize the number of content children.",
    "examples": [
      {
        "input": "g = [1,2,3], s = [1,1]",
        "output": "1"
      },
      {
        "input": "g = [1,2], s = [1,2,3]",
        "output": "2"
      }
    ],
    "constraints": [
      "1 <= g.length <= 3 * 10^4",
      "0 <= s.length <= 3 * 10^4"
    ],
    "optimalSolution": {
      "intuition": "Greedy Two Pointers: Sort both greed array g and cookie size array s. Greedily satisfy the least greedy child with the smallest sufficient cookie.",
      "steps": [
        "1. Sort g and sort s.",
        "2. Initialize l = 0 (cookie pointer), r = 0 (child pointer).",
        "3. While l < s.size() && r < g.size():",
        "   - If s[l] >= g[r]: r++ (child satisfied).",
        "   - l++ (cookie used).",
        "4. Return r."
      ],
      "timeComplexity": "O(N log N + M log M) — Sorting.",
      "spaceComplexity": "O(1) — In-place.",
      "code": {
        "cpp": "class Solution {\npublic:\n    int findContentChildren(vector<int>& g, vector<int>& s) {\n        sort(g.begin(), g.end());\n        sort(s.begin(), s.end());\n        int l = 0, r = 0;\n        while (l < s.size() && r < g.size()) {\n            if (s[l] >= g[r]) r++;\n            l++;\n        }\n        return r;\n    }\n};",
        "java": "import java.util.Arrays;\nclass Solution {\n    public int findContentChildren(int[] g, int[] s) {\n        Arrays.sort(g);\n        Arrays.sort(s);\n        int l = 0, r = 0;\n        while (l < s.length && r < g.length) {\n            if (s[l] >= g[r]) r++;\n            l++;\n        }\n        return r;\n    }\n}",
        "python": "class Solution:\n    def findContentChildren(self, g: list[int], s: list[int]) -> int:\n        g.sort()\n        s.sort()\n        l, r = 0, 0\n        while l < len(s) and r < len(g):\n            if s[l] >= g[r]: r += 1\n            l += 1\n        return r",
        "typescript": "function findContentChildren(g: number[], s: number[]): number {\n  g.sort((a, b) => a - b);\n  s.sort((a, b) => a - b);\n  let l = 0, r = 0;\n  while (l < s.length && r < g.length) {\n    if (s[l] >= g[r]) r++;\n    l++;\n  }\n  return r;\n}"
      }
    }
  },
  "implement-trie-prefix-tree": {
    "statement": "A trie (pronounced as \"try\") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. Implement the Trie class with insert, search, and startsWith methods.",
    "examples": [
      {
        "input": "Trie trie = new Trie(); trie.insert(\"apple\"); trie.search(\"apple\"); // returns true",
        "output": "true"
      }
    ],
    "constraints": [
      "1 <= word.length, prefix.length <= 2000"
    ],
    "optimalSolution": {
      "intuition": "Each TrieNode contains an array links[26] and a boolean flag isEnd. Insert traverses/creates nodes for characters and sets isEnd = true on final node. Search checks links and confirms isEnd. StartsWith checks links without requiring isEnd.",
      "steps": [
        "1. Node structure: Node* links[26], bool flag.",
        "2. insert(word): Traverse character by character, creating nodes if missing. Mark last node flag = true.",
        "3. search(word): Traverse character by character. If node is null return false. Return last node flag.",
        "4. startsWith(prefix): Traverse prefix. If node is null return false, else return true."
      ],
      "timeComplexity": "O(L) — Where L is length of word for all operations.",
      "spaceComplexity": "O(N * L) — Trie node storage.",
      "code": {
        "cpp": "struct Node {\n    Node* links[26];\n    bool flag = false;\n    bool containsKey(char ch) { return links[ch - 'a'] != nullptr; }\n    void put(char ch, Node* node) { links[ch - 'a'] = node; }\n    Node* get(char ch) { return links[ch - 'a']; }\n    void setEnd() { flag = true; }\n    bool isEnd() { return flag; }\n};\nclass Trie {\n    Node* root;\npublic:\n    Trie() { root = new Node(); }\n    void insert(string word) {\n        Node* node = root;\n        for (char ch : word) {\n            if (!node->containsKey(ch)) node->put(ch, new Node());\n            node = node->get(ch);\n        }\n        node->setEnd();\n    }\n    bool search(string word) {\n        Node* node = root;\n        for (char ch : word) {\n            if (!node->containsKey(ch)) return false;\n            node = node->get(ch);\n        }\n        return node->isEnd();\n    }\n    bool startsWith(string prefix) {\n        Node* node = root;\n        for (char ch : prefix) {\n            if (!node->containsKey(ch)) return false;\n            node = node->get(ch);\n        }\n        return true;\n    }\n};",
        "java": "class Node {\n    Node[] links = new Node[26];\n    boolean flag = false;\n    boolean containsKey(char ch) { return links[ch - 'a'] != null; }\n    void put(char ch, Node node) { links[ch - 'a'] = node; }\n    Node get(char ch) { return links[ch - 'a']; }\n    void setEnd() { flag = true; }\n    boolean isEnd() { return flag; }\n}\nclass Trie {\n    private Node root;\n    public Trie() { root = new Node(); }\n    public void insert(String word) {\n        Node node = root;\n        for (char ch : word.toCharArray()) {\n            if (!node.containsKey(ch)) node.put(ch, new Node());\n            node = node.get(ch);\n        }\n        node.setEnd();\n    }\n    public boolean search(String word) {\n        Node node = root;\n        for (char ch : word.toCharArray()) {\n            if (!node.containsKey(ch)) return false;\n            node = node.get(ch);\n        }\n        return node.isEnd();\n    }\n    public boolean startsWith(String prefix) {\n        Node node = root;\n        for (char ch : prefix.toCharArray()) {\n            if (!node.containsKey(ch)) return false;\n            node = node.get(ch);\n        }\n        return true;\n    }\n}",
        "python": "class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n    def insert(self, word: str) -> None:\n        node = self.root\n        for c in word:\n            if c not in node.children:\n                node.children[c] = TrieNode()\n            node = node.children[c]\n        node.is_end = True\n    def search(self, word: str) -> bool:\n        node = self.root\n        for c in word:\n            if c not in node.children: return False\n            node = node.children[c]\n        return node.is_end\n    def startsWith(self, prefix: str) -> bool:\n        node = self.root\n        for c in prefix:\n            if c not in node.children: return False\n            node = node.children[c]\n        return True",
        "typescript": "class TrieNode {\n  children: Map<string, TrieNode> = new Map();\n  isEnd: boolean = false;\n}\nclass Trie {\n  root: TrieNode = new TrieNode();\n  insert(word: string): void {\n    let node = this.root;\n    for (const c of word) {\n      if (!node.children.has(c)) node.children.set(c, new TrieNode());\n      node = node.children.get(c)!;\n    }\n    node.isEnd = true;\n  }\n  search(word: string): boolean {\n    let node = this.root;\n    for (const c of word) {\n      if (!node.children.has(c)) return false;\n      node = node.children.get(c)!;\n    }\n    return node.isEnd;\n  }\n  startsWith(prefix: string): boolean {\n    let node = this.root;\n    for (const c of prefix) {\n      if (!node.children.has(c)) return false;\n      node = node.children.get(c)!;\n    }\n    return true;\n  }\n}"
      }
    }
  }
};
