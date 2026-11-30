import json
import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    gfg = json.load(f)

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

for p in report[50:60]:
    pid = str(p['id'])
    entry = gfg[pid]
    print(f"=== ID: {pid} | Title: {p['title']} | Subcat: {p['subcategory']} | Topic: {p['topic']} ===")
    print("Article URL:", p['articleUrl'])
    print("Statement:", entry.get('statement'))
    print("Example 0:", entry.get('examples', [{}])[0])
    app = entry.get('approaches', [{}])[0]
    print("Cpp Code:\n" + app.get('code', {}).get('cpp', '')[:250])
    print()
