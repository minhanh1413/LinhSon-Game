// Trang xem thử chiêu (xem-thu.html). Bọc ngoài code game, không sửa file game nào:
// đồng hồ, save, quái và lệnh tung chiêu do file này điều khiển, còn vẽ và nhịp đòn là của game.
// Thêm loại chiêu mới: thêm một mục vào `groups` ở dưới.
window.XemThu=(()=>{
 // Save giả trong bộ nhớ, để trang này không bao giờ đọc hay ghi tiến độ của người chơi.
 const memory=new Map()
 Object.defineProperty(window,'localStorage',{configurable:true,value:{
  getItem:k=>memory.has(k)?memory.get(k):null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)}})
 // Mở trang ở thẻ nền thì vẫn phải dàn cảnh xong, còn game tự đứng khi thấy thẻ bị ẩn.
 Object.defineProperty(document,'hidden',{configurable:true,get:()=>false})
 // Đồng hồ của game chỉ chạy khi tick() được gọi, nhờ vậy dừng, chậm và tua được.
 const realFrame=requestAnimationFrame.bind(window),FRAME=1000/60
 let now=performance.now(),queue=[]
 performance.now=()=>now
 window.requestAnimationFrame=f=>queue.push(f)
 let reel=0
 function tick(ms){
  now+=ms
  const list=queue;queue=[]
  for(const f of list)f(now)
  if(rite){rite.time+=ms/1000;paintRite()}
  reel+=ms/1000
 }
 // Không để loạt số ngẫu nhiên gọi ra yêu thú hiếm giữa lúc dàn cảnh.
 const random=Math.random;Math.random=()=>random()*.96

 const want={group:'bond',id:0,lv:3,big:false,scene:'pack',boss:7,map:1,realm:2,normal:false}
 let P,env,war,motion,armed=false,mute=true,quiet=true,paused=false,loop=true,speed=1
 let time=0,live=null,ended=0,foesSeen=[],spots=new Map(),cast=new Set(),wave=[],killBoss=false,rite=null,ready=false,later=null,boss=null,ground=null,card=null,art=null,pose=null
 const floorOf=()=>[0,0,20,30,60][want.realm]+want.boss+1
 const relicArt=id=>id===11?{file:'icon-sword',cols:3,rows:3,at:8}:{file:'icon-relic',cols:5,rows:2,at:id-1}
 const moi=name=>window.LinhSlots.url(name)
 const missing=names=>names.filter(n=>!window.LinhSlots.has(n))
 const handArt=i=>{const v=DonTay.tiers[i];return [v.thay==null||window.LinhSlots.has(v.file)?v.file:DonTay.tiers[v.thay].file,'dt-khi','dt-luc']}
 const hand={}
 const bondSheets=file=>['than','xuat','sat','tuyet'].map(v=>'bao-'+file+'-'+v)

 const parts={than:'món đồ',xuat:'lúc bay',sat:'trúng đòn',tuyet:'tuyệt kỹ',hero:'thi triển'}

 // Mỗi nhóm: list() trả các chiêu {id,name,skill,note,icon,soon}, files(id) là ảnh cần tải trước,
 // use(id) chuẩn bị nhân vật, fire(...) chạy trong một nhịp trận, trả về {start,end,hits,marks}.
 const groups={
  bond:{name:'Bản mệnh',tiers:true,
   list(){
    const B=SoulBond,ids=B.order||Object.keys(B.relics).map(Number)
    return [...ids,...(B.soon||[])].map(id=>{
     const r=B.relics[id],lost=r?missing([...bondSheets(r.file),'hero-bao-r2-'+r.file]):[]
     return {id,name:Armory.relics[id][0],skill:r?.skill||Armory.skills[id][0].replace('Tịch Tà Thần Lôi','Phong Vân Trảm'),icon:relicArt(id),
      soon:!r||lost.length>4,note:!r||lost.length>4?'Đang vẽ hình':lost.length?'Chưa có hình '+lost.map(n=>parts[n.startsWith('hero')?'hero':n.split('-').pop()]).join(', '):''}
    })},
   files:id=>[...bondSheets(SoulBond.relics[id].file),...[2,3,4].map(r=>'hero-bao-r'+r+'-'+SoulBond.relics[id].file),'bao-linh-luc','bao-linh-luc-khung'].map(moi),
   use(id){
    P.s.treasures[id]=true;P.build().treasure=0
    P.bond.b.items[id]={lv:want.lv,xp:0,name:'',kills:0,bosses:0,since:Date.now(),lines:[]}
    P.bond.b.main=id
   },
   fire(t,target,foes,begin){
    // Tuyệt kỹ là lần tung thứ ba ở tầng Hợp nhất: tung hai lần khống vào bia rỗng trước đó.
    const dummy={hp:0,x:0,y:0},was=mute
    war.reset();mute=true
    if(want.big&&want.lv===3)for(const at of [-80,-60]){war.feed(1);war.step(at,1e4,dummy,[],()=>{});war.step(at+15,0,null,[],()=>{})}
    mute=was
    war.feed(P.stats().atk*40);war.step(t,1e4,target,foes,begin)
    const c=war.cast
    return c&&{start:t,end:c.plan.end,hits:c.plan.hits.map(h=>h[0]),marks:[[0,'Tụ lực'],[.8,c.big?'Tuyệt kỹ':'Bay']]}
   },
   stop(){war.reset()}
  },
  old:{name:'Pháp bảo cũ',
   list:()=>[1,2,3,7,8,9].filter(id=>!SoulBond.relics[id]).map(id=>({id,name:Armory.relics[id][0],skill:Armory.skills[id][0],icon:relicArt(id),note:''})),
   files:id=>window.LinhLoad.relics([id]),
   use(id){P.s.treasures[id]=true;P.bond.b.main=0;P.build().treasure=id},
   // Hồi chiêu bằng 0 thì game không tự tung. Mở ra đúng một nhịp là tung một lần.
   gate(id){Armory.skills[id][1]=armed?.001:0},
   fire:t=>({start:t,end:[0,1.3,3,3,1,.95,1,5,1.75,4][want.id],hits:[],marks:[[0,'Thi triển']]}),
   stop(){}
  },
  phu:{name:'Phù lục',
   list:()=>PhuLuc.ids.map(id=>({id,name:PhuLuc.list[id].name,skill:PhuLuc.list[id].text,note:PhuLuc.list[id].slot==='tro'?'Trợ phù':'Công phù'})),
   files:id=>[...PhuLuc.art(id),'kiem-khi','tr-choang',...LinhNguoi.acts.map(a=>LinhNguoi.name(want.realm,a))].map(moi),
   use(){P.s.threshold=1;P.s.stock.fill(999)},
   // Đeo phù đúng một nhịp rồi tháo ra, nên mỗi lần bấm chỉ tung một lá. Hồi Xuân bỏ điều kiện mất máu.
   gate(id){
    const b=P.build(),v=PhuLuc.list[id],on=armed||live?.start===time
    PhuLuc.EVERY=.001;v.every=.001
    if(v.heal!=null)v.heal=on?0:.15
    b.spell=b.aid=0;if(on)b[PhuLuc.field(id)]=id
    P.s.stock.fill(999)
   },
   fire(t){
    const v=PhuLuc.list[want.id],hit=v.look==='self'?.92:v.look==='bolt'?1.2:1.95
    return {start:t,end:hit+(v.burn?v.burn[1]:v.lasts?2:1),hits:[hit],marks:[[0,'Tung phù'],[v.look==='self'?.6:.84,'Hóa hình'],[hit,'Rơi trúng']]}
   },
   stop(){P.build().spell=P.build().aid=0}
  },
  // Ba đòn tay nối nhau theo nhịp của game, mỗi mục là một bậc, ở cấp cuối của bậc đó. Đổi cảnh đàn, tinh anh, boss để thấy các cách khống chế. Để một linh căn Thủy cho dễ nhìn tia.
  tay:{name:'Đòn tay',
   list:()=>[...BiTich.ranks.map((name,i)=>({id:i,name:'Cấp '+(i*8+1)+' đến '+(i*8+8)+' · '+name,skill:DonTay.modes.filter(v=>DonTay.tier(v.from)===i&&v.from>1).map(v=>'Mở '+v.name).join(', ')||(i?'Tia nhọn hơn, nhanh hơn':'Đơn tia, Phân tia, Niệm tụ'),note:DonTay.tiers[i].thay!=null&&!window.LinhSlots.has(DonTay.tiers[i].file)?'Hình tạm':'',soon:missing(handArt(i)).length>0})),
    // Bốn cách mở dần, ép ra ngay nhịp của nó để khỏi phải chờ đúng thế trận.
    ...DonTay.modes.map((v,i)=>({id:'cach-'+i,name:v.name,skill:'Mở ở cấp '+v.from,note:'',soon:false})).filter((v,i)=>DonTay.modes[i].from>1)],
   rank:id=>typeof id==='number'?id:DonTay.tier(DonTay.modes[id.slice(5)].from),
   files:id=>[...handArt(groups.tay.rank(id)),...LinhNguoi.acts.map(a=>LinhNguoi.name(want.realm,a))].map(moi),
   use(id){
    P.build().phap=BiTich.bare()
    P.build().spell=P.build().aid=0
    hand.pick??=DonTay.pick;hand.line??=DonTay.line
    const r=this.rank(id),way=typeof id==='number'?null:+id.slice(5)
    P.s.sach.cap=r*8+8
    DonTay.pick=way==null?hand.pick:(beat,...v)=>DonTay.modes[way].beat===beat?way:hand.pick(beat,...v)
    DonTay.line=way===3?(...v)=>hand.line(...v,45):hand.line
    P.s.root={kind:0,el:[2]}
   },
   fire:t=>({start:t,end:2.7,hits:[],marks:[]}),
   stop(){if(want.group!=='tay'){P.build().phap=BiTich.bare();P.s.root=null}}
  },
  // Mười hai chiêu chủ động của sáu bộ. Gom sẵn một ít sát thương rồi cho tung ngay.
  chieu:{name:'Chiêu công pháp',
   list:()=>Object.keys(ChieuLon.list).map(id=>{
    const p=BiTich.kids[id],at=BiTich.skills.indexOf(p)
    return {id,name:p.name,skill:BiTich.set(p.set).name+' · '+BiTich.ranks[p.rank],note:'',icon:{url:moi('bo-icon'),cols:8,rows:7,at:p.icon??at},soon:missing([ChieuLon.list[id].file]).length>0}
   }),
   files:id=>[ChieuLon.list[id].file,'bo-icon',...[1,2,3,4].map(r=>'hero-chieu-r'+r)].map(moi),
   use(){},
   fire(t,target,foes){
    const {id}=want,great=[{id,share:1}],hooks={crowded:true,pay:()=>true,begin:push=>{pose={id:'great',time:t,push}}}
    art.reset();art.feed(BiTich.kids[id].src,P.stats().atk*20,great)
    art.step(t-20,great,target,foes,hooks);art.step(t,great,target,foes,hooks)
    const c=art.cast,v=ChieuLon.list[id]
    return c&&{start:t,end:ChieuLon.life(v,c.held),hits:v.hits.map(h=>v.from+h[0]*v.pace),marks:[[0,v.push?'Đẩy chưởng':'Kết ấn'],[v.from,'Hiện hình']]}
   },
   stop(){art?.reset();pose=null}
  },
  // Trận Vấn Đạo thật: chỉ vặn giờ ra đòn của boss, còn nhịp, đường bay và cảnh trúng là của game.
  boss:{name:'Boss',boss:true,
   list:()=>[['gioi','Màn giới thiệu','Chạy trước trận, gặp lần đầu'],['don','Đòn thường','Lấy đà, ra đòn, thu thế'],['chieu','Chiêu riêng','Vận công rồi ra chiêu'],
    ['cuong','Chiêu lúc dưới nửa máu','Chỉ Ma Tôn đổi chiêu'],['khung','Khựng','Khi dồn đủ sát thương, vỡ giáp hoặc vỡ khiên'],['ha','Bị hạ','Khoảng 1,2 giây']]
    .map(([id,name,skill])=>({id,name,skill,note:''})),
   files:()=>[],
   use(){},
   fire(t){
    const f=boss,u=t-f.start,id=want.id
    f.events=[]
    if(id==='gioi'){
     card=window.LinhGioiThieu.play({foe:P.tower(floorOf()),floor:floorOf(),mine:P.stats(),full:true},null,ground)
     return {start:t,end:card.end,hits:[],marks:[[0,'Vệt mực'],[.2,'Hiện tên'],[2.25,'Rút mực']]}
    }
    if(id==='don'){f.strike=u+.4;return {start:t,end:1.5,hits:[],marks:[[0,'Lấy đà'],[.4,'Ra đòn']],from:u}}
    if(id==='khung'){f.reel=u;return {start:t,end:.5,hits:[],marks:[[0,'Khựng']]}}
    if(id==='ha'){killBoss=true;return {start:t,end:1.15,hits:[],marks:[[0,'Bị hạ']]}}
    f.cast=u+1.05
    return {start:t,end:3.6,hits:[],marks:[[0,'Vận công'],[1.05,'Ra chiêu']],from:u}
   },
   gate(){
    const f=boss,u=time-f?.start
    if(!f||f.dead)return
    if(!(f.strike-u<.45))f.strike=u+99
    if(!(f.cast-u<1.1))f.cast=u+99
    if(want.id!=='cuong')f.m.phase=false
    if(live?.from!=null)for(const e of f.events){
     const at=+(e.end-live.from).toFixed(3)
     if(!live.hits.includes(at))live.hits=[...live.hits,at].sort((a,b)=>a-b)
    }
   },
   stop(){card?.finish();card=null;if(boss&&!boss.dead){boss.events=[];boss.release=boss.specialUntil=-9;boss.plate=boss.weak=boss.regen=boss.shield=0;boss.strike=boss.cast=time-boss.start+99}}
  },
  dot:{name:'Đột phá',film:true,
   list:()=>['Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần'].map((name,i)=>({id:i+1,name,skill:'Từ '+RoadCore.ranks[i][0].name.replace(/ (sơ kỳ|tầng 1)$/,''),note:'',soon:!window.LinhDotPha.has(i+1)})),
   files:id=>window.LinhDotPha.urls(id),
   use(){},
   fire(t){
    const id=want.id,at=window.LinhDotPha.times(id),row=(k,name)=>[name,RoadCore.ranks[id-1].at(-1)[k],RoadCore.ranks[id][0][k]].map(v=>typeof v==='number'?Math.round(v).toLocaleString('vi-VN'):v)
    window.LinhDotPha.play({realm:id,name:this.list()[id-1].name,colors:['#d8502e','#3f7fb0'],rows:[row('atk','Công'),row('def','Thủ'),row('hp','Sinh lực')]},null,{root:document.body,loaded:true})
    return {start:t,end:at.end,hits:[],marks:[[0,'Tĩnh tọa'],[1.5,'Tụ khí'],[3.5,'Nghẽn'],[at.go,'Phá quan'],[at.title,'Hiện tên'],[at.card,'Kết quả']]}
   },
   stop(){window.LinhDotPha.stop?.()}
  },
  rite:{name:'Luyện bảo',still:true,
   list:()=>[['bao-lo','Lò luyện bảo','Lặp khi đang luyện'],['bao-nhan-chu','Nhỏ máu nhận chủ','Chạy một lần'],['bao-thang','Thăng tầng','Chạy một lần']]
    .map(([id,name,skill])=>({id,name,skill,note:'',icon:relicArt(11),soon:!window.LinhSlots.has(id)})),
   files:id=>[moi(id),'assets/sprites/forge/forge-pedestal.webp','assets/sprites/forge/forge-relics.webp']
  }
 }
 const group=()=>groups[want.group],asked=new Set()
 // ---- Cảnh luyện bảo: hoạt ảnh CSS của game, chạy theo đồng hồ của trang.
 function openRite(id){
  const box=document.getElementById('rite')
  if(!id){rite=null;box.hidden=true;box.innerHTML='';return}
  const cell=id==='bao-lo'?'':'<i class="plinth"></i><i class="piece" style="background-size:400% auto;background-position:'+11%4*100/3+'% 100%"></i>'
  box.innerHTML='<div>'+cell+window.LinhSlots.html(id)+'</div>';box.hidden=false
  rite={time:0,run:box.getAnimations({subtree:true})}
  rite.end=(rite.run[0]?.effect.getTiming().duration||1000)/1000
  for(const a of rite.run)a.pause()
  live={start:0,end:rite.end,hits:[],marks:[[0,'Hoạt ảnh']]}
  paintRite()
 }
 function paintRite(){for(const a of rite.run)a.currentTime=Math.min(rite.time,rite.end-.001)*1000}
 // Phim đột phá có giờ riêng, vì trận phía sau có thể đứng lại giữa chừng.
 const clock=()=>rite?rite.time:live&&group().film?live.start+reel:time

 // ---- Gắn vào game
 function images(){
  // Ảnh tự tải khi game hỏi tới. Bỏ qua hình của bảng, túi đồ, nút vì sân này không vẽ chúng.
  const L=window.LinhLoad,plain=L.image
  const unused=/design\/puppets\/|design\/sprites\/(ui|item|gear|forge|zen|realm|loot|digits-mega|env-(rain|snow)|hit-(explosion|shield|boss|execution)|status-(?!crit|shield|haste|regen|stun|scorch|slow)|icon-(?!sword|relic)|hud-(?!hp))|van-rank0a|sprites\/gear/
  L.image=src=>{const img=plain(src);if(!img.src&&!unused.test(src))img.src=src;if(img.src)asked.add(src);return img}
  const sound=()=>{const play=window.LS.sound;window.LS.sound=id=>{if(!quiet&&!mute)play(id)}}
  addEventListener('DOMContentLoaded',sound)
 }
 function hook(){
  // Save giả chưa có linh căn, không tắt thì game mở màn trắc linh và đứng hình sau vài giây.
  window.LinhTracLinh=null
  const world={active:[],equipmentV1:{items:[],worn:[]},gold:0,dew:0,lv:0}
  window.LinhCraft.init(world)
  window.roadBridge={get:()=>world,save(){},home(){},visit(){}}
  const create=window.LinhMotion.create
  window.LinhMotion.create=(...a)=>{
   motion=create(...a)
   const update=motion.update
   motion.update=(t,r,foe,cast,skill)=>update(t,r,foe,cast,pose||skill)
   return motion
  }
  const great=window.chieuFight
  window.chieuFight=(p,e)=>art=great(p,{...e,cue:id=>{if(!mute)e.cue(id)}})
  // Quái ngoài danh sách của cảnh sinh ra với 0 máu nên biến mất trước khi được vẽ.
  const enemy=RoadCore.enemy
  RoadCore.enemy=(map,elite,...rest)=>{
   const stats=enemy(map,elite,...rest),kind=elite?'elite':'mob'
   const fits=wave[0]===kind
   if(fits)wave.shift()
   RoadCore.lands[want.map-1].elite=wave[0]==='elite'?1:-1
   return {...stats,hp:fits?1e12:0}
  }
  // Giữ lấy trận đang đánh để nhóm Boss vặn giờ, và giữ đồng hồ chạy tiếp lúc boss ngã.
  const art0=window.vanDaoArt
  window.vanDaoArt=(...a)=>{
   const art=ground=art0(...a)
   return {...art,actor(f,t,...rest){boss=f;time=t;art.actor(f,t,...rest)}}
  }
  const make=window.bondFight
  window.bondFight=(p,e)=>{
   P=p
   env={...e,cue:id=>{if(!mute)e.cue(id)}}
   war=make(p,env)
   const stats=p.stats
   p.stats=()=>{const v=stats();return {...v,spirit:999,regen:1e15,stun:0,speed:want.normal||want.group==='tay'?v.speed:1e-9}}
   const wrap=Object.create(war)
   wrap.feed=wrap.spark=()=>{}
   wrap.step=step
   return wrap
  }
  addEventListener('DOMContentLoaded',()=>setTimeout(start))
 }
 const slots={one:[245],pack:[205,240,272,300,318],elite:[235,275,300,318],boss:[]}
 // Chạy thay cho bondFight.step: giữ quái đúng chỗ, không cho chết, rồi mới tới nhịp của game.
 function step(t,dt,target,foes,begin){
  time=t
  for(const m of foes){
   if(m.boss){m.hp=killBoss?0:want.group==='boss'&&want.id==='cuong'?m.max*.45:m.max;continue}
   if(!spots.has(m))spots.set(m,slots[want.scene][spots.size]??318)
   m.x=Math.max(m.x,spots.get(m));m.hp=m.max
  }
  foesSeen=foes
  const g=group()
  if(armed&&target&&!g.still){
   armed=false
   live=g.fire(t,target,foes,begin)||live;ended=0
  }
  war.step(t,war.cast||war.qi<.97?dt:0,target,foes,begin)
  g.gate?.(want.id)
 }
 function arm(){
  if(group().film){reel=0;ended=0;live=group().fire(time);return}
  armed=true;group().gate?.(want.id)
 }
 const press=cmd=>{
  const road=document.getElementById('road'),b=document.createElement('button')
  b.dataset.r=cmd;road.append(b);b.click();b.remove()
 }
 const wait=ms=>new Promise(r=>setTimeout(r,ms))
 const settled=()=>want.scene==='boss'?foesSeen[0]?.boss&&foesSeen[0].x<290:foesSeen.length===slots[want.scene].length&&foesSeen.every(m=>m.x<=spots.get(m)+.5)
 // Dàn lại cảnh từ đầu, chạy nhanh tới lúc quái vào đủ chỗ.
 async function stage(){
  killBoss=false
  live=null;armed=false;foesSeen=[]
  const s=P.s
  s.coreRealm=want.realm;s.xp=100
  s.sets[s.set].ids=want.normal?[1,2,3]:[]
  if(env.dueling()){
   killBoss=true
   for(let i=0;i<60&&env.dueling();i++)tick(50)
   killBoss=false;press('close')
  }
  spots=new Map()
  wave={one:['mob'],pack:Array(5).fill('mob'),elite:['elite','mob','mob','mob'],boss:[]}[want.scene]
  RoadCore.lands[want.map-1].elite=wave[0]==='elite'?1:-1
  press('map:'+(want.map%6+1));press('map:'+want.map)
  if(want.scene==='boss'){
   // Vào thẳng trận, màn giới thiệu xem riêng ở nhóm Boss.
   const intro=window.LinhGioiThieu;window.LinhGioiThieu=null
   press('floor:'+floorOf());press('fight')
   for(let i=0;i<400&&(window.LinhLoad.busy||!env.dueling());i++)await wait(50)
   window.LinhGioiThieu=intro
   tick(FRAME)
  }
  foesSeen=[]
  for(let i=0;i<200&&!settled();i++)tick(50)
  for(let i=0;i<20;i++)tick(50)
 }
 function fire(){
  for(const g of Object.values(groups))g===group()||(g.boss||g.film||g===groups.tay)&&g.stop()
  group().stop?.();motion.reset();live=null
  if(group().still){openRite(want.id);return}
  arm()
 }
 function play(){fire();paused=false;report()}
 // Tua: tung lại từ đầu rồi chạy tắt tiếng tới giây u, sau đó dừng.
 function seek(u){
  // Boss đã ngã thì vào lại trận rồi mới tua được.
  if(group().boss&&(boss?.dead||!env.dueling())){later=u;staged='';set({});return}
  quiet=true
  if(rite){rite.time=Math.max(0,u);paintRite()}
  else{
   group().stop?.();motion.reset();live=null
   for(let i=0;i<22;i++)tick(50)
   arm()
   for(let i=0;i<400;i++){tick(FRAME);if(live&&clock()-live.start>=u-.004)break}
  }
  quiet=false;paused=true;report()
 }
 const fetchAll=list=>Promise.all(list.filter(Boolean).map(src=>{
  const img=window.LinhLoad.image(src)
  return img.complete?0:new Promise(r=>{img.addEventListener('load',r,{once:true});img.addEventListener('error',r,{once:true})})
 }))
 // Mỗi lúc chỉ dàn một cảnh. Đổi lựa chọn giữa chừng thì dàn xong cảnh đang dở rồi làm lại theo lựa chọn mới.
 let staged='',busy=false,again=false
 async function set(change){
  Object.assign(want,change)
  if(group().boss)want.scene='boss'
  again=true
  if(busy)return
  busy=true
  while(again){again=false;ready=false;report();await prepare()}
  busy=false;mute=quiet=false;ready=true
  if(later!=null){const u=later;later=null;seek(u)}else play()
 }
 async function prepare(){
  const g=group(),{id}=want
  await fetchAll(g.files(id))
  if(again)return
  mute=quiet=true
  openRite(g.still?id:null)
  if(g.still)return
  g.use(id)
  const key=[want.scene,want.boss,want.map,want.realm,want.normal,want.group].join()
  if(key!==staged||want.scene==='boss'&&!env.dueling()){staged='';await stage();if(again)return;staged=key}
  // Hình đòn đánh và số sát thương tải song song, chờ xong để lượt tung đầu không thiếu hình.
  await fetchAll([...asked])
 }
 function camera(){
  const canvas=document.querySelector('#road>canvas'),w=innerWidth,h=innerHeight
  if(!canvas||!w)return
  // Khung gần vuông thì lấy cận cảnh quanh mặt đất, khung cao thì lấy cả màn.
  const view=Math.min(640,360*h/w),top=view>600?0:Math.max(0,436-view)
  const k=Math.min(4,Math.max(2,w*devicePixelRatio/360))
  canvas.width=Math.round(360*k);canvas.height=Math.round(view*k)
  canvas.getContext('2d').setTransform(k,0,0,k,0,-top*k)
  if(P&&ready)tick(FRAME)
 }
 const post=v=>parent.postMessage({xemThu:v},'*')
 function report(){
  const u=live?clock()-live.start:0
  post({state:{ready,paused,u:Math.max(0,u),end:live?.end||0,hits:live?.hits||[],marks:live?.marks||[]}})
 }
 // Kho tiếng của game nặng 1,3 MB nên chỉ tải khi bật tiếng lần đầu.
 async function sound(on){
  window.LS.meta.sound=on
  if(!on)return window.LS.silence()
  window.LS.enable()
  if(!window.spritePilot)await new Promise(done=>{
   const file=document.createElement('script')
   file.src='assets/audio/spritepilot.js';file.onload=file.onerror=done;document.head.append(file)
  })
  window.LS.enable()
 }
 let last=0,said=0
 function run(at){
  realFrame(run)
  const ms=Math.min(60,at-last);last=at
  if(!P)return
  if(ready&&!paused){
   tick(ms*speed)
   const u=live?clock()-live.start:0
   if(live&&u>live.end){
    ended+=ms*speed/1000
    // Trận boss của game dài 60 giây, hết giờ thì vào lại trận.
    if(want.scene==='boss'&&!rite&&!env.dueling()){staged='';set({});return}
    if(loop&&ended>.9){ended=0;fire()}
   }
  }
  if(at-said>60){said=at;report()}
 }
 function start(){
  Object.assign(P.s,{stage:5,highestMap:6,up:true,bossCleared:99,rewardClaimed:99,seq:3,coreRealm:want.realm,xp:100})
  P.s.bag=[1,2,7].map((k,i)=>({id:i+1,k,q:3,forged:true,power:P.scale(k,3),cost:1,lines:{}}))
  Object.assign(P.build(),{ids:[],phap:BiTich.bare(),doi:[],spell:0,relic:false,treasure:0})
  camera();addEventListener('resize',camera)
  addEventListener('message',e=>{
   const m=e.data?.xemThuLenh
   if(e.source!==parent||!m)return
   if(m.set)set(m.set)
   if(m.play)ready&&play()
   if(m.pause!=null){paused=m.pause;report()}
   if(m.seek!=null&&ready)seek(m.seek)
   if(m.speed)speed=m.speed
   if(m.loop!=null)loop=m.loop
   if(m.sound!=null)sound(m.sound)
  })
  realFrame(run)
  const icon=v=>({url:v.url||'assets/sprites/design/sprites/'+v.file+'.webp',cols:v.cols,rows:v.rows,at:v.at})
  post({hello:{
   groups:Object.entries(groups).map(([id,g])=>({id,name:g.name,tiers:!!g.tiers,still:!!g.still,boss:!!g.boss,items:g.list().map(v=>({...v,icon:v.icon&&icon(v.icon)}))})),
   tiers:SoulBond.tiers,maps:P.maps.map(v=>v[0]),bosses:P.bosses.map(v=>v[0]),
   realms:[2,3,4].map(r=>({id:r,name:RoadCore.ranks[r][0].name.replace(' sơ kỳ','')}))}})
 }
 return {images,hook}
})()
