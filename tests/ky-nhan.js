// Dùng cùng môi trường, nhân vật và vòng chiến đấu như tests/road.js.
const harness=readFile('tests/road.js').split('const mids=new Set()')[0]
 .replace("readFile('js/su-kien.js')", "readFile('js/asset-list.js')+readFile('js/ky-nhan.js')+readFile('js/ky-nhan-atlas.js')+readFile('js/ky-nhan-anh.js')+readFile('js/ky-nhan-xem.js')+readFile('js/su-kien.js')")
eval(harness+`
let seed=731;Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
document.body={append(){}}
s.path={...s.path,seen:7};s.xp=51
const before=s.bossCleared
tap('sk:kn')
for(let b=0;b<3;b++){
 s.kyNhan.id=b
 tap('kn:one')
 const f=check.duel
 expect(f?.kn?.id===b,'boss '+b)
 tap('knSpeed')
 for(let i=0;i<3610&&check.duel;i++){
  check.tick(1/60)
  if(i%30===0){paint();hud()}
 }
 print(b,f.kn.total,f.kn.bars)
 expect(!check.duel&&f.kn.total>0&&s.kyNhan.coin===10*(b+1),'settled')
 expect(s.bossCleared===before&&s.kyNhan.used===b+1,'tower intact')
}
tap('kn:one');expect(!check.duel,'no fourth')
tap('kn:page:1');tap('kn:page:2');tap('kn:2:0');expect(s.kyNhan.coin===10,'purchase')
s.kyNhan.id=KyNhan.weekday(s.kyNhan.day)%3
expect(readRoadSave(JSON.stringify(s))?.kyNhan?.used===3,'saved')
const B=BiTich,p=check.P,b=p.build()
s.coreRealm=2;s.up=true;s.stage=5;s.highestMap=6
for(const v of B.sets){
 for(const x of s.sets)x.phap=B.bare()
 s.sach=B.fresh();s.sach.qc={[v.id]:1};B.readBook(s,v.id);s.bag=[];b.ids=[];b.doi=[]
 if(v.src==='kiem'){for(let k=1;k<6;k++){s.ore.fill(100);p.forge(0,k)};b.ids=s.bag.map(x=>x.id).slice(0,5)}
 if(v.src==='khoi'){s.khoi.co[8]={plan:0,sao:10,cap:40,manh:0};b.doi=[8]}
 B.wearSet(s,b,v.id);b.spell=v.id==='phu'?1:0;s.auto=false;s.stock[1]=1e4
 const scores=[]
 s.kyNhan.base=RoadCore.hero(s);s.kyNhan.used=0
 for(let id=0;id<3;id++){
  s.kyNhan.id=id;tap('kn:one');const f=check.duel
  for(let i=0;i<3610&&check.duel;i++)check.tick(1/60)
  expect(!check.duel&&f.kn.total>0,'combat '+v.id)
  scores.push(Math.floor(100*f.kn.total/f.kn.base.hp/30))
 }
 print(v.id,scores.join('/'))
}
s.kyNhan.used=0;tap('kn:auto')
for(let i=0;i<10820&&check.duel;i++)check.tick(1/60)
expect(!check.duel&&s.kyNhan.used===3,'auto')
let day=20003
while(KyNhan.weekday(day))day++
const state={path:{seen:7},xp:50},rewards=[],make=()=>KyNhan.attach(state,{give:x=>rewards.push(x)},()=>day)
let game=make(),a=game.current(),q=game.reserve()
expect(make().current().used===1,'reload')
let target={max:q.base.hp*30,hp:q.base.hp*30}
let n=KyNhan.take(q,target,target.hp*76,1);target.hp-=n
expect(q.bars>1&&target.hp>0&&target.hp<=target.max,'carry')
game.finish(q,20,'dead');game.finish(q,20,'dead')
expect(a.coin===10&&rewards.length===1&&a.points===7600,'once')
expect(game.claim(0,4)&&!game.claim(0,4)&&game.claim(1,3),'claim')
expect(game.claim(2,6)&&!game.claim(2,6),'cap')
day++;a=game.current();expect(!a.used&&!a.points&&a.week===7600&&a.coin===40,'day')
day--;expect(!game.reserve()&&!game.claim(2,0),'rollback')
day+=7;a=game.current();expect(!a.week&&!a.bought[6]&&a.coin===40,'week')
for(let b=0;b<3;b++){
 a.id=b;const f={kn:game.reserve(),m:{},events:[]},moves=new Set()
 for(let j=0;j<3600;j++){KyNhan.step(f,j/60,0);moves.add(f.kn.pose)}
 expect([3,5,6,7,10].every(i=>moves.has(i)),'all moves '+b+' '+[...moves])
}
}})()`+'\x60)')
