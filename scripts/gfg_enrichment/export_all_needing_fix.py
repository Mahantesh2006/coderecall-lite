import json

with open('./src/data/gfgCompleteTopics.json', 'r', encoding='utf-8') as f:
    topics = json.load(f)

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    articles = json.load(f)

needing_fix = []
for t in topics:
    for p in t['problems']:
        pid = str(p['leetcodeId'])
        art = articles.get(pid, {})
        stmt = art.get('statement', '')
        exs = art.get('examples', [])
        ex0 = exs[0] if exs else {}
        is_stub = (
            not stmt or
            stmt.startswith('Given the input specifications') or
            'design an optimal algorithm to compute' in stmt or
            ex0.get('input', '').startswith('Input data for') or
            ex0.get('output', '').startswith('Target solution output')
        )
        if is_stub:
            needing_fix.append({
                'id': p['leetcodeId'],
                'topic': t['title'],
                'subcategory': p.get('subcategory', ''),
                'title': p['title'],
                'slug': p.get('slug', ''),
                'articleUrl': p.get('articleUrl', '')
            })

print(f"Total problems needing fix: {len(needing_fix)}")

# Write to scripts/gfg_enrichment/all_needing_fix.json
with open('./scripts/gfg_enrichment/all_needing_fix.json', 'w', encoding='utf-8') as f:
    json.dump(needing_fix, f, indent=2, ensure_ascii=False)

print("Exported all_needing_fix.json")
