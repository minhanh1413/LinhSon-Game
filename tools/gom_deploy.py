"""Gather the game into a deploy folder: python3 tools/gom_deploy.py <folder>
LinhSon-Game keeps one file per part. The deploy gets one css and two js files, in the
order index.html loads them, so the 1,000-file limit of a drag-and-drop upload goes to art."""
import re,shutil,sys
from pathlib import Path
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]).resolve()
if out==root or root in out.parents:sys.exit('Chọn một folder ngoài LinhSon-Game')
page=(root/'index.html').read_text()
css=re.findall(r'<link rel="stylesheet" href="(css/[^"]+)">',page)
js=re.findall(r'<script src="(js/[^"]+)"></script>',page)
early=js[:js.index('js/loading.js')+1]
late=js[len(early):]
def join(files,mark):return '\n'.join(mark.format(f)+(root/f).read_text().rstrip()+('\n;' if f.endswith('.js') else '\n') for f in files)
page=re.sub(r'<link rel="stylesheet" href="css/[^"]+">\n?','',page).replace('</head>','<link rel="stylesheet" href="css/linh-son.css"></head>',1)
for files,name in ((early,'js/dau.js'),(late,'js/linh-son.js')):
 page=page.replace(f'<script src="{files[0]}"></script>',f'<script src="{name}"></script>',1)
 for f in files[1:]:page=page.replace(f'<script src="{f}"></script>','',1)
for d in ('css','js'):(out/d).mkdir(parents=True,exist_ok=True)
(out/'css/linh-son.css').write_text(join(css,'/* {} */\n'))
(out/'js/dau.js').write_text(join(early,'// {}\n'))
(out/'js/linh-son.js').write_text(join(late,'// {}\n'))
(out/'index.html').write_text(page)
for f in ('sw.js','asset-hash.json'):shutil.copy2(root/f,out/f)
skip=('.DS_Store','.crdownload')
for f in (root/'assets').rglob('*'):
 if not f.is_file() or f.name.endswith(skip):continue
 to=out/f.relative_to(root)
 if to.exists() and to.stat().st_size==f.stat().st_size and to.read_bytes()==f.read_bytes():continue
 to.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(f,to)
want={f.relative_to(root) for f in (root/'assets').rglob('*')}|{Path(p) for p in ('css/linh-son.css','js/dau.js','js/linh-son.js','index.html','sw.js','asset-hash.json')}
files=[f.relative_to(out) for f in out.rglob('*') if f.is_file() and f.name!='.DS_Store']
extra=sorted(str(f) for f in files if f not in want)
print(len(css)+len(js),'file mã gộp còn 3. Folder có',len(files),'file, trần 1000.')
if extra:print('Thừa, nên dời đi:',len(extra),*extra[:12])
