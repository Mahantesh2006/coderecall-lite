import json

with open('scripts/gfg_enrichment/all_gfg_dummies.json', 'r', encoding='utf-8') as f:
    dummies = json.load(f)

with open('src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

# Only consider those still having dummy code
b6_topics = {'Backtracking', 'Greedy', 'Graph'}
b6 = []
for p in dummies:
    spid = str(p['id'])
    entry = gfg.get(spid)
    if entry and p.get('topic') in b6_topics:
        # check if it is still dummy in gfg
        code = ""
        if entry.get("approaches"):
            code = entry["approaches"][0].get("code", {}).get("cpp", "")
        if "Optimal algorithmic solution for" in code or "sort(arr.begin(), arr.end())" in code:
            b6.append(entry)

print(f"Batch 6 count: {len(b6)}")

with open('scripts/gfg_enrichment/batch6_list.json', 'w', encoding='utf-8') as f:
    json.dump(b6, f, indent=2)

for p in b6:
    print(f"{p['id']}: {p['name']} [{p.get('topic')}] -> {p.get('articleUrl')}")
