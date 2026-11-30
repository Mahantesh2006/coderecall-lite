import json
from collections import defaultdict

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    current_data = json.load(f)

remaining = [p for p in report if current_data.get(str(p['id']), {}).get('statement', '').startswith('Given the input specifications')]

by_topic = defaultdict(list)
for p in remaining:
    by_topic[p['topic']].append(p)

print(f"Total remaining: {len(remaining)}")
for t, plist in sorted(by_topic.items(), key=lambda x: -len(x[1])):
    print(f"Topic: {t} ({len(plist)} problems)")
    subcats = defaultdict(list)
    for p in plist:
        subcats[p['subcategory']].append(p['title'])
    for sc, titles in subcats.items():
        print(f"   Subcategory: {sc} ({len(titles)}) -> {', '.join(titles[:5])}{'...' if len(titles)>5 else ''}")
