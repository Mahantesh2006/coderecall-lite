import json

with open('scratch/striver_solutions_dump.json', 'r', encoding='utf-8') as f:
    d = json.load(f)

k = 'search-insert-position'
print('Key:', k)
item = d[k]
print('Keys in item:', list(item.keys()))
for a in ['optimalSolution', 'bruteForce', 'betterApproach']:
    if a in item and item[a]:
        print(f"Approach {a}:")
        print("  Title:", item[a].get("title"))
        print("  Intuition:", item[a].get("intuition")[:80] if item[a].get("intuition") else None)
        print("  Code keys:", list(item[a].get("code", {}).keys()))
        print("  CPP snippet:", item[a].get("code", {}).get("cpp", "")[:100])
