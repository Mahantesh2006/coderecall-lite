import json

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

g3_topics = {'Bit Manipulation', 'Hashing', 'Prefix Sum', 'Number Theory'}
g3 = [x for x in items if x['topic'] in g3_topics]

print(f"Group 3 total: {len(g3)}")
for x in g3:
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"{x['id']}: ({x['topic']}, {x['subcategory']}, '{x['title']}', '{slug}')")
