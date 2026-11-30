import json

with open("src/data/gfgAuthenticArticles.json", "r", encoding="utf-8") as f:
    gfg = json.load(f)

from batch2_solutions import BATCH2_SOLUTIONS

print(f"Applying Batch 2 solutions ({len(BATCH2_SOLUTIONS)} problems)...")

updated_count = 0
for pid, approaches in BATCH2_SOLUTIONS.items():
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
