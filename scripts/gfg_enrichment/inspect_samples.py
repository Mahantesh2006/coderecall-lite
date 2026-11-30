import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

for pid in [20090, 20091, 20095, 20120, 20150]:
    p = gfg.get(str(pid))
    if p:
        print(f"ID: {pid}, Name: {p.get('name')}")
        print("  Statement:", p.get('statement')[:80])
        print("  Approaches count:", len(p.get('approaches', [])))
        if p.get('approaches'):
            app = p['approaches'][0]
            print("  App 0 Title:", app.get('title'))
            print("  App 0 Code C++ preview:", app.get('code', {}).get('cpp', '')[:100].replace('\n', ' '))
