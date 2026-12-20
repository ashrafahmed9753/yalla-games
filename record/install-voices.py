#!/usr/bin/env python3
"""Install Ashraf's voice recordings (zip from the record page) into the Yalla Games repo.

Usage:
  python3 voices_install.py --zip FILE --repo DIR [--apply] [--out REPORT.md]

Reads the zip the record page produces: one audio file per line named <id>.<ext>
plus manifest.json. Validates each file against the line list the page served
(record/lines.js), transcodes to the app's format (mp3 mono 24k), encrypts with
the app's AES-256-GCM key, and writes audio/<id>.enc + app/audio/<id>.enc.

Without --apply nothing is written; the report says what would happen.
"""
import argparse, json, os, re, shutil, subprocess, sys, tempfile, zipfile, hashlib

FFMPEG = 'ffmpeg'
FFPROBE = 'ffprobe'


def sh(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def load_lines(repo):
    p = os.path.join(repo, 'record', 'lines.js')
    raw = open(p, encoding='utf-8').read()
    data = json.loads(raw.split('=', 1)[1].rstrip().rstrip(';'))
    return data, {l['id']: l for l in data['lines']}


def app_key(repo):
    """The AES-GCM key the app uses, read from the live bundle."""
    adir = os.path.join(repo, 'app', 'assets')
    for f in sorted(os.listdir(adir)):
        if not (f.startswith('index-') and f.endswith('.js')):
            continue
        s = open(os.path.join(adir, f), encoding='utf-8', errors='replace').read()
        m = re.search(r'importKey\("raw",Uint8Array\.from\(atob\("([^"]+)"\)', s)
        if m:
            import base64
            return base64.b64decode(m.group(1))
    raise SystemExit('could not find the audio key in app/assets/index-*.js')


def playable_ids(repo):
    """ids the app actually plays today: keys of the clip map in the bundle."""
    adir = os.path.join(repo, 'app', 'assets')
    ids = set()
    for f in sorted(os.listdir(adir)):
        if not f.endswith('.js'):
            continue
        s = open(os.path.join(adir, f), encoding='utf-8', errors='replace').read()
        ids |= set(re.findall(r'"audio/([A-Za-z0-9_]+)\.enc"', s))
        ids |= set(re.findall(r'audio/([A-Za-z0-9_]+)\.enc', s))
    return ids


def probe(path):
    r = sh([FFPROBE, '-v', 'error', '-show_entries',
            'stream=codec_type,codec_name,sample_rate,channels:format=duration',
            '-of', 'json', path])
    if r.returncode != 0:
        return None
    d = json.loads(r.stdout or '{}')
    streams = d.get('streams') or []
    audio = [s for s in streams if s.get('codec_type') == 'audio']
    dur = float((d.get('format') or {}).get('duration') or 0)
    return {'has_audio': bool(audio), 'duration': dur,
            'codec': audio[0].get('codec_name') if audio else None}


def mean_volume(path):
    r = sh([FFMPEG, '-v', 'info', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'])
    m = re.search(r'mean_volume:\s*(-?[\d.]+) dB', r.stderr or '')
    return float(m.group(1)) if m else None


def to_mp3(src, dst):
    r = sh([FFMPEG, '-v', 'error', '-y', '-i', src, '-vn', '-ac', '1', '-ar', '24000',
            '-c:a', 'libmp3lame', '-q:a', '6', dst])
    return r.returncode == 0 and os.path.exists(dst)


def encrypt(key, mp3_path, out_path):
    """AES-256-GCM: iv(12) || ciphertext || tag(16), same as the app."""
    import subprocess as sp
    js = r'''
const fs=require("fs"),crypto=require("crypto");
const key=Buffer.from(process.argv[1],"base64");
const data=fs.readFileSync(process.argv[2]);
const iv=crypto.randomBytes(12);
const c=crypto.createCipheriv("aes-256-gcm",key,iv);
const ct=Buffer.concat([c.update(data),c.final()]);
fs.writeFileSync(process.argv[3],Buffer.concat([iv,ct,c.getAuthTag()]));
const b=fs.readFileSync(process.argv[3]);
const d=crypto.createDecipheriv("aes-256-gcm",key,b.slice(0,12));
d.setAuthTag(b.slice(b.length-16));
const back=Buffer.concat([d.update(b.slice(12,b.length-16)),d.final()]);
process.exit(back.equals(data)?0:1);
'''
    import base64
    r = sp.run(['node', '-e', js, base64.b64encode(key).decode(), mp3_path, out_path],
               capture_output=True, text=True)
    return r.returncode == 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--zip', required=True)
    ap.add_argument('--repo', required=True)
    ap.add_argument('--apply', action='store_true')
    ap.add_argument('--out', default=None)
    a = ap.parse_args()

    data, lines = load_lines(a.repo)
    key = app_key(a.repo)
    playable = playable_ids(a.repo)
    work = tempfile.mkdtemp(prefix='voices-')
    with zipfile.ZipFile(a.zip) as z:
        z.extractall(work)
    manifest = {}
    mpath = os.path.join(work, 'manifest.json')
    if os.path.exists(mpath):
        try:
            m = json.load(open(mpath, encoding='utf-8'))
            manifest = {l['id']: l for l in m.get('lines', [])}
        except Exception as e:
            print('manifest.json unreadable:', e)

    files = [f for f in sorted(os.listdir(work))
             if os.path.isfile(os.path.join(work, f)) and not f.startswith('.')]
    rows = []
    for f in files:
        if f.lower() in ('manifest.json', 'readme.txt'):
            continue
        base, ext = os.path.splitext(f)
        src = os.path.join(work, f)
        row = {'file': f, 'id': base, 'verdict': '', 'note': '', 'seconds': None}
        if base not in lines:
            row['verdict'] = 'reject'
            row['note'] = 'معرّف مش في قايمة الصفحة'
            rows.append(row)
            continue
        info = probe(src)
        if not info or not info['has_audio']:
            row['verdict'] = 'reject'
            row['note'] = 'ملف مش صوت أو تالف'
            rows.append(row)
            continue
        row['seconds'] = round(info['duration'], 2)
        if info['duration'] < 0.25:
            row['verdict'] = 'reject'
            row['note'] = 'أقصر من ربع ثانية'
            rows.append(row)
            continue
        if info['duration'] > 30:
            row['verdict'] = 'reject'
            row['note'] = 'أطول من ٣٠ ثانية'
            rows.append(row)
            continue
        mv = mean_volume(src)
        row['db'] = mv
        if mv is not None and mv < -45:
            row['verdict'] = 'reject'
            row['note'] = 'صوت واطي جدًا / ساكت'
            rows.append(row)
            continue
        exists = os.path.exists(os.path.join(a.repo, 'audio', base + '.enc'))
        row['existing'] = exists
        row['playable'] = base in playable
        mp3 = os.path.join(work, base + '.mp3')
        if not to_mp3(src, mp3):
            row['verdict'] = 'reject'
            row['note'] = 'فشل التحويل'
            rows.append(row)
            continue
        if a.apply:
            enc = os.path.join(work, base + '.enc')
            if not encrypt(key, mp3, enc):
                row['verdict'] = 'reject'
                row['note'] = 'فشل التشفير أو التحقق'
                rows.append(row)
                continue
            names = [base] + [x for x in (lines[base].get('ids') or []) if x != base]
            for name in names:
                for d in ('audio', os.path.join('app', 'audio')):
                    shutil.copyfile(enc, os.path.join(a.repo, d, name + '.enc'))
            row['verdict'] = 'installed-replace' if exists else 'installed-new'
        else:
            row['verdict'] = 'would-replace' if exists else 'would-add'
        if not row['playable']:
            row['note'] = (row['note'] + ' ' if row['note'] else '') + \
                'القسم ده مش موصول بالصوت في اللعبة — الملف بيتحفظ بس مش هيتشغل'
        rows.append(row)

    ok = [r for r in rows if r['verdict'].startswith(('installed', 'would'))]
    bad = [r for r in rows if r['verdict'] == 'reject']
    print('files in zip:', len(rows), '| ok:', len(ok), '| rejected:', len(bad))
    for r in rows:
        print(f"  {r['id']:18} {r['verdict']:18} {r['seconds'] or ''} {r['note']}")
    out = {'zip': os.path.abspath(a.zip), 'applied': a.apply, 'total': len(rows),
           'ok': len(ok), 'rejected': len(bad), 'rows': rows}
    if a.out:
        open(a.out, 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, indent=1))
        print('report:', a.out)
    return 0


if __name__ == '__main__':
    sys.exit(main())
