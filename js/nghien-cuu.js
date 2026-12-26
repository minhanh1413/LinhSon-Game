// Nghiên cứu: bốn đường đầu tư dài hạn và lò ghép khoáng. Chỉ là dữ liệu và phép tính, không đụng DOM.
// Lưu ở s.study = {lv:{phu,vuon,khoi,phap}, pick:{phu:[..],khoi:[..],phap:[..]}}. Số liệu: docs/Economy.md
const NghienCuu=(()=>{
 const sum=a=>a.reduce((n,v)=>n+v,0)
 // cost(n) là giá để lên cấp n. paper, cinnabar, ink, rare, scrap, tickets nằm ở s; gold, herb, seed ở phần chung.
 // Cứ `step` cấp được một điểm, mỗi điểm cộng `each`% cho lựa chọn của người chơi.
 const list={
  phu:{name:'Phù đạo',tab:'Phù đạo',gate:'phu',max:30,step:5,each:.5,picks:['Sát thương phù','Phòng ngự khi mang phù'],
   note:'Cứ 5 cấp được 1 điểm, tối đa 6 điểm.',
   cost:n=>({paper:120+35*n,cinnabar:120+35*n,ink:20*Math.max(0,n-3),gold:1000*n})},
  vuon:{name:'Cải tạo linh điền',tab:'Linh điền',gate:'vuon',max:20,step:0,each:1,picks:[],
   note:'Mỗi cấp cây lớn và lên tuổi nhanh hơn 1%. Cứ 5 cấp bình lục dịch chứa thêm 1 giọt.',
   cost:n=>({seed:15+8*n,scrap:100+50*n,herb:40+20*n,rare:2*n,gold:2000*n})},
  khoi:{name:'Cải tiến khôi lỗi',tab:'Khôi lỗi',gate:'khoi',max:20,step:1,each:.2,picks:['Đòn đánh khôi lỗi','Sinh lực khi có khôi lỗi'],
   note:'Mỗi cấp được 1 điểm.',
   cost:n=>({part:80+35*n,tickets:10+4*n,herb:25+10*n,gold:2500*n})},
  phap:{name:'Luận đạo',tab:'Luận đạo',gate:'phap',max:25,step:5,each:1,picks:['Công','Sinh lực','Phòng ngự'],
   note:'Cứ 5 cấp được 1 điểm, tối đa 5 điểm.',
   cost:n=>({tickets:20+5*n,paper:80+25*n,cinnabar:80+25*n,ink:30+10*n,rare:3*n,gold:2500*n})}
 }
 const names={paper:'Giấy',cinnabar:'Chu sa',ink:'Mực',rare:'Dược liệu quý',scrap:'Thảo vụn',tickets:'Vé tham ngộ',part:'Linh kiện',seed:'Hạt giống',herb:'Thảo 10 năm',gold:'Linh thạch'}
 const field={scrap:'herb'}
 // Khoáng q và linh thạch để được một khoáng phẩm kế.
 const merge=[[5,3],[5,6]]
 const fresh=()=>({lv:{phu:0,vuon:0,khoi:0,phap:0},pick:{phu:[0,0],khoi:[0,0],phap:[0,0,0]}})
 const whole=v=>Number.isSafeInteger(v)&&v>=0
 const points=(d,id)=>list[id].step?Math.floor(d.lv[id]/list[id].step):0
 const valid=d=>!!d&&typeof d==='object'&&!!d.lv&&!!d.pick&&Object.keys(list).every(id=>{
  const v=list[id],a=d.pick[id]
  return whole(d.lv[id])&&d.lv[id]<=v.max&&(!v.step||Array.isArray(a)&&a.length===v.picks.length&&a.every(whole)&&sum(a)<=points(d,id))
 })
 const level=(s,id)=>s?.study?.lv[id]||0
 const picked=(s,id,i)=>(s?.study?.pick[id]?.[i]||0)*list[id].each/100
 const free=(s,id)=>s.study?points(s.study,id)-sum(s.study.pick[id]||[]):0
 // Cây lâu năm không bao giờ bị lấy.
 const plain=(p,i)=>p.herbs[i]-sum(Object.values(p.aged?.[i]||{}))
 const have=(s,p,k)=>k==='gold'?Math.floor(p.gold):k==='seed'?sum(p.seeds):k==='herb'?sum(p.herbs.map((_,i)=>Math.max(0,plain(p,i)))):
  k==='part'?s.khoi.part:s[field[k]||k]
 const price=(s,id)=>{
  const n=level(s,id)+1
  return n>list[id].max?[]:Object.entries(list[id].cost(n)).filter(([,v])=>v)
 }
 const ready=(s,p,id)=>level(s,id)<list[id].max&&price(s,id).every(([k,n])=>have(s,p,k)>=n)
 // Lấy đều từ loại đang có nhiều nhất xuống, nên loại hiếm được chừa lại.
 function drain(n,count,take){
  const left=count.slice()
  while(n>0){
   const top=Math.max(...left),next=Math.max(0,...left.filter(v=>v<top)),at=left.flatMap((v,i)=>v===top?[i]:[])
   for(const i of at){const used=Math.min(n,Math.max(1,Math.min(top-next,Math.ceil(n/at.length))));left[i]-=used;n-=used;take(i,used);if(!n)break}
  }
 }
 function upgrade(s,p,id){
  if(!list[id]||!ready(s,p,id))return false
  for(const [k,n] of price(s,id)){
   if(k==='gold')p.gold-=n
   else if(k==='seed')drain(n,p.seeds,(i,v)=>{p.seeds[i]-=v})
   else if(k==='herb')drain(n,p.herbs.map((_,i)=>Math.max(0,plain(p,i))),(i,v)=>{p.herbs[i]-=v})
   else if(k==='part')s.khoi.part-=n
   else s[field[k]||k]-=n
  }
  s.study??=fresh()
  s.study.lv[id]++
  return true
 }
 function choose(s,id,i){
  if(!list[id]?.picks[i]||free(s,id)<1)return false
  s.study.pick[id][i]++
  return true
 }
 const clear=(s,id)=>{if(s.study?.pick[id])s.study.pick[id].fill(0)}
 function fuse(s,p,q,n=1){
  const [ore,gold]=merge[q]||[]
  if(!ore||s.ore[q]<ore*n||p.gold<gold*n)return false
  s.ore[q]-=ore*n;p.gold-=gold*n;s.ore[q+1]+=n
  return true
 }
 // Cộng vào chỉ số nhân vật theo bộ đang dùng.
 function boost(s,b,v){
  if(!s.study)return v
  return {...v,atk:v.atk*(1+picked(s,'phap',0)),hp:v.hp*(1+picked(s,'phap',1))*(b?.doi?.length?1+picked(s,'khoi',1):1),
   def:v.def*(1+picked(s,'phap',2))*(b?.spell?1+picked(s,'phu',1):1)}
 }
 return {list,names,merge,fresh,valid,level,free,have,price,ready,upgrade,choose,clear,fuse,boost,
  charm:s=>1+picked(s,'phu',0),puppet:s=>1+picked(s,'khoi',0),
  slow:s=>1-level(s,'vuon')/100,jar:s=>Math.floor(level(s,'vuon')/5)}
})()
