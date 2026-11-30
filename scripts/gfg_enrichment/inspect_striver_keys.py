import json

with open('./src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver_data = json.load(f)

print("Total keys in striverAuthenticArticles:", len(striver_data))
sample_keys = list(striver_data.keys())[:5]
print("Sample keys:", sample_keys)
for k in sample_keys:
    item = striver_data[k]
    print(f"Key: {k}, Title: {item.get('title')}, Statement: {item.get('statement', '')[:60]}...")
