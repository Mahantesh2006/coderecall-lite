import json
import os
import re

DATA_PATH = './src/data/gfgAuthenticArticles.json'

def normalize_key(s: str) -> str:
    return re.sub(r'[^a-z0-9]', '', s.lower())

def apply_enrichment_dict(enrichments: dict):
    print(f"Loading {DATA_PATH}...")
    with open(DATA_PATH, 'r', encoding='utf-8') as f:
        data = json.load(f)

    applied_count = 0
    for str_id, item in enrichments.items():
        num_id = str(str_id)
        if num_id not in data:
            print(f"Warning: ID {num_id} not found in dataset!")
            continue

        orig = data[num_id]
        orig_name = item.get('name', orig.get('name'))
        article_url = orig.get('articleUrl')
        slug = orig.get('slug')

        # Update fields
        orig['name'] = orig_name
        orig['statement'] = item['statement']
        orig['examples'] = item['examples']

        if 'approaches' in item and len(item['approaches']) > 0:
            orig['approaches'] = item['approaches']

        # Sync across all matching index keys
        keys_to_sync = [num_id]
        if article_url:
            keys_to_sync.append(article_url)
        if slug:
            keys_to_sync.append(slug)
            keys_to_sync.append(normalize_key(slug))
        if orig_name:
            keys_to_sync.append(normalize_key(orig_name))

        for k in keys_to_sync:
            if k in data:
                data[k] = orig

        applied_count += 1

    print(f"Saving updated {DATA_PATH} with {applied_count} updated problems...")
    with open(DATA_PATH, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    print(f"Successfully applied {applied_count} problem enrichments!")

if __name__ == '__main__':
    # Test loading group 1 if exported as json
    pass
