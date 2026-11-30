import json

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

g4_topics = {'Linked-list', 'Stack', 'Queue', 'Deque'}
g4 = [x for x in items if x['topic'] in g4_topics]

print(f"Group 4 total: {len(g4)}")
for x in g4:
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"{x['id']}: ({x['topic']}, {x['subcategory']}, '{x['title']}', '{slug}')")
