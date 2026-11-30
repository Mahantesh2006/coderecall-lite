import json
import sys
if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

g5_topics = {'Binary Tree', 'Binary Search Tree', 'Heap'}
g5 = [x for x in items if x['topic'] in g5_topics]

print(f"Group 5 total: {len(g5)}")
for x in g5:
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"{x['id']}: ({x['topic']}, {x['subcategory']}, '{x['title']}', '{slug}')")
