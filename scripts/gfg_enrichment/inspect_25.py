import json
import re

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

for item in items[:25]:
    # Extract slug from articleUrl
    url = item['articleUrl']
    url_slug = url.strip('/').split('/')[-1] if url else ''
    print(f"[{item['id']}] {item['topic']} > {item['subcategory']} > {item['title']}")
    print(f"    URL Slug: {url_slug}")
