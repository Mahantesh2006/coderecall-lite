import json

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

by_topic = {}
for p in dummies:
    t = p["topic"]
    if t not in by_topic:
        by_topic[t] = []
    by_topic[t].append((p["id"], p["title"], p["slug"]))

for t, plist in by_topic.items():
    print(f"\n### Topic: {t} ({len(plist)} problems)")
    for pid, title, slug in plist:
        print(f"  {pid}: {title} ({slug})")
