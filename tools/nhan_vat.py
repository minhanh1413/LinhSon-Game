"""Đưa hình nhân vật mới vào game: python3 tools/nhan_vat.py <folder PNG>

Nhận mọi tờ PNG tên hv-rN-*, hero-*, tho-nap-*, na-anh, ht-than trong folder. Thu ô về cỡ game vẽ, nén WebP,
chép đè vào assets/sprites/moi (hero-chay vào assets/loading), cắt ảnh đại diện mat-rN từ hv-rN-dung,
rồi cập nhật danh sách tài nguyên. PNG gốc không bị đụng tới. Số khung và điểm tay: js/motion.js, js/nhan-vat.js.
"""
import io,re,runpy,sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]
moi=root/'assets/sprites/moi'
# Người đứng cao 78% ô. Trong trận ô hiện tối đa 246 px nên 384 là đủ nét; tờ hiện to ngoài bảng giữ 512.
FRAMES={'dung':16,'chuong1':16,'chuong2':16,'chuong3':24,'kiem':24,'phu':24,'thien':16}
BIG=re.compile(r'-(dung|thien)$|^(tho-nap|na-anh|ht-than|hero-chay)')

# Tên bên vẽ → tên trong game. Hai tờ 16 khung a, b nối thành một tờ 32 khung.
def rename(name):
 m=re.fullmatch(r'hv-r(\d)-(\w+)',name)
 if not m or m[2] in FRAMES:return name
 r,act=int(m[1]),m[2];stage=['tc','kd','na','ht']
 if act in ('an','dang','luan','kiemta'):return f'hero-bao-r{r}-'+act.replace('kiemta','kiem')
 if act=='ngoi':return f'hero-{stage[r]}-r{r}'
 if act=='day':return f'hero-{stage[r-1]}-r{r}'
 return {'anh':'na-anh','than':'ht-than','nga':'hero-md-nga','thitrien':'hero-md-thi-trien'}[act]

def frames(name):
 act=name.split('-')[-1]
 if name.startswith('hv-'):return FRAMES[act]
 if name=='hero-chay':return 8
 return 32 if re.match(r'hero-(chieu|vai)-',name) else 16

def save(im,path,quality=88):
 out=io.BytesIO();im.save(out,'WEBP',quality=quality,alpha_quality=88,method=5,use_sharp_yuv=True)
 path.write_bytes(out.getvalue());return len(out.getvalue())

def convert(path):
 name=path.stem;im=Image.open(path).convert('RGBA')
 pair=re.fullmatch(r'hv-(r\d)-(chieu|vai)([ab])',name)
 if pair:
  if pair[3]=='b':return name+' nối vào tờ a',0
  tail=Image.open(path.with_name(name[:-1]+'b.png')).convert('RGBA');both=Image.new('RGBA',(im.width,im.height*2))
  both.paste(im,(0,0));both.paste(tail,(0,im.height));im=both;name='hero-'+pair[2]+'-'+pair[1]
 name=rename(name);n=frames(name)
 cols=max(1,round((n*im.width/im.height)**.5));cell=im.width/cols;rows=-(-n//cols)
 if abs(im.height-cell*rows)>2:return name+': lưới lạ '+str(im.size)+', bỏ qua',0
 if name.startswith('tho-nap'):
  # Khói trắng ngọc trên nền đen: độ sáng thành alpha, màu linh căn do js/nhan-vat.js nhuộm.
  a=im.convert('L').point(lambda v:min(255,round(max(0,v-3)*1.3)));im=Image.new('RGBA',im.size,(255,255,255,0));im.putalpha(a)
 want=min(round(cell),512 if BIG.search(name) else 384)
 if want!=cell:im=im.resize((want*cols,want*rows),Image.LANCZOS)
 size=save(im,(root/'assets/loading' if name=='hero-chay' else moi)/(name+'.webp'))
 if name.endswith('-dung'):face(im.crop((0,0,want,want)),name[3:5])
 return name+' '+str(im.size),size

def face(im,rank):
 """Đầu và vai trong khung vuông, tính từ đỉnh đầu."""
 box=im.getchannel('A').point(lambda a:255 if a>60 else 0).getbbox();u=im.width/512
 side=round(190*u);x=round(262*u)-side//2;y=max(0,box[1]-round(4*u))
 save(im.crop((x,y,x+side,y+side)).resize((190,190),Image.LANCZOS),moi/('mat-'+rank+'.webp'),92)

if __name__=='__main__':
 files=[p for p in sorted(Path(sys.argv[1]).glob('*.png')) if re.match(r'(hv-r\d-|hero-|tho-nap-|na-anh|ht-than)',p.name)]
 with ProcessPoolExecutor() as pool:done=list(pool.map(convert,files))
 for note,_ in done:print(note)
 print(len(files),'tờ,',round(sum(n for _,n in done)/1e6,1),'MB')
 sys.argv=sys.argv[:1]
 runpy.run_path(str(root/'tools/asset_list.py'),run_name='__main__')
