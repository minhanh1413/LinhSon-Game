load('js/gear.js')
eval(readFile('tests/road.js').split('const mids=')[0]+`
const G=PersonalGear
expect(G.slots.length===8&&G.grades.length===13&&G.max===46,'catalog')
for(let i=1;i<=46;i++){
 const rates=G.rates(i),counts={}
 for(let k=0;k<100000;k++){
  const rank=G.rankFor(i,(k+.5)/100000)
  counts[rank]=(counts[rank]||0)+1
 }
 expect(Object.entries(rates).every(([rank,v])=>counts[rank]===v*1000),'tier distribution '+i)
 expect(Math.max(...Object.keys(rates))===i&&Object.values(rates).reduce((a,b)=>a+b)===100,'rates')
}
expect(G.label(6)==='Cổ'&&G.label(11)==='Cổ 5★'&&G.label(12)==='Tiên 1★','stars')
// Bags close over what the foe was worth, and open one item each.
let gold=0
const p=cultivate({level:11},()=>.99,null,n=>gold+=n,()=>0)
p.kill();expect(p.personal.bagCount()===1,'normal foe can drop a bag')
const [r]=p.personal.open(1),a=r.x,hp=p.stats().hp
expect(a.rank===11&&a.slot===0&&G.combat.includes(a.lines[0][0])&&a.lines.length===3&&r.up&&r.kept&&!p.personal.bagCount(),'item')
expect(p.personal.wear(a.id)&&p.stats().hp>hp&&!p.s.bag.length&&p.stats().spirit===6,'wear')
p.personal.loot('normal');p.personal.loot('normal')
const two=p.personal.open(10)
expect(two.length===2&&two.every(v=>v.kept)&&!gold&&p.s.personal.pack.length===2,'the pack holds many items of one slot')
expect(!p.personal.wear(a.id)&&p.personal.drop([a.id]).join()==='0,0','stale')
expect(p.personal.wear(two[0].x.id).join()==='23,6'&&gold===23&&p.s.personal.essence===6,'replace breaks the old one')
expect(p.personal.drop([two[1].x.id]).join()==='23,6'&&gold===46&&!p.s.personal.pack.length,'break')
// Enhancement belongs to the slot and stops at the realm limit.
p.s.personal.essence=1e6
const plain=p.stats().hp
for(let i=0;i<5;i++)expect(p.personal.enhance(0,0),'enhance')
expect(!p.personal.enhance(0,0)&&p.stats().hp>plain&&p.personal.enhance(0,1),'realm limit')
// Reroll changes one line, and only when the player takes it.
const lines=()=>JSON.stringify(p.s.personal.worn[0].lines),held=lines()
expect(!p.personal.reroll(0,0,()=>false)&&!p.s.personal.offer,'no money')
p.s.ore.fill(0);expect(!p.personal.reroll(0,1,()=>true),'no ore');p.s.ore.fill(99)
expect(p.personal.reroll(0,1,cost=>cost===300)&&lines()===held,'offer only')
p.personal.settle(false);expect(lines()===held&&!p.s.personal.offer,'keep old')
p.personal.reroll(0,1,()=>true);const offered=p.s.personal.offer.line
p.personal.settle(true)
expect(p.s.personal.worn[0].lines[1]===offered&&JSON.parse(held)[0].join()===p.s.personal.worn[0].lines[0].join(),'others kept')
const saved=JSON.stringify(p.s),data=readRoadSave(saved)
expect(data&&cultivate(data).stats().hp===p.stats().hp,'reload')
for(const spoil of [g=>g.worn[0].slot=9,g=>g.worn[0].lines=[[9,59]],g=>g.plus[0]=99,g=>g.bags=[{kv:1,lv:0,map:1,n:9999}],g=>g.filter.keep=[1]]){
 const bad=JSON.parse(saved);spoil(bad.personal)
 expect(!readRoadSave(JSON.stringify(bad)),'reject bad gear')
}
// Sixty bags without the best grade guarantee it.
const dry=cultivate({level:11},()=>.99,null,null,()=>.5)
for(let i=0;i<60;i++)dry.personal.loot('first')
const row=dry.personal.open(60)
expect(row.slice(0,59).every(v=>v.x.rank<11)&&row[59].x.rank===11&&dry.s.personal.dry===0,'guarantee')
// The filter breaks weak items at once and never an upgrade.
const f=cultivate({level:11},()=>.99,null,null,()=>.5)
f.s.personal.filter={grade:13,keep:[0,0,0,0,0,0]}
for(let i=0;i<4;i++)f.personal.loot('first')
expect(f.personal.open(1)[0].kept,'upgrade survives the filter')
f.personal.wear(f.s.personal.pack[0].id)
expect(f.personal.open(5).every(v=>!v.kept&&v.gain[1]>0),'filter')
// Only the main stat counts for the filter, not the extra lines.
f.s.personal.filter={grade:0,keep:[0,0,0,0,0,1]}
f.personal.g.bags=[];for(let i=0;i<9;i++)f.personal.loot('first')
expect(f.personal.open(99).every(v=>v.up||v.kept===(v.x.lines[0][0]===3)),'filter follows the main stat')
// A full pack stops the opening and breaks nothing.
const full=cultivate({level:11},()=>.99,null,null,()=>.5)
for(let i=0;i<99;i++)full.personal.loot('first')
expect(full.personal.open(400).length===G.PACK&&full.personal.bagCount()===297-G.PACK&&!full.s.personal.essence&&!full.personal.open(1).length,'full pack')
expect(readRoadSave(JSON.stringify(full.s)),'full pack saves')
const extra=JSON.parse(JSON.stringify(full.s));extra.personal.pack.push({...extra.personal.pack[0]});expect(!readRoadSave(JSON.stringify(extra)),'reject copies')
{
// Quick wear takes the best of each slot and tells the truth about the rating.
let seed=7
const q=cultivate({level:15,inc:0},()=>.99,null,null,()=>(seed=(seed*16807)%2147483647)/2147483647)
q.s.personal.altar=1
for(let i=0;i<60;i++)q.personal.loot('first')
q.personal.open(120)
const {list}=q.personal.best(),before=q.rating(),worn=JSON.stringify(q.s.personal.worn)
expect(list.length===8&&new Set(list.map(x=>x.slot)).size===8,'one per slot')
const promise=q.personal.trial(list,()=>q.rating())
expect(JSON.stringify(q.s.personal.worn)===worn&&q.rating()===before&&promise>before,'a trial changes nothing')
for(const x of list)q.personal.wear(x.id)
expect(q.rating()===promise&&!q.personal.best().list.length,'quick wear reaches the best at once')
// Following one stat, a slot that has it is not traded for a stronger item without it.
const at=q.s.personal.worn.findIndex(x=>x.lines[0][0]!==7),now=q.s.personal.worn[at]
q.s.personal.filter.keep=G.combat.map(k=>+(k===now.lines[0][0]))
const lead=G.combat.find(k=>k!==now.lines[0][0]&&(k!==3||at!==3))
q.s.personal.pack=[{id:++q.s.personal.seq,slot:at,rank:15,lv:60,roll:100,lines:[[lead,100]]}]
expect(q.rating(q.build(),q.s.personal.pack[0])>q.rating()&&!q.personal.best().list.length&&q.personal.best().skipped.length===1,'keeps the followed stat')
}
// Eight hours away bring 120 bags, and gear from before battle stats existed still opens.
const q=cultivate({last:1,lastSettledAt:1},()=>.99,null,null,()=>0)
q.offline(480*60000+1);expect(q.personal.bagCount()===120,'offline')
const old={worn:Array(8).fill(null),pending:Array(8).fill(null),seq:3,essence:50}
old.worn[0]={id:1,slot:0,rank:3,lv:4,roll:95,sub:5};old.pending[2]={id:3,slot:2,rank:1,lv:2,roll:90,sub:0}
const moved=cultivate(readRoadSave(JSON.stringify({...q.s,level:5,personal:old})))
expect(moved.s.personal.worn[0].lines.join('|')==='8,95|7,100'&&moved.s.personal.pending.every(x=>x===null)&&moved.s.personal.pack[0].slot===2&&moved.s.personal.pack[0].lines.length===1&&moved.s.personal.essence===50,'old gear gains a battle stat')
expect(readRoadSave(JSON.stringify(moved.s)),'converted save')
// An older build sharing the storage may add a waiting item to a save that already has a pack.
const mixed=JSON.parse(JSON.stringify(moved.s));mixed.personal.seq=4;mixed.personal.pending[1]={id:4,slot:1,rank:1,lv:2,roll:90,lines:[[7,90]]}
expect(cultivate(readRoadSave(JSON.stringify(mixed))).s.personal.pack.map(x=>x.id).join()==='3,4','older build adds an item')
const w=check.P
const view=()=>{drawPanel();return check.panel.innerHTML}
// The inventory tabs and the pouch have separate commands.
w.personal.loot('first');const closed=w.personal.bagCount()
tap('tab0');for(const i of [1,2,3,0])tap('bag:'+i)
expect(w.personal.bagCount()===closed,'inventory tabs open no bag')
tap('bag:1');expect(view().includes('Giấy phù'),'inventory tab moves');tap('close')
tap('tab27');tap('gbag:1');expect(w.personal.g.pack.length===1&&view().includes('Mở 1 túi'),'open one');tap('close')
const v=gearView(w.personal,w.s,(id,label)=>'<button data-r="'+id+'">'+label+'</button>',w)
const html=v.idle()
expect(html.includes('So sánh')&&html.includes('Mặc')&&!html.includes('gStrip')&&!html.includes('Thần thức')&&v.rail().includes('Mở túi')&&v.stronger(),'idle')
const next=w.personal.g.pack[0]
const predicted=w.rating(w.build(),next)
tap('gslot:'+next.slot);tap('close')
expect(w.personal.g.pack[0]===next,'close keeps the item')
tap('gitem:'+next.id)
expect(view().includes('gwear:'+next.id)&&view().includes('Đang mặc'),'show compare')
tap('ghold:'+next.id);expect(next.keep===1&&readRoadSave(JSON.stringify(s)),'hold')
tap('gwear:'+next.id)
expect(w.personal.g.worn[next.slot]===next&&!next.keep&&w.rating()===predicted&&check.panel.hidden,'predicted power, return idle')
s.personal.essence=1000;tap('gslot:'+next.slot);tap('gplus:'+next.slot)
expect(s.personal.plus[next.slot]===1&&view().includes('+1 → +2'),'enhance from the panel')
const purse=check.bridge.get();purse.gold=1000;s.ore.fill(20);const [oreKind,oreNeed]=PersonalGear.rerollOre(next)
tap('groll:'+next.slot+':0');expect(purse.gold===950&&s.ore[oreKind]===20-oreNeed&&view().includes('Giữ cũ'),'pay for a reroll')
tap('gtake');expect(!s.personal.offer,'take');tap('close')
for(let i=0;i<9;i++)w.personal.loot('first')
tap('tab27');tap('gbag:0');expect(!w.personal.bagCount()&&(view().match(/data-r="gitem:/g)||[]).length===s.personal.pack.length,'open all, list all')
tap('gtune');tap('gstat:2');tap('ggrade:1');expect(!s.personal.filter.keep[2]&&s.personal.filter.grade===1&&view().includes('Tự phân giải'),'filter chips')
tap('gstat:2');tap('ggrade:0')
tap('gitem:'+s.personal.pack[0].id);tap('close');expect(view().includes('gBagUI'),'back to the bags')
// Break all but the marked ones.
{
const marked=()=>view().split('<button').filter(v=>v.includes('gmark:')&&v.includes('aria-pressed="true"')).map(v=>+v.match(/gmark:([0-9]+)/)[1])
const weakest=s.personal.pack.reduce((a,b)=>w.rating(w.build(),a)<=w.rating(w.build(),b)?a:b)
tap('gcull:1');if(!marked().includes(weakest.id))tap('gmark:'+weakest.id)
const stay=marked().sort().join()
tap('gcullok');expect(stay&&s.personal.pack.map(x=>x.id).sort().join()===stay,'spare the marked')
expect(weakest.keep===1||w.rating(w.build(),weakest)>w.rating(),'a weak spared item stays marked')
}
tap('gbest');expect(!w.personal.best().list.length,'quick wear')
tap('close');expect(readRoadSave(JSON.stringify(s)),'save')
// Three ways for a drop to appear.
const g=w.personal.g,size=()=>g.pack.length+'/'+w.personal.bagCount()
g.pack=[];g.bags=[{kv:s.level,lv:0,map:1,n:5}]
const show=gearView(w.personal,w.s,(id,label)=>'<button data-r="'+id+'">'+label+'</button>',w)
g.show=0;w.personal.loot('first');show.dropped(1);expect(!g.pack.length&&!show.next()&&!show.idle(1).includes('gOffer'),'all into the bag')
g.show=1;const unopened=w.personal.bagCount();w.personal.loot('first');show.dropped(1);expect(w.personal.bagCount()===unopened&&g.pack.length&&!show.next()&&show.idle(1).includes('gOffer'),'quick check opens only the drop')
g.show=2;w.personal.loot('first');show.dropped(2);expect(show.next()&&show.show().includes('gwear:'),'check each')
g.show=1;g.pack=[];g.bags=[]
tap('tab5');drawPanel()
expect(check.panel.innerHTML.includes('oddsKeys'),'odds')
// A wish at the altar steers the first line, more often at a higher level.
let roll=0
const wish=level=>{const p=cultivate({level},()=>.99,null,null,()=>(roll=(roll*7+.137)%1));p.s.personal.wish=9;let n=0
 for(let i=0;i<100;i++)p.personal.loot('first')
 const all=[];for(let i=0;i<200;i++)all.push(...p.personal.open(1))
 return all.filter(v=>v.x.lines[0][0]===9).length/all.length}
expect(G.answer(1)===16&&G.answer(60)===50&&wish(40)>wish(1)&&wish(1)>.2,'wish')
tap('tab5');tap('gwish:9');expect(s.personal.wish===9&&view().includes('ứng lời cầu Khí huyết'),'altar')
tap('gwish:4');expect(s.personal.wish===9,'only battle stats')
// Saves from the first bag build: the five named schools became battle stats in place, the filter grows by one.
const first=JSON.parse(JSON.stringify(s));delete first.personal.wish;first.personal.filter.keep=[1,0,1,1,1]
const worn=JSON.stringify(first.personal.worn),kept=cultivate(readRoadSave(JSON.stringify(first)))
expect(JSON.stringify(kept.s.personal.worn)===worn&&kept.s.personal.filter.keep.join()==='1,0,1,1,1,1'&&kept.s.personal.wish===-1,'older gear keeps its lines')
// Battle stats act on the road.
tap('close');const roller=Math.random,wornStats=w.personal.stats;Math.random=()=>.0001
const dummy=()=>({hp:1e9,max:1e9,stats:{...w.stats(),realm:0},x:200,y:350})
const blow=v=>{w.personal.stats=b=>({...wornStats(b),combo:0,stun:0,leech:0,dodge:0,counter:0,...v});const m=dummy();check.hit(m,1,'Đòn thường');return m}
const loss=1e9-blow({}).hp
expect(Math.abs((1e9-blow({combo:20}).hp)/loss-2)<.01,'one extra blow')
expect(blow({stun:20}).stun>0&&!blow({}).stun,'stun')
const prior=check.hp;w.personal.stats=b=>({...wornStats(b),dodge:40});check.incoming(dummy(),10)
expect(Math.abs(prior-check.hp-6)<1e-6,'dodge')
blow({leech:50});expect(check.hp>prior-6,'leech')
Math.random=roller
w.personal.stats=wornStats
{
// The altar holds fortune, returns what it cannot take, and opens after its time.
const q=cultivate({level:10,inc:5000},()=>.99,null,null,()=>0),h=q.s.personal
expect(q.personal.cap()===11&&q.offer(9999)<5000&&q.s.level===11&&q.s.qi>=q.need()&&!q.offer(5),'altar full')
const sticks=q.s.inc;q.merit(200);expect(q.s.inc>=sticks+9&&q.s.level===11,'surplus returns')
expect(!q.personal.raise(()=>false,0)&&q.personal.raise(c=>c===1000,1000)&&!q.personal.raise(()=>true,1000),'raise once')
expect(!q.personal.kindle(1000+29*60000)&&q.personal.kindle(1000+30*60000)&&q.personal.cap()===16,'opens')
q.merit(0);expect(q.s.level===12&&readRoadSave(JSON.stringify(q.s)),'fortune moves on')
const elder=JSON.parse(JSON.stringify(q.s));elder.level=24;delete elder.personal.altar;delete elder.personal.altarEnd
expect(cultivate(elder).personal.cap()===26&&readRoadSave(JSON.stringify(elder)),'old fortune kept')
elder.personal.altar=0;elder.personal.altarEnd=0;expect(!readRoadSave(JSON.stringify(elder)),'reject fortune above the altar')
// Time away brings incense and bags, never power.
const now=Date.now(),idler=cultivate({...JSON.parse(JSON.stringify(q.s)),last:now-36e5,lastSettledAt:now-36e5})
const power=idler.rating(),kv=idler.s.level,qi=idler.s.qi,inc=idler.s.inc;idler.offline(now)
expect(idler.rating()===power&&idler.s.level===kv&&idler.s.qi===qi&&idler.s.inc>inc&&idler.personal.bagCount()>=15,'away')
// Every grade clearly beats the one below, every star is a step, and enhancement adds to both.
const piece=(rank,slot=1,roll=95)=>({slot,rank,lv:20,roll,lines:[[9,80]]})
for(let i=2;i<=46;i++)expect(G.lines(piece(i))[7]>G.lines(piece(i-1))[7],'every rank is stronger')
for(const slot of [0,1,2,3,4,5,6,7])for(let i=2;i<=46;i++)for(let j=1;j<i;j++)if(G.grade(i)>G.grade(j))expect(G.lines(piece(i,slot,90))[G.main[slot]]>G.lines(piece(j,slot,100))[G.main[slot]],'the worst of a grade beats the best of the one below')
expect(G.lines(piece(5),5)[7]>G.lines(piece(5))[7]*1.15,'enhanced')
// What a line shows is what the hero gets: plain numbers, larger with every rank.
{
 const hero=RoadCore.hero(q.s),bag=(rank,rare)=>({id:1,slot:1,rank,lv:20,roll:95,lines:[[9,80],[7,80]],...(rare?{rare}:{})})
 h.worn=Array(8).fill(null);h.worn[1]=bag(5);h.plus[1]=3;q.personal.touch()
 const shown=G.flat(h.worn[1],3,hero)
 expect(Math.abs(q.stats().atk-hero.atk-shown[7])<.01&&Math.abs(q.stats().hp-hero.hp-shown[9])<.01,'shown is added')
 for(let i=2;i<=46;i++)expect(G.lines(bag(i),0,true)[9]>G.lines(bag(i-1),0,true)[9]&&G.count(i)>=G.count(i-1)&&G.climb(i,G.rare.chance)>G.climb(i-1,G.rare.chance),'lines grow with every rank')
 // Percent lines: rare, late, never first, and they lift the gear too.
 const drops=rank=>{let at=9;const w=cultivate({level:rank},()=>.99,null,null,()=>(at=at*16807%2147483647)/2147483647);w.s.personal.altar=7;const out=[]
  for(let i=0;i<30;i++){w.personal.g.bags=[{kv:rank,lv:9,map:1,n:200}];out.push(...w.personal.open(200).map(v=>v.x));expect(readRoadSave(JSON.stringify(w.s)),'percent lines save');w.personal.g.pack=[]}
  return out}
 const share=v=>v.filter(x=>x.rare).length/v.length
 const low=drops(26),mid=drops(31),top=drops(46)
 expect(!share(low)&&share(mid)>0&&share(mid)<share(top)&&share(top)<.35,'percent lines come late: '+[mid,top].map(share))
 expect(top.concat(mid).every(x=>!x.rare||!x.rare.includes(0)&&x.rare.length<=G.most(x)),'percent lines keep their limits')
 // In a full set a percent line beats the plain line it replaced, by a little.
 const dress=rare=>{h.worn=G.main.map((_,i)=>({...bag(30,i===1&&rare?[1]:null),id:i+1,slot:i}));q.personal.touch();return q.stats().atk}
 const usual=dress(),lifted=dress(true)/usual;expect(lifted>1.003&&lifted<1.04,'a percent line is worth more, not much '+lifted)
 h.worn=Array(8).fill(null)
 h.worn[1]=null;h.plus[1]=0;q.personal.touch()
}
// The seven stats: each acts on its own part of the fight.
const only=k=>{h.worn=h.worn.map((_,i)=>null);h.worn[0]={id:++h.seq,slot:0,rank:11,lv:20,roll:95,lines:[[k,90]]};q.personal.touch();return q.stats()}
const plain=(h.worn=Array(8).fill(null),q.personal.touch(),q.stats())
expect(only(7).atk>plain.atk&&only(9).hp>plain.hp&&only(11).def>plain.def&&only(10).dodge>0&&only(3).pen>0&&only(8).flow>1,'seven stats')
expect(!only(7).combo&&!only(7).stun&&q.stats().crit===RoadCore.hero(q.s).crit,'gear no longer rolls the old six')
h.worn[4]={id:++h.seq,slot:4,rank:46,lv:20,roll:95,lines:[[9,90]]};q.s.xp=100;q.personal.touch()
expect(q.stats().sense<=RoadCore.hero(q.s).spirit*.25&&q.cap()>=RoadCore.hero(q.s).spirit+1,'jade adds divine sense, up to a quarter')
// Saves from before keep every item, its quality and the slot levels; only the kind of line changes.
{
 const prev=JSON.parse(JSON.stringify(q.s))
 prev.personal.worn=prev.personal.worn.map((_,i)=>({id:i+1,slot:i,rank:5,lv:9,roll:95,lines:[[[7,8,9,7,10,11,3,8][i],90],...[[0,80],[1,70],[2,65],[4,75],[5,61],[6,99]].filter(([k])=>k!==[0,1,2,3,4,5,0,1][i]).slice(i%4,i%4+2)]}))
 prev.personal.pack=[{id:9,slot:3,rank:5,lv:2,roll:91,lines:[[7,90],[6,88],[5,77]]}];prev.personal.seq=9;prev.personal.plus=[5,4,3,2,1,0,5,5]
 prev.personal.offer={slot:0,i:1,line:[4,66]}
 const was=JSON.parse(JSON.stringify(prev.personal)),got=cultivate(readRoadSave(JSON.stringify(prev))).s.personal
 expect(got.worn.every((x,i)=>x.id===was.worn[i].id&&x.rank===5&&x.lines.map(v=>v[1]).join()===was.worn[i].lines.map(v=>v[1]).join()&&x.lines[0][0]===was.worn[i].lines[0][0]&&x.lines.every(v=>G.combat.includes(v[0]))&&new Set(x.lines.map(v=>v[0])).size===x.lines.length),'items and quality stay')
 expect(got.plus.join()==='5,4,3,2,1,0,5,5'&&got.pack[0].lines.map(v=>v[1]).join()==='90,88,77'&&got.pack[0].lines.every(v=>v[0]!==3)&&got.offer.line[1]===66&&G.combat.includes(got.offer.line[0]),'levels, bag and offer stay')
 const twice=JSON.stringify(got);expect(JSON.stringify(cultivate(readRoadSave(JSON.stringify({...prev,personal:JSON.parse(twice)}))).s.personal)===twice,'renaming runs once')
}
// Foes carry the name of the cultivator they match; beating one two stages up pays once.
expect(RoadCore.peer(1,1).stage<=3&&RoadCore.peer(6,1).realm===1&&RoadCore.peer(6,1).stage<RoadCore.peer(6,20).stage,'peers')
const up=cultivate({stage:5,mapId:6,highestMap:6},()=>.99);up.s.depth.at[5]=up.s.depth.best[5]=12
const prize=up.surpass();expect(prize.gap>=2&&up.s.inc===prize.inc&&up.personal.bagCount()===1,'surpass')
up.descend();up.ascend();expect(!up.surpass(),'pays once per depth')
// Gear counts in full in the arena too, also one great realm up.
s.personal.worn[0]={id:++s.personal.seq,slot:0,rank:Math.min(11,s.level),lv:20,roll:95,lines:[[7,90]]};w.personal.touch()
const calm=w.stats().atk;expect(calm>RoadCore.hero(s).atk,'geared')
s.bossCleared=s.rewardClaimed=10;tap('floor:11');tap('fight')
expect(check.duel&&w.stats().atk===calm,'gear counts in the arena')
tap('retreat');tap('retreat');expect(!check.duel,'left')
}
print('personal gear OK')
}})()
`+'`)')
