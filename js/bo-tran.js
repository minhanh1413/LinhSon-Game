// Sáu bộ công pháp trong trận: Chân ý của từng bộ, skill bị động có hình, và phần riêng của các chiêu chủ động.
// Số và lời ở js/bi-tich.js, chiêu chủ động tung và vẽ ở js/chieu-lon.js. Mọi chuyển động lấy từ spritesheet.
// Nơi gọi: js/road.js. env: {ctx, slots, strike, hit, land, cue, at, feet, still, dueling, foes, mend, swing, pose}.
function boTran(P,env){
 const {ctx,slots,strike,hit,cue,at}=env,s=P.s,FULL=100,STEPS=[0,20,50,100],LAYERS=10,PETALS=5
 const loaded={},heard={}
 let on=()=>0,heart=null,t=0,duel=false
 let stance=null,ready=0,flyers=[],marks=[]
 let sword=null,souls=[],ghosts=[],bitten=0,leaked=1,grown=-9,swings=0,chops=0,wake=-9,used=-99,thirst=-9
 let blooms=[],mirror=0,shell=null,guardUntil=-9
 let bursts=[],prints=[],thrown=0,flights=[]
 const BAND=[.4,.2]
 let guarding=0,parry=-9                // số kiếm quang của Kiếm Thuẫn đang bay quanh người, lần đỡ đòn gần nhất
 let tied=null,tieAt=0,sallies=[],sallyAt=0,sallyN=0
 const cuts=new Map()
 const mid=m=>env.feet(m)-(m.boss?72:m.elite?42:28),wide=m=>m.boss?1.7:m.elite?1.3:1
 const mode=()=>heart?.id||'',share=()=>(heart?.v||0)/100,rank=()=>STEPS.findLastIndex(v=>(s.sach.hon||0)>=v)
 const say=(id,gap=.14)=>{if(!(t-heard[id]<gap)){heard[id]=t;cue(id)}}
 function sheet(name){
  if(!slots?.has(name)&&name!=='swords')return null
  const src=name==='swords'?'assets/sprites/swords.webp':slots.url(name),img=loaded[name]??=window.LinhLoad?.image(src)||new Image()
  if(!img.src)img.src=src
  return img.naturalWidth?img:null
 }
 // Vẽ ô i của tờ cols × rows; điểm (ax,ay) tính theo phần của ô nằm đúng ở (x,y).
 function cell(name,cols,rows,i,x,y,w,ay=.5,angle=0){
  const img=sheet(name)
  if(!img)return false
  const u=img.naturalWidth/cols,v=img.naturalHeight/rows
  ctx.save();ctx.translate(x,y);if(angle)ctx.rotate(angle)
  // Kiếm quang chỉ chiếm dải giữa ô; vẽ đúng dải đó thì mười mấy thanh vẫn nhẹ.
  const [top,part]=name==='pt-anh'&&(i<8||i>15)?BAND:[0,1]
  ctx.drawImage(img,i%cols*u,(Math.floor(i/cols)+top)*v,u,v*part,-w/2,w*(top-ay),w,w*part);ctx.restore()
  return true
 }
 // Tơ linh lực nối tay người với khôi lỗi.
 function thread(x,y,tx,ty){
  const img=sheet('mc-to')
  if(!img)return
  const u=img.naturalWidth/8,v=img.naturalHeight/3,i=Math.floor(t*10)%8
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(ty-y,tx-x))
  ctx.drawImage(img,i*u,v*.34,u,v*.32,0,-10,Math.hypot(tx-x,ty-y),20);ctx.restore()
 }
 const flow=(from,pace,n=8)=>Math.min(n-1,Math.max(0,Math.floor((t-from)/pace)))
 // Hồn thuộc về người chơi, giữ qua các trận.
 const reap=n=>{const was=rank();s.sach.hon=Math.min(FULL,(s.sach.hon||0)+n);if(mode()==='hon'&&rank()>was){grown=t;cue('rise')}}
 const reaping=()=>mode()==='hon'||['thu-hon','oan-linh','bat-diet','huyet-nguyet','van-hon'].some(on)
 function reset(){
  stance=null;ready=0;flyers=[];marks=[];sword=null;slashes=[];souls=[];ghosts=[];bitten=0;leaked=1;swings=chops=0;wake=thirst=-9;used=-99
  blooms=[];mirror=0;shell=null;guardUntil=-9;bursts=[];prints=[];thrown=0;flights=[];guarding=0;parry=-9;tied=null;tieAt=0;sallies=[];sallyAt=0
  cuts.clear()
 }

 // Một vệt bay từ địch này sang địch kia: kiếm quang, cánh hoa hoặc đốm lửa.
 const fly=(kind,from,m,dur=.18)=>flights.push({kind,x:at(from),y:mid(from),m,start:t,dur})
 const nearest=m=>env.foes().filter(o=>o!==m).sort((a,b)=>Math.abs(at(a)-at(m))-Math.abs(at(b)-at(m)))[0]

 // ---- Phi kiếm
 // Trước mỗi nhát kiếm: trả về hệ số của nhát đó.
 function edge(id,m){
  const n=(cuts.get(id)?.n||0)+1,was=cuts.get(id)
  cuts.set(id,{n,quick:0})
  let k=1+(was?.quick||0)
  if(on('duong-kiem')&&n%4===0){k*=1+on('duong-kiem')/100;if(!env.still())marks.push({m,start:t,w:120*Math.min(1.4,wide(m))})}
  if(on('huyet-te')&&mode()!=='hon'&&env.life()<.6)marks.push({m,start:t,w:120*Math.min(1.4,wide(m)),kind:'huyet'})
  m.cuts=(m.cuts||0)+1
  if(on('kiem-mang')&&m.cuts%5===0){m.mang=t+4;m.mangBy=on('kiem-mang')/100}
  return k
 }
 // Sau nhát kiếm. Trả về true khi thanh này được chém tiếp ngay.
 function cut(id,m,amt,name){
  if(on('phan-quang')&&cuts.get(id)?.n%3===0){
   const other=nearest(m),to=other||m
   if(to.hp>0){if(other)fly('kiem',m,to);marks.push({m:to,start:other?t+.16:t,w:92*Math.min(1.4,wide(to))});hit(to,amt*on('phan-quang')/100*(other?1:.5),name)}
  }
  if(m.hp>0||!on('hoi-kiem'))return false
  const v=cuts.get(id),next=nearest(m);if(v)v.quick=on('hoi-kiem')/100
  if(next)fly('kiem',m,next,.3)
  return true
 }
 const MOST=6                           // số thanh kiếm vẽ trong thế phân thần, mỗi thanh kèm một kiếm ảnh
 function part(swords,x,y){
  const rest=BiTich.set('than'),show=swords.slice(0,MOST),all=swords.reduce((n,v)=>n+v.amt/v.every,0),seen=show.reduce((n,v)=>n+v.amt/v.every,0)
  stance={from:t,until:t+rest.lasts};ready=t+rest.lasts+rest.rest
  flyers=show.flatMap((v,i)=>[false,true].map(anh=>({v,anh,k:all/seen,x:x+[-18,0,16,32,46,24][i],y:y-52-i*8,a:-1.2+i*.28+(anh?.6:0),go:t+i*.09+(anh?.35:0),m:null,free:0,last:t,struck:t-v.every})))
  cue('rise');env.say?.('Phân thần')
 }
 function soar(dt,foes){
  for(const b of flyers){
   if(t<b.go)continue
   if(!(b.m?.hp>0)||!foes.includes(b.m)){
    const load=m=>flyers.filter(o=>o!==b&&o.m===m).length/(m.elite?3:1)+Math.random()*.9
    b.m=foes.length?foes.map(m=>[load(m),m]).sort((p,q)=>p[0]-q[0])[0][1]:null
   }
   let tx=b.m?at(b.m):235,ty=b.m?mid(b.m):300
   const out=b.x<112||b.x>348||b.y<205||b.y>384
   if(out&&t>b.free){tx=235;ty=315}
   if(t>b.free||out){
    const want=Math.atan2(ty-b.y,tx-b.x),d=Math.atan2(Math.sin(want-b.a),Math.cos(want-b.a)),turn=(out?13:6.5+9*Math.min(1.2,t-b.last))*dt
    b.a+=Math.max(-turn,Math.min(turn,d))
   }
   const v=(b.anh?430:390)*dt;b.x+=Math.cos(b.a)*v;b.y+=Math.sin(b.a)*v
   if(!b.m||t<=b.free||Math.hypot(at(b.m)-b.x,mid(b.m)-b.y)>=(b.m.boss?36:b.m.elite?26:19))continue
   const m=b.m,{x,amt,every,count,bonus,name}=b.v,n=amt/every*b.k*Math.min(2.5,t-b.last+.05)
   marks.push({m,start:t,w:m.boss?150:m.elite?116:92});say('steel')
   b.free=t+(foes.length>1?.1:.3)+Math.random()*.12;b.last=t;if(foes.length>1)b.m=null
   if(b.anh)hit(m,n*share(),name,false,0,x.k,bonus)
   // Hiệu ứng riêng của thanh kiếm vẫn theo nhịp cũ của nó.
   else if(t-b.struck>=every*.8){b.struck=t;env.land({m,x,amt:n,name,bonus,count})}
   else hit(m,n,name,false,0,x.k,bonus)
  }
 }
 // Mười sáu khung một nhát: lấy đà chậm, bổ thật nhanh, ghim lại lúc chạm rồi mới tan. Kiếm bên người hiện lại từ khung BACK.
 const CUT={steps:[45,45,50,80,90,35,37,115,75,60,50,45,45,45,45,45].map(v=>v/1000),hit:7,back:11,every:1.03}
 const CUTS=CUT.steps.map((_,i)=>CUT.steps.slice(0,i).reduce((a,v)=>a+v,0)),cutFrame=u=>{let i=CUT.steps.length-1;while(i&&u<CUTS[i])i--;return i}
 const CHOP=[0,2,2,3,4,5,6,7,8,9,10,11,12,13,14,15] // khung 1 của tờ bổ có mép bị cắt nên bỏ qua
 const CUT_LIFE=CUTS[15]+CUT.steps[15]
 const bladeSize=()=>512*[.38,.41,.44,.47][rank()],cutSize=m=>[138,152,166,180][rank()]*(m.boss?1.1:1)
 let slashes=[] // các nhát đang hiện, nhát cũ được tan nốt trong lúc nhát mới bắt đầu
 function chop(swords,target,foes){
  sword??={phase:'cho',since:t}
  const u=t-sword.since,beat=CUT.every/(1+(thirst>t?on('khat-huyet')/100:0))
  if(sword.phase==='cho'){
   if(u<beat-CUTS[CUT.back]||!target)return
   const sweep=++swings%3===0&&foes.length>1,m=sweep?foes[foes.length>>1]:target
   sword={phase:'chem',since:t,m,sweep,x:at(m),y:env.feet(m),w:cutSize(m),reach:[210,245,290,340][rank()]*(m.boss?1.2:1)}
   slashes.push(sword);env.swing(sweep?2:0);cue('swing');return
  }
  if(!sword.hit&&u>=CUTS[CUT.hit]){
   sword.hit=true;cue(sword.sweep?'cut':'boom');env.shake?.(sword.sweep?1.6:2+rank()*.5)
   const best=swords.reduce((a,v)=>v.amt/v.every>a.amt/a.every?v:a),sum=swords.reduce((n,v)=>n+v.amt/v.every,0)
   const amt=sum*CUT.every*(1+share()*[0,1/3,2/3,1][rank()]),m=sword.m.hp>0?sword.m:foes[0]
   if(m){
    env.land({m,x:best.x,amt,name:best.name,bonus:best.bonus,count:best.count,big:true})
    for(const o of foes)if(o!==m&&o.hp>0&&Math.abs(at(o)-sword.x)<sword.reach*(sword.sweep?.48:.3))hit(o,amt*(sword.sweep?.75:.35),best.name,false,0,best.x.k,best.bonus)
   }
  }
  if(u>=CUTS[CUT.back])sword={phase:'cho',since:t}
 }
 // Tờ bổ có mũi kiếm chạm đất lệch phải, nên đặt ô lùi về phía người để mũi rơi đúng vào địch.
 // Lưỡi kiếm và khoảnh khắc chạm vẽ trên địch, huyết khí phụt lên sau đó vẽ dưới địch để không che mất nó.
 function drawCuts(over){
  for(const v of slashes){if(cutFrame(t-v.since)<=CUT.hit!==over)continue
   const i=cutFrame(t-v.since),x=v.x-v.w*(v.sweep?.18:.13);cell(v.sweep?'th-quet':'th-bo',4,4,v.sweep?i:CHOP[i],Math.max(v.w*.32,Math.min(x,362-v.w*.36)),v.y,v.w,440/512)}
 }

 // ---- Thôn Hồn
 const release=(m,n=1)=>{for(let i=0;i<Math.min(4,n);i++)souls.push({x:at(m),y:env.feet(m)-26,start:t+i*.09,bend:Math.random()*50+30,n:i?0:n})}
 function drift(foes,atk){
  // Boss không chết giữa trận nên cứ mất 5% máu thì rơi ra một hồn.
  const boss=foes.find(m=>m.boss)
  if(boss&&reaping()){const left=boss.hp/boss.max;while(leaked-left>=.05){leaked-=.05;release(boss,3)}}
  for(const v of souls)if(!v.done&&t-v.start>=1.05){
   v.done=true
   if(v.n){reap(v.n);say('pickup');if(on('thu-hon'))env.mend(P.stats().hp*on('thu-hon')/100)}
  }
  souls=souls.filter(v=>!v.done)
  const n=Math.floor((s.sach.hon||0)/10)
  if(on('oan-linh')&&n&&foes.length&&t>=bitten){
   bitten=t+4
   for(let i=0;i<Math.min(5,n);i++)ghosts.push({m:foes[i%foes.length],start:t+i*.13,amt:on('oan-linh')/100*n/Math.min(5,n)})
  }
  for(const g of ghosts)if(!g.hit&&t-g.start>=.5){g.hit=true;if(g.m.hp<=0)g.m=foes[0]||g.m;if(g.m.hp>0){hit(g.m,g.amt,'Kiếm oán linh');say('impact')}}
  ghosts=ghosts.filter(g=>t-g.start<.8)
 }
 // Cạn máu: đốt hết hồn để đứng dậy. Trả về phần khí huyết, 0 khi không cứu được.
 function rescue(){
  if(!on('bat-diet')||duel&&used>-99||t-used<60)return 0
  const back=(on('bat-diet')+.3*(s.sach.hon||0))/100
  used=t;s.sach.hon=0;wake=t
  return back
 }

 // ---- Lạc Anh
 const flower=m=>m.hoa??={n:0,sum:0,me:-9,yeu:-9}
 const petaled=()=>mode()==='hoa'||on('hoa-an')>0||on('lac-anh-vu')>0||on('hoa-khai')>0
 function sow(m,n,dealt=0){
  const h=flower(m)
  h.n=Math.min(PETALS,h.n+n);h.sum+=dealt
  if(on('huong-me'))m.slow=Math.max(m.slow||0,t+(m.boss?Math.min(.2,on('huong-me')*.2):on('huong-me')))
  if(h.n===PETALS&&!h.no)h.no=t+.16
 }
 function bloom(m){
  const h=flower(m),full=h.n===PETALS,n=h.sum*.35*(mode()==='hoa'?1+share():1)
  h.n=0;h.no=0;h.sum=0
  blooms.push({m,x:at(m),y:mid(m),start:t,w:m.boss?170:m.elite?140:112,n});say('cast')
  if(on('hoa-duong'))env.mend(P.stats().hp*on('hoa-duong')/100)
  if(full&&mode()==='hoa'){if(m.boss||m.keeper)h.yeu=t+3;else{h.me=t+(m.elite?1.8:3);h.vs=null;h.bite=n*.35;m.swing=0}}
 }
 function garden(dt,foes){
  for(const v of blooms){
   if(v.m.hp>0){v.x=at(v.m);v.y=mid(v.m)}
   if(!v.hit&&t-v.start>=.19){v.hit=true;if(v.m.hp>0&&v.n>=1)strike(v.m,v.n,'normal','tay')}
  }
  blooms=blooms.filter(v=>t-v.start<.52)
  for(const m of foes){
   const h=m.hoa
   if(!h)continue
   if(h.no&&t>=h.no)bloom(m)
   if(h.me<=t){if(m.turn!=null){m.attack=false;m.swing=0;m.turn=null}continue}
   // Địch bị mê tự bước tới con gần nhất rồi đánh nó bằng chính động tác đánh của mình.
   m.frozen=t+.05
   if(!(h.vs?.hp>0))h.vs=foes.filter(o=>o!==m&&o.hp>0).sort((a,b)=>(a.hoa?.me>t)-(b.hoa?.me>t)||Math.abs(a.x-m.x)-Math.abs(b.x-m.x))[0]||null
   if(!h.vs){m.attack=false;m.turn=false;continue}
   const side=h.vs.x>=m.x?-1:1,gap=h.vs.x+side*30-m.x
   m.turn=side<0
   if(Math.abs(gap)>5){m.attack=false;m.x+=Math.sign(gap)*Math.min(Math.abs(gap),110*dt);continue}
   const was=m.swing||0;m.attack=true;m.swing=was+dt
   if(was<.3&&m.swing>=.3){if(h.bite>=1)strike(h.vs,h.bite,'normal','tay',true);say('hurt',.1)}
   if(m.swing>=.8)m.swing=0
  }
 }

 // ---- Huyền Nguyên
 function press(m,n){
  const v=m.ap??={n:0,sum:0,at:t}
  v.n+=env.armed()?1:2;v.sum+=n;v.at=t
  if(v.n<LAYERS)return
  const x=at(m),sum=v.sum*share()
  m.ap=null;bursts.push({x,y:mid(m),start:t,w:m.boss?150:120});cue('boom')
  for(const o of env.foes())if(o===m||Math.abs(at(o)-x)<95)strike(o,o===m?sum:sum*.7,'normal','tay')
 }

 // Mọi đòn tay trúng địch đi qua đây. n là sát thương đã trừ giáp.
 function palm(m,n){
  if(petaled()&&(mode()==='hoa'||Math.random()*100<on('hoa-an')))sow(m,1+(Math.random()*100<on('van-hoa')),n)
  else if(m.hoa?.n)m.hoa.sum+=n
  if(mode()==='huyen'&&m.hp>0)press(m,n)
 }

 // ---- Phù
 // Phù vừa nổ ở (x,y). Trả về phần sát thương cộng thêm cho lần nổ này.
 function charm(x,y){
  let k=0
  if(mode()==='phu'){
   const near=prints.filter(p=>!p.gone&&Math.abs(p.x-x)<110)
   for(const p of near)p.gone=t
   if(near.length){k+=share();cue('flame')}
   prints.push({x,y,start:t,until:t+PhuLuc.EVERY*2+3});prints=prints.slice(-5)
  }
  if(on('song-phu')&&++thrown%3===0){k+=on('song-phu')/100;bursts.push({x,y,start:t+.24,w:140,kind:'lua'})}
  return k
 }

 // ---- Khôi lỗi
 // Hệ số của một đòn khôi lỗi.
 function puppet(u,first,m){
  let k=first?1+on('dan-ti')/100:1
  if(tied?.u===u){k*=1+share();tied.done=t;marks.push({m,start:t,to:{x:u.x,y:u.y}});tied=null}
  if(on('dong-co')&&m){
   if(m.khoiBy&&m.khoiBy!==u&&(m.khoiN=(m.khoiN||0)+1)%3===0){k*=1+on('dong-co')/100;marks.push({m,start:t,w:88*Math.min(1.4,wide(m)),kind:'co'})}
   m.khoiBy=u
  }
  return k
 }
 function broke(u){
  if(!on('co-bao'))return
  const near=env.foes().filter(m=>Math.abs(at(m)-u.x)<140)
  bursts.push({x:u.x+20,y:u.y-20,start:t,w:118,co:true});cue('boom')
  for(const m of near)hit(m,on('co-bao')/100,'Khôi lỗi',true,0,0,0,u.m.id)
 }
 function strings(foes,squad){
  if(mode()==='moc'&&!tied&&t>=tieAt&&foes.length){
   const list=squad.alive()
   if(list.length){tieAt=t+1.2;tied={u:list[chops++%list.length],start:t}}
  }
  if(tied&&(tied.u.broken||t-tied.start>3))tied=null
  if(on('phan-niem')&&foes.length&&t>=sallyAt){
   const team=P.khoi.team(),idle=KhoiLoi.list.filter(m=>P.khoi.own(m.id)&&!team.includes(m.id))
   sallyAt=t+6
   if(idle.length){const m=foes[0];sallies.push({id:idle[sallyN++%idle.length].id,m,x:at(m)-34*wide(m),y:env.feet(m)+4,start:t})}
  }
  for(const v of sallies)if(!v.hit&&t-v.start>=.42){v.hit=true;if(v.m.hp<=0)v.m=foes[0]||v.m;if(v.m.hp>0)hit(v.m,on('phan-niem')/100,'Khôi lỗi',false,0,0,0,v.id)}
  sallies=sallies.filter(v=>t-v.start<.85)
 }

 // ---- Chiêu chủ động: phần riêng của từng chiêu
 // Hệ số của chiêu lúc bắt đầu tung.
 function open(id){
  if(id!=='huyet-nguyet')return 1
  const hon=s.sach.hon||0
  s.sach.hon=Math.ceil(hon*.75)
  return .8+hon/125
 }
 // Mỗi địch trúng chiêu.
 function touch(id,m,n){
  if(id==='lac-anh-vu')sow(m,3,n)
  if(id==='hoa-khai'&&m.hoa?.n)bloom(m)
 }

 function step(now,dt,{arts,foes,target,swords,squad,pose,dueling}){
  t=now;on=arts.on||(()=>0);heart=arts.heart;duel=dueling
  if(stance&&(t>stance.until||mode()!=='than')){stance=null;for(const x of flyers)env.home?.(x.v.x);flyers=[]}
  if(!stance&&mode()==='than'&&t>=ready&&target&&swords.length)part(swords,pose.x,pose.y)
  if(stance)soar(dt,foes)
  if(mode()==='hon'&&swords.length)chop(swords,target,foes);else sword=null
  slashes=slashes.filter(v=>t-v.since<CUT_LIFE)
  drift(foes);garden(dt,foes);strings(foes,squad)
  if(on('kinh-hoa')){if(!shell&&t>=mirror)shell={start:t}}else shell=null
  marks=marks.filter(v=>t-v.start<.34);bursts=bursts.filter(v=>t-v.start<.6)
  flights=flights.filter(v=>t-v.start<v.dur)
  guarding=on('kiem-thuan')&&env.count()>=3?Math.min(6,env.count()):0
  prints=prints.filter(p=>p.gone?t-p.gone<.5:t<p.until)
 }
 // Đòn địch sắp trúng người. Trả về phần còn lại.
 function shield(m,n){
  if(guarding&&n>0&&t-parry>.3)parry=t
  if(guardUntil>t&&on('linh-thuan'))n*=1-on('linh-thuan')/100
  if(m?.hoa?.yeu>t){m.hoa.yeu=-9;n*=.7}
  if(shell&&!shell.gone&&n>0){shell.gone=t;mirror=t+on('kinh-hoa');shell={...shell};broken={...shell,gone:t};shell=null;cue('cast');return 0}
  return n
 }
 let broken=null
 // Địch vừa chết trên đường.
 function fell(m,now){
  t=now
  if(reaping())release(m,m.elite?5:1)
  if(on('khat-huyet'))thirst=t+2
  if(m.hoa?.n&&on('truyen-huong')){
   const next=env.foes().filter(o=>o!==m).sort((a,b)=>Math.abs(at(a)-at(m))-Math.abs(at(b)-at(m)))[0]
   if(next)fly('hoa',m,next,.35)
   if(next)sow(next,m.hoa.n,m.hoa.sum*on('truyen-huong')/100)
  }
 }
 // Hệ số chung của một đòn: nguồn src lên địch m.
 const power=(src,m,hp)=>(src==='kiem'&&on('huyet-te')?1+on('huyet-te')/100*(1-hp):1)*(on('dong-tam')&&(m.hoa?.me>t||m.hoa?.yeu>t)?1+on('dong-tam')/100:1)
 const pierce=m=>m.mang>t?m.mangBy:0
 const reaps=(src,m)=>src==='kiem'&&on('doat-phach')&&!m.elite&&!m.boss&&!m.keeper?on('doat-phach')/100:0

 // ---- Vẽ
 function drawSword(){
  if(sword?.phase==='cho')cell('th-kiem',4,4,rank()*4+Math.floor(t*8)%4,env.pose().x-20,env.pose().ground-4,bladeSize(),460/512)
 }
 // Ma khí bò quanh chân, bùng lên khi huyết kiếm lên nấc hoặc khi Huyết Bất Diệt cứu mạng.
 function aura(){
  if(mode()!=='hon'||env.still())return
  const {x,ground}=env.pose(),from=Math.max(grown,wake),u=t-from
  cell('th-khi',4,4,u<.72?8+flow(from,.09):Math.floor(t*9)%8,x,ground+6,u<.72?190:104+8*rank(),440/512)
 }
 // Kiếm Thuẫn: kiếm quang dựng đứng xoay vòng quanh người, nửa sau vẽ dưới thân, nửa trước vẽ trên. Đỡ đòn thì vòng siết nhanh và lóe.
 function ward(near){
  const {x,ground}=env.pose(),hit=Math.max(0,1-(t-parry)/.3)
  for(let i=0;i<guarding;i++){
   const a=t*2.6+i*2*Math.PI/guarding,depth=Math.sin(a)
   if(depth>0!==near)continue
   ctx.save();ctx.globalAlpha*=near?1:.7
   cell('pt-anh',8,3,Math.floor(t*10+i*3)%8,x+Math.cos(a)*(44+6*hit),ground-36+depth*11,near?68:60,.5,-Math.PI/2);ctx.restore()
  }
  if(near&&guarding&&hit)cell('pt-anh',8,3,8+flow(parry,.042),x+40,ground-38,78)
 }
 function back(){
  if(guarding&&!env.still())ward(false)
  for(const p of prints){cell('ph-an',8,3,p.gone?8+flow(p.gone,.062):Math.floor(t*8)%8,p.x,p.y+2,p.gone?150:104,p.gone?.84:.78)}
  aura();drawSword();drawCuts(false)
 }
 function front(now,hx,hy,ground){
  t=now
  const foes=env.foes(),still=env.still()
  for(const v of marks)if(t<v.start)continue
   else if(v.kind==='huyet')cell('th-quet',4,4,7+flow(v.start,.05,7),at(v.m),env.feet(v.m),v.w,440/512)
   else if(v.kind==='phach')cell('th-hon',8,3,18+flow(v.start,.056,6),at(v.m),mid(v.m),v.w)
   else if(v.kind==='co')cell('mc-to',8,3,11+flow(v.start,.068,5),at(v.m),mid(v.m),v.w)
   else if(v.to)cell('mc-to',8,3,11+flow(v.start,.068,5),v.to.x,v.to.y-30,76)
   else cell('pt-anh',8,3,8+flow(v.start,.042),at(v.m),mid(v.m),v.w)
  if(guarding&&!still)ward(true)
  if(t-wake<.9)for(let i=0;i<8;i++){const p=(t-wake)/.9,a=i*Math.PI/4+p*5,r=72*(1-p);cell('th-hon',8,3,8+(Math.floor(t*12)+i)%8,hx+Math.cos(a)*r,ground-36+Math.sin(a)*r*.7,58)}
  drawCuts(true)
  for(const v of souls){
   const u=t-v.start
   if(u<0)continue
   if(u<.45)cell('th-hon',8,3,flow(v.start,.056),v.x,v.y-10,62)
   else{const p=Math.min(1,(u-.45)/.6),q=p*p*(1.5-.5*p);cell('th-hon',8,3,8+Math.floor(t*12)%8,v.x+(hx-16-v.x)*q,v.y-16+(hy-34-v.y)*q-v.bend*Math.sin(Math.PI*q),58)}
  }
  for(const g of ghosts){const u=t-g.start,p=Math.min(1,u/.42);if(u>=0)cell('th-hon',8,3,16+flow(g.start,.1),hx-6+(at(g.m)-2-hx)*p,hy-38+(mid(g.m)-hy+38)*p,76)}
  for(const b of flyers){
   if(!b.anh)cell('swords',3,3,b.v.x.k-1,b.x,b.y,70,.5,b.a+Math.PI/2)
   else if(t>b.go-.35)cell('pt-anh',8,3,t<b.go?16+flow(b.go-.35,.044):Math.floor(t*14+b.go*9)%8,b.x,b.y,92,.5,b.a)
  }
  for(const m of foes)if(m.hoa){
   const {n,me,yeu}=m.hoa,k=m.boss?1.8:m.elite?1.4:1
   if(n)cell('la-hoa',8,4,8+(n===PETALS?5+Math.floor(t*9)%3:n-1),at(m),mid(m),52*k)
   if(me>t||yeu>t)cell('la-hoa',8,4,24+Math.floor(t*9)%8,at(m),mid(m)-(m.boss?74:m.elite?46:34),74*k)
  }
  for(const v of blooms)cell('la-hoa',8,4,16+flow(v.start,.064),v.x,v.y,v.w)
  for(const m of foes)if(m.ap?.n&&t-m.ap.at<6)cell('hn-ap',8,3,m.ap.n>=LAYERS-2?5+Math.floor(t*10)%3:Math.min(4,Math.floor(m.ap.n*5/(LAYERS-2))),at(m),mid(m),66*Math.min(1.7,wide(m)))
  for(const v of bursts)if(t<v.start)continue
   else if(v.kind==='lua')cell('ph-an',8,3,8+flow(v.start,.062),v.x,v.y+2,v.w,.84)
   else cell(v.co?'mc-to':'hn-ap',8,3,(v.co?16:8)+flow(v.start,.07),v.x,v.y,v.w)
  for(const v of flights){
   const p=(t-v.start)/v.dur,x=at(v.m),y=mid(v.m),k=Math.floor(t*12)%8,bow=v.kind==='kiem'?0:26*Math.sin(Math.PI*p)
   const px=v.x+(x-v.x)*p,py=v.y+(y-v.y)*p-bow
   if(v.kind==='kiem')cell('pt-anh',8,3,k,px,py,84,.5,Math.atan2(y-v.y,x-v.x))
   else if(v.kind==='hoa')cell('la-hoa',8,4,k,px,py,60)
   else cell('ph-an',8,3,16+k,px,py,58,.5,x<v.x?Math.PI:0)
  }
  if(guardUntil>t&&on('linh-thuan'))cell('hn-ap',8,3,16+Math.floor(t*10)%8,hx+30,ground-34,84)
  if(shell)cell('la-kinh',8,2,Math.floor(t*8)%8,hx-24,ground+2,84,.92)
  if(broken){if(t-broken.gone<.5)cell('la-kinh',8,2,8+flow(broken.gone,.062),hx-24,ground+2,84,.92);else broken=null}
  if(tied&&!tied.u.broken){
   thread(hx+6,hy-10,tied.u.x,tied.u.y-34)
   if(t-tied.start<.24)cell('mc-to',8,3,8+flow(tied.start,.08,3),tied.u.x,tied.u.y-30,76)
  }
  for(const v of sallies)env.pet?.(v.id,Math.min(7,Math.floor((t-v.start)*10)),v.x,v.y)
  if(reaping()&&!still&&s.sach.hon!=null){
   const text='Hồn '+(s.sach.hon||0)
   ctx.save();ctx.font='700 13px Philosopher,serif';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='#f7f0df';ctx.fillStyle=t-grown<.6?'#b3271e':'#5c1f1b'
   ctx.strokeText(text,hx,ground+20);ctx.fillText(text,hx,ground+20);ctx.restore()
  }
 }
 // Cánh hoa bay thay cho tia của đòn tay. f là phần quãng bay, trả false khi không dùng.
 const bolt=(f,x,y)=>mode()==='hoa'&&cell('la-hoa',8,4,Math.floor(f*7.9),x,y-10*Math.sin(Math.PI*f),62)
 const FILES={than:['pt-anh'],hon:['th-kiem','th-bo','th-quet','th-hon','th-khi'],hoa:['la-hoa'],huyen:['hn-ap'],phu:['ph-an'],moc:['mc-to']}
 const NEED={'phan-quang':'pt-anh','duong-kiem':'pt-anh','thu-hon':'th-hon','oan-linh':'th-hon','bat-diet':'th-hon','huyet-nguyet':'th-hon','van-hon':'th-hon','hoa-an':'la-hoa','lac-anh-vu':'la-hoa','hoa-khai':'la-hoa','kinh-hoa':'la-kinh','co-bao':'mc-to','linh-thuan':'hn-ap','dan-hoa':'ph-an','song-phu':'ph-an','kiem-thuan':'pt-anh','hoi-kiem':'pt-anh','kiem-mang':'phu-giap-nut','huyet-te':'th-quet','doat-phach':'th-hon','truyen-huong':'la-hoa','dong-co':'mc-to'}
 const art=arts=>[...new Set([...arts.heart?FILES[arts.heart.id]:[],...Object.keys(NEED).filter(arts.on).map(id=>NEED[id])])]
 return {reset,step,back,front,fell,edge,cut,palm,charm,puppet,broke,open,touch,shield,rescue,power,pierce,reaps,bolt,art,
  leap:(from,m)=>fly('lua',from,m,.4),
  // Đoạt Phách: hồn dữ ngoạm con yêu sắp chết.
  seize(m){marks.push({m,start:t,w:104,kind:'phach'})},
  braced:until=>{guardUntil=until},hurry:()=>thirst>t&&on('khat-huyet')?1/(1+on('khat-huyet')/100):1,
  // Thế đang giữ mọi phi kiếm, vòng ra kiếm thường nghỉ.
  holds:arts=>arts.heart?.id==='hon'||!!stance,get stance(){return stance},get thirst(){return on('khat-huyet')?thirst:0}}
}
