eval(readFile("tests/smoke.js").split("load('js/game.js')")[0]+readFile("js/crafting.js")+";"+readFile("js/equipment.js")+";"+readFile("js/relic-battle.js")+";"+readFile("js/game.js").split("Promise.all(")[0]+readFile("tests/armory-combat.js").split(String.fromCharCode(96))[1].split("function launch(n")[0]+
'const roadSetup = cb=>cb();'+readFile('js/benmenh.js')+readFile('js/phu-luc.js')+readFile('js/bi-tich.js')+readFile('js/chieu-lon.js')+readFile('js/don-tay.js')+readFile('js/khoi-loi.js')+readFile('js/linh-thu.js')+readFile('js/khoi-tran.js')+readFile('js/bo-tran.js')+readFile('js/khoi-xem.js')+readFile('js/path.js')+readFile('js/motion-catalog.js')+readFile('js/nhan-vat.js')+readFile('js/motion.js')+';window.LinhLoad={image:()=>({naturalWidth:1024,naturalHeight:1024})};'+readFile('js/vandao-atlas.js')+readFile('js/vandao.js')+';'+readFile('js/realm-art.js')+readFile('js/doc-sach.js')+';'+
readFile('js/su-kien.js')+readFile('js/su-kien-xem.js')+readFile('js/canh.js')+readFile('js/hieu-luc.js')+readFile('js/road.js').replace("addEventListener('DOMContentLoaded',()=>{","roadSetup(()=>{").replace('function loop(now)','window.check={land,get bond(){return bondWar},get art(){return artWar},get bo(){return bo},hit,incoming,get hp(){return hp},get duel(){return duel},get mobs(){return mobs},finishDuel,P,reset,get keeper(){return keeper},get report(){return report},get pose(){return motion.sample(t)},dropSword,get effects(){return fx},flight,forms,tick(dt){t+=dt;step(dt)},get melee(){return {units:squad.units,shots}},squad,root,panel,bridge,s,action,step,paint,drawPanel,hud};function loop(now)').replace('const bridge=',`
const bridge=`)
.replace('const bridge=window.roadBridge;',`
let done,prior={active:[],equipmentV1:{items:[],worn:[]}}
window.LinhCraft.init(prior);prior.gold=100;prior.dew=0;const bridge={visit(){},home(){this.returned=true},get:()=>prior,fight(f,l,a,cb){done=cb;window.journey.finish=cb;fieldEngine.run(f,l,a);return true}}
const matchMedia=()=>({matches:false}),location={hash:'#test-v7',hostname:'localhost'},localStorage={getItem(){},setItem(){}}
const setTimeout=()=>{};const node={append(){},classList:{toggle(){}},querySelector:()=>node,getContext:()=>new Proxy({},{get:()=>()=>{}})}
document.createElement=id=>id==="section"?{...node}:{...create(),remove(){},setAttribute(){},querySelector(){return {}}};document.addEventListener=()=>{}
const addEventListener=window.addEventListener=()=>{},requestAnimationFrame=()=>{}
`)+`
;{const {s,action,step,paint,drawPanel,hud}=check
function tap(cmd){action(cmd);drawPanel();hud();paint()}
const mids=new Set()
for(let i=0;i<check.forms.length;i++){
 const point=(u,back)=>check.flight(i,u,70,301,288,355,back,0)
 expect(point(0,false).join()==='70,301'&&point(1,false).join()==='288,355','launch and impact')
 expect(point(0,true).join()==='288,355'&&point(1,true).join()==='70,301','recall')
 mids.add(point(.5,false).join())
}
expect(mids.size===12,'twelve different sword paths')
document.body={append(){}}
for(let i=0;i<8;i++)tap('tab'+i)
tap('tab0');tap('garden')
expect(check.root.hidden,'garden hides road')
check.bridge.leaveVisit()
expect(check.bridge.returned&&!check.root.hidden&&!check.panel.hidden&&!check.bridge.leaveVisit,'return to inventory')
tap('close')
s.khoi.co[4]={plan:0,sao:2,cap:8,manh:0};s.sets[0].doi=[4]
tap('test')
const beforeModel=JSON.stringify(s)
for(let i=0;i<5;i++){tap('model:'+i);check.tick(.04);paint()}
expect(beforeModel===JSON.stringify(s),'preview must not change cultivation or items')
let contacted=false;for(let j=0;j<25;j++){check.tick(.05);if(check.melee.units[0].claw?.hit)contacted=true;expect(!check.melee.shots.some(v=>v.pet),'tank fired projectile')}
expect(contacted&&Math.abs(check.melee.units[0].x-275)<90&&check.melee.units[0].near>.6,'melee hit in reach')
tap('abort');s.sets[0].doi=[]
for(const spell of [1,2]){
 s.sets[0].spell=spell
 tap('test');check.tick(.04);paint()
 expect(check.effects.some(z=>z.scroll&&z.spell===spell&&!z.done),'cast starts before explosion')
 let landed=false;for(let n=0;n<60;n++){check.tick(.04);paint();landed||=check.effects.some(z=>z.charm===spell&&z.n>0);expect(n>40||!landed,'no harm while the charm is in the air')}
 expect(landed,'spell impact')
 tap('abort')
}
s.sets[0].spell=1
tap('tab5');tap('bow:1');expect(s.inc===49,'inc')
for(let tab=0;tab<=13;tab++)tap('tab'+tab)
tap('tab1');tap('forge');tap('view:1')
check.dropSword(1,false,true)
expect(s.sets[s.set].ids.includes(1),'drag in')
check.dropSword(1,true,false)
expect(!s.sets[s.set].ids.includes(1),'drag out')
const oldCost=s.bag[0].cost
s.bag[0].cost=100;check.dropSword(1,false,true)
expect(!s.sets[s.set].ids.includes(1),'capacity rollback')
s.bag[0].cost=oldCost
tap('equip:1');tap('tab1');tap('forge');tap('equip:2')
tap('tab9');tap('spell:1');expect(!s.sets[s.set].spell,'recall charm')
tap('spell:1');expect(s.sets[s.set].spell===1,'deploy charm')
const herbs=s.herb
const garden=check.bridge.get()
tap('tab10');tap('pill:0');expect(s.xp===0,'no raw herb shortcut')
garden.pills[0]=1;tap('pill:0');expect(!garden.pills[0]&&s.herb===herbs&&s.xp===3,'consume shared pill')
s.xp=0;s.herb=herbs;tap('close')
window.LinhSlots={has:n=>n.startsWith('hv-'),url:n=>n}
tap('test')
let launches=0,pointed=0
for(let j=0;j<400;j++){
 check.tick(.04);paint()
 for(const v of check.melee.shots)if(v.x&&!v.checked){
  v.checked=true;launches++
  const pose=check.pose
  expect(['sword','charm','hand','guard'].includes(pose.id),'known pose');if(pose.id==='sword'&&pose.release===pose.time)pointed++
  expect(v.origin.every(Number.isFinite),'sword has a fixed launch point')
 }
}
expect(launches>=20,'two blades launched in repeated volleys');expect(pointed>0&&pointed<launches,'the finger leads some volleys, not every blade')
tap('abort')
tap('tab3');for(let i=0;i<3;i++)tap('thamngo:10')
tap('use:0');tap('tab4');tap('thamngo:10');tap('close')
for(let i=0;i<60;i++){step(.05);paint()}
for(const stage of [0,2,4]){
 s.bossCleared=s.rewardClaimed=stage;tap('boss');tap('fight')
 expect(check.duel&&!check.root.hidden,'inline duel')
 for(let i=0;i<3000&&check.duel;i++){
  expect(check.mobs.length===1&&check.mobs[0].boss,'single boss')
  check.tick(.025);if(i%10===0)paint()
 }
 print('arena',stage+1,check.report.win,check.report.time)
 expect(!check.duel,'stuck')
}
 s.mapId=s.highestMap=5;s.stage=4;s.xp=100;tap("tab1");tap("base:3");tap("ore:4");tap("forge");tap("equip:3");tap("close");tap("boss");tap("fight");for(let i=0;i<4000&&check.duel;i++)check.tick(.025);print("strong arena",check.report.win);expect(s.stage===4&&check.report.damage.some(v=>v>0),"boss independent")
s.depth.at[4]=s.depth.best[4]=9;s.depth.kills=50;check.reset();check.tick(1.4)
expect(check.keeper&&check.keeper.max>200,"keeper appears");check.keeper.hp=1
for(let i=0;i<400&&s.stage<5;i++)check.tick(.05)
expect(s.stage===5&&s.mapId===6&&s.depth.best[4]===10,"map opens at depth 10");s.rare=3;tap("tab13");tap("rise");expect(!s.up,"require pill");garden.pills[2]=1;tap("rise");expect(s.up&&!garden.pills[2],"rise");tap("close");tap("test");for(let i=0;i<1250;i++)check.tick(.05);expect(s.records[0].dps>0,"dps");const pp=cultivate({},()=>.5)
pp.s.ore[4]=100
expect(Object.keys(pp.forge(4,1).lines).length===3,'forge')
pp.s.rate=10;pp.s.last=pp.s.lastSettledAt=0
expect(pp.offline(60000)===10&&pp.offline(60000)===0,'duplicate')
const idle=cultivate({last:0,rate:30,kpm:30,usage:6},()=>.5)
Object.assign(idle.s,{stage:1,highestMap:2});idle.selectMap(2)
expect(idle.offline(300000)===45&&idle.s.stock[1]===10&&idle.s.paper===3,'no spending after clearing a stage')
Object.assign(idle.s,{last:0,lastSettledAt:0,rate:30,kpm:0,usage:6})
expect(idle.offline(300000)===45&&idle.s.stock[1]===10&&idle.s.paper===3,'stale usage in legacy save')
Object.assign(idle.s,{last:0,lastSettledAt:0,rate:30,kpm:12,usage:2,paper:40,cinnabar:40})
expect(idle.offline(300000)===60&&idle.s.stock[1]===20&&idle.s.paper===38,'offline consumes 10 and crafts 20 reserve')
const kit=cultivate({},()=>0)
kit.s.ore[0]=60
const weak=kit.forge(0,1),strong=kit.forge(0,1)
strong.lines={0:15}
const base=kit.rating()
kit.build().ids=[strong.id,weak.id]
expect(kit.rating()>base&&!kit.salvage(strong),'rating and equipped protection')
const fresh=kit.forge(0,1)
expect(!kit.recycleNew(fresh),'disabled by default')
kit.s.recycle=true;fresh.lock=true
expect(!kit.recycleNew(fresh),'lock protection')
fresh.lock=false
expect(!kit.recycleNew(fresh),'keep equal alternative')
weak.lines={0:12}
expect(!kit.recycleNew(fresh),'one spirit sword still fits')
for(const b of kit.s.sets)b.treasure=1,kit.s.treasures[1]=true
expect(!kit.recycleNew(weak)&&kit.recycleNew(fresh)===2&&!kit.salvage(fresh),'only new inferior blade once')
{const hid=kit.forge(0,1);kit.s.sets[1].ids=[hid.id]
expect(kit.oneSet&&kit.spareWorn(hid)&&kit.salvageable(hid),'bộ ẩn không khóa kiếm')
kit.salvage(hid);expect(!kit.s.sets[1].ids.length&&readRoadSave(JSON.stringify(kit.s)),'gỡ khỏi bộ ẩn, save vẫn đọc được')}
expect(readRoadSave(JSON.stringify(kit.s))&&!readRoadSave('{')&&!readRoadSave('{}'),'save validation')
expect(!readRoadSave(JSON.stringify({...kit.s,ore:null})),'bad inventory')
tap('tab1');tap('base:1');tap('ore:0');tap('forge')
const pending=s.bag[0]
drawPanel()
expect(check.panel.innerHTML.includes('Lực chiến'),'comparison')
tap('keep');expect(s.bag.includes(pending),'keep')
tap('tab16');tap('tab17');tap('close')
for(const id of [18,19,20])tap('tab'+id)
tap('tab19');tap('tab4');tap('close');drawPanel()
expect(check.panel.innerHTML.includes('caveMap'),'puppet returns to cave')
const unlucky=cultivate({},()=>.99)
expect(unlucky.kill()===-1&&unlucky.s.ore[0]===0,'no common ore on miss')
for(let i=1;i<36;i++)unlucky.kill()
expect(unlucky.s.ore[0]===6&&unlucky.s.paper===3,'first sword safeguard, other rewards unchanged')
const drop=cultivate({seq:1},()=>.2)
expect(drop.kill()===-1&&drop.kill(true)===0&&drop.s.ore[0]===1,'elite drop distinct from miss')
const away=cultivate({seq:1},()=>.01)
expect(away.kill(false,true)===-1&&away.kill(false)===0,'offline ore rate')
tap('tab4');tap('ppage:2');s.lenh=10;tap('pdraw:10');drawPanel()
expect(s.lenh===0&&check.panel.innerHTML.split('pcard:').length===11,'ten plan cards')
tap('pcard:6');s.ore[0]=20;s.khoi.co[6]={plan:1,sao:0,cap:0,manh:5};s.khoi.part=60
tap('pforge');expect(check.P.khoi.own(6),'craft puppet')
tap('plevel:99');expect(s.khoi.co[6].cap===4,'level')
tap('pstar');expect(s.khoi.co[6].sao===2&&!s.khoi.co[6].manh,'star')
s.sets[s.set].ids=[];tap('use:6');expect(s.sets[s.set].doi.includes(6),'deploy');tap('use:6');expect(!s.sets[s.set].doi.length,'recall');tap('use:6')
tap('tab11');drawPanel();expect(check.panel.innerHTML.includes('Mộc Tích'),'owned view')
for(const [i,name,lv] of [[3,'Kết Kim Đan',18],[4,'Ngưng Anh Đan',22]]){
 tap('tab13');drawPanel();expect(check.panel.innerHTML.includes(name),'gate '+name)
 garden.pills[i]=1;s.xp=99;tap('rise');expect(garden.pills[i]===1&&s.coreRealm===i-2,'low xp')
 garden.pills[i]=0;s.xp=100;tap('rise');expect(s.xp===100&&s.coreRealm===i-2,'missing pill')
 garden.pills[i]=2;tap('rise');tap('rise')
 expect(garden.pills[i]===1&&s.xp===0&&s.coreRealm===i-1&&garden.lv===lv&&check.P.stats().realm===i-1,'advance '+name)
}
garden.pills[5]=2;s.xp=100;s.bossCleared=s.rewardClaimed=RoadCore.proof[4]-1;tap('rise');expect(s.coreRealm===3&&garden.pills[5]===2,'Hoa Than waits for its boss')
s.bossCleared=s.rewardClaimed=RoadCore.proof[4];tap('rise');expect(s.coreRealm===4&&garden.pills[5]===1&&!s.xp,'reach Hoa Than')
s.xp=100;tap('tab13');tap('rise');expect(s.coreRealm===4&&garden.pills[5]===1,'stop at Hoa Than')
for(const i of [1,3,10,13,21,25])tap('tab'+i)
tap('close');for(let i=0;i<40;i++){step(.05);paint()}
const arsenal=check.P,loadout=arsenal.build()
Object.assign(loadout,{ids:[],doi:[],spell:0,phap:BiTich.bare(),relic:false})
s.ore.fill(10000)
const restored=cultivate({bag:[{k:9,id:1}],sets:[{ids:[1]},{ids:[]}]})
expect(restored.s.treasures[11]&&!restored.build().treasure&&!restored.s.bag.length,'legacy crown')
for(let i=1;i<=10;i++){
 tap('tab7');tap('selectRelic:'+i)
 s.treasures[i]=true
 const held=s.ore.join()
 tap('tab12');tap('treasure:'+i)
 // Pháp bảo bản mệnh không vào ô này, xem tests/benmenh.js.
 if(typeof SoulBond!=='undefined'&&SoulBond.relics[i]){expect(loadout.treasure!==i,'bonded relic stays out of the slot '+i);continue}
 expect(s.ore.join()===held&&loadout.treasure===i&&arsenal.cost(loadout)===Armory.relics[i][2],'forge and equip treasure '+i)
 tap('test')
 for(let f=0;f<95;f++){check.tick(.05);paint()}
 tap('abort')
}
loadout.treasure=0
for(let i=1;i<=8;i++){
 const group=Array.from({length:5},()=>arsenal.forge(0,i))
 loadout.ids=group.map(x=>x.id)
 for(const x of group){x.lines={};x.cost=arsenal.types[i][2]}
 expect(arsenal.cost(loadout)===5*arsenal.types[i][2],'cost '+i)
 tap('test')
 for(let f=0;f<1202;f++)check.tick(.05)
 expect(s.records[0].damage['Kiếm #'+group[0].id]>0,'blade damage '+i)
 print('5x',i,s.records[0].dps)
}
expect(readRoadSave(JSON.stringify(s)),'save new arsenal')
const heavy=arsenal.blades()[0],dummy=()=>({hp:1e9,max:1e9,stats:arsenal.stats(),x:200,y:350})
const randomBefore=Math.random
Math.random=()=>.99
tap('test')
function strikeHeavy(m){
 const prev=m.hp
 check.land({m,x:heavy,count:5,amt:12,bonus:0,name:'Kiếm #'+heavy.id})
 return prev-m.hp
}
const victim=dummy(),firstHit=strikeHeavy(victim)
expect(strikeHeavy(victim)>firstHit,'heavy stacking')
strikeHeavy(victim)
expect(strikeHeavy(victim)>3*firstHit,'fourth strike double')
expect(strikeHeavy(dummy())===firstHit,'switch clears stacks')
tap('abort')
loadout.treasure=10
check.incoming(dummy(),check.hp+1)
expect(check.hp===arsenal.stats().hp*.5,'phoenix revival')
check.incoming(dummy(),check.hp+1)
expect(!check.hp,'phoenix only once')
Math.random=randomBefore
print('road OK')
}})()
`)
