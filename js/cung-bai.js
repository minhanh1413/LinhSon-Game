'use strict'
// Người cúng ở Lư hương. Cúng một nén thì một người vái, từ hai nén thì phân thân,
// tối đa mười người, mỗi người một kiểu. Thưởng đã cộng ngay lúc bấm, đây chỉ là hình.
// Hình riêng: hero-vai-rN (hàng 0-1 vái chính, 2 vái lia lịa, 3 ngủ gật) và khoi-phan-than.
// Thiếu hình thì mượn dáng quỳ lạy ở hàng 1 của hero-rest-rN và khói của motion-fx.
const CungBai=(()=>{
 const MAX=10
 const even=(from,n,ms)=>Array.from({length:n},(_,i)=>[from+i,ms])
 // Mỗi kiểu là danh sách [khung, mili giây]. Hình bóng khác nhau, nhịp cũng khác nhau.
 const own={
  chinh:[60,70,70,200,70,70,90,130,110,70,70,90,150,420,160,90].map((ms,i)=>[i,ms]),
  voi:[...even(16,8,62),...even(16,8,62),...even(16,8,62),...even(16,8,62)],
  ngu:[[24,260],[25,240],[26,280],[27,760],[28,300],[29,300],[30,170],[31,240]]
 }
 const borrowed={
  chinh:[[1,170],[2,120],[3,150],[4,420],[5,170],[4,380],[5,170],[6,120],[7,120]],
  voi:[[1,90],[2,80],...Array.from({length:6},()=>[[3,90],[4,130]]).flat(),[5,90],[6,90],[7,90]],
  // Lạy xuống rồi ngủ luôn, tới lúc giật mình thì bật dậy.
  ngu:[[1,200],[2,170],[3,240],[4,2050],[5,70],[6,60],[7,320]]
 }
 // Chỗ đứng: bên trái (-1) hay phải (1) lư, xa giữa bao nhiêu, chân cao bao nhiêu, cỡ người, trễ bao nhiêu giây.
 // Người đầu là bản thân, không bao giờ tan. `lac` là đứa vái nhầm hướng một lúc mới quay lại.
 const cast=[
  {side:-1,x:.54,y:.97,size:1,kind:'chinh',late:0},
  {side:1,x:.56,y:.97,size:.78,kind:'chinh',late:.1},
  {side:-1,x:.86,y:.98,size:.74,kind:'voi',late:.04},
  {side:1,x:.86,y:.98,size:.74,kind:'ngu',late:.16},
  {side:-1,x:.72,y:.82,size:.66,kind:'chinh',late:.24},
  {side:1,x:.72,y:.82,size:.66,kind:'voi',late:.08},
  {side:-1,x:.88,y:.7,size:.6,kind:'chinh',late:.34,lac:true},
  {side:1,x:.88,y:.7,size:.6,kind:'chinh',late:.42},
  {side:-1,x:.2,y:.995,size:.6,kind:'voi',late:.2},
  {side:1,x:.2,y:.995,size:.6,kind:'chinh',late:.95}]
 const span=list=>list.reduce((n,v)=>n+v[1],0)/1000
 function at(list,age){
  let ms=age*1000
  for(const [i,d] of list){if(ms<d)return i;ms-=d}
  return list[list.length-1][0]
 }
 return {MAX,own,borrowed,cast,span,at}
})()
function cungBai({slots,rank,still}){
 const {MAX,own,borrowed,cast,span,at}=CungBai,PUFF=.45,FADE=.75,FOOT=16,TURN=.9
 const folk=cast.map(()=>null) // {born, act, gone}, tính theo đồng hồ của màn chính
 const image=src=>{const img=window.LinhLoad?.image(src);return img?.naturalWidth?img:null}
 const sheet=name=>slots?.has(name)?image(slots.url(name)):null
 const book=()=>sheet('hero-vai-r'+rank())?own:borrowed
 function offer(n,t){
  const set=book()
  for(let i=0;i<Math.min(MAX,n);i++){
   const v=cast[i],long=span(set[v.kind]),old=folk[i]
   // Bấm dồn thì vái nốt nhịp đang dở rồi vái thêm, không giật về khung đầu.
   if(old&&t<old.gone)old.gone=old.act+(Math.floor(Math.max(0,t-old.act)/long)+2)*long
   else{
    const born=t+(i?v.late*.5:0),act=born+(i?PUFF*.6+v.late:0)
    folk[i]={born,act,gone:act+long}
   }
  }
 }
 function cell(c,img,i,cols,size,x,y,w,ax,ay,flip){
  c.save();c.translate(x,y);if(flip)c.scale(-1,1)
  c.drawImage(img,i%cols*size,Math.floor(i/cols)*size,size,size,-w*ax,-w*ay,w,w)
  c.restore()
 }
 function puff(c,row,u,x,y,tall){
  if(u<0||u>=1)return
  const own=sheet('khoi-phan-than'),img=own||image('assets/sprites/motion/motion-fx.webp'),i=Math.floor(u*8)
  if(!img)return
  if(own)cell(c,img,row*8+i,8,256,x,y-tall*.5,tall*1.15,.5,.5)
  else cell(c,img,(row?2:3)*8+i,8,128,x,y-tall*.5,tall*1.7,.5,.5)
 }
 // w và h là cỡ khung cảnh theo px màn hình. Lư ở giữa, chân lư cách đáy khung FOOT px để khói không bị cắt.
 function paint(c,w,h,t){
  const set=book(),vai=set===own&&sheet('hero-vai-r'+rank()),calm=sheet('hero-rest-r'+rank())
  c.clearRect(0,0,w,h);h-=FOOT
  if(!calm)return
  const half=Math.min(w/2-4,h*.98),tall=Math.min(h*.5,112)
  const row=cast.map((v,i)=>({v,i,f:folk[i]})).filter(({i,f})=>!i||!still()&&f&&t>=f.born&&t<f.gone+PUFF)
  for(const {v,i,f} of row.sort((a,b)=>a.v.y-b.v.y)){
   const body=tall*v.size,x=w/2+v.side*half*v.x,y=h*v.y
   const busy=!still()&&f&&t>=f.act&&t<f.gone
   const list=set[v.kind],age=busy?(t-f.act)%span(list):0
   // Đứa vái nhầm quay lưng về phía lư ở lượt đầu.
   const lost=v.lac&&f&&t<f.act+TURN,flip=(v.side>0)!==!!lost
   const shown=!i||t>=f.born+PUFF*.3&&t<f.gone+FADE*.2
   if(shown){
    c.fillStyle='#1f302b26';c.beginPath();c.ellipse(x,y,body*.27,body*.05,0,0,7);c.fill()
    const img=busy?vai||calm:calm,frame=busy?at(list,age)+(vai?0:8):still()?0:Math.floor((t+v.late*3)*6.25)%8
    cell(c,img,frame,8,256,x,y,body*256/200,.5,221/256,flip)
   }
   if(i){puff(c,0,(t-f.born)/PUFF,x,y,body);puff(c,1,(t-f.gone)/FADE,x,y,body)}
  }
 }
 return {offer,paint,crowd:t=>folk.filter((f,i)=>f&&t<f.gone).length}
}
if(typeof window!=='undefined'){window.CungBai=CungBai;window.cungBai=cungBai}
