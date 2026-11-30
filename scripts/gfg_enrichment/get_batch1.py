import json

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

batch1_topics = ["Searching", "Sorting", "Two-Pointer"]
batch1 = [p for p in dummies if p["topic"] in batch1_topics]

with open("scripts/gfg_enrichment/batch1_list.json", "w", encoding="utf-8") as f:
    json.dump(batch1, f, indent=2)

print(f"Batch 1 problems count: {len(batch1)}")
