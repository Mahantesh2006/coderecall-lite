import json

with open('./scripts/gfg_enrichment/unmatched.json', 'r', encoding='utf-8') as f:
    unmatched = json.load(f)

g2_topics = {'Searching', 'Sorting', 'Two-Pointer', 'Sliding Window'}
g2 = [x for x in unmatched if x['topic'] in g2_topics]

print(f"Group 2 unmatched count: {len(g2)}")
for x in g2:
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"  [{x['id']}] {x['topic']} | {x['subcategory']} | {x['title']} -> {slug}")
