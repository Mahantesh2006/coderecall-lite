import json

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)
dummy_ids = set(str(d["id"]) for d in dummies)

clean_samples = []
for k, v in gfg.items():
    pid = str(v.get("id"))
    if pid not in dummy_ids and int(pid) >= 20000 and int(pid) <= 20555:
        clean_samples.append((k, v))
        if len(clean_samples) >= 5:
            break

for k, v in clean_samples:
    print("=" * 60)
    print(f"Key: {k}, ID: {v.get('id')}, Title: {v.get('title') or v.get('name')}")
    print(f"Statement: {v.get('statement')[:100]}...")
    approaches = v.get("approaches", [])
    print(f"Approaches count: {len(approaches)}")
    for i, app in enumerate(approaches):
        print(f"  App {i}: name='{app.get('name')}', type='{app.get('type')}', tag='{app.get('tag')}'")
        print(f"    Intuition: {app.get('intuition')[:80]}...")
        code = app.get("code", {})
        print(f"    CPP Code lines: {len(code.get('cpp', '').splitlines())}")
        print(f"    CPP snippet: {code.get('cpp', '')[:100]}...")
