// Linh thú đang kết khế trong trận: đánh thường bằng linh lực, một chiêu đánh, một chiêu hộ chủ.
// Sát thương gom từ đòn của cả đội rồi trút theo sức thú (LinhThu.suc). Mọi chuyển động lấy từ spritesheet.
// Gấu Trúc đứng ở vạch chặn đỡ đòn thay chủ; các con khác đứng cạnh chủ và bắn từ xa.
function thuTran(P,env){
 const {ctx,strike,cue,at,still,hinh,heal,squad}=env
 const DANH=.055,HAI=.09,CHAM=4,BAY=.32,MO=.075               // giây mỗi khung đòn thường, khung chiêu, khung chạm, giây đạn bay, giây mỗi khung hiệu ứng
 const NHIP=1.5,YEU=4.5,BANG=3.5                             // giây giữa hai đòn thường, giây mê hoặc, giây đóng băng
 const CHIA=.5                                               // phần sát thương gom được dành cho đòn thường, còn lại cho chiêu
 const NGHI=12,CHIU=.8                                       // Gấu Trúc kiệt sức nghỉ bao lâu, phần đòn nó thật sự mất máu
 const HOA=.13                                               // giây mỗi khung hóa chân thân
 const KIND=['sword','normal','normal','fire','normal']
 const NHA=[33,404]                                          // chỗ đứng cạnh chủ
 let kho=[0,0],hen=[0,0,0],cast=null,dan=[],khien=0,hetKhien=0,nhan=0,hieu=[],con=null,hoa=null,chu=null,truc=null,id=0
 function reset(){kho=[0,0];hen=[0,0,0];cast=null;dan=[];khien=hetKhien=0;hieu=[];hoa=null;chu=null;truc=null;id=0;squad.guard=0}
 // Đòn của chính linh thú không quay lại kho.
 function feed(n){if(con){kho[0]+=n*CHIA;kho[1]+=n*(1-CHIA)}}
 const tank=c=>!!c&&LinhThu.cua(c).role==='truc'
 const co=c=>hinh.than(c)?tank(c)?132:168:[0,68,80,90,94][c.canh]
 const hang=c=>c.quy?5+LinhThu.dangQuy(c.loai,c.he):c.loai   // hàng của con này trong tờ đạn, tờ nổ
 const cho=()=>truc?[truc.x,truc.y]:hinh.than(con)?[48,392]:NHA
 function step(t,target,foes,{hp,full,dt=0}){
  con=P.thu.ra()
  if(!con){squad.guard=0;return}
  if(typeof ThuKeu!=='undefined')ThuKeu.load()
  const l=LinhThu.cua(con),u=P.thu.suc(con),nhanh=u.cd/l.cd
  if(id!==con.id){reset();id=con.id}
  sanHinh()
  if(!hen[0])hen=[t+.6,t+u.cd*.5,t+3]
  if(hoa===null&&hinh.than(con)){hoa=t;if(target)cue('rise')}
  if(khien&&t>hetKhien)khien=0
  if(tank(con))giu(t,dt,foes,full)
  for(const v of dan)if(!v.xong&&t>=v.start+BAY){
   v.xong=true
   const m=v.m.hp>0?v.m:target
   if(!m)kho[0]+=v.n/u.phan
   else{no(t,m);strike(m,v.n,KIND[con.he],'thu',true);cue('impact')}
  }
  dan=dan.filter(v=>!v.xong)
  if(cast){
   const age=t-cast.start,k=cast.viec?HAI:DANH
   if(!cast.done&&age>=(cast.viec||hinh.than(con)?CHAM:3)*k){
    cast.done=true
    if(cast.m&&cast.m.hp<=0&&target)cast.m=target
    if(cast.viec===2)ho(t,cast.m,u,foes,full,hp)
    else if(cast.viec===1)trut(t,cast,u,foes,full)
    else bat(t,cast,u)
   }
   if(age>=8*k)cast=null
   return
  }
  if(truc?.kiet)return
  const gan=target&&at(target)<=300
  if(t>=hen[2]&&canHo(l,gan,hp,full,target)){ra(t,2,target,l.ho.cd*nhanh);chu={ten:l.ho.ten,start:t};return}
  if(!gan)return
  if(t>=hen[1]&&kho[1]){ra(t,1,target,u.cd);chu={ten:l.chieu,start:t};if(!(typeof ThuKeu!=='undefined'&&ThuKeu.play(con,'chieu',{to:.7})))cue('paw');return}
  if(t>=hen[0]&&kho[0]&&(!truc||truc.toi))ra(t,0,target,NHIP*nhanh)
 }
 // Hình đòn của con này được cắt sẵn trước đòn đầu tiên.
 const HANG={hoi:0,giap:1,pha:2,me:3,truc:4}
 let daSan=''
 function sanHinh(){
  const key=[con.id,con.canh,con.loai,con.he,con.quy].join()
  if(key===daSan)return
  daSan=key
  const l=LinhThu.cua(con),k=hang(con)
  hinh.san?.(con,[['dan',[k]],['no',[k]],...(con.quy?[['quy',[LinhThu.dangQuy(con.loai,con.he)]]]:[['chieu',[con.loai]]]),['ho',[HANG[l.ho.loai]]]])
 }
 function ra(t,viec,m,cho){
  cast={start:t,m,viec,done:false,n:viec===1?kho[1]:0};hen[viec]=t+cho
  if(viec===1)kho[1]=0
 }
 // Chiêu hộ chủ chờ lúc có ích, không tung phí.
 function canHo(l,gan,hp,full,m){
  const k=l.ho.loai
  return k==='hoi'?hp<full*.85:k==='giap'?gan&&(hp<full*.95||m.boss||m.elite):k==='truc'?gan&&truc&&(truc.mau<.7||hp<full*.8):gan
 }
 // Đòn thường: đạn linh lực bay tới địch; Gấu Trúc quét gậy ngay trước mặt.
 function bat(t,v,u){
  if(!v.m||v.m.hp<=0||!kho[0])return
  const n=kho[0]*u.phan;kho[0]=0
  if(truc){no(t,v.m);strike(v.m,n,KIND[con.he],'thu',true);cue('swing');return}
  const [x,y]=cho(),z=co(con)
  dan.push({m:v.m,n,start:t,x:x+z*(hinh.than(con)?.3:.28),y:y-z*(hinh.than(con)?.5:.36),z:hinh.than(con)?116:66+9*con.canh,he:con.he,k:hang(con)});cue('bowshot')
 }
 const no=(t,m,them={})=>hieu.push({file:'thu-no',k:hang(con),quy:false,he:con.he,m,x:at(m),y:env.feet(m)-24,start:t,to:hinh.than(con)?128:78+8*con.canh,...them})
 function trut(t,{m,n},u,foes,full){
  if(!m||m.hp<=0){kho[1]+=n;return}
  const l=LinhThu.cua(con),kind=KIND[con.he],quy=!!con.quy,k=quy?LinhThu.dangQuy(con.loai,con.he):con.loai
  const gan=()=>[m,...foes.filter(e=>e!==m).sort((a,b)=>Math.abs(at(a)-at(m))-Math.abs(at(b)-at(m)))].slice(0,3)
  const me=(e,giay,them)=>{e.me=t+giay;e.meBy=them*u.phan}
  const trung=(e,v)=>{if(e.hp>0){
   if(l.role==='la')no(t,e,{to:96})                          // hàng của Cáo trong tờ chiêu là lá khiên, để dành cho chiêu hộ chủ
   else hieu.push({k,quy,than:!!hinh.than(con),he:con.he,m:e,x:at(e),y:env.feet(e),start:t})
   strike(e,v,kind,'thu')
  }}
  n*=u.phan
  if(con.he===1)heal(full*.015,l.name)
  if(con.he===3)n*=1.1
  if(con.he===4)them(t,full*.015,3)
  if(l.role==='don'||l.role==='truc')trung(m,n)
  else if(l.role==='lan'||l.role==='la'){
   const near=gan()
   for(const e of near)trung(e,n*(near.length>1?.5:.85))
  }else if(l.role==='yeu')for(const e of foes.slice()){me(e,YEU,.8);trung(e,e===m?n*.6:n*.25)}
  else if(l.role==='loi')for(const e of gan())trung(e,e===m?n*1.2:n*.35)
  else if(l.role==='bang'){const near=gan();for(const e of near){trung(e,n*(near.length>1?.6:1));me(e,BANG,.35)}}
  else for(const e of foes.slice()){trung(e,e===m?n*.75:n*.35);me(e,YEU,.8)}
 }
 // Chiêu hộ chủ. Sức theo u.do, tức theo huyết mạch và tầng của thú.
 function ho(t,m,u,foes,full){
  const l=LinhThu.cua(con),{loai}=l.ho
  const quanh=()=>hieu.push({file:'thu-ho',k:HANG[loai],he:con.he,chu:true,start:t,to:112})
  if(loai==='hoi'){heal(full*Math.min(.2,.04+u.do*.25),l.name,true);quanh();cue('rise')}
  else if(loai==='giap'){them(t,full*u.do,7);quanh();cue('equip')}
  else if(loai==='truc'){if(truc)truc.mau=Math.min(1,truc.mau+.35);them(t,full*u.do*.6,6);hieu.push({file:'thu-ho',k:4,he:con.he,truc:true,start:t,to:104});cue('equip')}
  else for(const e of foes.slice(0,3)){
   if(loai==='pha')e.sunder=Math.max(e.sunder||0,t+5)
   else if(e.boss)e.slow=Math.max(e.slow||0,t+1.5)
   else e.stun=Math.max(e.stun||0,t+1.4)
   hieu.push({file:'thu-ho',k:HANG[loai],he:con.he,m:e,x:at(e),y:env.feet(e)-26,start:t,to:e.boss?120:84})
   cue('swing')
  }
 }
 // Gấu Trúc: ra vạch chặn, hết sức thì lùi về cạnh chủ ngồi thở.
 function giu(t,dt,foes,full){
  truc??={x:NHA[0],y:NHA[1],mau:1,vx:0,trung:-9}
  if(truc.kiet&&t>=truc.kiet){truc.kiet=0;truc.mau=.6}
  if(!truc.kiet)truc.mau=Math.min(1,truc.mau+(foes.length?.012:.05)*dt)
  squad.guard=truc.kiet?0:hinh.than(con)?132:90
  const [tx,ty]=truc.kiet?NHA:foes.length?squad.spot():[146,382]
  const dx=tx-truc.x,dy=ty-truc.y,xa=Math.hypot(dx,dy),di=Math.min(1,dt*210/Math.max(1,xa))
  truc.x+=dx*di;truc.y+=dy*di;truc.vx=dt?dx*di/dt:0;truc.toi=xa<14
 }
 // Phần đòn Gấu Trúc đỡ thay, 0 đến 1.
 const chan=()=>truc&&!truc.kiet&&con?Math.min(.38,.14+P.thu.suc(con).do*.45):0
 function them(t,n,giay){if(n>=khien)nhan=t;khien=Math.max(khien,n);hetKhien=Math.max(hetKhien,t+giay)}
 // Giáp đang có trên người chủ: {n, until, start, name} hoặc null. js/road.js dùng để hiện thẻ hiệu lực.
 const giap=t=>khien>0&&hetKhien>t?{n:khien,until:hetKhien,start:nhan,name:LinhThu.cua(con).name,own:LinhThu.cua(con).ho.loai==='giap'}:null
 // Đòn tới chủ qua Gấu Trúc rồi tới khiên. Trả về phần còn lại.
 function absorb(n,t,full){
  const k=chan()
  if(k){
   truc.mau-=n*k*CHIU/full
   // Đòn nhỏ gặm liên tục thì chỉ giơ gậy thưa thưa.
   if(t-truc.trung>1.1){truc.trung=t;truc.nang=n>full*.05;hieu.push({file:'thu-ho',k:4,he:con.he,truc:true,start:t,to:64,nho:true})}
   n*=1-k
   if(truc.mau<=0){truc.mau=0;truc.kiet=t+NGHI;cast=null;squad.guard=0;chu={ten:'Kiệt sức',start:t};cue('break')}
  }
  if(!khien||t>hetKhien)return n
  const v=Math.min(khien,n);khien-=v;return n-v
 }
 const rong=c=>LinhThu.loai[c.loai].khu===1               // Long và Phượng bay là là
 function than(t,c,x,y,size,di){
  const u=cast?(t-cast.start)/(cast.viec?HAI:DANH):-1,h=(t-(hoa??t))/HOA,quiet=still()
  if(h>=0&&h<8&&!quiet)hinh.drawThan(ctx,c,'hoa',h,x,y,size)
  else if(u>=0&&u<8)hinh.drawThan(ctx,c,cast.viec?'chieu':'don',quiet?CHAM:u,x,y,size)
  else if(di)hinh.drawThan(ctx,c,'di',quiet?0:t*10%8,x,y,size)
  else hinh.drawThan(ctx,c,'dung',quiet?0:t*6%8,x,y,size)
 }
 function thuong(t,c,x,y,size,di,trai=false){
  const u=cast?(t-cast.start)/(cast.viec?HAI:DANH):-1,quiet=still(),f=quiet?CHAM:u
  if(u>=0&&u<8){if(!hinh.drawDanh(ctx,c,cast.viec===2?1:0,f,x,y,size))hinh.draw(ctx,c,'chieu',f,x,y,size)}
  else if(truc?.kiet&&!di){if(!hinh.drawDanh(ctx,c,3,quiet?0:t*6%8,x,y,size))hinh.draw(ctx,c,'ngu',quiet?0:t*4%8,x,y,size)}
  else if(truc&&t-truc.trung<.44&&hinh.drawDanh(ctx,c,truc.nang?2:1,(t-truc.trung)/.055,x,y,size));
  else if(di)hinh.draw(ctx,c,'di',quiet?0:t*9%8,x,y,size,trai)
  else hinh.draw(ctx,c,'dung',quiet?0:t*6%8,x,y,size)
 }
 const bongDuoi=(x,y,r)=>{ctx.fillStyle='#1f302b2b';ctx.beginPath();ctx.ellipse(x,y,r,Math.max(3,r*.1),0,0,7);ctx.fill()}
 // Con đứng cạnh chủ. Dáng thường đứng trước chủ, chân thân to nên đứng sau lưng: road.js gọi hai lần, sau = true là lượt vẽ trước chủ.
 function paint(t,ground,pace,sau=false){
  const c=con&&P.thu.ra()
  if(!c||truc||!!hinh.than(c)!==sau)return
  const [x]=cho(),size=co(c)
  bongDuoi(x,ground+(sau?5:17),size*(sau?.3:.24))
  if(sau)than(t,c,x,ground+5,size,pace>.5)
  else thuong(t,c,x,ground+(rong(c)?8:17),size,pace>.5)
 }
 // Gấu Trúc ở ngoài trận, xếp chung thứ tự xa gần với khôi lỗi và địch.
 function actors(t,pace){
  const c=con&&P.thu.ra()
  if(!c||!truc)return []
  const {x,y}=truc,size=co(c),di=Math.abs(truc.vx)>18||pace>.5
  return [{y,draw(){
   bongDuoi(x,y,size*.25)
   if(hinh.than(c)&&!truc.kiet)than(t,c,x,y,size,di)
   else thuong(t,c,x,y,hinh.than(c)?94:size,di,truc.vx<-18)
  }}]
 }
 function bars(){
  if(!truc||truc.kiet||truc.mau>.995)return
  const x=truc.x-17,y=truc.y-co(con)*.72
  ctx.fillStyle='#1b231fcc';ctx.fillRect(x-1,y-1,36,5);ctx.fillStyle=truc.mau<.3?'#c4492f':'#5fa884';ctx.fillRect(x,y,34*truc.mau,3)
 }
 function front(t,hx,ground){
  const quiet=still()
  for(const v of dan){
   const f=Math.min(1,(t-v.start)/BAY),tx=at(v.m),ty=env.feet(v.m)-26,x=v.x+(tx-v.x)*f,y=v.y+(ty-v.y)*f,goc=Math.atan2(ty-v.y,tx-v.x)
   ctx.save();ctx.translate(x,y);ctx.rotate(goc)
   const ok=hinh.cell(ctx,'thu-dan',8,quiet?0:Math.floor((t-v.start)*18)%8,v.k,0,0,v.z,v.he)
   ctx.restore()
   if(!ok)env.tia?.(v.he,f,x,y,goc,Math.hypot(x-v.x,y-v.y)+6)
  }
  hieu=hieu.filter(v=>t-v.start<8*MO)
  for(const v of hieu){
   const f=quiet?4:Math.min(7,Math.floor((t-v.start)/MO))
   if(v.m?.hp>0)v.x=at(v.m)
   if(v.file){
    const x=v.truc?truc?truc.x+(v.nho?34:16):0:v.chu?hx:v.x,y=v.truc?truc?truc.y-co(con)*.36:0:v.chu?ground-v.to*(220-128)/256+3:v.y
    if(v.truc&&!truc||hinh.cell(ctx,v.file,8,f,v.k,x,y,v.to,v.he))continue
    // Chưa có tờ riêng: vòng lá thay cho giáp và hồi máu, sương mê cho mộng mị, lực trúng của đòn tay cho đạn nổ.
    if(v.file==='thu-no')env.no?.(v.he,t-v.start,x,y)
    else if(v.chu)hinh.cell(ctx,'thu-chieu',8,f,3,hx,ground-37,104,v.he)
    else if(v.truc&&!v.nho)hinh.cell(ctx,'thu-chieu',8,f,3,truc.x,truc.y-34,96,v.he)
    else if(v.k===3)hinh.cell(ctx,'thu-chieu',8,f,2,x,y,v.to,v.he)
    continue
   }
   const big=(v.m?.boss?120:84)*(v.quy?1.2:1)*(v.than?1.25:1)
   hinh.cell(ctx,v.quy?'thu-quy':'thu-chieu',8,f,v.k,v.x,v.y-big*.36,big,v.he)
  }
  // Tên chiêu nổi trên đầu thú.
  if(chu&&con){
   const u=(t-chu.start)/1.1
   if(u>=1)chu=null
   else{
    const [x,y]=cho(),z=co(con)
    ctx.save();ctx.globalAlpha=u<.7?1:(1-u)/.3;ctx.font='bold 13px Philosopher,Georgia,serif';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='#fffaeb';ctx.fillStyle=LinhThu.INK[con.he]
    const w=ctx.measureText?.(chu.ten)?.width||60,cx=Math.max(w/2+4,x),cy=y-z*(hinh.than(con)?.74:.78)-8*u
    ctx.strokeText(chu.ten,cx,cy);ctx.fillText(chu.ten,cx,cy);ctx.restore()
   }
  }
 }
 const art=()=>{const c=P.thu.ra();return c?[...hinh.filesTran(c),...['chieu','dan','no','ho',...(c.quy?['quy']:[]),'danh-'+(c.quy?'quy':LinhThu.loai[c.loai].id)].flatMap(n=>['thu-'+n,'son-'+n])]:[]}
 return {reset,feed,step,absorb,paint,actors,bars,front,art,chan,giap,busy:()=>!!cast,
  get than(){const c=con&&P.thu.ra();return !!c&&!truc&&!!hinh.than(c)},get canh(){return !!(con&&P.thu.ra())&&!truc},get khien(){return khien},get truc(){return truc}}
}
