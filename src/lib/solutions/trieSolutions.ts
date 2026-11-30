import { StriverProblemData } from '../striverSolutionsLibrary';

export const TRIE_SOLUTIONS: Record<string, StriverProblemData> = {
  'implement-trie-prefix-tree': {
    statement: 'A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. Implement the Trie class with insert(word), search(word), and startsWith(prefix).',
    examples: [
      {
        input: '["Trie", "insert", "search", "search", "startsWith", "insert", "search"]\n[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]',
        output: '[null, null, true, false, true, null, true]',
        explanation: 'Trie trie = new Trie();\ntrie.insert("apple");\ntrie.search("apple");   // return True\ntrie.search("app");     // return False\ntrie.startsWith("app"); // return True\ntrie.insert("app");\ntrie.search("app");     // return True'
      }
    ],
    constraints: [
      '1 <= word.length, prefix.length <= 2000',
      'word and prefix consist only of lowercase English letters.',
      'At most 3 * 10^4 calls in total will be made to insert, search, and startsWith.'
    ],
    optimalSolution: {
      intuition: 'Prefix Tree TrieNode Array (Striver TakeUForward): Each `Node` has 26 links `links[26]` and a boolean flag `isEnd`. `insert`: traverse/create nodes character by character, set `isEnd = true` at final node. `search`: traverse characters, return true only if all characters exist and last node has `isEnd == true`. `startsWith`: traverse prefix, return true if all prefix nodes exist.',
      steps: [
        '1. Define `Node` structure with `Node* links[26]` and `bool flag = false`.',
        '2. `insert(word)`: For each char `c`, if `!node->containsKey(c)`, `node->put(c, new Node())`. Move to next node. Set `node->setEnd()`.',
        '3. `search(word)`: For each char `c`, if `!node->containsKey(c)` return false. Move next. Return `node->isEnd()`.',
        '4. `startsWith(prefix)`: For each char `c`, if `!node->containsKey(c)` return false. Move next. Return true.'
      ],
      timeComplexity: 'O(L) for insert, search, and startsWith, where L is word/prefix length.',
      spaceComplexity: 'O(N * L) — Where N is number of words and L is average length.',
      code: {
        cpp: `class Trie {
    struct Node {
        Node* links[26];
        bool flag = false;
        
        bool containsKey(char ch) {
            return links[ch - 'a'] != nullptr;
        }
        void put(char ch, Node* node) {
            links[ch - 'a'] = node;
        }
        Node* get(char ch) {
            return links[ch - 'a'];
        }
        void setEnd() {
            flag = true;
        }
        bool isEnd() {
            return flag;
        }
    };
    
    Node* root;
public:
    Trie() {
        root = new Node();
    }
    
    void insert(string word) {
        Node* node = root;
        for (char ch : word) {
            if (!node->containsKey(ch)) {
                node->put(ch, new Node());
            }
            node = node->get(ch);
        }
        node->setEnd();
    }
    
    bool search(string word) {
        Node* node = root;
        for (char ch : word) {
            if (!node->containsKey(ch)) {
                return false;
            }
            node = node->get(ch);
        }
        return node->isEnd();
    }
    
    bool startsWith(string prefix) {
        Node* node = root;
        for (char ch : prefix) {
            if (!node->containsKey(ch)) {
                return false;
            }
            node = node->get(ch);
        }
        return true;
    }
};`,
        java: `class Trie {
    class Node {
        Node[] links = new Node[26];
        boolean flag = false;
        
        boolean containsKey(char ch) {
            return links[ch - 'a'] != null;
        }
        void put(char ch, Node node) {
            links[ch - 'a'] = node;
        }
        Node get(char ch) {
            return links[ch - 'a'];
        }
        void setEnd() {
            flag = true;
        }
        boolean isEnd() {
            return flag;
        }
    }

    private Node root;

    public Trie() {
        root = new Node();
    }
    
    public void insert(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {
            if (!node.containsKey(ch)) {
                node.put(ch, new Node());
            }
            node = node.get(ch);
        }
        node.setEnd();
    }
    
    public boolean search(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {
            if (!node.containsKey(ch)) {
                return false;
            }
            node = node.get(ch);
        }
        return node.isEnd();
    }
    
    public boolean startsWith(String prefix) {
        Node node = root;
        for (char ch : prefix.toCharArray()) {
            if (!node.containsKey(ch)) {
                return false;
            }
            node = node.get(ch);
        }
        return true;
    }
}`,
        python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end

    def startsWith(self, prefix: str) -> bool:
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True`,
        typescript: `class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEnd: boolean = false;
}

class Trie {
  private root: TrieNode = new TrieNode();

  insert(word: string): void {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }
    node.isEnd = true;
  }

  search(word: string): boolean {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) return false;
      node = node.children.get(char)!;
    }
    return node.isEnd;
  }

  startsWith(prefix: string): boolean {
    let node = this.root;
    for (const char of prefix) {
      if (!node.children.has(char)) return false;
      node = node.children.get(char)!;
    }
    return true;
  }
}`
      }
    }
  }
};
