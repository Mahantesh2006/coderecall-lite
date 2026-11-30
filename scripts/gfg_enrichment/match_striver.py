import json
import re

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    current_data = json.load(f)

with open('./src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver_data = json.load(f)

# Collect remaining
remaining = [p for p in report if current_data.get(str(p['id']), {}).get('statement', '').startswith('Given the input specifications')]
print(f"Remaining needing authentic data: {len(remaining)}")

striver_items = list(striver_data.values())

def norm(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())

matches = 0
for p in remaining:
    title_norm = norm(p['title'])
    slug_norm = norm(p['slug'])
    url_norm = norm(p['articleUrl'])

    # Find match in striver
    m = None
    for s in striver_items:
        s_title = norm(s.get('title', ''))
        s_slug = norm(s.get('slug', ''))
        if title_norm and (s_title == title_norm or s_slug == slug_norm):
            m = s
            break
        if len(title_norm) > 5 and (title_norm in s_title or s_title in title_norm):
            m = s
            break
    if m:
        matches += 1

print(f"Matched with TakeUForward Striver authentic dataset: {matches} / {len(remaining)}")
