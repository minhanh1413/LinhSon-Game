// Herb totals remain compatible with world. Only older specimens need extra counters.
window.LinhCraft=(()=>{
 // Linh Cốc gieo được ở linh điền nhưng không phải dược liệu: mã 12, không có ô trong herbs hay seeds.
 const COC=12
 const herbs=['Thanh Linh Thảo','Huyết Linh Chi','Tụ Khí Thảo','Tử Hầu Hoa','Thiên Linh Quả','Ngọc Tủy Chi','Thanh Trúc','Bạch Liên','Liên Ngẫu','Chu Lan','Tùng Chi','Bạch Mai']
 const years=[10,50,100,500,1000,3000],minutes=[10,60,240,720,1440,4320]
 // Linh điền cải tạo rút ngắn thời gian lên tuổi.
 const slow=()=>typeof NghienCuu==='undefined'?1:NghienCuu.slow(bag)
 // Giọt chứa thêm trong bình lục dịch.
 const jar=()=>typeof NghienCuu==='undefined'?0:NghienCuu.jar(bag)
 const age=(g,t)=>years.filter((_,i)=>t-g.end>=(minutes[i]-10)*60000*slow()).pop()||0
 // Stable indices 0–5 preserve old books, inventory and queued batches.
 const names=['Tụ Khí Đan','Bồi Nguyên Đan','Trúc Cơ Đan','Kết Kim Đan','Ngưng Anh Đan','Hóa Thần Đan','Hoàng Long Đan','Kim Tủy Đan','Dưỡng Nguyên Đan']
 const pages=[0,3,12,120,480,10,30,100,180],xp=[10,18,0,0,0,0,24,32,40],realm=[0,0,0,1,2,3,1,2,3]
 // Economy bản 2, 24/12/2026. Mỗi đan một công thức riêng, không quá 5 nguyên liệu: docs/Economy.md
 const plants=[
  [[0,3],[2,2]],[[1,2],[2,3]],[[5,1,50],[3,8],[4,8],[6,5]],
  [[7,4,500],[8,80],[5,100]],[[9,6,1000],[10,180],[11,180]],
  [[11,1,3000],[4,4],[10,4]],[[3,2,50],[0,35],[1,25],[4,10]],[[5,3,100],[7,35],[8,24],[2,80]],[[9,3,500],[10,25],[11,25]]
 ]
 const cores={2:[7,8],3:[8,65],4:[11,400],5:[10,1000],8:[10,8]}
 // Dược liệu quý (rare) và thảo vụn (herb) nằm ở save lịch luyện, road.js nối vào bằng link.
 const extra={3:{rare:60},4:{rare:300},6:{herb:30},7:{rare:18},8:{rare:30}}
 let bag=null
 const link=s=>{bag=s},spare=k=>bag?.[k]||0
 // Linh thảo rơi ở từng map, tính trên 1.000 quái tự tay đánh.
 const sources=[
  {0:45,1:45,2:40},{0:35,1:30,2:30,3:15,4:15},{0:30,1:30,2:30,5:18,6:17},
  {0:5,1:5,2:5,3:15,4:15,5:15,6:10,7:20,8:15,9:10,10:5,11:5},{0:25,1:25,2:25,7:15,8:15,9:20},{0:25,1:25,2:25,9:10,10:20,11:20}]
 // Lõi đột phá: map nào một loại, cứ coreEvery tinh anh tự tay hạ được một viên.
 const coreAt={3:7,4:8,5:11,6:10},coreEvery=20,scrap=12
 const relics=[[],[[6,5]],[[5,1]],[[6,8]],[[10,2]],[[11,2]],[[7,2,500]],[[2,4]],[[10,3]],[[6,5,100]],[[8,3]],[[6,12,1000]]]
 function init(p){
  for(const key of ['books','pages','pills']){
   p[key]??=[]
   while(p[key].length<names.length)p[key].push(0)
  }
  p.herbs??=herbs.map(()=>0);p.seeds??=herbs.map(()=>1)
  p.queue??=[];p.aged??={};p.equipmentV1.m??=herbs.map(()=>0)
  p.books[0]=1
 }
 function count(p,id,min=10){
  if(min<=10)return p.herbs[id]
  return years.reduce((n,y)=>n+(y>=min?p.aged?.[id]?.[y]||0:0),0)
 }
 const plain=(p,id)=>count(p,id)-count(p,id,50)
 function add(p,id,y,n=1){
  p.herbs[id]+=n
  if(y>10){const row=p.aged[id]??={};row[y]=(row[y]||0)+n}
 }
 // Resolve all requirements before debiting. The same plant can be both an
 // affinity material and a main ingredient, so reserve older requirements first.
 const usable=(p,id,min=10)=>count(p,id,min)-(p.unlockAncient||min>=500?0:count(p,id,500))
 function enough(p,rows,ordinary=false){
  return rows.every(([id,,min=10])=>{
   const required=rows.reduce((sum,[h,n,y=10])=>sum+(h===id&&y>=min?n:0),0)
   const available=ordinary?(min===10?plain(p,id):0):usable(p,id,min)
   if(available<rows.reduce((sum,[h,n,y=10])=>sum+(h===id&&y>=min&&(p.unlockAncient||min>=500||y<500)?n:0),0))return false
   return count(p,id,min)>=required
  })
 }
 function take(p,rows,ordinary=false){
  if(!enough(p,rows,ordinary))return false
  for(const [id,n,min=10] of rows.slice().sort((a,b)=>(b[2]||10)-(a[2]||10))){
   let left=min===10?Math.max(0,n-plain(p,id)):n
   for(const y of years.slice(1)){
    if(!left||y<min)continue
    const used=Math.min(left,p.aged[id]?.[y]||0)
    if(used){p.aged[id][y]-=used;left-=used}
   }
   p.herbs[id]-=n
  }
  return true
 }
 // A spirit root of water or fire helps at the kiln.
 const rootAid=e=>typeof LinhCan==='undefined'?0:LinhCan.works(e)
 // Trang nghề của Thanh Lô Đan Kinh. Cùng linh căn và Nghiên cứu, không rút ngắn quá 35%.
 const trick=id=>typeof BiTich==='undefined'?0:BiTich.skill(bag,id)
 const train=ev=>{if(bag?.sach&&typeof BiTich!=='undefined')BiTich.count(bag,ev)}
 const quicker=(rate,id)=>Math.max(rate*(1-trick(id)),Math.min(rate,.65))
 const fee=i=>Math.ceil([10,15,180,800,3000,40,80,220,400][i]*(1-trick('ngung-duoc'))),duration=i=>(i===0&&swift||[3,4,6,8,10,12,8,15,20][i])*quicker(1-rootAid(3),'on-lo')
 // Luyện Khí brews its own pill quicker. The road says when, and by how much.
 let swift=0,opening=0,sprout=0
 const hasten=(minutes=0,first=0,plant=0)=>{swift=minutes;opening=first;sprout=plant}
 // Minutes a seed takes. The first three herbs of a newcomer come up fast.
 const growth=p=>(sprout&&(p.harvested||0)<3?sprout:10)*quicker((1-rootAid(1))*slow(),'duong-duoc')
 const batches=(p,i)=>Math.min(...plants[i].map(([id,n,y])=>Math.floor(usable(p,id,y)/n)),cores[i]?Math.floor(p.equipmentV1.m[cores[i][0]]/cores[i][1]):Infinity,Math.floor(p.gold/fee(i)),...Object.entries(extra[i]||{}).map(([k,n])=>Math.floor(spare(k)/n)))
 function learn(p,i){
  if(!names[i]||p.books[i]||p.pages[i]<pages[i])return false
  p.pages[i]-=pages[i];p.books[i]=1;return true
 }
 const wait=(p,i)=>i===0&&opening&&!p.brewed?opening:duration(i)
 // Một mẻ luyện được nhiều lần liền: đan tu vi tới 99 lần hoặc đủ 8 giờ lửa, đan đột phá mỗi mẻ một lần.
 const most=(p,i)=>Math.max(0,Math.min(batches(p,i),xp[i]?Math.min(99,Math.floor(480/duration(i))):1))
 // Số viên của một lần luyện. Đan đột phá không được thêm viên.
 function yieldOf(i){
  const twice=.15+rootAid(2)
  return Math.random()<(xp[i]?Math.max(twice,Math.min(.35,twice+trick('ket-dan'))):twice)?2:1
 }
 // Trả về số lần đã xếp vào lò. Trừ đủ nguyên liệu ngay, mỗi lần tốn đúng thời gian của một viên.
 function brew(p,i,t,times=1){
  if(!names[i]||!p.books[i]||p.queue.length>=3||!Number.isSafeInteger(times)||times<1||times>most(p,i))return false
  if(!take(p,plants[i].map(([id,n,...y])=>[id,n*times,...y])))return false
  p.gold-=fee(i)*times
  for(const k in extra[i])bag[k]-=extra[i][k]*times
  if(cores[i])p.equipmentV1.m[cores[i][0]]-=cores[i][1]*times
  // Đan đột phá không được trả lại thảo.
  for(let k=0;k<times;k++)if(xp[i]&&trick('tinh-luyen')&&Math.random()<trick('tinh-luyen'))for(const [id,n,y=10] of plants[i])if(y===10)p.herbs[id]+=n>>1
  for(let k=0;k<times;k++)train('dan')
  const last=p.queue.at(-1),free=last?last.end+(last.more||0)*(last.ms||0):0
  // end là lúc viên đang luyện ra lò, more là số lần còn chờ sau nó, ms là thời gian mỗi lần.
  p.queue.push({id:i,n:yieldOf(i),end:Math.max(t,free)+wait(p,i)*60000,...(times>1?{more:times-1,ms:Math.round(duration(i)*60000)}:{})})
  p.brewed=1
  return times
 }
 // Hái một cây. Trả về số cây được.
 function reap(p,id,y){
  if(y>=50)train('gat')
  const n=y<500&&trick('duong-duoc')&&Math.random()<trick('duong-duoc')?2:1
  add(p,id,y,n)
  return n
 }
 function settle(p,t,notify){
  const out={}
  while(p.queue.length&&p.queue[0].end<=t){
   const q=p.queue[0]
   p.pills[q.id]+=q.n;out[q.id]=(out[q.id]||0)+q.n
   if(q.more>0){q.more--;q.end+=q.ms;q.n=yieldOf(q.id)}
   else p.queue.shift()
  }
  for(const id in out)notify?.(+id,out[id])
 }
 // Mảnh cho đan phương đang ghim. Thắng Vấn Đạo thêm một lõi đúng cảnh giới.
 function reward(p,level,cores=true){
  const pool=[1,2,6,3,7,4,8,5].filter(i=>!p.books[i]&&p.pages[i]<pages[i])
  const i=pool.includes(p.tracked)?p.tracked:pool[0]
  if(i!=null)p.pages[i]=Math.min(pages[i],p.pages[i]+(Math.random()<.01?Math.ceil(pages[i]/10):1))
  if(!cores)return
  p.equipmentV1.m[[7,8,11,10][Math.min(3,bag?.coreRealm||0)]]++
 }
 // Luyện Khí goes a third as fast per pill, so each of its steps can be felt.
 // Đan chính của mỗi cảnh giới cần 20 đến 25 viên. Đan thấp hơn một bậc chỉ còn 1, thấp hơn nữa thì hết tác dụng.
 const gain=(i,r)=>r===0?Math.round(xp[i]*.3):!xp[i]?0:r===realm[i]?[3,5,0,0,0,0,5,4,4][i]:+(r-realm[i]===1)
 // Checks the shared half of a save file: spirit stones, herbs, pills, garden, kiln.
 function readWorld(p){
  const num=n=>Number.isFinite(n)&&n>=0,int=n=>num(n)&&Number.isSafeInteger(n)
  const row=(a,least,most=least)=>Array.isArray(a)&&a.length>=least&&a.length<=most&&a.every(int)
  const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o)
  const known=(o,size)=>plain(o)&&int(o.id)&&o.id<size&&Number.isFinite(o.end)
  const e=p?.equipmentV1
  if(!plain(p)||!plain(e)||/[<>]/.test(JSON.stringify({...p,log:[]})))return null
  if(![p.gold,p.xp,p.last,p.dewTime].every(num)||![p.lv,p.dew,p.chapter].every(int))return null
  if(!row(p.seeds,herbs.length)||!row(p.herbs,herbs.length)||!row(e.m,herbs.length))return null
  if(![p.pills,p.pages,p.books].every(a=>row(a,6,names.length)))return null
  if(!Array.isArray(p.plants)||p.plants.length<6||p.plants.length>15||!p.plants.every(g=>g===0||known(g,COC+1)))return null
  if(!Array.isArray(p.queue)||p.queue.length>3||!p.queue.every(q=>known(q,names.length)&&int(q.n)&&(q.more==null||int(q.more)&&q.more<99&&num(q.ms)&&q.ms>0)))return null
  if(!Array.isArray(p.learn)||!Array.isArray(p.active)||!Array.isArray(p.marks))return null
  if(![e.items,e.pending].every(a=>Array.isArray(a)&&a.every(x=>plain(x)&&int(x.id)))||!Array.isArray(e.worn)||!Array.isArray(e.seen))return null
  if(!plain(p.aged??{})||!Object.entries(p.aged??{}).every(([id,ages])=>
   id in herbs&&plain(ages)&&Object.values(ages).every(int)&&Object.values(ages).reduce((a,b)=>a+b,0)<=p.herbs[id]))return null
  return {...p,log:[]}
 }
 return {COC,link,spare,extra,sources,coreAt,coreEvery,scrap,slow,jar,hasten,wait,growth,readWorld,herbs,years,minutes,age,names,pages,xp,realm,plants,cores,relics,init,count,plain,usable,enough,add,reap,take,fee,duration,batches,most,learn,brew,settle,reward,gain}
})()
