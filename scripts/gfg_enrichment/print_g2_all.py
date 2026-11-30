import json

with open('./scripts/gfg_enrichment/g2_all.json', 'r', encoding='utf-8') as f:
    g2 = json.load(f)

for idx, x in enumerate(g2):
    slug = x['articleUrl'].strip('/').split('/')[-1]
    print(f"{x['id']}: ({x['topic']}, {x['subcategory']}, '{x['title']}', '{slug}')")
