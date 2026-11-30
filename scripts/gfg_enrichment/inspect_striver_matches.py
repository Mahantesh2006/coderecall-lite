import json
import re

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    current_data = json.load(f)

with open('./src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver_data = json.load(f)

remaining = [p for p in report if current_data.get(str(p['id']), {}).get('statement', '').startswith('Given the input specifications')]

striver_items = list(striver_data.values())

def norm(s):
    if not s: return ""
    return re.sub(r'[^a-z0-9]', '', str(s).lower())

samples = []
matched_ids = set()

for p in remaining:
    title_norm = norm(p['title'])
    slug_norm = norm(p['slug'])

    matched_s = None
    for s in striver_items:
        s_name = norm(s.get('name', ''))
        s_slug = norm(s.get('slug', ''))
        if title_norm and s_name and (title_norm == s_name or slug_norm == s_slug):
            matched_s = s
            break
        # Also check exact containment if length > 8
        if len(title_norm) > 8 and len(s_name) > 8:
            if title_norm in s_name or s_name in title_norm:
                matched_s = s
                break

    if matched_s:
        matched_ids.add(p['id'])
        samples.append({
            'gfg_id': p['id'],
            'gfg_title': p['title'],
            'striver_name': matched_s.get('name'),
            'statement': matched_s.get('statement', '')[:120],
            'example_0': matched_s.get('examples', [{}])[0]
        })

print(f"Total remaining needing authentic data: {len(remaining)}")
print(f"Total matched accurately with Striver: {len(matched_ids)}")
print("Sample 5 matches:")
for sm in samples[:5]:
    print(f"GFG #{sm['gfg_id']} '{sm['gfg_title']}' -> Striver '{sm['striver_name']}'")
    print(f"  Statement: {sm['statement']}...")
    print(f"  Example 0: {sm['example_0']}")
    print("---")
