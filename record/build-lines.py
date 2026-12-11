#!/usr/bin/env python3
"""Regenerate record/lines.js from lines-all.json minus excluded.json, grouped by app home tile."""
import json, os

here = os.path.dirname(os.path.abspath(__file__))
data = json.load(open(os.path.join(here, 'lines-all.json'), encoding='utf-8'))
exf = os.path.join(here, 'excluded.json')
ex = json.load(open(exf, encoding='utf-8')) if os.path.exists(exf) else {}
secs = set(ex.get('sections', []))
ids = set(ex.get('lines', []))
rev = int(ex.get('rev', 0))

tiles = data['tiles']
tile_ids = [t['id'] for t in tiles]

def is_excluded(l):
    return l['section'] in secs or l['id'] in ids

counts = {t: {'total': 0, 'recorded': 0, 'missing': 0} for t in tile_ids}
lines = []
for l in data['lines']:
    tid = l['section'] if l['section'] in counts else 'shared'
    counts[tid]['total'] += 1
    if is_excluded(l):
        counts[tid]['recorded'] += 1
    else:
        counts[tid]['missing'] += 1
        lines.append({'id': l['id'], 'ids': l['ids'], 'section': tid, 'sec': l.get('sec', ''), 'text': l['text']})

payload = {
    'version': 20 + rev,
    'rev': rev,
    'tiles': [{'id': t['id'], 'name': t['name'],
               'total': counts[t['id']]['total'],
               'recorded': counts[t['id']]['recorded'],
               'missing': counts[t['id']]['missing']} for t in tiles],
    'alreadyRecorded': data.get('alreadyRecorded', {}),
    'excludedSections': sorted(secs),
    'excludedLines': sorted(ids),
    'lines': lines,
}
with open(os.path.join(here, 'lines.js'), 'w', encoding='utf-8') as f:
    f.write('window.YG_LINES=' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';')

print('served lines:', len(lines), '| rev:', rev)
for t in payload['tiles']:
    print(f"  {t['id']:10} {t['name'][:26]:28} total={t['total']:3d} recorded={t['recorded']:3d} missing={t['missing']:3d}")
