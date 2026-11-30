import json

with open('./src/data/striverAuthenticArticles.json', 'r', encoding='utf-8') as f:
    striver_data = json.load(f)

first_key = list(striver_data.keys())[0]
first_val = striver_data[first_key]
print("Keys in entry:", list(first_val.keys()))
print("Sample URL:", first_key)
print("Title field:", first_val.get('title'), first_val.get('name'))
print("Statement:", first_val.get('statement')[:100])
