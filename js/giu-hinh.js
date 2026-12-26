// Giữ sẵn hình trận đã giải nén, thu về đúng cỡ sẽ vẽ. Trình duyệt chỉ giải nén một tờ 2048 lúc vẽ lần đầu
// (20 đến 80 ms, khựng một nhịp) và vứt đi khi đông tờ, nên tung nhiều chiêu là khựng liên tục. Ở đây tờ được
// giải nén và thu nhỏ ở luồng phụ ngay khi tải xong rồi giữ lại; vẽ qua `boc` thì tự dùng bản đã giữ.
// Đừng giữ nguyên cỡ 2048: vừa tốn bộ nhớ vừa vẽ chậm hơn hẳn. Tờ chưa kịp giữ vẫn vẽ như thường.
const giuHinh=(()=>{
 // Máy cảm ứng giữ ít hơn vì bộ nhớ hẹp. NGHI là số giây không dùng thì được nhường chỗ.
 const TRAN=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches?90e6:240e6,NHO=300*300,NGHI=20
 const kho=new Map(),doi=new Map()
 let dung=0,chay=0,day=0
 const gio=()=>performance.now()/1000
 // Bậc 1/8 để cạnh ô (256, 512) sau khi thu vẫn là số nguyên.
 const bac=k=>Math.min(1,Math.max(.25,Math.ceil(k*8-.4)/8))
 function chua(can){
  if(dung+can<=TRAN)return true
  const now=gio()
  for(const [img,v] of [...kho].sort((a,b)=>a[1].luc-b[1].luc)){
   if(now-v.luc<NGHI)return false
   bo(img)
   if(dung+can<=TRAN)return true
  }
  return false
 }
 function bo(img){const v=kho.get(img);if(v){dung-=v.nang;v.hinh.width=0;kho.delete(img)}}
 const TEP=location.protocol==='file:'
 function thu(nguon,w,h){
  const node=document.createElement('canvas'),x=node.getContext('2d')
  node.width=w;node.height=h;x.imageSmoothingQuality='medium';x.drawImage(nguon,0,0,w,h)
  return node
 }
 async function giai(img,w,h){
  // Mở thẳng từ tệp thì trình duyệt không cho giải nén ở luồng phụ: làm từng tờ, cách nhau một quãng.
  if(TEP){const node=thu(img,w,h);await new Promise(ok=>setTimeout(ok,150));return node}
  const bit=await createImageBitmap(await (await fetch(img.src)).blob(),{resizeWidth:w,resizeHeight:h,resizeQuality:'high'})
  const node=thu(bit,w,h);bit.close()
  return node
 }
 // Mỗi lúc hai tờ, để không giành luồng với trận đang đánh.
 function tiep(){
  while(chay<(TEP?1:2)&&doi.size){
   const [img,k]=doi.entries().next().value,w=Math.round(img.naturalWidth*k),h=Math.round(img.naturalHeight*k),nang=w*h*4
   doi.delete(img)
   if(kho.get(img)?.k>=k||!nang)continue
   // Kho đầy những tờ đang dùng: nghỉ hai giây rồi mới hỏi lại.
   if(!chua(nang)){day=gio()+2;doi.clear();return}
   chay++;dung+=nang
   giai(img,w,h).then(hinh=>{bo(img);kho.set(img,{hinh,k,nang,luc:gio()})}).catch(()=>{dung-=nang}).finally(()=>{chay--;tiep()})
  }
 }
 function giu(img,k=.625){
  if(typeof createImageBitmap!=='function'||!img?.naturalWidth||img.naturalWidth*img.naturalHeight<NHO)return
  if(gio()<day)return
  k=bac(k)
  if(kho.get(img)?.k>=k||doi.get(img)>=k)return
  doi.set(img,k);tiep()
 }
 // Mở từ tệp mà hình đã phải vẽ ngay: giải nén một lần này rồi giữ luôn, khỏi mất lần thứ hai.
 function ngay(img,k){
  if(!TEP||gio()<day)return
  k=bac(k)
  const w=Math.round(img.naturalWidth*k),h=Math.round(img.naturalHeight*k),nang=w*h*4
  if(!chua(nang)){day=gio()+2;return}
  const v={hinh:thu(img,w,h),k,nang,luc:gio()}
  dung+=nang;kho.set(img,v);doi.delete(img)
  return v
 }
 // Bọc ngữ cảnh vẽ của trận: thấy tờ nào đã giữ thì vẽ từ bản đó, tờ lớn chưa giữ thì xếp hàng.
 function boc(c){
  const ve=c.drawImage
  if(typeof ve!=='function'||typeof createImageBitmap!=='function'||!c.getTransform)return c
  c.drawImage=function(img,...a){
   if(!img.naturalWidth||img.naturalWidth*img.naturalHeight<NHO)return ve.call(c,img,...a)
   const w=img.naturalWidth,h=img.naturalHeight
   if(a.length<8)a=[0,0,w,h,a[0],a[1],a[2]??w,a[3]??h]
   const m=c.getTransform(),can=Math.max(Math.abs(a[6]/a[2])*Math.hypot(m.a,m.b),Math.abs(a[7]/a[3])*Math.hypot(m.c,m.d))
   const v=kho.get(img)||ngay(img,can)
   if(!v||bac(can)>v.k)giu(img,can)
   if(!v)return ve.call(c,img,...a)
   v.luc=gio()
   return ve.call(c,v.hinh,a[0]*v.k,a[1]*v.k,a[2]*v.k,a[3]*v.k,a[4],a[5],a[6],a[7])
  }
  return c
 }
 return {giu,boc,so:()=>[kho.size,Math.round(dung/1e6),doi.size]}
})()
if(typeof window!=='undefined')window.giuHinh=giuHinh
