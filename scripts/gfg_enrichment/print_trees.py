import json

with open('scripts/gfg_enrichment/batch5_list.json', 'r', encoding='utf-8') as f:
    b5 = json.load(f)

for p in b5:
    if p['topic'] == 'Binary Tree':
        print(f"{p['id']}: {p['title']} -> {p['articleUrl']}")
