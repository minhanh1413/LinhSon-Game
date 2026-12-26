// New profile, no test stock or free gear, no boss clears.
let seed=42
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
load('js/gear.js')
const env=readFile('tests/road.js').split('const mids=')[0].replace("hash:'#test-v7'","hash:''")
eval(env+`
expect(!s.bag.length&&s.mapId===1&&!s.tickets,'fresh')
let ticks=0
const p=check.bridge.get(),craft=window.LinhCraft
p.tracked=2
const start=Date.now()
Date.now=()=>start+ticks*50
function advance(){check.tick(.05);ticks++}
function upgrade(){
 craft.settle(p,Date.now())
 if(s.stage){
  for(let n=0;n<3&&s.xp<100;n++)if(!craft.brew(p,0,Date.now()))break
  for(let n=p.pills[0];n>0&&s.xp<100;n--)action('pill:0')
 }
 const q=s.ore.findIndex(v=>v>=6)
 if(q>=0&&check.P.cost(check.P.build())+2<=check.P.cap()){
  action('base:1');action('ore:'+q);action('forge');action('equip:'+s.seq);action('close')
 }
}
// A player who offers all incense, opens every bag, wears what is stronger and spends what piles up.
function outfit(){
 if(check.P.personal.kindle(Date.now()))check.P.merit(0)
 check.P.offer(s.inc);check.P.personal.raise(c=>p.gold>=c&&(p.gold-=c,true),Date.now())
 const g=s.personal
 do{
  for(const x of check.P.personal.best().list)check.P.personal.wear(x.id)
  check.P.personal.drop(g.pack.map(x=>x.id))
 }while(check.P.personal.open(200).length)
 for(let more=true;more;){
  more=false
  const i=g.plus.indexOf(Math.min(...g.plus))
  if(check.P.personal.enhance(i,check.P.stats().realm))more=true
 }
 // Spend spare spirit stones on lines that do not raise damage.
 for(let n=0;n<20&&p.gold>2000;n++){
  const i=g.worn.findIndex(x=>x&&x.lines[0][0]!==7&&x.lines[0][0]!==3);if(i<0)break
  if(!check.P.personal.reroll(i,0,c=>p.gold>=c&&(p.gold-=c,true)))break
  const was=check.P.rating(),x=g.worn[i],old=x.lines[0]
  x.lines[0]=g.offer.line;const now=check.P.rating(check.P.build(),x);x.lines[0]=old
  check.P.personal.settle(now>was)
 }
 for(let k=8;k>=1;k--)for(let q=4;q>=0;q--)if(s.bag.length<60&&s.stage>=check.P.types[k][3])check.P.forge(q,k)
 check.P.quickEquip()
 for(const x of [...s.bag])if(s.bag.length>40&&!x.lines[0])check.P.salvage(x)
}
const opened=[]
for(let i=0;i<20*60*60*6&&s.highestMap<6;i++){
 const was=s.highestMap
 advance()
 if(i%1200===0){upgrade();outfit()}
 if(s.highestMap!==was){opened.push(Math.round(ticks/1200));print('map',s.highestMap,'minute',opened.at(-1),'kills',s.kills,'fortune',s.level,'xp',s.xp,'swords',check.P.blades().map(x=>x.k).join(''),'plus',s.personal.plus.join(),'gear',(check.P.stats().atk/RoadCore.hero(s).atk).toFixed(2))}
}
print('depths',s.depth.best.join(),'minutes',Math.round(ticks/1200))
expect(s.highestMap===6,'all maps open')
if(typeof quick!=='undefined')throw 'stop'
check.P.selectMap(1)
// Mở đủ bản đồ sớm hơn trước vì đồ có tác dụng ngay, nên tu vi còn phải tích thêm.
for(let i=0;i<200000&&s.xp<100;i++){advance();if(i%200===0)upgrade()}
upgrade()
// Nhịp cày tới lúc đủ đồ do người chơi mô phỏng đo (docs/Economy.md). Ở đây chỉ thử đường đi: đủ đồ thì luyện và đột phá được.
p.pages[2]=craft.pages[2];p.gold+=1000
for(const [h,n,y] of craft.plants[2])craft.add(p,h,Math.max(y,10),n)
if(craft.cores[2])p.equipmentV1.m[craft.cores[2][0]]+=craft.cores[2][1]
for(const k in craft.extra[2])s[k]+=craft.extra[2][k]
if(p.queue.length){ticks+=Math.ceil((p.queue.at(-1).end-Date.now())/50);craft.settle(p,Date.now())}
action('book:2');action('mix:2')
ticks+=Math.ceil((p.queue.at(-1).end-Date.now())/50);craft.settle(p,Date.now())
expect(p.pills[2]>0,'crafted Trúc Cơ Đan')
action('rise')
expect(s.up&&!s.bossCleared&&readRoadSave(JSON.stringify(s)),'rise independent of boss')
print('Trúc Cơ',Math.round(ticks/20),'seconds')
action('boss');action('editBoss:8');expect(s.set===0,'editor uses active idle set');action('close');expect(s.set===0,'idle set unchanged')
action('fight')
const encounter=check.duel
for(let i=0;i<2500&&check.duel;i++)check.tick(.025)
const after=JSON.stringify(s)
check.finishDuel(encounter,true)
expect(after===JSON.stringify(s)&&readRoadSave(after),'callback idempotent')
action('boss');action('fight')
const claimed=s.rewardClaimed
action('retreat');expect(check.duel,'ask before leaving');action('retreat')
expect(!check.duel&&!check.report.win&&s.rewardClaimed===claimed&&!check.root.hidden,'retreat')
print('new profile OK')
}})()
`+'`)')
