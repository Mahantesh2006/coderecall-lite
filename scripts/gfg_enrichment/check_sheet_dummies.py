import json

with open("src/data/gfgCompleteTopics.json", "r", encoding="utf-8") as f:
    topics_data = json.load(f)

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    articles = json.load(f)

sheet_problems = []
for topic in topics_data:
    t_name = topic.get("title", "")
    for p in topic.get("problems", []):
        sheet_problems.append({
            "topic": t_name,
            "id": p.get("id"),
            "title": p.get("title"),
            "articleUrl": p.get("articleUrl")
        })

print(f"Total problems in GFG sheet topics: {len(sheet_problems)}")

dummy_in_sheet = []
clean_in_sheet = []
missing_in_sheet = []

for p in sheet_problems:
    p_id = p["id"]
    # Look up in articles:
    # Keys might be p_id, or normalized title, or URL slug
    art = articles.get(p_id)
    if not art:
        # try to find by title or url
        norm_title = p["title"].lower().replace(" ", "-")
        art = articles.get(norm_title)
    if not art:
        # try articleUrl
        url = p.get("articleUrl", "")
        slug = url.strip("/").split("/")[-1]
        art = articles.get(slug)
    
    if not art:
        missing_in_sheet.append(p)
        continue

    approaches = art.get("approaches", [])
    is_dummy = False
    for app in approaches:
        cpp = app.get("code", {}).get("cpp", "")
        if "result = max(result, arr[i])" in cpp or "Optimal algorithmic solution for" in cpp or "void sortArray(vector<int>& arr) { sort(" in cpp:
            is_dummy = True
            break
    
    if is_dummy:
        dummy_in_sheet.append((p, art.get("title", "")))
    else:
        clean_in_sheet.append(p)

print(f"Found in sheet: {len(clean_in_sheet) + len(dummy_in_sheet)}")
print(f"Missing in articles: {len(missing_in_sheet)}")
print(f"Clean/genuine code in sheet: {len(clean_in_sheet)}")
print(f"Dummy code in sheet: {len(dummy_in_sheet)}")

# Let's inspect by topic
topic_dummy_map = {}
for p, art_t in dummy_in_sheet:
    t = p["topic"]
    topic_dummy_map[t] = topic_dummy_map.get(t, 0) + 1

print("\nDummy problems in GFG Sheet by Topic:")
for t, cnt in sorted(topic_dummy_map.items(), key=lambda x: -x[1]):
    print(f"  {t}: {cnt}")
