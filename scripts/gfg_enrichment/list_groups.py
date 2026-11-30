import json

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

groups = {
    'group1': ['Fundamentals', 'Mathematics', 'Pattern Printing', 'Recursion', 'Strings'],
    'group2': ['Searching', 'Sorting', 'Two-Pointer', 'Sliding Window'],
    'group3': ['Bit Manipulation', 'Hashing', 'Prefix Sum', 'Number Theory'],
    'group4': ['Linked-list', 'Stack', 'Queue', 'Deque'],
    'group5': ['Binary Tree', 'Binary Search Tree', 'Heap'],
    'group6': ['Graph', 'Greedy', 'Backtracking'],
    'group7': ['Dynamic Programming', 'Trie', 'String Matching', 'Range Query']
}

for g_name, topics in groups.items():
    probs = [p for p in report if p['topic'] in topics]
    print(f"{g_name}: {len(probs)} problems across {topics}")
    with open(f'./scripts/gfg_enrichment/{g_name}_manifest.json', 'w', encoding='utf-8') as out:
        json.dump(probs, out, indent=2)

print("Saved manifests successfully!")
