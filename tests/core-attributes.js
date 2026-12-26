// Không mặc trang bị thì dù kiếm tốt nhất cũng không vượt được rào cảnh giới. Trận cân sức: tests/cong-phap.js
let seed=2
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
eval(readFile('tests/road.js').split('const mids=')[0]+`
const p=check.P
const R=RoadCore
expect(R.ranks.flat().length===27,'27 ranks')
for(const row of R.ranks)for(const a of row){
 expect(R.damage(a,a,a.atk)>0,'same realm')
 expect(a.spirit===row[0].spirit,'fixed capacity')
}
expect(R.suppression(0,1)===1&&R.suppression(1,2)===1&&R.suppression(2,3)===.4&&R.suppression(3,3)===1,'suppression')
expect(Math.abs(R.suppression(2,4)-.16)<1e-9,'stacked suppression')
const k=R.ranks[2][3],na=R.ranks[3][0]
const full={...k,atk:k.atk*1.6,def:k.def*1.6}
expect(Math.round(R.damage(full,na,full.atk))===247,'Kết Đan')
expect(Math.round(R.damage(na,full,na.atk))===3324,'Nguyên Anh')
let rolls=0
expect(!R.strike(k,1,90,()=>{rolls++;return .75}).critical&&rolls===1,'one capped crit roll')
const legacy=cultivate({stage:5})
legacy.s.ore[0]=100
for(let i=0;i<6;i++)legacy.build().ids.push(legacy.forge(0,1).id)
expect(legacy.fitSets()&&legacy.cost(legacy.build())<=6&&legacy.s.bag.length===6&&!legacy.fitSets(),'old builds retained')
expect(readRoadSave(JSON.stringify(legacy.s)),'round trip')
action('tab18');action('profile:1');drawPanel();expect(check.panel.innerHTML.includes('Bạo thương'),'character sheet')
action('close')

s.khoi.co[8]={plan:0,sao:10,cap:40,manh:0}
s.stage=5;s.highestMap=6
for(const [r,x,n] of [[2,100,31],[3,100,61]]){
 s.bag=[];Object.assign(s,{coreRealm:r,up:!!r,xp:x,bossCleared:n-1,rewardClaimed:n-1})
 const a=s.sets[s.set]={ids:[],spell:2,phap:BiTich.bare(),doi:[8],relic:false}
 s.sach.qc={than:1};BiTich.readBook(s,'than');s.sach.tang={kiem:[0,0,34,44][r]};BiTich.wearSet(s,a,'than')
 // One stock of every sword, then the game's own best fit for the spirit left.
 for(let k=1;k<=8;k++)for(let i=0;i<5;i++){s.ore[4]=30;p.forge(4,k).lines={0:15,2:9,3:24}}
 p.quickEquip()
 print(p.cost(a),a.ids.map(id=>s.bag.find(x=>x.id===id).k).join(''))
 let wins=0,left=0
 for(let i=0;i<40;i++){
 s.stock[2]=100;action('floor:'+n);action('fight')
 for(let j=0;j<2500&&check.duel;j++)check.tick(.025)
 wins+=+check.report.win;left+=check.report.hp
 }
 expect(p.cost(a)<=p.cap(),'legal preset')
 expect(!wins,'barrier '+n)
 print(p.stats().name,'vs',n,wins+'/40')
}
}})()
`+'`)')
