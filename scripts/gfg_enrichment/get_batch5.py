import json

with open('scripts/gfg_enrichment/all_gfg_dummies.json', 'r', encoding='utf-8') as f:
    dummies = json.load(f)

b5_topics = {'Binary Tree', 'Binary Search Tree', 'Heap'}
b5 = [p for p in dummies if p.get('topic') in b5_topics]
print(f"Batch 5 count: {len(b5)}")

with open('scripts/gfg_enrichment/batch5_list.json', 'w', encoding='utf-8') as f:
    json.dump(b5, f, indent=2)

for p in b5:
    print(f"{p['id']}: {p['title']} [{p['topic']}]")
