// Các bảng dựng thành cảnh và popup "Nhận được". Chỉ dựng HTML, luật và lệnh bấm vẫn ở js/road.js.
// Hình và khung ở css/canh.css, quy ước ở docs/Giao-dien.md.
function canhXem({btn,fmt,icon,charm,dot,root}){
 // Bảng chiếm trọn màn, và bảng hiện như popup giữa màn. Số là số bảng trong `names` của js/road.js.
 const full=new Set([0,2,3,8,9,10,12,21,22,26,28]),box=new Set([6,14,16,17,20,24,25,29])
 // Màn giữ bố cục riêng, chỉ đổi giấy sáng thành tấm sẫm.
 const dark=new Set([1,4,7,11,18,23,31])
 const dress=tab=>{
  root.classList.toggle('canh',full.has(tab))
  root.classList.toggle('hop',box.has(tab))
  root.classList.toggle('toi',dark.has(tab))
 }
 const label=(html,name)=>html.replace('<button','<button aria-label="'+name+'"')
 const cls=(html,name)=>html.replace('class="','class="'+name+' ')
 const bar=(v,max,text='')=>'<div class="cBar"><u style="width:'+(100*Math.max(0,Math.min(1,v/Math.max(1,max)))).toFixed(1)+'%"></u>'+(text?'<span>'+text+'</span>':'')+'</div>'

 // Băng rôn cuộn mở. Đặt làm ruột của phần tử có lớp cBang.
 const bang=text=>'<s></s><s></s><span>'+text+'</span>'

 // Trận Vấn Đạo: chân dung, tên, máu, chiêu sắp ra, đồng hồ.
 const boss=v=>'<div class="cBoss"><div class="cMat">'+v.face+'</div><b>'+v.name+'</b><small>'+v.sub+'</small>'+bar(v.hp,v.max,fmt(v.hp)+' / '+fmt(v.max))+
  '<div class="cChieu'+(v.alert?' gap':'')+'"><em>'+v.move+'</em>'+bar(v.ready,1)+'</div><strong'+(v.left<=10?' class="gap"':'')+'>'+v.left+'</strong></div>'
 const hero=v=>'<div class="cMinh'+(v.hp/v.max<.3?' gap':'')+'"><div class="cMat"><i class="portrait"></i></div><b>Khí huyết</b>'+(v.block?'<small>Chắn '+v.block+'%</small>':'')+bar(v.hp,v.max,fmt(v.hp)+' / '+fmt(v.max)+(v.giap?' <em>+'+fmt(Math.ceil(v.giap))+'</em>':'')).replace('</u>','</u>'+(v.giap?'<u class="cGiap" style="width:'+(100*Math.min(1,v.giap/v.max)).toFixed(1)+'%"></u>':''))+'</div>'

 // Thần thức: nhân vật ở giữa, năm món mang theo xếp quanh. Ô `trong` là đang bỏ phí.
 const spirit=(list,used,limit,swap='')=>'<div class="spiritSheet cVong"><div class="cDai"></div><canvas class="cThien" width="512" height="512"></canvas>'+
  list.map((v,i)=>v?cls(btn(v.cmd,'<span class="cO">'+icon(v.icon)+'</span><em>'+v.fee+'</em><b>'+v.name+'</b><small>'+v.note+'</small>'),'cMon m'+i+(v.empty?' trong':'')):'').join('')+
  '<div class="cSuc"><span>Đang dùng '+used+' / '+limit+' · Còn '+(limit-used)+'</span>'+bar(used,limit)+swap+'</div></div>'

 // Lịch luyện: mỗi nơi một dải tranh.
 const lands=list=>'<div class="cDat">'+list.map(v=>'<div class="cNoi'+(v.here?' nay':'')+(v.shut?' shut':'')+'" style="background-image:url('+v.art+')"><b>'+v.name+'</b><small>'+v.note+'</small><div class="cRoi">'+v.loot+'</div>'+
  (v.shut?'<span class="cKhoa">'+v.shut+'</span>':cls(btn(v.cmd,v.here?'Đang ở':'Đi',!v.here),'cDi'))+'</div>').join('')+'</div>'

 // Phù lục: mỗi loại một hàng, mỗi hàng đeo được một lá. Tấm dưới nói về lá đang chọn.
 const charms=v=>'<div class="cPhu">'+v.rows.map(r=>'<div class="cHang"><h3>'+r.title+'<small>'+(r.worn?'Đang đeo '+r.worn:'Chưa đeo lá nào')+' · chỉ đeo 1 lá</small></h3><div class="cBan">'+
   r.list.map(o=>cls(label(btn('phu:'+o.id,charm(o.id)+'<em>'+(o.open?fmt(o.left):'')+'</em>'+(o.worn?'<s>Đeo</s>':''),o.id===v.now.id),o.name),'cLa'+(o.open?'':' shut')+(o.worn?' deo':''))).join('')+'</div></div>').join('')+
  '<div class="cTam recipe'+(v.now.open?'':' shut')+'">'+charm(v.now.id)+'<div><b>'+v.now.name+'</b><small>'+v.now.kind+'</small><p>'+v.now.text+'</p></div>'+
   (v.now.open?'<small class="cGia">Vẽ 10 lá: '+v.now.price+'</small><div class="cNut">'+btn('spell:'+v.now.id,v.now.worn?'Thu hồi':v.now.swap?'Thay '+v.now.swap:'Xuất chiến',!v.now.worn)+btn('craft:'+v.now.id,'Vẽ 10 lá',v.now.worn)+'</div>':'<small class="cGia">'+v.now.where+'</small>')+'</div>'+v.more+'</div>'

 // Đan phòng: lò ở giữa, nguyên liệu của phương đang chọn xếp hai bên, hàng đan và nút luyện ở dưới.
 const kiln=v=>{
  const herb=q=>cls(btn(q.cmd,'<span>'+q.img+'</span><b>'+fmt(q.have)+'/'+fmt(q.need)+'</b><small>'+q.name+(q.age?' <br>'+q.age:'')+'</small>'),'cVi'+(q.have>=q.need?'':' thieu'))
  const side=k=>'<div class="cBen">'+v.parts.filter((q,j)=>j%2===k).map(herb).join('')+'</div>'
  const slots=[0,1,2].map(j=>v.queue[j]?cls(btn('formula:'+v.queue[j].id,v.queue[j].img+(v.queue[j].left>1?'<b>'+v.queue[j].left+'</b>':'')).replace('<button','<button aria-label="'+v.queue[j].name+'"'),'cMe'+(j?'':' nay')):'<i class="cMe"></i>').join('')
  return '<div class="cLo"><div class="cLoCanh'+(v.queue.length?' brewing':'')+'"><div class="ingredients'+(v.parts.length>4?' nhieu':'')+'">'+side(0)+'<div class="cLoGiua"><div class="pot">'+v.pot+'</div></div>'+side(1)+'</div>'+
    '<div class="cLoMe">'+slots+(v.queue.length?'<div class="kilnClock"><small>'+v.queue[0].name+'</small><progress max="'+v.queue[0].ms+'"></progress><b></b></div>':'<small class="cNguoiLo">Lò đang nguội, xếp được 3 mẻ</small>')+'</div>'+v.tools+cls(btn('pillTools',v.tools?'Đóng':'Bổ trợ'),'cLoThem')+'</div>'+
   '<div class="cLoBan"><div class="cDan">'+v.pills.map(q=>cls(btn('formula:'+q.id,'<span>'+q.img+'<b>'+q.n+'</b></span><small>'+(q.pin?'★ ':'')+q.name+'</small>'+dot(q.ready),q.on),q.known?'':'chua')).join('')+'</div>'+
    '<div class="cDanTa">'+v.now.img+'<div><b>'+v.now.name+'</b><small>'+v.now.text+'</small></div>'+v.now.use+v.now.pin+'</div>'+
    '<div class="cLoNut">'+v.many+v.main+'</div></div></div>'
 }
 // Nguyên liệu bay vào miệng lò lúc vừa bấm luyện.
 function feed(box){
  const pot=box.querySelector('.pot')
  if(!pot?.animate)return
  const goal=pot.getBoundingClientRect(),home=box.getBoundingClientRect()
  box.querySelectorAll('.cVi>span').forEach((node,i)=>{
   const at=node.getBoundingClientRect(),fly=node.cloneNode(true),x=at.left-home.left,y=at.top-home.top
   const dx=goal.left+goal.width/2-at.left-at.width/2,dy=goal.top+goal.height*.12-at.top-at.height/2
   fly.className='cBay';fly.style.left=x+'px';fly.style.top=y+'px'
   box.append(fly)
   const done=fly.animate([{transform:'none',opacity:1},{transform:'translate('+dx*.55+'px,'+(dy-46)+'px)',opacity:1,offset:.55},{transform:'translate('+dx+'px,'+dy+'px) scale(.35)',opacity:0}],{duration:520,delay:i*70,easing:'ease-in',fill:'both'})
   done.onfinish=()=>fly.remove()
  })
 }

 // Lịch luyện trở về: quà lúc vắng mặt. Quà quý có tên đứng trên, quà thường xếp lưới, chạm để xem tên.
 // `quy` và `thuong` là {i,img,name,n,tone}, `i` là số thứ tự trong biên nhận.
 const count=n=>'<b data-dem="'+n+'">'+fmt(n)+'</b>'
 function away(v){
  let turn=0
  const tile=q=>btn('receipt:'+q.i,'<span>'+q.img+count(q.n)+'</span><small>'+q.name+'</small>').replace('<button','<button style="--i:'+turn+++';--tone:'+q.tone+'" aria-label="'+q.name+' '+q.n+'"')
  const stat=(img,n,name)=>'<div>'+img+n+'<small>'+name+'</small></div>'
  return '<div class="cVe" style="background-image:url('+v.art+')"><div class="cVeDau"><h2 class="cBang">'+bang('Lịch luyện trở về')+'</h2><div class="cNguoi"></div></div>'+
   '<div class="cVeSo">'+stat(v.icons[0],'<b>'+v.time+'</b>','Vắng mặt')+stat(v.icons[1],count(v.kills),'Yêu diệt')+stat(v.icons[2],'<b>'+(v.quy.length+v.thuong.length)+'</b>','Loại quà')+'</div>'+
   '<div class="cVeGio">'+bar(v.seconds,v.limit,v.seconds>=v.limit?'Đã đầy 8 giờ':'Tích thưởng tối đa 8 giờ')+'</div>'+
   '<div class="cVeQua">'+(v.quy.length?'<div class="cQuy">'+v.quy.map(tile).join('')+'</div>':'')+(v.thuong.length?'<div class="cThuong">'+v.thuong.map(tile).join('')+'</div>':'')+
    (v.used.length?'<div class="cTon"><span>Tiêu hao</span>'+v.used.map(q=>btn('receipt:'+q.i,q.img+'<b>'+fmt(q.n)+'</b>').replace('<button','<button aria-label="'+q.name+' '+q.n+'"')).join('')+'</div>':'')+'</div>'+
   '<div class="hTip" aria-live="polite">'+v.place+' · quà đã vào hành trang</div>'+
   '<div class="hActions">'+(v.bags?btn('tab27','Mở linh nang'):'')+btn('ack','Nhận hết',true)+'</div></div>'
 }
 // Số chạy lên lúc bảng vừa mở. Chữ cuối cùng đã có sẵn trong bảng nên bỏ qua cũng không sai số.
 function run(box){
  const list=[...box.querySelectorAll('[data-dem]')].map(node=>[node,+node.dataset.dem]),start=performance.now()+800
  const step=now=>{
   const k=Math.min(1,Math.max(0,(now-start)/900)),ease=1-(1-k)**3
   for(const [node,n] of list)if(node.isConnected)node.textContent=fmt(Math.round(n*ease))
   if(k<1)requestAnimationFrame(step)
  }
  if(list.length)requestAnimationFrame(step)
 }

 // Lực chiến tăng: dải số lớn giữa màn, chạy từ số cũ lên số mới. Tăng tiếp khi dải còn hiện thì chạy nối.
 let power=null
 const whole=n=>n<1e10?Math.round(n).toLocaleString('vi-VN'):fmt(n)
 // Số vẽ tay: mỗi ký tự là một ô trong so-tien.webp, đo theo em nên cỡ chữ quyết định cỡ số.
 const glyphs='0123456789.+▲x'
 const digits=text=>[...text].map(c=>'<s class="cTuSo'+('.+▲x'.includes(c)?' cTuSo'+glyphs.indexOf(c):'')+'" style="--o:'+glyphs.indexOf(c)+'"></s>').join('')
 function rise(from,to,light='',still=false){
  if(typeof document==='undefined'||!root.append)return
  const old=power
  if(old){clearTimeout(old.timer);from=old.from}
  const node=document.createElement('div'),start=old?old.shown:from,now={from,shown:start,node}
  const last=whole(to)
  node.className='cLuc'+(old?' tiep':'')
  node.innerHTML=(old?'':light)+'<div class="cLucDai"><small><img src="assets/sprites/moi/chu-luc-chien.webp" alt="Lực chiến"></small><strong role="img" aria-label="'+last+'" style="--co:'+Math.min(56,Math.floor(330/(last.length*.68)))+'px">'+digits(whole(still?to:start))+'</strong><em aria-label="tăng '+whole(to-from)+'">'+digits('▲'+whole(to-from))+'</em></div>'
  old?.node.remove();root.append(node);power=now
  now.timer=setTimeout(()=>{node.remove();if(power===now)power=null},2700)
  if(still){now.shown=to;return}
  // Số nhảy từng nấc, nấc nào đổi chữ số nào thì chữ số ấy nảy lên.
  const box=node.querySelector('strong'),steps=Math.max(1,Math.min(16,Math.round(to-start))),at=performance.now()+(old?0:240)
  let done=0,shown=whole(start)
  const step=time=>{
   if(!node.isConnected)return
   const k=Math.min(steps,Math.floor((time-at)/85)+1)
   if(k>done){
    done=k
    const t=k/steps
    now.shown=k===steps?to:start+(to-start)*(1-(1-t)**1.8)
    const text=whole(now.shown),shift=text.length-shown.length
    if(shift)box.innerHTML=digits(text)
    for(let i=0;i<text.length;i++){
     if(!shift&&text[i]===shown[i])continue
     const s=box.children[i]
     s.style.setProperty('--o',glyphs.indexOf(text[i]))
     s.animate?.([{transform:'none'},{transform:'translateY(-.24em) scale(1.12,1.2)',offset:.35},{transform:'translateY(.05em) scale(1.06,.92)',offset:.75},{transform:'none'}],{duration:190,easing:'ease-out'})
    }
    shown=text
   }
   if(done<steps)requestAnimationFrame(step);else node.classList.add('xong')
  }
  requestAnimationFrame(step)
 }

 // Popup nhận thưởng dùng chung. item: {img,name,n,tone}
 let node=null
 const close=()=>{node?.remove();node=null}
 function got(title,list,note='',extra=''){
  if(!list.length||typeof document==='undefined'||!root.append)return
  close()
  node=document.createElement('div')
  node.className='cNhan'
  node.innerHTML='<div class="cNhanVo"><h2 class="cBang">'+bang(title)+'</h2><div class="cQua'+(list.length>6?' day':'')+'">'+list.map((q,i)=>'<div style="--i:'+i+';--tone:'+(q.tone||'#c98a35')+'"><span>'+q.img+(q.n?'<b>'+(typeof q.n==='number'?'×'+fmt(q.n):q.n)+'</b>':'')+'</span><small>'+q.name+'</small></div>').join('')+'</div>'+(note?'<p>'+note+'</p>':'')+'<div class="cNut">'+extra+btn('nhanqua','Nhận',true)+'</div></div>'
  root.append(node)
 }
 return {full,box,dress,bar,bang,boss,hero,spirit,lands,charms,kiln,feed,rise,away,run,got,close,get open(){return !!node}}
}
