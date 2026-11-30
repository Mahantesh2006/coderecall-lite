import json
from collections import Counter
import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

with open('./scripts/gfg_enrichment/all_needing_fix.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

counts = Counter(x['topic'] for x in items)
for t, c in counts.items():
    print(f"{t.ljust(25)}: {c}")
