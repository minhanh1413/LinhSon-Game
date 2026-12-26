// Nhiệm vụ chính tuyến, chương I và II. Chỉ dẫn hướng: đọc tiến độ thật, không cộng tu vi,
// không tặng đan, không khóa đột phá. Tiến độ lưu ở s.quest = {id, kills, seen}.
window.LinhQuest=(()=>{
 const chapters=[
  {name:'Phàm nhân nhập đạo',from:0,text:'Một tia tàn hồn trở về thân xác năm xưa. Tiên phàm cách biệt, một bước vào tiên môn, từ đây không còn đường quay lại.'},
  {name:'Tiên lộ gian nan',from:6,text:'Trúc Cơ thành công, thọ nguyên tăng trưởng. Thế nhưng con đường phía trước ngày càng gian nan, tài nguyên tu luyện cũng ngày càng khan hiếm.'}]
 const realm=s=>Math.max(+!!s.up,s.coreRealm||0)
 const xpIn=(s,r,n)=>realm(s)>r?n:realm(s)<r?0:s.xp
 const step=(cmd,text,have,need=1)=>({cmd,text,have:Math.min(need,Math.max(0,Math.floor(have))),need,done:have>=need})
 const boss=(s,n,name)=>step('boss','Vấn Đạo ải '+n+' · '+name,s.bossCleared,n)
 // Đường tới Trúc Cơ Bí Cảnh đếm từng độ sâu, để mỗi thủ vệ hạ được đều thấy tiến độ nhích lên.
 const lands=['Thanh Trúc Lâm','Hắc Thiết Sơn','Yêu Thú Cốc','Bách Thảo Viên','Hỏa Vân Động']
 const road=s=>{
  if(s.stage>=5)return step('tab21','Mở Trúc Cơ Bí Cảnh',1)
  const open=RoadCore.GATE.open,map=s.highestMap||s.stage+1
  return {...step('tab21','Mở Trúc Cơ Bí Cảnh · '+lands[map-1]+' độ sâu',s.depth?.best[map-1]||1,open),done:false,
   hint:'Diệt đủ yêu ở '+lands[map-1]+' thì thủ vệ ra. Hạ thủ vệ để xuống sâu hơn, tới độ sâu '+open+' là mở bản đồ kế. Còn '+(5-s.stage)+' bản đồ. Đánh Vấn Đạo không tính vào mục này.'}
 }
 // steps nhận {s: save Road, p: save Linh điền, q: s.quest, worn: số kiếm đang đeo}.
 const list=[
  {name:'Sơ nhập tiên môn',gift:{gold:10},
   steps:({s})=>[step('tab21','Gom khoáng cùng phẩm',s.seq?6:Math.max(...s.ore),6)]},
  {name:'Thanh kiếm đầu tiên',gift:{inc:3},
   steps:({s,worn})=>[step('first','Rèn phi kiếm',s.seq),step('tab8','Đeo phi kiếm',worn)]},
  // Diệt yêu chỉ đưa tới 42 tu vi, nên hơn số đó nghĩa là đã dùng đan.
  {name:'Dẫn khí nhập thể',gift:{gold:20},
   steps:({s,p})=>{
    const used=realm(s)>0||s.xp>42
    return [step('formula:0','Luyện Tụ Khí Đan',used||p.pills[0]),step('formula:0','Dùng Tụ Khí Đan',used)]
   }},
  {name:'Tiểu thí thân thủ',gift:{seeds:[[0,2],[2,2]]},
   steps:({s})=>[step('tab21','Thanh Trúc Lâm độ sâu',s.stage?3:s.depth?.best[0]||1,3),boss(s,1,'Sơn Nhạc')]},
  {name:'Thanh Vân trừ ma',gift:{pages:[2,4]},
   steps:({s})=>[road(s),boss(s,3,'Cuồng Phong')]},
  {name:'Trúc Cơ',gift:{inc:3},
   steps:({s,p})=>[step('tab10','Tích tu vi',xpIn(s,0,100),100),
    step('formula:2','Luyện Trúc Cơ Đan',realm(s)||p.pills[2]),step('tab13','Đột phá Trúc Cơ',realm(s))]},
  // Quyển Cam đầu tiên, người chơi tự chọn bộ.
  {name:'Ngự kiếm phi hành',gift:{tickets:1,sach:4},
   steps:({s,q})=>[step('tab21','Tới Trúc Cơ Bí Cảnh',s.mapId===6),step('tab21','Hạ yêu tinh anh',(s.elites||0)-(q.elites||0),5)]},
  {name:'Khai mở động phủ',gift:{seeds:[[1,2],[2,3]]},
   steps:({s,p})=>[step('garden','Mở thêm luống linh điền',p.plants.length-6-(s.root?.land||0),3)]},
  {name:'Linh thảo sơ thành',gift:{pages:[1,1]},
   steps:({p})=>[step('garden','Thu hái linh thảo',p.harvested||0,10)]},
  {name:'Bách nghệ tu tiên',gift:{tickets:3},
   steps:({s})=>[step('tab4','Học một skill công pháp hoặc nâng khôi lỗi 3 sao',
    BiTich.learned(s)?3:Math.max(0,...Object.values(s.khoi.co).map(d=>d.sao)),3)]},
  {name:'Huyết Sắc thí luyện',gift:{pages:[3,20]},
   steps:({s})=>[boss(s,4,'Xích Diệm'),boss(s,7,'Kim Cang')]},
  {name:'Trúc Cơ trung kỳ',gift:{ink:10},
   steps:({s})=>[step('tab10','Tu vi Trúc Cơ',Math.max(xpIn(s,1,25),realm(s)===1&&s.coreTier>0?25:0),25)]},
  {name:'Ma đạo xâm nhập',gift:{ore:[2,6]},
   steps:({s,q})=>[step('tab21','Diệt yêu ma',s.kills-q.kills,300),boss(s,11,'Sơn Nhạc')]},
  {name:'Trúc Cơ đại thành',gift:{inc:5},
   steps:({s,p})=>[step('tab10','Tu vi đại viên mãn',Math.max(xpIn(s,1,75),realm(s)===1&&s.coreTier>2?75:0),75),
    step('formula:3','Luyện Kết Kim Đan',realm(s)>1||p.pills[3])]},
  {name:'Kim Đan đại đạo',gift:{tickets:10,gold:100},
   steps:({s})=>[step('tab13','Đột phá Kết Đan',realm(s)>1)]}]
 const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 // Save cũ: đã Trúc Cơ thì bắt đầu chương II, đã Kết Đan thì xong. Phần bỏ qua không phát thưởng.
 function init(s){
  const q=s.quest
  if(q&&typeof q==='object'&&int(q.id,list.length)&&int(q.kills,s.kills)&&int(q.seen,chapters.length)){
   s.quest={id:q.id,kills:q.kills,seen:q.seen,elites:int(q.elites,s.elites||0)?q.elites:s.elites||0};return
  }
  const id=[0,6][realm(s)]??list.length
  s.quest={id,kills:s.kills,elites:s.elites||0,seen:id>=list.length?chapters.length:id?1:+(s.kills>20)}
 }
 const current=ctx=>{
  const q=ctx.s.quest,quest=list[q.id]
  if(!quest)return null
  const steps=quest.steps({...ctx,q})
  return {id:q.id,name:quest.name,gift:quest.gift,steps,next:steps.find(v=>!v.done)}
 }
 const chapterOf=id=>id>=chapters[1].from?1:0
 // Trả về nhiệm vụ vừa xong, đã cộng thưởng đúng một lần, hoặc null.
 function settle(ctx,C){
  const now=current(ctx)
  if(!now||now.next)return null
  const {s,p}=ctx,g=now.gift
  for(const k of ['paper','cinnabar','ink','inc','tickets'])s[k]+=g[k]||0
  p.gold+=g.gold||0
  if(g.sach!=null)s.sach.qua.unshift(g.sach)
  if(g.ore)s.ore[g.ore[0]]+=g.ore[1]
  for(const [id,n] of g.seeds||[])p.seeds[id]+=n
  if(g.pages&&!p.books[g.pages[0]])p.pages[g.pages[0]]=Math.min(C.pages[g.pages[0]],p.pages[g.pages[0]]+g.pages[1])
  s.quest.id++;s.quest.kills=s.kills;s.quest.elites=s.elites||0
  return now
 }
 // [nhóm icon, số icon, tên, số lượng]
 function gifts(g,C){
  const out=[]
  if(g.paper)out.push(['road',0,'Giấy phù',g.paper])
  if(g.cinnabar)out.push(['material',5,'Chu sa',g.cinnabar])
  if(g.ink)out.push(['road',1,'Linh mực',g.ink])
  if(g.tickets)out.push(['road',4,'Vé tham ngộ',g.tickets])
  if(g.inc)out.push(['road',5,'Nhang',g.inc])
  if(g.sach!=null)out.push(['road',4,'Quyển Cam, tự chọn bộ',1])
  if(g.gold)out.push(['gold',0,'Linh thạch',g.gold])
  if(g.ore)out.push(['ore',g.ore[0],'Khoáng Trung',g.ore[1]])
  for(const [id,n] of g.seeds||[])out.push(['seed',id,'Hạt '+C.herbs[id],n])
  if(g.pages)out.push(['page',g.pages[0]%6,'Mảnh '+C.names[g.pages[0]],g.pages[1]])
  return out
 }
 return {chapters,list,init,current,settle,gifts,chapterOf}
})()
