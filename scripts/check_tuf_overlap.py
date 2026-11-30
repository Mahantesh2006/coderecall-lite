import json
import re

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

with open("src/data/striverAuthenticArticles.json", "r", encoding="utf-8") as f:
    striver_data = json.load(f)

# build striver index by normalized title and slug
striver_by_title = {}
striver_by_slug = {}
for url, item in striver_data.items():
    name = item.get("name") or ""
    clean_name = re.sub(r"^\d+\.\s*", "", name).strip().lower()
    norm_name = re.sub(r"[^a-z0-9]", "", clean_name)
    if norm_name:
        striver_by_title[norm_name] = item
    slug = (item.get("slug") or "").lower()
    if slug:
        striver_by_slug[slug] = item
    # also url slug
    url_slug = url.strip("/").split("/")[-1].lower()
    if url_slug:
        striver_by_slug[url_slug] = item

matched_tuf = []
unmatched = []

for p in dummies:
    title = p["title"]
    clean_title = re.sub(r"^\d+\.\s*", "", title).strip().lower()
    norm_title = re.sub(r"[^a-z0-9]", "", clean_title)
    slug = (p.get("slug") or "").lower()
    gfg_url_slug = p.get("articleUrl", "").strip("/").split("/")[-1].lower()

    match = None
    if norm_title in striver_by_title:
        match = striver_by_title[norm_title]
    elif slug in striver_by_slug:
        match = striver_by_slug[slug]
    elif gfg_url_slug in striver_by_slug:
        match = striver_by_slug[gfg_url_slug]
    
    if match:
        matched_tuf.append((p, match))
    else:
        unmatched.append(p)

print(f"Total dummy problems: {len(dummies)}")
print(f"Matched with TakeUForward Striver: {len(matched_tuf)}")
print(f"Unmatched: {len(unmatched)}")

# Inspect some matched
print("\nSample Matched:")
for p, m in matched_tuf[:10]:
    print(f"  GFG: {p['title']} ({p['slug']}) -> TUF: {m.get('name')}")
