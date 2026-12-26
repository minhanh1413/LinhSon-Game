const KyAnh=(()=>{
const acts=[
['vao','Liên đài giáng thế',1400],['cho','Chờ giao đấu',1600],['di','Bộ pháp',840],['danh','Điểm quạt',800],['khung','Trúng đòn',480],['tung','Tụng kinh',1600],['lien','Liên Hoa Phất',1280,520],['chau','Thập Bát Châu',1600,1550],['hoa','Chuyển pha',1600],['no','Nộ tướng',1200],['phat','Đại Phật Trấn Sơn',2400],['bai','Bại trận',1800,580]]
function scene(i,t,fx=true){
 const [name,,ms]=acts[i],k=Math.min(15,Math.floor(t*16/ms)),x=name==='di'?690-120*t/ms:name==='danh'?440:570,y=371,u=name==='danh'?305:208
 const layers=[],add=(id,f,c,b,w,anchor=440)=>layers.push([id,Math.min(15,Math.max(0,f|0)),Math.round(c-w/2),Math.round(b-anchor*w/512),w])
 if(fx){
 if(name==='vao')add('sen-den',k,x,y+16,342)
 if(name==='tung')add('tich',k,x,y,348)
 if(name==='hoa'||name==='no')add('phap-luan',name==='hoa'?k:12+k%4,x,y+4,372)
 if(name==='phat'){
 add('phat-anh',k,x+28,y-25,396)
 }}
 add('hero',name==='phat'&&k>=11?12:Math.floor(t/160)%8,u,y,178)
 add(name,k,x,y,314)
 if(fx){
 if(name==='danh')add('vet',k,x-90,y-100,190,256)
 if(name==='lien'){
 if(t<1280)add('quat-cung',k,x-94,y-113,238,256)
 let p=(t-640)/480
 if(p>=0&&p<1)add('lien-dan',16*p,470-262*p,y-110,148,256)
 if(p>=1&&t<1760)add('lien-trung',(t-1120)/40,u,y-100,258,256)
 }
 if(name==='chau'){
 for(let j=0;j<6;j++){let p=(t-800-j*120)/530;if(p>=0&&p<1)add('chau-dan',16*p,498-290*p,y-113+(j-2.5)*25*Math.sin(Math.PI*p),85,256)}
 if(t>=1330&&t<2930)add('chau-khoa',(t-1330)/100,u,y,222)
 }
 if(name==='phat')add('chuong',k,u,y,374)
 }
 return layers
}
const sets=[acts,[],[]],names=['Kim Thiền Lộc','Thụy Kiếm Nga','Thiết Sạn Mã']
for(let b of [1,2]){
 let a=b===1
 sets[b]=acts.map(([id,label,ms],i)=>[(a?'vao cho di danh khung ngu tinh lo hoa no het bai':'vao cho di danh khung nhiet xao hoa-lo hoa no dap bai').split(' ')[i],
 (a?['Xuất trận',,, 'Chém ngang',,'Ngủ gật','Nhất Kiếm Tỉnh Mộng','Phi lô',,,'Bão lông vũ']:['Dậm gót',,,'Tát xẻng',,'Tụ nhiệt','Bách Vị Phi Sạn','Hồng Lô Bạo Hỏa',,,'Nhất Sạn Bình Sơn'])[i]||label,i===2?960:ms,({6:640,7:1100,10:100,11:480})[i]||0])
}
function draw(b,i,t,fx=true){
 if(!b)return scene(i,t,fx)
 let [id,,ms]=sets[b][i],k=Math.min(15,Math.floor(t*16/ms)),a=b===1,x=i===2?690-120*t/ms:i===3?438:570,y=a?371:364,u=i===3?305:208,L=[]
 function add(n,f=k,c=x,h=y,w=314,o=440){if(f>=0&&f<16)L.push([n,f|0,Math.round(c-w/2),Math.round(h-o*w/512),w])}
 if(fx){
 if(!i)add(a?'long':'got',k,x,374,310)
 if(i===8||i===9)add(a?'gian':'lo',i===8?k:12+k%4,x,374,370)
 }
 add('hero',i===10&&k>=11?12:Math.floor(t/160)%8,u,371,178)
 add(id)
 if(!fx)return L
 if(i===3)add('vet',k,x-95,266,208,256)
 if(i===5)add(a?'bong':'hoi',k,x-64,195,112,256)
 if(i===6){
 if(t<ms)add(a?'cung':'xuc',k,x-85,274,234,256)
 for(let j=0;j<(a?1:2);j++){
 let p=(t-640-j*160)/480
 add(a?'kiem':'rau',16*p,490-282*p,262-(a?0:80*Math.sin(Math.PI*p)),a?176:108,256)
 add('trung',(p-1)*12,u,265,208,256)
 }}
 if(i===7){
 let p=(t-800)/650
 add(a?'phi':'lua',16*p,485-277*p,a?342-153*Math.sin(Math.PI*p):374,a?103:200,a?256:440)
 add(a?'roi':'than',(t-1450)/78,u,374,260)
 }
 if(i===10){
 let p=(t-1650)/800
 if(a){add('song',16*p,494-286*p,260,234,256);add('bao-long',(t-1650)/53,u,372,322)}
 else{add('chan',k,x-104,371,355);add('chan-song',16*p,466-258*p,374,254)}
 }
 return L
}
 const ids=['hdt','nga','ma']
 const prefix=id=>'assets/sprites/ky-nhan/'+ids[id]+'-'
 const files=id=>window.LinhAssets.filter(x=>x.startsWith(prefix(id)))
 function pose(f,u){
  const q=f.kn,dt=(u-q.since)*1000,a=sets[q.id]
  if(dt<a[q.pose][2]+(a[q.pose][3]||0))return [q.pose,dt]
  if(q.sleep>u)return [5,dt%1600]
  if(u-f.reel<.48)return [4,(u-f.reel)*1000]
  if(u<2.2)return [2,Math.max(0,u-1.4)*1000]
  return u>=40?[9,u*1000%1200]:[1,u*1000%1600]
 }
 function paint(c,f,u,hx){
  const b=f.kn.id,[i,ms]=pose(f,u),layers=draw(b,i,ms)
  const center=n=>{const layer=layers.find(l=>l[0]===n);return layer[2]+layer[4]/2}
  const hero=center('hero'),boss=center(sets[b][i][0])
  for(const [n,k,x,y,w] of layers){
   if(n==='hero')continue
   const [file,slot]=KyAtlas[ids[b]][n]
   const img=window.LinhLoad.image(prefix(b)+file+'.webp')
   if(!img.naturalWidth)continue
   const size=160,W=w*.42
   const cx=x+w/2,ratio=Math.max(0,Math.min(1,(cx-hero)/(boss-hero)))
   const X=hx+(f.m.x-hx)*ratio+(cx-hero-(boss-hero)*ratio)*.42
   c.drawImage(img,(slot%2*4+k%4)*size,((slot>>1)*4+(k>>2))*size,size,size,X-W/2,388+(y-371)*.42,W,W)
  }
 }
 return {files,paint,prefix,label:(f,u)=>sets[f.kn.id][pose(f,u)[0]][1]}
})()
