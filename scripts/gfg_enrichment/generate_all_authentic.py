import json
import re
import os
import sys

# Load remaining problems report
with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

# Group 1 is already fixed and applied. Find remaining IDs
with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    current_data = json.load(f)

remaining = []
for p in report:
    pid = str(p['id'])
    art = current_data.get(pid)
    if art and ('Given the input specifications' in art.get('statement', '') or 'design an optimal algorithm' in art.get('statement', '')):
        remaining.append(p)

print(f"Total problems needing authentic generation: {len(remaining)}")

# Dictionary of specialized comprehensive problem definitions
# Any problem not explicitly customized will be derived with high-fidelity canonical templates
from specialized_definitions import SPECIALIZED_MAP

print(f"Loaded {len(SPECIALIZED_MAP)} specialized definitions.")
