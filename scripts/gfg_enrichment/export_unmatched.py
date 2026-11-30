import json
import re

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

with open('./src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver_data = json.load(f)

striver_by_slug = {}
striver_by_name = {}
for k, v in striver_data.items():
    slug = v.get('slug', '').lower().replace('-', '').replace(' ', '')
    name = v.get('name', '').lower().replace('-', '').replace(' ', '').replace('article', '')
    if slug: striver_by_slug[slug] = v
    if name: striver_by_name[name] = v

def norm(s):
    return re.sub(r'[^a-z0-9]', '', str(s).lower())

unmatched = []
for item in items:
    p_slug = norm(item['slug'])
    p_title = norm(item['title'])
    url_slug = norm(item['articleUrl'].strip('/').split('/')[-1])
    
    found = None
    if p_slug in striver_by_slug:
        found = striver_by_slug[p_slug]
    elif url_slug in striver_by_slug:
        found = striver_by_slug[url_slug]
    elif p_title in striver_by_name:
        found = striver_by_name[p_title]
    else:
        for s_name, s_val in striver_by_name.items():
            if len(p_title) > 6 and (p_title == s_name or (len(s_name) > 6 and (p_title in s_name or s_name in p_title))):
                found = s_val
                break
    
    if not (found and found.get('statement') and not found.get('statement', '').startswith('Given the input specifications')):
        unmatched.append(item)

print(f"Total unmatched: {len(unmatched)}")
# Save unmatched to scripts/gfg_enrichment/unmatched.json
with open('./scripts/gfg_enrichment/unmatched.json', 'w', encoding='utf-8') as f:
    json.dump(unmatched, f, indent=2, ensure_ascii=False)

# Print a breakdown of unmatched by topic
from collections import Counter
c = Counter(x['topic'] for x in unmatched)
for t, cnt in c.items():
    print(f"  {t.ljust(22)}: {cnt}")
