load('js/bi-tich.js')
// Người chơi mới đi hết 13 tầng Luyện Khí: thứ tự mở khóa, quà, nhịp thời gian, treo máy không tăng tu vi.
let seed=globalThis.luckSeed||42
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
load('js/gear.js');load('js/khai-mo.js')
const env=readFile('tests/road.js').split('const mids=')[0].replace("hash:'#test-v7'","hash:''").replace('const roadSetup',()=>"'+readFile('js/quests.js')+';const roadSetup")
eval(env+`
const p=check.bridge.get(),C=window.LinhCraft,P=check.P
expect(s.path.seen===1&&!s.stock[1]&&!s.paper&&!s.sets[0].spell,'empty hands')
expect(readRoadSave(JSON.stringify(s)),'new save reads back')
window.LinhCraft.hasten(KhaiMo.PACE.brew,KhaiMo.PACE.first)
let ticks=0
const start=Date.now()
Date.now=()=>start+ticks*50
const claim=()=>KhaiMo.claim(s,p,{bag:n=>P.personal.gift(n),plan(){s.khoi.co[6]={plan:1,sao:0,cap:0,manh:0};s.khoi.part=8}})
// Khóa thì không rơi: chưa tới tầng thì kho của thứ đó phải trống.
const empty=()=>{
 const n=s.path.seen
 if(n<3)expect(!s.personal.pack.length&&!P.personal.bagCount()&&s.personal.worn.every(x=>!x),'gear before step 3')
 if(n<4)expect(!s.inc&&!s.qi,'incense before step 4')
 if(n<5)expect(s.ore.every(v=>!v),'ore before step 5')
 if(n<6)expect(p.herbs.every(v=>!v),'herbs before step 6')
 if(n<7)expect(!s.paper&&!s.cinnabar,'paper before step 7')
 if(n<11&&!s.bossCleared)expect(!s.tickets,'tickets before step 11')
}
function outfit(){
 if(!KhaiMo.has(s,'do'))return
 for(let more=true;more;){for(const x of P.personal.best().list)P.personal.wear(x.id);P.personal.drop(s.personal.pack.map(x=>x.id));more=!!P.personal.open(200).length}
 P.offer(s.inc)
 for(let more=true;more;)more=P.personal.enhance(s.personal.plus.indexOf(Math.min(...s.personal.plus)),0)
}
function work(){
 empty()
 if(KhaiMo.has(s,'kiem')){
  const q=s.ore.findIndex(v=>v>=6)
  if(q>=0)P.forge(q,1)
  P.quickEquip()
 }
 if(KhaiMo.has(s,'dan')){
  C.settle(p,Date.now())
  while(p.queue.length<3&&C.brew(p,0,Date.now()));
  if(p.pills[0]&&s.xp<100)action('pill:0')
 }
 outfit()
 // Làm việc của từng tầng như người chơi chịu khó: mỗi việc mất chừng một phút, riêng ải đầu để tới tầng 9.
 const v=KhaiMo.trial({s,p})
 if(v&&ticks-(at[v.tier]||0)*1200>1200){
  if(v.tier===7)P.craft(1)
  // Đánh thật với Sơn Nhạc, thua thì hai phút sau thử lại.
  if(v.tier===8&&ticks-tried>2400){
   tried=ticks;action('boss');action('fight')
   for(let i=0;i<1300&&check.duel;i++){check.tick(.05);ticks++}
   duels++;action('close')
  }
  if(v.tier===9&&ticks-(at[9]||0)*1200>3600)p.harvested=3 // hai lượt gieo, mỗi lượt một phút
  if(v.tier===10){P.khoi.forge(6);s.sets[s.set].doi=P.khoi.own(6)?[6]:[];if(P.cost(s.sets[s.set])>P.cap()){s.sets[s.set].ids.pop()}}
  if(v.tier===11)P.seek()
 }
 const got=KhaiMo.pass({s,p});if(got){passed.push(got.tier);print('  xong việc tầng',got.tier,'phút',(ticks/1200).toFixed(1))}
}
const passed=[]
let tried=-9999,duels=0
const at=[0,0]
let last=0,backs=0,depth=1
for(;ticks<20*60*200&&s.path.seen<13;ticks++){
 check.tick(.05)
 if(P.depth()<depth)backs++
 depth=P.depth()
 const v=claim()
 if(v){at.push(ticks/1200);print('tầng',v.tier,v.name,'phút',(ticks/1200).toFixed(1),'yêu',s.kills,'(+'+(s.kills-last)+')','độ sâu',s.mapId+'/'+P.depth(),'lùi',backs);last=s.kills;backs=0
  expect(readRoadSave(JSON.stringify(s)),'save at step '+v.tier)}
 if(ticks%200===0)work()
}
print('số lần đánh Sơn Nhạc',duels,'việc đã xong',passed.join())
expect(s.path.done>=11&&s.bossCleared&&duels<=4,'first boss falls within a few tries')
expect(s.path.seen===13&&s.xp===100,'all thirteen steps')
expect(at[6]>=1&&at[6]<=4,'kiln open within four minutes, got '+at[6])
expect(at[13]>=15&&at[13]<=40,'thirteen steps in about half an hour, got '+at[13])
// Treo máy không cho tu vi.
const idle=cultivate({...KhaiMo.fresh(),last:0,rate:30,kpm:30})
idle.offline(3600000)
expect(idle.s.kills>0&&!idle.s.xp&&!idle.s.path.kills,'idle brings no cultivation')
// Save cũ giữ mọi thứ đã mở, và đang ở đâu thì đi tiếp từ đó.
const veteran=cultivate({last:0,xp:20})
expect(KhaiMo.has(veteran.s,'phap')&&!KhaiMo.waiting(veteran.s),'old saves stay open')
for(let i=0;i<60;i++)veteran.kill()
expect(veteran.s.xp>20&&veteran.s.xp<42,'old saves go on from their own place')
for(const path of [{seen:14,kills:0},{seen:0,kills:0},'x',{seen:2,kills:-1}])expect(cultivate({path}).s.path.seen===13,'bad field opens everything')
print('Luyện Khí OK')
}})()
`+'`)')
