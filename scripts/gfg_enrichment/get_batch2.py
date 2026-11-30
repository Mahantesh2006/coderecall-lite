import json

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

batch2_topics = ["Bit Manipulation", "Number Theory", "Hashing"]
batch2 = [p for p in dummies if p["topic"] in batch2_topics]

with open("scripts/gfg_enrichment/batch2_list.json", "w", encoding="utf-8") as f:
    json.dump(batch2, f, indent=2)

print(f"Batch 2 problems count: {len(batch2)}")
for x in batch2:
    print(f"{x['id']}: {x['title']} [{x['topic']}] ({x['slug']})")
