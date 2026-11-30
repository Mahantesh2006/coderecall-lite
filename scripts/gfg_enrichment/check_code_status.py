import json
import os

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    articles = json.load(f)

dummy_count = 0
multi_approach_count = 0
dummy_keys = []
topics_with_dummies = {}

for key, article in articles.items():
    approaches = article.get("approaches", [])
    if len(approaches) > 1:
        multi_approach_count += 1
    
    is_dummy = False
    for app in approaches:
        cpp = app.get("code", {}).get("cpp", "")
        if "result = max(result, arr[i])" in cpp or "Optimal algorithmic solution for" in cpp or "void sortArray(vector<int>& arr) { sort(" in cpp:
            is_dummy = True
            break
            
    if is_dummy:
        dummy_count += 1
        dummy_keys.append(key)
        topic = article.get("topic", "Unknown")
        topics_with_dummies[topic] = topics_with_dummies.get(topic, 0) + 1

print(f"Total articles: {len(articles)}")
print(f"Dummy code count: {dummy_count}")
print(f"Multi-approach count: {multi_approach_count}")
print("\nDummy count by topic:")
for t, c in sorted(topics_with_dummies.items(), key=lambda x: -x[1]):
    print(f"  {t}: {c}")

with open("scripts/gfg_enrichment/dummy_keys.json", "w", encoding="utf-8") as f:
    json.dump(dummy_keys, f, indent=2)
