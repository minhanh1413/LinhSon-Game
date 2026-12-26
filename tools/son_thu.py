"""Tách phần đỏ son của hình linh thú để game nhuộm được năm hệ.

Dùng:  python3 tools/son_thu.py          sau tools/nen_anh.py, khi có hình thu-<loài>-... mới
Vùng đỏ trong hình được đổi sang xám sáng, còn khuôn của vùng đó nằm ở son-<tên>.webp.
Lúc chơi, js/thu-hinh.js tô khuôn bằng màu của hệ rồi nhân lên hình. Không đọc điểm ảnh nên mở bằng file:// vẫn chạy.
"""
from pathlib import Path
import re,runpy,sys
import numpy as np
from PIL import Image,ImageFilter

root=Path(__file__).resolve().parents[1]
new=root/'assets/sprites/moi'

def split(im):
 a=np.asarray(im.convert('RGBA')).astype(np.float32)/255
 r,g,b,alpha=(a[...,i] for i in range(4))
 top,low=a[...,:3].max(-1),a[...,:3].min(-1)
 # Sắc quanh đỏ son, từ hồng tới đỏ cam. Nâu và vàng của lông, móng nằm ngoài khoảng này.
 span=top-low+1e-6
 hue=np.where(top==r,(g-b)/span*60,999)
 near=np.clip((27-hue)/9,0,1)*np.clip((hue+30)/10,0,1)
 red=near*np.clip((span/(top+1e-6)-.13)/.16,0,1)*np.clip((top-.25)/.15,0,1)
 # Bỏ các vệt li ti dọc nét mực: chỉ giữ chỗ có mảng đỏ ở quanh.
 mass=np.asarray(Image.fromarray((red*255).astype(np.uint8)).filter(ImageFilter.BoxBlur(4))).astype(np.float32)/255
 red=red*np.clip((mass-.12)/.18,0,1)
 light=np.clip((.3*r+.59*g+.11*b)*1.55,0,1)[...,None]
 k=red[...,None]
 out=a.copy();out[...,:3]=a[...,:3]*(1-k)+light*k
 mask=np.zeros_like(a);mask[...,:3]=1;mask[...,3]=red*(alpha>0)
 return [Image.fromarray((v*255).round().astype(np.uint8),'RGBA') for v in (out,mask)]

if __name__=='__main__':
 done=0
 for path in sorted(new.glob('thu-*.webp')):
  if not re.match(r'thu-((long|phuong|ho|cao|truc)-(nho|lon|oai|than)|(loi-long|bang-phuong|cuu-vi)(-than)?|trung|chieu|quy|dan|no|ho|danh-(long|phuong|ho|cao|truc|quy))$',path.stem):continue
  mask=new/('son-'+path.stem[4:]+'.webp')
  if mask.exists() and mask.stat().st_mtime>=path.stat().st_mtime:continue
  plain,son=split(Image.open(path))
  plain.save(path,'WEBP',quality=88,alpha_quality=90,method=5)
  son.save(mask,'WEBP',quality=40,alpha_quality=80,method=5)
  done+=1
 print('Đã tách',done,'hình')
 sys.argv=sys.argv[:1]
 runpy.run_path(str(root/'tools/asset_list.py'),run_name='__main__')
