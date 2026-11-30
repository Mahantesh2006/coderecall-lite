import json
import sys
if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

g6_topics = {'Graph', 'Greedy', 'Backtracking'}
g6 = [x for x in items if x['topic'] in g6_topics]

print(f"Group 6 total: {len(g6)}")
for x in g6:
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"{x['id']}: ({x['topic']}, {x['subcategory']}, '{x['title']}', '{slug}')")
