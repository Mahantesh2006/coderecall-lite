import json

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

sample_array = gfg.get("20043")
if sample_array:
    print(f"Title: {sample_array.get('title') or sample_array.get('name')}")
    print(f"Approaches count: {len(sample_array.get('approaches', []))}")
    for i, app in enumerate(sample_array.get("approaches", [])):
        print(f"  App {i}: name='{app.get('name')}', type='{app.get('type')}', tag='{app.get('tag')}'")
        print(f"    Time: {app.get('timeComplexity')}, Space: {app.get('spaceComplexity')}")
        print(f"    CPP snippet:\n{app.get('code', {}).get('cpp', '')[:120]}...\n")
