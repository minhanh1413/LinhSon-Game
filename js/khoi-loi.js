// Khôi lỗi: mười sáu con, sao, cấp, bộ, triệu hồi. Chỉ là dữ liệu và phép tính, không đụng DOM.
// Lưu ở s.khoi = {part, co:{id:{plan,sao,cap,manh}}, pity:[Cam,Đỏ], muon, lech, duc}, s.lenh (Cơ Lệnh) và s.ngay (phần rơi trong ngày).
// Đội ra trận là danh sách id ở sets[i].doi, nhiều hay ít tùy thần thức. Luật và số đo: docs/Khoi-loi.md
const KhoiLoi=(()=>{
 const tiers=['Bạc','Lục','Lam','Tím','Cam','Đỏ']
 const MAX=[5,10,15,20,25,25],COST=[2,3,4,5,6,8],STEP=4
 const realms=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
 const sets={
  thu:{name:'Bách Thú',bonus:['Đòn khôi lỗi +12%','Khí huyết chủ nhân +8%','Hợp kích Vạn Thú Bôn'],art:'hk-bach-thu'},
  vu:{name:'Thiên Vũ',bonus:['Khôi lỗi ra đòn nhanh +10%','Đòn khôi lỗi +10%','Hợp kích Vũ Lạc'],art:'hk-thien-vu'},
  binh:{name:'Huyền Binh',bonus:['Máu khôi lỗi +25%','Đòn khôi lỗi +10%','Hợp kích Tam Binh Trận'],art:'hk-huyen-binh'},
  co:{name:'Cơ Quan',bonus:['Chiêu khôi lỗi hồi nhanh 15%','Gãy thì lắp lại nhanh gấp đôi','Hợp kích Thiên Cơ Trận'],art:'hk-co-quan'}
 }
 const roles={ho:'Hộ vệ',cong:'Cường công',xa:'Đánh xa',tro:'Trợ lực'}
 // kind: gan đánh áp sát, xa bắn từ sau. block: % sát thương nhận thay. hp: phần khí huyết của chủ nhân.
 // chieu: [tên, loại, giây hồi, sức, số mục tiêu]. Sức đòn tính theo đòn thường của chính nó.
 const list=[
  [6,'Mộc Tích',0,'thu','ho','gan',24,20,.6,['Cuộn Giáp','khien',12,.06]],
  [9,'Mộc Diên',0,'vu','xa','xa',30,0,.4,['Lao Phong','loat',9,1.1,2]],
  [4,'Cương Giáp',1,'binh','ho','gan',35,35,1,['Thiết Bích','khien',12,.1]],
  [10,'Thiết Lang',1,'thu','cong','gan',46,0,.7,['Song Trảo','don',8,2.2,1]],
  [11,'Liên Nỏ Xa',1,'co','xa','xa',43,0,.5,['Tam Liên Phát','loat',8,.8,3]],
  [5,'Linh Cung',2,'binh','xa','xa',66,0,.6,['Liên Châu Tiễn','loat',9,.6,3]],
  [12,'Thanh Loan',2,'vu','tro','xa',54,0,.6,['Thanh Phong','thuc',12,.2]],
  [13,'Huyền Quy',2,'co','ho','gan',40,40,1.5,['Quy Bích','khien',12,.14]],
  [7,'U Ảnh',3,'vu','cong','xa',98,0,.7,['Dạ Vũ','loat',8,.65,5]],
  [14,'Song Đao Vệ',3,'binh','cong','gan',100,0,.8,['Toàn Phong Trảm','gam',8,1.3]],
  [15,'Đan Đồng',3,'co','tro','xa',64,0,.7,['Hồi Nguyên Đan','hoi',12,.08]],
  [8,'Kim Sư',4,'thu','ho','gan',123,45,1.3,['Sư Tử Hống','gam',10,1.2,0,'choang']],
  [16,'Thiên Tướng',4,'binh','cong','gan',132,15,1.1,['Trấn Địa Kích','gam',9,1.5,0,'pha']],
  [17,'Thiên Cơ Nữ',4,'co','xa','xa',126,0,.8,['Thiên Ti Trận','loat',9,.7,6,'cham']],
  [18,'Kỳ Lân',5,'thu','ho','gan',170,55,1.8,['Trấn Thiên Bộ','gam',9,1.8,0,'choang']],
  [19,'Chu Tước',5,'vu','cong','xa',186,0,1,['Phần Thiên Vũ','gam',9,2,0,'dot']]
 ].map(([id,name,tier,bo,role,kind,base,block,hp,c])=>({id,name,tier,bo,role,kind,base,block,hp,
  chieu:{name:c[0],kind:c[1],cd:c[2],x:c[3],n:c[4]||1,them:c[5]||''},color:tiers[tier],max:MAX[tier],cost:COST[tier]}))
 // Kỹ năng bị động chỉ để giải thích luật có sẵn: con này không nhận đòn. Không cộng sức mạnh.
 const NE={14:['Vô Ảnh Bộ','Thân pháp như bóng, quái đánh không trúng']}
 for(const m of list)m.ne=NE[m.id]||null
 const byId=Object.fromEntries(list.map(m=>[m.id,m])),ids=list.map(m=>m.id)
 // Các con đã có hình từ đầu. Con mới chỉ vào triệu hồi khi hình của nó có trong game.
 const PAINTED=[6,4,5,7,8]
 const HINH=[8,18,19]                       // những con đổi hình ở Kết Đan và Hóa Thần
 const FORGE=[[8,3],[15,8],[25,5],[40,3],[60,2],[90,3]] // linh kiện, khoáng để luyện chế lần đầu
 const LEVEL=[8,24,60,140,260]              // linh kiện một cấp, theo cảnh giới của cấp đó
 const STAR=[5,10,25,60,130]                // mảnh một sao, theo cảnh giới của sao đó
 // Thăng cảnh ở sao 6, 11, 16, 21: [vật liệu lõi, số lõi, khoáng].
 const GATE=[null,[7,3,6],[8,10,8],[11,25,10],[10,60,12]]
 const DUP=30,OVER=[10,20,40,80,200,600]    // bản trùng ra mảnh; con đã đầy sao thì đổi thành linh kiện
 const CAST={perDay:2,shard:3}              // đúc mảnh mỗi ngày
 const RATE=[42,30,17,8.5,2.2,.3],PITY=[60,400]
 const SKILL=3,CAP=65,TROVE=.002,REBUILD=20
 const DAY={ve:30,lenh:8}                   // trần rơi mỗi ngày
 const DROP={ve:.01,lenh:.004}
 // Điểm danh bảy ngày: [vé tham ngộ, Cơ Lệnh].
 const LOGIN=[[10,4],[10,4],[10,4],[15,6],[10,4],[10,4],[20,10]]
 const whole=v=>Number.isSafeInteger(v)&&v>=0
 const fresh=()=>({part:0,co:{},pity:[0,0],muon:0,lech:0,duc:0})
 const realmOf=n=>Math.floor((n-1)/5)       // cảnh giới của một sao
 const growth=(sao,cap)=>1+.016*(cap-1)+.05*(sao-1)
 const dayOf=now=>Math.floor((now-new Date(now).getTimezoneOffset()*6e4)/864e5)
 const costOf=doi=>(doi||[]).reduce((n,id)=>n+(byId[id]?.cost||0),0)
 // Số quân mỗi bộ trong đội.
 function pieces(doi){
  const n={thu:0,vu:0,binh:0,co:0}
  for(const id of doi||[])if(byId[id])n[byId[id].bo]++
  return n
 }
 const valid=k=>!!k&&typeof k==='object'&&whole(k.part)&&whole(k.duc)&&!!k.co&&typeof k.co==='object'&&!Array.isArray(k.co)&&
  Array.isArray(k.pity)&&k.pity.length===2&&k.pity.every(whole)&&[0,1].includes(k.lech)&&(k.muon===0||byId[k.muon]?.tier===4)&&
  Object.entries(k.co).every(([id,d])=>byId[id]&&d&&[0,1].includes(d.plan)&&whole(d.sao)&&d.sao<=byId[id].max&&whole(d.manh)&&
   whole(d.cap)&&(d.sao?d.cap>=1&&d.cap<=d.sao*STEP:d.cap===0))
 const validTeam=(k,doi)=>Array.isArray(doi)&&new Set(doi).size===doi.length&&doi.every(id=>k.co[id]?.sao>0)
 const validDay=d=>!!d&&['at','ve','lenh','den','chuoi'].every(k=>whole(d[k]))
 // Save trước 25/12/2026: mỗi con một kho linh kiện, cấp 1 đến 10, một con ra trận.
 // Một cấp cũ thành một sao và bốn cấp mới, nên sức đòn giữ nguyên. Phần vượt trần sao trả lại linh kiện.
 function migrate(s,legacy){
  if(s.khoi===undefined){
   const order=[6,4,5,7,8],k=s.khoi=fresh(),pets=s.pets||[]
   const old=s.puppet??order.map(id=>({plan:+(!pets.includes(id)&&(legacy.owned.includes(id)||(legacy.parts[id]||0)>=30)),parts:(legacy.parts[id]||0)%30,lv:1,hp:100}))
   if(!Array.isArray(pets)||!Array.isArray(old)||old.length!==5||pets.some(id=>!order.includes(id))||
    old.some(d=>!d||!whole(d.lv)||d.lv<1||d.lv>10||!whole(d.parts)||![0,1].includes(d.plan)))throw Error('khoi')
   order.forEach((id,i)=>{
    const d=old[i],m=byId[id],own=pets.includes(id),sao=own?Math.min(m.max,d.lv):0
    k.part+=d.parts
    if(own)for(let l=sao;l<d.lv;l++)k.part+=8*l
    if(own||d.plan)k.co[id]={plan:own?0:1,sao,cap:sao*STEP,manh:own&&d.plan?DUP:0}
   })
   // Vé cũ dùng chung cho bí tịch và khôi lỗi: chia đôi, không mất vé nào.
   if(s.lenh==null){s.lenh=Math.floor((s.tickets||0)/2);s.tickets=(s.tickets||0)-s.lenh}
  }
  s.lenh??=0
  s.ngay??={at:0,ve:0,lenh:0,den:0,chuoi:0}
  for(const b of s.sets){
   if(!Array.isArray(b.doi))b.doi=b.pet&&s.khoi.co?.[b.pet]?.sao?[b.pet]:[]
   delete b.pet
  }
  delete s.pets;delete s.puppet
 }
 // Phần tính toán gắn với một save. on: {random, build, realm, saving, study}.
 function attach(s,on){
  const {random}=on,k=s.khoi
  let art=()=>false
  const open=id=>PAINTED.includes(id)||art(id)||!!k.co[id]
  const roster=()=>list.filter(m=>open(m.id))
  const own=id=>k.co[id]?.sao>0
  const team=(b=on.build())=>(b.doi||[]).filter(own)
  const limit=m=>Math.min(m.max,5*(on.realm()+1))
  // Các con đang nghỉ vẫn góp sức: mỗi sao thêm 0,2% đòn cho cả đội.
  const trove=(b=on.build())=>list.reduce((n,m)=>n+(own(m.id)&&!(b.doi||[]).includes(m.id)?k.co[m.id].sao:0),0)*TROVE
  const partFee=(m,cap)=>Math.ceil(LEVEL[Math.min(4,Math.floor((cap-1)/20))]*(1+.15*m.tier)*on.saving('luyen-co'))
  function stats(id){
   const m=byId[id]
   if(!m)return null
   const d=k.co[id]||{plan:0,sao:0,cap:0,manh:0},g=growth(Math.max(1,d.sao),Math.max(1,d.cap))
   const next=d.sao+1,r=realmOf(next)
   return {...m,...d,own:d.sao>0,power:g,atk:Math.round(m.base*g*on.study()),
    body:m.hp*(1+.25*(g-1)),form:d.sao>20?2:d.sao>10?1:0,skilled:d.sao>=SKILL,
    top:d.sao*STEP,full:d.sao>=m.max,locked:d.sao>=limit(m)&&d.sao<m.max,
    rise:d.sao&&d.cap<d.sao*STEP?partFee(m,d.cap):0,
    shards:d.sao&&d.sao<m.max?STAR[r]:0,gate:d.sao&&d.sao<m.max&&d.sao%5===0?GATE[r]:null,need:FORGE[m.tier],ore:Math.min(4,m.tier)}
  }
  // Sức của cả đội theo bộ đang mang.
  function perks(b=on.build()){
   const n=pieces(team(b))
   return {n,dmg:(1+(n.thu>1?.12:0)+(n.vu>2?.1:0)+(n.binh>2?.1:0))*(1+trove(b)),haste:n.vu>1?1.1:1,body:n.binh>1?1.25:1,
    life:n.thu>2?1.08:1,cd:n.co>1?.85:1,rebuild:(n.co>2?.5:1)*on.saving('tu-co'),rebuildHit:on.saving('tu-co'),joint:Object.keys(n).filter(id=>n[id]>3)}
  }
  const block=(b=on.build())=>Math.min(CAP,team(b).reduce((n,id)=>n+byId[id].block,0))
  // Sát thương mỗi giây của đội, theo đơn vị của P.rating.
  function worth(b=on.build()){
   const p=perks(b)
   return p.dmg*p.haste*team(b).reduce((n,id)=>{
    const m=stats(id),c=m.chieu,hits=!m.skilled?0:c.kind==='loat'?c.x*Math.min(3,c.n):c.kind==='don'||c.kind==='gam'?c.x*(c.kind==='gam'?1.3:1):.9
    return n+m.atk/.92*(1+hits*.92/(c.cd*p.cd))
   },0)*(1+.12*p.joint.length)
  }
  const unit=id=>k.co[id]??={plan:0,sao:0,cap:0,manh:0}
  // Mảnh còn dùng được cho tới khi đầy sao.
  function room(id){
   const d=k.co[id],m=byId[id]
   if(!d)return Infinity
   let n=-d.manh
   for(let i=Math.max(1,d.sao)+1;i<=m.max;i++)n+=STAR[realmOf(i)]
   return n
  }
  function rates(){
   const have=[0,0,0,0,0,0],w=RATE.slice()
   for(const m of roster())have[m.tier]++
   for(let i=5;i>0;i--)if(!have[i]){w[i-1]+=w[i];w[i]=0}
   return w
  }
  const cams=()=>roster().filter(m=>m.tier===4)
  const wish=()=>cams().find(m=>m.id===k.muon)||cams()[0]
  function draw(n){
   if(![1,10].includes(n)||s.lenh<n)return []
   s.lenh-=n
   return Array.from({length:n},()=>{
    const w=rates(),red=w[5]>0
    let r=random()*100,tier=w.findIndex(v=>(r-=v)<0)
    if(tier<0)tier=0
    k.pity[0]++;k.pity[1]+=+red
    if(red&&k.pity[1]>=PITY[1])tier=5
    else if(k.pity[0]>=PITY[0]&&tier<4)tier=4
    if(tier===5)k.pity[1]=0
    if(tier===4)k.pity[0]=0
    const pool=roster().filter(m=>m.tier===tier)
    let m=pool[Math.min(pool.length-1,Math.floor(random()*pool.length))]
    // Cam: trượt con đang chọn một lần thì lần sau chắc chắn trúng.
    if(tier===4&&pool.length>1){
     if(k.lech||random()<.5)m=wish()
     k.lech=+(m!==wish())
    }
    return receive(m,tier)
   })
  }
  function forge(id){
   const m=stats(id)
   if(!m||m.own||!m.plan||k.part<m.need[0]||s.ore[m.ore]<m.need[1])return false
   k.part-=m.need[0];s.ore[m.ore]-=m.need[1]
   Object.assign(k.co[id],{plan:0,sao:1,cap:1});return true
  }
  // Lên cấp cho tới khi hết linh kiện hoặc chạm trần của sao, trả về số cấp đã lên.
  function level(id,times=1){
   let n=0
   for(;n<times;n++){
    const m=stats(id)
    if(!m?.rise||k.part<m.rise)break
    k.part-=m.rise;k.co[id].cap++
   }
   return n
  }
  // lõi: {have(id), spend(id,n)} của kho vật liệu bên Đan phòng.
  function canStar(id,core){
   const m=stats(id)
   if(!m?.shards||m.locked||m.manh<m.shards)return false
   return !m.gate||s.ore[m.ore]>=m.gate[2]&&!!core&&core.have(m.gate[0])>=m.gate[1]
  }
  function star(id,core){
   if(!canStar(id,core))return false
   const m=stats(id)
   if(m.gate){core.spend(m.gate[0],m.gate[1]);s.ore[m.ore]-=m.gate[2]}
   k.co[id].manh-=m.shards;k.co[id].sao++;return true
  }
  // Xếp đội theo phần thần thức còn lại: mỗi lượt thêm con tăng lực chiến nhiều nhất trên một thần thức.
  function auto(b,cost,cap,rating){
   const doi=[],budget=cap-cost({...b,doi:[]})
   for(;;){
    const now=rating({...b,doi}),left=budget-costOf(doi)
    const best=list.filter(m=>own(m.id)&&!doi.includes(m.id)&&m.cost<=left).map(m=>[(rating({...b,doi:[...doi,m.id]})-now)/m.cost,m.id]).sort((x,y)=>y[0]-x[0])[0]
    if(!best||best[0]<=0)break
    doi.push(best[1])
   }
   return doi
  }
  const castFee=id=>{const m=stats(id);return {part:Math.ceil(40*(1+m.tier)*(1+on.realm()*.5)),ore:2}}
  function cast(id){
   const m=stats(id)
   if(!m?.own||k.duc>=CAST.perDay||room(id)<=0)return false
   const fee=castFee(id)
   if(k.part<fee.part||s.ore[m.ore]<fee.ore)return false
   k.part-=fee.part;s.ore[m.ore]-=fee.ore;k.co[id].manh+=CAST.shard;k.duc++;return true
  }
  // Sang ngày mới thì phần rơi trong ngày và lượt đúc tính lại. Đồng hồ lùi về trước không được thêm gì.
  function day(now){
   const at=dayOf(now)
   if(at<=s.ngay.at)return false
   Object.assign(s.ngay,{at,ve:0,lenh:0});k.duc=0;return true
  }
  // Mọi nguồn vé ngoài rơi quái (điểm danh, sau này là mã quà và sự kiện) đi qua đây, không tính vào trần rơi.
  function grant({ve=0,lenh=0}){s.tickets+=ve;s.lenh+=lenh;return {ve,lenh}}
  // Quà sự kiện: bản vẽ một con đúng tier, ưu tiên con chưa có. Có rồi thì ra mảnh.
  function award(tier){
   const pool=roster().filter(m=>m.tier===tier),fresh=pool.filter(m=>!k.co[m.id]?.plan&&!own(m.id)),from=fresh.length?fresh:pool
   const m=from[Math.min(from.length-1,Math.floor(random()*from.length))]
   if(!m)return award(tier-1)
   return receive(m,tier)
  }
  function receive(m,tier){
   const seen=!!k.co[m.id]&&(k.co[m.id].plan||k.co[m.id].sao),d=unit(m.id)
   if(!seen){d.plan=1;return {...m,dup:false,gain:0}}
   if(room(m.id)>0){d.manh+=DUP;return {...m,dup:true,gain:DUP}}
   k.part+=OVER[tier];return {...m,dup:true,gain:0,parts:OVER[tier]}
  }
  const waiting=()=>s.ngay.at>0&&s.ngay.den<s.ngay.at
  const streak=()=>s.ngay.chuoi%LOGIN.length
  function checkin(){
   if(!waiting())return null
   const [ve,lenh]=LOGIN[streak()],n=streak()+1
   s.ngay.den=s.ngay.at;s.ngay.chuoi++
   return {day:n,...grant({ve,lenh})}
  }
  // Rơi vé khi diệt yêu. scale là phần còn lại khi treo máy.
  function fall(scale,on2){
   for(const [id,key] of [['ve','tickets'],['lenh','lenh']]){
    if(!on2[id]||s.ngay[id]>=DAY[id])continue
    if(random()<DROP[id]*scale){s[key]++;s.ngay[id]++}
   }
  }
  return {auto,show:f=>{art=f},open,roster,own,team,limit,trove,stats,perks,block,worth,rates,wish,draw,forge,level,star,canStar,cast,castFee,day,grant,award,waiting,streak,checkin,fall,room,data:k}
 }
 return {tiers,MAX,COST,STEP,realms,sets,roles,list,byId,ids,HINH,FORGE,LEVEL,STAR,GATE,DUP,CAST,PITY,SKILL,CAP,TROVE,REBUILD,DAY,DROP,LOGIN,fresh,valid,validTeam,validDay,pieces,costOf,migrate,attach,growth,realmOf,dayOf}
})()
