import json
import sys
if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

g7_topics = {'Dynamic Programming', 'Trie', 'String Matching', 'Range Query'}
g7 = [x for x in items if x['topic'] in g7_topics]

print(f"Group 7 total: {len(g7)}")
for x in g7:
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"{x['id']}: ({x['topic']}, {x['subcategory']}, '{x['title']}', '{slug}')")
