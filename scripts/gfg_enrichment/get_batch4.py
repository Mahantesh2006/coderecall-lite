import json

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

batch4_topics = ["Linked-list", "Stack", "Queue", "Deque"]
batch4 = [p for p in dummies if p["topic"] in batch4_topics]

with open("scripts/gfg_enrichment/batch4_list.json", "w", encoding="utf-8") as f:
    json.dump(batch4, f, indent=2)

print(f"Batch 4 problems count: {len(batch4)}")
for x in batch4:
    print(f"{x['id']}: {x['title']} [{x['topic']}] ({x['slug']})")
