const window=globalThis
load('js/crafting.js')
load('js/equipment.js')
load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');load('js/path.js')
const C=LinhCraft
function check(ok,label){if(!ok)throw Error(label)}
function fresh(){
 const p={lv:29,chapter:8,gold:10000,ore:500,active:[],queue:[],herbs:Array(12).fill(0)}
 Armory.init(p);C.init(p);p.equipmentV1.forest=1
 return p
}
const p=fresh(),g={id:5,end:600000}
for(let i=0;i<C.minutes.length;i++){
 const t=C.minutes[i]*60000
 check(C.age(g,t-1)===(C.years[i-1]||0)&&C.age(g,t)===C.years[i],'age boundary '+i)
}
const old={herbs:[5,...Array(11).fill(0)],books:[1,1,0,0,0,0],pills:[3,0,1,0,0,2],pages:[0,0,3,0,0,0],queue:[{id:5,n:2,end:10}],equipmentV1:{m:Array(12).fill(0)}}
C.init(old);C.init(old);C.settle(old,10);C.settle(old,10)
check(old.pills.length===9&&old.pills[5]===4&&old.pages[2]===3&&C.plain(old,0)===5,'old inventory and queue')
for(let i=0;i<C.names.length;i++){
 const player=fresh()
 player.pages[i]=C.pages[i]
 if(i)check(C.learn(player,i)&&!C.learn(player,i),'learn once')
 for(const [h,n,y=10] of C.plants[i])C.add(player,h,y,n)
 C.link({...C.extra[i]})
 if(C.cores[i]){
  const [id,n]=C.cores[i],before=JSON.stringify(player)
  check(!C.brew(player,i,0)&&before===JSON.stringify(player),'missing core')
  player.equipmentV1.m[id]=n
 }
 check(C.batches(player,i)===1&&C.brew(player,i,0)&&!C.batches(player,i),'recipe '+i)
 check(Object.keys(C.extra[i]||{}).every(k=>!C.spare(k)),'extra paid '+i)
 C.settle(player,player.queue[0].end)
 check(player.pills[i]>0&&player.herbs.every(n=>!n),'settle '+i)
}
C.add(p,0,10,12);C.add(p,2,10,8)
for(let i=0;i<3;i++)check(C.brew(p,0,0)&&p.queue[i].end===(i+1)*180000,'serial queue')
const before=JSON.stringify(p)
check(!C.brew(p,0,0)&&before===JSON.stringify(p),'full kiln')
C.add(p,6,1000,12);C.add(p,6,50,1)
check(!C.take(p,[[6,2]],true)&&!C.take(p,[[6,2,50]]),'protect old plants')
check(C.take(p,[[6,1,50]])&&C.count(p,6,1000)===12,'youngest first')
for(let i=1;i<=11;i++){
 const x=fresh(),fees=Armory.recipe(i,2,3).fees
 x.equipmentV1.m.fill(200)
 const rows=Armory.botanical(i,fees)
 const original=JSON.stringify(x)
 let refused=false
 try{Armory.change(x,'craft',i,2,3)}catch{refused=true}
 check(refused&&original===JSON.stringify(x),'reject missing plant '+i)
 for(const [h,n,y=10] of rows)C.add(x,h,y,n)
 Armory.change(x,'craft',i,2,3)
 check(x.herbs.every(n=>!n)&&C.count(x,6,50)===0,'relic '+i)
}
const P=cultivate({stage:4,paper:2,ink:1,cinnabar:1})
check(!P.craft(2)&&P.s.paper===2&&P.s.ink===1,'no partial debit')
P.s.cinnabar=2
check(P.craft(2)&&P.s.stock[2]===10&&!P.s.paper&&!P.s.ink&&!P.s.cinnabar,'charm cost')
print('Crafting OK')
// Luyện nhiều lần trong một mẻ
{
 C.link({})
 const p=fresh();C.add(p,0,10,60);C.add(p,2,10,40)
 check(C.most(p,0)===20&&!C.brew(p,0,0,21)&&!C.brew(p,0,0,0)&&!C.brew(p,0,0,1.5),'không vượt nguyên liệu')
 const gold=p.gold
 check(C.brew(p,0,0,5)===5&&p.herbs[0]===45&&p.herbs[2]===30&&p.gold===gold-5*C.fee(0),'trừ đủ năm lần')
 check(C.brew(p,0,0)===1&&p.queue[1].end===6*180000,'mẻ sau chờ mẻ trước xong hẳn')
 C.settle(p,2*180000)
 check(p.pills[0]>=2&&p.pills[0]<=4&&p.queue.length===2&&p.queue[0].more===2,'ra lò từng viên')
 const calls=[];C.settle(p,6*180000,(id,n)=>calls.push(n))
 check(calls.length===1&&!p.queue.length&&p.pills[0]>=6&&p.pills[0]<=12,'xong cả hai mẻ, báo một lần')
 C.add(p,0,10,999);C.add(p,2,10,999);p.gold=1e6
 check(C.most(p,0)===99,'trần 99 lần')
 p.books[2]=1;for(const [h,n,y=10] of C.plants[2])C.add(p,h,y,n*3)
 p.equipmentV1.m[C.cores[2][0]]=99
 check(C.batches(p,2)>1&&C.most(p,2)===1,'đan đột phá mỗi mẻ một lần')
}
