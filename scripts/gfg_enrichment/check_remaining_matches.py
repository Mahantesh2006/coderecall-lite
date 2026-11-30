import json
import re

with open('./src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver_data = json.load(f)

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    current_data = json.load(f)

remaining = [p for p in report if current_data.get(str(p['id']), {}).get('statement', '').startswith('Given the input specifications')]

print(f"Total remaining: {len(remaining)}")

# Check how many can be matched by:
# 1. slug in striver
# 2. normalized title in striver
# 3. striver leetcodeUrl slug or title
striver_by_slug = {}
striver_by_name = {}
for k, v in striver_data.items():
    slug = v.get('slug', '').lower().replace('-', '').replace(' ', '')
    name = v.get('name', '').lower().replace('-', '').replace(' ', '').replace('article', '')
    if slug: striver_by_slug[slug] = v
    if name: striver_by_name[name] = v

def norm(s):
    return re.sub(r'[^a-z0-9]', '', str(s).lower())

matched = []
unmatched = []

for p in remaining:
    p_slug = norm(p['slug'])
    p_title = norm(p['title'])
    
    found = None
    if p_slug in striver_by_slug:
        found = striver_by_slug[p_slug]
    elif p_title in striver_by_name:
        found = striver_by_name[p_title]
    else:
        # substring match
        for s_name, s_val in striver_by_name.items():
            if len(p_title) > 6 and (p_title == s_name or (len(s_name) > 6 and (p_title in s_name or s_name in p_title))):
                found = s_val
                break
    
    if found and not found.get('statement', '').startswith('Given the input specifications'):
        matched.append((p, found))
    else:
        unmatched.append(p)

print(f"Direct match with TakeUForward: {len(matched)}")
print(f"Unmatched (needs authentic GFG generation): {len(unmatched)}")
