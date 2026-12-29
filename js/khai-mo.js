// Mở dần tính năng theo 13 tầng Luyện Khí. Chỉ là dữ liệu và phép tính, không đụng DOM.
// Lưu ở s.path = {seen, kills}: seen là tầng đã nhận quà mở khóa, kills là số yêu diệt tính vào tu vi.
// Save có trước ngày 23/12/2026 không có s.path thì coi như đã mở hết.
const KhaiMo=(()=>{
 const TIERS=13
 // Số yêu cộng dồn để lên tầng 2, 3, 4, 5, 6. Sau tầng 6 tu vi chỉ tăng bằng đan.
 // Mọi số chỉnh nhịp Luyện Khí nằm ở đây (và GATE.first trong path.js cho số yêu mỗi độ sâu).
 // Ryan chốt 23/12/2026: tầng mở chế độ phải thật nhanh, tầng sau lên bằng thử tính năng và chế đồ.
 const need=[0,5,15,30,50,85]
 const PACE={
  frail:[0,.6,.6],      // máu yêu theo tầng đã nhận, còn lại là 1
  spawn:.75,            // giây giữa hai đợt yêu khi chưa qua tầng 5
  chief:5,              // phần cuối của tầng 5 phải là một yêu tinh anh
  brew:2,first:1/3,     // phút luyện một viên Tụ Khí Đan ở Luyện Khí, và mẻ đầu tiên
  sprout:1              // phút mọc của ba cây linh thảo đầu tiên
 }
 // Việc nên thử ở từng tầng sau. Xong thì được một viên Tụ Khí Đan. Không bắt buộc, làm trễ vẫn tính.
 const sum=a=>(a||[]).reduce((n,v)=>n+v,0)
 const trials={
  6:{cmd:'first',text:'Rèn thêm một phi kiếm',need:2,have:({s})=>s.seq},
  7:{cmd:'tab2',text:'Tự tay vẽ một mẻ phù',need:1,have:({s})=>s.path.drawn||0},
  8:{cmd:'boss',text:'Thắng Sơn Nhạc ở Vấn Đạo',need:1,have:({s})=>s.bossCleared},
  9:{cmd:'garden',text:'Gieo, tưới và hái linh thảo',need:3,have:({p})=>p.harvested||0},
  10:{cmd:'tab4',text:'Chế khôi lỗi rồi cho ra trận',need:1,have:({s})=>+s.sets.some(b=>b.doi.length)},
  11:{cmd:'timsach',text:'Tham ngộ công pháp',need:1,have:({s})=>+BiTich.started(s)},
  12:{cmd:'gslot:0',text:'Cường hóa trang bị',need:5,have:({s})=>sum(s.personal?.plus)}
 }
 const floorXp=tier=>Math.ceil((tier-1)*100/12)
 // Mỗi tầng mở một thứ. art: [nhóm icon, số] của game, hoặc pose là đòn tay của Luyện Khí (js/nhan-vat.js).
 // go: lệnh của nút khi nhận. wave: số yêu của đợt thử ngay sau đó.
 const list={
  2:{id:'chuong',name:'Phân tia',pose:'chuong2',text:'Đòn thứ hai tách tia, bắn nhiều yêu thú một lúc. Kèm một tàn quyển công pháp, đọc là có skill mới.',go:['doc:huyen-chuong','Đọc'],wave:3,gift:{scroll:'huyen-chuong'}},
  3:{id:'do',name:'Linh nang',art:['consumable',7],text:'Yêu thú bắt đầu rơi trang bị. Túi đầu tiên đã ở đây.',go:['tab27','Mở linh nang'],gift:{bag:1}},
  4:{id:'bao',name:'Niệm tụ',pose:'chuong3',text:'Đòn thứ ba niệm lâu, dồn hết lực vào một con. Lư hương cũng đã nhóm lửa, cúng nhang để đồ rơi tốt hơn.',wave:8,gift:{inc:5}},
  5:{id:'kiem',name:'Phi kiếm',art:['sword',1],text:'Thần thức đủ để ngự kiếm. Khoáng này vừa đủ rèn một thanh.',go:['first','Rèn kiếm'],wave:5,gift:{ore:6}},
  6:{id:'dan',name:'Đan phòng',art:['pill',0],text:'Từ đây lên tầng bằng đan. Có sẵn hai viên và đủ thảo cho một mẻ.',go:['formula:0','Luyện đan'],gift:{pills:2,herbs:[[0,6],[2,4]],gold:30}},
  7:{id:'phu',name:'Phù lục',art:['road',7],text:'Hỏa Cầu nổ cả bầy khi yêu thú kéo tới đông.',wave:8,gift:{paper:10,cinnabar:10,stock:10}},
  8:{id:'boss',name:'Vấn Đạo',art:['road',9],text:'Sơn Nhạc giữ ải đầu. Thắng một trận để biết sức mình.',go:['boss','Xem đối thủ']},
  9:{id:'vuon',name:'Linh điền',art:['herb',0],text:'Tự trồng linh thảo để không phải chờ yêu thú rơi.',go:['garden','Ra linh điền'],gift:{seeds:[[0,3],[2,3]]}},
  10:{id:'khoi',name:'Khôi lỗi',art:['puppet',6],text:'Bản vẽ Mộc Tích, đủ vật liệu và mười Cơ Lệnh. Càng nhiều thần thức càng dẫn được nhiều con.',go:['tab4','Luyện chế'],gift:{puppet:1,ore:3,lenh:10}},
  11:{id:'phap',name:'Kệ công pháp',art:['road',4],text:'Sáu bộ công pháp, mỗi bộ một lối đánh. Dùng vé tham ngộ tìm tàn quyển, gặp may ra cả quyển Cam.',go:['timsach','Tham ngộ'],gift:{tickets:10}},
  12:{id:'truc',name:'Chuẩn bị Trúc Cơ',art:['pill',2],text:'Cần tới Trúc Cơ Bí Cảnh và một viên Trúc Cơ Đan.',go:['tab13','Xem điều kiện']},
  13:{id:'vien',name:'Luyện Khí viên mãn',art:['pill',2],text:'Linh khí đã đầy. Đủ đan và đủ đường là đột phá.',go:['tab13','Xem điều kiện']}
 }
 const at=Object.fromEntries(Object.entries(list).map(([tier,v])=>[v.id,+tier]))
 // Khí vận mở cùng tầng với Niệm tụ.
 at.van=4
 const realm=s=>Math.max(+!!s.up,s.coreRealm||0)
 const tier=s=>realm(s)?TIERS:Math.min(TIERS,Math.floor(s.xp*12/100)+1)
 const whole=v=>Number.isSafeInteger(v)&&v>=0
 const valid=v=>!!v&&typeof v==='object'&&whole(v.seen)&&v.seen>=1&&v.seen<=TIERS&&whole(v.kills)
 // Phần đầu của một nhân vật mới: tay không, chưa có phù hay nguyên liệu.
 const fresh=()=>({path:{seen:1,kills:0,intro:0},paper:0,cinnabar:0,stock:[0,0,0],
  sets:[0,1].map(()=>({ids:[],phap:BiTich.bare(),doi:[],spell:0,relic:false}))})
 const all=()=>({seen:TIERS,kills:0})
 const has=(s,id)=>!s.path||realm(s)>0||s.path.seen>=(at[id]||1)
 // Tu vi từ một lần diệt yêu, không bao giờ vượt quá đầu tầng 6 hay làm giảm số đang có.
 function kill(s,n=1,chief=false){
  if(!s.path||realm(s)||s.xp>=floorXp(6))return
  const p=s.path
  // Người đã có tu vi từ trước đi tiếp từ chỗ mình đứng.
  const t0=tier(s),lo=floorXp(t0),hi=floorXp(t0+1)
  if(p.kills<need[t0-1])p.kills=need[t0-1]+Math.floor((need[t0]-need[t0-1])*(s.xp-lo)/(hi-lo))
  p.kills+=chief&&wantsChief(s)?PACE.chief:n
  if(t0===5&&!chief)p.kills=Math.min(p.kills,need[5]-PACE.chief)
  let t=t0
  while(t<6&&p.kills>=need[t])t++
  const part=t<6?(p.kills-need[t-1])/(need[t]-need[t-1]):0
  s.xp=Math.max(s.xp,Math.min(floorXp(6),floorXp(t)+(t<6?Math.floor((floorXp(t+1)-floorXp(t))*part):0)))
 }
 // Tầng 5 khép lại bằng một yêu tinh anh.
 const wantsChief=s=>!!s.path&&!realm(s)&&tier(s)===5&&s.path.seen===5&&s.path.kills>=need[5]-PACE.chief
 const early=s=>!!s.path&&!realm(s)&&s.path.seen<6
 const frail=s=>s.path&&!realm(s)&&PACE.frail[s.path.seen]||1
 // Việc đang chờ làm, hoặc null. Chỉ nhân vật đi từ đầu theo 13 tầng mới có.
 function trial(ctx){
  const {s}=ctx
  if(!s.path||s.path.intro==null||realm(s))return null
  const t=(s.path.done||5)+1,v=trials[t]
  if(!v||t>s.path.seen)return null
  const have=Math.min(v.need,v.have(ctx))
  return {tier:t,...v,have,ready:have>=v.need}
 }
 // Trả về việc vừa xong, đã cộng một viên đan, hoặc null.
 function pass(ctx){
  const v=trial(ctx)
  if(!v?.ready)return null
  ctx.s.path.done=v.tier;ctx.p.pills[0]++
  return v
 }
 // [đã diệt, cần diệt] tới tầng kế, hoặc null khi phải dùng đan.
 function hunt(s){
  const t=tier(s)
  if(!s.path||realm(s)||t>=6)return null
  return [Math.max(0,s.path.kills-need[t-1]),need[t]-need[t-1]]
 }
 // Tầng vừa đạt mà chưa nhận quà.
 const waiting=s=>s.path&&!realm(s)&&s.path.seen<tier(s)?{tier:s.path.seen+1,...list[s.path.seen+1]}:null
 function claim(s,p,{bag,plan}={}){
  const v=waiting(s)
  if(!v)return null
  const g=v.gift||{}
  s.path.seen=v.tier
  s.ore[0]+=g.ore||0
  for(const k of ['inc','paper','cinnabar','tickets','lenh'])s[k]+=g[k]||0
  if(g.stock){s.stock[1]+=g.stock;for(const b of s.sets)b.spell=1}
  if(g.gold)p.gold+=g.gold
  if(g.scroll)s.sach.tq[g.scroll]=(s.sach.tq[g.scroll]||0)+1
  if(g.pills)p.pills[0]+=g.pills
  for(const [id,n] of g.herbs||[])p.herbs[id]+=n
  for(const [id,n] of g.seeds||[])p.seeds[id]+=n
  if(g.puppet)plan?.()
  if(g.bag)bag?.(g.bag)
  return v
 }
 // Cỡ bầy yêu. Người mới gặp từng con một, rồi hai, rồi ba.
 const crowd=s=>!s.path||realm(s)?Infinity:[1,2,3,Infinity][Math.min(3,s.path.seen-1)]
 return {PACE,trials,trial,pass,wantsChief,early,frail,TIERS,list,need,at,tier,valid,fresh,all,has,kill,hunt,waiting,claim,crowd,floorXp}
})()
