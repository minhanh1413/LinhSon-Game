load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');eval(readFile('js/path.js')+`
function ok(x,m){if(!x)throw Error(m)}
for(let stage=0;stage<=5;stage++){
 const legacy={stage,sets:[0,1].map(()=>({ids:[],skills:[],pet:0,spell:1})),bag:[],ore:[3,2,1,0,0],tickets:8,last:0}
 const old=readRoadSave(JSON.stringify(legacy))
 ok(old,'legacy read')
 const p=cultivate(old,()=>.99),s=p.s
 ok(s.highestMap===stage+1&&s.mapId===stage+1&&s.bossCleared===Math.ceil(stage/2),'conversion')
 ok(s.tickets+s.lenh===8&&s.rewardClaimed===s.bossCleared,'no gifts')
 ok(readRoadSave(JSON.stringify(s)),'roundtrip')
 for(const patch of [{version:9},{mapId:7},{highestMap:8},{rewardClaimed:99},{farmStats:{1:{}}},{depth:{at:[1],best:[1],kills:0}},{depth:{...s.depth,at:[99,1,1,1,1,1]}},{history:[{}]}])
  ok(!readRoadSave(JSON.stringify({...s,...patch})),'schema')
}
const p=cultivate({last:0},()=>.99),s=p.s
ok(!p.selectMap(2)&&p.depth()===1,'locked')
for(let i=1;i<=5;i++){
 for(let j=0;j<6;j++)p.kill()
 for(let d=2;d<5;d++)ok(!p.descend()&&p.depth()===d&&s.mapId===i,'one depth')
 p.ascend();ok(p.depth()===3&&s.depth.best[i-1]===4,'pushed back')
 p.descend();ok(p.descend()&&s.mapId===i+1&&p.depth()===1,'map opens at 5')
}
ok(!p.descend()&&p.depth()===2&&s.mapId===6,'no map after the last')
p.ascend();p.ascend();ok(p.depth()===1,'never above the first')
for(let j=0;j<6;j++)p.kill()
ok(s.ore[0]===6&&s.bossCleared===0,'starter across maps')
ok(p.selectMap(1)&&s.highestMap===6&&p.cap()===6,'revisit')
for(let i=1;i<=6;i++)for(const l of [1,4,20,50]){
 const rates=p.rates(l,i)
 ok(Math.abs(rates.reduce((a,b)=>a+b)-100)<1e-7&&rates.every((n,j)=>!n||p.maps[i-1][3][j]),'rates')
}
const r={floor:1,time:10,hp:0,signature:'x',win:true}
ok(p.record(r)&&!p.record({...r,time:11})&&s.bossBest[1].time===10&&s.tickets===5,'first reward')
ok(readRoadSave(JSON.stringify(s)),'save after fight')
ok(p.offline(2500)===0&&p.offline(5000)===1&&!p.offline(5000)&&!p.offline(0),'clock')
ok(p.offline(999999999)===480*12,'cap')
const deep=RoadCore.enemy(1,false,false,11),top=RoadCore.enemy(1,false,false)
ok(Math.abs(deep.hp/top.hp-1.15**10)<.1&&deep.def===top.def,'foes grow with depth')
const bag=[{id:1,k:7,q:2,forged:true,power:224,cost:3,lines:{12:1}},{id:2,k:8,q:0,forged:true,power:1200,cost:8,lines:{}}]
const older=cultivate({...JSON.parse(JSON.stringify(s)),depth:undefined,swordRev:undefined,seq:2,bag})
ok(older.s.bag[0].power===420&&older.s.bag[0].cost===3&&older.s.bag[1].power===900&&older.s.bag[1].cost===6,'old swords rebalanced')
// Mốc mở bản đồ từng là độ sâu 10. Ai đã qua mốc mới thì vào chơi là bản đồ kế mở luôn.
const mid=JSON.parse(JSON.stringify(cultivate({last:0}).s));Object.assign(mid,{stage:3,mapId:4,highestMap:4,depth:{at:[10,10,10,6,1,1],best:[10,10,10,7,1,1],kills:31}})
ok(readRoadSave(JSON.stringify(mid)),'old depth save reads')
const moved=cultivate(JSON.parse(JSON.stringify(mid)))
ok(moved.s.stage===4&&moved.s.highestMap===5&&moved.s.mapId===5&&moved.s.depth.kills===0&&moved.s.depth.best[3]===7&&readRoadSave(JSON.stringify(moved.s)),'next map opens at once')
const low=cultivate({...JSON.parse(JSON.stringify(mid)),depth:{at:[10,10,10,3,1,1],best:[10,10,10,4,1,1],kills:21}})
ok(low.s.highestMap===4&&low.hold()&&low.depth()===3&&low.s.depth.kills===10,'a lost keeper costs half the kills, not a depth')
low.selectMap(1);ok(!low.hold(),'finished maps push back as before')
ok(RoadCore.gateKills(4,3)===25&&RoadCore.gateKills(4,6)===50,'fewer foes on the road')
ok(older.s.depth.best.join()==='5,5,5,5,5,1'&&readRoadSave(JSON.stringify(older.s)),'old save keeps its maps')
print('map saves OK')
`)
