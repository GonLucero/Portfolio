"""Copy sibling demo builds after building with PUBLIC_URL=/demos/<slug>."""
from pathlib import Path
import json
import shutil
import subprocess
root = Path(__file__).resolve().parents[1]
projects = {'crypto-web': 'crypto', 'videogames-app': 'videogames', 'meli': 'meli'}
manifest = []
for repo, slug in projects.items():
    source = root.parent / repo / 'client' / 'build'
    destination = root / 'client' / 'public' / 'demos' / slug
    if not (source / 'index.html').exists():
        raise SystemExit(f'Build missing: {source}')
    html = (source / 'index.html').read_text()
    if f'/demos/{slug}/static/' not in html:
        raise SystemExit(f'Build {repo} with PUBLIC_URL=/demos/{slug}')
    if destination.exists():
        shutil.rmtree(destination)
    shutil.copytree(source, destination, ignore=shutil.ignore_patterns('*.map', '_redirects'))
    commit = subprocess.check_output(['git', '-C', str(root.parent / repo), 'rev-parse', 'HEAD'], text=True).strip()
    manifest.append({'repository': repo, 'path': f'/demos/{slug}/', 'sourceCommit': commit})
(root / 'client' / 'public' / 'demos' / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
print('Copied three demo builds.')
