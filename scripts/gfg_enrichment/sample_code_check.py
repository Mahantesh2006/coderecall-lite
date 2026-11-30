import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

for item in items[::40]: # every 40th item
    pid = str(item['id'])
    entry = gfg.get(pid, {})
    app = entry.get('approaches', [{}])[0]
    code = app.get('code', {})
    print(f"ID {pid} - {item['title']} ({item['topic']}):")
    print(f"   Statement: {entry.get('statement')[:70]}...")
    print(f"   CPP length: {len(code.get('cpp', ''))}, py length: {len(code.get('python', ''))}")
    print(f"   CPP snippet:\n{code.get('cpp', '')[:180]}")
    print("-" * 50)
