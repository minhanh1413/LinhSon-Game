"""Run python3 tools/cloudflare.py to build a clean Pages Direct Upload ZIP."""
import json
import re
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED
from hashlib import sha1

root = Path(__file__).resolve().parents[1]
target = root / 'LinhSon-Cloudflare.zip'
with TemporaryDirectory() as tmp:
    site = Path(tmp) / 'site'
    subprocess.run([sys.executable, str(root/'tools/gom_deploy.py'), str(site)], check=True)
    files = {p.relative_to(site).as_posix(): p for p in site.rglob('*') if p.is_file()}
    page = files['index.html'].read_text()
    refs = set(re.findall(r'(?:src|href)="((?:assets|js|css)/[^"?#]+)', page))
    manifest = files['asset-hash.json']
    hashes = json.loads(manifest.read_text())
    refs.update(hashes)
    refs.update(re.findall(r'"(assets/[^"]+)"', files['js/dau.js'].read_text().split('window.LinhAssets=',1)[1].split(';',1)[0]))
    missing = refs - files.keys()
    if missing:
        sys.exit(f'Thiếu tài nguyên: {sorted(missing)}')
    manifest.write_text(json.dumps({k: sha1(files[k].read_bytes()).hexdigest()[:8] for k in hashes}, indent=0)+'\n')
    large = [k for k,p in files.items() if p.stat().st_size > 25*1024**2]
    if large or len(files)>1000:
        sys.exit(f'Không tạo ZIP mới. {len(files)} file, vượt 25 MiB: {large}. Nếu quá 1000 file, dùng gom_deploy.py và Wrangler.')
    archive = Path(tmp)/target.name
    with ZipFile(archive,'w',ZIP_DEFLATED,compresslevel=1) as z:
        for name,p in sorted(files.items()):
            z.write(p,name)
    with ZipFile(archive) as z:
        bad = z.testzip()
        if bad:
            sys.exit(f'Lỗi ZIP: {bad}')
        print(len(refs),'references OK. Max MiB:',round(max(i.file_size for i in z.infolist())/2**20,2))
    archive.replace(target)
    print(target,round(target.stat().st_size/2**20,1),'MiB')
