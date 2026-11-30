import json

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

batch3_topics = ["Sliding Window", "Prefix Sum"]
batch3 = [p for p in dummies if p["topic"] in batch3_topics]

with open("scripts/gfg_enrichment/batch3_list.json", "w", encoding="utf-8") as f:
    json.dump(batch3, f, indent=2)

print(f"Batch 3 problems count: {len(batch3)}")
for x in batch3:
    print(f"{x['id']}: {x['title']} [{x['topic']}] ({x['slug']})")
