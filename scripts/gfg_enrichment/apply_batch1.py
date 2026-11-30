import json
import re

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

from searching_solutions import SEARCHING_SOLUTIONS
from sorting_twopointer_solutions import SORTING_TWOPOINTER_SOLUTIONS

batch1_all = {**SEARCHING_SOLUTIONS, **SORTING_TWOPOINTER_SOLUTIONS}

print(f"Applying Batch 1 solutions ({len(batch1_all)} problems)...")

updated_count = 0
for pid, approaches in batch1_all.items():
    spid = str(pid)
    # Find existing entry
    entry = gfg.get(spid)
    if not entry:
        print(f"Warning: ID {spid} not found directly in gfg!")
        continue

    # Update approaches with genuine code
    entry["approaches"] = approaches
    gfg[spid] = entry

    # Sync all aliases in gfg (by articleUrl, slug, etc.)
    target_url = entry.get("articleUrl")
    target_slug = entry.get("slug")
    target_name = entry.get("name")

    for k, v in list(gfg.items()):
        if str(v.get("id")) == spid or (target_url and k == target_url) or (target_slug and k == target_slug):
            v["approaches"] = approaches
            gfg[k] = v

    updated_count += 1

with open("src/data/gfgAuthenticArticles.json", "w", encoding="utf-8") as f:
    json.dump(gfg, f, indent=2, ensure_ascii=False)

print(f"Successfully updated {updated_count} problems in gfgAuthenticArticles.json!")
