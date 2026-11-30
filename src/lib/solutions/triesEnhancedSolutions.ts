import { StriverProblemData } from '../striverSolutionsLibrary';

export const TRIES_ENHANCED_SOLUTIONS: Record<string, StriverProblemData> = {
  'trie-implementation-and-advanced-operations': {
    step: 'Step 17.1',
    statement: 'Implement a Trie (Prefix Tree) data structure with functions: `insert(word)`, `countWordsEqualTo(word)`, `countWordsStartingWith(prefix)`, and `erase(word)`.',
    examples: [
      { input: 'insert("apple"), insert("apple"), countWordsEqualTo("apple"), countWordsStartingWith("app"), erase("apple"), countWordsEqualTo("apple")', output: '2, 2, null, 1' }
    ],
    constraints: ['1 <= word.length, prefix.length <= 2000'],
    optimalSolution: {
      title: 'Trie Node with Prefix & End Word Counters',
      intuition: 'Each Trie node contains an array of 26 child pointers, `cntPrefix` (number of words containing this prefix), and `cntEndWith` (number of words terminating at this node).',
      steps: [
        '1. insert(word): traverse characters, increment cntPrefix for each node, and cntEndWith at the last character node.',
        '2. countWordsEqualTo(word): traverse characters; return cntEndWith of last node.',
        '3. countWordsStartingWith(prefix): traverse characters; return cntPrefix of last node.',
        '4. erase(word): traverse characters, decrement cntPrefix on each node, and decrement cntEndWith at the last node.'
      ],
      timeComplexity: 'O(L) for all operations where L is string length',
      spaceComplexity: 'O(Total characters * 26)',
      code: {
        cpp: `struct Node {
    Node* links[26];
    int cntEndWith = 0;
    int cntPrefix = 0;
    bool containsKey(char ch) { return links[ch - 'a'] != nullptr; }
    Node* get(char ch) { return links[ch - 'a']; }
    void put(char ch, Node* node) { links[ch - 'a'] = node; }
    void increaseEnd() { cntEndWith++; }
    void increasePrefix() { cntPrefix++; }
    void deleteEnd() { cntEndWith--; }
    void reducePrefix() { cntPrefix--; }
    int getEnd() { return cntEndWith; }
    int getPrefix() { return cntPrefix; }
};

class Trie {
private:
    Node* root;
public:
    Trie() { root = new Node(); }
    void insert(string word) {
        Node* node = root;
        for (char ch : word) {
            if (!node->containsKey(ch)) node->put(ch, new Node());
            node = node->get(ch);
            node->increasePrefix();
        }
        node->increaseEnd();
    }
    int countWordsEqualTo(string word) {
        Node* node = root;
        for (char ch : word) {
            if (!node->containsKey(ch)) return 0;
            node = node->get(ch);
        }
        return node->getEnd();
    }
    int countWordsStartingWith(string prefix) {
        Node* node = root;
        for (char ch : prefix) {
            if (!node->containsKey(ch)) return 0;
            node = node->get(ch);
        }
        return node->getPrefix();
    }
    void erase(string word) {
        Node* node = root;
        for (char ch : word) {
            if (!node->containsKey(ch)) return;
            node = node->get(ch);
            node->reducePrefix();
        }
        node->deleteEnd();
    }
};`,
        java: `class Node {
    Node[] links = new Node[26];
    int cntEndWith = 0;
    int cntPrefix = 0;
    boolean containsKey(char ch) { return links[ch - 'a'] != null; }
    Node get(char ch) { return links[ch - 'a']; }
    void put(char ch, Node node) { links[ch - 'a'] = node; }
    void increaseEnd() { cntEndWith++; }
    void increasePrefix() { cntPrefix++; }
    void deleteEnd() { cntEndWith--; }
    void reducePrefix() { cntPrefix--; }
    int getEnd() { return cntEndWith; }
    int getPrefix() { return cntPrefix; }
}

public class Trie {
    private Node root = new Node();
    public void insert(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {
            if (!node.containsKey(ch)) node.put(ch, new Node());
            node = node.get(ch);
            node.increasePrefix();
        }
        node.increaseEnd();
    }
    public int countWordsEqualTo(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {
            if (!node.containsKey(ch)) return 0;
            node = node.get(ch);
        }
        return node.getEnd();
    }
    public int countWordsStartingWith(String prefix) {
        Node node = root;
        for (char ch : prefix.toCharArray()) {
            if (!node.containsKey(ch)) return 0;
            node = node.get(ch);
        }
        return node.getPrefix();
    }
    public void erase(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {
            if (!node.containsKey(ch)) return;
            node = node.get(ch);
            node.reducePrefix();
        }
        node.deleteEnd();
    }
}`,
        python: `class Node:
    def __init__(self):
        self.links = {}
        self.cnt_end = 0
        self.cnt_prefix = 0

class Trie:
    def __init__(self):
        self.root = Node()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.links:
                node.links[ch] = Node()
            node = node.links[ch]
            node.cnt_prefix += 1
        node.cnt_end += 1

    def countWordsEqualTo(self, word: str) -> int:
        node = self.root
        for ch in word:
            if ch not in node.links:
                return 0
            node = node.links[ch]
        return node.cnt_end

    def countWordsStartingWith(self, prefix: str) -> int:
        node = self.root
        for ch in prefix:
            if ch not in node.links:
                return 0
            node = node.links[ch]
        return node.cnt_prefix

    def erase(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.links:
                return
            node = node.links[ch]
            node.cnt_prefix -= 1
        node.cnt_end -= 1`,
        typescript: `class TrieNode {
    links = new Map<string, TrieNode>();
    cntEnd = 0;
    cntPrefix = 0;
}

class Trie {
    private root = new TrieNode();

    insert(word: string): void {
        let node = this.root;
        for (const ch of word) {
            if (!node.links.has(ch)) node.links.set(ch, new TrieNode());
            node = node.links.get(ch)!;
            node.cntPrefix++;
        }
        node.cntEnd++;
    }

    countWordsEqualTo(word: string): number {
        let node = this.root;
        for (const ch of word) {
            if (!node.links.has(ch)) return 0;
            node = node.links.get(ch)!;
        }
        return node.cntEnd;
    }

    countWordsStartingWith(prefix: string): number {
        let node = this.root;
        for (const ch of prefix) {
            if (!node.links.has(ch)) return 0;
            node = node.links.get(ch)!;
        }
        return node.cntPrefix;
    }

    erase(word: string): void {
        let node = this.root;
        for (const ch of word) {
            if (!node.links.has(ch)) return;
            node = node.links.get(ch)!;
            node.cntPrefix--;
        }
        node.cntEnd--;
    }
}`
      }
    }
  },

  'maximum-xor-of-two-numbers-in-an-array': {
    step: 'Step 17.2',
    statement: 'Given an integer array `nums`, return the maximum result of `nums[i] XOR nums[j]`, where `0 <= i <= j < nums.length`.',
    examples: [
      { input: 'nums = [3,10,5,25,2,8]', output: '28', explanation: '5 XOR 25 = 28.' }
    ],
    constraints: ['1 <= nums.length <= 2 * 10^5', '0 <= nums[i] <= 2^31 - 1'],
    optimalSolution: {
      title: 'Binary Bit Trie with Opposite Bit Traversal',
      intuition: 'Insert 32-bit binary representations of all numbers into a Binary Trie. For each number, greedily move down opposite bit `1 - bit` at each level to maximize the XOR bit outcome.',
      steps: [
        '1. Insert all numbers into Binary Trie (child[0] and child[1]).',
        '2. For each number num: maxXor = 0. For bit i from 31 down to 0: if opposite bit (1 - bit) exists in trie, take it and set i-th bit in maxXor, else take same bit.',
        '3. Return global maximum.'
      ],
      timeComplexity: 'O(32 * N)',
      spaceComplexity: 'O(32 * N)',
      code: {
        cpp: `struct Node {
    Node* links[2];
    bool containsKey(int bit) { return links[bit] != nullptr; }
    Node* get(int bit) { return links[bit]; }
    void put(int bit, Node* node) { links[bit] = node; }
};

class BinaryTrie {
    Node* root;
public:
    BinaryTrie() { root = new Node(); }
    void insert(int num) {
        Node* node = root;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (!node->containsKey(bit)) node->put(bit, new Node());
            node = node->get(bit);
        }
    }
    int getMax(int num) {
        Node* node = root;
        int maxNum = 0;
        for (int i = 31; i >= 0; i--) {
            int bit = (num >> i) & 1;
            if (node->containsKey(1 - bit)) {
                maxNum |= (1 << i);
                node = node->get(1 - bit);
            } else {
                node = node->get(bit);
            }
        }
        return maxNum;
    }
};

class Solution {
public:
    int findMaximumXOR(vector<int>& nums) {
        BinaryTrie trie;
        for (int x : nums) trie.insert(x);
        int maxXor = 0;
        for (int x : nums) maxXor = max(maxXor, trie.getMax(x));
        return maxXor;
    }
};`,
        java: `class Node {
    Node[] links = new Node[2];
    boolean containsKey(int bit) { return links[bit] != null; }
    Node get(int bit) { return links[bit]; }
    void put(int bit, Node node) { links[bit] = node; }
}

public class Solution {
    public int findMaximumXOR(int[] nums) {
        Node root = new Node();
        for (int num : nums) {
            Node node = root;
            for (int i = 31; i >= 0; i--) {
                int bit = (num >> i) & 1;
                if (!node.containsKey(bit)) node.put(bit, new Node());
                node = node.get(bit);
            }
        }
        int maxXor = 0;
        for (int num : nums) {
            Node node = root;
            int currentXor = 0;
            for (int i = 31; i >= 0; i--) {
                int bit = (num >> i) & 1;
                if (node.containsKey(1 - bit)) {
                    currentXor |= (1 << i);
                    node = node.get(1 - bit);
                } else {
                    node = node.get(bit);
                }
            }
            maxXor = Math.max(maxXor, currentXor);
        }
        return maxXor;
    }
}`,
        python: `class Solution:
    def findMaximumXOR(self, nums: list[int]) -> int:
        root = {}
        for num in nums:
            node = root
            for i in range(31, -1, -1):
                bit = (num >> i) & 1
                if bit not in node:
                    node[bit] = {}
                node = node[bit]

        max_xor = 0
        for num in nums:
            node = root
            curr_xor = 0
            for i in range(31, -1, -1):
                bit = (num >> i) & 1
                opp_bit = 1 - bit
                if opp_bit in node:
                    curr_xor |= (1 << i)
                    node = node[opp_bit]
                else:
                    node = node[bit]
            max_xor = max(max_xor, curr_xor)
        return max_xor`,
        typescript: `class BitTrieNode {
    links: (BitTrieNode | null)[] = [null, null];
}

function findMaximumXOR(nums: number[]): number {
    const root = new BitTrieNode();
    for (const num of nums) {
        let node = root;
        for (let i = 31; i >= 0; i--) {
            const bit = (num >>> i) & 1;
            if (!node.links[bit]) node.links[bit] = new BitTrieNode();
            node = node.links[bit]!;
        }
    }
    let maxXor = 0;
    for (const num of nums) {
        let node = root;
        let currXor = 0;
        for (let i = 31; i >= 0; i--) {
            const bit = (num >>> i) & 1;
            const opp = 1 - bit;
            if (node.links[opp]) {
                currXor |= (1 << i);
                node = node.links[opp]!;
            } else {
                node = node.links[bit]!;
            }
        }
        maxXor = Math.max(maxXor, currXor);
    }
    return maxXor;
}`
      }
    }
  }
};
