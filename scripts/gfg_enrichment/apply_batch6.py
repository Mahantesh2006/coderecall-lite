import json
import sys
sys.path.append("scripts/gfg_enrichment")

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

from batch6_backtracking_greedy import BT_GREEDY_SOLUTIONS
from batch6_graphs import GRAPH_SOLUTIONS

ALL_B6 = {}
ALL_B6.update(BT_GREEDY_SOLUTIONS)
ALL_B6.update(GRAPH_SOLUTIONS)

print(f"Applying Batch 6 solutions ({len(ALL_B6)} problems)...")

updated_count = 0
for pid, approaches in ALL_B6.items():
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
