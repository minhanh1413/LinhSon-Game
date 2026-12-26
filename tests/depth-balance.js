// How deep each build settles, and what gear is worth against the tower. Slow: run when tuning.
load('js/gear.js')
let seed=1
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
const part=globalThis.part||'all' // depth, tower or realm
eval(readFile('tests/road.js').split('const mids=')[0].replace("hash:'#test-v7'","hash:''")+`
const p=check.P,g=s.personal
s.stage=5;s.highestMap=6
function realm(r,x){Object.assign(s,{coreRealm:r,up:!!r,xp:x,coreTier:0,level:12});s.bag=[];for(const id of [4,8])s.khoi.co[id]={plan:0,sao:1,cap:4,manh:0}}
// Full set led by one stat: rank, item level and slot enhancement typical for the realm.
function dress(stat,rank,lv,plus){
 s.level=Math.max(12,rank)
 g.worn=g.worn.map((_,i)=>stat==null?null:{id:++g.seq,slot:i,rank,lv,roll:95,lines:[[i===3&&stat===3?7:stat,85],...[7,8,3,9].filter(k=>k!==stat&&(k!==3||i!==3)).slice(0,rank<3?0:rank<5?1:2).map(k=>[k,80])]})
 g.plus=g.worn.map(()=>stat==null?0:plus)
 // Any enhancement makes attach read the worn set again.
 g.plus[0]=Math.max(0,g.plus[0]-1);g.essence=1e6;p.personal.enhance(0,4)
}
function settle(map,ks,q,extra,gear,minutes=30){
 dress(...gear)
 const a=s.sets[0]=s.sets[s.set]={ids:[],spell:0,phap:BiTich.bare(),doi:[],relic:false,...extra}
 s.bag=[]
 for(const k of ks){s.ore.fill(1000);const x=p.forge(q,k);x.lines={};a.ids.push(x.id)}
 if(p.cost(a)>p.cap())throw Error('over budget '+p.cost(a))
 s.stock=[0,1e6,1e6]
 p.selectMap(map);s.depth.at[map-1]=s.depth.best[map-1]=1;s.depth.kills=0;check.reset()
 let depths=[],k0=s.kills
 for(let i=0;i<minutes*1200;i++){check.tick(.05);if(i%200===0){if(i>minutes*600)depths.push(p.depth())}}
 return {depth:depths.sort((x,y)=>x-y)[depths.length>>1],kpm:Math.round((s.kills-k0)/minutes),best:s.depth.best[map-1]}
}
if(part!=='tower'&&part!=='realm'){
 RoadCore.GATE.kills=25 // climb faster; the depth a build settles at stays the same
 const none=[null],set=n=>[n,12,35,6]
 realm(1,50)
 const rows=[
  ['Tay không',[],0,{},none],['2 Thanh Trúc Phàm',[1,1],0,{},none],
  ['5 Thanh Trúc Trung',[1,1,1,1,1],2,{},none],['3 Lưu Vân Trung',[6,6,6],2,{},none],
  ...[[7,'Liên kích'],[3,'Bạo kích'],[8,'Choáng'],[9,'Hút máu'],[10,'Né tránh'],[11,'Phản kích']].map(([k,name])=>['3 Lưu Vân + '+name,[6,6,6],2,{},set(k)]),['3 Xích Sa Thượng + Liên kích',[5,5,5],3,{spell:2},set(7)],
  ['3 Bạch Lộ + Né tránh',[4,4,4],3,{doi:[8]},set(10)],
  ['3 Tử Điện + Bạo kích',[7,7,7],3,{},set(3)],['Trọng Nhạc + Phản kích',[8],3,{doi:[8]},set(11)]]
 print('Bộ | map 1..6: độ sâu')
 for(const [name,ks,q,extra,gear] of rows)print(name+' | '+(globalThis.lands||[1,2,3,4,5,6]).map(m=>settle(m,ks,q,extra,gear).depth).join(' · '))
}
if(part==='realm'){ // what gear is worth in cultivation stages, on map 6
 RoadCore.GATE.kills=5
 const R=[[0,100],[1,0],[1,25],[1,50],[1,100],[2,0],[2,25],[2,50],[2,100],[3,0]]
 const names=['LK13','TC so','TC trung','TC hau','TC vien','KD so','KD trung','KD hau','KD vien','NA so']
 // rank, item level, plus: usual at that point, and the most the realm allows with old bags farmed for long
 const usual=[[8,25,4],[10,28,6],[11,30,7],[12,32,8],[14,38,10],[15,42,11],[17,45,12],[18,48,14],[20,50,15],[24,55,16]]
 const top=[[16,30,5],[21,40,10],[21,40,10],[26,45,10],[26,50,10],[31,55,15],[31,55,15],[36,55,15],[36,55,15],[46,55,20]]
 function gearFor(i,m){return m==='none'?[null]:[7,...(m==='usual'?usual:top)[i]]}
 function bondFor(i){s.treasures[11]=i>=5;s.bond.main=0;delete s.bond.items[11];if(i>=5){s.bond.items[11]={lv:Math.min(3,i-5),xp:0,name:'x',kills:0,bosses:0,since:0,lines:[7]};s.bond.main=11}p.bond.touch()}

 for(const i of globalThis.rows||R.keys())for(const m of ['none','usual','top']){
  realm(...R[i]);bondFor(i)
  const n=i<1?1:i<5?3:3
  const v=settle(6,i<1?[2,2,2]:[6,6,6],2,{},gearFor(i,m),14)
  print(names[i],m,v.depth,'kpm',v.kpm,'atk',Math.round(p.stats().atk),'rating',p.rating())
 }
}else if(part!=='depth'){
 for(const stat of globalThis.stats||[7,3,8,9,10,11])for(const [name,r,x,n,gear] of [['LK 13 đủ đồ',0,100,11,[7,10,28,5]],['TC viên mãn đủ đồ',1,100,21,[7,14,40,10]],['KĐ viên mãn đủ đồ',2,100,31,[7,20,50,15]],['NA sơ kỳ đủ đồ',3,0,51,[7,24,55,16]],['NA sơ kỳ đủ đồ',3,0,61,[7,24,55,16]]]){
  realm(r,x);dress(stat,...gear.slice(1))
  Object.assign(s,{bossCleared:n-1,rewardClaimed:n-1})
  const a=s.sets[s.set]={ids:[],spell:2,phap:BiTich.bare(),doi:[8],relic:false}
  for(let k=1;k<=8;k++)for(let i=0;i<5;i++){s.ore.fill(1000);p.forge(4,k).lines={0:15,2:9,3:24}}
  p.quickEquip()
  const bare=RoadCore.hero(s),v=p.stats();let wins=0
  for(let i=0;i<40;i++){s.stock[2]=100;action('floor:'+n);action('fight');for(let j=0;j<2500&&check.duel;j++)check.tick(.025);wins+=+check.report.win}
  print(PersonalGear.names[stat],name,'ải',n,wins+'/40','công x'+(v.atk/bare.atk).toFixed(2),'máu x'+(v.hp/bare.hp).toFixed(2),'liên kích '+v.combo)
 }
}
}})()
`+'`)')
