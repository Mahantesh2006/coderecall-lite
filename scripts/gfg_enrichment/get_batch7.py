import json

with open('scripts/gfg_enrichment/all_gfg_dummies.json', 'r', encoding='utf-8') as f:
    dummies = json.load(f)

with open('src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

b7_topics = {'Dynamic Programming', 'Trie', 'String Matching', 'Range Query'}
b7 = []
for p in dummies:
    spid = str(p['id'])
    entry = gfg.get(spid)
    if entry and p.get('topic') in b7_topics:
        code = ""
        if entry.get("approaches"):
            code = entry["approaches"][0].get("code", {}).get("cpp", "")
        if "Optimal algorithmic solution for" in code or "sort(arr.begin(), arr.end())" in code:
            b7.append((p.get('topic'), entry))

print(f"Batch 7 count: {len(b7)}")

out = []
for topic, entry in b7:
    out.append({"id": entry["id"], "name": entry["name"], "topic": topic, "articleUrl": entry.get("articleUrl")})
    print(f"{entry['id']}: {entry['name']} [{topic}] -> {entry.get('articleUrl')}")

with open('scripts/gfg_enrichment/batch7_list.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, indent=2)
