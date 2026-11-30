import json

with open('./test/gfg_hallucinated_report.json', 'r', encoding='utf-8') as f:
    report = json.load(f)

with open('./src/data/gfgAuthenticArticles.json', 'r', encoding='utf-8') as f:
    current_data = json.load(f)

has_code_count = 0
for p in report:
    pid = str(p['id'])
    entry = current_data.get(pid)
    if entry and entry.get('approaches'):
        app = entry['approaches'][0]
        code = app.get('code', {})
        if code.get('cpp') and len(code.get('cpp')) > 20:
            has_code_count += 1

print(f"Total problems in report: {len(report)}")
print(f"Problems with existing code in approaches: {has_code_count}")
