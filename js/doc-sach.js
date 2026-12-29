// Giao diện công pháp: vòng vận công quanh nhân vật và sách đang có, màn tham ngộ, sách nghề, tab Công pháp trong túi, màn đọc sách.
// Chỉ dựng HTML và giữ chỗ đang xem. Luật nằm ở js/bi-tich.js, lệnh xử lý ở `action` trong js/road.js.
function manualView(P,s,btn,{slots,band,meter,dot,ledgers=[],full=()=>true,itemIcon}){
 const B=BiTich,{ranks,colors}=B
 let reading='bo-huyen',from=3,turn=0,picked=null,ledger=null
 // Trang đang mở trong bảng: 0 công pháp đang có, 1 tham ngộ, 2 sách nghề. look, lookBook là quyển đang xem.
 let page=0,look='',lookBook='',info=false,cards=[]
 const times=n=>'×'+(n<10?Math.round(n*100)/100:Math.round(n)).toLocaleString('vi-VN')
 const tone=r=>'--tone:'+(colors[r]||'#8b7b62')
 const drawn=!!slots?.has('bia-sach')
 // Bìa sách: tấm 5 × 3 ô, ô 13 là một tàn trang, ô 14 là xấp tàn trang.
 const cover=(i,r=-1)=>'<i class="cover'+(drawn?'':' plain c'+i)+'" style="'+tone(r)+';'+
  (drawn?'background-image:url('+slots.url('bia-sach')+');background-position:'+i%5*25+'% '+Math.floor(i/5)*50+'%':'')+'"></i>'
 const seal=r=>'<b class="bac" style="'+tone(r)+'">'+ranks[r]+'</b>'
 const waits=b=>b.pages.some(p=>B.task(s,p)?.ready)
 const bestCopy=id=>s.sach.doc[id]-1
 const known=p=>B.rankOf(s,p.id)
 const worn=p=>s.sach.nghe.includes(p.id)
 const back=(file,cols,rows,i)=>'background-image:url('+slots.url(file)+');background-size:'+cols*100+'% '+rows*100+'%;background-position:'+i%cols*100/(cols-1)+'% '+Math.floor(i/cols)*100/(rows-1)+'%'
 const OLD=[0,3,1,1,2,10]
 // Bìa công pháp: tấm bo-bia 4 × 2 ô, sáu bìa rồi tới tàn quyển (6) và trang giấy (7).
 const bia=(i,r=-1)=>slots?.has('bo-bia')?'<i class="cover" style="'+tone(r)+';'+back('bo-bia',4,2,i)+'"></i>':cover(i>5?13:OLD[i],r)
 const setCover=(id,r=-1)=>bia(B.sets.findIndex(b=>b.id===id),r)
 // Biểu tượng skill: tấm bo-icon 8 × 7 ô, mỗi bộ một hàng, hàng cuối là skill tay không.
 const icon=id=>{const k=B.kids[id];return slots?.has('bo-icon')?'<i class="cover ki" style="'+tone(k.rank)+';'+back('bo-icon',8,7,k.icon)+'"></i>':setCover(k.set,k.rank)}
 const pips=lv=>'<b class="trong" aria-label="Trọng '+lv+'">'+Array.from({length:B.TOP},(_,i)=>'<u'+(i<lv?' class="on"':'')+'></u>').join('')+'</b>'
 // Sổ công thức chỉ để tra, đọc thẳng dữ liệu đang có. Trang của sổ có khóa so-<sổ>-<số>.
 const ledgerOf=id=>{const m=/^so-(\w+)-(\d+)$/.exec(id),b=m&&ledgers.find(v=>v.id===m[1]);return b&&b.ids.includes(+m[2])?{b,n:+m[2],at:b.ids.indexOf(+m[2])}:null}

 // Tình trạng một trang: chữ ngắn, và đã đủ để lĩnh ngộ hay chưa.
 function state(p){
  const v=B.task(s,p),r=known(p)
  if(v?.ready)return ['Lĩnh ngộ được '+ranks[v.rank],true]
  if(worn(p))return ['Đang vận công'+(v?' · '+v.have+'/'+v.need:'')]
  if(v)return [v.have+'/'+v.need+' để '+(r>=0?'lên ':'học ')+ranks[v.rank]]
  if(r>=0)return ['Đã học, chưa vận công']
  const best=bestCopy(p.book)
  return [best>=p.from?'Cảnh giới chưa đủ':'Cần sách bậc '+ranks[p.from]]
 }
 // Bốn lối đánh: cấp và hệ số đang hưởng.
 function force(){
  const a=P.arts(),list=Object.entries(B.LINES).map(([k,name])=>{
   const v=B.climb(s,k),wait=!v?'Tối đa':v.shut!=null?'Chờ đột phá':v.have+'/'+v.need
   return '<span'+(a.lead===k?' class="chinh"':'')+'>'+name+'<b>'+times(a[k])+'</b><small>Cấp '+B.line(s,k)+' · '+wait+'</small></span>'
  })
  return '<div class="cpForce">'+list.join('')+'</div>'
 }
 const stages=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
 const opens=(i,active)=>stages[B.SLOTS.findIndex(n=>n[+active]>i)]
 // Một ô trên vòng vận công.
 function ring(i,active=false){
  const id=P.build().phap[active?'chu':'bi'][i],at=active?'':' style="--g:'+(i*60-90)+'deg"'
  const body=id?btn('trang:'+id,icon(id)+'<span>'+B.kids[id].name+'</span>').replace('class="','aria-label="'+B.kids[id].name+'" class="oKi co '):
   i<B.slots(s,active)?btn(active?'trongo:chu':'trongo','<em>＋</em>').replace('class="','aria-label="Ô '+(active?'chủ động':'bị động')+' trống" class="oKi '):'<div class="oKi khoa"><small>'+opens(i,active)+'</small></div>'
  return '<div class="voO"'+at+'>'+body+'</div>'
 }
 // Sáu bị động thành vòng quanh nhân vật, hai chủ động ở dưới.
 function circle(){
  const b=P.build(),h=B.heart(s,b),tam=b.phap.tam,n=tam?B.count4(b,tam):0
  const note=h?'<b>Chân ý '+B.set(h.id).short+'</b><small>Đang chạy</small>':tam?'<b>Chủ tu '+B.set(tam).short+'</b><small>Còn '+(B.HEART-n)+' skill cùng bộ thì mở Chân ý</small>':'<b>Chưa có quyển chủ tu</b><small>Quyển Cam mới có Chân ý</small>'
  return '<div class="vong'+(h?' chay':'')+'"><div class="voTron"'+(slots?.has('vong-cong')?' style="background-image:url('+slots.url('vong-cong')+')"':'')+'>'+
   '<div class="hStand"><canvas width="512" height="512" aria-hidden="true"></canvas></div>'+[0,1,2,3,4,5].map(i=>ring(i)).join('')+'</div>'+
   '<div class="voChu">'+ring(0,true)+(tam?btn('trang:bo-'+tam,note).replace('class="','class="voTam '):'<p class="voTam">'+note+'</p>')+ring(1,true)+'</div></div>'
 }
 function cell(i){
  const p=B.byId[s.sach.nghe[i]]
  if(p)return btn('trang:'+p.id,cover(B.book(p.book).cover,known(p))+'<span>'+(p.short||p.name)+'</span>').replace('class="','style="'+tone(known(p))+'" class="cpSlot worn ')
  if(i<B.CRAFT[P.stats().realm])return btn('trongo:nghe','<em>＋</em><span>Trống</span>').replace('class="','aria-label="Ô trống" class="cpSlot ')
  return '<div class="cpSlot shut"><span>Kết Đan</span></div>'
 }
 const nameOf=id=>B.set(id)?.short||B.book(id).tab
 const anyCover=(id,r)=>B.set(id)?setCover(id,r):cover(B.book(id).cover,r)
 const crafting=()=>!!B.book(s.sach.chon)
 const canRead=id=>B.canRead(s,id)
 const calls=b=>B.bookOpen(s,b.id)||B.canBind(s,b.id)||b.skills.some(k=>canRead(k.id))
 const setRank=id=>s.sach.bo[id]?s.sach.bo[id]+3:-1
 // Màn Công pháp chỉ bày thứ đã có: skill đã học hoặc còn tàn quyển, bộ có ít nhất một thứ như vậy.
 const gotSkill=k=>B.level(s,k.id)>0||s.sach.tq[k.id]>0
 const gotSet=b=>s.sach.bo[b.id]||s.sach.qc[b.id]||b.skills.some(gotSkill)
 const gotBook=b=>s.sach.doc[b.id]>0||s.sach.tan[b.id]>0||s.sach.cuon[b.id].some(n=>n)
 const shownSet=()=>{const list=B.sets.filter(gotSet);return list.find(b=>b.id===look)||list.find(b=>b.id===P.build().phap.tam)||list[0]}
 const shownBook=()=>{const list=B.books.filter(gotBook);return list.find(b=>b.id===lookBook)||list[0]}
 const refund=()=>s.sach.hoan?'<p class="cpNote">Công pháp cũ đã đổi lại thành '+s.sach.hoan+' vé tham ngộ.</p>':s.sach.doi?'<p class="cpNote">Sách cũ đã đổi sang bộ mới, skill giữ nguyên, phần dư thành vé.</p>':''
 const pick=(cmd,b,img,name,on,call)=>btn(cmd+':'+b.id,img+'<span>'+name+'</span>'+dot(call),on).replace('<button','<button aria-label="'+b.name+'"')
 const shelf=(list,n)=>'<div class="cpShelf" style="--k:'+Math.min(n,list.length)+'">'+list.join('')+'</div>'
 // Một bộ đang có: quyển, Chân ý và các skill đã học hoặc có tàn quyển.
 function setPanel(b){
  const has=s.sach.bo[b.id],n=B.gathered(s,b.id),b0=P.build(),on=B.heart(s,b0)?.id===b.id,all=b.skills.some(k=>canRead(k.id))
  const act=B.bookOpen(s,b.id)?btn('docbo:'+b.id,has?'Đọc quyển Đỏ':'Đọc quyển Cam',true):B.canBind(s,b.id)?btn('hopbo:'+b.id,'Hợp thành quyển',true):all?btn('docdu:'+b.id,'Đọc tàn quyển',true):''
  return '<div class="boThe" style="--bo:'+b.color+'">'+btn('trang:bo-'+b.id,setCover(b.id,setRank(b.id))+'<span><strong>'+b.name+'</strong><small>'+b.phai+' · '+B.LINES[b.src]+(has===1?s.sach.qc[b.id]?' · Đỏ '+s.sach.qc[b.id]+'/'+B.RED:'':has?'':' · '+n+'/8 skill')+'</small>'+(has?seal(has+3):'')+'<em>'+(on?'Chân ý đang chạy':'Xem Chân ý ›')+'</em></span>').replace('class="','class="boDau ')+
   '<div class="boKi">'+b.skills.filter(gotSkill).map(k=>{
    const lv=B.level(s,k.id),worn=B.worn(b0,k.id)
    return btn('trang:'+k.id,icon(k.id)+(k.active?'<s>Chủ động</s>':'')+dot(canRead(k.id))+'<span>'+k.name+'</span>'+(lv?pips(lv):'<small>Có tàn quyển</small>'),worn).replace('class="','class="ki'+(lv?' ':' chua '))
   }).join('')+'</div><div class="boNut">'+act+(n>1?btn('vanbo:'+b.id,'Vận cả bộ',!act):'')+(full()&&n<8?btn('timsach:'+b.id,'Tìm thêm'):'')+'</div></div>'
 }
 function wornPage(){
  const all=full(),sets=B.sets.filter(gotSet),b=shownSet(),over=Math.floor(B.surplus(s)/B.SWAP)
  return '<div class="cp">'+(all?refund():'')+circle()+force()+(all&&s.sach.qua.length?'<div class="cpGift">'+bia(6,s.sach.qua[0])+'<p>Có <b>'+s.sach.qua.length+'</b> phần quà công pháp chưa nhận.</p>'+btn('timsach','Đi nhận',true)+'</div>':'')+
   (sets.length>1?shelf(sets.map(v=>pick('xemsach',v,setCover(v.id,setRank(v.id)),v.short,v===b,calls(v))),6):'')+(b?setPanel(b):'')+
   (B.unread(s).length>1?btn('docdu','Đọc hết '+'tàn quyển'):'')+(over?btn('doithua','Đổi '+over*B.SWAP+' tàn quyển thừa lấy '+over+' vé'):'')+'</div>'
 }
 // Màn tham ngộ: chọn quyển muốn tìm, xin sách, lật từng lá.
 const pct=n=>(+(n*100).toFixed(1)).toString().replace('.',',')+'%'
 function gacha(){
  const id=s.sach.chon,b=B.set(id)||B.book(id),craft=crafting(),r=s.sach.qua[0],whole=r>3&&!craft
  const gift=r==null?'':'<div class="cpGift">'+(whole?setCover(id,4):craft?cover(b.cover,r):bia(6,r))+'<p>'+(whole?'Tặng một <b>quyển Cam</b>. Chọn bộ rồi nhận.':'Quà: một '+(craft?'cuốn':'tàn quyển')+' <b>'+ranks[r]+'</b>. Chọn bộ rồi nhận.')+'</p>'+btn('nhansach','Nhận '+nameOf(id),true)+'</div>'
  const limit=craft?B.PITY:B.CAM,at=Math.min(s.pity[0],limit),ticket='<i class="veIc">'+(itemIcon?.('road',4)||'')+'</i>'
  const call=n=>'<button class="puDo '+(n>1?'chinh ':'')+(s.tickets>=n?'':'mo')+'" data-r="thamngo:'+n+'"><b>'+n+' lượt</b><span>'+ticket+n+'</span></button>'
  const rates=craft?'<p>Ra 1 đến 10 tàn trang, 1% ra trọn cuốn. Đủ '+B.SCRAPS+' tàn trang thành một cuốn.</p>':B.ODDS.map((v,i)=>'<span style="--ink:'+colors[i]+'">'+ranks[i]+' '+pct(v*(1-B.LUCK))+'</span>').join('')+'<span style="--ink:'+colors[4]+'">Quyển Cam '+pct(B.LUCK)+'</span><p>'+pct(B.FOCUS)+' ra đúng bộ đang chọn. Quyển Cam luôn đúng bộ đang chọn. Vé rơi khi diệt yêu, điểm danh và thắng ải Vấn Đạo.</p>'
  const todo=B.unread(s).length
  return '<div class="cp cpGacha"><div class="puTop"><span class="puHave" title="Vé tham ngộ">'+ticket+'<b class="puTickets">'+s.tickets+'</b></span><button class="puInfo '+(info?'chon':'')+'" data-r="tilesach" aria-label="Tỷ lệ và cách nhận vé">?</button></div>'+(info?'<div class="puRates">'+rates+'</div>':'')+gift+
   (cards.length?'<div class="puCards '+(cards.length===1?'solo':'')+'">'+cards.map((v,i)=>'<button data-r="'+(v.to?'trang:'+v.to:'tilesach:0')+'" style="--ink:'+colors[v.r]+';--face:'+Math.min(4,v.r)*25+'%;--wait:'+(360+i*85)+'ms"><span class="puGlow" style="background-image:url(assets/sprites/design/puppets/pu-reveal-r'+Math.min(4,v.r)+'.webp)"></span><span class="puArt">'+v.img+'</span><b>'+v.name+'</b><small>'+v.sub+'</small></button>').join('')+'</div>'+(todo?btn('docdu','Đọc hết tàn quyển',true):''):
    '<div class="saDai"><div class="saVong"'+(slots?.has('vong-cong')?' style="background-image:url('+slots.url('vong-cong')+')"':'')+'>'+anyCover(id,craft?0:4)+'</div><strong>'+b.name+'</strong>'+(craft?'':'<p>'+B.sayHeart(id,1)+'</p>'+btn('trang:bo-'+id,'Xem cả bộ ›'))+'</div>')+
   band('Muốn tìm')+
   shelf([...B.sets.map(v=>pick('sach',v,setCover(v.id,setRank(v.id)),v.short,v.id===id)),...B.books.map(v=>pick('sach',v,cover(v.cover,bestCopy(v.id)),v.tab,v.id===id))],4)+
   '<div class="saNut">'+'<div class="puSure" style="--ink:'+colors[craft?0:4]+'"><b>'+(craft?'Trọn cuốn':'Quyển Cam')+'</b><progress max="'+limit+'" value="'+at+'"></progress><span>còn '+(limit-at)+' lượt</span></div>'+
   '<div class="puWork">'+call(1)+call(10)+'</div>'+'</div></div>'
 }
 // Sách nghề và ba sổ công thức.
 function crafts(){
  const list=B.books.filter(gotBook),b=shownBook(),n=B.CRAFT[P.stats().realm],shown=Math.min(2,n+1),open=ledgers.find(v=>v.id===ledger)
  const rack=shelf([...list.map(v=>pick('xemsach',v,cover(v.cover,bestCopy(v.id)),v.tab,!open&&v===b,waits(v))),...ledgers.map(v=>pick('so',v,cover(v.cover),v.tab,v===open))],5)
  let body
  if(open)body='<div class="cpBook"><h3>'+open.name+'</h3>'+open.ids.map(i=>{
   const v=open.page(i)
   return btn('trang:so-'+open.id+'-'+i,v.icon+'<span>'+v.name+'<small>'+v.state+'</small></span><em>›</em>').replace('class="','class="cpRow so'+(v.known?' ':' chua '))
  }).join('')+'</div>'
  else if(!b)body='<div class="cpEmpty"><p>Chưa có sách nghề nào.</p>'+btn('timsach:dan','Tham ngộ',true)+'</div>'
  else{
   const r=bestCopy(b.id),cap=B.LEARN[P.stats().realm]
   const rows=b.pages.filter(p=>known(p)>=0||r>=p.from).map(p=>{
    const [text,ready]=state(p),k=known(p)
    return btn('trang:'+p.id,(k>=0?seal(k):'<b class="bac none">–</b>')+'<span>'+p.name+'<small>'+text+'</small></span><em>›</em>').replace('class="','class="cpRow'+(ready?' ready ':' '))
   }).join('')
   body='<div class="cpBook"><h3>'+b.name+(r>=0?seal(r):'')+'</h3>'+rows+'<small>Tàn trang '+s.sach.tan[b.id]+'/'+B.SCRAPS+(r>cap?' · Cảnh giới này lĩnh ngộ tới bậc '+ranks[cap]:'')+'</small></div><div class="boNut">'+(B.mergeable(s,b.id)?btn('hophet:'+b.id,'Hợp nhất sách trùng',true):'')+btn('timsach:'+b.id,'Tìm thêm')+'</div>'
  }
  return '<div class="cp"><div class="cpWorn" style="--n:'+shown+'">'+Array.from({length:shown},(_,i)=>cell(i)).join('')+'</div>'+rack+body+'</div>'
 }
 const PAGES=['Công pháp','Tham ngộ','Sách nghề']
 const title=()=>full()?PAGES[page]:PAGES[0]
 const manual=()=>full()?[wornPage,gacha,crafts][page]():wornPage()
 const nav=()=>full()?'<div class="puNav">'+PAGES.map((n,i)=>btn('dong:'+i,n+dot([B.sets.some(calls),s.tickets>=10||s.sach.qua.length>0,B.books.some(waits)][i]),i===page)).join('')+'</div>':''
 // Tab Công pháp trong túi: quyển Cam, tàn quyển chưa đọc, rồi sách nghề.
 function bag(){
  const list=[...B.sets.filter(b=>s.sach.qc[b.id]).map(b=>({id:b.id,r:4,n:s.sach.qc[b.id],img:setCover(b.id,4),name:b.name,whole:b})),
   ...B.skills.filter(k=>s.sach.tq[k.id]).sort((x,y)=>y.rank-x.rank).map(k=>({id:k.id,r:k.rank,n:s.sach.tq[k.id],img:icon(k.id),name:'Tàn quyển '+k.name,k})),
   ...B.books.flatMap(b=>s.sach.cuon[b.id].map((n,r)=>({id:b.id,r,n,img:cover(b.cover,r),name:b.name,b}))).filter(v=>v.n).sort((x,y)=>y.r-x.r)]
  if(!list.length)return '<div class="cpEmpty">'+bia(6)+'<p>Chưa có quyển công pháp nào.</p>'+btn('timsach','Tham ngộ',true)+'</div>'
  const now=list.find(v=>picked&&v.id===picked[0]&&v.r===picked[1])||list[0],lv=now.k?B.level(s,now.id):0
  const [text,act]=now.whole?[s.sach.bo[now.id]===1?'Đọc '+B.RED+' quyển thì cả bộ lên bậc Đỏ, đủ '+B.TOP+' trọng.':s.sach.bo[now.id]?'Đã có quyển Đỏ, đọc thì đổi thành '+B.OVER+' vé.':'Đọc xong học trọn bộ và mở Chân ý.',B.bookOpen(s,now.id)?btn('docbo:'+now.id,'Đọc',true):'<small>'+(!P.stats().realm?'Tới Trúc Cơ mới đọc được':P.stats().realm<2?'Tới Kết Đan mới lên bậc Đỏ':'Còn thiếu '+(B.RED-now.n)+' quyển')+'</small>']:
   now.k?[B.say(s,now.id,Math.min(B.TOP,lv+1))+'.',lv>=B.TOP?'<small>Đã đủ '+B.TOP+' trọng</small>':canRead(now.id)?btn('doc:'+now.id,lv?'Đọc '+B.fee(s,now.id)+' cuốn · Lên trọng '+(lv+1):'Đọc · Học skill',true):B.readable(s,now.id)?'<small>Cần '+B.fee(s,now.id)+' cuốn để lên trọng '+(lv+1)+'</small>':'<small>'+stages[B.LEARN.findIndex(v=>v>=now.r)]+' mới đọc được</small>']:
   [now.r<5?'Hai cuốn '+ranks[now.r]+' hợp thành một cuốn '+ranks[now.r+1]+'.':'Bậc cao nhất.',btn('trang:'+now.b.pages[0].id,'Đọc',now.n<2||now.r>4)+(now.n>1&&now.r<5?btn('hop:'+now.id+':'+now.r,'Hợp nhất',true):'')]
  return '<div class="cpBag">'+list.map(v=>btn('ke:'+v.id+':'+v.r,v.img+'<em>'+v.n+'</em>',v===now).replace('class="','style="'+tone(v.r)+'" aria-label="'+v.name+' '+ranks[v.r]+', '+v.n+' cuốn" class="')).join('')+'</div>'+
   '<div class="itemCard sachCard">'+now.img+'<div><strong>'+now.name+'</strong><span>'+seal(now.r)+' Đang có <b>'+now.n+'</b></span></div><p>'+text+'</p>'+act+'</div>'+
   (B.unread(s).length>1?btn('docdu','Đọc hết tàn quyển'):'')+(list.some(v=>v.b&&v.n>1&&v.r<5)?btn('hophet','Hợp nhất hết sách nghề trùng'):'')
 }
 function open(id,at){
  if(!B.byId[id]&&!B.kids[id]&&!B.set(id.slice(3))&&!ledgerOf(id))return false
  if(at!==29)from=at
  reading=id;turn=0
  return true
 }
 // Các trang của cuốn đang mở. Công pháp có trang đầu nói về Chân ý.
 const chapter=()=>B.byId[reading]?B.book(B.byId[reading].book).pages.map(p=>p.id):(b=>['bo-'+b.id,...b.skills.filter(k=>page===1||gotSkill(k)||k.id===reading).map(k=>k.id)])(B.set(reading.slice(0,3)==='bo-'?reading.slice(3):B.kids[reading].set))
 function flip(d){
  const so=ledgerOf(reading)
  if(so){
   const n=so.b.ids[so.at+d]
   if(n==null)return false
   reading='so-'+so.b.id+'-'+n;turn=d
   return true
  }
  const list=chapter(),i=list.indexOf(reading)+d
  if(!list[i])return false
  reading=list[i];turn=d
  return true
 }
 const turned=()=>{const html=turn&&slots?.has('lat-trang')?'<span class="docLat'+(turn<0?' back':'')+'">'+slots.html('lat-trang')+'</span>':'';turn=0;return html}
 const sheet=(body,i,n)=>'<div class="doc'+(slots?.has('nen-sach')?' ve" style="background-image:url('+slots.url('nen-sach')+')':'')+'"><div class="docChu">'+body+'</div>'+turned()+'</div>'+
  '<nav class="docLai">'+(i?btn('lat:-1','‹ Trang trước'):'<span></span>')+'<b>'+(i+1)+' / '+n+'</b>'+(i<n-1?btn('lat:1','Trang sau ›'):'<span></span>')+'</nav>'
 // Một công thức trong sổ: cần gì, đang có bao nhiêu, làm ở đâu.
 function recipe({b,n,at}){
  const v=b.page(n)
  return sheet('<small>'+b.name+'</small><h3>'+v.name+'</h3><div class="docHinh">'+v.icon+'</div><p class="docLoi">'+v.text+'</p>'+
   '<ul class="docLieu">'+v.needs.map(([name,have,need])=>'<li'+(have>=need?'':' class="thieu"')+'><span>'+name+'</span><b>'+have.toLocaleString('vi-VN')+' / '+need.toLocaleString('vi-VN')+'</b></li>').join('')+'</ul>'+
   '<b class="docCo">'+v.state+'</b><div class="docNut">'+(v.go?btn(v.go[0],v.go[1],true):'')+'</div>',at,b.ids.length)
 }
 // Trang đầu của một bộ: Chân ý.
 function intro(b,list){
  const has=s.sach.bo[b.id],b0=P.build(),n=B.count4(b0,b.id),on=B.heart(s,b0)?.id===b.id,got=B.gathered(s,b.id)
  const state=on?'Chân ý đang chạy':has?(b0.phap.tam===b.id?'Đang vận '+n+'/'+B.HEART+' skill cùng bộ':'Chưa chọn làm quyển chủ tu'):B.ripe(s,b.id)+'/8 skill tới trọng '+B.RIPE
  const act=B.bookOpen(s,b.id)?btn('docbo:'+b.id,'Đọc quyển',true):B.canBind(s,b.id)?btn('hopbo:'+b.id,'Hợp thành quyển',true):has&&b0.phap.tam!==b.id?btn('chutu:'+b.id,'Chủ tu',true):''
  return sheet('<small>'+b.phai+'</small><h3 class="dai">'+b.name+'</h3><div class="docHinh bia">'+setCover(b.id,setRank(b.id))+'</div>'+(has?seal(has+3):'<b class="bac none">Chưa có quyển</b>')+
   '<div class="docViec"><small>Chân ý</small><p>'+B.sayHeart(b.id,has||1)+'</p></div><p class="docCu">Hợp với: '+b.want+'</p><b class="docCo">'+state+'</b><div class="docNut">'+act+(got>1?btn('vanbo:'+b.id,'Vận cả bộ',!act):'')+'</div>',0,list.length)
 }
 const vi=n=>n.toLocaleString('vi-VN')
 // Một skill.
 function skillPage(k,i,n){
  const lv=B.level(s,k.id),on=B.worn(P.build(),k.id),have=s.sach.tq[k.id]||0,ok=canRead(k.id),show=Math.max(1,lv)
  const next=lv&&lv<B.TOP?'<p class="docCu">Trọng '+(lv+1)+': '+vi(k.v[lv-1])+' → '+vi(k.v[lv])+'</p>':''
  const where=lv>=B.TOP?'Đã đủ '+B.TOP+' trọng':have&&!B.readable(s,k.id)?stages[B.LEARN.findIndex(v=>v>=k.rank)]+' mới đọc được':lv||have?'Tàn quyển '+have+'/'+B.fee(s,k.id):'Tìm tàn quyển bằng vé tham ngộ, hoặc đọc quyển Cam'
  return sheet('<small>'+B.set(k.set).name+'</small><h3'+(k.name.length>16?' class="dai"':'')+'>'+k.name+'</h3><div class="docHinh">'+icon(k.id)+'<span>'+(k.active?'Tự tung<b>mỗi '+k.every+' giây</b>':'Bị động<b>'+B.LINES[k.src]+'</b>')+'</span></div>'+
   '<div class="docTrong">'+seal(k.rank)+(lv?pips(lv):'<b class="bac none">Chưa học</b>')+'</div><p class="docLoi">'+B.say(s,k.id,show)+'</p>'+next+'<b class="docCo">'+where+'</b>'+
   '<div class="docNut">'+(ok?btn('doc:'+k.id,lv?'Lên trọng '+(lv+1):'Học',true):'')+(lv?btn('vancong:'+k.id,on?'Thu công':'Vận công',!on&&!ok):'')+'</div>',i,n)
 }
 // Màn đọc sách, mỗi lần một trang.
 function reader(){
  const so=ledgerOf(reading)
  if(so)return recipe(so)
  if(!B.byId[reading]){const list=chapter(),k=B.kids[reading];return k?skillPage(k,list.indexOf(reading),list.length):intro(B.set(reading.slice(3)),list)}
  const p=B.byId[reading],b=B.book(p.book),i=b.pages.indexOf(p),k=known(p),v=B.task(s,p),on=worn(p)
  const show=v?v.rank:k>=0?k:p.from,best=bestCopy(b.id)
  const scale='<div class="docBac">'+ranks.map((n,r)=>r<p.from?'':'<span class="'+(r===k?'now':r===v?.rank?'next':'')+'" style="'+tone(r)+'">'+n+'<b>'+p.v[r]+'%'+'</b></span>').join('')+'</div>'
  const need=v?'<div class="docViec"><small>Lĩnh ngộ bậc '+ranks[v.rank]+'</small><p>'+p.todo+'</p><progress max="'+v.need+'" value="'+v.have+'"></progress><b>'+v.have+' / '+v.need+'</b></div>':
   '<div class="docViec"><p>'+(k>=0?(k<5?best>k?'Đột phá để lĩnh ngộ bậc '+ranks[Math.min(best,k+1)]:'Có sách '+ranks[k+1]+' thì học tiếp được':'Đã lĩnh ngộ bậc cao nhất'):
    best<p.from?'Trang này có từ sách bậc '+ranks[p.from]:'Cảnh giới chưa đủ để đọc trang này')+'</p></div>'
  const act=(v?.ready?btn('linhngo:'+p.id,'Lĩnh ngộ',true):'')+(k>=0?btn('vancong:'+p.id,on?'Thu công':'Vận công',!on&&!v?.ready):'')
  return sheet('<small>'+b.name+'</small><h3'+(p.name.length>16?' class="dai"':'')+'>'+p.name+'</h3>'+(k>=0?seal(k):'<b class="bac none">Chưa học</b>')+
   (v&&k>=0&&p.text.length<60?'<p class="docCu">'+B.tell(s,p,k)+'</p><i>▾</i>':'')+'<p class="docLoi">'+B.tell(s,p,show)+'</p>'+scale+need+'<div class="docNut">'+act+'</div>',i,b.pages.length)
 }
 const key=()=>JSON.stringify([s.tickets,s.pity[0],s.sach.chon,s.sach.qua.length,s.sach.sk,s.sach.bo,s.sach.tq,s.sach.qc,P.build().phap,s.sach.nghe,ledger,page,look,lookBook,info,cards.length,page===2&&B.pages.map(p=>B.task(s,p)?.have??''),s.sach.cap,s.sach.tang])
 return {cover,seal,bia,setCover,anyCover,icon,manual,nav,title,bag,reader,open,flip,circle,key,back:()=>from,now:()=>reading,pick(id,r){picked=[id,r]},ready:()=>B.waiting(s).length>0||B.ready(s),
  // Ô trống thì mở skill đã học mà chưa đeo, không có thì mở bộ đang chọn trên kệ.
  spare:kind=>kind==='nghe'?(B.pages.find(p=>known(p)>=0&&!worn(p))||(shownBook()||B.book('dan')).pages[0]).id:
   B.skills.find(k=>!!k.active===(kind==='chu')&&B.level(s,k.id)&&!B.worn(P.build(),k.id))?.id||'bo-'+(shownSet()?.id||'huyen'),
  page(i){if(i!==page||i===1)cards=[];page=i;ledger=null;info=false},at:()=>page,look(id){if(B.book(id))lookBook=id;else look=id;ledger=null},rates(on){info=on??!info},show(list){cards=list;page=1},
  shelve(id){ledger=ledgers.some(v=>v.id===id)?id:null}}
}
