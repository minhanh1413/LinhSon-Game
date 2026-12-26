'use strict'
// Đòn đánh thường: tia linh khí bắn thẳng từ tay vào địch. Cấp 1 đến 48 là cấp của trang Dẫn Linh, xem `level` ở js/bi-tich.js.
// Hình theo bậc (8 cấp một bậc), càng cao tia càng thon, nhọn và nhanh.
// Hình vẽ trung tính (mực, xám bạc, lõi trắng), nhuộm theo linh căn lúc vẽ.
const DonTay=(()=>{
 // bay: các ô của tia lúc bay, mũi tia ở x=215 của ô 256. size: cỡ ô trên màn 360. dur: giây từ tay tới địch.
 // loi: số lần lọc lõi trắng, càng nhiều thì màu linh căn ăn càng sâu vào lõi.
 // luc, no: cỡ và hàng của hình lực trúng. rung: độ rung khi dồn lực. thay: hình dùng tạm khi chưa có tấm dt-tia.
 const tiers=[
  {file:'dt-chi-a',bay:[2,3,4,5,6,7],size:52,dur:.26,luc:60,no:0,rung:1},
  {file:'dt-chi-a',bay:[17,18,19,20,21,22],size:74,dur:.19,luc:74,no:1,rung:1.3},
  {file:'dt-tia',rows:2,bay:[0,1,2,3,4,5,6,7],size:100,dur:.16,luc:84,no:1,rung:1.6,thay:1},
  {file:'dt-chi-b',bay:[16],size:106,dur:.13,luc:92,no:2,rung:2.2},
  {file:'dt-chi-b',bay:[17,18,20,22],size:136,dur:.085,luc:104,no:3,rung:2.6},
  {file:'dt-tia',rows:2,bay:[8,9,10,11,12,13,14,15],size:205,loi:5,dur:.06,luc:112,no:3,rung:3,thay:4}]
 // Bảy cách khống chế. beat: nhịp dùng cách đó (0 đơn, 1 đa, 2 niệm). from: cấp mở. Đơn, Phân, Niệm mở theo tầng Luyện Khí.
 // bolt, orb, luc: cỡ tia, cỡ khối khí tụ trên tay, cỡ lực trúng. Một nhịp dùng cách nào thì tổng sát thương vẫn như nhau.
 const modes=[
  {name:'Đơn tia',beat:0,from:1,bolt:1,orb:42,luc:1},
  {name:'Phân tia',beat:1,from:1,bolt:.85,orb:50,luc:.75},
  {name:'Niệm tụ',beat:2,from:1,bolt:1.45,orb:74,luc:1.3},
  {name:'Xuyên tia',beat:1,from:17,bolt:1.1,orb:54,luc:.8},
  {name:'Liên tia',beat:0,from:25,bolt:.9,orb:46,luc:.8},
  {name:'Song niệm',beat:2,from:33,bolt:1.2,orb:78,luc:1.1},
  {name:'Nhất tuyến',beat:2,from:41,bolt:1.7,orb:90,luc:1.5,dur:.034}]
 const WIDE=28 // nửa bề rộng của hàng, chừng nửa thân yêu thú
 // Địch nằm trên một đường thẳng từ tay: trả về hàng dài nhất có m, xếp từ gần tới xa.
 function line(m,foes,x,y,wide=WIDE){
  let best=[m]
  for(const f of foes){
   if(f.x<m.x)continue
   const dx=f.x-x,dy=f.y-y,far=Math.hypot(dx,dy)
   const row=foes.filter(o=>o.x>=m.x-20&&o.x<=f.x&&Math.abs((o.x-x)*dy-(o.y-y)*dx)/far<wide)
   if(row.includes(m)&&row.length>best.length)best=row
  }
  return best.sort((a,b)=>a.x-b.x)
 }
 // Chọn cách cho một nhịp: big là boss hoặc tinh anh, row là số địch thẳng hàng, split là số địch Phân tia bắn được.
 function pick(beat,level,{big=false,row=1,split=1,others=0}){
  const has=i=>level>=modes[i].from
  if(beat===0)return big&&has(4)?4:0
  if(beat===1)return has(3)&&row>1&&row>=split?3:1
  return big&&has(6)?6:others&&has(5)?5:2
 }
 // foes: đa mục tiêu bắn được mấy địch, theo bậc. GAP: giây giữa ba tia của Liên tia.
 return {tiers,modes,line,pick,tier:level=>Math.max(0,Math.ceil(level/8)-1),foes:[3,4,4,5,5,6],GAP:.06,PLAIN:'#4a8f98',LIFE:.34}
})()
function donTay({ctx,slots,color}){
 const {tiers,modes}=DonTay,loaded={}
 let dye=null
 function sheet(name){
  if(!slots?.has(name))return null
  const src=slots.url(name),img=loaded[name]??=window.LinhLoad?.image(src)||new Image()
  if(!img.src)img.src=src
  return img.naturalWidth?img:null
 }
 // Nhuộm một ô tốn tám lượt vẽ, nên ô đã nhuộm được giữ lại. Chỉ giữ KEEP ô dùng gần nhất, khoảng 20 MB.
 const dyed=new Map(),KEEP=80
 function cell(v,i,el,x,y,w){
  const img=sheet(v.file)
  if(!img)return false
  const paint=el==null?DonTay.PLAIN:color(el),key=v.file+':'+i+':'+(v.loi||3)+':'+paint
  let node=dyed.get(key)
  if(node){dyed.delete(key);dyed.set(key,node);ctx.drawImage(node,x,y,w,w);return true}
  const u=img.naturalWidth/v.cols,h=img.naturalHeight/v.rows
  dye??=[0,1].map(()=>document.createElement('canvas').getContext('2d'))
  const [tint,core]=dye,n=Math.round(Math.min(u,256)),put=(g,mode)=>{
   g.globalCompositeOperation=mode;g.drawImage(img,i%v.cols*u,Math.floor(i/v.cols)*h,u,h,0,0,n,n)
  }
  for(const g of dye)if(g.canvas.width!==n)g.canvas.width=g.canvas.height=n
  // Lõi: nhân hình với chính nó vài lần thì chỉ chỗ gần trắng còn sáng, cộng lại để lõi không bị nhuộm.
  put(core,'copy');core.globalCompositeOperation='multiply'
  for(let k=0;k<(v.loi||3);k++)core.drawImage(core.canvas,0,0)
  put(tint,'copy')
  tint.globalCompositeOperation='multiply';tint.fillStyle=paint;tint.fillRect(0,0,n,n)
  tint.globalCompositeOperation='lighter';tint.drawImage(core.canvas,0,0)
  put(tint,'destination-in')
  // Ô cũ nhất nhường lại tấm nền của nó, khỏi xin thêm bộ nhớ giữa trận.
  if(dyed.size>=KEEP){const old=dyed.keys().next().value;node=dyed.get(old);dyed.delete(old)}
  else node=document.createElement('canvas')
  if(node.width!==n)node.width=node.height=n
  const keep=node.getContext('2d')
  keep.globalCompositeOperation='copy';keep.drawImage(tint.canvas,0,0)
  dyed.set(key,node)
  ctx.drawImage(node,x,y,w,w)
  return true
 }
 const at=(file,i,el,x,y,w,rows=4,loi=3)=>cell({file,cols:8,rows,loi},i,el,x,y,w)
 const look=i=>{const v=tiers[i];return v.thay!=null&&!slots?.has(v.file)?{...v,file:tiers[v.thay].file,bay:tiers[v.thay].bay,rows:4}:v}
 // Linh khí tụ thành một khối tròn trong lòng tay. f chạy 0 đến 1 từ lúc lấy đà tới lúc rời tay.
 function gather(kind,tier,el,f,x,y){
  const w=modes[kind].orb
  if(f<1)at('dt-khi',(tier?16:0)+Math.floor(f*14),el,x-w/2,y-w/2,w)
 }
 // f chạy 0 đến 1 trên quãng bay, (x,y) là mũi tia, angle là hướng tay tới địch, không đổi suốt quãng bay.
 // gone là quãng đã bay: phần đuôi còn nằm sau bàn tay thì chưa hiện, tia dài không thò ra sau lưng.
 // Trả false khi hình chưa có, nơi gọi vẽ hình cũ.
 function fly(kind,tier,el,f,x,y,angle,gone=1e3){
  const v=look(tier),w=v.size*modes[kind].bolt
  ctx.save();ctx.translate(x,y);ctx.rotate(angle)
  ctx.beginPath();ctx.rect(-gone,-w,gone+w,w*2);ctx.clip()
  const ok=at(v.file,v.bay[Math.min(v.bay.length-1,Math.floor(f*v.bay.length))],el,-w*215/256,-w/2,w,v.rows,v.loi)
  ctx.restore()
  return ok
 }
 // u là giây từ lúc chạm. Lực xuyên ra sau lưng địch, điểm trúng ở x=90 của ô.
 function burst(kind,tier,el,u,x,y){
  const w=tiers[tier].luc*modes[kind].luc,k=Math.floor(u/DonTay.LIFE*8)
  return k>7||at('dt-luc',tiers[tier].no*8+k,el,x-w*90/256,y-w/2,w)
 }
 const files=worn=>[...new Set([...worn.map(n=>look(n).file),'dt-khi','dt-luc'])]
 return {gather,fly,burst,files,ready:tier=>!!sheet(look(tier).file)}
}
if(typeof window!=='undefined'){window.DonTay=DonTay;window.donTay=donTay}
