import json

with open('./scripts/gfg_enrichment/group2_manifest.json', 'r', encoding='utf-8') as f:
    probs = json.load(f)

print(f"Total problems in Group 2: {len(probs)}")
for i, p in enumerate(probs):
    print(f"{i+1}. #{p['id']} [{p['topic']}] {p['title']} ({p['slug']})")
