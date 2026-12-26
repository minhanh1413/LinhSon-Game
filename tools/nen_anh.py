"""Nén mọi PNG trong assets sang WebP rồi cập nhật js/asset-list.js.

Dùng:  python3 tools/nen_anh.py          sau khi bỏ PNG mới vào assets/sprites/moi/
Cần Pillow. PNG được thay bằng WebP cùng tên, nên giữ bản PNG gốc ở LinhSon-Design hoặc V6.
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import io,runpy,sys
from PIL import Image,ImageChops,ImageStat

root=Path(__file__).resolve().parents[1]
PAPER=(245,236,215)

def flat(im):
 """The picture as the game shows it, over paper."""
 if im.mode=='RGB':return im
 base=Image.new('RGB',im.size,PAPER)
 base.paste(im,mask=im.getchannel('A'))
 return base

def pack(im,**options):
 out=io.BytesIO()
 im.save(out,'WEBP',**options)
 return out.getvalue()

def encode(im):
 """Big sheets are drawn smaller than they are painted, so they take a little
 more compression. Icons and digits stay near lossless."""
 area=im.width*im.height
 small=area<150_000
 alpha=100 if small else 80 if area>1_000_000 else 88
 for quality in (90,95) if small else (82,90) if area>1_000_000 else (85,90):
  data=pack(im,quality=quality,alpha_quality=alpha,method=5,use_sharp_yuv=True)
  error=ImageStat.Stat(ImageChops.difference(flat(im),flat(Image.open(io.BytesIO(data))))).rms
  if max(error)<4:break
 if small:
  exact=pack(im,lossless=True,quality=70,method=4)
  if len(exact)<=max(len(data)*1.2,12000):data=exact
 return data

def convert(path):
 im=Image.open(path);im.load()
 clear='A' in im.mode or 'transparency' in im.info
 im=im.convert('RGBA' if clear else 'RGB')
 if clear and im.getchannel('A').getextrema()==(255,255):im=im.convert('RGB')
 data,before,target=encode(im),path.stat().st_size,path.with_suffix('.webp')
 # Rename then fill: the project folder may refuse deletes.
 path.rename(target)
 target.write_bytes(data)
 return before,len(data)

if __name__=='__main__':
 files=sorted((root/'assets').rglob('*.png'))
 with ProcessPoolExecutor() as pool:done=list(pool.map(convert,files,chunksize=4))
 print(len(files),'PNG:',round(sum(a for a,_ in done)/1e6,1),'MB ->',round(sum(b for _,b in done)/1e6,1),'MB')
 sys.argv=sys.argv[:1]
 runpy.run_path(str(root/'tools/asset_list.py'),run_name='__main__')
