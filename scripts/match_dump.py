import json
import re

with open('scripts/gfg_enrichment/all_gfg_dummies.json', 'r', encoding='utf-8') as f:
    dummies = json.load(f)

with open('scratch/striver_solutions_dump.json', 'r', encoding='utf-8') as f:
    striver_dump = json.load(f)

def norm(s):
    if not s: return ""
    return re.sub(r'[^a-z0-9]', '', s.lower())

# Build norm index
dump_index = {}
for k, v in striver_dump.items():
    dump_index[norm(k)] = (k, v)
    # also try title if available
    stmt = v.get("statement", "")
    # extract title if present

matched = []
unmatched = []

for p in dummies:
    p_id = p["id"]
    slug = p.get("slug") or ""
    title = p.get("title") or ""
    url_slug = p.get("articleUrl", "").strip("/").split("/")[-1]

    m = None
    if norm(slug) in dump_index:
        m = dump_index[norm(slug)]
    elif norm(title) in dump_index:
        m = dump_index[norm(title)]
    elif norm(url_slug) in dump_index:
        m = dump_index[norm(url_slug)]
    
    if m:
        matched.append((p, m[0]))
    else:
        unmatched.append(p)

print(f"Total dummy problems: {len(dummies)}")
print(f"Matched with striver_solutions_dump: {len(matched)}")
print(f"Unmatched: {len(unmatched)}")

print("\nSample Matched:")
for p, k in matched[:20]:
    print(f"  GFG: {p['id']} - {p['title']} ({p['slug']}) -> {k}")
