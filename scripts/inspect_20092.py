import json

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

art = gfg.get("20092")
print("ID 20092:")
print("Name:", art.get("name"))
print("Statement:", art.get("statement"))
print("Examples:", art.get("examples"))
print("Approaches count:", len(art.get("approaches", [])))
for app in art.get("approaches", []):
    print("  Name:", app.get("name"))
    print("  Title:", app.get("title"))
    print("  CPP Code:\n", app.get("code", {}).get("cpp"))
