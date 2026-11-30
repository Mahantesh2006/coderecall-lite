import json

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

g2_topics = {'Searching', 'Sorting', 'Two-Pointer', 'Sliding Window'}
g2 = [x for x in items if x['topic'] in g2_topics]

print(f"Total Group 2 needing fix: {len(g2)}")
with open('./scripts/gfg_enrichment/g2_all.json', 'w', encoding='utf-8') as f:
    json.dump(g2, f, indent=2, ensure_ascii=False)
