import json

with open("scripts/gfg_enrichment/batch1_list.json", "r", encoding="utf-8") as f:
    b1 = json.load(f)

for x in b1:
    print(f"{x['id']}: {x['title']} [{x['topic']}] ({x['slug']})")
