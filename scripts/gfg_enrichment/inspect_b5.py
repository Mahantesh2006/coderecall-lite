import json
import re

with open('scripts/gfg_enrichment/batch5_list.json', 'r', encoding='utf-8') as f:
    b5 = json.load(f)
with open('src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)
with open('src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver = json.load(f)

def clean(s):
    s = s.lower()
    s = re.sub(r'[^a-z0-9]', ' ', s)
    tokens = [w for w in s.split() if w not in {'a', 'an', 'the', 'in', 'of', 'to', 'for', 'binary', 'tree', 'trees', 'bst'}]
    return set(tokens)

matches = {}
for p in b5:
    spid = str(p['id'])
    entry = gfg.get(spid, {})
    name = entry.get('name', '')
    url = entry.get('articleUrl', '')
    p_tokens = clean(name)

    best_match = None
    best_score = 0
    for sk, sv in striver.items():
        sname = sv.get('name', '')
        s_tokens = clean(sname)
        if not p_tokens or not s_tokens:
            continue
        common = p_tokens & s_tokens
        score = len(common) / max(len(p_tokens), len(s_tokens))
        if score > best_score and len(common) >= 1:
            best_score = score
            best_match = (sk, sname, sv)

    if best_match and best_score >= 0.5:
        matches[spid] = best_match
        print(f"MATCH ({best_score:.2f}): {spid} '{name}' -> Striver: '{best_match[1]}'")
    else:
        print(f"NO MATCH: {spid} '{name}' (tokens: {p_tokens})")

print(f"\nTotal high quality matches from Striver: {len(matches)} / {len(b5)}")
