// Pure combat math shared by Road, Vấn Đạo and the training target.
const RoadCore=(()=>{
 const names=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
 const health=[
  [100,110,120,130,140,150,160,170,180,195,210,230,250],
  [350,450,600,750],[1100,1450,1900,2400],
  [10000,16000,25600],[100000,160000,256000]]
 const ranks=health.map((row,realm)=>row.map((hp,tier)=>Object.freeze({
  realm,tier,hp,atk:Math.round(hp*.3),def:Math.round(hp*.1),regen:hp/100,
  crit:5,critDamage:1.7,speed:1,spirit:[6,12,24,48,96][realm],
  name:names[realm]+' '+(realm?['sơ kỳ','trung kỳ','hậu kỳ','đại viên mãn'][tier]:'tầng '+(tier+1))
 })))
 function hero(s){
  const realm=Math.max(+!!s.up,s.coreRealm||0),row=ranks[realm]
  const tier=realm?Math.floor(s.xp*row.length/100):Math.floor(s.xp*12/100)
  return row[Math.min(row.length-1,Math.max(tier,s.coreTier||0))]
 }
 function suppression(from,to){
  const d=Math.max(2,to)-Math.max(2,from)
  return d>0?.4**d:1.25**(-d)
 }
 function damage(attacker,target,raw,modifier=1,extraDef=0){
  const force=attacker.force||attacker.atk
  return raw*force/(force+Math.max(0,target.def+extraDef))*
   suppression(attacker.realm,target.realm)*modifier
 }
 function strike(a,coefficient,bonus=0,rng=Math.random){
  const critical=rng()*100<Math.min(75,a.crit+bonus)
  return {critical,raw:a.atk*coefficient*(critical?a.critDamage:1)}
 }
 // One trait per map, so no single build suits them all. Foes grow with depth without limit.
 const lands=[
  {name:'Quái đông, máu thấp',hp:.75,crowd:1.5},
  {name:'Giáp gấp 3',def:3},
  {name:'Quái nhanh, đánh đau',atk:1.35,speed:1.5},
  {name:'Quái tự hồi máu',heal:.03},
  {name:'Kháng 45% phù',charm:.55},
  {name:'Nhiều tinh anh',elite:.2}]
 function enemy(map,elite,rare,depth=1,gate=false){
  const base=ranks[0][[0,2,4,6,9,12][map-1]],land=lands[map-1]
  return {realm:0,hp:Math.round(base.hp*(rare?4:elite?2:.5)*(land.hp||1)*RISE[map-1]*(gate?GATE.hp[map-1]:1)*1.15**(depth-1)),
   atk:base.atk*(rare?.8:elite?.6:.3)*(land.atk||1)*1.03**(map-1)*1.05**(depth-1),def:base.def*(rare?1:elite?.8:.3)*(land.def||1)}
 }
 // Kills before the keeper of the next depth shows up, its bulk on each map, and seconds allowed to beat it.
 // Each map starts well above the last one's first depth.
 const RISE=[1,2.3,3.2,4,3.8,5]
 const GATE={kills:50,first:[10,20,25,25,25],hp:[4,4,4,4,10,4],seconds:40,open:5}
 // Cảnh giới cao nhất người chơi lên được: 4 là Hóa Thần, đổi thành 3 thì lại dừng ở Nguyên Anh.
 // proof: ải Vấn Đạo phải thắng trước khi lên cảnh giới đó.
 const PEAK=4,proof={4:50}
 // Trên đường mở bản đồ thì ít yêu hơn. Qua độ sâu mở bản đồ kế rồi thì đủ số.
 const gateKills=(map,depth=1)=>depth<GATE.open?Math.min(GATE.kills,GATE.first[map-1]??GATE.kills):[10,25][map-1]??GATE.kills
 // How much harder a boss of each realm hits a hero of a lower one, shown on the boss page. Damage comes from
 // the build and lasting comes from the gear, so this stops a usual set of any build and lets the best one through.
 const BRUNT=[1,1,2,3,6]
 function boss(n){
  const group=Math.floor((n-1)/10),i=(n-1)%10,r=Math.min(4,group<3?group:group<6?3:4)
  const row=ranks[r],base=row[r<3?Math.floor(i*(row.length-1)/9):group>=8?2:(group-3)%3]
  const step=n>90?n-81:i
  // Core Formation bosses after the first expect the hero's bonded relic at the tier of that stage.
  const bonded=group===2&&i?1/(1-[.15,.2,.27,.35][Math.min(3,Math.floor(i*4/10))]):1
  const endurance=[30,136,225,269,715,716,800][Math.min(group,6)]
  // Bosses of a realm grow with the gear heroes of that realm wear.
  const geared=1+([0,.4,.8,1.6,.55,3.2][Math.min(group,5)])*(group>5?1:Math.min(1,i/3))
  // The first three of a realm are also met from the realm below, so they are bulkier there.
  const wall=[,,[3.6,2.3,1.75],[2.6,1.7,1.26]][group]?.[i]||1
  return {realm:r,name:base.name,hp:Math.round(base.hp*(endurance+step)*bonded*geared*wall*(typeof BiTich==='undefined'?1:BiTich.bulk(n))),def:base.def*(1+step*.035),atk:base.atk*(1+step*.035)*(r?2.5:1)}
 }
 // Which cultivator a foe is a match for: the first depth where its health (before the trait of the
 // land) stops one of that stage without gear. Measured with tests/depth-balance.js on map 6.
 const PEERS=[[4,1,0],[7,1,1],[10,1,2],[13,1,3],[19,2,0],[22,2,1],[26,2,2],[30,2,3],[46,3,0],[52,3,1],[57,3,2],[73,4,0],[79,4,1],[84,4,2]]
 const stage=(realm,tier)=>realm?14+(realm-1)*4+tier:tier+1
 function peer(map,depth){
  const base=ranks[0][[0,2,4,6,9,12][map-1]].hp*.5*RISE[map-1]*1.15**(depth-1)
  const d=1+Math.log(base/PEER_HP)/Math.log(1.15)+1e-9
  const at=PEERS.findLast(v=>d>=v[0])||[0,0,Math.max(0,Math.min(12,Math.round(12+(Math.min(1,d)-1)*.72)))]
  return {realm:at[1],tier:at[2],stage:stage(at[1],at[2]),name:ranks[at[1]][at[2]].name}
 }
 const PEER_HP=362.5
 function number(n){
  for(const [scale,suffix] of [[1e9,'B'],[1e6,'M'],[1e3,'K']])if(n>=scale)return Math.floor(n*10/scale)/10+suffix
  return String(Math.ceil(n))
 }
 return {hero,ranks,suppression,damage,strike,enemy,lands,RISE,GATE,gateKills,PEAK,proof,boss,peer,stage,number,BRUNT}
})()

// Persistent progression. No DOM or wall clock inside reward rolls.
function readRoadSave(raw){
 try{
  const data=JSON.parse(raw)
  if(!data||!Array.isArray(data.sets)||!Array.isArray(data.bag)||!Array.isArray(data.ore))return null
  if(data.kyNhan&&typeof KyNhan!=="undefined"&&!KyNhan.valid(data.kyNhan))delete data.kyNhan
  if(data.depth!=null&&!validDepth(data.depth))return null
  if(data.version===8&&['stage','mapId','highestMap','last','lastSettledAt','bossCleared','rewardClaimed','bossBest','history','farmStats','starter'].some(k=>data[k]==null))return null
  if(data.sach!=null&&!BiTich.valid(data.sach))return null
  // The four manuals of old and their fragments, still present in earlier saves.
  if(data.owned!=null&&!(Array.isArray(data.owned)&&data.owned.every(v=>Number.isInteger(v)&&v>=0&&v<=5))||
   data.parts!=null&&!(Array.isArray(data.parts)&&data.parts.length===6&&data.parts.every(v=>Number.isSafeInteger(v)&&v>=0)))return null
  const {s}=cultivate(data),num=n=>Number.isFinite(n)&&n>=0
  const int=n=>num(n)&&Number.isSafeInteger(n)
  const list=(a,max)=>Array.isArray(a)&&a.every(v=>int(v)&&v<=max)
  const counts=(a,n)=>list(a,Number.MAX_SAFE_INTEGER)&&a.length===n
  const valid=r=>r&&int(r.floor)&&r.floor>=1&&num(r.time)&&num(r.hp)&&r.hp<=100&&typeof r.win==='boolean'&&typeof r.signature==='string'
  if((s.coreRealm!=null&&(!int(s.coreRealm)||s.coreRealm>4))||(s.coreTier!=null&&(!int(s.coreTier)||s.coreTier>=RoadCore.ranks[Math.max(+!!s.up,s.coreRealm||0)].length))||s.version!==8||!int(s.mapId)||!s.mapId||s.mapId>s.highestMap||s.highestMap!==s.stage+1||
   !int(s.bossCleared)||s.rewardClaimed!==s.bossCleared||!int(s.lastSettledAt)||!int(s.starter)||![s.fraction??0,s.charmFraction??0].every(v=>num(v)&&v<1)||
   !s.bossBest||typeof s.bossBest!=='object'||Array.isArray(s.bossBest)||!Object.values(s.bossBest).every(valid)||
   !Array.isArray(s.history)||!s.history.every(valid)||!s.farmStats||typeof s.farmStats!=='object'||Array.isArray(s.farmStats)||
   !Object.values(s.farmStats).every(v=>v&&counts(v.ore,5)&&[v.herb,v.rare,v.used].every(int)) )return null
  if(![s.last,s.threshold,s.stage,s.level,s.qi,s.kills,s.xp,s.seq,s.paper,s.ink,s.rare,s.herb,s.inc,s.tickets].every(int)||
   !s.level||s.threshold<1||s.threshold>8||s.stage>5||s.xp>100||![s.rate,s.kpm??0,s.plain,s.usage].every(num)||
   !counts(s.ore,5)||!counts(s.stock,PhuLuc.list.length)||s.phu!=null&&!list(s.phu,PhuLuc.list.length-1)||!counts(s.pity,2)||!BiTich.valid(s.sach)||
   s.sets.some(b=>b.treasure!=null&&(!int(b.treasure)||b.treasure>11||b.treasure&&(!s.treasures[b.treasure]||b.relic)))||
   !KhoiLoi.valid(s.khoi)||!LinhThu.valid(s.thu)||!int(s.lenh)||!KhoiLoi.validDay(s.ngay)||
   ![0,1].includes(s.set)||s.sets.length!==2||!s.sets.every(b=>list(b.ids,s.seq)&&BiTich.validWorn(s,b.phap)&&
    KhoiLoi.validTeam(s.khoi,b.doi)&&PhuLuc.valid(b.spell??NaN,'cong')&&PhuLuc.valid(b.aid,'tro'))||
   !s.bag.every(x=>int(x.id)&&x.id<=s.seq&&int(x.k)&&x.k>=1&&x.k<=9&&int(x.q)&&x.q<=4&&
    num(x.power)&&num(x.cost)&&x.lines&&typeof x.lines==='object'&&Object.keys(x.lines).every(k=>/^(?:[0-9]|1[0-2])$/.test(k))&&Object.values(x.lines).every(num))||
   !Array.isArray(s.records)||!s.records.every(r=>num(r.dps)&&typeof r.name==='string'&&!/[<>]/.test(r.name)&&r.damage&&typeof r.damage==='object'&&Object.keys(r.damage).every(k=>!/[<>]/.test(k))&&Object.values(r.damage).every(num)))return null
  const ids=new Set(s.bag.map(x=>x.id))
  if(ids.size!==s.bag.length||s.sets.some(b=>b.ids.some(id=>!ids.has(id))))return null
  return data
 }catch{return null}
}
function validDepth(d){
 const row=a=>Array.isArray(a)&&a.length===6&&a.every(v=>Number.isSafeInteger(v)&&v>=1&&v<=1000)
 return typeof d==='object'&&row(d.at)&&row(d.best)&&d.at.every((v,i)=>v<=d.best[i])&&
  Number.isSafeInteger(d.kills)&&d.kills>=0&&d.kills<=RoadCore.GATE.kills
}
function cultivate(old={},random=Math.random,onGather,credit,gearRandom){
 // Ryan 25/12/2026: chỉ dùng một bộ, phần đổi bộ để dành làm tính năng riêng. Bộ còn lại vẫn nằm trong save.
 const oneSet=true
 const presets=()=>({ids:[],phap:BiTich.bare(),doi:[],spell:1,relic:false})
 const traits=['Công','Thu kiếm','Bạo kích','Đánh boss','Tinh anh','Xuyên giáp','Sát thương bạo kích','Quái thường','Kết liễu','Liên kích','Thời gian hiệu ứng','Tốc bay','Tiết kiệm thần thức']
 const limits=[15,12,9,24,26,18,32,25,30,15,40,20,1]
 // Power, seconds, spirit, stage, ore, talent and resonance.
 const types=[null,
 [100,1.2,1,0,6,'Thu kiếm nhanh','Công +15%','5 đòn tạo kiếm ảnh'],
 [62,.6,2,1,8,'10% liên kích','Thêm 20% liên kích','10 đòn tạo 3 ảnh'],
 [200,1.6,2,3,12,'Xuyên 20% giáp','Mỗi đòn phá 5% giáp, tối đa 30%','Cả đội hưởng phá giáp'],
 [150,1.3,2,2,10,'Làm chậm 30%','Tích hàn khí','3 tầng đóng băng, boss giảm tốc'],
 [215,1.5,3,3,14,'Đốt 3 giây','Lửa lan khi địch chết','3 tầng gây nổ'],
 [165,.9,3,4,16,'Xuyên thêm 2 địch','Xuyên thêm 2 địch','Đánh lần hai khi về'],
 [300,1.4,4,5,18,'Bạo kích gọi sét','Lan tới 3 địch','Dội sét lên địch đơn'],
 [900,3.5,6,5,24,'Cùng mục tiêu +20% mỗi đòn, tối đa 100%','Đánh boss +30%','Đòn thứ 4 nhân đôi']]
 const period=x=>(types[x.k]?.[1]||1.35)*(1-(x.lines[1]||0)/100)
 // From the sixth blade of one kind on, each hits for a third, so one cheap sword cannot fill every slot.
 const crowded=n=>n>=5?.35:1
 const scale=(k,q)=>Math.round(types[k][0]*(1+.2*q))
 const relicCost=b=>b.treasure?[0,3,2,2,3,3,0,3,4,5,0,3][b.treasure]||0:2*!!b.relic
 const s=Object.assign({stage:0,kills:0,qi:0,level:1,inc:0,ore:[0,0,0,0,0],paper:3,herb:0,rare:0,ink:0,stock:[0,10,0],threshold:4,auto:true,xp:0,up:false,tickets:0,pity:[0,0],set:0,sets:[presets(),presets()],bag:[],seq:0,rate:0,plain:0,usage:0,last:Date.now(),records:[],relic:false},old)
 PhuLuc.pad(s)
 s.cinnabar=Number.isSafeInteger(s.cinnabar)&&s.cinnabar>=0?s.cinnabar:3
 s.reserve=[0,20,50,100].includes(s.reserve)?s.reserve:20
 // Saves from before the thirteen steps existed keep everything open.
 const steps=typeof KhaiMo==='undefined'?null:KhaiMo
 if(steps&&!steps.valid(s.path))s.path=steps.all()
 const roots=typeof LinhCan==='undefined'?null:LinhCan
 if(roots&&s.root!=null&&!roots.valid(s.root))delete s.root
 const study=typeof NghienCuu==='undefined'?null:NghienCuu
 if(study&&s.study!=null&&!study.valid(s.study))delete s.study
 const aid=e=>roots?roots.craft(s.root,e):0
 const opened=id=>!steps||steps.has(s,id)
 const maps=[
 ['Thanh Trúc Lâm','Giấy · chu sa · thảo cơ bản',12,[90,10,0,0,0],0],
 ['Hắc Thiết Sơn','Khoáng Phàm và Hạ · Tử Hầu Hoa',16,[78,20,2,0,0],0],
 ['Yêu Thú Cốc','Yêu hạch · linh kiện · Ngọc Tủy Chi',20,[64,27,8,1,0],0],
 ['Bách Thảo Viên','Sơn Tủy · thảo vụn · Bạch Liên',24,[52,31,14,3,0],.005],
 ['Hỏa Vân Động','Ma Tinh · mực · khoáng Thượng',30,[42,33,18,6,1],.01],
 ['Trúc Cơ Bí Cảnh','Độc Tinh · dược liệu quý · khoáng Cực',0,[32,34,22,10,2],.024]]
 // One rotation, shared by the map, combat, report and save progression.
 const bosses=[
  ['Sơn Nhạc','Chấn Địa','Giậm đất hai nhịp · khôi lỗi chắn bớt',.86,0,'quake',7],
  ['Thiết Nham','Thiết Bích','Tăng 80 giáp trong 3s · đòn mạnh phá giáp',1.6,0,'armor',9],
  ['Cuồng Phong','Tam Liên Trảo','Ba lần vồ cách nhau 0,45s · dùng khôi chắn',2.5,2,'claw',7],
  ['Xích Diệm','Hỏa Vũ','Bắn ba hỏa cầu · kháng 45% sát thương phù',3.4,0,'fire',8],
  ['Cự Linh','Thú Triều','Gọi hai linh thú lao tới · phù phá từng bóng',4.5,0,'summon',8],
  ['Thanh Mộc','Hồi Xuân','Hồi 6% trong 3 nhịp · hỏa phù ngắt hồi',5.4,1,'heal',8],
  ['Kim Cang','Bát Môn','Khiên giảm 60% trong 8 đòn · ưu tiên nhiều kiếm',6.6,0,'shield',10],
  ['Lôi Quân','Thiên Phạt','Sét đánh xa xuyên nửa chắn · cần nhiều Thủ',7,2,'bolt',9],
  ['Huyền Ảnh','Ảnh Sát','Ẩn thân giảm 25% sát thương · suy yếu 3s sau đâm',9,2,'shadow',8],
  ['Ma Tôn','Ma Kiếp','Phóng ma nhận · dưới 50% máu tăng tốc và gọi ma ảnh',10.2,3,'demon',8]
 ]
 function tower(n){
  const index=(n-1)%10,round=Math.floor((n-1)/10)
  const [name,skill,hint,scale,lord,kind,period]=bosses[index]
  const stats=RoadCore.boss(n),brunt=stats.realm>RoadCore.hero(s).realm?RoadCore.BRUNT[stats.realm]:1
  return {index,round,name,skill,hint,lord,kind,period,stats,max:stats.hp,
   armor:stats.def,brunt,power:stats.atk/30*brunt,attack:6}
 }
 if(s.version==null){
  const cleared=Math.ceil(s.stage/2)
  if(s.up)s.stage=5
  Object.assign(s,{version:8,mapId:s.stage+1,highestMap:s.stage+1,bossCleared:cleared,
   rewardClaimed:cleared,bossBest:{},farmStats:{},lastSettledAt:s.last,history:[],starter:s.seq?36:Math.min(36,s.kills)})
 }
 // Saves from before depth existed keep every map they had opened.
 s.depth??={at:maps.map(()=>1),best:maps.map((_,i)=>i+1<s.highestMap?RoadCore.GATE.open:1),kills:0}
 const depth=(id=s.mapId)=>s.depth.at[id-1]
 // Độ sâu đã qua tính theo mốc mở bản đồ hiện tại, nên save cũ được mở ngay.
 while(s.stage===s.highestMap-1&&s.highestMap<maps.length&&s.depth.best[s.highestMap-1]>=RoadCore.GATE.open){
  if(s.mapId===s.highestMap){s.mapId++;s.depth.kills=0}
  s.stage=s.highestMap++
 }
 function selectMap(id){
  if(!Number.isInteger(id)||id<1||id>s.highestMap)return false
  if(id!==s.mapId)s.depth.kills=0
  s.mapId=id;s.kpm=s.rate=s.usage=s.plain=s.fraction=s.charmFraction=0
  return true
 }
 // Beating the keeper goes one deeper. The next map opens the first time depth 10 is reached.
 function descend(){
  const i=s.mapId-1,d=s.depth
  d.at[i]=Math.min(1000,d.at[i]+1);d.best[i]=Math.max(d.best[i],d.at[i]);d.kills=0
  if(s.mapId!==s.highestMap||s.mapId>=maps.length||d.at[i]<RoadCore.GATE.open)return false
  s.stage=s.mapId;s.highestMap=s.mapId+1
  return selectMap(s.highestMap)
 }
 // Hụt thủ vệ trên đường mở bản đồ thì đứng lại và giữ nửa số yêu, không bị lùi.
 function hold(){
  if(s.mapId!==s.highestMap||depth()>=RoadCore.GATE.open)return false
  s.depth.kills>>=1;return true
 }
 function ascend(){
  const i=s.mapId-1
  s.depth.at[i]=Math.max(1,s.depth.at[i]-1);s.depth.kills=0
 }
 // First win over a keeper two or more stages above: incense and a bag. Call before descend.
 function surpass(){
  const h=stats(),d=depth()
  if(d<s.depth.best[s.mapId-1])return null
  const gap=RoadCore.peer(s.mapId,d).stage-RoadCore.stage(h.realm,h.tier)
  if(gap<2)return null
  const inc=5*Math.min(10,gap)
  s.inc+=inc;personal?.gift(1)
  return {gap,inc}
 }
 const duelReward={tickets:5,lenh:2,inc:3,qi:100}
 function record(r){
  if(r.floor>s.bossCleared+1||!Number.isSafeInteger(r.floor)||r.floor<1)return
  const prev=s.bossBest[r.floor]
  if(!prev||r.hp<prev.hp||r.hp===prev.hp&&r.time<prev.time)s.bossBest[r.floor]=r
  s.history.unshift(r);s.history.length=Math.min(30,s.history.length)
  if(r.win)bond?.won(r.floor,r.floor>s.rewardClaimed)
  if(r.win&&r.floor>s.rewardClaimed){
   BiTich.reward(s,r.floor)
   s.rewardClaimed=s.bossCleared=r.floor;s.tickets+=duelReward.tickets;s.lenh+=duelReward.lenh;s.inc+=duelReward.inc;merit(duelReward.qi);personal?.loot("first");return true
  }
  if(r.win)personal?.loot("repeat")
  return false
 }
 // Khôi lỗi: dữ liệu và luật ở js/khoi-loi.js.
 KhoiLoi.migrate(s,{owned:s.owned||[],parts:s.parts||[]})
 s.pity=[...s.pity]
 BiTich.attach(s)
 const khoi=KhoiLoi.attach(s,{random,build:()=>build(),realm:()=>Math.max(+!!s.up,s.coreRealm||0),
  saving:id=>BiTich.saving(s,build(),id),study:()=>study?.puppet(s)||1})
 khoi.day(Date.now())
 // Linh thú: dữ liệu và luật ở js/linh-thu.js.
 LinhThu.migrate(s)
 const thu=LinhThu.attach(s,{random:Math.random,now:Date.now,realm:()=>Math.max(+!!s.up,s.coreRealm||0)})
 const personal=typeof PersonalGear==='undefined'?null:PersonalGear.attach(s,credit,gearRandom)
 const pick=n=>Math.floor(random()*n), build=()=>s.sets[s.set],worn=(v,b=build())=>{const w=BiTich.body(s,b,study?study.boost(s,b,v):v,b.ids.length),life=khoi.perks(b).life;return life>1?{...w,hp:w.hp*life}:w},stats=()=>worn(personal?personal.stats(RoadCore.hero(s)):RoadCore.hero(s)),cap=(b=build())=>RoadCore.hero(s).spirit+BiTich.spirit(s,b)+Math.floor(personal?personal.stats(RoadCore.hero(s)).sense||0:0)
 s.treasures=Array.from({length:12},(_,i)=>!!s.treasures?.[i])
 const crowns=s.bag.filter(x=>x.k===9)
 if(crowns.length){
  s.treasures[11]=true
  s.legacyCrowns=[...(Array.isArray(s.legacyCrowns)?s.legacyCrowns:[]),...crowns]
  for(const b of s.sets){
   if(crowns.some(x=>b.ids.includes(x.id))&&!b.treasure){b.treasure=11;b.relic=false}
   b.ids=b.ids.filter(id=>!crowns.some(x=>x.id===id))
  }
  s.bag=s.bag.filter(x=>x.k!==9)
 }
 // Relics wait, sealed, for Core Formation. The bamboo sword is a bonded relic and never fills this slot.
 const bond=typeof SoulBond==='undefined'?null:SoulBond.attach(s,()=>RoadCore.hero(s))
 function sealRelics(){if(bond)for(const b of s.sets)if(!bond.open()||SoulBond.relics[b.treasure])b.treasure=0}
 sealRelics()
 if(bond&&personal){personal.extra=bond.lines;bond.touch=personal.touch}
 // Swords forged before the rebalance take the new power and cost once.
 if(s.swordRev!==2){
  for(const x of s.bag)if(x.forged&&types[x.k]){x.power=scale(x.k,x.q);x.cost=types[x.k][2]-(x.lines?.[12]||0)}
  s.swordRev=2
 }
 for(const x of s.bag)if(!x.forged){x.power=Math.max(x.power,scale(x.k,x.q));x.cost=types[x.k][2];x.forged=true}
 const blades=(b=build())=>s.bag.filter(x=>b.ids.includes(x.id))
 const spiritCosts=b=>[blades(b).reduce((t,x)=>t+x.cost,0),Number(!!b.spell)+Number(!!b.aid),KhoiLoi.costOf(b.doi),relicCost(b)]
 // What the pages worn in a set do for every kind of blow.
 const arts=(b=build())=>BiTich.arts(s,b,cap(b)-cost(b),b.ids.length)
 // Deeds done in person count towards pages waiting to be learned.
 let afar=false
 const learned=(ev,n)=>{const done=!afar&&BiTich.count(s,ev,n);if(done)api.ready=done}
 // One more bare-handed blow. Returns the new level of the hand art when it has just risen.
 const handRise=()=>afar?0:BiTich.rise(s)
 const cost=b=>spiritCosts(b).reduce((sum,n)=>sum+n,0)
 function fitSets(){
  let changed=false
  for(const b of s.sets)while(cost(b)>cap(b)){
   changed=true
   if(b.ids.length>1)b.ids.pop()
   else if(b.treasure)b.treasure=0
   else if(b.relic)b.relic=false
   else if(b.doi.length)b.doi.pop()
   else if(b.aid)b.aid=0
   else if(b.spell)b.spell=0
   else b.ids.pop()
  }
  return changed
 }
 const need=()=>40*s.level*s.level
 // At the ceiling of the altar the bar stays full and the surplus comes back as incense.
 function merit(n){
  s.qi+=n
  const cap=personal?personal.cap():Infinity
  while(s.level<cap&&s.qi>=need()){s.qi-=need();s.level++}
  if(s.level>=cap&&s.qi>=need()+20){const over=Math.floor((s.qi-need())/20);s.qi-=20*over;s.inc+=over}
 }
 // Offers up to n sticks, never more than the altar can take.
 function offer(n){
  let used=0
  while(used<n&&s.inc>0&&(s.level<(personal?personal.cap():Infinity)||s.qi<need())){s.inc--;used++;merit(20)}
  return used
 }
 function rates(l=s.level,id=s.mapId){
  const weights=maps[id-1][3].map((w,i)=>w*(1+.025*Math.min(19,l-1))**i)
  const sum=weights.reduce((a,b)=>a+b)
  return weights.map(w=>100*w/sum)
 }
 // Deeper foes carry more ore and rarer herbs, up to three times as much.
 const richness=()=>Math.min(3,1+.05*(depth()-1))
 // Treo máy: phần nguyên liệu còn lại trên mỗi quái so với tự đánh. Linh nang và nhang có mức riêng.
 const AWAY={paper:.08,scrap:.08,ink:.08,rare:.06,ticket:.06,part:.05}
 // -1 means no ore. Zero is a real common drop.
 function kill(elite=false,idle=false,rare=false){
 s.kills++;bond?.gain(elite,rare)
 // Only foes slain in person bring cultivation, and only in the first steps.
 if(!idle){steps?.kill(s,rare?5:elite?3:1,elite||rare);if(elite)s.elites=(s.elites||0)+1}
 const iron=opened('kiem')
 if(iron)s.starter=Math.min(37,s.starter+1)
 const id=s.mapId
 if(opened('khoi')&&s.kills%10===0){
  if(random()<(idle?AWAY.part:.65))s.khoi.part++
  if(id===3&&random()<(idle?.08:.8))s.khoi.part++
  if(aid(4)&&random()<aid(4)*(idle?AWAY.part:.65+.8*(id===3)))s.khoi.part++
 }
 // Away from the game foes leave incense instead of merit, so fortune only rises by hand.
 if(!idle&&opened('van'))merit(elite?5:1)
 let q=-1
 const chance=(idle ? .008 : elite ? .60 : .12)*([2,5].includes(id)?1.25:1)*richness()
 if(iron&&random()<chance){
  let r=random()*100
  q=rates().findIndex(v=>(r-=v)<0)
  if(q<0)q=maps[id-1][3].findLastIndex(w=>w>0)
 }
 // Before the first forge, guarantee one common ore every six kills if behind.
 if(iron&&!s.seq&&s.starter<=36&&s.starter%6===0&&s.ore[0]<s.starter/6){
  if(q>0)s.ore[0]++
  else q=0
 }
 // Khoáng Thượng và Cực chỉ rơi khi tự tay đánh.
 if(q>2&&idle)q=-1
 if(q>=0)s.ore[q]++
 const scrolls=opened('phu'),brews=opened('dan')
 const draw=(id===1?.25:.15)*(idle?AWAY.paper:1)
 if(scrolls&&random()<draw)s.cinnabar++
 if(brews&&onGather)onGather(id,elite,idle)
 if(scrolls&&random()<draw)s.paper++
 if(brews&&id>=2&&random()<(id===4?.18:.1)*(idle?AWAY.scrap:1))s.herb++
 if(id>=5&&random()<(id===5?.18:.12)*(idle?AWAY.ink:1))s.ink++
 if(random()<maps[id-1][4]*richness()*(idle?AWAY.rare:1))s.rare++
 if(opened('van')&&random()<(idle?.13:.08))s.inc++
 khoi.fall(idle?AWAY.ticket:1,{ve:opened('phap'),lenh:opened('khoi')})
 if(!idle&&opened('do'))personal?.loot(rare?'boss':elite?'elite':'normal')
 return q}
 function forge(q,k){
 if(!types[k]||!Number.isInteger(q)||q<0||q>4)return
 let n=types[k][4]
 if(s.ore[q]<n||s.stage<types[k][3]||s.bag.length>=120)return
 const weights=[30,25,20,15,10,10,10,10,10,k===2?12:0,[4,5].includes(k)?12:0,8,k>=5?3:0],lines={}
 for(let j=0;j<=Math.floor(q/2);j++){
 let r=random()*weights.reduce((a,b)=>a+b),i=weights.findIndex(v=>(r-=v)<0)
 weights[i]=0
 const f=random(),tier=f<.75?0:f<.97?1:2
 const range=i>=5?[Math.ceil(limits[i]*[.2,.45,.75][tier]),Math.ceil(limits[i]*[.4,.7,1][tier])]:[[[3,6],[7,10],[11,15]],[[3,5],[6,9],[10,12]],[[1,3],[4,6],[7,9]],[[5,9],[10,16],[17,24]],[[6,10],[11,18],[19,26]]][i][tier]
 lines[i]=range[0]+pick(range[1]-range[0]+1)}
 s.ore[q]-=n
 if(aid(0))s.ore[q]+=Math.floor(n*aid(0)+random())
 const back=BiTich.skill(s,'luyen-khoang'),keen=BiTich.skill(s,'tinh-khi')
 if(back&&random()<back)s.ore[q]+=n>>1
 if(keen)for(const i in lines)lines[i]=Math.min(limits[i],Math.floor(lines[i]*(1+keen)+random()))
 learned('ren')
 const x={id:++s.seq,k,q,forged:true,cost:types[k][2]-(lines[12]||0),power:scale(k,q),lines}
 s.bag.unshift(x);return x}
 // One ticket for the chosen line of manuals.
 const seek=(id=s.sach.chon)=>BiTich.draw(s,id,random)
 const availableBatches=i=>PhuLuc.batches(s,i)
 function craft(i){
  if(!availableBatches(i))return false
  PhuLuc.pay(s,i,1);learned('ve');if(s.path)s.path.drawn=(s.path.drawn||0)+1
  return true
 }
 function spend(n=1,b=build(),i=b.spell){
  if(!i||n<=0)return 0
  const used=Math.min(n,s.stock[i]+(s.auto?10*availableBatches(i):0))
  if(s.auto){
   const batches=Math.min(availableBatches(i),Math.max(0,Math.ceil((used+s.reserve-s.stock[i])/10)))
   PhuLuc.pay(s,i,batches);if(batches)learned('ve',batches)
  }
  s.stock[i]-=used;return used
 }
 function offline(now){
 const from=Math.max(s.last,s.lastSettledAt)
 khoi.day(now)
 if(now<=from)return 0
 const minutes=Math.min(480,(now-from)/60000)
 s.last=s.lastSettledAt=now
  const base=[12,9,7,5,4,3][s.mapId-1],speed=Math.min(300,(s.kpm??s.rate)||base)
  const demand=(s.charmFraction||0)+(s.kpm?Math.min(40,s.usage):0)*minutes
  const want=Math.floor(demand)
  s.charmFraction=demand-want
  const i=build().spell,available=i?s.stock[i]+(s.auto?(10*availableBatches(i)):0):0
  const ratio=want?Math.min(1,available/want):1
  const amount=(s.fraction||0)+minutes*(speed*ratio+Math.min(s.plain||base,speed)*(1-ratio))
  const n=Math.floor(amount)
  s.fraction=amount-n
  // Charms drawn while away do not count as practice.
  afar=true;if(want)spend(Math.min(available,want));afar=false
 for(let i=0;i<n;i++)kill(false,true)
 personal?.rest(minutes)
 return n}
 // Relative loadout rating, independent of remaining consumables and enemy mix.
 function swordScore(x,n){
   const z=x.lines,three=n>=3,five=n>=5
   const crit=Math.min(.75,.05+(z[2]||0)/100)
   const talent=[1,(three?1.15:1)+(five?.2:0),1.1+(three?.2:0)+(five?.3:0)+(z[9]||0)/100,
    three?1.2:1.06,1,1.24+(five?.5:0),five?2:1,1+crit*(five?2.1:.7),1.7*(three?1.3:1)*(five?1.25:1)][x.k]
   const quality=(1+(z[0]||0)/100)*(1+crit*(.7+(z[6]||0)/100))*(1+((z[3]||0)+(z[4]||0)+(z[7]||0))/300)*
    (1+((z[5]||0)+(z[8]||0))/350)
   return .3*x.power*talent*quality/period(x)
  }
 // Each family has three possible resonance levels. Solve each under
 // its exact count constraint, then combine families by spirit budget.
 function quickEquip(b=build()){
  const budget=cap(b)-cost({...b,ids:[]})
  if(budget<=0)return false
  const zero={score:0,ids:[]}
  let best=[zero]
  function put(table,c,left,right){
   const score=left.score+right.score
   if(!table[c]||table[c].score<score)table[c]={score,ids:left.ids.concat(right.ids)}
  }
  for(let k=1;k<types.length;k++){
   const pool=s.bag.filter(x=>x.k===k&&x.cost<=budget)
   if(!pool.length)continue
   const options=[zero]
   for(const [min,max] of [[1,2],[3,4],[5,5]]){
    if(pool.length<min)continue
    const dp=Array.from({length:max+1},()=>[])
    dp[0][0]=zero
    for(const x of pool.sort((a,b)=>swordScore(b,min)-swordScore(a,min))){
     const item={score:swordScore(x,min),ids:[x.id]}
     for(let n=max;n>=1;n--)for(let c=budget;c>=x.cost;c--){
      const prev=dp[n-1][c-x.cost]
      if(prev)put(dp[n],c,prev,item)
      if(n===5&&dp[n][c-x.cost])put(dp[n],c,dp[n][c-x.cost],{...item,score:item.score*crowded(5)})
     }
    }
    for(let n=min;n<=max;n++)dp[n].forEach((v,c)=>put(options,c,v,zero))
   }
   const merged=[]
   best.forEach((left,i)=>options.forEach((right,j)=>{if(i+j<=budget)put(merged,i+j,left,right)}))
   best=merged
  }
  const winner=best.reduce((a,v)=>a.score>=v.score?a:v)
  if(rating({...b,ids:winner.ids})<=rating(b))return false
  b.ids=winner.ids
  return true
 }
 const held=()=>oneSet?[build()]:s.sets
 // Kiếm còn nằm trong bộ đang ẩn: vẫn phân giải được, nhưng không tự chọn sẵn.
 const spareWorn=x=>oneSet&&s.sets.some(b=>b!==build()&&b.ids.includes(x.id))
 function salvageable(x){return !!x&&!x.lock&&s.bag.includes(x)&&!held().some(b=>b.ids.includes(x.id))}
 const refundFor=x=>x.k===3?4:2
 function rating(b=build(),candidate=null){
  const gear=blades(b),art=arts(b)
  // Sustained single-target estimate. Control and multi-target damage depend on the encounter.
  const base=RoadCore.hero(s),v=worn(personal?personal.stats(base,candidate):base,b),share=k=>(v[k]||0)/100
  const counts=Array(9).fill(0),seen=Array(9).fill(0)
  for(const x of gear)counts[x.k]++
  const flow=v.flow||1,own=BiTich.worth(s,b,gear.length)
  let value=30/.83*flow*own.tay*art.quick*art.tay*art.burst.tay*art.beats.reduce((n,v)=>n+v,0)/3
  for(const x of gear){
   value+=(1+flow)/2*swordScore(x,counts[x.k])*crowded(seen[x.k]++)*own.kiem*art.kiem*art.burst.kiem*art.focus/art.swift*(1+.25*art.pierce.kiem)
  }
  if(b.relic)value+=360/5*art.khac
  if(b.treasure)value+=[0,22,18,15,12,16,10,26,24,24,15,45][b.treasure]*art.khac
  if(b.spell)value+=flow*PhuLuc.list[b.spell].worth*own.phu*art.phu*art.burst.phu*(art.blast+art.linger)*(1+.25*art.pierce.phu)
  if(b.aid)value+=PhuLuc.list[b.aid].worth*(study?.charm(s)||1)*Math.sqrt(art.phu)/art.aid
  value+=khoi.worth(b)*own.khoi*art.khoi*art.puppet
  const crit=a=>1+Math.min(.75,a.crit/100)*(a.critDamage-1)
  const force=(1+.35*share('pen'))*v.atk/30*v.speed*crit(v)/crit(base)*(1+share('combo'))
  // One blow in return per second of being struck, by one foe.
  value+=60*share('counter')
  const body=Math.sqrt(v.hp/base.hp*(1+.3*(v.def/base.def-1))*(1+.1*(v.regen/base.regen-1))*(1+share('leech'))/(1-share('dodge'))*(1+share('stun')))
  const pet=thu.worth()
  return Math.round(10*value*pet.hit*force*body*pet.body*1.035/Math.sqrt(art.guard*(1+art.skill)/2)*(1+khoi.block(b)/100)/(1-(bond?.share()||0)))
 }
 function salvage(x){
  if(!salvageable(x))return 0
  const refund=refundFor(x)+Math.floor(refundFor(x)*BiTich.skill(s,'giai-khi')+random())
  learned('giai')
  s.ore[x.q]+=refund;s.bag.splice(s.bag.indexOf(x),1)
  for(const b of s.sets)b.ids=b.ids.filter(id=>id!==x.id)
  return refund
 }
 function recycleNew(x){
  if(s.recycle!==true||x.q!==0||x!==s.bag[0]||x.id!==s.seq)return 0
  // Never sacrifice an extra usable slot.
  const inferior=held().every(b=>{
   const worn=blades(b)
   if(cost(b)+x.cost<=cap(b)||!worn.some(y=>y.k===x.k))return false
   return worn.every(y=>{
    const swap={...b,ids:b.ids.map(id=>id===y.id?x.id:id)}
    return cost(swap)>cap(swap)||rating(swap)<rating(b)
   })
  })
  return inferior?salvage(x):0
 }
 if(personal)personal.judge=x=>rating(build(),x)
 const api={ready:null,oneSet,spareWorn,arts,learned,handRise,crowded,depth,descend,ascend,hold,quickEquip,salvageable,refundFor,types,period,limits,scale,relicCost,s,personal,bond,sealRelics,stats,fitSets,khoi,thu,build,cap,blades,cost,spiritCosts,need,merit,offer,surpass,rates,kill,maps,bosses,tower,duelReward,selectMap,record,forge,seek,availableBatches,craft,spend,offline,traits,rating,salvage,recycleNew}
 return api
}
