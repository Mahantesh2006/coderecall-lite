import json

with open("src/data/striverAuthenticArticles.json", "r", encoding="utf-8") as f:
    striver_data = json.load(f)

print(f"Total striver articles: {len(striver_data)}")
sample_key = list(striver_data.keys())[0]
print(f"Sample key: {sample_key}")
sample_art = striver_data[sample_key]
print(f"Title: {sample_art.get('title')}")
print(f"Approaches count: {len(sample_art.get('approaches', []))}")
for i, app in enumerate(sample_art.get('approaches', [])):
    print(f"  App {i}: name='{app.get('name')}', type='{app.get('type')}', hasCode={bool(app.get('code'))}")
