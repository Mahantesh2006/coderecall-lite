import json
import re

with open("scripts/gfg_enrichment/all_gfg_dummies.json", "r", encoding="utf-8") as f:
    dummies = json.load(f)

# Let's see what keys are in striverAllRoadmapSolutions or other files if we scan them
# Or let's scan all keys defined in src/lib/solutions/
import glob

all_keys = set()
solution_files = glob.glob("src/lib/solutions/*.ts")
key_regex = re.compile(r"['\"]([a-zA-Z0-9_\-]+)['\"]\s*:\s*\{")

file_keys = {}
for sf in solution_files:
    with open(sf, "r", encoding="utf-8") as f:
        content = f.read()
    matches = key_regex.findall(content)
    file_keys[sf] = matches
    for m in matches:
        all_keys.add(m.lower())

print(f"Total unique keys extracted from solutions/*.ts: {len(all_keys)}")

matched_exact = []
for p in dummies:
    slug = (p.get("slug") or "").lower()
    title_slug = re.sub(r"[^a-z0-9]+", "-", p["title"].lower()).strip("-")
    gfg_slug = p.get("articleUrl", "").strip("/").split("/")[-1].lower()
    
    m = None
    if slug in all_keys:
        m = slug
    elif title_slug in all_keys:
        m = title_slug
    elif gfg_slug in all_keys:
        m = gfg_slug
        
    if m:
        matched_exact.append((p, m))

print(f"Total dummy problems: {len(dummies)}")
print(f"Matched with solutions/*.ts keys: {len(matched_exact)}")
for p, m in matched_exact[:15]:
    print(f"  {p['title']} ({p['slug']}) -> {m}")
