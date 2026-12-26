"""Nối tờ chính (5 hàng) và tờ vui (4 hàng) của linh thú thành một tờ 9 hàng, để bản deploy ít file.

Dùng:  python3 tools/noi_thu.py <thư mục có thu-*.png> ...
Ghi vào assets/sprites/moi/, sau đó chạy tools/nen_anh.py rồi tools/son_thu.py.
"""
from pathlib import Path
import sys
from PIL import Image

out=Path(__file__).resolve().parents[1]/'assets/sprites/moi'
found={p.stem:p for d in sys.argv[1:] for p in Path(d).glob('thu-*.png')}
done=0
for name,path in sorted(found.items()):
 fun=found.get(name+'-vui')
 if not fun:continue
 a,b=Image.open(path).convert('RGBA'),Image.open(fun).convert('RGBA')
 assert a.size==(2048,1280) and b.size==(2048,1024),(name,a.size,b.size)
 sheet=Image.new('RGBA',(2048,2304))
 sheet.paste(a,(0,0));sheet.paste(b,(0,1280));sheet.save(out/(name+'.png'),compress_level=1)
 done+=1
print('Đã nối',done,'tờ')
