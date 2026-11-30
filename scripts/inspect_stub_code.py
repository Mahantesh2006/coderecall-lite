import json

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

for pid in ['20091', '20101', '20112', '20120', '20133']:
    p = gfg.get(pid)
    if p:
        print(f"=== ID: {pid} | Name: {p.get('name')} ===")
        app = p['approaches'][0]
        print("Approach title:", app.get('title'))
        print("Code CPP:\n" + app.get('code', {}).get('cpp', ''))
        print("-" * 50)
