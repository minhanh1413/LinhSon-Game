// Thứ hai là ngày đầu tuần. Chốt chỉ số gốc theo cảnh giới, độc lập trang bị.
const KyNhan=(()=>{
 const names=['Kim Thiền Lộc','Thụy Kiếm Nga','Thiết Sạn Mã']
 const daily=[[50,'5 phần linh thạch',{vang:5}],[150,'3 giấy phù · 2 chu sa',{paper:3,cinnabar:2}],[300,'2 vé tham ngộ',{ve:2}],[600,'5 linh kiện · 2 Cơ Lệnh',{part:5,lenh:2}],[1000,'30 Kỳ Nhân Lệnh',{kn:30}]]
 const weekly=[[500,'30 Kỳ Nhân Lệnh',{kn:30}],[1500,'5 vé tham ngộ',{ve:5}],[3000,'10 Cơ Lệnh',{lenh:10}],[5000,'100 Kỳ Nhân Lệnh',{kn:100}],[7000,'Bí tịch tự chọn bậc 2',{sach:1}]]
 const shop=[[20,'10 linh thực',{thuc:10},10],[20,'5 giấy phù',{paper:5},10],[25,'5 chu sa',{cinnabar:5},10],[40,'3 vé tham ngộ',{ve:3},5],[60,'5 Cơ Lệnh',{lenh:5},5],[80,'10 linh kiện',{part:10},5],[100,'Rương · 5 khoáng Trung',{ore:[2,5]},3],[250,'Bí tịch tự chọn bậc 2',{sach:1},1]]
 const nat=n=>Number.isSafeInteger(n)&&n>=0
 function valid(v){
  return v&&['day','used','points','week','coin','best','dc','wc','id'].every(k=>nat(v[k]))&&v.used<=3&&v.id<3&&(weekday(v.day)===6||v.id===weekday(v.day)%3)&&Array.isArray(v.bought)&&v.bought.length===8&&v.bought.every(nat)&&v.base&&['hp','atk','def','realm'].every(k=>nat(v.base[k]))&&v.base.hp>0&&v.base.realm<5
 }
 const weekday=d=>(d+3)%7
 function attach(s,K,clock=()=>KhoiLoi.dayOf(Date.now())){
  const open=()=>!!(s.up||s.coreRealm||(s.path?.seen??13)>=7)
  let v=valid(s.kyNhan)?s.kyNhan:null,result=null
  function current(){
   const day=clock(),wd=weekday(day)
   if(!v||day>v.day){
    const same=v&&day-wd===v.day-weekday(v.day)
    const {hp,atk,def,realm}=RoadCore.hero(s)
    v=s.kyNhan={day,id:wd%3,base:{hp,atk,def,realm},used:0,points:0,dc:0,best:v?.best||0,coin:v?.coin||0,
     week:same?v.week:0,wc:same?v.wc:0,bought:same?v.bought:Array(8).fill(0)}
    result=null
   }
   return v
  }
  function claim(group,i){
   const a=current(),list=[daily,weekly,shop][group],row=list?.[i]
   if(!open()||a.day!==clock()||!Number.isInteger(i)||!row)return false
   const [need,,gift,limit]=row,key=group?'wc':'dc'
   if(group===2){
    if(a.bought[i]>=limit||a.coin<need)return false
    a.bought[i]++;a.coin-=need
   }else{
    if((group?a.week:a.points)<need||a[key]&(1<<i))return false
    a[key]|=1<<i
   }
   if(gift.kn)a.coin+=gift.kn
   else K.give(gift)
   return true
  }
  function reserve(){
   const a=current()
   if(!open()||a.day!==clock()||a.used>=3)return null
   a.used++
   return {owner:a,id:a.id,base:a.base,total:0,bars:0,heat:0,stack:0,count:0,cd:{},next:2.2,pose:0,since:0,sleep:0,protect:0,chant:0,slow:0,lock:0,weak:0}
  }
  function finish(q,time,reason){
   if(q.done||q.owner!==v)return
   q.done=true
   const score=Math.floor(q.total*100/q.base.hp/30)
   const record=q.total>v.best
   v.points+=score;v.week+=score;v.best=Math.max(v.best,q.total);v.coin+=10
   K.give({vang:3,thuc:2})
   result={score,record,total:q.total,time,bars:q.bars,reason}
  }
  return {open,current,claim,reserve,finish,get result(){return result}}
 }
 // Cùng một chỉ số động tác cho luật, ảnh và tên chiêu.
 const rules=[
  [[10,18,40],[5,15,20],[7,10,20],[6,6,0],[3,2.4,0]],
  [[10,18,40],[5,12,0],[7,8,20],[3,1.8,0]],
  [[10,0,0],[7,10,20],[6,6,0],[5,12,0],[3,2.6,0]]
 ]
 function step(f,u,delay){
  const q=f.kn,b=q.id
  q.next+=delay
  f.m.phase=u>=40
  if(u+1e-8<q.next)return
  if(u>=40&&!q.changed&&!q.sleep){
   q.changed=true;q.pose=8;q.since=u;q.next=u+1.6;return
  }
  const wake=b===1&&q.sleep>0
  const [i,cd]=wake?[6,0]:rules[b].find(([i,,min])=>u>=min&&(!q.cd[i]||u>=q.cd[i])&&(i!==10||b!==2||q.heat>=100))||[]
  if(!i)return
  const rage=u>=40
  q.cd[i]=u+cd*(rage?.8:1);q.pose=i;q.since=u
  q.next=u+({5:1.6,6:1.8,7:b===0?3.15:2.8,10:2.5}[i]||.95)
  const power=q.base.atk*.16*(1+.05*q.bars)*(rage?1.25:1)*(1+.03*Math.floor(q.heat/10))
  const hit=(at,n,effect)=>f.events.push({from:u,end:u+at,loss:n*power,skill:i!==3,effect})
  if(i===3){hit(.4,[1,.9,1.2][b]);if(b===2)q.heat+=10}
  else if(!b){
   if(++q.count%3===0)q.protect=u+3
   if(i===5)q.chant=u+4
   if(i===6)hit(1.12,1.6,'slow')
   if(i===7)for(let j=0;j<6;j++)hit(1.33+j*.12,.35,j===5?'lock':null)
   if(i===10)hit(1.65,3.5)
  }else if(b===1){
   if(i===5){q.sleep=q.next=u+3;q.stack=0}
   if(i===6){hit(1.12,2.8*(1+.08*q.stack));q.sleep=0;q.stack=0}
   if(i===7)hit(1.45,1.8,'weak')
   if(i===10)for(let j=0;j<5;j++)hit(1.65+j*.16,.65)
  }else{
   if(i===5)q.heat+=30
   if(i===6){hit(1.12,.9);hit(1.28,.9);q.heat+=20}
   if(i===7){hit(1.45,1.5);for(let j=1;j<=4;j++)hit(1.45+j,.3)}
   if(i===10){hit(1.65,4);q.heat=0}
   q.heat=Math.min(100,q.heat)
  }
 }
 function take(q,m,amount,u){
  if(q.sleep>u)q.stack=Math.min(10,q.stack+1)
  const n=Math.max(1,Math.round(amount*(q.sleep>u?1.35:1)*(q.protect>u?.8:1)*(q.chant>u?.7:1)*(q.weak>u?.8:1)))
  q.total+=n
  // Hàm gọi trừ n sau khi cộng đủ máu các tầng tiếp theo.
  while(m.hp<=n){m.max=Math.round(q.base.hp*30*1.15**(++q.bars));m.hp+=m.max}
  return n
 }
 return {names,daily,weekly,shop,valid,weekday,attach,step,take}
})()
