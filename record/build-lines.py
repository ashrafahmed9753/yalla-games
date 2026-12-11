#!/usr/bin/env python3
"""Regenerate record/lines.js = lines-all.json minus excluded.json."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__))
allf = os.path.join(here, 'lines-all.json')
exf  = os.path.join(here, 'excluded.json')
outf = os.path.join(here, 'lines.js')

data = json.load(open(allf, encoding='utf-8'))
ex = json.load(open(exf, encoding='utf-8')) if os.path.exists(exf) else {}
secs = set(ex.get('sections', []))
ids  = set(ex.get('lines', []))

lines = [l for l in data['lines'] if l['section'] not in secs and l['id'] not in ids]
dropped = len(data['lines']) - len(lines)

rev = int(ex.get('rev', 0))
payload = {
    'version': 10 + rev,
    'rev': rev,
    'sections': data['sections'],
    'soundsKept': data.get('soundsKept', []),
    'alreadyRecorded': data.get('alreadyRecorded', {}),
    'excludedSections': sorted(secs),
    'excludedLines': sorted(ids),
    'lines': lines,
}
with open(outf, 'w', encoding='utf-8') as f:
    f.write('window.YG_LINES=' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';')
print('lines served:', len(lines), '| dropped:', dropped, '| rev:', rev)
