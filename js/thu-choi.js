// Đồ chơi và ổ ngủ trong sân linh thú: chỗ đặt, cách vẽ và việc thú tự làm với từng món.
// Hình: vuon-do (4 × 3 ô 512, chân y = 448), vuon-dong (8 × 5 ô 256). Thiếu hình thì sân chạy như cũ, không có đồ.
// Một trò là một chuỗi bước trong a.kich; mỗi bước là đi tới một chỗ, hoặc làm một việc trong vài giây.
const thuChoi=env=>{
 const {hinh,slots,cho,size,co,keu,cue,still}=env
 // x, y theo dải đất của sân như thú; to là cạnh ô so với bề ngang sân.
 const SAN=[[
  {tro:'ngu',o:[0,0],x:.79,y:.53,to:.50,nam:[-.03,.17]},
  {tro:'du',dong:0,x:.38,y:.56,to:.46},
  {tro:'chui',o:[1,0],x:.16,y:.50,to:.36},
  {tro:'nup',o:[2,0],x:.12,y:.92,to:.36},
  {tro:'leo',o:[0,2],x:.86,y:1,to:.42},
  {tro:'la',o:[3,2],x:.45,y:.80,to:.27},
  {tro:'mang',o:[3,0],x:.56,y:.98,to:.28},
  {o:[1,2],x:.04,y:.30,to:.2},{o:[2,2],x:.30,y:1,to:.2}
 ],[
  {tro:'ngu',o:[0,1],x:.79,y:.53,to:.50,nam:[.015,.17]},
  {tro:'qua',o:[3,1],x:.20,y:.44,to:.38},
  {tro:'tam',o:[1,1],x:.50,y:.66,to:.50},
  {tro:'nup',o:[2,1],x:.12,y:.90,to:.36},
  {tro:'leo',o:[0,2],x:.86,y:1,to:.42},
  {tro:'mang',o:[3,0],x:.52,y:.99,to:.28},
  {o:[1,2],x:.05,y:.62,to:.2},{o:[2,2],x:.70,y:1,to:.2}
 ]]
 // Giữa tấm ván xích đu ở từng khung, tính trên ô 256.
 const GHE=[[127,186],[153,184],[162,182],[153,184],[127,186],[103,186],[97,185],[103,186]]
 const FPS={du:7,bong:12,buom:9,tam:12,la:12}
 const painted=()=>!!slots?.has('vuon-do'),moving=()=>!!slots?.has('vuon-dong')
 const mon=k=>painted()?SAN[k].filter(m=>m.dong==null||moving()):[]
 const xa=y=>.82+.2*y,canh=m=>size()[0]*m.to*xa(m.y)
 const nua=m=>m.to*xa(m.y)/2                                 // nửa bề ngang món đồ, theo bề ngang sân
 let bong=null,fx=[],nhip=0
 const reset=()=>{bong=moving()?{x:.62,y:.60,vx:0,vy:0,cao:0,vz:0,lan:0}:null;fx=[];for(const k of SAN)for(const m of k)m.ban=0}

 const ban=(c,a,m,...kich)=>{m.ban=c.id;a.do=m;a.kich=kich;return true}
 // Chuỗi bước của từng trò. cao: nhấc chân khỏi đất theo cạnh món đồ; an: khuất trong đồ; lop: vẽ trước hay sau đồ.
 const TRO={
  ngu:(c,a,m)=>[{di:[m.x,m.y+.002]},{viec:'mung',giay:.5,cao:[0,m.nam[1]],ngang:m.nam[0],lop:.004},{viec:'ngu',giay:9+Math.random()*9,cao:[m.nam[1],m.nam[1]],ngang:m.nam[0],lop:.004},{viec:'roi',giay:.8,roi:m.nam[1],lop:.02}],
  du:(c,a,m)=>[{di:[m.x,m.y+.01]},{viec:'mung',giay:.5,cao:[0,.24],lop:.004},{viec:'dung',giay:6+Math.random()*5,ghe:true,lop:.004,luc:'mung'},{viec:'roi',giay:.8,roi:.2,lop:.02}],
  chui:(c,a,m)=>[{di:[m.x-nua(m)*.85,m.y+.004]},{viec:'dung',giay:.35},{viec:'dung',giay:1.1,an:true},{nhay:[m.x+nua(m)*.95,m.y+.01]},{viec:'mung',giay:1.4,luc:'mung'}],
  nup:(c,a,m)=>[{di:[m.x+nua(m)*.5,m.y-.03]},{di:[m.x,m.y-.012],lop:-.004},{viec:'dung',giay:2.4+Math.random()*2.5,lop:-.004},{di:[m.x+nua(m)*1.15,m.y+.01],nhanh:2.6},{viec:'mung',giay:1.5,luc:'mung'}],
  leo:(c,a,m)=>{const [ngang,cao]=Math.random()<.5?[.139,.475]:[-.123,.3],ngu=Math.random()<.4;return [{di:[m.x-nua(m)*.6,m.y+.01]},{nhay:[m.x,m.y+.002]},{viec:'mung',giay:.45,cao:[0,cao],ngang,lop:.004},{viec:ngu?'ngu':'dung',giay:5+Math.random()*6,cao:[cao,cao],ngang,lop:.004},{viec:'roi',giay:.8,roi:cao,lop:.02}]},
  la:(c,a,m)=>[{di:[m.x-nua(m)*1.5,m.y]},{viec:'mung',giay:.45},{nhay:[m.x,m.y+.004]},{viec:'roi',giay:.8,roi:.35,fx:'la',lop:.004,luc:'roi'},{viec:'vuot',giay:2.2,cao:[.05,.05],lop:.004}],
  mang:(c,a,m)=>[{di:[m.x-nua(m)*1.05,m.y-.004]},{viec:c.q?'an':'dung',giay:c.q?3.2:1.4,luc:c.q?'an':''}],
  tam:(c,a,m)=>[{di:[m.x-nua(m)*.95,m.y-.01]},{nhay:[m.x,m.y+.002]},...[0,1,2].map(i=>({viec:i===1?'vuot':'mung',giay:1.5,lop:.004,fx:'tam',cao:[.13,.13],luc:i?'':'mung'})),{di:[m.x+nua(m)*1.1,m.y+.02]},{viec:'mung',giay:.9}],
  qua:(c,a,m)=>[{di:[m.x-nua(m)*.95,m.y+.004]},{di:[m.x+nua(m)*.72,m.y+.004],cau:true,lop:.004,nhanh:.7},{viec:'roi',giay:.8,roi:.27,lop:.02}]
 }
 function bo(a){
  if(a.do?.ban)a.do.ban=0
  a.do=null;a.kich=null;a.buoc=null
 }
 // Bắt đầu một trò với món đồ m; không truyền thì tự chọn món đang trống.
 function vao(c,a,khu,m){
  if(!m){
   if(bong&&Math.random()<.22)return ban(c,a,{},{bong:true})&&tiep(c,a)
   const free=mon(khu).filter(m=>m.tro&&!m.ban&&(m.tro!=='mang'||c.q))
   if(!free.length)return false
   m=free[Math.floor(Math.random()*free.length)]
  }
  if(!m.tro||m.ban&&m.ban!==c.id)return false
  bo(a);ban(c,a,m,...TRO[m.tro](c,a,m));return tiep(c,a)
 }
 // Sang bước kế. Trả về false khi trò đã xong.
 function tiep(c,a){
  const b=a.kich?.shift()
  if(!b){bo(a);return false}
  a.buoc=b
  if(b.bong){
   if(!bong){bo(a);return false}
   env.toi(a,bong.x+(a.x<bong.x?-.07:.07),bong.y-.004,2.1);a.kich.unshift({da:true});return true
  }
  if(b.da){
   if(bong&&Math.hypot(bong.x-a.x,(bong.y-a.y)*.6)<.16){da(bong.x>a.x?1:-1);a.trai=bong.x<a.x;keu(c,'mung')}
   if(Math.random()<.6&&(a.luot=(a.luot||0)+1)<4)a.kich.push({viec:'mung',giay:.7},{bong:true})
   else a.luot=0
   env.lam(a,'mung',.6);return true
  }
  if(b.di){env.toi(a,...b.di,b.nhanh||1.15);return true}
  if(b.nhay){a.tu0=[a.x,a.y];a.trai=b.nhay[0]<a.x;env.lam(a,'mung',.45);return true}
  a.cao=b.roi?b.roi*canh(a.do):null
  env.lam(a,b.viec,b.giay)
  if(b.fx)fx.push({k:b.fx,x:a.do.x,y:a.do.y,tu:env.nhip()})
  if(b.fx==='tam')cue('pickup')
  if(b.luc)keu(c,b.luc)
  return true
 }
 function da(ben){
  bong.vx=ben*(.32+Math.random()*.25);bong.vy=(Math.random()-.5)*.5;bong.vz=.5+Math.random()*.35
 }
 // Mỗi khung: quả bóng lăn, thú đang nhảy sang chỗ khác.
 function buoc(dt,now,list){
  nhip=now
  for(const k of SAN)for(const m of k)if(m.ban&&!list.some(c=>c.id===m.ban))m.ban=0
  if(!bong)return
  bong.x+=bong.vx*dt;bong.y+=bong.vy*dt;bong.lan+=Math.abs(bong.vx)*dt*26
  if(bong.x<.08||bong.x>.92){bong.x=Math.max(.08,Math.min(.92,bong.x));bong.vx*=-.7}
  if(bong.y<.22||bong.y>.96){bong.y=Math.max(.22,Math.min(.96,bong.y));bong.vy*=-.7}
  if(bong.cao||bong.vz>0){bong.vz-=2.2*dt;bong.cao=Math.max(0,bong.cao+bong.vz*dt);if(!bong.cao&&bong.vz<0)bong.vz=bong.vz<-.25?-bong.vz*.5:0}
  const f=.35**dt;bong.vx*=f;bong.vy*=f
  if(Math.hypot(bong.vx,bong.vy)<.02&&!bong.cao)bong.vx=bong.vy=0
 }
 function di(a,now){
  const b=a.buoc
  if(!b?.nhay)return
  const u=Math.min(1,(now-a.tu)/.45);a.x=a.tu0[0]+(b.nhay[0]-a.tu0[0])*u;a.y=a.tu0[1]+(b.nhay[1]-a.tu0[1])*u
 }
 // Con thú đang chơi thì vẽ lệch đi bao nhiêu, có khuất không, đứng trước hay sau đồ.
 const NEN={dx:0,dy:0,lop:0,an:false,cao:false}
 function lech(a,now){
  const b=a.buoc,m=a.do
  if(!b||!m)return NEN
  const u=now-a.tu,out={dx:0,dy:0,lop:b.lop||0,an:!!b.an,cao:false}
  if(b.cao){const [p,q]=b.cao,k=Math.min(1,u/(b.giay||1));out.dy=-(p===q?p:p+(q-p)*k+Math.sin(k*Math.PI)*.1)*canh(m);out.dx=(b.ngang||0)*canh(m);out.cao=true}
  if(b.nhay)out.dy=-Math.sin(Math.min(1,u/.45)*Math.PI)*size()[0]*.07
  if(b.cau){// Mặt cầu dốc lên từ đầu trái, tới giữa thì gần như phẳng.
   const k=Math.max(0,Math.min(1,(a.x-m.x+nua(m)*.95)/(nua(m)*.95)));out.dy=-.3*(1-(1-k)**2)*canh(m);out.cao=k>.05}
  if(b.ghe){const [x,y]=(m.ghe||GHE)[khung(FPS.du)],z=canh(m);out.dx=(x-128)/256*z;out.dy=(y-232)/256*z;out.cao=true}
  return out
 }
 const khung=n=>still()?0:Math.floor(nhip*n)%8
 // Các món cần xếp chung lớp với thú.
 function ve(c,khu){
  const out=[]
  for(const m of mon(khu)){
   const z=canh(m)
   out.push({y:m.y,ve(){
    const [x,y]=cho(m.x,m.y)
    bongRam(c,x,y,m.tro==='tam'?0:z*.3)
    if(m.dong!=null)hinh.cell(c,'vuon-dong',8,khung(FPS.du),m.dong,x,y-z*(232-128)/256,z)
    else hinh.cell(c,'vuon-do',4,m.o[0],m.o[1],x,y-z*(448-256)/512,z)
   }})
  }
  if(bong)out.push({y:bong.y,ve(){
   const [x,y]=cho(bong.x,bong.y),z=size()[0]*.24*xa(bong.y),h=bong.cao*size()[0]*.5
   bongRam(c,x,y,z*.17);hinh.cell(c,'vuon-dong',8,Math.floor(bong.lan)%8,1,x,y-h-z*80/256,z)
  }})
  fx=fx.filter(f=>nhip-f.tu<8/FPS[f.k])
  for(const f of fx)out.push({y:f.y+.03,ve(){const [x,y]=cho(f.x,f.y),z=size()[0]*(f.k==='tam'?.44:.36)*xa(f.y);hinh.cell(c,'vuon-dong',8,Math.min(7,Math.floor((nhip-f.tu)*FPS[f.k])),f.k==='tam'?2:4,x,y-z*80/256,z)}})
  if(moving()){
   const x=.5+.36*Math.sin(nhip*.13+khu*2),y=.33+.18*Math.sin(nhip*.21)
   out.push({y:2,ve(){const p=cho(x,y),z=size()[0]*.17;hinh.cell(c,'vuon-dong',8,khung(FPS.buom),3,p[0],p[1]-z*.6,z)}})
  }
  return out
 }
 function bongRam(c,x,y,r){if(r){c.fillStyle='#2f35281a';c.beginPath();c.ellipse(x,y,r,r*.2,0,0,7);c.fill()}}
 // Món đồ dưới ngón tay, để thả thú vào chơi.
 const tren=(px,py,khu)=>mon(khu).filter(m=>m.tro&&!m.ban).find(m=>{const [x,y]=cho(m.x,m.y),z=canh(m);return Math.abs(px-x)<z*.32&&py<y+z*.1&&py>y-z*.62})
 // Chạm vào bóng thì bóng văng đi. Trả về true nếu trúng.
 function cham(px,py){
  if(!bong)return false
  const [x,y]=cho(bong.x,bong.y),z=size()[0]*.075
  if(Math.hypot(px-x,py-(y-z*.6))>z)return false
  da(px<x?1:-1);cue('tap');return true
 }
 // Món đồ cố định theo tên trò, và ngón tay có đang chạm đúng món đó không.
 const vat=(khu,tro)=>mon(khu).find(m=>m.tro===tro)
 const trung=(px,py,khu,tro)=>{const m=vat(khu,tro);if(!m)return false;const [x,y]=cho(m.x,m.y),z=canh(m);return Math.abs(px-x)<z*.42&&py<y+18&&py>y-z*.5}
 const art=()=>['vuon-do','vuon-dong']
 return {vao,tiep,bo,buoc,di,lech,ve,tren,vat,trung,cham,reset,art,bong:()=>bong}
}
