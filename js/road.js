addEventListener('DOMContentLoaded',()=>{
 const design=window.LinhDesign
 const bridge=window.roadBridge;if(!bridge)return
 const key=location.hash==='#test-v7'?'linhson.path.test.7':'linhson.path.7',old=bridge.get()
 let stored,warning='',blocked=false,previous
 try{
  const raw=localStorage.getItem(key),backup=localStorage.getItem(key+'.backup')
  stored=readRoadSave(raw)
  if(!stored&&(raw!=null||backup!=null)){
   stored=readRoadSave(backup)
   if(stored)warning='Đã khôi phục bản lưu dự phòng'
   else{blocked=true;warning='Bản lưu lỗi · Chơi tạm, dữ liệu gốc được giữ lại'}
  }
  if(stored){previous=JSON.stringify(stored);if(stored.version==null&&!localStorage.getItem(key+".v7"))localStorage.setItem(key+".v7",previous)}
 }catch{warning='Không đọc được bộ nhớ · Chơi tạm';blocked=true}
 const C=window.LinhCraft,world=bridge.get
 let dirty=false,formulaId=C.names[old.tracked]?old.tracked:0
 function gather(map,elite,idle){
  const p=world(),near=C.sources[map-1],lucky=n=>Math.random()<n
  for(const id in near)if(lucky(near[id]/1000*(idle?.08:1)))p.herbs[id]++
  if(lucky(.125*(idle?.12:1)))p.gold+=3
  if(lucky(.015*(idle?.1:1)))p.seeds[Math.floor(Math.random()*12)]++
  if(elite&&!idle&&C.coreAt[map]){
   p.coreHarvest=(p.coreHarvest||0)+1
   if(p.coreHarvest%C.coreEvery===0)p.equipmentV1.m[C.coreAt[map]]++
  }
  if(elite&&map>=3){
   p.eliteHarvest=(p.eliteHarvest||0)+1
   if(p.eliteHarvest%4===0)C.reward(p,map-2,false)
  }
  dirty=true
 }
 // A brand new cultivator starts with empty hands and opens the rest step by step.
 const Steps=typeof KhaiMo==='undefined'?null:KhaiMo
 const novice=Steps&&!stored&&!blocked&&!old.equipmentV1.items.length&&!old.lv&&location.hash!=='#test-v7'
 const P=cultivate(stored||(novice?Steps.fresh():{}),Math.random,gather,gold=>{world().gold+=gold;dirty=true}),{s,build,blades,traits}=P
 C.link(s)
 const Lab=typeof NghienCuu==='undefined'?null:NghienCuu
 const Can=typeof LinhCan==='undefined'?null:LinhCan,Trac=window.LinhTracLinh
 Can?.use(s.root)
 const Art=window.RealmArt,body=Art.controller()
 let previewRank=-1,ascended=-10
 const motion=window.LinhMotion?.create(true)
 let pendingMove=null
 const realm=()=>test&&previewRank>=0?previewRank:P.stats().realm
 const limit=()=>mobs.reduce((v,m)=>m.hp>0?Math.min(v,m.x-48):v,155)
 const handAt=time=>motion?.sample(time,limit(),reduced.matches)?.hand||[77,353]
 // A legacy breakthrough saved the previous realm's full progress.
 if(s.coreRealm==null){
  const lv=old.lv||0
  s.coreRealm=Math.max(+!!s.up,Math.min(4,1+Math.floor((lv-14)/4)))
  if(s.coreRealm){
   s.up=true;s.stage=5;s.highestMap=6
   s.xp=Math.max(0,lv-14)%4*25
  }
 }
 for(const v of old.equipmentV1.items)if(Armory.relics[v.b])s.treasures[v.b]=true
 if(!stored){
 for(const v of old.equipmentV1.items){
 if(P.types[v.k]&&!v.b){const item={id:++s.seq,k:v.k||9,q:Math.min(4,v.q||0),forged:true,power:P.scale(v.k,Math.min(4,v.q||0)),cost:P.types[v.k][2],lines:{0:v.lines?.atk||0,2:v.lines?.crit||0}}
 s.bag.push(item);if(old.equipmentV1.worn.includes(v.id)&&P.cost(build())+item.cost<=P.cap())build().ids.push(item.id)}
 if(v.b&&old.equipmentV1.worn.includes(v.id)&&!build().treasure)build().treasure=v.b}

 if(location.hash==='#test-v7'&&['','localhost','127.0.0.1'].includes(location.hostname)){
 s.khoi.part=100;for(const m of P.khoi.roster())s.khoi.co[m.id]={plan:1,sao:0,cap:0,manh:0}
 Object.assign(s,{ore:[200,200,200,200,200],tickets:300,lenh:100,paper:200,herb:100,inc:50,stage:2,kills:50,relic:true})}}
 if(!stored)s.mapId=s.highestMap=s.stage+1
 P.sealRelics()
 if(P.fitSets())warning='Đã tháo bớt trang bị vượt thần thức · Vật phẩm vẫn trong túi'
 const Quest=window.LinhQuest
 Quest?.init(s)
 const fmt=RoadCore.number
 const root=document.createElement('section')
 root.id='road';document.getElementById('realm').append(root)
 root.innerHTML='<canvas width="720" height="1280"></canvas><div class="rh"></div><div class="skHang2"></div><div class="skGap"></div><div class="summit"></div><div class="gIdle"></div><div class="ra"></div><div class="loadout"></div><div class="resources"></div><div class="guide"></div><div class="duelHud"></div><div class="hieuLuc"></div><div class="hieuDich"></div><div class="status" role="status"></div><footer></footer><article hidden></article><output aria-live="polite"></output>'
 const el=q=>root.querySelector(q),canvas=el('canvas'),c=window.giuHinh?.boc(canvas.getContext('2d'))||canvas.getContext('2d'),panel=el('article')
 // 1080 px wide on sharp screens, so the 64-unit hero keeps his ink lines. Battery saving stays at 720.
 const SHARP=world().low?2:window.LinhNet||2
 if(SHARP>2){canvas.width=360*SHARP;canvas.height=640*SHARP}
 c.scale(SHARP,SHARP)
 const btn=(id,label,active=false)=>'<button data-r="'+id+'" class="'+(active?'on':'')+'">'+label+'</button>'
 const names=['Hành trang','Rèn kiếm','Phù lục','Công pháp','Chế khôi','Khí vận','Chiến báo','Luyện bảo','Phi kiếm','Phù lục','Đan phòng','Khôi lỗi','Pháp bảo','Đột phá','Kiếm vừa rèn','Lịch luyện trở về','Hành trình','Lực chiến','Nhân vật','Động phủ','Thiết lập','Lịch luyện','Vấn Đạo','Chiến báo','Vật phẩm','Trang bị','Thần thức','Linh nang','Nghiên cứu','Bí tịch','Linh Thú Viên','Sự kiện']
 const apparel=P.personal?gearView(P.personal,s,btn,P,()=>world().gold):null
 const colors=['#686861','#368450','#326da0','#865497','#b4521e','#a8322a'],grades=['Phàm','Hạ','Trung','Thượng','Cực']
 const itemIcon=(group,id)=>design?.icon(group,id)||''
 const art=(file,i,n=6)=>(file==='swords'?itemIcon('sword',i+1):'')||'<i style="background-image:url(assets/sprites/'+file+'.webp);background-size:'+n*100+'% auto;background-position:-'+i%n*36+'px -'+Math.floor(i/n)*36+'px"></i>'
 const rooms=[1,10,2,4,7,5,28,30]
 const dock=(i)=>art('hud-dock',i,4)
 el('footer').innerHTML=btn('tab18','<i class="portrait"></i><s class="muiTen" aria-hidden="true">↑</s>Nhân vật')+btn('tab0',itemIcon('consumable',7)+'Hành trang')+
  '<button data-r="tab27" class="tuiTo" aria-label="Mở linh nang"></button>'+btn('tab3',dock(1)+'Công pháp')+btn('tab19',dock(0)+'Động phủ')
 let tab=-1,q=0,k=1,selected=0,compare=0,msg=0,busy=false,test=0,damage={},t=0,bow=-1,blessed=false,flash=-1
 bridge.blades=blades
 let restoring=false,told='',toldUntil=0,wiping=false
 // Each new warning stays a few seconds. Settings keeps saying so while nothing is being saved.
 function showStatus(){
  if(warning!==told){told=warning;toldUntil=t+5}
  el('.status').textContent=t<toldUntil?warning:''
 }
 // Start over. The last progress stays in storage under .old in case it has to be looked at.
 function restart(){
  try{
   const raw=localStorage.getItem(key)
   if(raw!=null)localStorage.setItem(key+'.old',raw)
   bridge.restart?.()
   for(const part of ['','.backup','.v7'])localStorage.removeItem(key+part)
   restoring=true;location.reload()
  }catch{note('Không xoá được · Kiểm tra bộ nhớ trình duyệt')}
 }
 function exportSave(){
  const link=document.createElement('a')
  const url=URL.createObjectURL(new Blob([JSON.stringify({...s,last:Date.now(),world:world()})],{type:'application/json'}))
  link.href=url;link.download='Thanh-Van-Son-'+Date.now()+'.json'
  link.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 function importSave(){
  const file=document.createElement('input')
  file.type='file';file.accept='.json'
  file.onchange=async()=>{
   const chosen=file.files[0]
   if(!chosen)return
   try{
    if(chosen.size>2000000)return note('Bản lưu không hợp lệ · Đã giữ tiến độ hiện tại')
    // Files made before 22/12/2026 hold only the road half and have no world.
    const {world:shared,...own}=JSON.parse(await chosen.text())
    const data=readRoadSave(JSON.stringify(own)),home=shared===undefined?null:C.readWorld(shared)
    if(!data||(shared!==undefined&&!home))return note('Bản lưu không hợp lệ · Đã giữ tiến độ hiện tại')
    if(busy||test||!confirm('Thay tiến độ Thanh Vân Sơn bằng bản lưu có '+data.bag.length+' kiếm'+(home?', '+Math.floor(home.gold)+' linh thạch? Linh thảo, đan và Linh điền cũng được thay.':'? Đây là bản lưu cũ, không có linh thạch, linh thảo và đan. Các phần đó giữ như trên máy này.')))return
    if(!blocked)localStorage.setItem(key+'.backup',JSON.stringify(s))
    const before=localStorage.getItem(key)
    localStorage.setItem(key,JSON.stringify({...data,recycle:false,last:Date.now()}))
    try{if(home)bridge.restore(home)}
    catch(error){
     if(before==null)localStorage.removeItem(key);else localStorage.setItem(key,before)
     throw error
    }
    restoring=true;location.reload()
   }catch{note('Không thể nhập bản lưu · Kiểm tra tệp và bộ nhớ')}
  }
  file.click()
 }
 function checkLoadout(){
  if(editing||duel||test)return
  const signature=JSON.stringify([s.mapId,s.set,build(),s.threshold,s.coreRealm,s.xp])
  if(s.measured&&signature!==s.measured){
   shots=shots.filter(v=>!v.x||build().ids.includes(v.x.id))
   s.rate=s.kpm=s.usage=s.plain=s.charmFraction=0
   sample=resources();startKills=s.kills;begin=t;spent=earned=0
  }
  s.measured=signature
 }
 function save(){
  checkLoadout()
  if(blocked||restoring)return
  if(dirty){bridge.save?.();dirty=false}
  if(!duel)s.last=s.lastSettledAt=Math.max(s.last,s.lastSettledAt,Date.now())
  const raw=JSON.stringify(s)
  try{
   localStorage.setItem(key,raw)
   try{localStorage.setItem(key+'.backup',previous||raw);warning=''}
   catch{warning='Đã lưu · Không đủ chỗ tạo dự phòng'}
   previous=raw
  }catch{warning='Không lưu được · Kiểm tra bộ nhớ trình duyệt';showStatus();return false}
  showStatus();return true
 }
 function note(x){el('output').textContent=x;msg=t+2.4}
 const level=()=>P.stats().name
 let editing=false
 let retreatUntil=0,partial=null
 const G=RoadCore.GATE
 let lost=null
 let keeper=null,duel=null,floor=(s.bossCleared+1),report=null,guard=0,packKind=0
 const region=()=>P.maps[s.mapId-1]
 const faceBoss=n=>{
  const i=P.tower(n).index
  return '<i class="duelFace" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*100+'%"></i>'
 }
 let inspectItem=0,inspectFrom=21,inspectScroll=0
 const lootBook=[
  ['Giấy phù','Dùng để vẽ mọi loại phù lục.','15% mỗi quái, Thanh Trúc Lâm 25%. Chu sa rơi cùng tỷ lệ.'],
  ['Linh mực','Dùng cùng giấy để vẽ Liên Châu.','Hỏa Vân Động 18%, Trúc Cơ Bí Cảnh 12% mỗi quái.'],
  ['Thảo vụn','Luyện Hoàng Long Đan, cải tạo linh điền, hoặc đổi '+C.scrap+' lấy 1 giọt lục dịch.','Từ bản đồ 2, 10% mỗi quái. Bách Thảo Viên 18%.'],
  ['Dược liệu quý','Luyện Kết Kim Đan, Ngưng Anh Đan, Kim Tủy Đan, Dưỡng Nguyên Đan và nghiên cứu.','Tỷ lệ dưới đây tính trên mỗi quái.'],
  ['Vé tham ngộ','Dùng để tham ngộ công pháp.','1% mỗi quái, mỗi ngày rơi tối đa '+KhoiLoi.DAY.ve+' vé. Điểm danh mỗi ngày và thắng lần đầu mỗi ải Vấn Đạo nhận thêm.'],
  ['Nhang','Vái tại Lư hương để nhận 20 điểm cơ duyên mỗi nén.','8% mỗi quái. Yêu thú hiếm cho thêm 1 nén. Thắng lần đầu mỗi ải Vấn Đạo nhận '+P.duelReward.inc+' nén.'],
  ['Cơ duyên','Tích đủ để tăng cấp Khí vận, cải thiện phẩm khoáng.','Quái thường cho 1 điểm, tinh anh cho 5. Vái tại Lư hương hoặc thắng lần đầu mỗi ải Vấn Đạo để nhận thêm.'],
  ...grades.map((g,i)=>['Khoáng '+g,'Rèn phi kiếm cùng phẩm.'+' Luyện chế và thăng cảnh khôi lỗi.'+(i===2?' Dùng để luyện Lôi ấn.':''),'Quái thường / tinh anh có 12% / 60% rơi khoáng, riêng map 2 và 5 là 15% / 75%. Tỷ lệ bên dưới là phẩm khi đã rơi khoáng.']),
  ['Linh kiện','Luyện chế, nâng cấp và đúc mảnh cho mọi khôi lỗi.','Mỗi 10 quái có 65% rơi một linh kiện. Yêu Thú Cốc thêm 80% cơ hội nhận một linh kiện nữa.'],
  ['Cơ Lệnh','Triệu hồi bản vẽ khôi lỗi.','0,4% mỗi quái, mỗi ngày rơi tối đa '+KhoiLoi.DAY.lenh+' lệnh. Điểm danh mỗi ngày và thắng lần đầu mỗi ải Vấn Đạo nhận thêm.']
 ]
 const herbStart=lootBook.length
 lootBook.push(...C.herbs.map((name,i)=>[name,C.plants.flatMap((rows,j)=>rows.some(r=>r[0]===i)?[C.names[j]]:[]).join(' · ')||'Luyện pháp bảo và giấy phù','Linh điền · '+P.maps.flatMap(([m],k)=>C.sources[k][i]?[m]:[]).join(' · ')+' · Thu hoạch đúng tuổi ghi trên công thức.']))
 const pageLoot=lootBook.length
 lootBook.push(['Mảnh đan phương','Ghép tại Luyện đan. Ưu tiên đan phương đang theo dõi.','Thắng Vấn Đạo hoặc diệt 4 tinh anh từ bản đồ 3. Có 1% cơ hội nhận một lúc 10% số mảnh.'])
 const coreLoot=lootBook.length,coreMaps=Object.keys(C.coreAt).map(Number)
 lootBook.push(...coreMaps.map((map,i)=>[Armory.mats[C.coreAt[map]],['Luyện Trúc Cơ Đan.','Luyện Kết Kim Đan.','Luyện Ngưng Anh Đan và pháp bảo bản mệnh.','Luyện Dưỡng Nguyên Đan.'][i],'Chỉ rơi ở '+P.maps[map-1][0]+' khi tự tay đánh, cứ '+C.coreEvery+' tinh anh được 1 viên. Thắng Vấn Đạo cũng cho 1 viên đúng cảnh giới.']))
 const lootArt=(i,size)=>i>=coreLoot?kilnIcon('material',C.coreAt[coreMaps[i-coreLoot]],size):i>=herbStart?design?.icon(i===pageLoot?'page':'herb',i===pageLoot?2:i-herbStart,size)||'':i===13&&slots?.has('co-lenh')?'<img alt="" class="puSeal" src="'+slots.url('co-lenh')+'">':design?.icon(i<7?'road':i<12?'ore':i===12?'puppet-part':'puppet-plan',i<6?i:i===6?9:i<12?i-7:i===12?6:8,size)||''
 const lootButton=i=>'<button class="lootPick" data-r="loot:'+i+'" aria-label="'+lootBook[i][0]+'" title="'+lootBook[i][0]+'">'+lootArt(i,34)+'</button>'
 function availableLoot(n){
  const map=P.maps[n-1]
  return [0,...(n>=2?[2]:[]),...(n>=5?[1]:[]),...(map[4]?[3]:[]),4,5,6,...map[3].flatMap((w,i)=>w?[7+i]:[]),12,13,...C.herbs.flatMap((_,i)=>C.sources[n-1][i]?[herbStart+i]:[]),...(n>=3?[pageLoot]:[]),...(C.coreAt[n]?[coreLoot+coreMaps.indexOf(n)]:[])]
 }
 function lootDetails(i){
  const [name,use,source]=lootBook[i]
  return '<div class="lootDetails">'+lootArt(i,62)+'<strong>'+name+'</strong><p>'+use+'</p>'+band('Nơi kiếm')+'<p>'+source+'</p>'+
   P.maps.map(([title,,,weights,chance],k)=>{
    if(!availableLoot(k+1).includes(i))return ''
    const rate=i===3?chance*100:i>=7&&i<12?P.rates(s.level,k+1)[i-7]:null
    return '<div><span>'+(k+1)+' · '+title+'</span><b>'+(rate==null?'':rate.toLocaleString('vi-VN',{maximumFractionDigits:2})+'% ')+(k>=s.highestMap?' · Chưa mở':k+1===s.mapId?' · Đang farm':'')+'</b></div>'
   }).join('')+'</div>'+btn('close','Quay lại',true)
 }
 const gifts=[[4,'Vé tham ngộ',P.duelReward.tickets],[13,'Cơ Lệnh',P.duelReward.lenh],[5,'Nhang',P.duelReward.inc],[6,'Cơ duyên',P.duelReward.qi]]
 function rewardIcons(claimed=false){
  return '<div class="vdGifts'+(claimed?' claimed':'')+'">'+gifts.map(([icon,name,amount],i)=>
   '<button data-r="gift:'+i+'" aria-label="'+name+' × '+amount+'" title="'+name+'">'+
   lootArt(icon,44)+'<b>×'+amount+'</b></button>').join('')+'</div>'
 }
 const summary=r=>r.win?'Thắng · '+r.time.toFixed(1)+'s':(r.reason==='retreat'?'Rút lui · ':'')+'Boss còn '+r.hp.toFixed(1)+'%'


 function syncRoad(sel,html){
 const node=el(sel)
 if(node._road!==html){node._road=html;node.innerHTML=html}
 }
 const totalOre=()=>s.ore.reduce((a,b)=>a+b,0)
 const canForge=()=>s.bag.length<120&&s.ore.some(v=>v>=6)
 // Herbs live in the shared save, so spending them marks it dirty.
 const purse={pay:n=>world().gold>=n&&(world().gold-=n,dirty=true),has:v=>C.usable(world(),v[0],v[2])>=v[1],take:v=>{const ok=C.take(world(),[v]);if(ok)dirty=true;return ok},
  core:i=>world().equipmentV1.m[i],spendCore:(i,n)=>{world().equipmentV1.m[i]-=n;dirty=true}}
 const gate=()=>s.coreRealm<RoadCore.PEAK?s.coreRealm+2:null
 // Ải Vấn Đạo còn phải thắng trước khi đột phá, hoặc 0.
 const needBoss=()=>{const n=RoadCore.proof[s.coreRealm+1]||0;return s.bossCleared<n?n:0}
 const canRise=()=>gate()!=null&&s.xp===100&&world().pills[gate()]>0&&s.stage===5&&!needBoss()
 const dot=on=>on?'<u class="signal" aria-label="Có thể thực hiện"></u>':''
 const questNow=()=>Quest?.current({s,p:world(),worn:blades().length})
 // Which step of Luyện Khí each command waits for. Until then its button is not drawn at all.
 const waits={tab1:'kiem',first:'kiem',tab8:'kiem',tab26:'kiem',tab16:'kiem',tab17:'kiem',test:'kiem',tab27:'do',tab5:'van',tab19:'van',
  tab10:'dan',tab13:'dan',formula:'dan',mix:'dan',pill:'dan',tab2:'phu',tab9:'phu',spell:'phu',craft:'phu',boss:'boss',fight:'boss',
  garden:'vuon',seed:'vuon',tab4:'khoi',tab11:'khoi',sach:'phap',thamngo:'phap',timsach:'phap',preset:'phap'}
 const shows=cmd=>!waits[cmd.split(':')[0]]||unlocked(waits[cmd.split(':')[0]])
 const when=(cmd,html)=>shows(cmd)?html:''
 const swapUi=html=>P.oneSet?'':when('preset',html)
 const setName=()=>P.oneSet?'':s.set?'Bộ 2':'Bộ 1'
 let questDone=null
 const landStat=id=>typeof PersonalGear==='undefined'?'':' · Túi hay ra '+PersonalGear.names[PersonalGear.lean[id-1]]
 const giftIcons=g=>'<span class="questGifts">'+Quest.gifts(g,C).map(([group,id,name,n])=>'<span title="'+name+'">'+itemIcon(group,id)+'<small>'+name+'</small><b>+'+n+'</b></span>').join('')+'</span>'
 const stepCount=v=>v.need>1?' '+v.have+'/'+v.need:''
 // Tự xét khi HUD làm mới. Không ngắt trận, chỉ đổi dòng dẫn trên HUD trong vài giây.
 function questCheck(){
  if(duel||test)return
  const tried=Steps?.pass({s,p:world()})
  if(tried){dirty=true;cue('qua1');note('✓ '+tried.text+' · +1 Tụ Khí Đan');save()}
  if(!Quest)return
  const done=[]
  for(let q;q=Quest.settle({s,p:world(),worn:blades().length},C);)done.push(q)
  if(done.length){dirty=true;questDone={list:done,until:0};cue('qua2');save()}
  const id=s.quest.id,n=id>=Quest.list.length?0:Quest.chapterOf(id)+1
  if(n>s.quest.seen&&tab<0&&!window.LinhLoad?.busy&&t-ascended>4){s.quest.seen=n;save();chapter(n-1)}
 }
 function chapter(i){
  const v=Quest.chapters[i],node=document.createElement('div')
  node.className='chapterScroll'
  node.innerHTML='<div><small>Chương '+['I','II'][i]+'</small><strong>'+v.name+'</strong><p>'+v.text+'</p><em>Chạm để tiếp tục</em></div>'
  const timer=setTimeout(()=>node.remove(),12000)
  node.onclick=e=>{e.stopPropagation();clearTimeout(timer);node.remove()}
  root.append(node)
 }
 function questPanel(){
  const now=questNow(),id=s.quest.id,ch=Quest.chapterOf(Math.min(id,Quest.list.length-1)),v=Quest.chapters[ch]
  const from=v.from,to=Quest.chapters[ch+1]?.from??Quest.list.length
  const seals='<div class="questSeals">'+Quest.list.slice(from,to).map((q,i)=>'<i class="'+(from+i<id?'done':from+i===id?'here':'')+'" title="'+q.name+'">'+(from+i<id?'✓':from+i+1)+'</i>').join('')+'</div>'
  const head='<div class="questHead"><small>Chương '+['I','II'][ch]+'</small><strong>'+v.name+'</strong><p>'+v.text+'</p></div>'+seals
  if(!now){
   const [cmd,label]=goal()
   return head+'<div class="questCard"><h3>Đã đi hết chương II</h3>'+btn(cmd,label,true)+'</div>'
  }
  return head+'<div class="questCard"><h3>'+now.name+'</h3>'+
   now.steps.map(v=>btn(v.cmd,'<span>'+(v.done?'✓ ':'')+v.text+'</span><b>'+(v.need>1?v.have+'/'+v.need:v.done?'':'›')+'</b>'+(v.need>1&&!v.done?'<progress max="'+v.need+'" value="'+v.have+'"></progress>':''),v.done)+(v.hint&&!v.done?'<p class="questHint">'+v.hint+'</p>':'')).join('')+
   band('Thưởng')+giftIcons(now.gift)+'</div>'
 }
 // A new step of Luyện Khí: stop the fight, show what arrived, let the player take it.
 let gained=null,tierSeen=Steps?.tier(s),tierUp=-9
 const pose=act=>'<i class="heroPose '+act+'"></i>'
 // The qi drawn in at the character sheet takes the colours of the spirit root in turn.
 // Each element holds for four seconds, the last one melting into the next.
 const rootColor=()=>{
  const el=s.root?.el
  if(!el?.length||!Can)return ''
  const at=t/4,i=Math.floor(at),u=Math.max(0,(at-i)*4-3)
  const [a,b]=[i,i+1].map(n=>{const v=parseInt(Can.elements[el[n%el.length]].color.slice(1),16);return [v>>16,v>>8&255,v&255]})
  return 'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*u))+')'
 }
 let learnAt=0
 function advance(){
  if(t>learnAt&&!duel&&!test&&!editing&&!busy&&!gained&&!window.LinhLoad?.busy&&unlocked('phu')){
   learnAt=t+1
   const got=PhuLuc.learn(s)
   if(got.length){
    const b=build(),first=got.find(i=>PhuLuc.field(i)==='aid')
    if(first&&b.aid==null&&P.cost(b)<P.cap())b.aid=first
    cue('rise');save();if(tab>=0)drawPanel()
    note(got.length>1?'Lĩnh ngộ '+got.length+' loại phù mới · mỗi loại 10 lá':'Lĩnh ngộ phù '+PhuLuc.list[got[0]].name+' · tặng 10 lá')
   }
  }
  if(!Steps)return
  const now=Steps.tier(s)
  if(now>tierSeen){tierUp=t;cue('rise')}
  tierSeen=now
  if(gained||duel||test||editing||busy||window.LinhLoad?.busy||t-tierUp<.9||root.querySelector('.chapterScroll'))return
  const v=Steps.claim(s,world(),{bag:n=>P.personal?.gift(n),plan(){
   if(!P.khoi.own(6))s.khoi.co[6]={...s.khoi.co[6]||{sao:0,cap:0,manh:0},plan:1};s.khoi.part=Math.max(KhoiLoi.FORGE[0][0],s.khoi.part)}})
  if(!v)return
  dirty=true;gained=v;wave=v.wave||0;pack=0;spawn=.35;save();cue('qua3')
  const node=document.createElement('div'),g=v.gift||{}
  const gifts=[[g.ore,ore(0),'Khoáng Phàm'],[g.pills,itemIcon('pill',0),'Tụ Khí Đan'],[g.inc,itemIcon('road',5),'Nhang'],[g.paper,itemIcon('road',0),'Giấy phù'],[g.stock,charmIcon(1),'Hỏa Cầu'],
   [g.tickets,itemIcon('road',4),'Vé tham ngộ'],[g.lenh,lootArt(13,40),'Cơ Lệnh'],[g.scroll&&1,g.scroll&&Sach.icon(g.scroll),g.scroll&&'Tàn quyển '+BiTich.kids[g.scroll].name],[g.gold,itemIcon('gold',0),'Linh thạch'],
   ...(g.herbs||[]).map(([i,n])=>[n,itemIcon('herb',i),C.herbs[i]]),...(g.seeds||[]).map(([i,n])=>[n,itemIcon('seed',i),'Hạt '+C.herbs[i]])]
   .filter(x=>x[0]).map(([n,icon,name])=>'<span>'+icon+'<small>'+name+'</small><b>+'+n+'</b></span>').join('')
  node.className='stepUp'
  node.innerHTML='<div><small>Luyện Khí tầng '+v.tier+'</small><div class="stepArt">'+(slots?.html('kv-levelup')||'')+(v.pose!=null?pose(v.pose):design?.icon(...v.art,112)||'')+'</div>'+
   '<strong>'+v.name+'</strong><p>'+v.text+'</p>'+(gifts?'<div class="questGifts">'+gifts+'</div>':'')+
   (v.go?btn(v.go[0],v.go[1],true)+'<button class="later">Để sau</button>':'<em>Chạm để tiếp tục</em>')+'</div>'
  const close=()=>{clearTimeout(timer);node.remove();gained=null;hud()}
  const timer=setTimeout(close,v.go?20000:9000)
  node.onclick=e=>{
   if(v.go&&!e.target.closest('button'))return
   close()
   if(!e.target.closest('[data-r]'))e.stopPropagation()
  }
  root.append(node);hud();if(tab>=0)drawPanel()
 }
 const pillText=i=>{const n=C.gain(i,s.coreRealm||0);return Can?Can.pillText(s.root,n):n}
 function goal(){
  const now=questNow(),next=now?.next,hunt=Steps?.hunt(s)
  if(hunt&&(!next||!shows('tab16')))return ['hunt',Steps.wantsChief(s)?'Hạ yêu tinh anh để lên tầng 6':'Diệt yêu để lên Luyện Khí tầng '+(Steps.tier(s)+1)]
  const trial=Steps?.trial({s,p:world()})
  if(trial&&shows(trial.cmd)){
   if(world().pills[0]&&s.xp<100&&C.gain(0,s.coreRealm||0)>0)return ['formula:0','Dùng Tụ Khí Đan · +'+pillText(0)+' tu vi']
   if(trial.cmd!=='first'||canForge())return [trial.cmd,trial.text+stepCount(trial)]
  }
  if(next&&!shows(next.cmd))return ['tab10',world().pills[0]?'Dùng Tụ Khí Đan để lên tầng '+(Steps.tier(s)+1):'Luyện Tụ Khí Đan để lên tầng '+(Steps.tier(s)+1)]
  if(next){
   if(next.cmd==='first'&&!canForge())return ['tab21','Gom khoáng để rèn kiếm '+Math.max(...s.ore)+'/6']
   return [next.cmd,next.text+stepCount(next)]
  }
  if(!blades().length&&s.bag.length)return ['tab8','Trang bị phi kiếm đầu tiên']
  if(!s.bag.length)return ['first',canForge()?'Rèn phi kiếm đầu tiên':'Gom khoáng · '+Math.max(...s.ore)+'/6']
  const bondNext=P.bond?.goal(purse,Date.now())
  if(bondNext)return ['tab12',bondNext]
  if(canRise())return ['tab13','Đột phá '+Art.ranks[s.coreRealm+1]]
  if(s.xp<100&&world().pills[0]&&C.gain(0,s.coreRealm||0)>0)return ['tab10','Dùng Tụ Khí Đan · +'+pillText(0)+' tu vi']
  if(s.stage===5)return gate()==null?['test','Thử sức tại Thí Kiếm Đài']:['tab13',s.xp<100?'Tu vi '+s.xp+'/100 · '+Art.ranks[s.coreRealm+1]:needBoss()?'Thắng Vấn Đạo ải '+needBoss()+' để lên '+Art.ranks[s.coreRealm+1]:'Chuẩn bị '+C.names[gate()]]
  return ['tab21',P.maps[s.highestMap-1][0]+' độ sâu '+s.depth.at[s.highestMap-1]+'/'+G.open]
 }
 // Lực chiến trước lần tăng gần nhất, chờ hiện giữa màn. Chỉ tính khi người chơi vừa bấm hoặc vừa lên tầng,
 // nên thay đổi lặt vặt lúc treo máy không làm phiền.
 let powerFrom=null,powerSeen=null
 function showPower(){
  if(test||duel){powerFrom=powerSeen=null;return}
  const now=P.rating(),v=P.stats(),rank=v.realm+'/'+v.tier
  if(powerSeen&&powerSeen.rank!==rank)powerFrom??=powerSeen.now
  powerSeen={now,rank}
  if(powerFrom==null||busy||gained||!shows('tab17')||root.querySelector('.dotPha,.chapterScroll,.stepUp,.smithing'))return
  const from=powerFrom
  powerFrom=null
  if(now>from){Canh.rise(from,now,slots?.html('linh-quang-4')||'',reduced.matches);cue('equip')}
 }
 function hud(){
  if(Steps)C.hasten(...(s.path.intro!=null&&!s.coreRealm?[Steps.PACE.brew,Steps.PACE.first,Steps.PACE.sprout]:[]))
  if(duel){
   const f=duel,u=t-f.start
   const state=f.kn?(u>=40?'Nộ · ':u>=20?'II · ':'')+KyAnh.label(f,u):f.cast-u<=1?'Tụ · '+f.skill:f.plate>u?'Thiết Bích':f.regen?'Hồi Xuân':f.shield?'Khiên ×'+f.shield:u<f.weak?'Suy yếu':f.m.phase?'Cuồng hóa':'Vấn Đạo'
   // Khôi lỗi hộ vệ và Gấu Trúc đỡ thay nối tiếp nhau.
   const block=Math.round(100-(100-squad.block())*(1-(thuWar?.chan()||0)))
   syncRoad('.summit',Canh.boss({face:f.kn?'<i class="knFace" style="background-image:url('+KyAnh.prefix(f.kn.id)+'cho.webp)"></i>':faceBoss(floor),name:f.name,sub:f.kn?'Tầng '+(f.kn.bars+1)+' · '+fmt(f.kn.total)+' ST':'Ải ' +floor+' · '+f.stats.name,hp:f.m.hp,max:f.m.max,
    move:state==='Vấn Đạo'?f.skill:state,alert:state.startsWith('Tụ'),ready:f.kn?u/60:1-Math.ceil((f.cast-u)*2)/2/(f.m.phase?5:f.period),left:Math.max(0,Math.ceil(60-u))}))
   syncRoad('.duelHud',Canh.hero({hp,max:P.stats().hp,block,giap:shield()}))
   const leave=t<retreatUntil?btn('retreat','Chạm lần nữa',true):btn('retreat','Rút lui')
   if(f.kn){
    const q=f.kn,heat=q.id===2,key=q.id===1
    const n=heat?q.heat:key?q.stack:q.count%3,max=heat?100:key?10:3
    const label=heat?'Nhiệt':key?(q.sleep>u?'Ngủ':'Kiếm Ý'):q.chant>u?'Tụng kinh':q.protect>u?'Hộ thể':'Phật quang'
    const meter='<div class="hdMeter bar'+q.id+'"><span>'+label+'</span><i style="--fill:'+(100*n/max)+'%"></i><span>'+n+'/'+max+'</span></div>'
    const wait=Math.ceil(Math.max(0,(cool['cast'+f.a.treasure]||0)-t))
    const cd=f.a.treasure&&Armory.skills[f.a.treasure]?.[1]?'<span>'+relicName(f.a.treasure)+' · '+(wait?wait+'s':'Sẵn sàng')+'</span>':''
    syncRoad('.ra','<div class="hdFight">'+meter+'<div><b>'+fmt(Math.round(q.total/Math.max(.01,u)))+' DPS</b>'+cd+'</div></div>'+btn('knSpeed','×'+knSpeed)+leave)
   }else syncRoad('.ra',leave)
   return
  }
  syncRoad('.duelHud','')
  questCheck();riceDoor()
  syncRoad('.skHang2',test||!Sk?'':Sk.hang());syncRoad('.skGap',test||!Sk?'':Sk.gap());Sk?.lamMoi()
  const grown=P.thu.open()?P.thu.tick():[]
  if(grown.length){dirty=true;Vien?.doi(grown)}
  const [cmd,label]=goal()
  if(questDone&&tab<0&&!questDone.until)questDone.until=t+4
  if(questDone?.until&&t>questDone.until)questDone=null
  if(questDone&&!test){
   const all=questDone.list,one=all[all.length-1]
   syncRoad('.guide','<button class="questDone" data-r="tab16"><b>✓ '+(all.length>1?all.length+' nhiệm vụ đã xong':one.name)+'</b>'+(all.length>1?'':giftIcons(one.gift))+'</button>')
  }else syncRoad('.guide',test?'':when('tab16',btn('tab16',hIcon(41)).replace('<button','<button aria-label="Hành trình"'))+btn(cmd,'<small>Hành trình</small>'+label+(cmd==='hunt'?'':' ›')))
  showStatus()

 syncRoad('.rh',btn('tab18','<i class="portrait"></i><span>'+level().replace('tầng ','').replace('đại ','')+when('tab17','<small>Lực chiến '+fmt(P.rating())+'</small>')+'</span>')+
  swapUi(btn('preset',setName()+' ⇄')))
 // Chỉ linh thạch ở đây. Khoáng, vé, thảo xem ở Hành trang và ngay màn dùng tới chúng.
 syncRoad('.resources',btn('goldInfo',itemIcon('gold',0)+'<b>'+fmt(Math.floor(world().gold))+'</b>').replace('<button','<button aria-label="Linh thạch"')+btn('tab20','⚙').replace('<button','<button aria-label="Thiết lập"'))
 const depth='<div class="depth'+(keeper?' keeper':'')+'">'+(keeper?landIcon(7):'')+'<b>Độ sâu '+P.depth()+'</b><i><u style="width:'+(keeper?100*Math.max(0,keeper.hp/keeper.max):100*Math.min(1,s.depth.kills/RoadCore.gateKills(s.mapId,P.depth())))+'%"></u></i><em>'+(keeper?'Thủ vệ '+Math.max(0,Math.ceil(keeper.until-t))+'s':s.depth.kills+'/'+RoadCore.gateKills(s.mapId,P.depth()))+'</em></div>'
 syncRoad('.summit',test?'<b>Thí Kiếm · Giáp ải '+floor+'</b><small>'+Math.round(Object.values(damage).reduce((a,b)=>a+b,0)/Math.max(.1,60-test))+' DPS · Đủ 60 giây mới ghi vào Chiến báo</small>':!unlocked('chuong')?'':btn('tab21','<b>'+region()[0]+' ›</b>')+depth)
 // Hết túi mà còn nhang cúng được thì nút túi mang chấm đỏ: Lư hương nằm trong bảng túi.
 if(apparel){
  syncRoad('.tuiTo',apparel.rail()+(P.personal.bagCount()?'':dot(shows('tab5')&&altarCalls())))
  root.classList.toggle('coDoManh',apparel.stronger())
 }
 if(apparel)syncRoad('.gIdle',test||!shows('tab27')?'':lostCard()+apparel.idle(t))
 for(const cmd of ['tab27','tab3','tab19','tab0'])root.classList.toggle('no-'+cmd,!shows(cmd==='tab0'?'tab27':cmd))
 root.classList.toggle('dangThi',!!test)
 root.classList.toggle('canLearn',(Sach.ready()||s.sach.qua.length>0))
 const hunt=Steps?.hunt(s)
 syncRoad('.loadout',test?'<div class="rankChoice">'+Art.ranks.map((name,i)=>btn('model:'+i,name,i===realm())).join('')+'</div>':'<button class="cultivate" data-r="tab13"><canvas width="640" height="80" data-xp="'+(hunt?Math.floor(100*hunt[0]/hunt[1]):s.xp)+'" aria-hidden="true"></canvas><progress max="100" value="'+(hunt?Math.floor(100*hunt[0]/hunt[1]):s.xp)+'"></progress><b>'+(hunt?'Diệt yêu '+hunt.join('/'):'Tu vi '+s.xp+'/100')+'</b><strong>'+(hunt?'':gate()==null?'Tu luyện ›':canRise()?'Đột phá ✦':'Đột phá ›')+dot(canRise())+'</strong></button>')
 if(!test)design?.bar(el('.cultivate canvas'))
 aim()
 // Ảnh đại diện theo áo của cảnh giới đang mặc.
 for(let i=0;i<5;i++)root.classList.toggle('ao'+i,realm()===i)
 syncRoad('.ra',test?btn('abort','Dừng · '+Math.ceil(test)+'s'):when('boss',btn('boss','<i class="gate"></i><span>Vấn Đạo '+(s.bossCleared+1)+'</span>')))
 }
 // The HUD at the bottom grows on short screens. The road view slides up so it never covers the
 // hero's feet, and it keeps room for the item card so nothing jumps when one appears.
 let lift=0,ratesOpen=false
 function aim(){
  if(tab>=0)return
  const strip=el('.guide'),box=root.getBoundingClientRect?.(),top=strip?.getBoundingClientRect?.().top
  if(test||!box?.height||!Number.isFinite(top)||!top){lift=0;return}
  const room=(top-box.top-4)*640/box.height
  lift=Math.round(Math.max(0,Math.min(150,398-room)))
 }
 // Panel to return to after comparing gear: the pouch, the character sheet or the road.
 let gearFrom=-1,popAt=-9,detail=0,page=0,stockKey='',receipt=null,returnTab=-1
 const inventoryKey=()=>tab===3||tab===29?Sach.key():tab===7?[...s.ore,...world().herbs].join('/'):tab===10?[world().queue.length,world().pills.join(),world().books.join(),world().pages.join(),world().gold,world().herbs.join(),world().equipmentV1.m.join()].join('/'):tab===26?[P.cost(build()),P.cap(),s.stock[build().spell],s.stock[build().aid],build().doi.join()].join('/'): [4,11].includes(tab)?[...s.ore,s.khoi.part>>3,build().doi.join()].join('/'):tab===16&&Quest?JSON.stringify([s.quest.id,questNow()?.steps]):[s.stage,tab===16?s.kills:0,s.paper,s.ink,s.herb,s.rare,...s.stock,s.ore[2],s.tickets,s.cinnabar,...(tab===13?[world().pills.join(),world().queue.length,Math.floor(Date.now()/60000)]:[])].join('/')

 const grid=(body,n=5)=>`<div class="tiles" style="--cols:${n}">${body}</div>`
 const slot=(cmd,img,num,name,on=false,tier=0,locked=false)=>{
 const framed=tier>=0&&tier<=4&&design&&!cmd.startsWith('target:'),weapon=cmd.startsWith('view:')
 const layers=['base','rim','corners']
 if(on)layers.push(weapon?'equipped':'selected')
 if(locked)layers.push('lock')
 if(String(num).length<=3)layers.push('count')
 return `<button class="gem ${on?'chosen':''} ${framed?'waveFrame':''}" style="--tone:${colors[tier]}" data-tier="${tier}" data-r="${cmd}" title="${name}" aria-label="${name} ${num}" aria-pressed="${on}">${framed?design.frame(layers,tier):''}${img}${framed?design.overlay(tier,cmd,on&&!weapon):''}<em>${num}</em></button>`
 }
 const band=name=>'<div class="band">'+name+'</div>'
 const meter=(name,v,max,label=v)=>`<div class="stat"><span>${name==='Thần thức'?itemIcon('road',11):name==='Tu vi'?itemIcon('road',10):''}${name}</span><progress max="${max}" value="${v}"></progress><b>${label}</b></div>`
 const resonance=k=>{
  const d=P.types[k],n=blades().filter(x=>x.k===k).length
  return '<small class="resonance">'+d[5]+'<br>'+(n>=3?'✓ ':'')+'Bộ 3 · '+d[6]+'<br>'+(n>=5?'✓ ':'')+'Bộ 5 · '+d[7]+'</small>'
 }
 const line=x=>`<div class="blade" style="--tone:${colors[x.q]}">${art('swords',x.k-1,3)}<b>${Armory.swords[x.k][0]} #${x.id}</b><small>${grades[x.q]} · ${x.power}% · ${P.period(x).toFixed(2)}s · ${x.cost} thần thức</small>${resonance(x.k)}${Object.entries(x.lines).map(([i,v])=>meter(traits[i],v,P.limits[i],'+'+v+(+i===12?'':'%'))).join('')}</div>`
 const ambient=id=>design?'<canvas aria-hidden="true" width="128" height="128" class="lsAmbient" data-fx="'+id+'"></canvas>':''
 const stageArt=(image,name,desc,kind='')=>`<div class="sanctuary ${kind}"><div class="orbit"></div>${image}<strong>${name}</strong><span>${desc}</span></div>`
 const ore=j=>itemIcon('ore',j)
 const sword=(v,cmd,on)=>slot(cmd+':'+v.id,art('swords',v.k-1,3),v.power,Armory.swords[v.k][0]+' #'+v.id+(v.lock?' · Đã khóa':''),on,v.q,v.lock).replace('</button>',(on&&cmd==='view'?'<span class="tag worn">Đang dùng</span>':v.lock?'<span class="tag locked">Khóa</span>':'')+'<span class="tag grade">'+grades[v.q]+'</span></button>')
 function optionsFor(x){
  const a=build()
  return [null,...blades()].map(y=>{
   const ids=y?a.ids.map(id=>id===y.id?x.id:id):a.ids.concat(x.id)
   const next={...a,ids}
   return {y,cost:P.cost(next),score:P.rating(next)}
  }).filter(v=>v.cost<=P.cap()).sort((a,b)=>b.score-a.score)
 }
 function comparison(x){
  const choices=optionsFor(x),choice=choices.find(v=>(v.y?.id||0)===compare)||choices[0]
  const old=P.rating(),delta=choice?choice.score-old:0
  const y=choice?.y
  const row=(label,oldValue,newValue)=>'<tr><th>'+label+'</th><td>'+oldValue+'</td><td>'+newValue+'</td></tr>'
  const name=v=>Armory.swords[v.k][0]+' #'+v.id
  const table='<table class="compare"><thead><tr><th>Phi kiếm</th><th>Đang dùng</th><th>Vừa rèn</th></tr></thead><tbody>'+
   row('Tên',y?name(y):'—',name(x))+row('Phẩm',y?grades[y.q]:'—',grades[x.q])+
   row('Đòn đánh',y?y.power+'%':'—',x.power+'%')+row('Chu kỳ',y?P.period(y).toFixed(2)+'s':'—',P.period(x).toFixed(2)+'s')+row('Thần thức',y?y.cost:'—',x.cost)+
   traits.map((label,i)=>x.lines[i]||y?.lines[i]?row(label,y?.lines[i]?'+'+y.lines[i]+(i===12?'':'%'):'—',x.lines[i]?'+'+x.lines[i]+(i===12?'':'%'):'—'):'').join('')+'</tbody></table>'
  return (setName()&&band(setName()))+table+resonance(x.k)+
   (choice?(choices.length>1?grid(choices.map(v=>btn('compare:'+(v.y?.id||0),v.y?'Thay #'+v.y.id:'Đeo thêm',v===choice)).join(''),Math.min(3,choices.length)):'')+
   
   '<div class="delta">Lực chiến '+old+' → '+choice.score+' <b>'+ (delta>0?'+':'')+delta+'</b></div>'+
   btn(y?'swap:'+x.id+':'+y.id:'equip:'+x.id,(y?'Thay #'+y.id:'Trang bị')+' · '+choice.cost+'/'+P.cap()+' thần thức',true):
   band('Không đủ thần thức · Kiếm đã cất vào túi'))+
   grid(btn('keep','Giữ lại')+btn('scrap:'+x.id,'Phân giải · +'+(x.k===3?4:2)+' khoáng'),2)
 }
 const resources=()=>[...s.ore,s.paper,s.ink,s.herb,s.rare,s.inc,s.tickets,s.stock[1],s.stock[2],s.cinnabar,world().gold,...world().herbs,s.personal?.essence||0,P.personal?.bagCount()||0,...s.stock.slice(3),s.khoi.part,s.lenh]
 const reportNames=[...grades.map(g=>'Khoáng '+g),'Giấy phù','Linh mực','Thảo vụn','Dược liệu','Nhang','Vé tham ngộ','Hỏa Cầu','Liên Châu','Chu sa','Linh thạch',...C.herbs,'Tinh hoa luyện khí','Linh nang',...PhuLuc.ids.slice(2).map(i=>'Phù '+PhuLuc.list[i].name),'Linh kiện','Cơ Lệnh']
 // Batch 17. Keep the three sheets on the same action and save paths as Idle.
 let profilePage=0,resultPage=0
 const hIcon=i=>'<span aria-hidden="true" class="hIcon" style="background-position:'+i%8*100/7+'% '+Math.floor(i/8)*20+'%"></span>'
 const slots=window.LinhSlots
 const thuHinh=typeof ThuHinh==='undefined'||!slots?null:ThuHinh(slots)
 const hFx=i=>slots?.banner(i)||'<span aria-hidden="true" class="bfx f'+i+'"></span>'
 const hImage=id=>'<img alt="" src="'+(slots?.url(id)||'assets/sprites/hud17/'+id+'.webp')+'">'
 // 0–5 are the six map traits, 6 is essence, 7 is the keeper.
 const landIcon=i=>slots?.has('icon-do-sau')?'<i class="landIcon" style="background-position:'+i*100/7+'% 0"></i>':''
 // 5 lock, 6 break down, 7 retreat, 8 time, 9 weak blow, 10 lost life, 11 no shield, 13 hint, 14 sow.
 const stateIcon=i=>slots?.has('icon-state')?'<i class="stateIcon" style="background-position:'+i%8*100/7+'% '+(i>>3)*100+'%"></i>':''
 const whyIcon=v=>stateIcon(/^Rút lui/.test(v)?7:/^Hết 60/.test(v)?8:/^Hết khí huyết/.test(v)?10:/chắn đòn/.test(v)?11:13)
 // A short sheet over one tile. It lives on the root, so the panel may redraw under it.
 function tileBurst(name,target,ratio){
  if(!slots?.has(name)||!target?.getBoundingClientRect||world().low||world().quiet||reduced.matches)return
  const box=target.getBoundingClientRect(),home=root.getBoundingClientRect(),node=document.createElement('div')
  node.className='tileBurst';node.innerHTML=slots.html(name)
  Object.assign(node.style,{left:box.left-home.left+box.width/2+'px',top:box.top-home.top+box.height/2+'px',width:box.width*ratio+'px'})
  root.append(node);setTimeout(()=>node.remove(),900)
 }
 const hTabs=(cmd,labels,selected)=>'<div class="hTabs">'+labels.map((l,i)=>!l?'':btn(cmd+':'+i,hIcon(cmd==='profile'?20+i:i?41:35)+l+(i===selected?hFx(2):''),i===selected)).join('')+'</div>'
 const hActions=buttons=>'<div class="hActions">'+buttons+'</div>'
 let menuParent=-1
 // Thần thức mở từ Nhân vật, Khí vận mở từ túi: đóng lại thì về đúng chỗ đó.
 let cameFrom=null
 const spiritTabs=[8,9,11,12,3]
 const charmIcon=i=>'<i class="phuIcon" style="background-image:url('+(slots?.url('icon-phu')||'')+');background-position:'+(i-1)%5*25+'% '+(i>5?100:0)+'%"></i>'
 // Ba sổ công thức: đọc thẳng từ lò đan, bàn vẽ phù và xưởng khôi lỗi.
 const ledgers=[
  {id:'dan',cover:8,name:'Thanh Lô Đan Phương Phổ',tab:'Đan phổ',ids:[0,1,6,7,8,2,3,4,5],page(i){
   const p=world(),known=!!p.books[i],c=C.cores[i]
   return {name:C.names[i],known,icon:pillIcon(i,40),state:known?'Đã có đan phương':'Mảnh đan phương '+p.pages[i]+'/'+C.pages[i],
    text:C.xp[i]?'Mỗi viên thêm '+pillText(i)+' tu vi':'Dùng để đột phá '+Art.ranks[C.realm[i]+1],
    needs:[...C.plants[i].map(([h,n,y=10])=>[C.herbs[h]+' '+y+' năm',C.usable(p,h,y),n]),...c?[[Armory.mats[c[0]],p.equipmentV1.m[c[0]],c[1]]]:[],
     ...Object.entries(C.extra[i]||{}).map(([k,n])=>[k==='rare'?'Dược liệu quý':'Thảo vụn',C.spare(k),n]),['Linh thạch',Math.floor(p.gold),C.fee(i)]],
    go:unlocked('dan')?['formula:'+i,'Đến lò đan']:null}}},
  {id:'phu',cover:9,name:'Huyền Văn Phù Phổ',tab:'Phù phổ',ids:PhuLuc.ids,page(i){
   const v=PhuLuc.list[i],known=PhuLuc.open(s,i)
   return {name:v.name,known,icon:charmIcon(i),state:known?'Còn '+s.stock[i]+' lá':PhuLuc.where(i),text:v.text,
    needs:v.cost.map((n,k)=>[['Giấy','Chu sa','Mực'][k]+' cho 10 lá',[s.paper,s.cinnabar,s.ink][k],n]).filter(r=>r[2]),go:unlocked('phu')?['tab2','Đến bàn vẽ phù']:null}}},
  {id:'khoi',cover:10,name:'Mộc Cơ Đồ Phổ',tab:'Khôi lỗi',get ids(){return P.khoi.roster().map(m=>m.id)},page(id){
   const m=P.khoi.stats(id),parts=s.khoi.part
   return {name:m.name,known:m.own,icon:Khoi.icon(m),state:Khoi.rank(m)+(m.own?' · Cấp '+m.cap:''),
    text:KhoiLoi.roles[m.role]+' · Bộ '+KhoiLoi.sets[m.bo].name+(m.block?' · Chắn '+m.block+'%':''),
    needs:m.own?[...(m.rise?[['Linh kiện để lên cấp',parts,m.rise]]:[]),...(m.shards?[['Mảnh để lên sao',m.manh,m.shards]]:[])]:[['Bản vẽ',m.plan,1],['Linh kiện',parts,m.need[0]],['Khoáng '+grades[m.ore],s.ore[m.ore],m.need[1]]],
    go:unlocked('khoi')?['xemkhoi:'+id,'Đến xưởng khôi lỗi']:null}}}]
 const Sach=manualView(P,s,btn,{slots,band,meter,dot,ledgers,itemIcon,full:()=>shows('thamngo')})
 const Canh=canhXem({btn,fmt:v=>fmt(v),icon:i=>hIcon(i),charm:charmIcon,dot,root})
 // Lá phù đang xem trên bàn.
 let phuAt=1
 // Công pháp đang vận, dùng ở bảng Nhân vật và bảng Thần thức.
 const phapNote=a=>{const h=BiTich.heart(s,a),n=a.phap.bi.length+a.phap.chu.length;return h?'Chân ý '+BiTich.set(h.id).short:n?'Đang vận '+n+' skill':'Chưa vận skill nào'}
 function spiritPanel(a){
  const fees=P.spiritCosts(a),used=P.cost(a),limit=P.cap()
  const states=[a.ids.length+' kiếm',[a.spell,a.aid].filter(Boolean).map(i=>PhuLuc.list[i].name+' ×'+s.stock[i]).join(' · ')||'Chưa chọn',
   P.khoi.team(a).map(id=>KhoiLoi.byId[id].name).join(' · ')||'Chưa gọi',a.treasure?Armory.relics[a.treasure][0]:a.relic?'Lôi ấn':'Chưa dùng',phapNote(a)]
  const free=[!a.ids.length,!a.spell&&!a.aid,!P.khoi.team(a).length,!a.treasure&&!a.relic,a.phap.bi.length<BiTich.slots(s)]
  return Canh.spirit(spiritTabs.map((id,i)=>!shows('tab'+id)?null:{cmd:'tab'+id,icon:[24,25,26,29,23][i],name:['Phi kiếm','Phù lục','Khôi lỗi','Pháp bảo','Công pháp'][i],
   note:states[i],fee:fees[i]??a.phap.bi.length+'/'+BiTich.slots(s),empty:free[i]}),used,limit,swapUi(btn('preset',setName()+' ⇄')))
 }
 const phuNames={cong:'Phù tấn công',tro:'Phù hỗ trợ'}
 let phuKho=false
 function charmPanel(a){
  const worn=i=>a[PhuLuc.field(i)]===i,row=i=>({id:i,name:PhuLuc.list[i].name,open:PhuLuc.open(s,i),left:s.stock[i],worn:worn(i)})
  const v=PhuLuc.list[phuAt]
  const name=i=>i?PhuLuc.list[i].name:''
  return Canh.charms({rows:['cong','tro'].map(k=>({title:phuNames[k],worn:name(a[k==='tro'?'aid':'spell']),list:PhuLuc.of(k).map(row)})),
   now:{...row(phuAt),swap:name(a[PhuLuc.field(phuAt)]),text:v.text,kind:phuNames[v.slot]+' · còn '+fmt(s.stock[phuAt])+' lá',price:PhuLuc.price(phuAt),where:PhuLuc.open(s,phuAt)?'':PhuLuc.where(phuAt)},
   more:'<div class="cKho">'+[[0,'Giấy',s.paper],[1,'Mực',s.ink]].map(([i,n,k])=>'<span>'+itemIcon('road',i)+n+' <b>'+fmt(k)+'</b></span>').join('')+'<span>Chu sa <b>'+fmt(s.cinnabar)+'</b></span></div>'+
    '<div class="cChinh">'+btn('auto','Tự vẽ khi hết '+(s.auto?'✓':''),s.auto)+(s.auto?btn('reserve','Dự trữ '+s.reserve+' lá'):'')+btn('threshold','Tung khi có '+s.threshold+' quái')+btn('phukho','Chế nguyên liệu '+(phuKho?'▴':'▾'))+'</div>'+
    (phuKho?'<div class="cChe">'+btn('process:0','2 Thanh Trúc → 10 giấy')+btn('process:1','2 Huyết Linh Chi → 5 mực')+btn('process:2','2 Xích Sa → 5 chu sa')+btn('garden','Linh điền')+'<small>Chỉ dùng cây 10 năm. Quái rơi giấy và chu sa, mực từ bản đồ 5.</small></div>':'')})
 }
 const packKey=()=>s.personal?s.personal.seq+'/'+s.personal.pack.length:''
 function profile17(a){
  const v=P.stats(),num=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2})
  const labels=['Pháp lực','Thể phách','Khí huyết','Hồi phục','Bạo kích','Bạo thương','Tốc đánh','Thần thức','Tu vi','Khí vận','Lực chiến']
  const values=[num(v.atk),num(v.def),num(v.hp),num(v.regen)+'/s',num(v.crit)+'%',num(v.critDamage*100)+'%',num(v.speed*(v.flow||1)*100)+'%',P.cost(a)+'/'+P.cap(),s.xp+'/100',s.level,fmt(P.rating())]
  const stats=ids=>'<div class="hStats">'+ids.map(i=>'<div>'+hIcon(8+i)+'<span>'+labels[i]+'<strong>'+values[i]+'</strong></span></div>').join('')+'</div>'
  const slot=i=>{
   const x=s.personal?.worn[i],better=apparel?.better(i)
   return btn('gslot:'+i,(x?apparel.tile(x,i):hIcon(i))+(better?hImage('ui-12'):'')).replace('<button','<button aria-label="'+(apparel?PersonalGear.slots[i]:'Trang bị')+'"')
  }
  const tabs=hTabs('profile',['Nhân vật','Thuộc tính',shows('tab8')?'Chiến pháp':'',shows('tab3')?'Công pháp':''],profilePage)
  const title='<div class="hRealm">'+v.name+'</div>'+btn('tab17','Lực chiến '+values[10])
  const than=when('tab26',btn('tab26',hIcon(15)+'<span>Thần thức</span><progress max="'+P.cap()+'" value="'+P.cost(a)+'"></progress><b>'+P.cost(a)+'/'+P.cap()+' ›</b>').replace('class="','class="hThan '))
  let main
  if(!profilePage){
   main=title+than+'<div class="hScene" data-pending="'+packKey()+'"><div>'+[0,1,2,3].map(slot).join('')+'</div><div class="hStand">'+hFx(1)+'<canvas width="512" height="512" aria-hidden="true"></canvas></div><div>'+[4,5,6,7].map(slot).join('')+'</div></div>'+
    btn('profile:1',stats([2,0,1,9]))
  }else if(profilePage===3){
   main=title+Sach.circle()+hActions(btn('tab3','Đổi công pháp',true))
  }else{
   const line=(cmd,i,label,val)=>btn(cmd,hIcon(i)+'<span>'+label+'</span><b>'+val+' ›</b>')
   const best=blades(a)[0],team=P.khoi.team(a).map(id=>P.khoi.stats(id)),pet=team[0]
   const card=(cmd,i,label,name,note,icon='')=>'<button data-r="'+cmd+'" class="hCard'+(name?'':' empty')+'"><span class="hCardArt">'+(icon||hIcon(i))+'</span><small>'+label+'</small><strong>'+(name||'Chưa dùng')+'</strong><em>'+note+'</em></button>'
   const loadout='<div class="hCards">'+
    card('tab8',24,'Phi kiếm',best&&a.ids.length+' kiếm',best?'Có '+Armory.swords[best.k][0]:'Chọn kiếm',best?itemIcon('sword',best.k):'')+
    card('tab9',25,'Phù lục',[a.spell,a.aid].filter(Boolean).map(i=>PhuLuc.list[i].name).join(' · '),a.spell||a.aid?'Còn '+[a.spell,a.aid].filter(Boolean).map(i=>s.stock[i]).join(' · ')+' lá':'Chọn phù',a.spell||a.aid?charmIcon(a.spell||a.aid):'')+
    card('tab11',26,'Khôi lỗi',pet&&pet.name+(team.length>1?' +'+(team.length-1):''),pet?'Chắn đòn '+P.khoi.block(a)+'%':'Chọn khôi lỗi',pet?Khoi.icon(pet):'')+
    (P.bond?.item()?card('tab12',29,'Bản mệnh',Bond.label(),SoulBond.tiers[P.bond.item().lv]+' · Góp '+Math.round(P.bond.share()*100)+'%',relicArt(P.bond.b.main)):'')+
    card('tab12',29,'Pháp bảo',a.treasure?Armory.relics[a.treasure][0]:a.relic?'Lôi ấn':'',a.treasure||a.relic?P.relicCost(a)+' thần thức':'Chọn pháp bảo',a.treasure||a.relic?relicArt(a.treasure):'')+
    card('tab3',23,'Công pháp',a.phap.bi.length?a.phap.tam?BiTich.set(a.phap.tam).short:BiTich.kids[a.phap.bi[0]].name+(a.phap.bi.length>1?' +'+(a.phap.bi.length-1):''):'',a.phap.bi.length?phapNote(a):'Chọn skill',a.phap.bi.length?a.phap.tam?Sach.setCover(a.phap.tam):Sach.icon(a.phap.bi[0]):'')+
    swapUi(card('preset',39,'Bộ đang dùng',setName(),'Chạm để đổi bộ'))+'</div>'
   const i=gate(),lack=i==null?[]:[s.stage<5&&'mở bản đồ 6',s.xp<100&&'đủ 100 tu vi',needBoss()&&'thắng ải '+needBoss(),!world().pills[i]&&'1 '+C.names[i]].filter(Boolean)
   const attributes='<div class="hPower"><span>Lực chiến</span><b>'+values[10]+'</b></div>'+
    '<div class="hXp"><div><span>Tu vi · '+v.name+'</span><b>'+s.xp+' / 100</b></div><progress max="100" value="'+s.xp+'"></progress><small>'+
    (i==null?'Đã đạt cảnh giới cao nhất hiện có':lack.length?'Đột phá '+Art.ranks[s.coreRealm+1]+' còn thiếu: '+lack.join(', '):'Đủ điều kiện đột phá '+Art.ranks[s.coreRealm+1])+'</small></div>'+
    '<h4>Chiến đấu</h4>'+stats([2,0,1,7,3,6,4,5])+(apparel?'<h4>Bảy chỉ số từ trang bị</h4>'+apparel.battle():'')+'<h4>Tu luyện</h4>'+stats([9])+rootCard()
   main='<div class="hScroll">'+hFx(3)+'<strong>'+['','Thuộc tính tu luyện','Chiến pháp đấu đài'][profilePage]+'</strong>'+
    (profilePage===1?attributes+'<small class="hLife">Khí huyết '+num(hp)+' / '+num(v.hp)+'</small>':loadout)+
    hActions(profilePage===1?btn('tab13','Đột phá',true):btn('test','Thí kiếm',true))+'</div>'
  }
  return '<div class="hProfile">'+main+'</div>'+tabs
 }
 const rootCard=()=>!Trac?'':'<div class="rootCard"><h4>Linh căn</h4>'+(s.root?'<b>'+Can.title(s.root)+'</b>'+Trac.table(s.root):btn('root','Trắc linh căn',true))+'</div>'
 const awayTime=sec=>sec>=3600?Math.floor(sec/3600)+'h '+Math.floor(sec/60)%60+'p':sec>=60?Math.floor(sec/60)+'p '+sec%60+'s':sec+' giây'
 // Incense to offer, or an altar that can be raised.
 const altarCalls=()=>{
  const full=P.personal&&s.level>=P.personal.cap()&&s.qi>=P.need(),g=s.personal
  return full?!g.altarEnd&&world().gold>=(PersonalGear.altars[g.altar]?.[0]??Infinity):s.inc>=10
 }
 // Lư hương nằm ngay dưới túi: cúng để túi ra đồ tốt hơn. Chạm vào thẻ là tới màn vái.
 const altarCard=()=>btn('tab5',caveArt('rooms/khi-van/incense-burner')+'<span><b>Khí vận '+s.level+'</b><small>Có '+fmt(s.inc)+' nhang · '+(s.personal.wish<0?'chưa cầu chỉ số':'cầu '+PersonalGear.names[s.personal.wish])+'</small><progress max="'+P.need()+'" value="'+s.qi+'"></progress></span><strong>Cúng'+dot(altarCalls())+'</strong>').replace('class="','class="luCard ')
 const fortuneEta=()=>{
  if(P.personal&&s.level>=P.personal.cap()&&s.qi>=P.need())return 'Lư hương đã đầy'
  const m=s.rate?Math.ceil((P.need()-s.qi)/s.rate):0
  return m>0?Math.floor(m/1440)+' ngày '+Math.floor(m/60)%24+' giờ '+m%60+' phút':'Đang ước tính'
 }
 const altarClock=ms=>awayTime(Math.ceil(ms/1000))
 function awayReport(){
  const {minutes,n,changes,seconds=minutes*60}=receipt,herbs=15+C.herbs.length,phu=herbs+2,part=phu+PhuLuc.ids.length-2
  const picture=i=>i<5?ore(i):i<=8?itemIcon('road',i-5):i<=10?itemIcon('road',14-i):i<=12?charmIcon(i-10):i===13?kilnIcon('material',0):i===14?kilnIcon('gold',0):
   i<herbs?itemIcon('herb',i-15):i===herbs?'<i class="landIcon" style="background-position:85.71% 0"></i>':i===herbs+1?'<img alt="" src="'+(slots?.url('linh-nang')||'')+'">':
   i<part?charmIcon(PhuLuc.ids[i-phu+2]):i===part?Khoi.partIcon():Khoi.seal()
  // Từ quý nhất trở xuống. Màu nền theo tier khoáng, còn lại một màu vàng đồng.
  const precious=[part+1,herbs+1,10,4,3,8,herbs,14]
  const gift=i=>({i,img:picture(i),name:reportNames[i],n:changes[i],tone:i<5?colors[i]:'#c98a35'})
  const gains=changes.map((v,i)=>v>0?i:-1).filter(i=>i>=0),quy=precious.filter(i=>gains.includes(i)).slice(0,4)
  return Canh.away({art:slots?.url('map-0'+s.mapId)||'',place:P.maps[s.mapId-1][0],time:awayTime(seconds),seconds,limit:28800,kills:n,icons:['or-04','or-05','or-08'].map(id=>hImage(id)),
   quy:quy.map(gift),thuong:gains.filter(i=>!quy.includes(i)).map(gift),used:changes.map((v,i)=>v<0?i:-1).filter(i=>i>=0).map(gift),bags:changes[herbs+1]>0})
 }

 // Trận vừa xong đã trải băng rôn rồi thì đổi thẻ không trải lại.
 let unrolled={}
 function battle17(r){
  const total=r.damage.reduce((a,b)=>a+b,0),best=s.bossBest[r.floor]
  const rows=r.damage.map((v,i)=>({v,i})).filter(o=>o.v>0).sort((a,b)=>b.v-a.v)
  const bars=rows.slice(0,resultPage?7:4).map(({v,i})=>{
   const pct=v*100/total,label=['Kiếm','Phù','Khôi lỗi','Đòn tay','Trận ấn','Pháp bảo','Liên kết','Linh thú'][i]
   return '<div class="hBar" title="'+label+'">'+(i===7?thuIcon(13):hIcon(24+i))+'<span>'+(resultPage?label:'')+'<i><u style="width:'+pct+'%"></u></i></span><b>'+fmt(Math.round(v))+' · '+Math.round(pct)+'%</b></div>'
  }).join('')
  const record=r.win&&best.at===r.at
  const title='<strong>Ải '+r.floor+' · '+P.tower(r.floor).name+'</strong>'
  const detail='<div class="hSummary">'+hIcon(31)+r.time.toFixed(1)+'s'+hIcon(34)+r.used+hIcon(35)+r.wear+'</div>'
  if(unrolled.r!==r)unrolled={r,at:t}
  const top='<div class="hBanner cBang'+(t-unrolled.at>1.5?' xong':'')+'">'+Canh.bang(hImage(r.win?'br-03':r.reason==='retreat'&&slots?.has('br-retreat')?'br-retreat':'br-04')+(r.win?'THẮNG':r.reason==='retreat'?'ĐÃ RÚT LUI':'BẠI')+(r.reason==='retreat'?'':hFx(r.win?7:8)))+'</div><div class="hBoss">'+faceBoss(r.floor)+hImage('br-05')+'</div>'
  const history='<div>Kỷ lục · '+summary(best)+'</div>'+(r.prior?'<small>Trận trước · '+summary(r.prior)+(r.signature===r.prior.signature?' · cùng bộ':' · đã đổi bộ')+'</small>':'')
  return '<div class="hResult '+(r.win?'won':'lost')+'">'+(resultPage?'':top)+'<div class="hReport">'+title+
   (resultPage?detail+bars+history:'<div>'+(r.win||r.reason!=='retreat'?summary(r):'Boss còn '+r.hp.toFixed(1)+'%')+'</div>'+(r.why?'<div class="hWhy">'+r.why.map(v=>'<p>'+whyIcon(v)+v+'</p>').join('')+'</div>':'')+(r.first?rewardIcons(true):'')+(r.soul&&Bond?'<div class="bSoul">'+Bond.soul(r.soul.id)+'Linh phách +'+r.soul.n+' · đang có '+P.bond.b.souls[r.soul.id]+'</div>':'')+bars+
   (record?'<div class="hRecord">'+hImage('br-07')+'Kỷ lục mới'+hFx(9)+'</div>':''))+
   (P.personal?.bagCount()?btn('tab27','Linh nang · '+P.personal.bagCount()):'')+'</div>'+
   hActions(r.win?btn('fight','Thử lại')+btn('nextBoss','Boss tiếp · Ải '+(r.floor+1),true):btn('editBoss','Chỉnh bộ')+btn('fight','Tái chiến',true))+'</div>'+
   hTabs('result',['Kết quả','Thống kê'],resultPage)
 }
 const thuIcon=i=>'<i aria-hidden="true" class="thuIcon" style="background-position:'+i%4*100/3+'% '+(i>>2)*100/3+'%"></i>'
 const core={have:i=>world().equipmentV1.m[i]||0,spend(i,n){world().equipmentV1.m[i]-=n;dirty=true}}
 P.khoi.show(id=>!!slots?.has('khoi-'+String(id).padStart(2,'0')))
 const Khoi=khoiXem(P,s,{btn,band:v=>band(v),fmt:v=>fmt(v),itemIcon,ore:i=>ore(i),colors,slots,core,mat:i=>kilnIcon('material',i)})
 let puEvent='',puRise=null
 // Linh thú lấy tiền, dược liệu ở save chung. Linh thảo quý nhất được chừa lại, luôn trả bằng cây đang nhiều nhất.
 const most=(count)=>C.herbs.reduce((best,_,i)=>count(i)>count(best)?i:best,0),plainHerb=i=>C.plain(world(),i),aged=y=>i=>C.usable(world(),i,y)
 const sumHerb=count=>C.herbs.reduce((n,_,i)=>n+count(i),0)
 P.thu.link({purse:{have:()=>world().gold,pay:n=>{world().gold-=n;dirty=true}},
  herbs:{any:()=>sumHerb(plainHerb),payAny(n){for(;n>0;n--)C.take(world(),[[most(plainHerb),1]]);dirty=true},
   old:y=>sumHerb(aged(y)),payOld:y=>purse.take([most(aged(y)),1,y])}})
 const Vien=typeof thuVien==='undefined'||!thuHinh?null:thuVien(P,{btn,note,cue:v=>cue(v),save,slots,hinh:thuHinh,fmt:v=>fmt(v),itemIcon,still:()=>reduced.matches,gold:()=>world().gold,
  stock:()=>({herb:s.herb,any:sumHerb(plainHerb)}),garden:()=>visit(C.COC)})
 // Sự kiện: luật ở js/su-kien.js, màn ở js/su-kien-xem.js.
 const Luat=typeof SuKien==='undefined'?null:SuKien.attach(s,{P,world,C,now:()=>Date.now()})
 const kn=Luat&&typeof KyNhan!=='undefined'?KyNhan.attach(s,Luat):null
 const knUI=kn&&kyNhanXem(kn,btn,fmt)
 let knSpeed=1,knAuto=false
 const Sk=!Luat?null:suKienXem(P,s,{kn,knUI,luat:Luat,btn,note,cue:v=>cue(v),slots,itemIcon,root,fmt:v=>fmt(v),khoi:Khoi,apparel,still:()=>reduced.matches,
  dang:()=>tab===31,mo(){tab=31;menuParent=-1;bulk=null;panel.scrollTop=0},go:cmd=>action(cmd),luu(){dirty=true;save();hud()},sau:(f,ms)=>setTimeout(f,ms),
  anh:name=>slots?.has(name)?window.LinhLoad?.image(slots.url(name)):null,
  bang:Canh.bang,
  tao(cls,html){const node=document.createElement('div');node.className=cls;node.innerHTML=html;root.append(node);return node}})
 // Đếm việc cho sự kiện ngay tại chỗ việc đó xong, dù bấm từ màn nào.
 if(Luat){
  const nghe=(obj,name,ev,count=r=>r?1:0)=>{if(!obj?.[name])return;const old=obj[name];obj[name]=function(...a){const r=old.apply(this,a);Luat.dem(ev,count(r,a));return r}}
  nghe(P,'forge','ren');nghe(P,'craft','ve');nghe(P,'offer','cung',r=>r);nghe(P,'seek','ngo');nghe(C,'brew','luyen',r=>r||0)
  nghe(P.khoi,'draw','goi',r=>r.length);nghe(P.khoi,'level','capkhoi',r=>r||0)
  if(P.personal){nghe(P.personal,'open','nang',r=>r.length);nghe(P.personal,'openDrop','nang',r=>r.length)}
  nghe(P.thu,'no','no');nghe(P.thu,'feed','an',r=>r||0);nghe(P.thu,'phoi','phoi')
 }
 let harvested=world().harvested||0
 function skStep(dt){
  if(!Luat)return
  const n=world().harvested||0
  if(n>harvested)Luat.dem('hai',n-harvested)
  harvested=n
  if(Luat.tick(dt)&&Luat.gap()){cue('bell');note('Gặp kỳ duyên: '+Luat.gap().ten)}
 }
 // Linh điền thu Linh Cốc qua đây. Chưa mở linh thú thì chưa gieo được.
 function riceDoor(){if(Vien&&P.thu.open())bridge.rice=n=>{P.thu.data.coc+=n;save()}}
 // The six destinations share the same cultivation state as the idle shortcuts.
 let toolsOpen=false,fromRise=false
 const kilnIcon=(group,id,size=40)=>design?.icon(group,id,size)||itemIcon(group,id)
 // Ba loại đan thêm sau có tờ riêng dan-moi, chưa có file thì mượn hình sáu loại đầu.
 const pillIcon=(id,size=40)=>id>5&&slots?.has('dan-moi')?'<i class="lsIcon" aria-hidden="true" style="--s:'+size+'px;width:'+size+'px;height:'+size+'px;background:url('+slots.url('dan-moi')+') '+(id-6)*50+'% 0/300% 100% no-repeat!important"></i>':kilnIcon('pill',id%6,size)
 const caveArt=(path,cls='')=>'<img alt="" class="'+cls+'" src="assets/sprites/cave18/'+path+'.webp">'
 const caveFx=name=>'<span aria-hidden="true" class="cfx fx-'+name+'"></span>'
 // Effects sit above the panel, over the object they belong to, so that a panel
 // redrawn by fresh loot does not cut them short.
 function playCave(names,parent=root,extra=''){
  if(!names||!parent||world().low||world().quiet)return
  const effect=document.createElement('div'),place=parent===root?'':/\bpot\b/.test(parent.className)?' atPot':/station|puScene/.test(parent.className)?' atStation':''
  effect.className='caveBurst'+place+(names.startsWith('dotpha')?' onHero':'')
  effect.innerHTML=(slots?.effects(names)||names.split(' ').map(caveFx).join(''))+extra
  if(parent!==root&&parent.getBoundingClientRect&&effect.style){
   const box=parent.getBoundingClientRect(),home=root.getBoundingClientRect()
   Object.assign(effect.style,{left:box.left-home.left+'px',top:box.top-home.top+'px',width:box.width+'px',height:box.height+'px',right:'auto',bottom:'auto'})
  }
  effect.addEventListener?.('animationend',e=>{if(e.animationName!=='artTurn')e.target.remove()})
  root.append(effect)
  setTimeout(()=>effect.remove(),3400)
 }
 bridge.brewReady=()=>{if(tab===10){drawPanel();playCave('dp-open-glow',el('.pot'))}}
 function station(id){
  const art={2:'phu-luc/desk',4:'khoi-loi/workbench',5:'khi-van/incense-burner'}[id]
  return art?'<div class="station">'+caveArt('rooms/'+art)+(id===5?(slots?.html('kv-smoke')||'')+'<canvas class="shrineFolk" aria-hidden="true"></canvas>':'')+'</div>':''
 }
 const folk=window.cungBai?.({slots,rank:()=>realm(),still:()=>reduced.matches||world().quiet||world().low})
 function paintShrine(){
  const node=panel.querySelector('.shrineFolk'),c=node?.getContext?.('2d')
  if(!c||!folk)return
  const w=node.clientWidth,h=node.clientHeight,k=Math.min(2,window.devicePixelRatio||1)
  if(node.width!==Math.round(w*k)||node.height!==Math.round(h*k)){node.width=Math.round(w*k);node.height=Math.round(h*k)}
  c.setTransform(k,0,0,k,0,0);folk.paint(c,w,h,t)
 }
 const outdoorAir='<canvas class="outdoorAir" aria-hidden="true"></canvas>'
 function cavePanel(){
  const room=(action,x,y,key,name,ready=false)=>!shows(action)?'':'<div style="left:'+x+'%;top:'+y+'%">'+btn(action,(key==='linh-thu'?'<i aria-hidden="true" class="thuNha"></i>':caveArt('map/buildings/'+key))+'<strong>'+name+'</strong>'+dot(ready))+'</div>'
  return '<div class="caveMap">'+outdoorAir+
   room('tab5',50,16,'khi-van','Khí vận',s.inc>0)+
   room('garden',24,34,'linh-dien','Linh điền')+
   room('tab10',73,39,'dan-phong','Đan phòng',world().pills.some(Boolean))+
   room('tab1',26,57,'luyen-khi','Luyện khí',canForge())+
   room('tab4',74,63,'khoi-loi','Khôi lỗi')+
   room('tab2',49,80,'phu-luc','Phù lục',!!P.availableBatches(1))+
   (Vien&&P.thu.open()?room('tab30',78,82,'linh-thu','Linh Thú Viên',P.thu.ready()):'')+
   '<div class="caveLinks">'+when('test',btn('test','Thí kiếm')+btn('tab6','Chiến báo'))+(Lab&&studyOpen().length?btn('tab28','Nghiên cứu'+dot(studyOpen().some(id=>Lab.ready(s,world(),id)||Lab.free(s,id)))):'')+btn('tab20','Thiết lập')+'</div></div>'
 }
 const formulaParts=(p,i,n=1)=>{
  const c=C.cores[i]
  return [...C.plants[i].map(([h,need,y=10])=>({cmd:'seed:'+h,img:kilnIcon('herb',h),have:C.usable(p,h,y),need:need*n,name:C.herbs[h],age:y>10?y+' năm':''})),
   ...(c?[{cmd:'tab21',img:kilnIcon('material',c[0]),have:p.equipmentV1.m[c[0]],need:c[1]*n,name:Armory.mats[c[0]]}]:[]),
   ...Object.entries(C.extra[i]||{}).map(([k,need])=>({cmd:'tab21',img:itemIcon('road',k==='rare'?3:2),have:C.spare(k),need:need*n,name:k==='rare'?'Dược liệu quý':'Thảo vụn'})),
   {cmd:'goldInfo',img:kilnIcon('gold',0),have:Math.floor(p.gold),need:C.fee(i)*n,name:'Linh thạch'}]
 }
 // Số lần luyện trong mẻ sắp xếp vào lò. Bấm cộng trừ: dưới 10 đi từng một, dưới 50 đi từng năm, sau đó đi từng mười.
 let brewTimes=1
 const brewStep=(n,up)=>{const d=(up?n<10:n<=10)?1:(up?n<50:n<=50)?5:10;return up?(Math.floor(n/d)+1)*d:(Math.ceil(n/d)-1)*d}
 const brewClock=ms=>{const m=Math.round(ms/60000);return ms<60000?Math.round(ms/1000)+' giây':ms<600000?(ms/60000).toLocaleString('vi-VN',{maximumFractionDigits:1})+' phút':m<60?m+' phút':Math.floor(m/60)+' giờ'+(m%60?' '+m%60+' phút':'')}
 function alchemyPanel(){
  const p=world(),i=formulaId,tracked=p.tracked===i,known=p.books[i],top=known?C.most(p,i):0,full=p.queue.length>=3
  const n=brewTimes=Math.max(1,Math.min(brewTimes,top)),parts=formulaParts(p,i,n),lack=parts.find(q=>q.have<q.need)
  const main=!known?p.pages[i]>=C.pages[i]?btn('book:'+i,'Ghép đan phương',true):btn('boss','Tìm đan phương<small>Mảnh '+p.pages[i]+' / '+C.pages[i]+' · rơi ở Vấn Đạo</small>'):
   full?btn('mix:'+i,'Lò đầy<small>Chờ xong một mẻ</small>'):lack?btn(lack.cmd,(lack.cmd==='goldInfo'?'Thiếu ':'Tìm ')+lack.name+'<small>Còn thiếu '+fmt(lack.need-lack.have)+'</small>'):
   btn('mix:'+i+':'+n,'Luyện'+(n>1?' ×'+n:'')+'<small>'+brewClock((C.wait(p,i)+(n-1)*C.duration(i))*60000)+'</small>',true)
  const step=(up,off)=>btn('brewn:'+(up?'up':'down'),up?'+':'−').replace('<button','<button aria-label="'+(up?'Thêm':'Bớt')+'"'+(off?' disabled':''))
  const many=C.xp[i]&&top>1&&!full?'<div class="cSo">'+step(false,n<=1)+'<b>'+n+'</b>'+step(true,n>=top)+'</div>'+btn('brewn:max','Tối đa<small>'+top+'</small>',n===top):''
  const weak=C.xp[i]&&C.realm[i]<=s.coreRealm&&!C.gain(i,s.coreRealm||0)
  const use=C.xp[i]&&p.pills[i]?C.realm[i]>s.coreRealm||weak?'':btn('pill:'+i,'Dùng 1',s.xp<100):i===gate()&&p.pills[i]?btn('tab13','Đột phá',true):''
  const text='Có '+p.pills[i]+' viên · '+(!C.xp[i]?'dùng để đột phá '+Art.ranks[C.realm[i]+1]:C.realm[i]>s.coreRealm?'cần '+Art.ranks[C.realm[i]]:weak?'hết tác dụng ở '+Art.ranks[s.coreRealm]:'mỗi viên +'+pillText(i)+' tu vi')
  const tools=toolsOpen?'<div class="pillTools">'+btn('garden','Linh điền')+btn('ancient',p.unlockAncient?'Cho phép dùng cây ≥500 năm':'Giữ cây ≥500 năm',!p.unlockAncient)+btn('compost',C.scrap+' thảo vụn → 1 lục dịch')+btn('extract','3 dược liệu quý → 2 lục dịch')+btn('boss','Vấn Đạo · Tìm mảnh')+'</div>':''
  return Canh.kiln({parts,tools,main,many,
   pot:(p.queue.length?slots?.html('dp-fire')||ambient('forge-heat'):'')+caveArt('rooms/dan-phong/cauldron','vessel')+caveArt('rooms/dan-phong/lid','lid')+(p.queue.length?slots?.html('dp-steam')||'':''),
   queue:p.queue.map(q=>({id:q.id,img:pillIcon(q.id,30),name:C.names[q.id],left:1+(q.more||0),ms:q.ms||C.duration(q.id)*60000})),
   pills:[0,1,6,7,8,2,3,4,5].map(j=>({id:j,img:pillIcon(j,36),name:C.names[j].replace(' Đan',''),n:p.books[j]?p.pills[j]:p.pages[j]+'/'+C.pages[j],known:p.books[j],on:i===j,pin:p.tracked===j,ready:p.books[j]&&C.batches(p,j)>0})),
   now:{img:pillIcon(i,48),name:C.names[i],text,use,pin:btn('track:'+i,caveArt('rooms/dan-phong/pin-'+(tracked?'on':'off'),'pin18')).replace('<button','<button aria-label="'+(tracked?'Bỏ ghim':'Ghim')+'"')}})
 }
 // Bốn đường nghiên cứu và lò ghép khoáng. Luật và số: js/nghien-cuu.js
 let studyId='phu'
 const studyOpen=()=>Object.keys(Lab.list).filter(id=>unlocked(Lab.list[id].gate))
 const studyIcon=k=>({paper:0,ink:1,scrap:2,rare:3,tickets:4})[k]!=null?itemIcon('road',({paper:0,ink:1,scrap:2,rare:3,tickets:4})[k]):k==='gold'?kilnIcon('gold',0):
  k==='seed'?itemIcon('seed',0,0,'botanical'):k==='herb'?kilnIcon('herb',0):k==='part'?itemIcon('puppet-part',6):'<i class="cinnabarDot"></i>'
 function studyPanel(){
  const open=studyOpen(),p=world(),ore0=studyId==='khoang'
  if(!ore0&&!open.includes(studyId))studyId=open[0]
  // Mỗi đường nghiên cứu là một món đặt trên án thư.
  const vat={phu:()=>hIcon(25),vuon:()=>itemIcon('road',3),khoi:()=>hIcon(26),phap:()=>hIcon(23)}
  const nav='<div class="cAn">'+open.map(id=>btn('study:'+id,vat[id]()+'<b>'+Lab.list[id].tab+'</b><small>Cấp '+Lab.level(s,id)+'</small>'+dot(Lab.ready(s,p,id)||Lab.free(s,id)>0),id===studyId)).join('')+btn('study:khoang',ore(3)+'<b>Khoáng</b><small>Ghép</small>',ore0)+'</div>'
  if(ore0)return nav+'<div class="study">'+Lab.merge.map(([need,gold],q)=>'<div class="studyFuse"><span>'+ore(q)+'<b>'+need+' '+grades[q]+'</b></span><span>→</span><span>'+ore(q+1)+'<b>1 '+grades[q+1]+'</b></span><small>Đang có '+fmt(s.ore[q])+' · '+gold+' linh thạch mỗi lần</small><div>'+
   [1,10].map(n=>btn('fuse:'+q+':'+n,'Ghép ×'+n,n===1).replace('<button','<button'+(s.ore[q]<need*n||p.gold<gold*n?' disabled':''))).join('')+'</div></div>').join('')+
   '<small>Khoáng Thượng và Cực phải tự đánh ở bản đồ 5 và 6.</small></div>'
  const id=studyId,v=Lab.list[id],lv=Lab.level(s,id),left=Lab.free(s,id),full=lv>=v.max
  const pct=n=>(n*v.each).toLocaleString('vi-VN',{maximumFractionDigits:1})+'%'
  const rows=Lab.price(s,id).map(([k,n])=>{const got=Lab.have(s,p,k);return '<div class="studyCost'+(got>=n?'':' lack')+'">'+studyIcon(k)+'<span>'+Lab.names[k]+'</span><b>'+fmt(got)+' / '+fmt(n)+'</b></div>'}).join('')
  return nav+'<div class="study">'+'<b class="studyName">'+v.name+'</b>'+meter('Cấp',lv,v.max,lv+' / '+v.max)+'<p>'+v.note+'</p>'+
   (id==='vuon'?'<p>Hiện tại nhanh hơn <b>'+lv+'%</b> · bình chứa thêm <b>'+Lab.jar(s)+'</b> giọt</p>':
    '<div class="studyPicks">'+v.picks.map((name,i)=>'<div><span>'+name+'<b>+'+pct(s.study?.pick[id][i]||0)+'</b></span>'+(left?btn('studyPick:'+id+':'+i,'+'+pct(1),true):'')+'</div>').join('')+'</div>'+
    (left?'<p class="studyFree">Còn '+left+' điểm để chọn</p>':'')+(s.study&&s.study.pick[id].some(Boolean)?btn('studyClear:'+id,'Chọn lại, không mất gì'):''))+
   (full?band('Đã đạt cấp tối đa'):band('Lên cấp '+(lv+1))+rows+btn('studyUp:'+id,'Nghiên cứu',true).replace('<button','<button'+(Lab.ready(s,p,id)?'':' disabled')))+
   (id==='vuon'||id==='khoi'?'<small>Lấy từ loại đang có nhiều nhất. Cây lâu năm được giữ lại.</small>':'')+'</div>'
 }
 function risePanel(){
  const i=gate(),p=world(),v=P.stats()
  const exp=C.xp.findIndex((n,j)=>n&&C.realm[j]<=s.coreRealm&&p.pills[j])
  const needXP=s.xp<100,needMap=s.stage<5
  const target=i?Art.ranks[s.coreRealm+1]:''
  if(canRise())window.LinhLoad?.quiet?.(window.LinhDotPha?.urls(s.coreRealm+1)||[])
  // The next stage is always close; the great realm above stays as the long goal.
  const row=RoadCore.ranks[v.realm],parts=v.realm?row.length:12,next=row[v.tier+1]
  const short=next?Math.max(1,Math.ceil((v.tier+1)*100/parts)-s.xp):0
  const gateItem=i?btn('formula:'+i,pillIcon(i,48)+'<span>'+C.names[i]+'</span><b>'+p.pills[i]+'/1</b>'+caveArt('rooms/dot-pha/check-'+(p.pills[i]?'ok':'missing'),'check18'),!!p.pills[i]):''
  return '<div class="risePanel"><strong><span>'+v.name+'</span>'+(i?caveArt('rooms/dot-pha/transition-arrow')+'<span>'+target+'</span>':'')+'</strong>'+
   '<div class="riseRing" style="--fill:'+s.xp+'%;--step:'+360/parts+'deg">'+btn('formula:'+Math.max(0,exp),'<i class="portrait"></i><b>Tu vi '+s.xp+'/100</b>')+'</div>'+
   (short&&s.xp<100?'<p class="riseNext">Tầng kế: <b>'+next.name+'</b><br>còn '+short+' tu vi</p>':'')+
   (i?'<div class="riseNeeds">'+(needMap?btn('tab21','Mở bản đồ '+(s.stage+1)+'/6 ›'):'')+(needBoss()?btn('boss','Vấn Đạo ải '+s.bossCleared+'/'+needBoss()+' ›'):'')+gateItem+'</div><div class="pillButtons">'+
    (canRise()?btn('rise','Đột phá '+target,true):needMap?btn('tab21','Đi lịch luyện',true):needXP?btn('formula:'+Math.max(0,exp),exp<0?'Luyện đan tu vi':'Dùng đan tu vi',true):needBoss()&&p.pills[i]?btn('boss','Tới Vấn Đạo',true):btn('formula:'+i,'Tìm '+C.names[i],true))+'</div>':
    '<p>Đã đạt '+Art.ranks[s.coreRealm]+'</p>'+btn('tab10','Đan phòng'))+'</div>'
 }
 let relicId=typeof SoulBond!=='undefined'?P.bond?.b.main||11:build().treasure||0
 const relicArt=i=>!i?itemIcon('road',8):i===11?itemIcon('sword',9):itemIcon('relic',i)
 const relicInfo=['Giáng sét lên một mục tiêu · 1.200% công','6 kiếm khí tự tìm địch','Chặn và phản đòn trong 3 giây','Lốc hút địch trong 3 giây','Ấn giáng diện rộng, choáng 2 giây','Cắt xuyên hai lượt','Hồi 30% sinh lực khi dưới nửa máu','Tăng gấp đôi tốc phóng trong 5 giây','Tụ lực 1 giây, xuyên địch, tăng 35% sát thương nhận','8 đợt kiếm trong 4 giây','Hồi 50% khi trúng đòn chí tử','3 nhịp sét, nhịp đầu lan tới 4 địch']
 const Bond=typeof bondView==='undefined'||!P.bond?null:bondView(P,s,{btn,showcase:(...v)=>showcase(...v),exhibit:(...v)=>exhibit(...v),fmt,ore,slots,cue:v=>cue(v),
  purse,herbs:(h,y)=>C.usable(world(),h,y),herbName:h=>C.herbs[h],herb:h=>kilnIcon('herb',h),core:i=>kilnIcon('material',i),soulArt:n=>faceBoss(n),
  input:()=>panel.querySelector('.bName input')?.value,forged(){dirty=true;forgeStart=t;cue('forge')}})
 const relicName=i=>i?Armory.relics[i][0]:'Lôi ấn'
 const choice=(cmd,name,icon,on,mark='')=>'<button data-r="'+cmd+'" class="'+(on?'on':'')+'" aria-label="'+name+'" aria-pressed="'+on+'">'+icon+mark+'</button>'
 // Forge Showcase. Keep the clock independent of inventory-driven panel redraws.
 const forgeImages={}
 function forgeImage(name){
  if(!forgeImages[name]){
   const src='assets/sprites/forge/forge-'+name+'.webp'
   const img=forgeImages[name]=window.LinhLoad?.image(src)||new Image()
   if(!window.LinhLoad)img.src=src
  }
  return forgeImages[name]
 }
 let forgeStart=-Infinity,forgeView=null,forgeSelection='',forgeSince=0
 function showcase(blade,index){
  const key=(blade?'s':'r')+index
  if(key!==forgeSelection){forgeSelection=key;forgeSince=t;forgeStart=-Infinity}
  return '<canvas class="forgeArt" width="640" height="640" data-piece="'+key+'" aria-hidden="true"></canvas>'
 }
 function paintForge(){
  const node=forgeView
  if(!node?.dataset?.piece)return
  const key=node.dataset.piece,blade=key[0]==='s',index=Number(key.slice(1))
  const still=reduced.matches||world().low
  const elapsed=t-forgeSince,success=t-forgeStart
  const aura=still?6:Math.floor(elapsed*12)%24
  const shine=blade&&!still?Math.floor((elapsed%4)*20):-1
  const burst=still?24:Math.floor(success*24)
  const stamp=aura+':'+Math.min(16,shine)+':'+Math.min(24,burst)
  if(node._stamp===stamp)return
  const item=forgeImage(blade?'swords':'relics'),base=forgeImage('pedestal')
  if(!item.naturalWidth||!base.naturalWidth)return
  const ctx=node.getContext('2d')
  ctx.clearRect(0,0,640,640)
  const frame=(name,n,x,y,w)=>{
   const img=forgeImage(name)
   if(!img.naturalWidth)return
   const cell=img.naturalWidth/4
   ctx.drawImage(img,n%4*cell,Math.floor(n/4)*cell,cell,cell,x,y,w,w)
  }
  // Clip the silver sweep to the item before laying the other layers behind it.
  const y=still?0:Math.sin(aura*Math.PI/12)*7
  const side=item.naturalWidth/4
  ctx.drawImage(item,index%4*side,Math.floor(index/4)*side,side,side,62,y,516,516)
  ctx.globalCompositeOperation='source-atop'
  if(shine>=0&&shine<16)frame('shine',shine,62,y,516)
  ctx.globalCompositeOperation='destination-over'
  ctx.drawImage(base,38,362,564,282)
  frame('aura',aura,40,-6,560)
  ctx.globalCompositeOperation='source-over'
  if(burst>=0&&burst<24)frame('success',burst,0,-28,640)
  node._stamp=stamp
 }
 function exhibit(name,icon,stats,info){
  return '<section class="exhibit"><h2>'+name+'</h2><div class="showpiece"><div>'+icon+'</div><aside>'+stats.map(([n,v])=>'<span>'+n+'<b>'+v+'</b></span>').join('')+'</aside></div><div class="inscription">'+info+'</div></section>'
 }
 // The bonded relic leads the shelf. Older relics stay for whoever already owns them.
 function relicShelf(a){
  const old=i=>s.treasures[i]&&!SoulBond.relics[i]
  const list=Bond?[...SoulBond.order,0,...[1,2,3,6,7,8,9].filter(old)]:Array.from({length:12},(_,n)=>n)
  return '<div class="forgeShelf">'+list.map(n=>
   choice('selectRelic:'+n,relicName(n),relicArt(n),relicId===n,(Bond&&SoulBond.relics[n]?P.bond.b.main===n:n?a.treasure===n:a.relic)?'<em>✓</em>':'')).join('')+'</div>'
 }
 function treasurePanel(a){
  if(Bond&&SoulBond.relics[relicId]){Bond.focus(relicId);return Bond.show(t,Date.now())+relicShelf(a)}
  const i=relicId,p=world(),name=relicName(i),cost=i?Armory.relics[i][2]:2
  const owned=i?s.treasures[i]:s.relic,on=i?a.treasure===i:a.relic
  const [skill,cd]=i?Armory.skills[i]:['Thiên lôi',5]
  const material=(cmd,img,label,n,total)=>btn(cmd,img+'<span>'+label+'</span><b>'+n+'/'+total+'</b>',n>=total)
  const recipe=()=>'<div class="ingredients">'+material('tab21',ore(2),grades[2],s.ore[2],8)+
    material('seed:6',kilnIcon('herb',6),C.herbs[6]+' · 50 năm',C.usable(p,6,50),2)+
    material('boss',kilnIcon('material',7),'Yêu hạch',p.equipmentV1.m[7],1)+'</div>'
  return exhibit(name,showcase(false,i),[['Thần thức',cost],['Hồi chiêu',cd?cd+'s':'1 lần/trận'],['',on?'Đang dùng':!i?'Cơ bản':owned?'Đã có':'Chưa có']],'<strong>'+skill+'</strong> · '+relicInfo[i])+
   relicShelf(a)+
   (owned?i&&P.bond&&!P.bond.open()?'<small>Phong ấn tới khi Kết Đan</small>':btn(i?'treasure:'+i:'relic',on?'Tháo':'Xuất chiến',true):tab===12?btn('tab7','Đến lò luyện',true):recipe()+btn('relic','Luyện chế',true))
 }
 function swordPanel(){
  const d=P.types[k],n=blades().filter(x=>x.k===k).length
  const icon=showcase(true,k-1)
  const info='<strong>'+d[5]+'</strong><br>'+(n>=3?'✓ ':'')+'3 kiếm · '+d[6]+'<br>'+(n>=5?'✓ ':'')+'5 kiếm · '+d[7]
  return exhibit(Armory.swords[k][0],icon,[['Sát thương',P.scale(k,q)+'%'],['Chu kỳ',d[1]+'s'],['Thần thức',d[2]]],info)+
   '<div class="forgeShelf blades">'+P.types.slice(1).map((v,i)=>choice('base:'+(i+1),Armory.swords[i+1][0],art('swords',i,3),k===i+1,s.stage<v[3]?'<em>Ải '+v[3]+'</em>':'')).join('')+'</div>'+
   grid(grades.map((g,j)=>slot('ore:'+j,ore(j),s.ore[j],g,q===j,j)).join(''))+
   '<div class="mainAct">'+btn('forge',forgeLabel(),s.stage>=d[3])+'</div>'+btn('tab8','Túi kiếm · '+s.bag.length+'/120')+
   '<details><summary>'+grades[q]+' · '+(1+Math.floor(q/2))+' dòng thuộc tính</summary><small>Thường 75% · Mạnh 22% · Cực 3%</small>'+
   btn('recycle','Tự phân giải · '+(s.recycle?'Bật':'Tắt'),!!s.recycle)+'<small>Chỉ phân giải kiếm Phàm vừa rèn yếu hơn khi đã hết chỗ đeo và đã có kiếm cùng loại.</small></details>'
 }
 const forgeLabel=()=>s.stage<P.types[k][3]?'Mở sau ải '+P.types[k][3]:'Rèn · '+s.ore[q]+'/'+P.types[k][4]+' khoáng '+grades[q]
 let bulk=null,bagTab=0,bagPick=[0],bagSort=0,bagKind=0
 const matBook=[0,1,2,3,4,7,8,9,10,11]
 const matUse=[['tab2','Vẽ phù'],['tab2','Vẽ phù'],['tab10','Đan phòng'],['tab10','Đan phòng'],['timsach','Tham ngộ']]
 function itemCard(kind){
  const id=kind?matBook[detail]:herbStart+bagPick[0],[name,use,source]=lootBook[id]
  const herb=bagPick[0],have=kind?[s.paper,s.ink,s.herb,s.rare,s.tickets,...s.ore][detail]:world().herbs[herb]
  const [cmd,label]=kind?matUse[detail]||['useOre:'+(detail-5),'Rèn kiếm']:['seed:'+herb,stateIcon(14)+'Gieo tại Linh điền']
  const wanted=!kind&&C.plants[world().tracked]?.some(r=>r[0]===herb)
  return '<div class="itemCard">'+lootArt(id,58)+'<div><strong>'+name+'</strong><span>Đang có <b data-count>'+have+'</b>'+(kind?'':' · Hạt '+world().seeds[herb])+'</span></div>'+
   '<p>'+(kind?use:'Dùng luyện '+use)+(wanted?' Đang cần cho '+C.names[world().tracked]+'.':'')+'</p><p class="from">'+source+'</p>'+btn(cmd,label,true)+'</div>'
 }
 const eligible=()=>s.bag.filter(x=>P.salvageable(x)&&x.q===bulk.q&&(!bulk.k||x.k===bulk.k))
 const fastActions=()=>grid(btn('quickEquip','Đeo nhanh',true)+btn('massStart',stateIcon(6)+'Phân giải nhanh'),2)
 function bulkPanel(){
  const list=eligible(),picked=list.filter(x=>!bulk.skip.has(x.id))
  const sum=picked.reduce((n,x)=>n+P.refundFor(x),0)
  const controls=grid(grades.map((g,i)=>btn('massGrade:'+i,g,bulk.q===i)).join(''))+
   grid(btn('massKind:0','Tất cả',!bulk.k)+P.types.slice(1).map((_,i)=>choice('massKind:'+(i+1),Armory.swords[i+1][0],art('swords',i,3),bulk.k===i+1)).join(''),5)
  return '<section class="bulk">'+band('Phân giải nhanh')+controls+
   '<small>Đã loại kiếm khóa và kiếm đang dùng.</small>'+
   btn('massCancel','Quay lại')+(picked.length?btn('massConfirm','Phân giải '+picked.length+' kiếm · +'+sum+' khoáng '+grades[bulk.q],true):'')+
   (list.length?grid(list.map(x=>choice('massPick:'+x.id,Armory.swords[x.k][0]+' #'+x.id,art('swords',x.k-1,3)+'<small>'+(bulk.skip.has(x.id)?'':'✓ ')+'#'+x.id+'</small>',!bulk.skip.has(x.id))).join('')):'<small>Không có kiếm phù hợp</small>')+'</section>'
 }
 function drawPanel(){
 forgeView=null
 if(![1,7,12,14].includes(tab)){forgeSelection="";forgeStart=-Infinity}
 root.classList.toggle('managing',tab>=0);Canh.dress(tab)
 const opening=panel.hidden&&tab>=0
 panel.hidden=tab<0;root.classList.toggle('prayer',tab===5)
 // scrollTop is ignored while hidden, so the last panel's place would carry over.
 if(opening)panel.scrollTop=0
 names.forEach((_,j)=>root.classList.toggle('menu'+j,tab===j))
 root.querySelectorAll?.('.audioSettings .music').forEach(b=>root.append(b))
 if(tab<0)return
 stockKey=inventoryKey()
 if(tab===3&&Sach.nav()){
  const scroll=panel.querySelector('.puBody')?.scrollTop||0
  panel.innerHTML='<header>'+btn('close','×').replace('<button','<button aria-label="Đóng"')+'<b>'+Sach.title()+'</b></header><div class="puBody">'+Sach.manual()+'</div>'+Sach.nav()
  const pane=panel.querySelector('.puBody')
  if(pane&&scroll)pane.scrollTop=scroll
  return
 }
 if(tab===4||tab===11){
  const scroll=panel.querySelector('.puBody')?.scrollTop||0
  panel.innerHTML=Khoi.panel()
  const pane=panel.querySelector('.puBody')
  if(pane&&scroll)pane.scrollTop=scroll
  const bench={repair:'kl-repair',forge:'kl-assemble kl-awaken-eyes'}[puEvent],painted=bench&&slots?.effects(bench)
  if(bench&&(painted||tab===4))playCave(bench,el('.puScene')||root)
  if(puEvent==='summon'){
   const target=panel.querySelector('.puCards')
   for(const layer of ['back','front'])design?.burst('pu-summon-'+layer,target,192)
  }else if(puEvent){
   const model=panel.querySelector('.puModel')
   const lift=puEvent==='upgrade'&&slots?.html('kl-upgrade')
   if(lift)model?.insertAdjacentHTML?.('beforeend',lift)
   else if(!painted)design?.burst('pu-fx-'+puEvent,model,puEvent==='upgrade'?250:155)
   if(puEvent==='upgrade'&&puRise){
    const now=P.khoi.stats(Khoi.view.id),turned=now.form>puRise.form
    panel.querySelector('.puScene')?.insertAdjacentHTML?.('beforeend','<div class="puUp"><b>'+(turned?now.name+' hóa hình':now.sao>puRise.sao?puRise.sao+' → '+now.sao+' sao':'Cấp '+puRise.cap+' → '+now.cap)+'</b><span>Đòn đánh '+Khoi.hit(puRise.atk)+' → '+Khoi.hit(now.atk)+'</span></div>')
    model?.classList?.add?.('leveled')
   }
   if(model?.animate&&!reduced.matches){
    const y=(puEvent==='repair'?6:7)*100/7+'%'
    model.animate([{backgroundPosition:'0% '+y},{backgroundPosition:'114.285714% '+y}],{duration:667,easing:'steps(8)'})
   }
  }
  puEvent=''
  return
 }
 if(tab===30&&Vien)return Vien.draw(panel)
 if(tab===31&&Sk)return Sk.draw(panel)
 let a=build(),content='',x=s.bag.find(v=>v.id===selected)||s.bag[0]
 const mats=[['Giấy phù',s.paper,itemIcon('road',0)],['Linh mực',s.ink,itemIcon('road',1)],['Thảo vụn',s.herb,itemIcon('road',2)],['Dược liệu quý',s.rare,itemIcon('road',3)],['Vé tham ngộ',s.tickets,itemIcon('road',4)],...grades.map((g,j)=>['Khoáng '+g,s.ore[j],ore(j),j])]
 if(tab===0){
  const order=[(x,y)=>0,(x,y)=>y.q-x.q||y.power-x.power,(x,y)=>y.power-x.power][bagSort]
  const list=s.bag.filter(v=>!bagKind||v.k===bagKind).sort(order)
  content='<div class="bagTabs">'+[[0,'Linh thảo'],[1,'Tài vật'],[2,'Phi kiếm'],...(shows('thamngo')?[[4,'Công pháp']]:[])].map(([j,n])=>btn('bag:'+j,n+(j===2?' <small>'+s.bag.length+'/120</small>':''),bagTab===j)).join('')+'</div>'+
  [()=>grid(C.herbs.map((name,j)=>slot('item:'+j,itemIcon('herb',j),world().herbs[j],name,bagPick[0]===j)).join(''),4)+itemCard(0),
   ()=>grid(mats.map(([name,v,img,g],j)=>slot('info:'+j,img,v,name,detail===j,g)).join(''),4)+itemCard(1),
   ()=>s.bag.length?fastActions()+'<div class="bagFilter">'+choice('bagKind:0','Tất cả','Tất cả',!bagKind)+P.types.slice(1).map((_,j)=>choice('bagKind:'+(j+1),Armory.swords[j+1][0],art('swords',j,3),bagKind===j+1)).join('')+'</div>'+
    btn('bagSort','Sắp xếp · '+['Mới nhất','Phẩm cao trước','Sát thương cao trước'][bagSort])+
    (list.length?grid(list.map(v=>sword(v,'view',a.ids.includes(v.id))).join(''),4):'<small>Chưa có loại kiếm này</small>'):btn('tab1',itemIcon('path',0)+'Rèn thanh đầu tiên'),
   ()=>'',
   ()=>Sach.bag()][bagTab]()
 }
 if(tab===0&&bulk)content=bulkPanel()
 if(tab===1)content=swordPanel()
 if(tab===2||tab===9)content=charmPanel(a)
 if(tab===10)content=alchemyPanel()
 if(tab===13)content=risePanel()
 if(tab===8&&bulk)content='<div class="rack">'+bulkPanel()+'</div>'
 if(tab===8&&!bulk){
 const pages=Math.max(1,Math.ceil(s.bag.length/10))
 page=Math.min(page,pages-1)
 const worn=blades(),inUse=x&&a.ids.includes(x.id),y=worn.find(v=>v.id===compare)||worn[0]
 const carousel=worn.map((v,n)=>`<button class="flying" style="--phase:${-10*n/worn.length}s" data-r="view:${v.id}" aria-label="Phi kiếm ${v.id}">${art('swords',v.k-1,3)}</button>`).join('')
 content='<div class="formation"><div class="adept cDung"></div>'+carousel+'<small>'+(worn.length?'Kéo kiếm xuống túi để tháo':'Kéo kiếm vào trận')+'</small></div>'+
 '<div class="rack">'+(x?fastActions()+line(x)+btn('equip:'+x.id,inUse?'Tháo':'Trang bị',true)+btn('lock:'+x.id,stateIcon(5)+(x.lock?'Mở khóa':'Khóa'))+
 '<div class="scrapRow"><span>'+(x.lock?'Kiếm đang khóa':P.salvageable(x)?'Phá kiếm lấy lại '+P.refundFor(x)+' khoáng '+grades[x.q]:'Kiếm đang dùng, tháo ra trước')+'</span>'+(P.salvageable(x)?btn('scrap:'+x.id,'Phân giải'):'')+'</div>'+
 (!inUse&&y?'<details '+(compare?'open':'')+'><summary>Đổi với kiếm đang dùng</summary>'+grid(worn.map(v=>sword(v,'compare',v===y)).join(''))+line(y)+btn('swap:'+x.id+':'+y.id,'Thay #'+y.id,true)+'</details>':''):'')+
 band('Túi kiếm · '+s.bag.length+'/120')+(x?'<div class="bagScroll">'+grid(s.bag.slice(page*10,page*10+10).map(v=>sword(v,'view',a.ids.includes(v.id)).replace('class="gem','class="gem '+(v.id===x.id?'inspect ':''))).join(''))+(pages>1?btn('page:'+((page+pages-1)%pages),'‹')+' '+(page+1)+' / '+pages+' '+btn('page:'+((page+1)%pages),'›'):'')+'</div>':btn('tab1','Rèn thanh đầu tiên',true))+'</div>'
 }
 if(tab===12||tab===7)content=treasurePanel(a)
 if(tab===3)content=Sach.manual()
 if(tab===29)content=Sach.reader()
 if(tab===5){
 content='<h3>Cơ Duyên '+s.level+' · '+Math.min(s.qi,P.need())+' / '+P.need()+'</h3><progress max="'+P.need()+'" value="'+s.qi+'"></progress><p>'+fortuneEta()+' · '+s.inc+' nhang</p>'+'<div class="offer">'+btn('bow:0','Cúng hết · '+s.inc+' nhang',true)+btn('bow:1','Vái')+btn('bow:10','×10')+'</div>'+btn('rates','Tỷ lệ rơi ▾')+'<div id="odds" '+(ratesOpen?'':'hidden')+'>'+(typeof chances==='undefined'?'':chances('Khoáng',grades.map((name,j)=>({name,color:colors[j],now:P.rates()[j],next:P.rates(s.level+1)[j]})).reverse(),s.level))+'<small>Rơi khoáng · '+([2,5].includes(s.mapId)?'quái 15% · tinh anh 75%':'quái 12% · tinh anh 60%')+'</small>'+(apparel?'<div class="gearOdds" data-level="'+s.level+'">'+apparel.odds()+'</div>':'')+'</div>'
 }
 if(tab===5&&apparel)content+='<div class="gAltars">'+apparel.altar(Date.now(),altarClock)+'</div><div class="gWish">'+apparel.wish()+'</div>'
 if(tab===25&&apparel)content=apparel.show()
 if(tab===27&&apparel)content=apparel.bags(t,shows('tab5')?altarCard():'')
 if(tab===14&&x)content='<div class="forgeResult">'+showcase(true,x.k-1)+'</div>'+comparison(x)
 if(tab===15&&receipt)content=awayReport()
 if(tab===16&&Quest)content=questPanel()
 else if(tab===16){
  const [cmd,label]=goal()
  content=band('Mục tiêu tiếp theo')+btn(cmd==='tab16'?'close':cmd,label,true)+
   [['Rèn phi kiếm',s.bag.length>0,'tab1'],['Trang bị phi kiếm',blades().length>0,'tab8'],['Mở Hắc Thiết Sơn',s.stage>0,'tab21'],['Luyện Tụ Khí Đan',s.up||s.xp>0,'tab10'],['Mở Trúc Cơ Bí Cảnh',s.stage===5,'tab21'],['Đột phá Trúc Cơ',s.up,'tab13'],['Đột phá Kết Đan',s.coreRealm>=2,'tab13'],['Đột phá Nguyên Anh',s.coreRealm>=3,'tab13']].map(([name,done,id])=>'<div class="task">'+btn(id,(done?'✓ ':'○ ')+name)+'</div>').join('')+
   '<small>Diệt yêu tự động để tích khoáng. Mỗi thanh Thanh Trúc Kiếm cần 6 khoáng cùng phẩm.</small>'
 }
 if(tab===17)content=band([setName(),'Lực chiến '+fmt(P.rating())].filter(Boolean).join(' · '))+
  '<p>Điểm ước tính từ đòn thường, phi kiếm, công pháp, phù, khôi lỗi, pháp bảo và tu vi. Sát thương thực tế còn tùy mục tiêu và số phù còn lại.</p>'+
  meter('Thần thức',P.cost(a),P.cap(),P.cost(a)+'/'+P.cap())+btn('test','Thí kiếm 60 giây',true)+btn('tab6','Chiến báo')
 if(tab===6)content=(partial?'<div class="partial">'+band('Lượt vừa dừng · '+partial.secs+' giây')+'<h3>'+fmt(partial.dps)+' DPS'+(s.records[0]?' <small>Lần ghi gần nhất '+fmt(s.records[0].dps)+' DPS ('+(partial.dps>=s.records[0].dps?'+':'−')+Math.abs(Math.round(100*partial.dps/Math.max(1,s.records[0].dps)-100))+'%)</small>':'')+'</h3>'+
  Object.entries(partial.damage).sort((x,y)=>y[1]-x[1]).map(([n,v])=>meter(n,v,Math.max(1,...Object.values(partial.damage)),fmt(v))).join('')+
  '<small>Chưa đủ 60 giây nên lượt này không ghi vào Chiến báo.</small>'+btn('test','Thử lại đủ 60 giây',true)+'</div>'+(s.records.length?band('Đã ghi'):''):'')+(s.records.map(r=>'<h3>'+r.dps+' DPS · '+(P.oneSet?r.name.replace(/^Bộ [12] · /,''):r.name)+'</h3>'+Object.entries(r.damage).map(([n,v])=>meter(n,v,Math.max(1,...Object.values(r.damage)))).join('')).join('')||(partial?'':'Thí kiếm đủ 60 giây để ghi nhận kết quả.'))
 if(tab===18)content=profile17(a)
 if(tab===28&&Lab)content=studyPanel()
 if(tab===26)content=spiritPanel(a)
 if(tab===19)content=cavePanel()
 if(tab===21){
  const m=region(),stats=s.farmStats[s.mapId]
  const highlights=[[0,herbStart+1],[7,8,herbStart+3],[coreLoot,12,herbStart+5],[coreLoot+1,2,herbStart+7],[coreLoot+2,1,10],[coreLoot+3,3,11]]
  const land=i=>RoadCore.lands[i].name+(landStat(i+1)||'')
  content=Canh.lands(P.maps.map(([name],i)=>{
   const open=i<s.highestMap,next=i===s.highestMap
   return {name,cmd:'map:'+(i+1),here:s.mapId===i+1,art:slots?.has('map-0'+(i+1))?slots.url('map-0'+(i+1)):'',loot:highlights[i].map(lootButton).join(''),
    note:open?landIcon(i)+RoadCore.lands[i].name+' · Độ sâu '+s.depth.at[i]:landIcon(i)+RoadCore.lands[i].name,
    shut:open?'':next?P.maps[i-1][0]+' độ sâu '+Math.min(G.open,s.depth.best[i-1])+'/'+G.open:'Mở '+P.maps[i-1][0]+' trước'}
  }))+'<p class="landNote">'+land(s.mapId-1)+'</p>'+
   band('Vật phẩm · '+m[0])+'<div class="farmDrops">'+availableLoot(s.mapId).map(lootButton).join('')+'</div>'+
   (stats?band('Mỗi giờ'+(s.kpm?' · '+Math.round(s.kpm)+' quái/phút':''))+'<div class="farmRate">'+[...stats.ore.map((n,j)=>[n,ore(j),grades[j]]),[stats.herb,itemIcon('road',2),'Thảo vụn'],[stats.rare,itemIcon('road',3),'Dược liệu quý']].filter(v=>v[0]).map(([n,img,name])=>'<span title="'+name+'">'+img+'<b>+'+fmt(n)+'</b></span>').join('')+(stats.used?'<span class="spent">'+itemIcon('road',6)+'<b>−'+fmt(stats.used)+' phù</b></span>':'')+'</div>':'<small>Farm 20 giây để đo sản lượng</small>')
 }
 if(tab===24)content=lootDetails(inspectItem)
 if(tab===22){
  const info=P.tower(floor),claimed=floor<=s.rewardClaimed
  const arrow=(n,label,icon)=>n>0&&n<=s.bossCleared+1?'<button aria-label="'+label+'" data-r="floor:'+n+'">'+icon+'</button>':'<span></span>'
  content='<div class="vdScene">'+arrow(floor-1,'Boss trước','‹')+
   '<div>'+faceBoss(floor)+'<strong>Ải '+floor+' · '+info.name+'</strong><small>'+info.stats.name+(info.stats.realm>P.stats().realm?' · Trên một đại cảnh giới'+(info.brunt>1?' · Đòn đau ×'+String(info.brunt).replace('.',','):''):'')+'</small></div>'+arrow(floor+1,'Boss tiếp theo','›')+'</div>'+
   rewardIcons(claimed)+(Bond&&P.bond.open()&&SoulBond.dropAt(floor)?'<div class="bSoul">'+Bond.soul(SoulBond.dropAt(floor))+'Linh phách ×'+(floor>20?3:1)+' mỗi lần thắng</div>':'')+(C.names[world().tracked]&&!world().books[world().tracked]&&world().pages[world().tracked]<C.pages[world().tracked]?btn('loot:'+pageLoot,itemIcon('page',world().tracked%6)+' ★ '+C.names[world().tracked]+' · '+world().pages[world().tracked]+'/'+C.pages[world().tracked]):'')+'<div class="vdActions">'+btn('editBoss',dock(4)).replace('<button','<button aria-label="Chỉnh bộ đang dùng" title="Chỉnh bộ đang dùng"')+
   btn('fight',claimed?'Đánh lại':'Khiêu chiến',true)+'</div>'
 }
 if(tab===23&&report)content=battle17(report)
 if(tab===20)content=band('Âm thanh')+'<div class="audioSettings"></div>'+band('Bản lưu')+grid(btn('export','Xuất tệp')+btn('import','Nhập tệp'),2)+'<small>Gồm toàn bộ tiến độ. Dùng để chuyển máy.</small>'+band('Khác')+(window.LinhMoDau?btn('prologue','Xem lại trận mở đầu'):'')+(Trac&&!s.root?btn('root','Trắc linh căn'):'')+
  (blocked?'<p class="unsaved">Đang chơi tạm vì bản lưu lỗi, tiến độ lúc này không được lưu</p>':'')+
  (wiping?'<p class="unsaved">Xoá hết tiến độ trên máy này và chơi lại từ đầu?</p>'+btn('wipe:0','Giữ lại')+btn('wipe:2','Xoá và chơi lại',true):btn('wipe:1','Chơi lại từ đầu'))
 if(tab===1||tab===7)content='<nav class="bench forgeTabs">'+btn('tab1','Rèn kiếm',tab===1)+btn('tab7','Luyện bảo',tab===7)+'</nav>'+content
 if([15,18,23].includes(tab)){
  panel.innerHTML='<div class="h17">'+btn('close','×').replace('<button','<button aria-label="Đóng"')+content+'</div>'
  return
 }
 const shelf=tab===10?panel.querySelector('.cDan')?.scrollLeft||0:0
 panel.innerHTML='<header>'+btn('close','×').replace('<button','<button aria-label="Đóng"')+'<b>'+(names[tab]||(tab===7?'Pháp bảo':'Chiến báo'))+'</b>'+([3,...rooms,13,19,22,23,24,25,26,27,29].includes(tab)?'':'　'+P.cost(a)+' / '+P.cap()+' thần thức')+'</header>'+(tab===5||tab===13?outdoorAir:'')+station(tab)+content
 if(tab===10){
  // Vẽ lại bảng vẫn giữ chỗ đang cuộn, và viên đang chọn luôn nằm trong tầm nhìn.
  const row=panel.querySelector('.cDan'),on=row?.querySelector?.('.on')
  if(on)row.scrollLeft=Math.min(on.offsetLeft-12,Math.max(shelf,on.offsetLeft+on.offsetWidth+12-row.clientWidth))
 }
 if([1,7,12,14].includes(tab))forgeView=panel.querySelector('.forgeArt')
 if(design&&(tab===3||tab===4)){
  const parent=Array.from(panel.querySelectorAll('.stat')).find(n=>n.firstChild.textContent==='Bảo đảm')
  if(parent){
   const meter=document.createElement('canvas')
   meter.width=300;meter.height=20;meter.className='lsMeter'
   const update=()=>design.hp(meter.getContext('2d'),'pity',0,0,300,20,s.pity[tab-3]/50)
   if(update()){
    meter.setAttribute('aria-label','Bảo đảm '+s.pity[tab-3]+' / 50');parent.querySelector('progress').replaceWith(meter)
   }
  }
 }
 if(tab===20)root.querySelectorAll?.('button.music').forEach(b=>el('.audioSettings').append(b))
 }
 function reset(){guard=0;sample=resources();motion?.reset();pendingMove=null;body.clear();pack=0;keeper=null;squad.reset();startKills=s.kills;mobs=[];shots=[];fx=[];cool={};bondWar?.reset();artWar?.reset();bo?.reset();thuWar?.reset();Luc?.reset();hp=P.stats().hp;spawn=0;begin=t;spent=0;earned=0}
 function visit(where){
 const returnTo=[0,19,10,7,2,30].includes(tab)?tab:-1
 busy=true;root.hidden=true;tab=-1
 bridge.leaveVisit=function leave(){
  if(bridge.leaveVisit!==leave)return
  delete bridge.leaveVisit
  bridge.home();busy=false;root.hidden=false;tab=returnTo;drawPanel();hud()
 }
 bridge.visit(where)
 }
 function boss(){
 if(window.LinhLoad?.busy)return
 if(floor>s.bossCleared+1)return
 if(vd.prepare(P.tower(floor).index,introduce))return
 introduce()
 }
 // The road waits behind the introduction; the duel and its clock begin when it ends.
 function introduce(){
 const enter=()=>{startDuel();hud();drawPanel()}
 if(!window.LinhGioiThieu)return enter()
 if(busy||duel)return
 busy=true
 window.LinhGioiThieu.play({foe:P.tower(floor),floor,mine:P.stats()},()=>{busy=false;enter()},vd)
 }
 function startKN(auto){
  if(!kn?.open()||duel||busy||editing||test||blocked||tab!==31)return
  const v=kn.current(),id=v.id
  if(v.used>=3)return
  const files=KyAnh.files(id)
  if(files.length!==7)return note('Thiếu hình Kỳ Nhân')
  if(window.LinhLoad.ensure?.(KyNhan.names[id],files,()=>{if(kn.current()===v&&v.id===id)startKN(auto)}))return
  const q=kn.reserve()
  if(!q)return note('Kiểm tra ngày trên thiết bị')
  if(!save()){v.used--;return note('Chưa lưu được lượt')}
  knAuto=auto
  startDuel(q);hud();drawPanel()
 }
 function startDuel(q=null){
 tab=-1
 if(duel||!q&&floor>s.bossCleared+1)return
 const a=JSON.parse(JSON.stringify(build())),info=q?{stats:q.base,max:q.base.hp*30,name:KyNhan.names[q.id],kind:'kn',lord:0,power:1,period:60}:P.tower(floor),{lord,max}=info
 save();reset()
 const m={stats:info.stats,boss:true,lord,x:382,y:345,born:t,hp:max,max,elite:true,type:3}
 mobs.push(m)
 duel={a,m,kn:q,...info,start:t,used:0,taken:[0,0],damage:Array(8).fill(0),strike:2.2,cast:4,shield:info.kind==='shield'?8:0,
  weak:0,plate:0,regen:0,events:[],casts:0,flashes:{},release:-Infinity,load:0,loadAt:0,reel:-9}
 root.classList.toggle('dueling',true);cue('boom')
 }
 // Say what ended the fight and what to change, using numbers from this fight only.
 function defeat(f,reason,left){
  const u=Math.min(60,t-f.start),boss=100*f.m.hp/f.m.max,out=[]
  if(reason==='retreat')return ['Rút lui ở giây '+Math.floor(u)+', khí huyết còn '+Math.round(left*100)+'%.']
  if(reason==='timeout')return ['Hết 60 giây mà boss còn '+boss.toFixed(1)+'% máu. Cần khoảng '+Math.ceil(100*boss/Math.max(1,100-boss))+'% sát thương nữa.',f.skill+': '+f.hint+'.']
  const total=f.taken[0]+f.taken[1]
  out.push('Hết khí huyết ở giây '+Math.floor(u)+'.'+(total?' '+Math.round(100*f.taken[1]/total)+'% sát thương nhận vào là từ chiêu '+f.skill+'.':''))
  out.push(f.hint+'.')
  if(!P.khoi.block(f.a))out.push('Chưa có khôi lỗi Hộ vệ. Mộc Tích, Cương Giáp hoặc Kim Sư sẽ đỡ bớt sát thương.')
  else if(!squad.block())out.push('Khôi lỗi Hộ vệ đã gãy giữa trận. Nâng cấp hoặc nâng sao để chúng trụ lâu hơn.')
  if(shows('thamngo')&&f.a.phap.bi.length<BiTich.slots(s))out.push('Còn '+(BiTich.slots(s)-f.a.phap.bi.length)+' ô công pháp trống.')
  return out
 }
 function finishDuel(f,win,reason){
  if(!f||duel!==f)return
  if(f.kn){
   const again=knAuto&&reason!=='retreat'&&f.kn.owner.used<3&&f.kn.owner.day===KhoiLoi.dayOf(Date.now())
   kn.finish(f.kn,Math.min(60,t-f.start),reason)
   dirty=true;retreatUntil=0;duel=null;root.classList.toggle('dueling',false)
   reset();knUI.page(0);Sk.act('kn');const ok=save();hud();drawPanel()
   if(ok&&again)startKN(true)
   return
  }
  const {a,m}=f,why=win||!reason?null:defeat(f,reason,hp/P.stats().hp)
  if(reason!=='retreat')Luat?.dem('dau')
  retreatUntil=0;duel=null;root.classList.toggle('dueling',false);cue(win?'victory':'defeat')
  design?.burst(win?'ui-win':'ui-loss',root,175)
  const wear=squad.units.filter(u=>u.broken).length
  P.offline(Date.now())
  if(a.doi.length&&reason!=='retreat')deed('bosskhoi')
  if(win){
   deed('boss');if(f.used)deed('bossphu')
   if(a.ids.length>1)deed('boss2');if(a.ids.length>3)deed('boss4');if(a.ids.length>5)deed('boss6')
  }
  const r={floor,at:Date.now(),win:!!win,signature:JSON.stringify(a),used:f.used,wear,time:Math.min(60,(f.killedAt??t)-f.start),hp:100*m.hp/m.max,damage:f.damage,...(win||!reason?{}:{reason})}
  const prior=s.history.find(h=>h.floor===floor)
  resultPage=0
  report={...r,why,prior,first:P.record(r)}
  report.soul=win&&P.bond?.last
  if(report.first)setTimeout(()=>cue('qua3'),700)
  if(win){C.reward(world(),floor);dirty=true}
  tab=23;panel.scrollTop=0;reset();save();hud();drawPanel()
 }
 function bossStep(f,dt){
  const {m,a,kind}=f,u=t-f.start
  if(u>=60)return finishDuel(f,false,'timeout')
  const block=squad.block()/100
  const ranged=f.ranged=['fire','bolt','heal','summon'].includes(kind)
  m.x=Math.max(ranged?279:249,m.x-100*dt)
  function queue(type,loss,delay=0,travel=.32){
   f.events.push({type,loss,from:u+delay,end:u+delay+travel,skill:f.release===u})
  }
  if(f.kn)KyNhan.step(f,u,dt*(m.stun>t?1:m.frozen>t?.55:m.slow>t?.3:0))
  else if(u>=f.cast){
   f.casts++;f.release=u;f.specialUntil=u+1.25;m.attack=t;f.cast=u+(m.phase?5:f.period);f.strike=u+2.4
   cue('cast')
   switch(kind){
    case 'quake':queue('wave',10);queue('wave',13,.65);break
    case 'armor':f.plate=u+3;queue('smash',13);break
    case 'claw':for(let i=0;i<3;i++){queue('smash',9,i*.45,.18);f.events[f.events.length-1].claw='claw-'+'abc'[i]}break
    case 'fire':for(let i=0;i<3;i++)queue('orb',7,i*.32,.62);break
    case 'summon':queue('spirit',14,0,1.55);queue('spirit',14,.6,1.55);break
    case 'heal':f.regen=3;f.pulse=u+.8;break
    case 'shield':f.shield=8;queue('smash',17);break
    case 'bolt':queue('lightning',34,0,.5);break
    case 'shadow':queue('blink',22,0,.18);f.weak=u+3;break
    case 'demon':queue('blade',18,0,.6);if(m.phase)queue('spirit',10,.4,1.25);break
   }
  }else if(u>=f.strike&&f.cast-u>1){
   m.attack=t;f.strike=u+(m.phase?1.6:2.4)
   queue(ranged?'orb':'smash',f.attack,0,ranged?.55:.18)
  }
  if(f.regen&&u>=f.pulse){
   f.flashes['heal-pulse']=u;f.regen--;f.pulse+=.8;m.hp=Math.min(m.max,m.hp+Math.round(.02*m.max));note('Hồi Xuân · +2%')
  }
  for(const e of f.events){
   if(e.done||u<e.end)continue
   e.done=true
   const guard=e.type==='lightning'?block*.5:block,before=hp
   const blow=RoadCore.damage(f.stats,P.stats(),e.loss*f.power,(kind==='demon'?.75:1)*(e.skill?arts.skill:1))
   squad.take(blow*guard,t,true);incoming(m,blow*(1-guard))
   if(f.kn&&e.effect&&before>hp)f.kn[e.effect]=u+(e.effect==='lock'?1.5:3)
   if(e.skill)deed('chieu')
   cue(e.type==='lightning'?'thunder':e.loss>=13?'boom':'hurt')
   f.taken[+!!e.skill]+=Math.max(0,before-hp)
   if(!hp)return finishDuel(f,false,'dead')
  }
  f.events=f.events.filter(e=>u<e.end+.48)
 }
 function duelHit(f,amt,source,pierce=0){
  const {m,kind}=f,u=t-f.start
  if(source===1){
   const spirit=f.events.find(e=>e.type==='spirit'&&!e.done&&u>=e.from)
   if(spirit){spirit.dispelX=m.x+((squad.lead()?.x??75)-m.x)*(u-spirit.from)/(spirit.end-spirit.from);spirit.done=true;spirit.end=u;spirit.dispelled=true;note('Phá ma ảnh')}
   if(f.regen){f.flashes['heal-burn']=u;f.regen=0;note('Ngắt Hồi Xuân')}
  }
  if(f.plate>u&&amt>=6*f.stats.atk){f.flashes['armor-break']=u;f.plate=0;stagger(f,u);note('Phá giáp')}
  amt=RoadCore.damage(P.stats(),f.stats,amt,1,(f.plate>u?80:0)-f.stats.def*pierce)
  if(kind==='fire'&&source===1){f.flashes['fire-resist']=u;amt*=.55}
  if(f.shield){f.flashes[f.shield===1?'shield-break':'shield-crack']=u;amt*=.4;if(!--f.shield){stagger(f,u);note('Phá khiên')}}
  if(kind==='shadow')amt*=u<f.weak?1.9:.75
  return duelTake(f,amt,source)
 }
 // A boss shrugs off common blows. It reels when about 4% of its health goes within a second,
 // or when its guard breaks, and never twice in 2.5 seconds. Only the picture changes.
 function stagger(f,u){if(u-f.reel>=2.5){f.reel=u;f.load=0}}
 function duelTake(f,amt,source){
  const {m,kind}=f,u=t-f.start
  const n=f.kn?KyNhan.take(f.kn,m,amt,u):Math.min(m.hp,Math.max(1,Math.round(amt)))
  if(kind==='demon'&&!m.phase&&m.hp-n<=m.max/2){m.phase=true;f.flashes['mask-break']=u;f.cast=Math.min(f.cast,t-f.start+1.5);note('Ma Tôn · Cuồng hóa')}
  f.damage[source]+=n
  f.load=f.load*Math.exp(f.loadAt-u)+n;f.loadAt=u
  if(f.load>=m.max*.04)stagger(f,u)
  return n
 }
 let bagScroll=0,manualScroll=0
 // A painted scene over the open panel: comprehension, or two books becoming one.
 function bookFx(name,book,rank){
  if(world().low||world().quiet||reduced.matches)return
  if(!slots?.has(name))return design?.burst(name==='hop-nhat'?'ui-combine':'ui-unlock',root,175)
  const node=document.createElement('div')
  node.className='sachFx '+name;node.innerHTML='<div><span class="sachAnh">'+slots.html(name)+'</span>'+(book==='tan'?Sach.bia(6,rank):Sach.anyCover(book,rank))+'</div>'
  node.onclick=()=>node.remove()
  root.append(node);setTimeout(()=>node.remove(),1900)
 }
 function leaveGear(){
  tab=gearFrom;gearFrom=-1
  // The list is drawn after this returns, so its place is restored then.
  if(tab>=0)Promise.resolve().then(()=>{panel.scrollTop=bagScroll})
 }
 function action(cmd){
 const [id,arg,other]=cmd.split(':'),j=+arg,a=build(),x=s.bag.find(v=>v.id===j)
 if(bulk&&id==='view')return
 if(!shows(cmd)&&!duel)return note('Tới Luyện Khí tầng '+Steps.at[waits[id]]+' mới dùng được')
 if(id==='hunt'){if(tab>=0)tab=-1;return}
 if(duel){
  if(id==='knSpeed'&&duel.kn){knSpeed=knSpeed%3+1;return hud()}
  if(id!=='retreat'||duel.dead)return
  if(t<retreatUntil)return finishDuel(duel,false,'retreat')
  retreatUntil=t+3;return
 }
 if(editing&&['boss','preset','test','garden','map'].includes(id))return note('Đóng để về Vấn Đạo')
 if(test&&id==='model'&&Art.ranks[j]){previewRank=j;Art.load(j);window.LinhLoad?.quiet?.(window.LinhNguoi.files(j));motion?.reset();return}
 if(test&&id!=='abort')return note('Kết thúc thí kiếm trước khi đổi cấu hình')
 if(id==='thu')return Vien?.act(arg,other)
 if(id==='kn'&&kn?.open()&&tab===31&&!editing){
  const v=kn.current(),i=+other
  if(arg==='page')knUI.page(i)
  else if(arg==='view'&&[0,1,2].includes(i)){
   if(KyNhan.weekday(v.day)===6){v.id=i;knUI.preview(-1);save()}
   else knUI.preview(i===v.id?-1:i)
  }
  else if(arg==='one'||arg==='auto')startKN(arg==='auto')
  else if(['0','1','2'].includes(arg)){
   if(!kn.claim(+arg,i))return note('Chưa đủ điểm, lệnh hoặc đã nhận')
   dirty=true;save();cue('bell');note('Đã nhận '+[KyNhan.daily,KyNhan.weekly,KyNhan.shop][+arg][i][1])
  }
  return
 }
 if(id==='sk'){if(arg==='kn'&&kn?.open())window.LinhLoad?.quiet?.(KyAnh.files(kn.current().id));dirty=true;return Sk?.act(arg,other)}
 if(id==='tab18')profilePage=0
 if(id==='profile'&&tab===18){profilePage=j;panel.scrollTop=0;return}
 if(id==='result'&&tab===23){resultPage=j;panel.scrollTop=0;return}
 if(id==='pillTools'){toolsOpen=!toolsOpen;return}
 if(id==='goldInfo')return note('Linh thạch '+fmt(Math.floor(world().gold))+' · Rơi khi diệt yêu, dùng luyện đan và tẩy luyện')
 if(editing&&id==='tab21')return
 if(id==='tab25')apparel?.open()
 if(id==='tab27')apparel?.forget()
 if(id==='gbag'&&apparel){
  const waiting=P.personal.bagCount(),got=apparel.openBags(j,t)
  if(!got.length)return note(waiting?'Túi đã đầy '+PersonalGear.PACK+' món · Mặc hoặc bỏ bớt rồi mở tiếp':'Hết túi · Diệt yêu để nhặt thêm')
  const best=Math.max(...got.map(v=>PersonalGear.grade(v.x.rank)))
  cue(best>=PersonalGear.grade(Math.min(PersonalGear.max,s.level))&&best>1?'qua2':'pickup')
  if(!j&&P.personal.bagCount())note('Túi đã đầy · Còn '+P.personal.bagCount()+' túi chưa mở')
  return
 }
 if((id==='gslot'||id==='gitem')&&apparel){
  if(id==='gslot')apparel.select(j)
  else if(!apparel.inspect(j))return note('Món này không còn trong túi')
  if(tab!==25){gearFrom=tab===27||tab===18?tab:-1;bagScroll=panel.scrollTop}
  tab=25;panel.scrollTop=0;return
 }
 if((id==='gwear'||id==='gdrop')&&apparel){
  // The comparison may have appeared under a finger that was aiming at something else.
  if(tab===25&&t-popAt<.45)return
  const x=s.personal.pack.find(v=>v.id===j),ratio=hp/P.stats().hp,was=P.rating()
  if(!x)return note('Món này không còn trong túi')
  if(id==='gwear')P.personal.wear(j)
  else P.personal.drop([j])
  hp=P.stats().hp*ratio
  if(tab===25)leaveGear()
  return note(id==='gwear'?'Đã trang bị '+PersonalGear.slots[x.slot]+(P.rating()<was?' · Lực chiến −'+fmt(was-P.rating()):''):'Đã phân giải '+PersonalGear.slots[x.slot])
 }
 if(id==='gwish'&&apparel){apparel.filter('wish',j);cue('bell');return}
 if(tab===27&&apparel){
  if(id==='ggrade'||id==='gstat')return apparel.filter(id.slice(1),j)
  if(id==='gshow')return apparel.mode(j)
  if(id==='gtune')return apparel.tune()
  if(id==='gview')return apparel.look(j)
  if(id==='gfollow')return apparel.follow(j)
  if(id==='gmark')return apparel.mark(j)
  if(id==='gspare')return apparel.spare(j)
  if(id==='gcull'){panel.scrollTop=0;return apparel.cull(!!j)}
  if(id==='gcullok'){
   const out=apparel.finishCull()
   cue('forge');return out&&note('Đã bỏ '+out.n+' món · '+out.gain)
  }
  if(id==='gbest'){
   const ratio=hp/P.stats().hp,was=P.rating(),{list}=P.personal.best()
   if(!list.length)return
   for(const x of list)P.personal.wear(x.id)
   hp=P.stats().hp*ratio;cue('equip')
   return note('Đã mặc '+list.length+' món')
  }
 }
 if(tab===25&&apparel){
  if(id==='ghold')return apparel.hold(j)
  if(id==='gforge')return apparel.forge()
  if(id==='gshowset'){tab=27;gearFrom=-1;apparel.forget();apparel.tune(true);panel.scrollTop=0;return}
  if(id==='gplus'){
   const ratio=hp/P.stats().hp
   if(!P.personal.enhance(j,P.stats().realm))return note('Thiếu tinh hoa · Mở túi và phân giải đồ để có thêm')
   hp=P.stats().hp*ratio;cue('forge');tileBurst('cuong-hoa',panel.querySelector('.gCompare .gt'),1.83)
   return note(PersonalGear.slots[j]+' +'+s.personal.plus[j]+' · Lực chiến '+fmt(P.rating()))
  }
  if(id==='groll'){
   const p=world()
   if(s.personal.offer)return note('Còn dòng mới chờ chọn ở '+PersonalGear.slots[s.personal.offer.slot])
   if(!P.personal.reroll(j,+other,cost=>p.gold>=cost&&(p.gold-=cost,dirty=true)))return note('Thiếu linh thạch')
   cue('steel');tileBurst('tay-luyen',panel.querySelector('.gCompare .gt'),1.83);return
  }
  if(id==='gkeep'||id==='gtake'){
   const ratio=hp/P.stats().hp
   P.personal.settle(id==='gtake');hp=P.stats().hp*ratio
   if(id==='gtake')cue('equip')
   return
  }
 }
 const top0=()=>{const pane=panel.querySelector('.puBody');if(pane)pane.scrollTop=0;panel.scrollTop=0}
 if(id.startsWith('tab')){
  const dest=+id.slice(3)
  wiping=false
  bulk=null
  if(dest===12&&tab!==7||dest===7&&tab!==12)relicId=Bond&&(P.bond.open()||!s.relic)?P.bond.b.brew?.id||P.bond.b.main||Bond.id:a.treasure||0
  if(dest===10&&tab!==10){toolsOpen=false;fromRise=false;if(C.names[world().tracked])formulaId=world().tracked}
  if(dest===26||dest===5)cameFrom=tab===18&&dest===26||tab===27&&dest===5?{at:dest,to:tab}:null
  if(tab===19&&rooms.includes(dest))menuParent=19
  else if(tab===26&&spiritTabs.includes(dest))menuParent=26
  else if(!(menuParent===19&&rooms.includes(dest)||menuParent===26&&spiritTabs.includes(dest)))menuParent=-1
  if(dest===30){if(!Vien||!P.thu.open())return note('Đạt Trúc Cơ để mở Linh Thú Viên');if(tab!==30){window.LinhLoad?.quiet?.(Vien.art());Vien.mo()}}
  if(dest===3&&tab!==29)Sach.page(0)
  tab=dest;if(tab===4||tab===11)Object.assign(Khoi.view,{page:0,tip:0,info:false,id:P.khoi.team(a)[0]||6,cards:[]});if(tab===8){page=Math.max(0,Math.floor(s.bag.findIndex(v=>v.id===selected)/10));compare=0}panel.scrollTop=0;return}
 const draft=JSON.parse(JSON.stringify(a))
 const before=P.rating()
 switch(id){
 case 'nhanqua':Canh.close();return
 case 'phu':if(PhuLuc.list[j])phuAt=j;return
 case 'phukho':phuKho=!phuKho;return
 case 'ppage':Khoi.view.page=j;Khoi.view.cards=[];return
 case 'pselect':case 'pcard':Khoi.view.id=j;Khoi.view.page=0;return
 case 'ptip':Khoi.view.tip=j;return
 case 'pinfo':Khoi.view.info=!Khoi.view.info;return
 case 'pwish':s.khoi.muon=j;return
 case 'pdraw':{
  const results=P.khoi.draw(j)
  if(!results.length)return note('Không đủ Cơ Lệnh')
  Khoi.view.cards=results;cue('bell');puEvent='summon';return
 }
 case 'pforge':case 'plevel':case 'pstar':case 'pcast':{
  const id2=Khoi.view.id,k=P.khoi;puRise=k.stats(id2);const fee=id==='pcast'&&puRise.own?k.castFee(id2):null
  const done=id==='pforge'?k.forge(id2):id==='plevel'?k.level(id2,j||1):id==='pstar'?k.star(id2,core):k.cast(id2)
  if(!done)return note(id==='pstar'&&puRise.locked?'Chủ nhân cần đột phá trước':id==='pcast'&&s.khoi.duc>=KhoiLoi.CAST.perDay?'Hôm nay đã đúc đủ lượt':'Chưa đủ nguyên liệu')
  cue('equip');puEvent={pforge:'forge',plevel:'upgrade',pstar:'upgrade',pcast:''}[id]
  return note(id==='pforge'?'Luyện chế thành công':id==='plevel'?'Lên '+done+' cấp':id==='pcast'?'+'+KhoiLoi.CAST.shard+' mảnh · tốn '+fmt(fee.part)+' linh kiện':k.stats(id2).form>puRise.form?puRise.name+' hóa hình':'Lên '+(puRise.sao+1)+' sao')
 }
 case 'pauto':{
  const team=P.khoi.auto(a,P.cost,P.cap(a),b=>P.rating(b)),was=P.rating(),old=a.doi
  a.doi=team;if(P.rating()<was)a.doi=old
  return note(a.doi.join()===old.join()?'Đội đang là mạnh nhất':'Đã xếp lại đội khôi lỗi')
 }
 case 'export':return exportSave()
 case 'import':return importSave()
 case 'info':detail=j;return
 case 'item':bagPick=[j];return
 case 'bag':bagTab=j;bulk=null;panel.scrollTop=0;return
 case 'bagKind':bagKind=j;return
 case 'bagSort':bagSort=(bagSort+1)%3;return
 case 'wipe':if(j===2&&wiping)return restart();wiping=j===1;return
 case 'prologue':tab=-1;return prologue()
 case 'root':if(Trac&&!s.root){tab=-1;testRoot()}return
 case 'saves':tab=20;panel.scrollTop=0;return
 case 'useOre':q=j;tab=1;panel.scrollTop=0;return
 case 'ack':case 'close':
  if(bulk){bulk=null;return}
  if(tab===24){tab=inspectFrom;drawPanel();panel.scrollTop=inspectScroll;return}
  if(editing){editing=false;tab=22;reset();return}
  if(tab===25&&gearFrom>=0)return leaveGear()
  if(tab===29){tab=Sach.back();Promise.resolve().then(()=>{(panel.querySelector('.puBody')||panel).scrollTop=manualScroll});return}
  if(tab===15){tab=returnTab;receipt=null;return}
  if(tab===10&&fromRise){fromRise=false;tab=13;panel.scrollTop=0;return}
  if(menuParent===26&&spiritTabs.includes(tab)||menuParent===19&&rooms.includes(tab)){
   tab=menuParent;menuParent=-1;panel.scrollTop=0;return
  }
  menuParent=-1
  if(cameFrom?.at===tab){tab=cameFrom.to;cameFrom=null;panel.scrollTop=0;return}
  tab=-1;return
 case 'first':k=1;q=s.ore.indexOf(Math.max(...s.ore));tab=1;panel.scrollTop=0;return
 case 'keep':tab=1;panel.scrollTop=0;return
 case 'recycle':s.recycle=s.recycle!==true;return
 case 'garden':return visit(id)
 case 'map':if(j>s.highestMap)return note('Cần '+P.maps[j-2][0]+' độ sâu '+G.open);if(j!==s.mapId&&P.selectMap(j))reset();return
 case 'boss':floor=(s.bossCleared+1);tab=22;return
 case 'nextBoss':floor=Math.min((report?.floor||s.bossCleared)+1,s.bossCleared+1);tab=22;panel.scrollTop=0;return
 case 'gift':case 'loot':
  inspectItem=id==='gift'?gifts[j][0]:j
  inspectFrom=tab;inspectScroll=panel.scrollTop;tab=24;panel.scrollTop=0;return
 case 'floor':if(!Number.isSafeInteger(j)||j<1||j>s.bossCleared+1)return note('Vượt tầng trước');floor=j;return
 case 'editBoss':editing=true;tab=j||8;Khoi.view.page=0;reset();return
 case 'fight':return boss()
 case 'preset':s.set=1-s.set;body.clear();shots=[];return
 case 'abort':{
  const secs=60-test
  if(secs>=2)partial={secs:Math.floor(secs),damage,dps:Math.round(Object.values(damage).reduce((u,v)=>u+v,0)/secs)}
  test=0;reset()
  if(partial){tab=6;panel.scrollTop=0}
  return
 }
 case 'test':tab=-1;partial=null;previewRank=-1;reset();test=60;damage={};return
 case 'rates':ratesOpen=!ratesOpen;el('#odds').hidden=!ratesOpen;return
 case 'bow':{
 if(s.inc<(j||1))return note('Thiếu nhang · Diệt yêu và treo máy để có thêm')
 const was=s.level,n=P.offer(j||s.inc)
 if(!n)return note(s.personal?.altarEnd?'Lư hương đang nâng, chờ xong rồi cúng tiếp':'Lư hương đã đầy · Nâng Lư hương để cúng tiếp')
 bow=t;blessed=s.level>was;folk?.offer(n,t);if(blessed)note('Khí vận '+was+' → '+s.level)
 break}
 case 'altar':if(!P.personal?.raise(cost=>world().gold>=cost&&(world().gold-=cost,dirty=true),Date.now()))return note('Chưa nâng được Lư hương')
  cue('forge');note('Đã nhóm Lư hương');break
 case 'base':if(!P.types[j])return;k=j;break
 case 'ore':q=j;break
 case 'page':page=j;break
 case 'view':page=Math.max(0,Math.floor(s.bag.indexOf(x)/10));panel.scrollTop=0;selected=j;tab=8;break
 case 'compare':compare=j;break
 case 'forge':{
  if(s.stage<P.types[k][3])return note('Mở sau ải '+P.types[k][3])
  const need=P.types[k][4]
  if(s.ore[q]<need)return note('Thiếu '+(need-s.ore[q])+' khoáng '+grades[q])
  const v=P.forge(q,k)
  if(!v)return note('Túi đầy · Phân giải kiếm trước khi rèn')
  const refund=P.recycleNew(v)
  if(refund)return note('Tự phân giải kiếm Phàm · +'+refund+' khoáng')
  selected=v.id;compare=-1;tab=14;panel.scrollTop=0;flash=t;break
 }
 case 'quickEquip':
  if(!P.quickEquip(a))return note('Không có bộ mạnh hơn trong giới hạn thần thức')
  selected=a.ids[0];page=Math.floor(s.bag.findIndex(v=>v.id===selected)/10);compare=0
  return note('Đã đeo '+a.ids.length+' kiếm')
 case 'massStart':panel.scrollTop=0;bulk={q:0,k:0,skip:new Set(s.bag.filter(P.spareWorn).map(x=>x.id))};return
 case 'massCancel':bulk=null;return
 case 'massKind':bulk.k=j;return
 case 'massGrade':bulk.q=j;return
 case 'massPick':if(!bulk.skip.delete(j))bulk.skip.add(j);return
 case 'massConfirm':{
  if(!bulk||![0,8].includes(tab))return
  const list=eligible().filter(v=>!bulk.skip.has(v.id))
  const sum=list.reduce((n,v)=>n+P.salvage(v),0)
  bulk=null;compare=0;page=0;selected=s.bag[0]?.id||0
  if(sum){cue('break');design?.burst('ui-salvage',root);note('Đã phân giải '+list.length+' kiếm · +'+sum+' khoáng')}
  return
 }
 case 'lock':x.lock=!x.lock;break
 case 'scrap':{
  const refund=P.salvage(x)
  if(!refund)return note('Kiếm đã khóa hoặc đang dùng')
  if(tab===14){tab=1;panel.scrollTop=0}
  note('Đã phân giải · +'+refund+' khoáng');cue('break');design?.burst('ui-salvage',root);break
 }
 case 'swap':if(!x||!a.ids.includes(+other)||a.ids.includes(j))return;a.ids[a.ids.indexOf(+other)]=j;break
 case 'equip':if(!x)return;a.ids=a.ids.includes(j)?a.ids.filter(v=>v!==j):a.ids.concat(j);break
 case 'bond':{
  if(!Bond)return
  if(SoulBond.relics[relicId])Bond.focus(relicId)
  if(arg==='hunt'){floor=P.bond.hunt(Bond.id);tab=22;return}
  const ratio=hp/P.stats().hp,said=Bond.act(cmd,t,Date.now())
  hp=P.stats().hp*ratio;panel.querySelector('.bName input')?.blur?.()
  if(said)note(said)
  return
 }
 case 'selectRelic':if(j===0||Armory.relics[j])relicId=j;return
 case 'treasure':if(!s.treasures[j]||P.bond&&(!P.bond.open()||SoulBond.relics[j]))return
 a.treasure=a.treasure===j?0:j;a.relic=false;break
 case 'relic':if(!s.relic){
  const p=world()
  if(s.ore[2]<8||!p.equipmentV1.m[7]||!C.take(p,[[6,2,50]]))return note('Thiếu khoáng Trung, Thanh Trúc 50 năm hoặc Yêu hạch')
  p.equipmentV1.m[7]--;dirty=true;s.ore[2]-=8;s.relic=true;flash=t;break
 }a.treasure=0;a.relic=!a.relic;break
 case 'study':studyId=arg;panel.scrollTop=0;return
 case 'studyUp':if(!Lab?.upgrade(s,world(),arg))return note('Chưa đủ nguyên liệu')
  dirty=true;cue('rise');note(Lab.list[arg].name+' lên cấp '+Lab.level(s,arg));break
 case 'studyPick':if(!Lab?.choose(s,arg,+other))return
  cue('equip');break
 case 'studyClear':Lab?.clear(s,arg);break
 case 'fuse':if(!Lab?.fuse(s,world(),j,+other||1))return note('Chưa đủ khoáng hoặc linh thạch')
  dirty=true;cue('forge');note('Đã ghép +'+(+other||1)+' khoáng '+grades[j+1]);break
 case 'foundry':if(!editing)return visit('forge');return
 case 'seed':if(!editing&&C.herbs[j])return visit(j);return
 case 'formula':if(C.names[j]){
  if(tab!==10)fromRise=tab===13
  if(formulaId!==j)brewTimes=1
  formulaId=j;tab=10;toolsOpen=false;panel.scrollTop=0
 }break
 case 'track':if(C.names[j]){world().tracked=world().tracked===j?-1:j;dirty=true;note(world().tracked===j?'Đã ghim · Ưu tiên nhận mảnh':'Đã bỏ ghim')}break
 case 'book':if(!C.learn(world(),j))return note('Tìm mảnh từ tinh anh hoặc Vấn Đạo')
 dirty=true;break
 case 'brewn':{
  const top=C.most(world(),formulaId)
  brewTimes=Math.max(1,Math.min(top,arg==='max'?top:brewStep(brewTimes,arg==='up')));return
 }
 case 'mix':
 if(world().queue.length>=3)return note('Lò đã đủ 3 mẻ')
 if(!C.batches(world(),j))return note('Chưa đủ nguyên liệu hoặc linh thạch')
 if(!C.brew(world(),j,Date.now(),Math.min(+other||1,C.most(world(),j))))return note('Kiểm tra nguyên liệu, đan phương và chỗ trống trong lò')
 brewTimes=1;dirty=true;flash=t;break
 case 'ancient':world().unlockAncient=!world().unlockAncient;dirty=true;break
 case 'compost':if(s.herb<C.scrap||world().dew>=(bridge.dewCap?.()||5))return note('Cần '+C.scrap+' thảo vụn và chỗ trống trong bình')
 s.herb-=C.scrap;world().dew++;dirty=true;break
 case 'extract':if(s.rare<3)return note('Cần 3 dược liệu quý')
 if(world().dew+2>(bridge.dewCap?.()||5))return note('Bình lục dịch không đủ chỗ')
 s.rare-=3;world().dew+=2;dirty=true;break
 case 'reserve':s.reserve=({0:20,20:50,50:100,100:0})[s.reserve];break
 case 'process':{
  const p=world()
  if(j===2){if(p.equipmentV1.m[5]<2)return note('Thiếu Xích Sa');p.equipmentV1.m[5]-=2;s.cinnabar+=5}
  else if(j===0||j===1){
   if(!C.take(p,[[j?1:6,2]],true))return note('Cần 2 cây 10 năm · cây lâu năm được giữ lại')
   if(j)s.ink+=5;else s.paper+=10
  }else return
  dirty=true;break
 }
 case 'craft':if(!P.craft(j))return note(PhuLuc.open(s,j)?'Thiếu nguyên liệu, cần '+PhuLuc.price(j):PhuLuc.where(j));flash=t;break
 case 'spell':{
  if(!PhuLuc.open(s,j))return note(PhuLuc.where(j))
  const slot=PhuLuc.field(j);a[slot]=a[slot]===j?0:j;break
 }
 case 'auto':s.auto=!s.auto;break
 case 'threshold':s.threshold=s.threshold%8+1;break
 case 'pill':{
  const p=world(),r=s.coreRealm||0
  if(s.xp>=100||!C.xp[j]||!p.pills[j]||C.realm[j]>r)return note('Kiểm tra số đan, cảnh giới và tu vi')
  p.pills[j]--;dirty=true;hp/=P.stats().hp;s.xp=Math.min(100,s.xp+(Can?Can.pill(s.root,C.gain(j,r)):C.gain(j,r)));hp*=P.stats().hp
  note('Đã dùng '+C.names[j]+' · Tu vi '+s.xp+'/100');flash=t;break
 }
 case 'rise':{
  const i=gate(),p=world()
  if(!canRise())return note(i?'Cần mở bản đồ 6, đủ 100 tu vi'+(needBoss()?', thắng ải '+needBoss():'')+' và 1 '+C.names[i]:'Đã đạt '+Art.ranks[s.coreRealm])
  const old=P.stats(),oldCap=P.cap()
  p.pills[i]--;dirty=true;tab=-1;s.up=true;s.coreRealm=i-1;s.coreTier=0;s.xp=0
  p.lv=Math.max(14+4*(i-2),p.lv||0);p.xp=0
  hp=P.stats().hp;Art.load(s.coreRealm)
  if(window.LinhDotPha?.has(s.coreRealm)){
   const v=P.stats(),far=Art.ranks[s.coreRealm+1]
   busy=true;save()
   window.LinhDotPha.play({realm:s.coreRealm,name:Art.ranks[s.coreRealm],colors:s.root?.el.map(e=>Can.elements[e].color),
    rows:[['Pháp lực',fmt(old.atk),fmt(v.atk)],['Thể phách',fmt(old.def),fmt(v.def)],['Khí huyết',fmt(old.hp),fmt(v.hp)],['Thần thức',oldCap,P.cap()]],
    note:s.coreRealm===1?'Kết Đan sẽ mở pháp bảo bản mệnh.':s.coreRealm===2?'Pháp bảo bản mệnh đã mở.':s.coreRealm===4?'Từ ải 61 là boss Hóa Thần.':far&&s.coreRealm<RoadCore.PEAK?'Chặng sau: '+far+', cần thắng ải '+RoadCore.proof[s.coreRealm+1]:''},()=>{busy=false;save();hud()})
   return
  }
  ascended=t;flash=t
  note('Đột phá thành công · '+P.stats().name+' · Thần thức '+P.cap());break
 }

 case 'sach':if(BiTich.book(arg)||BiTich.set(arg)){s.sach.chon=arg;Sach.show([])}delete s.sach.hoan;delete s.sach.doi;return
 case 'xemsach':if(BiTich.book(arg)||BiTich.set(arg))Sach.look(arg);return
 case 'dong':if([0,1,2].includes(j)){Sach.page(j);top0();cue('paper')}return
 // Sang màn tham ngộ, có thể chọn sẵn quyển muốn tìm.
 case 'timsach':if(BiTich.book(arg)||BiTich.set(arg))s.sach.chon=arg
  Sach.page(1);tab=3;top0();return
 case 'tilesach':Sach.rates(arg==='0'?false:undefined);return
 case 'so':Sach.shelve(arg);return
 case 'xemkhoi':if(!KhoiLoi.byId[j])return
  Object.assign(Khoi.view,{id:j,page:1});tab=4;panel.scrollTop=0;return
 case 'trongo':case 'trang':if(Sach.open(id==='trongo'?Sach.spare(arg):arg,tab)){manualScroll=(panel.querySelector('.puBody')||panel).scrollTop;tab=29;panel.scrollTop=0}return
 case 'lat':if(Sach.flip(j)){cue('paper');panel.scrollTop=0}return
 case 'ke':Sach.pick(arg,+other);return
 case 'thamngo':{
  const line=s.sach.chon,got=[];delete s.sach.hoan;delete s.sach.doi
  for(let n=0;n<j;n++){const r=P.seek(line);if(!r)break;got.push(r)}
  if(!got.length)return note('Hết vé · Diệt yêu và vượt ải để có thêm')
  flash=t;cue('bell')
  if(BiTich.set(line)){
   const list=got.flatMap(r=>r.got),whole=list.find(v=>v.set)
   Sach.show(list.map(v=>v.set?{r:4,to:'bo-'+v.set,img:Sach.setCover(v.set,4),name:BiTich.set(v.set).short,sub:'Quyển Cam'}:{r:v.rank,to:v.skill,img:Sach.icon(v.skill),name:BiTich.kids[v.skill].name,sub:BiTich.ranks[v.rank]}))
   if(whole){bookFx('linh-ngo',whole.set,4);cue('qua3')}
  }else{
   const cover=BiTich.book(line).cover
   Sach.show(got.map(r=>r.books?{r:0,img:Sach.cover(cover,0),name:BiTich.book(line).tab,sub:'Trọn cuốn'}:{r:0,img:Sach.cover(14),name:'Tàn trang',sub:'+'+r.scraps}))
  }
  design?.burst('pu-summon-back',root,192);break
 }
 case 'nhansach':{
  const r=BiTich.choose(s,s.sach.chon)
  if(!r)return
  bookFx('linh-ngo',r.skill?'tan':r.set||r.book,r.rank);cue('qua2');note('Nhận '+(r.skill?'tàn quyển '+BiTich.kids[r.skill].name:r.set?BiTich.set(r.set).name:BiTich.book(r.book).name)+' · '+BiTich.ranks[r.rank]);break
 }
 case 'hop':if(!BiTich.fuse(s,arg,+other))return note('Cần hai cuốn cùng dòng, cùng bậc')
  Luat?.dem('hop')
  Sach.pick(arg,+other+1);bookFx('hop-nhat',arg,+other+1);cue('assemble');note(BiTich.book(arg).name+' lên bậc '+BiTich.ranks[+other+1]);break
 case 'hophet':{
  const cuon=()=>Object.values(s.sach.cuon).flat().reduce((a,b)=>a+b,0),had=cuon()
  let best=[-1]
  for(const b of BiTich.books)if(!arg||b.id===arg){const r=BiTich.fuseAll(s,b.id);if(r>best[0])best=[r,b.id]}
  if(best[0]<0)return note('Chưa có sách trùng để hợp nhất')
  Luat?.dem('hop',had-cuon())
  Sach.pick(best[1],best[0]);bookFx('hop-nhat',best[1],best[0]);cue('assemble');note(BiTich.book(best[1]).name+' lên bậc '+BiTich.ranks[best[0]]);break
 }
 // Tàn quyển: học skill hoặc lên trọng. Người mới còn ô thì vận luôn.
 case 'doc':case 'docdu':{
  const ratio=hp/P.stats().hp,ids=id==='doc'?[arg]:BiTich.unread(s).filter(v=>!arg||BiTich.kids[v].set===arg),was=ids.map(v=>BiTich.level(s,v))
  let n=0,last='',lv=0
  for(const v of ids)while(true){const f=BiTich.fee(s,v),r=BiTich.read(s,v);if(!r)break;n+=f;last=v;lv=r;if(id==='doc')break}
  if(!n)return note('Chưa đọc được')
  Luat?.dem('hop',n)
  ids.forEach((v,i)=>{if(!was[i]&&BiTich.level(s,v))BiTich.wear(s,a,v)})
  P.fitSets();hp=P.stats().hp*ratio
  bookFx('linh-ngo','tan',BiTich.kids[last].rank);cue('rise')
  note(ids.length>1?'Đã đọc '+n+' tàn quyển':lv>1?BiTich.kids[last].name+' lên trọng '+lv:'Đã học '+BiTich.kids[last].name);break
 }
 case 'docbo':case 'hopbo':{
  const ratio=hp/P.stats().hp,r=id==='docbo'?BiTich.readBook(s,arg):+BiTich.bind(s,arg)
  if(!r)return note('Chưa đọc được quyển này')
  if(r===3){note('Đã có quyển Đỏ · Đổi thành '+BiTich.OVER+' vé');break}
  if(!a.phap.tam||a.phap.tam===arg)BiTich.wearSet(s,a,arg)
  P.fitSets();hp=P.stats().hp*ratio
  bookFx('linh-ngo',arg,r+3);cue('qua3');note(BiTich.set(arg).name+(r>1?' lên bậc Đỏ':' · Đã học cả bộ'));break
 }
 case 'vanbo':case 'chutu':{
  const ratio=hp/P.stats().hp
  if(!(id==='vanbo'?BiTich.wearSet(s,a,arg):BiTich.follow(s,a,arg)))return note('Chưa học bộ này')
  P.fitSets();hp=P.stats().hp*ratio;cue('equip')
  note(BiTich.heart(s,a)?'Chân ý '+BiTich.set(arg).short+' đã vận':'Đang vận '+BiTich.set(arg).short);break
 }
 case 'doithua':{const n=BiTich.trade(s);if(!n)return;cue('pickup');note('+'+n+' vé tham ngộ');break}
 case 'linhngo':{
  const ratio=hp/P.stats().hp
  if(!BiTich.learn(s,arg))return note('Chưa đủ điều kiện lĩnh ngộ')
  hp=P.stats().hp*ratio
  const p=BiTich.byId[arg]
  bookFx('linh-ngo',p.book,BiTich.rankOf(s,arg));cue('rise')
  note('Đã lĩnh ngộ '+p.name+' · '+BiTich.ranks[BiTich.rankOf(s,arg)]);break
 }
 case 'vancong':{
  const ratio=hp/P.stats().hp
  const k=BiTich.kids[arg]
  if(!BiTich.wear(s,a,arg))return note(k?BiTich.slots(s,k.active)?'Đủ '+BiTich.slots(s,k.active)+' ô '+(k.active?'chủ động':'bị động')+' rồi · Thu công một skill khác trước':'Tới Trúc Cơ mới vận được skill chủ động':'Đủ trang nghề rồi · Thu công một trang khác trước')
  if(P.cost(a)<=P.cap(a))hp=P.stats().hp*ratio
  break
 }
 case 'use':
 if(!P.khoi.own(j))return
 a.doi=a.doi.includes(j)?a.doi.filter(id=>id!==j):[...a.doi,j];break
 }
 if(P.cost(a)>P.cap()){note('Thiếu '+(P.cost(a)-P.cap())+' thần thức');s.sets[s.set]=draft}
 else if(['equip','swap','relic','treasure','spell','use','vancong','lock','pill'].includes(id)){
  if(flash!==t)cue('equip')
  if(tab===14){tab=1;panel.scrollTop=0}
  const change=P.rating()-before
  if(change<0)note('Lực chiến '+fmt(P.rating())+' (−'+fmt(-change)+')')
 }
 }
 let drag=null,skipClick=false
 function dropSword(id,fromOrbit,toOrbit){
  if(tab!==8||fromOrbit===toOrbit||!s.bag.some(v=>v.id===id)||build().ids.includes(id)!==fromOrbit)return
  selected=id
  action('equip:'+id)
  design?.burst(build().ids.includes(id)===toOrbit?'gear-snap':'gear-drop-invalid',root,94)
  save();hud();drawPanel()
 }
 root.onpointerdown=e=>{
  skipClick=false
  if(tab!==8||drag||e.button!==0)return
  const src=e.target.closest('[data-r^="view:"]')
  if(!src)return
  drag={src,id:+src.dataset.r.split(':')[1],outside:!!src.closest('.formation'),pointer:e.pointerId,x:e.clientX,y:e.clientY}
  src.setPointerCapture(e.pointerId)
 }
 root.onpointermove=e=>{
  if(!drag||drag.pointer!==e.pointerId)return
  if(!drag.ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
   drag.ghost=document.createElement('div')
   drag.ghost.className='swordGhost'
   drag.ghost.append(drag.src.querySelector('i').cloneNode(true))
   root.append(drag.ghost)
  if(design)drag.ghost.insertAdjacentHTML('beforeend',ambient('ui-drag'))
  design?.burst('gear-drag-trail',root,65,[e.clientX,e.clientY])
   root.classList.add('movingSword')
  }
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'
  const target=document.elementFromPoint(e.clientX,e.clientY)
  root.classList.toggle('overRing',!!target?.closest('.formation'))
  if(design){
   const zone=target?.closest(drag.outside?'.rack':'.formation')
   if(zone!==drag.zone){
    drag.marker?.remove();drag.zone=zone
    if(zone){zone.insertAdjacentHTML('beforeend',ambient('gear-drop-valid'));drag.marker=zone.lastElementChild}
   }
  }
 }
 function endDrag(e){
  if(!drag||drag.pointer!==e.pointerId)return
  const d=drag;drag=null
  if(!d.ghost)return
  skipClick=true
  d.marker?.remove();d.ghost.remove();root.classList.remove('movingSword','overRing')
  if(e.type!=='pointerup')return
  const dest=document.elementFromPoint(e.clientX,e.clientY)
  design?.burst(dest?.closest('.formation,.rack')?'ui-drop':'gear-drop-invalid',root,72,[e.clientX,e.clientY])
  if(dest?.closest('.formation,.rack'))dropSword(d.id,d.outside,!!dest.closest('.formation'))
 }
 root.onpointerup=root.onpointercancel=root.onlostpointercapture=endDrag
 root.onclick=e=>{if(e.target.closest('.music'))return;if(skipClick&&e.detail){skipClick=false;return}const button=e.target.closest('[data-r]');if(!button)return
 const cmd=button.dataset.r,oldTab=tab,oldIds=build().ids.join()
 if(cmd.startsWith('receipt:')&&receipt){
  const i=+cmd.split(':')[1],v=receipt.changes[i]
  el('.hTip').textContent=reportNames[i]+' · '+(v>0?'+':'')+v
  return
 }
 const rect=button.getBoundingClientRect()
 if((cmd==='ack'||cmd==='gbest'||cmd.startsWith('gwear:'))&&!reduced.matches){
  const pop=document.createElement('div')
  pop.className='hCollect';pop.innerHTML=hFx(cmd==='ack'?6:10)
  root.append(pop);setTimeout(()=>pop.remove(),650)
 }
 const oldPage=Khoi.view.page,oldPower=test||duel?null:P.rating()
 action(cmd);
 if(oldPower!=null&&!test&&!duel&&P.rating()>oldPower)powerFrom??=oldPower
 if(oldPage!==Khoi.view.page||cmd.startsWith('pdraw')||oldTab!==tab){
  const pane=panel.querySelector('.puBody')
  if(pane)pane.scrollTop=0
 }
 const changed=build().ids.join()!==oldIds
 const response=cmd==='gbest'||cmd.startsWith('gwear:')?'ui-equip':/^g(drop:|cullok)/.test(cmd)?'gear-snap':changed?'ui-equip':tab!==oldTab?(tab<0?'ui-menu-close':'ui-menu-open'):cmd.startsWith('bow')&&bow===t?'ui-pray':'ui-tap'
 if(flash!==t&&(response!=='ui-tap'||!window.LinhCham))design?.burst(response,root,changed?95:54,[rect.left+rect.width/2,rect.top+rect.height/2])
 save();hud();showPower();if(cmd!=='rates')drawPanel()
 window.LinhCham?.nha(root,button,cmd,rect,world().low||world().quiet||reduced.matches)
 if(tab!==oldTab)for(const old of root.querySelectorAll?.('.caveBurst')||[])old.remove()
 if(flash===t){
  const kind=cmd.split(':')[0]
  const desk=kind==='craft'&&el('.station')
  if(kind==='mix'&&!reduced.matches&&!world().low)Canh.feed(root)
  desk?.classList?.add('writing')
  playCave({mix:'dp-absorb-herbs dp-lid-shake',craft:'pl-brush-stroke pl-seal-stamp',rise:'dotpha-qi-gather dotpha-breakthrough dotpha-afterglow'}[kind],kind==='mix'?el('.pot'):desk||root,
   desk?'<strong class="gain">+10 '+PhuLuc.list[+cmd.split(':')[1]].name+'</strong>':'')
  celebrate(cmd.split(':')[0]);flash=-1}
 if(cmd.startsWith('bow')&&bow===t){cue('bell');if(blessed)playCave('kv-levelup-seal',el('.station')||root)}
 
 }
 // The blade is already in the bag. This scene only delays its reveal, and a tap skips it.
 function smithing(){
  const x=s.bag[0]
  if(!x||reduced.matches||world().low)return false
  const node=document.createElement('div')
  node.className='smithing'
  const scene=slots?.html('forge-scene')
  node.innerHTML='<div class="smithStage">'+(scene||caveArt('rooms/luyen-khi/anvil'))+'</div><strong>Đang rèn '+Armory.swords[x.k][0]+'</strong><small>Chạm để bỏ qua</small>'
  root.append(node)
  const stage=node.querySelector('.smithStage')
  const blow=()=>{
   if(!node.isConnected)return
   cue('steel')
   if(scene)return
   const box=stage.getBoundingClientRect()
   stage.classList.remove('struck');void stage.offsetWidth;stage.classList.add('struck')
   design?.burst('ui-forge',stage,box.width*.8,[box.left+box.width*.5,box.top+box.height*.2])
  }
  const timers=[[300,blow],[700,blow],[1100,blow],[1600,()=>finish()]].map(([ms,fn])=>setTimeout(fn,ms))
  function finish(){
   if(!node.isConnected)return
   timers.forEach(clearTimeout);node.remove()
   forgeStart=t;cue('forge')
   if(x.q>=3)design?.burst('ui-rare-forge',root,260)
  }
  node.onclick=finish
  return true
 }
 function celebrate(kind){
 if(['forge','relic'].includes(kind)){
  if(kind==='forge'){msg=0;el('output').textContent='';if(smithing())return}
  forgeStart=t;cue('forge')
  return
 }
 const id=({rise:'ui-breakthrough',pill:'ui-brew',mix:'ui-brew',thamngo:'ui-summon',use:'ui-assemble',craft:'ui-combine',relic:'ui-unlock'})[kind]
 const painted=({rise:'rise-gather',mix:'dp-absorb',craft:'talisman-scene'})[kind]
 if(painted&&slots?.has(painted)&&!world().low&&!world().quiet)return
 if(design&&id){
  design.burst(id,kind==='mix'?el('.pot'):kind==='craft'?el('.station'):root,kind==='mix'||kind==='craft'?210:158)

 }
 else if(!reduced.matches&&kind!=='rise'){
  const scene=document.createElement('aside')
  scene.className='sealClip '+(kind==='rise'?'lotus':'')
  root.append(scene)
  let frame=0
  const play=()=>{
   if(frame===4){scene.remove();return}
   scene.style.backgroundPositionX=frame++*100/3+'%'
   setTimeout(play,kind==='rise'?230:110)
  }
  play()
 }
 cue(({rise:'rise',forge:'forge',relic:'forge',thamngo:'summon',craft:'paper',pill:'brew',use:'assemble'})[kind]||'loot')
 }
 const images={}
 function loadArt(name,src){
  const img=images[name]=window.LinhLoad?.image(src)||new Image()
  if(!window.LinhLoad)img.src=src
 }
 Art.load(realm())
 for(const file of ['van-pass','van-dev','van-fx','van-rare','van-loot','van-foes','idle-qi','swords','spirits','demons','dolls','tigers','lords','world_fx','items','battle_fx','shrine','ui_skills','retreat.jpg','ui_artifacts','fx_paper','beasts','spirits2']){const src='assets/sprites/'+file+(file.includes('.')?'':'.webp');loadArt(file,src)}
 for(const [name,src] of slots?.canvas||[])loadArt(name,src)
 loadArt('bond-icon','assets/sprites/design/sprites/icon-sword.webp')
 // Four foes per map: three common and one elite. Numbers are the original ink set,
 // b/s are rows of beasts.webp and spirits2.webp.
 const mapFoes=[[0,1,2,3],['b1',1,0,'s0'],['s2',1,'s1','b3'],['s1','b1',0,'s2'],['b2',2,'b2','b3'],['b0','s3','b0','s3']]
 const mapMood=[null,['#c3c9d6','env-dust'],['#ecd3a6','env-leaf'],['#cfeabf','env-firefly'],['#f5b08c','env-dust'],['#bfb2e6','env-mist']]
 function mood(){
  const v=mapMood[s.mapId-1]
  if(!v)return
  c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.42;c.fillStyle=v[0];c.fillRect(0,0,360,640);c.restore()
  if(!reduced.matches&&!world().low)for(let i=0;i<4;i++)design?.effect(c,v[1],t+i*.7,40+i*92,[250,330,290,350][i],80)
 }
 function tile(file,n,rows,col,row,x,y,w,angle=0,flip=false){
 const img=images[file];if(!img?.naturalWidth||!img.naturalHeight)return
 let u=img.naturalWidth/n,v=img.naturalHeight/rows
 c.save();c.translate(x,y);c.rotate(angle);if(flip)c.scale(-1,1)
 c.drawImage(img,Math.floor(col%n)*u,row*v,u,v,-w/2,-w/2,w,w);c.restore()}
 // A blow of bare-handed qi in the colour of its spirit root.
 function qi(el,col,row,x,y,w,angle=0){
  if(el==null)return tile('idle-qi',6,6,col,row,x,y,w,angle)
  const own=row<3?'linh-khi-bay':row===3?'linh-khi-bao':'linh-khi-cham'
  if(images[own]?.naturalWidth)return tile(own,8,5,Math.min(7,col*8/6),el,x,y,w,angle)
  const name='idle-qi-'+el
  if(!images[name]){
   const dyed=Trac?.dye(images['idle-qi'],Can.elements[el].color)
   if(!dyed)return
   dyed.naturalWidth=dyed.width;dyed.naturalHeight=dyed.height;images[name]=dyed
  }
  tile(name,6,6,col,row,x,y,w,angle)
 }
 let sample=resources()
 let startKills=s.kills,mobs=[],shots=[],fx=[],cool={},hp=P.stats().hp,spawn=0,begin=0,spent=0,earned=0,serial=0
 let pack=0,pace=0
 const squad=khoiTran(P,{design,slots,images,api:{hit:(...v)=>hit(...v),deed:v=>deed(v),cue:v=>cue(v),shoot:v=>shots.push(v),say:v=>note(v),tune:(...v)=>bo?.puppet(...v)??1,broke:u=>bo?.broke(u),
  heal:(x,name)=>mend(P.stats().hp*x,name)}})
 const Luc=typeof hieuLuc==='undefined'?null:hieuLuc({ctx:c,design,slots,fmt,root,still:()=>reduced.matches})
 const cue=id=>{if(!document.hidden)window.LS?.sound(id)}
 // Body row, apex height, step, wind-up, cut, recovery. Offsets are
 // relative to the release point, target and target respectively.
 const forms=[
  [3,55,12,  5,-87,  0,-139,  73,12], // Thiên giáng
  [2,0,23, -38,25, -88,0,  78,-8], // Xuyên vân
  [5,9,-9,  65,-92,  118,-65, -47,67], // Hồi phong
  [4,0,6, -44,67, -40,80,  46,-108], // Địa long
  [3,33,-12, 101,46, -90,-166,  38,58], // Du long
  [2,5,18,  72,113,  36,60,  -55,-127], // Liêu trảm
  [5,0,-6, -64,-63, -12,-75,  63,61], // Thái cực
  [3,64,21, -27,-33,  95,-150, -114,35], // Lạc nguyệt
  [2,0,10,  50,-69,  -54,87,  65,-72], // Song khúc
  [4,16,-12, 156,-94, -108,-76,  23,87], // Vân ấn
  [5,0,4, -25,94,  102,57, -38,-106], // Phản kiếm
  [3,26,16,  42,-127, -131,47,  88,5] // Lôi đình
 ]

 function swordOrbit(i,time,x,y){
  const a=i*2.4+time*1.65
  return [x+Math.cos(a)*40,y-51+Math.sin(a)*12]
 }
 function flight(id,u,ox,oy,tx,ty,back,lane){
  const [, , ,a,b,d,e,r,h]=forms[id]
  const p=back?1-u:u
  const w=1-p,arch=4*p*w
  if(reduced.matches)return [ox+(tx-ox)*p,oy+(ty-oy)*p]
  const bend=lane*arch
  let x=ox*w*w*w+3*w*w*p*(ox+(back?54:a))+3*w*p*p*(Math.min(361,tx+(back?r:d)))+tx*p*p*p
  let y=oy*w*w*w+3*w*w*p*(oy+(back?-h*.6:b))+3*w*p*p*(ty+(back?h:e))+ty*p*p*p+bend
  if(!back&&(id===6||id===9)){
   x+=arch*28*Math.sin(p*6.283)
   y+=arch*32*Math.cos(p*6.283)
  }
  if(back&&id%3===2)y+=arch*22*Math.sin(p*6.283)
  return [x,y]
 }
 function power(x,boss,elite){
 const z=x.lines
 return x.power/100*(1+(z[0]||0)/100)*(1+(z[boss?3:elite?4:7]||0)/100)}
 let variant=0
 // How a small foe takes a blow. Only the drawing moves: its place, its speed and its own swing stay as they were.
 // px is how hard the blow is, tint colours the flash. Elites, keepers and bosses never flinch.
 // In a pack each body flinches rarely and without the flash, so the crowd stays readable.
 const FLINCH={hold:.13,back:.34,gap:.45,crowd:3,pause:1,most:9}
 const recoil=m=>{
  const k=m.kick
  if(!k||reduced.matches||t-k.at>=FLINCH.back)return 0
  const age=t-k.at,push=k.from+k.px*Math.min(1,age/.035)+(k.px>0?Math.max(0,k.x-m.x):0)
  const u=Math.max(0,(age-FLINCH.hold)/(FLINCH.back-FLINCH.hold))
  return Math.max(-FLINCH.most,Math.min(FLINCH.most,push*(1-u*u*(3-2*u))))
 }
 let blastAt=null
 function flinch(m,px,tint='#fffdf4'){
  if(m.boss||m.elite||test)return
  const pack=enemies().length>=FLINCH.crowd
  if(t-(m.kick?.at??-9)<(pack?FLINCH.pause:FLINCH.gap))return
  const dir=blastAt!=null&&m.x<blastAt-6?-1:1
  m.kick={at:t,px:px*.5*dir,from:recoil(m)*.6,x:m.x,tint,hard:px>=12,lit:!pack}
 }
 let echo=false,burning=false,combo=0,comboAt=-9,wave=0,lit=-9
 const unlocked=id=>!Steps||Steps.has(s,id)
 // Multipliers of the pages worn, read again at every step.
 let arts=P.arts()
 function deed(ev){
  if(test)return
  P.learned(ev)
  if(!P.ready)return
  note('Có thể lĩnh ngộ '+P.ready.map(p=>p.name).join(', '));P.ready=null;cue('bell')
 }
 const lucky=n=>n>0&&Math.random()*100<n
 // A lunging boss is drawn away from its fighting position.
 const at=m=>m.vx??m.x
 function hit(m,amt,label,area=false,charm=0,blade=0,bonus=0,petId=0,pierce=0,critDmg=0){
 if(m.hp<=0)return
 const actor=P.stats(),struck=[...arguments]
 const src=label==='Đòn thường'?'tay':label==='Khôi lỗi'?'khoi':charm?'phu':label.startsWith('Kiếm')?'kiem':'khac'
 amt*=arts[src]*(m.me>t?1+m.meBy:1)*(bo?.power(src,m,hp/actor.hp)??1);pierce+=(arts.pierce[src]||0)+(bo?.pierce(m)||0);if(actor.pen)pierce=1-(1-Math.min(1,pierce))*(1-actor.pen/100)
 if(charm&&Lab)amt*=Lab.charm(s)
 if(charm&&!duel&&!test)amt*=RoadCore.lands[s.mapId-1].charm||1
 const {raw,critical}=RoadCore.strike({...actor,critDamage:actor.critDamage+critDmg},amt*(m.mark>t?1.35:1),bonus)
 pierce=Math.min(.9,pierce+(m.shared>t?m.shred:0)+(m.sunder>t?PhuLuc.SUNDER:0))
 let n=duel?duelHit(duel,raw,blade?0:charm?1:label==='Khôi lỗi'?2:label==='Lôi ấn'||label.startsWith('Bảo ·')?5:3,pierce):Math.min(m.hp,Math.max(1,Math.round(RoadCore.damage(actor,m.stats,raw,1,-m.stats.def*pierce))))
 if(!duel?.kn&&m.hp-n<m.max*(bo?.reaps(src,m)||0)){if(m.hp>n)bo.seize(m);n=m.hp}
 m.hp-=n;m.flash=t;if(!(area&&blade)&&!(burning&&charm))flinch(m,charm?15:critical?13:blade?9:label==='Khôi lỗi'?10:6,charm?PhuLuc.list[charm]?.el===3?'#ee7a2c':PhuLuc.list[charm]?.el===2?'#7fcdf0':'#fffdf4':undefined);bondWar?.feed(n);thuWar?.feed(n);if(arts.great.length)artWar?.feed(src,n,arts.great);if(critical||echo)bondWar?.spark(t);cue(label==='Lôi ấn'?'thunder':label==='Khôi lỗi'?'paw':label.startsWith('Kiếm')?'steel':'impact')
 if(test)damage[label]=(damage[label]||0)+n
 const kind=blade?'sword':label==='Lôi ấn'?'thunder':label==='Khôi lỗi'?'puppet':label==='Phù lục'?({bolt:'thunder'}[PhuLuc.list[charm]?.look]||(PhuLuc.list[charm]?.el===3?'fire':'normal')):'normal'
 // On a single tough target, add rapid blows of one kind into one readable number.
 // One spell over a crowd shows a single total.
 const solo=m.boss||test||m.elite,sum=critical?null:solo?fx.find(f=>f.on===m&&f.kind===kind&&!f.critical&&f.shown&&t-f.start<.3):
  fx.find(f=>f.kind===kind&&!f.critical&&f.shown&&!f.on&&(f.to===m&&t-f.start<.3||area&&f.area&&t-f.start<.2))
 // Every number rises at the same speed, so a free place at birth stays free.
 let place=[0,0]
 if(solo&&!sum){
  const live=fx.filter(f=>f.on===m&&f.shown&&t-f.start<1)
  place=[[0,0],[-54,0],[54,0],[0,24],[-54,24],[54,24],[0,-24],[-54,-24],[54,-24]].find(([x,y])=>
   live.every(f=>Math.abs(f.lane[0]-x)>50||Math.abs(f.lane[1]-42*(t-f.start)-y)>21))
  if(!place){const near=live.findLast(f=>!f.critical);if(near&&!critical){near.shown+=n;place=null}else place=[(variant%3-1)*54,24]}
 }
 if(sum)sum.shown+=n
 // Blows on a boss come in swarms: small sparks closer than a quarter second are left out so the body stays in view.
 // A charm brings its own burst.
 const bare=!!charm||!!duel&&!critical&&t-(duel.spark??-9)<.25
 if(duel&&!bare)duel.spark=t
 fx.push({bare,x:m.x,y:m.y,n,to:m,mark:m,near:charm||area?0:-8,on:solo?m:null,shown:sum||!place?0:n,lane:place||[0,0],start:t,area,charm,blade,critical,kind,impact:kind==='puppet'?'pu-impact-0'+(petId>8?[4,5,6,7,8][petId%5]:petId||6):'hit-'+(critical?'critical':kind)+'-'+'abc'[variant++%3]})
 if(src==='tay'&&!area&&!burning&&!echo)bo?.palm(m,n)
 if(!m.hp&&!test&&!duel&&!m.gone)fell(m)
 // Burning ticks are not blows, and an extra blow never brings another.
 if(!(area&&blade)&&!burning&&!echo){
  if(lucky(actor.leech))mend(actor.hp*.01)
  if(m.hp>0&&lucky(actor.stun)&&!(m.steady>t)){m.stun=Math.max(m.stun||0,t+(m.boss?.5:.8));m.steady=t+(m.boss?4:2)}
  if(m.hp>0&&lucky(actor.combo)){echo=true;hit(...struck);echo=false}
 }
 return critical
 }
 function fell(m){m.gone=true;bo?.fell(m,t);Luat?.dem('diet');if(m.elite)Luat?.dem('tinhanh');if(m.rare)Luat?.dem('hiem');cue(m.elite?"boom":"fall");const q=P.kill(m.elite,false,m.rare);if(P.personal?.last){apparel?.burst({x:m.x,y:m.y-lift},root);apparel?.dropped(t)};earned+=m.elite?5:1
 if(m.elite)pendingMove={id:'finisher',time:t}
 fx.push({...m,x:m.x+recoil(m),mark:null,q,start:t,life:1.3,death:'hit-enemy-death-'+'abc'[variant%3]});if(m.rare&&unlocked('van')){s.inc++;note('Yêu thú hiếm · +1 nhang')}
 if(m===keeper)descend()
 else if(!keeper&&s.depth.kills<RoadCore.gateKills(s.mapId,P.depth()))s.depth.kills++
 if(m.fire?.spread&&m.fire.until>t)for(const other of enemies())if(!other.fire)other.fire={...m.fire,spread:false}
 const lan=arts.on('dan-hoa')
 if(lan&&m.scorch)for(const other of enemies().filter(o=>o!==m&&!o.scorch).slice(0,lan)){other.scorch={...m.scorch,left:3,next:t+1};bo.leap(m,other)}
 }
 // Damage already counted through armour, so the bonded relic lands it as is.
 // nhe: đòn thường của linh thú, số nhỏ hơn chiêu.
 function bondStrike(m,n,kind='thunder',src='',nhe=false){
  if(m.hp<=0)return
  n=duel?duelTake(duel,n,{kiem:0,phu:1,tay:3,thu:7}[src]??5):Math.min(m.hp,Math.max(1,Math.round(n)))
  m.hp-=n;m.flash=t;flinch(m,nhe?8:15);if(src!=='thu')thuWar?.feed(n)
  const name=src==='thu'?'Linh thú':src?'Chiêu lớn':'Bản mệnh'
  if(test)damage[name]=(damage[name]||0)+n
  fx.push({x:m.x,y:m.y,n,mark:m,near:0,on:m.boss||test?m:null,shown:n,lane:[nhe?26:0,-24],start:t,critical:!nhe,bare:src==='thu',kind,impact:'hit-critical-'+'abc'[variant++%3]})
  if(!m.hp&&!test&&!duel&&!m.gone)fell(m)
 }
 const bondWar=typeof bondFight==='undefined'||!P.bond?null:bondFight(P,{ctx:c,slots,design,strike:bondStrike,cue,at,dueling:()=>!!duel,still:()=>reduced.matches,busy:()=>!!artWar?.busy(),lift:()=>arts.bao,
  icon:(x,y,size)=>{const img=images['bond-icon'];if(img?.naturalWidth){const u=img.naturalWidth/3;c.drawImage(img,2*u,2*u,u,u,x-size/2,y-size/2,size,size)}}})
 const hands=typeof donTay==='undefined'?null:donTay({ctx:c,slots,color:e=>Can.elements[e].color})
 const artWar=typeof chieuFight==='undefined'?null:chieuFight(P,{ctx:c,slots,strike:bondStrike,cue,at,feet:m=>sole(m),dueling:()=>!!duel,still:()=>reduced.matches,busy:()=>!!bondWar?.cast,touch:(...v)=>bo?.touch(...v)})
 // Sáu bộ công pháp: Chân ý và skill bị động có hình, ở js/bo-tran.js.
 const place=()=>{const p=motion?.sample(t,limit(),reduced.matches);return {x:p?.x??70,y:p?p.y-31:356,ground:p?.ground??387}}
 const bo=typeof boTran==='undefined'?null:boTran(P,{ctx:c,slots,strike:bondStrike,hit:(...v)=>hit(...v),land:v=>land(v),cue,at,feet:m=>sole(m),still:()=>reduced.matches,foes:()=>enemies(),mend,pose:place,
  say:v=>{if(tab<0)note(v)},armed:()=>blades(duel?.a||build()).length>0,count:()=>blades(duel?.a||build()).length,life:()=>hp/P.stats().hp,swing:path=>motion?.sword(t,0,path),shake:force=>{jolt={start:t,force}},home:x=>{cool[x.id]=t+.3},pet:(id,k,x,y)=>{
   const name='khoi-'+String(id).padStart(2,'0'),img=images[name]
   if(!img)squad.want(name)
   else if(img.naturalWidth)c.drawImage(img,k*256,2*256,256,256,x-37,y-61,74,74)
  }})
 P.thu.show(id=>!!thuHinh?.has(id))
 const thuWar=typeof thuTran==='undefined'||!thuHinh?null:thuTran(P,{ctx:c,strike:bondStrike,cue,at,squad,hinh:thuHinh,feet:m=>sole(m),still:()=>reduced.matches,
  // Hình tạm của đòn tay cho tới khi có tờ đạn riêng của linh thú.
  tia:(el,f,x,y,angle,gone)=>hands?.fly(0,Math.min(1,DonTay.tier(arts.level)),el,f,x,y,angle,gone),no:(el,u,x,y)=>hands?.burst(0,Math.min(1,DonTay.tier(arts.level)),el,u,x,y),
  heal:mend})
 const enemies=()=>mobs.filter(m=>m.hp>0&&m.x<=326).sort((a,b)=>a.x-b.x)
 function land(v){
  const {m,x,amt,name,bonus,count}=v,k=x.k,z=x.lines
  if(m.hp<=0)return
  if(m.elite)deed('kiemlon')
  const three=count>=3,five=count>=5
  const stack=cool['stack'+x.id]??={target:m,n:0}
  if(stack.target!==m){stack.target=m;stack.n=0}
  const seq=++stack.n
  const hits=cool['hits'+k]=(cool['hits'+k]||0)+1
  let mult=1
  if(k===8)mult=(1+.2*Math.min(5,seq-1))*(three&&(test||duel)?1.3:1)*(five&&seq%4===0?2:1)
  if(k===1&&three)mult=1.15
  if(k===3&&three){
   m.shred=Math.min(.3,(m.broken>t?m.shred:0)+.05);m.broken=t+5
   if(five)m.shared=t+5
  }
  const pierce=(z[5]||0)/100+(k===3?.2+(m.broken>t&&!(m.shared>t)?m.shred:0):0)
  const slash=(target,scale=1)=>hit(target,amt*scale*(target.hp<=target.max*.3?1+(z[8]||0)/100:1),name,false,0,k,bonus,undefined,pierce,(z[6]||0)/100)
  if(bo)mult*=bo.edge(x.id,m)
  const crit=slash(m,mult*arts.focus),others=enemies().filter(e=>e!==m)
  if(k===1&&five&&hits%5===0)slash(m)
  if(k===2){
   if(Math.random()<.1+(three?.2:0)+(z[9]||0)/100)slash(m)
   if(five&&hits%10===0)for(let i=0;i<3;i++)slash(m)
  }
  const duration=1+(z[10]||0)/100
  if(k===4){
   m.slow=t+2*duration
   if(three){m.chill=Math.min(3,(m.chill||0)+1);m.slow=t+(2+m.chill*.5)*duration}
   if(five&&m.chill===3){m.frozen=t+1.5*duration;m.chill=0}
  }
  if(k===5){
   const stacks=(m.fire?.stacks||0)+1
   m.fire={until:t+3*duration,next:m.fire?.next||t+1,spread:three,amt:amt*.24,name,stacks:Math.min(3,stacks)}
   if(!m.hp&&three)for(const e of others)if(!e.fire)e.fire={...m.fire,spread:false}
   if(five&&stacks>=3){m.fire.stacks=1;for(const e of enemies())if(Math.abs(e.x-m.x)<95)slash(e,1.5)}
  }
  if(k===6){v.passed=[m,...others.slice(0,three?4:2)];for(const e of v.passed.slice(1))slash(e);if(five)v.back=()=>v.passed.forEach(e=>slash(e))}
  if(k===7&&crit){
   fx.push({x:m.x,y:m.y,lightning:true,start:t});slash(m,.7)
   if(three)for(const e of others.slice(0,3))slash(e,.7)
   if(five&&!others.length)slash(m,1.4)
  }
  if(bo?.cut(x.id,m,amt,name)&&!v.big)cool[x.id]=t+.38
 }
 // Each blade keeps its foe until it falls. A blade looking for one takes the foe with the fewest
 // blades on it, nearest first, and leaves alone those the blows already in the air will finish.
 // Elites count as three foes, so they still draw a crowd.
 function pickFoe(x,foes,active){
  if(foes.length<2)return foes[0]
  const key=y=>'aim'+y.id,held=cool[key(x)]
  const actor=P.stats(),flying=new Map()
  for(const v of shots)if(!v.fired&&v.amt)flying.set(v.m,(flying.get(v.m)||0)+RoadCore.damage(actor,v.m.stats,actor.atk*v.amt*arts[v.x?'kiem':v.pet?'khoi':'tay']))
  const doomed=m=>(flying.get(m)||0)>=m.hp
  if(held?.hp>0&&foes.includes(held)&&!doomed(held))return held
  const load=m=>active.filter(y=>y!==x&&cool[key(y)]===m).length/(m.elite?3:1)
  const free=foes.filter(m=>!doomed(m)),near=free.length?free:foes
  // Trọng Nhạc grows with every blow on one body, so it goes for the biggest.
  const pick=x.k===8&&near.find(m=>m.elite)||near.reduce((a,m)=>load(m)<load(a)?m:a)
  return cool[key(x)]=pick
 }
 // A charm goes up as paper, turns at the top, then comes down on the foes.
 // turn, fall and land are seconds after the throw.
 const TOSS={up:.37,turn:.84,fall:1.14,land:1.95}
 // Soles of a foe: where shadows lie and charms come down.
 const sole=m=>m.y+(m.elite?34:21)
 // A painted scene standing on the ground, 4 by 4 cells. loop holds a stretch of it for a long life,
 // cells names the frames to play when the whole sheet is too much.
 const scene=(file,x,y,size,life,more)=>fx.push({scene:'phu-'+file,x,y,size,life,start:t,...more})
 // Small, brief and behind the foes, without smoke: the bodies must stay in plain sight.
 const bursts=[,['no-hoa',112,.4,[0,1,2,1,0]],['no-hoa',84,.34,[0,1,1,0]],,['no-han',112,.7,[1,2,3,4,4,3,14]],['no-kim',104,.6,[0,1,1,2,14]]]
 const burst=(id,x,y)=>{const [file,size,life,cells]=bursts[id];scene(file,x,y,size,life,{cells,behind:true})}
 // The bolt and its cloud pass behind the bodies as well.
 const bolt=(m,size,life,cells)=>scene('thien-loi',at(m),sole(m),m.boss?size*1.25:size,life,{cells,behind:true})
 const auras={3:['kim-cang',104,[6,11]],7:['hoi-xuan',100],9:['tat-phong',98,[4,11]]}
 const landAt=v=>v.look==='self'?.92:v.look==='bolt'?1.2:TOSS.land
 // The middle of the pack, so one burst covers as many as it can.
 const heart=()=>{const near=enemies();return near[near.length>>1]}
 function throwCharm(id,m){
  const v=PhuLuc.list[id],goal=v.look==='bolt'?enemies().reduce((a,e)=>e.max>a.max?e:a,m):heart()||m
  if(duel){duel.used++;save()}
  cue('paper');body.charm(t,id);deed('phu')
  fx.push({scroll:true,start:t,life:2.1,spell:id,m:goal,to:[at(goal),sole(goal)],targets:enemies().slice(0,(v.max||1)+arts.more)})
 }
 // Fires left by charms never stack: the strongest one stays and burns afresh.
 function kindle(m,id,v,k=1){
  const amt=(v.burn?.[0]||0)*(1+arts.linger)+(v.amt||0)*k*arts.linger/3
  if(amt&&m.hp>0)m.scorch={amt:Math.max(m.scorch?.amt||0,amt),left:v.burn?.[1]||3,next:t+1,id}
 }
 function charmLands(z){
  const v=PhuLuc.list[z.spell],[x,y]=z.to,force=arts.blast+(v.look==='self'?0:bo?.charm(x,y)||0)
  if(v.look==='self'){
   cue('cast')
   if(v.heal)mend(P.stats().hp*(duel?.08:v.heal),v.name+' phù',true)
   else cool[z.spell===9?'wind':'ward']=t+v.lasts
   return
  }
  if(arts.on('tran-phu'))for(const m of enemies())if(Math.abs(at(m)-x)<70)m.slow=Math.max(m.slow||0,t+(duel?Math.min(.8,arts.on('tran-phu')):arts.on('tran-phu')))
  const near=enemies().sort((a,b)=>(b===z.m)-(a===z.m)||Math.abs(at(a)-x)-Math.abs(at(b)-x)).slice(0,v.max+arts.more)
  if(v.look==='bolt'){
   cue('thunder')
   near.forEach((m,i)=>{if(i)bolt(m,88,.3,[6,7,8]);hit(m,v.amt*force*(i?v.chain:1),'Phù lục',true,z.spell);kindle(m,z.spell,v,i?v.chain:1)})
   return
  }
  cue('boom');blastAt=x
  if(v.look==='fall'&&!v.balls)burst(z.spell,x,y)
  for(const m of near){
   if(v.amt)hit(m,v.amt*force,'Phù lục',true,z.spell)
   if(m.hp<=0)continue
   kindle(m,z.spell,v)
   if(v.slow||v.sunder||v.stun)deed('tran')
   // A boss shakes the cold off between two throws, as it does with the water root.
   if(v.slow)m.slow=Math.max(m.slow||0,t+(duel?.8:v.slow)*arts.hold)
   if(v.sunder)m.sunder=t+v.lasts*arts.hold
   if(v.stun&&!(m.steady>t)){m.stun=Math.max(m.stun||0,t+(m.boss?.5:m.elite?.9:v.stun)*arts.hold);m.steady=t+(m.boss?4:2)}
  }
  blastAt=null
 }
 // The road uses feet and hand anchors, independent of the old field camera.
 const sheetKey=id=>'relic-'+String(id).padStart(2,'0')
 function startCast(id,m){
  const file=sheetKey(id),src='assets/sprites/'+file+'.webp'
  if(!images[file]){
   const img=images[file]=window.LinhLoad?.image(src)||new Image()
   if(!img.src)img.src=src
  }
  cool.cast={id,m,start:t,next:0,origin:handAt(t)}
  pendingMove={id:'relic',time:t};cue(id===11?'thunder':'cast')
 }
 // Three beats of one straight bolt of qi: at one foe, at several, or long gathered into one.
 // Higher levels swap in their own way for a beat when the foes suit it: see `modes` in js/don-tay.js.
 // kind is the body row, qi the row of idle-qi (its burst is three rows below).
 const beats=[
  {kind:'throw',name:'Đơn tia',form:1,qi:2,size:46,burst:62,amt:1},
  {kind:'sweep',name:'Phân tia',form:1,qi:1,size:42,burst:58,amt:1.2,many:true},
  {kind:'power',name:'Niệm tụ',form:1,qi:0,size:62,burst:96,amt:1.4,heavy:true}]
 let blows=0,braced=-9
 // The hand art rises by being used. A new rank or a new way gets a scene, the rest one quiet line.
 function practise(){
  const n=P.handRise()
  if(!n)return
  const way=DonTay.modes.find(v=>v.from===n&&n>1),rank=DonTay.tier(n)
  const text='Đòn thường lên cấp '+n
  if(way||n%BiTich.STEPS===1){if(!duel)bookFx('linh-ngo','tan',rank);cue('rise');note(text+(way?' · Mở '+way.name:' · '+BiTich.ranks[rank]))}
  else if(t>msg)note(text)
 }
 let charge=null,jolt=null
 function bareHand(m,swift=1){
  body.hand(t,realm())
  const known=unlocked('bao')?3:unlocked('chuong')?2:1
  combo=t-comboAt>1.8?0:(combo+1)%known
  comboAt=t
  deed('tay');deed('tay'+combo);if(!test)practise()
  const beat=beats[combo],lead=motion?.hand(t,beat.kind,Math.min(1,1/swift))??0
  const el=Can?Can.beat(s.root,blows++):null,tier=DonTay.tier(arts.level)
  const marks=beat.many&&!duel?enemies().filter(e=>e!==m&&Math.abs(e.x-m.x)<140).sort((a,b)=>Math.abs(a.x-m.x)-Math.abs(b.x-m.x)).slice(0,DonTay.foes[tier]-1+(arts.on('huyen-chuong')?1:0)):[]
  const others=duel?[]:enemies().filter(e=>e!==m),row=beat.many&&!duel&&arts.level>=17?DonTay.line(m,enemies(),...handAt(t)).slice(0,DonTay.foes[tier]):[m]
  const look=DonTay.pick(combo,arts.level,{big:!!(m.boss||m.elite||m.keeper),row:row.length,split:marks.length+1,others:others.length})
  // With the arm busy the faster bolt simply leaves later, so every tier lands on the same beat.
  // The finest thread is held back longest and still lands with the others.
  const base=DonTay.tiers[tier].dur,dur=DonTay.modes[look].dur||base,leave=t+(lead||.31-base)+base-dur
  charge=lead?{look,tier,el,start:t,lead:leave-t}:null
  const amt=beat.amt*arts.beats[combo]/(duel?1.2:1)
  const loose=(foe,more)=>shots.push({beat,look,tier,el,form:beat.form,speed:.31/dur,m:foe,start:leave,name:'Đòn thường',amt,...more})
  if(look===3){
   // One bolt runs the whole row: only the farthest is drawn, the rest fall as it passes.
   const [hx]=handAt(t),end=row.at(-1)
   for(const foe of row)loose(foe,{through:foe!==end,speed:.31/dur*(end.x-hx)/Math.max(20,foe.x-hx)})
  }else if(look===4)for(let i=0;i<3;i++)loose(m,{amt:amt/3,start:leave+(i-1)*DonTay.GAP,part:i<2})
  else if(look===5)for(const foe of [m,others.sort((a,b)=>b.hp-a.hp)[0]])loose(foe,{amt:amt/2})
  else for(const foe of [m,...marks])loose(foe)
  // Huyền Nguyên: tia nhỏ dội thêm, Niệm tụ xuyên ra sau, Hồi Nguyên khi xong ba nhịp.
  if(combo===0&&arts.on('ngung-nguyen'))loose(m,{amt:amt*arts.on('ngung-nguyen')/100,start:leave+.13,part:true})
  if(beat.heavy){
   const behind=others.sort((a,b)=>Math.abs(a.x-m.x)-Math.abs(b.x-m.x))[0]
   if(arts.on('tu-quang'))loose(behind||m,{amt:amt*arts.on('tu-quang')/100*(behind?1:.5),start:leave+.06,part:true,through:!!behind})
   if(arts.on('linh-thuan'))bo?.braced(t+1.5)
   if(arts.on('hoi-nguyen'))artWar?.hasten(arts.on('hoi-nguyen'))
  }
 }
 // What the spirit root adds to a bare hand. Swords, charms and relics never pass here.
 function rootTouch({m,el:e,amt,name},k){
  if(e===0&&!duel){
   const behind=enemies().filter(o=>o!==m&&o.x>=m.x&&o.x-m.x<140).sort((a,b)=>a.x-b.x)[0]
   if(behind)hit(behind,amt*.4*k,name,true)
  }
  if(e===1)mend(P.stats().hp*.012*k)
  // A boss shakes the chill off between two blows.
  if(e===2)m.slow=Math.max(m.slow||0,t+(duel?.35:1.5)*k)
  if(e===3&&!(m.fire?.until>t))m.fire={until:t+2.2,next:t+1,spread:false,amt:amt*.22*k,name,stacks:1}
  if(e===4)braced=t+2
 }
 function handLands(v){
  const {m,beat}=v,k=v.el==null?0:Can.share(s.root,v.el)
  fx.push({x:at(m),y:m.y,mark:m,near:-8,hand:v.look,tier:v.tier,qi:beat.qi+3,el:v.el,size:beat.burst*(duel?.65:1),start:t})
  if(beat.heavy)jolt={start:t,force:DonTay.tiers[v.tier].rung}
  // Three bolts in a chain are one blow: only the last one stuns, drains and carries the root.
  if(k&&!v.part)rootTouch(v,k)
  burning=!!v.part
  hit(m,v.amt,v.name,false,0,0,0,0,k&&v.el===0&&duel?.2*k:0)
  burning=false
  // The long gathered bolt throws common foes back and leaves them reeling. Bigger ones only slide.
  if(beat.heavy&&m.hp>0&&!m.boss&&!test){
   m.shove=t+.16;m.push=(m.keeper?30:m.elite?60:130)*(1+.6*(arts.beats[2]-1))
   if(!m.elite){m.reel=t+.4;m.swing=0;m.attack=false}
  }
 }
 const answerBlow=m=>{if(m.hp>0)hit(m,duel?12:2,'Phản kích')}
 // Mark on the hero for a foe's blow, at most five a second.
 function struckAt(m){
  if(t-lit<.2)return
  const guardian=squad.lead()
  lit=t;fx.push({x:guardian?guardian.x+16:78,y:guardian?guardian.y-24:m.y+4,sting:'hit-normal-'+'abc'[variant%3],start:t})
 }
 // Mọi lần hồi máu đi qua đây để người chơi thấy số. name rỗng là hồi lặt vặt, own là nguồn đã có cảnh hồi riêng.
 function mend(n,name='',own=false){
  const was=hp
  hp=Math.min(P.stats().hp,hp+n);Luc?.heal(t,hp-was,name,own)
 }
 // Giáp còn lại từ khôi lỗi và linh thú.
 const shield=()=>(squad.ward(t)?.n||0)+(thuWar?.giap(t)?.n||0)
 // Hiệu lực đang có trên người, xếp theo độ quan trọng. Thêm buff mới thì thêm một dòng ở đây.
 function buffs(){
  const out=[],add=(id,icon,text,note,until,dur)=>{if(until>t)out.push({id,icon,text,note,left:until-t,dur})}
  for(const [id,v] of [['thu',thuWar?.giap(t)],['khoi',squad.ward(t)]])
   if(v)out.push({id,icon:0,text:fmt(Math.ceil(v.n))+' giáp',note:v.name,left:v.until-t,dur:v.until-v.start,start:v.start,giap:v.n,own:v.own})
  add('ward',2,'−'+100*PhuLuc.WARD+'% đòn nhận',PhuLuc.list[3].name+' phù',cool.ward,PhuLuc.list[3].lasts)
  add('reflect',4,'Phản đòn',relicName(2),cool.reflect,3)
  add('wind',3,'+'+100*PhuLuc.WIND+'% tốc đánh',PhuLuc.list[9].name+' phù',cool.wind,PhuLuc.list[9].lasts)
  if(bo?.stance)add('pt',14,'Phân thần','Phi kiếm lượn liên tục',bo.stance.until,bo.stance.until-bo.stance.from)
  if(bo)add('khat',13,'Phi kiếm +'+arts.on('khat-huyet')+'% nhịp','Khát Huyết',bo.thirst,2)
  add('haste',13,'Phi kiếm ×2 nhịp',relicName(7),cool.haste,5)
  add('thuc',14,'+20% khôi lỗi',squad.haste.name,squad.haste.until,5)
  if(braced>t)add('braced',7,'−'+Math.round(10*Can.share(s.root,4))+'% đòn nhận','Thổ linh căn',braced,2)
  return out
 }
 // Hiệu lực xấu trên boss Vấn Đạo.
 function ailments(m){
  const out=[],add=(id,icon,text,until)=>{if(!(until>t))return;const d=(m.span??={})[id];if(!d||until>d.until+.01)m.span[id]={until,dur:until-t};out.push({id,icon,text,left:until-t,dur:m.span[id].dur})}
  add('sunder',8,'−'+100*PhuLuc.SUNDER+'% giáp',m.sunder)
  if(bo?.pierce(m))add('mang',8,'−'+Math.round(100*bo.pierce(m))+'% giáp',m.mang)
  add('shred',8,'−'+Math.round(100*(m.shred||0))+'% giáp',m.shared)
  add('me',12,'+'+Math.round(100*(m.meBy||0))+'% đòn nhận',m.me)
  add('stun',10,'Choáng',m.stun)
  add('slow',9,'Chậm',m.slow)
  add('fire',11,'Cháy',Math.max(m.fire?.until||0,m.scorch?m.scorch.next+m.scorch.left-1:0))
  return out
 }
 function incoming(m,n){
  const had=shield()
  if(braced>t)n*=1-.1*Can.share(s.root,4)
  if(cool.ward>t)n*=1-PhuLuc.WARD
  n=squad.absorb(n*arts.guard,t)
  if(bo)n=bo.shield(m,n)
  // Boss blows land one at a time; road foes gnaw, so there the same stats work as a share.
  if(duel){
   if(lucky(P.stats().dodge)){bondWar?.spark(t);note('Né tránh');return}
   if(lucky(P.stats().counter)){bondWar?.spark(t);answerBlow(m)}
  }else n*=1-(P.stats().dodge||0)/100
  if(cool.reflect>t){hit(m,3*n/P.stats().atk,'Bảo · Kính Phản');return}
  if(thuWar)n=thuWar.absorb(n,t,P.stats().hp,!!duel)
  if(had>shield())Luc?.absorbed(t)
  hp=Math.max(0,hp-n)
  if(hp<=0){const back=bondWar?.rescue(t);if(back){mend(P.stats().hp*back,Bond.label());cue('rise');note(Bond.label()+' cứu chủ')}}
  if(hp<=0){const back=bo?.rescue()||0;if(back){mend(P.stats().hp*back,'Huyết Bất Diệt');cue('rise');note('Huyết Bất Diệt · Đốt hồn đứng dậy')}}
  if(hp<=0&&(duel?.a||build()).treasure===10&&!cool.used10){
   cool.used10=true;mend(P.stats().hp*.5,relicName(10));startCast(10,m)
   for(const e of enemies())hit(e,5,'Bảo · Phượng Hoàn',true)
  }
 }
 function relicStep(id,target,due,dt){
  if(cool.equipped!==id){cool.cast=null;cool.haste=cool.reflect=0;cool.equipped=id}
  if(!id)return
  const [skill,cd]=Armory.skills[id]
  if(id===6&&!cool.used6&&hp<=P.stats().hp*.5){
   cool.used6=true;mend(P.stats().hp*.3,relicName(6));startCast(id,target)
  }else if(cd&&target&&due('cast'+id,cd)){
   startCast(id,target)
   if(id===2)cool.reflect=t+3
   if(id===7)cool.haste=t+5
  }
  const z=cool.cast
  if(!z)return
  const u=t-z.start
  if(u>[0,1.3,3,3,1,.95,1,5,1.75,4,1.2,1.8][id]){cool.cast=null;return}
  if(z.m?.hp<=0&&target&&[1,11].includes(id))z.m=target
  const m=z.m,deal=(e,v)=>hit(e,v,'Bảo · '+skill,true)
  if(id===3&&!duel)for(const e of enemies())e.x+=(m.x-e.x)*(1-Math.exp(-5*dt))
  if(id===1&&z.next<6&&u>=.15+z.next*.16&&m.hp>0){deal(m,1.5);z.next++}
  if(id===3&&z.next<6&&u>=z.next*.5){for(const e of enemies())if(Math.abs(e.x-m.x)<90)deal(e,1);z.next++}
  if(id===4&&!z.next&&u>=.39){if(duel)duel.events=[];for(const e of enemies())if(Math.abs(e.x-m.x)<100){e.stun=t+2;deal(e,6)}z.next++}
  if(id===5&&z.next<2&&u>=.35+z.next*.4){for(const e of enemies())deal(e,3);z.next++}
  if(id===8&&!z.next&&u>=1.3){for(const e of enemies())deal(e,8);m.mark=t+5;z.next++}
  if(id===9&&z.next<8&&u>=z.next*.5){for(const e of enemies())if(Math.abs(e.x-m.x)<105)deal(e,2);z.next++}
  if(id===11&&z.next<3&&u>=.42+z.next*.48){
   if(!z.next&&duel)duel.events=[]
   if(!z.next)for(const e of enemies().filter(e=>e!==m).slice(0,4))deal(e,3)
   deal(m,5);z.next++
  }
 }
 function paintRelic(hx,hy){
  const z=cool.cast
  if(!z)return
  const {id,m,origin:[ox,oy]}=z,u=t-z.start
  const [x,y]=m?[at(m),m.y-22]:[hx,hy]
  const frame=reduced.matches?7:Math.floor(16*(u/([0,1.3,3,3,1,.95,1,1,1.75,1,1.2,1.8][id])%1))
  if(id===8){
   const d=u-1,r=Math.min(1,Math.max(0,d/.3))
   c.save();c.translate(ox+(x-ox)*r,oy+(y-oy)*r);c.rotate(Math.atan2(y-oy,x-ox))
   const ok=design?.effect(c,'relic-shuttle-'+(d<0?'charge':d<.3?'pierce':'impact'),d<0?u:d<.3?d:d-.3,0,0,125)
   c.restore();if(ok)return
  }
  if(id===11){
   if(u<.42&&design?.effect(c,'relic-bamboo-charge',u*2,ox,oy,95))return
   if(u>=.42){
    const r=(u-.42)%.48
    c.save();c.translate((ox+x)/2,(oy+y)/2);c.rotate(Math.atan2(y-oy,x-ox))
    design?.effect(c,'relic-bamboo-arc',r,0,0,Math.hypot(x-ox,y-oy));c.restore()
    if(design?.effect(c,'relic-bamboo-impact',r,x,y,128))return
   }
  }
  const hero=[1,2,6,7,10].includes(id)
  const cx=id===5?hx+(340-hx)*Math.sin(Math.PI*u/.95):hero?hx:x
  const cy=id===1?hy-52:hero?hy:id===4?y-25-115*Math.max(0,1-u/.39):id===3||id===9?y-33:y
  tile(sheetKey(id),id===10?8:4,4,id===10?frame*2:frame,Math.floor(frame/4),cx,cy,hero?115:id===5?86:168)
 }
 // Why the last keeper won, for a while after the loss. It points at a slot and never opens a way around.
 function lostCard(){
  if(!lost||t-lost.at>14||t<lost.at)return ''
  return '<div class="gLost"><div><b>'+(lost.why==='time'?'Hết giờ, thủ vệ còn '+lost.left+'% máu':'Cạn khí huyết, thủ vệ còn '+lost.left+'% máu')+'</b><small>'+
   (lost.why==='time'?'Thiếu sát thương: tăng Pháp lực, Phá pháp':'Trụ không đủ lâu: tăng Khí huyết, Thể phách')+' · Ô yếu nhất: '+PersonalGear.slots[lost.slot]+'</small></div>'+btn('gslot:'+lost.slot,'Xem ô này',true)+'</div>'
 }
 // The keeper fell: go one deeper, or on to the map this depth unlocks.
 function descend(){
  keeper=null;Luat?.dem('xuong')
  const above=P.surpass(),opened=P.descend()
  if(opened){reset();cue('rise');note('Đã mở '+region()[0])}
  else{cue(above?'qua2':'qua1');note(above?'Vượt '+above.gap+' bậc · +'+above.inc+' nhang, +1 linh nang':'Xuống độ sâu '+P.depth())}
  save();hud()
 }
 // Lost to the foes or to the clock: back up one depth and keep farming there.
 function pushedBack(why='life'){
  if(keeper&&apparel)lost={at:t,why,left:Math.max(1,Math.ceil(100*keeper.hp/keeper.max)),slot:apparel.weakest(why)}
  const from=P.depth(),stay=keeper&&P.hold()
  if(!stay)P.ascend();keeper=null;pack=0;for(const m of mobs)m.hp=0;mobs=[]
  note(stay?'Chưa hạ được thủ vệ · Mặc thêm đồ rồi thử lại':from>1?'Đẩy lùi · Lên độ sâu '+P.depth():'Đẩy lùi')
 }
 function step(dt){
 if(editing)return

 arts=P.arts(duel?.a||build())
 if(guard>t)return
 if(duel){
  if(duel.dead){if(t>=duel.dead)finishDuel(duel,true);return}
  const boss=duel.m
  const delay=dt*(boss.stun>t?1:boss.frozen>t?.55:boss.slow>t?.3:0)
  duel.cast+=delay;duel.strike+=delay
  bossStep(duel,dt)
  if(!duel)return
 }
 const a=duel?.a||build()
 if(test){test-=dt;if(test<=0){
 test=0;s.records.unshift({name:(setName()&&setName()+' · ')+level()+' · '+a.ids.map(id=>'#'+id).join(' '),damage,dps:Math.round(Object.values(damage).reduce((u,v)=>u+v,0)/60),build:JSON.parse(JSON.stringify(a))});s.records.length=Math.min(8,s.records.length);partial=null;reset();tab=6;drawPanel();save();return}
 if(!mobs.length)mobs.push({x:275,y:360,stats:P.tower(floor).stats,hp:1e15,max:1e15,type:3,elite:true})
 }else if(!duel&&!keeper&&s.depth.kills>=RoadCore.gateKills(s.mapId,P.depth())){
 const stats=RoadCore.enemy(s.mapId,true,false,P.depth(),true)
 keeper={stats,look:mapFoes[s.mapId-1][3],x:383,born:t,y:349,hp:stats.hp,max:stats.hp,type:3,elite:true,keeper:true,until:t+G.seconds}
 mobs.push(keeper);pack=0;hp=P.stats().hp;lost=null;cue('boom');note('Thủ vệ độ sâu '+P.depth()+' · Khí huyết hồi đầy')
 }else if(!duel&&!keeper&&(spawn-=dt)<=0&&mobs.length<30){
 const soil=RoadCore.lands[s.mapId-1]
 if(!pack){
  const roll=Math.random()
  const calm=Steps?Steps.crowd(s):Infinity
  packKind=wave||calm<3?0:Steps?.wantsChief(s)?1:roll>=.97?2:roll>=.85-(soil.elite||0)?1:0
  pack=packKind||roll<.3?1:roll<.65?(roll<.47?2:3):(roll<.75?4:5)
  if(!packKind)pack=wave||Math.min(calm,Math.round(pack*(soil.crowd||1)))
  wave=0
 }
 const idx=s.mapId-1
 spawn=--pack?.24:Steps?.early(s)?Steps.PACE.spawn:1.3+idx*.04
 const elite=packKind>0,stats=RoadCore.enemy(s.mapId,elite,packKind===2,P.depth())
 if(Steps)stats.hp=Math.round(stats.hp*Steps.frail(s))
 const max=stats.hp
 serial++
 mobs.push({stats,look:mapFoes[idx][elite?3:serial%3],x:383,born:t,y:(elite?333:343)+Math.sin(serial*4)*(elite?16:22),hp:max,max,type:elite?3:serial%3,elite,rare:packKind===2})}
 const advancing=!test&&!mobs.some(m=>m.x<267)
 pace+=((advancing?1:0)-pace)*(1-Math.exp(-dt*5))

 const soil=RoadCore.lands[s.mapId-1]
 if(keeper&&t>keeper.until){cue('boom');pushedBack('time');hud();return}
 if(!test&&!duel)squad.array(mobs)
 for(const m of mobs)if(!test&&!duel){
 if(soil.heal&&!m.fire&&!m.scorch&&m.hp>0)m.hp=Math.min(m.max,m.hp+m.max*soil.heal*dt)
 if(m.shove>t)m.x=Math.min(326,m.x+dt*m.push)
 if(m.frozen>t||m.stun>t||m.reel>t)continue
 const rate=m.slow>t?.7:1
 // Mỗi con đi vào chỗ của nó; bị chặn lại phía sau vạch thì lùi ra.
 const rise=m.foot-sole(m);m.y+=Math.max(-dt*70,Math.min(dt*70,rise))
 if(m.x<m.halt-8)m.x=Math.min(m.halt,m.x+dt*150)
 else if(m.x>m.halt)m.x-=dt*rate*(soil.speed||1)*(35+(s.mapId-1)*4+pace*34+110*Math.max(0,1-(t-m.born)*2))
 else{
  // A blow lands on the third frame of each swing and carries the harm of the whole swing.
  const beat=m.keeper?1.3:m.elite?1.1:.9,was=m.swing??0
  m.attack=true;m.swing=was+dt*rate
  const lands=was<.3&&m.swing>=.3
  if(m.swing>=beat)m.swing-=beat
  if(!lands)continue
  cue('hurt');struckAt(m)
  if((m.anger=(m.anger||0)+beat*(P.stats().counter||0)/100)>=1){m.anger=0;bondWar?.spark(t);answerBlow(m);if(m.hp<=0)continue}
  const blow=beat*RoadCore.damage(m.stats,P.stats(),m.stats.atk),part=squad.block()/100
  squad.take(blow*part,t,false);incoming(m,blow*(1-part))}}
 if(hp<=0){cue('boom');hp=P.stats().hp;guard=t+(squad.lead()?.35:.85);if(!duel&&!test)pushedBack();return}
 hp=Math.min(P.stats().hp,hp+dt*P.stats().regen)
 for(const m of mobs)if(m.fire){
  const f=m.fire
  if(f.next<=t&&f.next<=f.until){f.next++;hit(m,f.amt*f.stacks,f.name,true,0,5)}
  if(t>f.until)m.fire=null
 }
 for(const m of mobs)if(m.scorch&&m.hp>0&&m.scorch.next<=t){
  const f=m.scorch;f.next++;burning=true;deed('dot')
  hit(m,f.amt,'Phù lục',true,f.id);burning=false
  if(--f.left<=0)m.scorch=null
 }
 summon()
 const visible=mobs.filter(m=>m.hp>0&&m.x<=326)
 const target=visible.find(m=>m.elite)||visible[0]
 const front=visible[0]
 squad.canh=thuWar?.canh?thuWar.than?2:1:0
 squad.step(dt,{t,a,arts,target,foes:visible,full:P.stats().hp,duel,test})
 function due(id,secs){if(cool[id]>t)return false;cool[id]=t+secs;return true}
 relicStep(a.treasure,target,due,dt)
 bondWar?.step(t,dt,target,visible.filter(m=>m.hp>0),()=>{pendingMove={id:'bond',time:t,file:SoulBond.relics[P.bond.b.main].file}})
 thuWar?.step(t,target,visible.filter(m=>m.hp>0),{hp,full:P.stats().hp,dt})
 const knTime=duel?.kn?t-duel.start:Infinity,knSwift=duel?.kn?.slow>knTime?.85:1
 const alone=bo?.holds(arts),active=blades(a),counts=Array(9).fill(0),pull=knSwift*P.stats().speed*(cool.wind>t?1+PhuLuc.WIND:1)*(1+(P.stats().flow||1))/2
 for(const x of active)counts[x.k]++
 if(bo){
  const nth=Array(9).fill(0),foe=target||{}
  bo.step(t,dt,{arts,foes:visible.filter(m=>m.hp>0),target,squad,pose:place(),dueling:!!duel,swords:!arts.heart||!['than','hon'].includes(arts.heart.id)?[]:active.map(x=>({x,amt:power(x,!!(test||duel),!duel&&foe.elite)*P.crowded(nth[x.k]++),every:P.period(x)*(cool.haste>t?.5:1)*arts.swift/pull,count:counts[x.k],bonus:x.lines[2]||0,name:'Kiếm #'+x.id}))})
 }
 // Great arts wait for a strong foe or a pack, and burn charms from the stock.
 if(arts.great.length||artWar?.cast){
  const alive=visible.filter(m=>m.hp>0)
  artWar?.step(t,duel?.kn?.lock>knTime?[]:arts.great,target,alive,{crowded:duel||test||alive.length>=3||alive.some(m=>m.elite),
   begin:push=>{pendingMove={id:'great',time:t,push}},more:id=>bo?.open(id)??1,
   pay:n=>{if(test)return true;if(!a.spell||!P.spend(n,a))return false;if(duel)duel.used+=n;spent+=n;return true}})
 }
 if(target){
 const swift=knSwift*P.stats().speed*(cool.wind>t?1+PhuLuc.WIND:1)
 // Vận pháp: tay và phù hưởng đủ, phi kiếm hưởng một nửa.
 const flow=P.stats().flow||1,quick=swift*flow
 if(due('hand',.83/quick/arts.quick))bareHand(front,quick*arts.quick)
 const nth=Array(9).fill(0)
 if(!alone)for(const [idx,x] of active.entries()){const share=P.crowded(nth[x.k]++);if((cool[x.id]??=t+idx*.12+(x.k===8?.9:0))<=t&&due(x.id,P.period(x)*(cool.haste>t?.5:1)*arts.swift*(bo?.hurry()??1)/(swift*(1+flow)/2))){
 const foe=duel||test?target:pickFoe(x,visible.filter(m=>m.hp>0),active)||target
 const form=body.sword(t,x.k,active.length);cue("swing");shots.push({form,count:counts[x.k],speed:(x.k===8?.62:x.k===1?1.18:1)*(1+(x.lines[11]||0)/100),bonus:x.lines[2]||0,m:foe,start:t,x,idx,name:'Kiếm #'+x.id,amt:power(x,!!(test||duel),!duel&&foe.elite)*share});deed('kiem');if(active.length>2)deed('kiem3')}}
 if(a.relic&&due('relic',5)){pendingMove={id:'relic',time:t};fx.push({x:target.x,y:target.y,lightning:true,start:t});hit(target,12,'Lôi ấn',true)}
 if(target.hp&&!(cool.paper>t)){
  const crowded=duel||test||visible.length>=s.threshold||arts.hunt&&visible.some(m=>m.elite),help=PhuLuc.list[a.aid],bar=hp/P.stats().hp
  // A helping charm answers a need: wounds, a strong foe or a pack.
  const useful=help&&(help.heal?bar<.65:crowded||visible.some(m=>m.elite)||visible.length>=3||help.look==='self'&&bar<.6)
  let act=0
  if(useful&&!(cool.aid>t)&&(test||P.spend(1,a,a.aid))){act=a.aid;cool.aid=t+help.every*arts.aid}
  else if(a.spell&&crowded&&due('spell',PhuLuc.EVERY/flow)&&(test||(lucky(arts.on('tiet-phu'))&&s.stock[a.spell]>0)||P.spend(1,a))){act=a.spell;spent++}
  if(act){cool.paper=t+.95;throwCharm(act,target)}
 }
 }
 motion?.update(t,realm(),visible.reduce((x,m)=>Math.min(x,m.x),Infinity),body.current(t),pendingMove)
 if(motion){
  const launched=shots.filter(v=>v.x&&v.start===t)
  if(launched.length){
   motion.sword(t,0,launched[0].form)
   const pose=motion.sample(t,limit(),reduced.matches)
   for(const v of launched)v.origin=swordOrbit(v.idx,t,pose.x,pose.y-31)
  }else if(mobs.length&&!bo?.holds(arts)){
   const inRange=target?0:Math.max(0,(Math.min(...mobs.map(m=>m.x))-326)/(35+(s.mapId-1)*4+pace*34))
   let next=Infinity,blade
   for(const x of blades(a)){
    const delay=Math.max(inRange,(cool[x.id]??t)-t)
    if(delay<next){next=delay;blade=x}
   }
   if(next>0&&next<=.29)motion.sword(t,next,body.nextPath(blade.k))
  }
 }
 if(pendingMove&&t-pendingMove.time>.85)pendingMove=null
 for(const v of shots)if(!v.origin&&!v.x&&!v.pet&&t>=v.start){
  v.origin=handAt(t);cue('cast')
  // The foe may have fallen while the arm was still drawing back.
  if(v.m.hp<=0&&front)v.m=front
 }
 for(const z of fx)if(z.scroll&&!z.origin&&t-z.start>=TOSS.up)z.origin=handAt(t)
 for(const z of fx)if(z.scroll&&!z.done){
  const v=PhuLuc.list[z.spell],age=t-z.start
  // The fall follows its foe, and picks another one while there is still time to turn.
  if(z.m.hp<=0&&age<TOSS.fall+.3)z.m=heart()||z.m
  if(z.m.hp>0)z.to=[at(z.m),sole(z.m)]
  if(!z.lit&&age>=(v.look==='self'?.6:TOSS.turn)){
   z.lit=true
   if(v.look!=='self')cue('flame')
   else{const [file,size,loop]=auras[z.spell];scene(file,0,0,size,v.lasts?v.lasts+.32:1.25,{loop,hero:true,spell:z.spell})}
   // The cloud gathers first and strikes when the harm lands.
   if(v.look==='bolt')bolt(z.m,132,.72,[0,2,4,6,7,8])
  }
  // Each ball strikes on its own. The first two also shake what they come down on; the harm still counts once, with the third.
  if(v.balls){
   const down=age>=TOSS.land?3:age>=TOSS.land-.17?2:age>=TOSS.land-.34?1:0
   if(down>(z.down||0)){
    z.down=down;blastAt=z.to[0]+[-50,50,0][down-1];burst(2,blastAt,z.to[1])
    if(down<3)for(const m of enemies())if(Math.abs(at(m)-blastAt)<46)flinch(m,12,'#ee7a2c')
    blastAt=null
   }
  }
  if(v.stun&&!z.burst&&age>=TOSS.land-.26){
   z.burst=true;let last=-99
   for(const m of z.targets.filter(m=>m.hp>0).sort((a,b)=>at(a)-at(b)))if(at(m)-last>44){last=at(m);scene('dinh-than',last,sole(m)+3,m.boss?150:m.elite?110:84,(m.boss?.5:m.elite?.9:v.stun)+.56,{loop:[6,11],quick:true,behind:true})}
  }
  if(age>=landAt(v)){z.done=true;charmLands(z)}
 }
 for(const v of shots)if(v.pet&&!v.origin&&t>=v.start){
  v.origin=squad.muzzle(v)||[70,360];cue('bowshot')
 }
 shots=shots.filter(v=>{
  const age=(t-v.start)*(v.speed||1)
  if(!v.fired&&age>=.31){if(v.x)land(v);else if(v.beat)handLands(v);else if(v.via)v.via(v.amt);else hit(v.m,v.amt,v.name,false,0,0,v.bonus,v.pet);v.fired=true}
  if(age>=.61&&v.back){v.back();v.back=null}
  return age<.68
 })

 for(const z of fx)if(z.q>=0&&!z.picked&&t-z.start>1.17){z.picked=true;cue(z.q>=3?"chest":"pickup")}
 if(duel&&!duel.m.hp){duel.killedAt=t;duel.dead=t+1.2;cue('fall');return}
 mobs=mobs.filter(m=>m.hp>0);fx=fx.filter(f=>t-f.start<(f.life||1))
 if(!duel&&!test&&t-begin>=20){
 const perHour=resources().map((v,i)=>Math.round(Math.max(0,v-sample[i])*3600/(t-begin)))
 s.farmStats[s.mapId]={ore:perHour.slice(0,5),herb:perHour[7],rare:perHour[8],used:Math.round(spent*3600/(t-begin))}
 sample=resources()
 s.rate=earned*60/(t-begin);s.kpm=(s.kills-startKills)*60/(t-begin);startKills=s.kills;s.usage=spent*60/(t-begin);if(!spent)s.plain=s.kpm;begin=t;spent=earned=0;save()}
 }
 // Charms in use and the gestures of the realm on show arrive quietly, ahead of their first use.
 let drawn=''
 function summon(){
  const a=duel?.a||build(),key=[realm(),a.spell,a.aid,a.treasure,...arts.great.map(v=>v.id),...bo?.art(arts)||[],DonTay.tier(arts.level),...squad.art(),...thuWar?.art()||[]].join()
  if(key===drawn||!window.LinhLoad?.quiet)return
  drawn=key
  window.LinhLoad.quiet([...[a.spell,a.aid].filter(Boolean).flatMap(PhuLuc.art),...Luc?.art||[],...squad.art(),...thuWar?.art()||[],...artWar?.art(arts.great,realm())||[],...bo?.art(arts)||[],...hands?.files([DonTay.tier(arts.level)])||[]].filter(n=>slots?.has(n)).map(slots.url).concat(window.LinhNguoi?.files(realm())||[],
   [a.treasure,build().treasure].filter(Boolean).map(id=>'assets/sprites/'+sheetKey(id)+'.webp')))
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const vd=window.vanDaoArt(c,reduced)
 const hidesRoad=new Set([1,2,4,5,7,10,13,15,18,19,23,27,30,31,...Canh.full])
 let alternate=false
 function paint(){
  // Rooms and full sheets hide the road completely; the fight goes on, nobody sees it.
  if(hidesRoad.has(tab)&&!duel&&!test)return
  // Behind the smaller sheets every other frame is enough.
  if(tab>=0&&!duel&&!test&&(alternate=!alternate))return
  const up=duel||test?0:lift
  c.save()
  if(up){
   // The first copy shows only under the dock, where the raised view ends.
   const bg=images['map-0'+s.mapId]||images['van-pass'],cut=1-(up+1)/640
   if(bg?.naturalWidth)c.drawImage(bg,0,bg.naturalHeight*cut,bg.naturalWidth,bg.naturalHeight*(1-cut),0,639-up,360,up+1)
   c.translate(0,-up)
  }
  world17(!!up)
  c.restore()
 }
 function world17(raised){
 const pray=tab===5,a=duel?.a||build(),frame=t*12
 const painted=!pray&&images['map-0'+s.mapId],bg=painted||images[pray?'retreat.jpg':'van-pass']
 if(!raised){c.fillStyle='#f5eedf';c.fillRect(0,0,360,640)}
 // A palm that lands hard shakes the ground, never the bodies.
 const k=jolt&&!reduced.matches&&t-jolt.start<.2?jolt.force*(1-(t-jolt.start)/.2):0
 c.save();if(k)c.translate(k*Math.sin(t*97),k*Math.cos(t*83))
 if(duel&&!duel.kn)vd.arena(t,duel)
 else if(bg.naturalWidth&&bg.naturalHeight)c.drawImage(bg,...k?[-3,-3,366,646]:[0,0,360,640])
 c.restore()
 if(!pray&&!duel&&!test&&!painted)mood()
 const ambient=reduced.matches||test?0:Math.floor(t*3)%4
 if(!pray&&!duel){
  c.globalAlpha=.45;tile('van-dev',4,4,ambient,3,191,209,138);c.globalAlpha=1
  // Bamboo in the foreground only suits the two bamboo maps once all six are painted.
  if(!painted||s.mapId===1||s.mapId===4){
   tile('van-dev',4,4,ambient,2,15,445,112)
   tile('van-dev',4,4,(ambient+1)%4,2,340,453,95,0,true)
  }
  const step=reduced.matches?0:Math.floor(t*5)%4
  if(root._frames!==ambient*10+step){
  root._frames=ambient*10+step
  const gate=el('.gate'),guide=el('.guide')
  if(gate?.style)gate.style.backgroundPositionX=ambient*100/3+'%'

  if(guide?.style)guide.style.backgroundPositionY=ambient*100/3+'%'
  }
 }
 // The room and its people are drawn in the panel, which covers all of this.
 if(pray)return
 // Motion in the landscape comes from the painted cells above.
 const rank=realm()
 const shadow=(x,y,w)=>{c.fillStyle='#1f302b30';c.beginPath();c.ellipse(x,y,w,4,0,0,7);c.fill()}
 const pose=motion?.sample(t,limit(),reduced.matches)
 const hx=pose?.x??70,hy=pose?pose.y-31:356
 bondWar?.back(t);artWar?.back(t);bo?.back()
 thuWar?.paint(t,pose?.ground??387,duel?0:pace,true)
 shadow(hx,pose?.ground??387,20-(pose?.h||0)*.15)
 squad.back(c,t,reduced.matches,pose?.ground??387)
 motion?.draw(c,pose,84,false,reduced.matches)
 if(!reduced.matches&&t-tierUp<.9)design?.effect(c,'realm-condense',(t-tierUp)*1.3,hx,hy,118)
 if(!reduced.matches&&t-ascended<2.96&&(world().low||!slots?.has('rise-gather'))){
  const u=t-ascended
  if(design)design.effect(c,u<1.2?'realm-condense':u<2?'realm-rise':'realm-settle',u<1.2?u:u<2?u-1.2:u-2,hx,hy,137)
  else if(u<2)Art.effect(c,12,u/2,hx,hy,119)
 }
 squad.fore(c,t,reduced.matches,pose?.ground??387)
 thuWar?.paint(t,pose?.ground??387,duel?0:pace)
 // Feet of a 4 by 4 scene are at y 440 of the 512 px cell.
 const stand=(file,k,x,y,size,foot=440)=>tile(file,4,4,Math.floor(k)%4,Math.floor(k)>>2,x,y-size*(foot/512-.5),size)
 function paintScene(z,f,hx,ground){
  const {loop,life}=z,[x,y]=z.hero?[hx,ground+3]:[z.x,z.y]
  // The bell thins out once it stands, so every move inside stays readable.
  c.globalAlpha=z.spell===3&&f>.9&&life-f>.3?Math.max(.32,1-(f-.9)*1.7):1
  if(reduced.matches){if(loop)stand(z.scene,loop[0],x,y,z.size);return}
  if(z.cells){
   if(f<life){c.globalAlpha=Math.min(1,(life-f)/(life*.3));stand(z.scene,z.cells[Math.floor(f*z.cells.length/life)],x,y,z.size);c.globalAlpha=1}
   return
  }
  let k=f*16/life
  if(loop){
   const [a,b]=loop,into=z.quick?a/22:a/16,out=(15-b)/14
   k=f<into?f/into*a:life-f<out?15-(life-f)*14:a+Math.floor((f-into)*11)%(b-a+1)
  }
  if(k<16)stand(z.scene,Math.max(0,k),x,y,z.size)
  c.globalAlpha=1
 }
 // The paper leaves the hand, grows as it climbs, burns at the top and turns into its element,
 // which comes straight down on the foes. All of it from painted cells.
 function paintCharm(z,f,hx,hy){
  if(z.done||f<TOSS.up)return
  const v=PhuLuc.list[z.spell],self=v.look==='self',[sx,sy]=z.origin||[hx-10,hy-52]
  const turn=self?.6:TOSS.turn,rise=Math.min(1,(f-TOSS.up)/(turn-TOSS.up)),ease=1-(1-rise)**2
  const topX=self?hx:Math.min(252,Math.max(duel?170:212,z.to[0]-12)),topY=self?hy-86:Math.max(172,sy-108)
  const x=sx+(topX-sx)*ease,y=sy+(topY-sy)*ease,flutter=Math.floor(f*13)%4
  const sheet=(k,x,y,w)=>tile(PhuLuc.paper(z.spell),8,5,k,(z.spell-1)%5,x,y,w)
  if(reduced.matches||f<turn)return void sheet(reduced.matches?0:flutter,x,y,34+(self?26:30)*ease)
  const marks=v.look==='rain'?z.targets.filter(m=>m.hp>0).map(m=>[at(m),sole(m)]):v.balls?[-50,50,0].map(d=>[z.to[0]+d,z.to[1]]):[z.to]
  const n=marks.length,lane=i=>n>1?(v.balls?[-24,24,0][i]:(i-(n-1)/2)*Math.min(30,110/n)):0
  if(v.stun){
   // One sheet of paper for each foe, laid at its feet.
   if(f<TOSS.fall)return void sheet(flutter,x,y,64)
   const u=Math.min(1,(f-TOSS.fall)/(TOSS.land-.2-TOSS.fall)),p=.35*u+.65*u*u*u
   marks.forEach(([tx,ty],i)=>{const x0=x+lane(i)*Math.min(1,u*3);if(u<1)sheet((flutter+i)%4,x0+(tx-x0)*p,y+(ty-14-y)*p,46)})
   return
  }
  const burnt=(f-turn)/.34
  if(burnt<1)sheet(4+burnt*4,x,y,self?60:66)
  if(self||v.look==='bolt')return
  const [body,tip]={0:['phu-roi-kim',481],2:['phu-roi-han',467],3:['phu-roi-hoa',484]}[v.el]
  const size=v.look==='rain'?50:v.balls?62:84
  if(f<TOSS.fall){
   const u=Math.max(0,(f-turn-.06)/(TOSS.fall-turn-.06))
   if(u)for(let i=0;i<(v.balls?3:1);i++)stand(body,u*5.99,x+(v.balls?lane(i)*u:0),y+size*.17,size,tip)
   return
  }
  marks.forEach(([tx,ty],i)=>{
   // Slow at first, then dropping. Three balls come down one after another.
   const land=TOSS.land-(v.balls?.34-.17*i:0),u=(f-TOSS.fall)/(land-TOSS.fall)
   if(u>=1)return
   const p=.35*u+.65*u*u*u,x0=x+lane(i)*(v.balls?1:Math.min(1,u*3)),y0=y+size*.17
   stand(body,6+Math.floor(f*14+i*3)%10,x0+(tx-x0)*p,y0+(ty-y0)*p,size,tip)
  })
 }
 // Fire burns behind the body with only low tongues in front; the ring of cold passes behind and before the feet.
 function clinging(m,behind=false){
  if(reduced.matches||m.hp<=0)return
  const x=at(m),big=m.boss?1.7:m.elite?1.3:1,foot=sole(m),k=Math.floor((t+m.y*.13)*12)%16
  const cling=(file,k,height,size,y)=>tile(file,8,2,k%8,k>>3,x,height-size*(y/256-.5),size)
  if(m.scorch||m.fire){
   // A boss keeps its flames in front, as before.
   if(m.boss){if(!behind)cling('phu-chay',k,foot+3,52*big,215)}
   else if(behind)cling('phu-chay',k,foot+1,60*big,215)
   else{const was=c.globalAlpha;c.globalAlpha=was*.8;cling('phu-chay',(k+7)%16,foot+4,26*big,215);c.globalAlpha=was}
  }
  if(m.slow>t&&!m.boss){
   const size=62*big,mid=foot-3
   c.save();c.beginPath();c.rect(x-size,behind?mid-size:mid,size*2,size);c.clip()
   cling('phu-han-bam',k,foot+7,size,215);c.restore()
  }
 }
 function mobSheet(m){const id='mob-'+slots?.foes[m.look];return images[id]?.naturalWidth?id:''}
 // What a foe is suffering from, drawn over its body.
 function ailing(m){
  if(reduced.matches||m.hp<=0)return
  const x=at(m),big=m.boss?1.7:m.elite?1.3:1,foot=sole(m),k=Math.floor((t+m.y*.13)*12)%16
  // y is the row of the 256 px cell that sits on the given height.
  const cling=(file,height,size,y)=>tile(file,8,2,k%8,k>>3,x,height-size*(y/256-.5),size)
  if(m.sunder>t||bo?.pierce(m))cling('phu-giap-nut',m.y,56*big,128)
  if(m.stun>t)cling('tr-choang',m.y-(m.elite?48:32),62*big,128)
 }
 // Hit poses in one flat colour, cut once per sheet.
 const pales=new Map()
 function pale(sheet,col,tint){
  const key=sheet+tint
  let node=pales.get(key)
  if(!node){
   const img=images[sheet],u=img.naturalWidth/6,v=img.naturalHeight/3
   node=document.createElement('canvas');node.width=u*2;node.height=v
   const g=node.getContext('2d')
   g.drawImage(img,u,v*2,u*2,v,0,0,u*2,v);g.globalCompositeOperation='source-in';g.fillStyle=tint;g.fillRect(0,0,u*2,v)
   pales.set(key,node)
  }
  return [node,(col-1)*node.width/2]
 }
 function enemy(m,death=0){
 if(m.boss&&duel?.kn)return KyAnh.paint(c,duel,t-duel.start,hx)
 if(m.boss)return vd.actor(duel,t,hx,hy,squad.lead()?.x??75,squad.block()||+!!squad.guard)
 const w=m.elite?92:57*(m.scale||1)
 const sheet=mobSheet(m)
 if(sheet){
  // Feet sit at y 244 of the 256 px cell; keep them on the shadow.
  const size=w*(m.elite?1.25:1.5),hurt=t-(m.kick?.at??-9)
  const [row,col]=death>.1||death&&m.elite?[2,3+Math.min(2,Math.max(0,Math.floor((death-.1)*10)))]:death?[2,2]:
   hurt<FLINCH.hold&&m.kick.hard?[2,2]:m.reel>t||hurt<FLINCH.hold+.09?[2,1]:
   m.attack&&m.swing<.6?[1,Math.floor(m.swing*10)]:[0,Math.floor((t+(m.born||0)*.7)*9)%6]
  tile(sheet,6,3,col,row,m.x,m.y+(m.elite?34:21)-size*116/256,size,0,!m.turn)
  const lit=death||hurt
  if(row===2&&col<3&&m.kick?.lit&&lit<.12&&!reduced.matches){
   const [node,sx]=pale(sheet,col,m.kick?.tint||'#fffdf4'),half=node.width/2,y=m.y+(m.elite?34:21)-size*116/256
   const was=c.globalAlpha
   c.save();c.globalAlpha=was*(m.kick?.tint==='#ee7a2c'?.45:1)*(lit<.04?.5:.5*(.12-lit)/.08*.6);c.translate(m.x,y);c.scale(-1,1);c.drawImage(node,sx,0,half,node.height,-size/2,-size/2,size,size);c.restore()
  }
  return
 }
 if(typeof(m.look)==='string'){
  const file=m.look[0]==='b'?'beasts':'spirits2',col=death?5:t-m.flash<.16?4:m.attack?2+Math.floor(t*4)%2:Math.floor(t*5+(m.born||0)*7)%2
  tile(file,6,4,col,+m.look[1],m.x,m.y,w*1.12,0,true);return
 }
 if(m.look!=null)m.type=m.look
 if(!death&&t-m.flash<.22&&images['van-foes'].naturalWidth){
  tile('van-foes',4,4,(t-m.flash)*4/.22,m.type,m.x,m.y,m.elite?92:57,0,true);return
 }
 tile(m.type<2?'spirits':'demons',6,6,death?death*12:frame,m.type%2*3+(death||t-m.flash<.08?2:m.attack?1:0),m.x,m.y,m.elite?92:57,0,true)}
 for(const z of fx)if(z.behind)paintScene(z,t-z.start,hx,pose?.ground??387)
 // Địch hàng sau nhào lên lúc ra đòn rồi lùi lại.
 const lunge=m=>m.dash&&m.attack&&m.swing<.6?m.dash*Math.sin(Math.PI*Math.max(0,m.swing)/.6):0
 const drawFoe=m=>{const x=m.x;m.x+=recoil(m)-lunge(m);try{shadow(m.x,sole(m),m.elite?25:16);
  // Smoke ring under a keeper: its centre is y 212 of the cell, on the ground.
  if(m.keeper&&images['thu-ve-khi']?.naturalWidth)tile('thu-ve-khi',8,2,reduced.matches?0:t*12%8,reduced.matches?0:Math.floor(t*1.5)%2,m.x,m.y+34-157*84/256,157)
  clinging(m,true);enemy(m);clinging(m);ailing(m);if(m.rare)design?.effect(c,"loot-rare-orbit",t%1,m.x,m.y,90)}finally{m.x=x}}
 // Ai đứng gần người xem hơn thì vẽ sau.
 for(const v of [...mobs.map(m=>({y:m.boss?388:sole(m),draw:()=>drawFoe(m)})),...squad.actors(c,t,reduced.matches),...thuWar?.actors(t,duel?0:pace)||[]].sort((a,b)=>a.y-b.y))v.draw()
 squad.bars(c);thuWar?.bars()
 for(const m of mobs){if(m.boss)continue
  // The keeper has a bar at the top; common foes show theirs only while being hit.
  if(m.keeper||!m.elite&&!test&&!(t-m.flash<1.5))continue
  if(!design?.hp(c,m.elite?'elite':'mob',m.x+recoil(m)-19,m.y-(mobSheet(m)?m.elite?52:43:37),38,6,m.hp/m.max)){c.fillStyle='#7f342b';c.fillRect(m.x-17,m.y-(mobSheet(m)?m.elite?50:41:35),34*m.hp/m.max,3)}}
 // Chân thân đứng sau lưng, thanh máu trên đầu sẽ che mặt nó nên xuống dưới chân.
 const life=thuWar?.than?(pose?.ground??387)+12:hy-44
 if(!design?.hp(c,'hero',hx-26,life,52,7,hp/P.stats().hp)){c.fillStyle='#245f51';c.fillRect(hx-24,life+2,48*hp/P.stats().hp,3)}
 Luc?.strip(hx-24,life-3,48,P.stats().hp)
 function orbit(i,time){
 return swordOrbit(i,time,hx,hy)
 }
 if(!bo?.holds(arts))blades(a).forEach((x,i)=>{
 if(shots.some(v=>v.x===x))return
 const [ox,oy]=orbit(i,t)
 tile('swords',3,3,(x.k-1)%3,Math.floor((x.k-1)/3),ox,oy,49,.45+.23*Math.sin(i+t*2))})
 for(const v of shots){
 const age=(t-v.start)*(v.speed||1)
 if(age<0||v.through||(!v.x&&v.fired))continue
 const path=d=>{
 const out=d<.31,part=out?d/.31:(d-.31)/.37
 const p=Math.min(1,Math.max(0,part)),u=v.beat?p:out?p*p*(1.6-.6*p):1-(1-p)**2
 const [ox,oy]=v.x?(out?(v.origin??=orbit(v.idx,v.start)):orbit(v.idx,v.start+d)):v.origin||[hx+7,hy-3]
 if(v.x)return flight(v.form,u,ox,oy,at(v.m),v.m.y,!out,((v.idx+1)%3-1)*Math.min(36,12*v.idx))
 if(v.beat)return [ox+(at(v.m)-ox)*u,oy+(v.m.y-oy)*u]
 if(!v.pet)return flight(v.form,u,ox,oy,at(v.m),v.m.y,false,0)
 return [ox+(at(v.m)-ox)*u,oy+(v.m.y-oy)*u-12*Math.sin(Math.PI*p)]}
 const [x,y]=path(age),[nx,ny]=path(Math.min(.68,age+.008))
 // The blade flies bare: any trail behind it hides its shape at this size.
 if(v.x){
 const facing=Math.atan2(ny-y,nx-x)+Math.PI/2
 const rest=.45+.23*Math.sin(v.idx+t*2)
 const blend=Math.min(1,age/.05,(.68-age)/.11)
 const angle=rest+Math.atan2(Math.sin(facing-rest),Math.cos(facing-rest))*blend
 tile('swords',3,3,(v.x.k-1)%3,Math.floor((v.x.k-1)/3),x,y,49+15*blend,angle)
 }
 else if(v.pet){
  c.save();c.translate(x,y);c.rotate(Math.atan2(ny-y,nx-x))
  if(!squad.dan(c,v,age))design?.effect(c,'pu-proj-05',age,0,0,40);c.restore()
 }
 else if(!reduced.matches&&bo?.bolt(Math.min(1,age/.31),x,y)){}
 else if(reduced.matches||!hands?.fly(v.look,v.tier,v.el,age/.31,x,y,Math.atan2(ny-y,nx-x),v.origin?Math.hypot(x-v.origin[0],y-v.origin[1])+8:1e3))qi(v.el,Math.min(5,age*6/.31),v.beat.qi,x,y,v.beat.size,Math.atan2(ny-y,nx-x))}
 if(charge&&!reduced.matches){
  const f=(t-charge.start)/charge.lead,past=t-charge.start-charge.lead
  if(past>=0||motion?.sample(t,limit(),false)?.id!=='hand')charge=null
  else if(arts.heart?.id!=='hoa')hands?.gather(charge.look,charge.tier,charge.el,f,...handAt(t))
 }
 paintRelic(hx,hy)
 bondWar?.front(t,hx,hy,pose?.ground??387);artWar?.front(t,hx,hy);bo?.front(t,hx,hy,pose?.ground??387);Luc?.aura(t,hx,(pose?.ground??387)+3);thuWar?.front(t,hx,pose?.ground??387)
 for(const z of fx){
 if(z.on)z.x=at(z.on)
 const body=z.mark&&!z.mark.boss?z.mark:null
 if(body?.hp>0||z.ix==null)z.ix=body?body.x+recoil(body)+z.near*(body.elite?1.6:1):z.x
 if(z.on)z.ix=body?z.ix:z.x
 let f=t-z.start;c.globalAlpha=Math.max(0,1-f*f)
 if(z.sting){if(!reduced.matches)design?.effect(c,z.sting,f,z.x,z.y,44);c.globalAlpha=1;continue}
 if(z.qi!=null){
  c.globalAlpha=1
  if(!reduced.matches&&!hands?.burst(z.hand,z.tier,z.el,f,z.ix,z.y)&&f<.42){qi(z.el,f*6/.42,z.qi,z.ix,z.y+(z.qi===3?21-z.size*.2:0),z.size)}
  c.globalAlpha=1;continue
 }
 if(z.scroll){
  c.globalAlpha=1;paintCharm(z,f,hx,hy)
 }else if(z.scene){
  if(!z.behind)paintScene(z,f,hx,pose?.ground??387)
  c.globalAlpha=1
 }else if(z.lightning){
 if(f>.46){c.globalAlpha=1;continue}
 tile('van-rare',4,4,Math.min(3,f*4/.46),1,z.x,z.y-55,150)
 }else if(z.q!==undefined){
 // The body is seen falling first; the ink takes it once it lies down.
 if(f<.6){
  const x=z.x;z.x+=(z.elite?0:6)*(1-(1-Math.min(1,f/.22))**2)
  c.globalAlpha=Math.min(1,(.6-f)/.16);shadow(z.x,sole(z),z.elite?25:16);enemy(z,f+.001);z.x=x
 }
 f-=.32;c.globalAlpha=f<0?0:Math.max(0,1-f*f)
 if(f<0){}else if(!reduced.matches&&design){
  design.effect(c,z.death,f,z.x+(z.elite?0:6),z.y+8,z.elite?100:68)
  if(z.q>=0)design.effect(c,f<.35?'loot-drop':'loot-land',f<.35?f:f-.35,z.x,z.y+9,52)
 }else if(f>=.16&&f<.66&&!reduced.matches)tile('van-fx',4,4,(f-.16)*8,2,z.x,z.y,z.elite?88:60)
 if(z.q>=0&&f>=.35){
  c.globalAlpha=1
  if(!reduced.matches&&design){
   if(z.q>=3)design.effect(c,'loot-rare-orbit',f-.35,z.x,z.y-9,70)
   else design.effect(c,'loot-ground-ring',f-.35,z.x,z.y+9,46)
   if(f>.72)design.effect(c,'loot-absorb',(f-.72)*1.4,z.x,z.y-10,64)
  }
  if(z.q<=4)design?.effect(c,'loot-beam-r'+z.q,reduced.matches?.45:(f-.35)*1.85,z.x,z.y+9,85)
  tile(z.q===4?'van-rare':'van-loot',4,4,Math.min(3,(f-.35)*6.1),z.q%4,z.x,z.y-10,z.q>=3?61:39)
 }
 }else{if(z.bare){}else if(z.kind==='sword'&&!z.critical&&!reduced.matches){if(f<.42)tile('kiem-khi',8,2,f*8/.42,1,z.ix,z.y,52)}
  else if(design&&!reduced.matches&&z.impact){
   design.effect(c,z.impact,f,z.ix,z.y,z.critical?86:z.area?75:54)
   if(z.critical)design.effect(c,'status-crit',f,z.ix+22,z.y-24,28)
  }else if(z.charm)Art.effect(c,11,f/.38,z.ix,z.y,58)
 else if(z.blade){if(!design?.effect(c,'hit-sword-a',f,z.ix,z.y,z.critical?86:64))Art.effect(c,z.blade-1,f/.32,z.ix,z.y,64)}
 else if(f<.32)tile('van-fx',4,4,f*4/.32,z.area?1:0,z.ix,z.y,z.area?83:58)
 const nx=z.x+(z.lane?.[0]||0),ny=z.y-28-42*f+(z.lane?.[1]||0)-(z.on?.boss?z.on.tall?74:18:0)
 if(z.shown===0){c.globalAlpha=1;continue}
 if(!design?.damage(c,fmt(z.shown??z.n),nx,ny,z.critical,f,360,z.kind)){c.font='bold 15px Georgia';c.lineWidth=3;c.strokeStyle='#fff9ea';c.strokeText(fmt(z.shown??z.n),nx-10,ny);c.fillStyle='#8a3223';c.fillText(fmt(z.shown??z.n),nx-10,ny)}}
 c.globalAlpha=1}
 Luc?.paint(t,hx,hy-46)
 }
 let last=0,refresh=0,airAt=0
 // The fight that opens the story. Shown once to a new cultivator, and again from the settings.
 function prologue(){
  busy=true
  if(!s.root)window.LinhLoad?.quiet?.(Trac?.urls()||[])
  window.LinhMoDau.play(()=>{busy=false;if(s.path)s.path.intro=1;save();hud()})
 }
 // Three questions that settle the spirit root. Once per life; old saves may put it off.
 let rootLater=false
 function testRoot(){
  busy=true
  Trac.play(r=>{
   busy=false;rootLater=true
   if(r&&!s.root){
    s.root=r
    if(r.kind===2){
     const p=world()
     if(p.plants.length<15){p.plants.push(0,0,0);s.root.land=3}else p.gold+=120
    }
    Can.use(s.root);dirty=true;note(Can.title(r)+' đã thức tỉnh');cue('bell')
   }
   save();hud()
  },{later:!(s.path?.intro===1&&s.path.seen===1)})
 }
 function loop(now){
 requestAnimationFrame(loop)
 if(s.path?.intro===0&&window.LinhMoDau&&!busy&&!window.LinhLoad?.busy)prologue()
 else if(Trac&&!s.root&&!rootLater&&!busy&&!window.LinhLoad?.busy&&tab<0&&!duel&&!test&&!editing&&!gained&&!root.querySelector('.chapterScroll'))testRoot()
 if(document.hidden||busy||window.LinhLoad?.busy){last=now;return}
 if(now-last<(reduced.matches?33:15))return
 const dt=Math.min(.1,(now-last)/1000);last=now
 if(duel?.kn){
  const f=duel
  f.acc=(f.acc||0)+dt*knSpeed
  while(f.acc>=1/60&&duel===f&&!gained){f.acc-=1/60;t+=1/60;step(1/60)}
 }else{t+=dt;if(!gained)step(dt)}
 skStep(dt)
 advance()
 if(tab<0&&!duel&&!test&&!editing&&!gained&&!root.querySelector('.chapterScroll')&&!Sk?.ban&&apparel?.next()){
  tab=25;gearFrom=-1;popAt=t;panel.scrollTop=0;hud();drawPanel()
 }
 Luc?.step(t,buffs(),duel?ailments(duel.m):[],(258-(duel||test?0:lift))/6.4,!!duel)
 paint()
 if(forgeView)paintForge()
 if((tab===19||tab===5||tab===13)&&now>=airAt&&!reduced.matches&&!world().quiet&&!world().low){
  airAt=now+1000/30
  window.drawOutdoorAir?.(panel.querySelector('.outdoorAir'),t,tab===19)
 }
 if(tab===5)paintShrine()
 if(tab===30)Vien?.frame()
 if(tab===3||tab===26||tab===18&&(!profilePage||profilePage===3)){
  const portrait=panel.querySelector('.hStand canvas,canvas.cThien')?.getContext?.('2d')
  if(portrait){portrait.clearRect(0,0,512,512);window.LinhNguoi.sit(portrait,realm(),t,256,476,540,{still:reduced.matches,color:rootColor()})}
 }
 if((tab===7||tab===12)&&P.bond?.b.brew&&t>refresh){
  const clock=panel.querySelector('.bClock'),left=P.bond.b.brew.end-Date.now()
  if(clock){if(left>0)clock.textContent=Bond.clock(left);else drawPanel()}
 }
 if(tab===10&&world().queue.length&&t>refresh){
  const q=world().queue[0],left=Math.max(0,q.end-Date.now()),secs=Math.ceil((left+(q.more||0)*(q.ms||0))/1000)
  const bar=panel.querySelector('.kilnClock progress'),clock=panel.querySelector('.kilnClock b')
  if(bar&&clock){bar.value=bar.max-left;clock.textContent=(secs<3600?Math.floor(secs/60):Math.floor(secs/3600)+':'+String(Math.floor(secs/60)%60).padStart(2,'0'))+':'+String(secs%60).padStart(2,'0')}
 }
 if(t>refresh){refresh=t+(duel?.2:.75);hud();showPower()
 if(P.personal?.kindle(Date.now())){P.merit(0);cue('rise');note('Lư hương đã nâng · Khí vận lên được tới '+(P.personal.cap()===Infinity?'vô hạn':P.personal.cap()));save();if(tab===5)drawPanel()}
 else if(tab===5&&s.personal?.altarEnd){const clock=panel.querySelector('.aClock');if(clock)clock.textContent=altarClock(Math.max(0,s.personal.altarEnd-Date.now()))}
 if(tab===18&&profilePage===1){
  const life=panel.querySelector('.hLife')
  if(life)life.textContent='Khí huyết '+fmt(hp)+' / '+fmt(P.stats().hp)
 }
 if(tab===18&&!profilePage&&panel.querySelector('.hScene')?.dataset?.pending!==packKey()&&!panel.matches?.(':active'))drawPanel()
 if((tab===25||tab===27)&&apparel?.changed()&&!panel.matches?.(':active'))drawPanel()
 if(([2,3,7,9,10,13,16,26,29].includes(tab)||([4,11].includes(tab)&&Khoi.view.page!==2))&&stockKey!==inventoryKey()&&!panel.matches?.(':active')&& !panel.querySelector(':focus-visible'))drawPanel()
 if((tab===4||tab===11)&&Khoi.view.page===2){
  const tickets=panel.querySelector('.puTickets')
  if(tickets)tickets.textContent=s.lenh
 }
 if(tab===0&&!bulk||tab===1){
  if(tab===1){
   const forge=el('[data-r=forge]')
   forge.textContent=forgeLabel()
  }
 const counts=[s.paper,s.ink,s.herb,s.rare,s.tickets,...s.ore]
 panel.querySelectorAll('.gem').forEach(node=>{
 const [kind,id]=node.dataset.r.split(':')
 if(kind!=='info'&&kind!=='ore'&&kind!=='item')return
 const v=kind==='item'?world().herbs[+id]:counts[+id+(kind==='ore'?5:0)],badge=node.querySelector('em')
 if(badge.textContent!==String(v)){
 badge.textContent=v
 node.setAttribute('aria-label',node.title+' '+v)
 if(kind==='info'&&detail===+id||kind==='item'&&bagPick[0]===+id)el('.itemCard [data-count]').textContent=v
 }
 })
 }
 if(tab===5){
 const go=el('.gearOdds')
 if(apparel&&go?.dataset&&+go.dataset.level!==s.level){go.innerHTML=apparel.odds();go.dataset.level=s.level}
 const bar=el('article progress')
 if(bar){bar.max=P.need();bar.value=s.qi
 el('article h3').textContent='Cơ Duyên '+s.level+' · '+Math.min(s.qi,P.need())+' / '+P.need()
 el('article p').textContent=fortuneEta()+' · '+s.inc+' nhang'}
 }}
 if(t>msg)el('output').textContent=''
 }
 function resume(){
  if(duel)return
  if(editing){editing=false;tab=22;drawPanel()}
  sample=resources()
  const now=Date.now(),seconds=Math.min(28800,Math.max(0,Math.floor((now-s.last)/1000))),minutes=Math.floor(seconds/60)
  const before=resources(),n=P.offline(now)
  Luat?.date();Luat?.away(seconds/60)
  sample=resources();startKills=s.kills;begin=t;spent=earned=0
  const recovered=warning
  save();hud()
  if(recovered&&!warning)note(recovered)
  if(n){
   // A short switch between tabs keeps its reward but does not cover the screen.
   if(seconds<120)return note('Vắng '+awayTime(seconds)+' · Diệt '+n+' quái, đã cộng thưởng')
   receipt={n,minutes,seconds,changes:resources().map((v,i)=>v-before[i])}
   if(!busy&&!test){
    if(tab!==15)returnTab=tab
    tab=15;panel.scrollTop=0;drawPanel()
    if(!reduced.matches)Canh.run(panel)
   }else note('Đã nhận thưởng · '+n+' quái')
  }
 }
 document.addEventListener('visibilitychange',()=>document.hidden?save():resume())
 window.addEventListener('pagehide',()=>{if(!document.hidden)save()});resume();requestAnimationFrame(loop)
})
