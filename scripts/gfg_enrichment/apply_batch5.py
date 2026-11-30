import json
import sys
sys.path.append("scripts/gfg_enrichment")

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

from batch5_trees import TREE_SOLUTIONS
from batch5_bst_heap import BST_HEAP_SOLUTIONS

ALL_B5 = {}
ALL_B5.update(TREE_SOLUTIONS)
ALL_B5.update(BST_HEAP_SOLUTIONS)

print(f"Applying Batch 5 solutions ({len(ALL_B5)} problems)...")

updated_count = 0
for pid, approaches in ALL_B5.items():
    spid = str(pid)
    entry = gfg.get(spid)
    if not entry:
        print(f"Warning: ID {spid} not found directly in gfg!")
        continue

    entry["approaches"] = approaches
    gfg[spid] = entry

    target_url = entry.get("articleUrl")
    target_slug = entry.get("slug")

    for k, v in list(gfg.items()):
        if str(v.get("id")) == spid or (target_url and k == target_url) or (target_slug and k == target_slug):
            v["approaches"] = approaches
            gfg[k] = v

    updated_count += 1

with open("src/data/gfgAuthenticArticles.json", "w", encoding="utf-8") as f:
    json.dump(gfg, f, indent=2, ensure_ascii=False)

print(f"Successfully updated {updated_count} problems in gfgAuthenticArticles.json!")
