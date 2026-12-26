// Màn Linh Thú Viên: sân có thú đi lại, thả đồ ăn, nhấc lên, vuốt ve. Chạm một con thì bóng nút nổi trên đầu nó.
// Việc chung nằm ở đồ vật: ổ ấp mở kho trứng, tổ phối mở phối giống, máng để cho ăn; ô ra trận và ba nút tròn ở trên.
// Luật nằm ở js/linh-thu.js, hình ở js/thu-hinh.js. Lệnh bấm dạng thu:<lệnh>:<số> do js/road.js chuyển tới act.
const thuVien=(P,env)=>{
 const L=LinhThu,T=P.thu,v=T.data,{btn,note,cue,slots,hinh,still,save}=env
 const view={khu:0,chon:0,tam:'',cap:[0,0],chua:0,tha:false,thaChon:0}
 // Tiếng kêu riêng từng loài (js/thu-keu.js); chưa tải xong thì dùng tiếng chung.
 const keu=(c,viec,thay,o)=>{if(!(typeof ThuKeu!=='undefined'&&ThuKeu.play(c,viec,o))&&thay)cue(thay)}
 let ngay=0,keuNhac=0
 const con=new Map()                                        // thứ chỉ để nhìn: chỗ đứng, đang làm gì
 let foods=[],bay=[],keo=null,panel=null,canvas=null,size=[1,1],nhip=0,veLai=false,truoc=0,phep=null,no=null
 const choi=thuChoi({hinh,slots,still,cue,size:()=>size,cho:(x,y)=>cho(x,y),toi:(...a)=>toi(...a),lam:(...a)=>lam(...a),nhip:()=>nhip,keu:(c,viec)=>keu(c,viec,'',{to:.6})})
 const DAT=[.47,.93],MOC=[[.15,.03],[.37,.0],[.85,.02]]     // dải đất trong hình nền; hai ổ ấp và tổ phối, tính theo dải đất
 const pct=h=>(h/10).toFixed(1).replace('.',',')+'%'
 const ic=(i,cls='')=>slots?.has('icon-thu')?'<i aria-hidden="true" class="thuIcon '+cls+'" style="background-position:'+i%4*100/3+'% '+(i>>2)*100/3+'%"></i>':''
 const face=(c,cls='',bong=false)=>'<canvas aria-hidden="true" width="144" height="144" class="tvMat '+cls+'" data-mat="'+[c.loai,c.he,c.canh??1,+bong,c.quy||0]+'"></canvas>'
 const egg=(c,cls='')=>'<canvas aria-hidden="true" width="144" height="144" class="tvMat '+cls+'" data-mat="'+(c.quy?'q':'t')+','+c.he+'"></canvas>'
 const clock=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return s>=3600?Math.floor(s/3600)+'h'+String(Math.floor(s%3600/60)).padStart(2,'0'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
 const he=c=>'<em class="tvHe" style="background:'+L.INK[c.he]+'">'+L.he[c.he]+'</em>'
 const mau=c=>{const b=L.bacOf(c.mau);return '<div class="tvMau"><span style="color:'+L.BAC[b]+'">'+L.bac[b]+'</span><i><u style="width:'+c.mau/10+'%;background:'+L.BAC[b]+'"></u></i><b>'+pct(c.mau)+'</b></div>'}
 const ten=c=>L.cua(c).name
 const nut=(cmd,icon,text,on=false,off=false)=>btn('thu:'+cmd,ic(icon)+'<span>'+text+'</span>',on).replace('<button','<button'+(off?' disabled':''))
 const chon=()=>T.get(view.chon)

 // Phần đường đã đi tới lần lớn hoặc tầng kế tiếp, tính cả phần đang ăn dở. 0 đến 1.
 const need=c=>c.canh?L.phiTang(c.tang+1):L.LON,have=c=>c.canh?c.du:c.no
 const dang=c=>c.q?Math.max(0,Math.min(1,1-(c.q[0]-Date.now())/c.q[1])):0
 const tien=c=>Math.min(1,(have(c)+dang(c))/need(c))
 const conLai=c=>L.LON-c.no
 const lonChu=c=>c.canh?'Tầng '+c.tang+' · '+have(c)+'/'+need(c):'Lớn '+c.no+'/'+L.LON
 const gio=c=>c.q?clock(c.q[0]-Date.now())+(c.q[2]>1?' ×'+c.q[2]:''):c.khu<0?'Đang nghỉ':'Chưa ăn'
 const thanh=c=>'<div class="tvLon"><b data-lon>'+lonChu(c)+'</b><i class="tvAn"><u data-tien style="width:'+tien(c)*100+'%"></u></i><span data-an>'+gio(c)+'</span></div>'
 const tenDong=c=>'<div class="tvTen"><b>'+ten(c)+'</b>'+he(c)+'<small>'+L.canh[c.canh]+'</small>'+(c.canh?'<strong aria-label="Sát thương so với bạn">'+ic(10)+Math.round(T.suc(c).phan*100)+'%</strong>':'')+'</div>'
 // Nút ra trận. Con non thì khóa, nói luôn còn thiếu mấy phần ăn.
 const viSao=c=>L.raDuoc(c)?T.banPhoi(c.id)?'Đang phối':'':L.raTu(c)>1?'Cần '+L.canh[L.raTu(c)]:'Còn '+conLai(c)+' phần ăn'
 const nutTran=c=>{
  const on=v.khe===c.id,vi=viSao(c)
  return btn('thu:khe',ic(10)+'<span>'+(on?'Thu về':'Ra trận')+(vi?'<small>'+vi+'</small>':'')+'</span>').replace('<button','<button class="tvTran'+(vi?' khoa':on?' on':'')+'"')
 }
 const nutAn=c=>nut('an',0,'Cho ăn',false,c.khu<0||!T.chua(c))
 // Bóng nút trên đầu con đang chọn.
 function bong(){
  const c=chon()
  if(!c||view.tam||view.tha||c.khu!==view.khu)return ''
  const out=[nutAn(c)]
  if(!c.canh&&v.ong.length&&c.tiem<3&&c.mau<L.HET)out.push(nut('tiem',4,'Tiêm '+c.tiem+'/3'))
  if(c.canh)out.push(T.canLen(c)?nut('len',5,'Lên cảnh',true):nut('cha',3,'Phối',view.cap.includes(c.id)))
  out.push(nut('mo:ho',14,'Hồ sơ'))
  return '<div class="tvBong">'+tenDong(c)+thanh(c)+'<div class="tvLam">'+nutTran(c)+out.join('')+'</div></div>'
 }
 const dau=()=>{
  const c=T.get(v.khe)
  return '<header>'+btn('close','×').replace('<button','<button aria-label="Đóng"')+'<b>Linh Thú Viên</b>'+btn('thu:mo:thuc',ic(0)+'<span>'+v.an+'</span>＋').replace('<button','<button class="tvThuc" aria-label="Linh thực"')+'</header>'+(view.tam?'':
   '<div class="tvGoc">'+btn('thu:mo:tran',(c?face(c):'<i class="tvTrong">＋</i>')+'<span>Ra trận<small>'+(c?ten(c)+' '+Math.round(T.suc(c).phan*100)+'%':'Chọn linh thú')+'</small></span>').replace('<button','<button class="tvO'+(c?' co':'')+'"')+
   btn('thu:khu',ic(15)+'<span>'+L.khu[1-view.khu]+'</span>')+btn('thu:mo:dan',ic(13)+'<span>Đàn '+v.con.length+'/'+L.NHA+'</span>')+btn('thu:mo:luc',ic(14)+'<span>Lục</span>')+'</div>')
 }
 // Một dòng nhắc dưới hàng ô, chỉ khi có việc cần chỉ.
 function nhac(){
  if(view.tam)return ''
  if(view.tha)return '<div class="tvNhac"><span>Chạm đất để thả · còn '+Math.max(0,v.an-foods.length)+'</span>'+btn('thu:tha','Xong')+'</div>'
  const s=view.chon?'':!v.con.length?v.trung.length?'Chạm vào ổ rơm để ấp trứng':'Chạm vào ổ rơm để mua trứng':v.khe?'':v.con.some(L.raDuoc)?'Chạm vào thú, chọn Ra trận':'Cho ăn đủ '+L.LON+' phần thì thú lớn và ra trận được'
  return s?'<div class="tvNhac"><span>'+s+'</span></div>':''
 }

 // Cặp này có thể ra dạng quý thì nói rõ, kèm số lần đã hụt.
 const quyChu=x=>{const d=x.dang.filter(d=>d.quy);return d.length?'<p>Có thể ra <b>'+d.map(ten).join(', ')+'</b>'+(v.hut>=L.HUT?', lần khớp này chắc chắn':v.hut?' · Đã hụt '+v.hut+'/'+L.HUT:'')+'</p>':''}
 // Các tấm mở đè lên sân.
 const tam={
  trung(){
   const gold=env.gold()
   return ['Trứng '+T.giu()+'/'+L.KHO,'<div class="tvMua">'+[1,5].map(n=>btn('thu:mua:'+n,'Mua ×'+n+' · '+env.fmt(L.GIA*n),gold>=L.GIA).replace('<button','<button'+(gold<L.GIA*n||T.giu()+n>L.KHO?' disabled':''))).join('')+'</div>'+
    '<div class="tvLuoi">'+v.trung.map(c=>'<button data-r="thu:ap:'+c.id+'"'+(c.ap&&c.ap>Date.now()?' class="on"':'')+'>'+egg(c)+'<b style="color:'+L.BAC[L.bacOf(c.mau)]+'">'+pct(c.mau)+'</b><small>'+(c.ap?c.ap>Date.now()?'<span data-end="'+c.ap+'">'+clock(c.ap-Date.now())+'</span>':'Nở được':'Đời '+c.doi)+'</small></button>').join('')+'</div>'+
    (v.trung.length?'<p>Chạm trứng để đưa vào ổ. Ấp cùng lúc '+L.LO+' trứng.</p>':'<p>Chưa có trứng.</p>')]
  },
  phoi(){
   const f=v.phoi
   if(f)return ['Đang kết trứng','<div class="tvDoi">'+[f.a,f.b].map(id=>T.get(id)).map(c=>'<div>'+face(c,'to')+'<b>'+ten(c)+'</b></div>').join('')+'</div>'+
    (f.end>Date.now()?'<p class="tvGio" data-end="'+f.end+'">'+clock(f.end-Date.now())+'</p>':btn('thu:nhan','Nhận trứng',true))]
   const cap=view.cap.map(id=>T.get(id)),[a,b]=cap,bad=cap.map(T.vuong)
   const o=(c,i)=>'<button data-r="thu:bo:'+i+'">'+(c?face(c,'to')+'<b>'+ten(c)+' '+pct(c.mau)+'</b>'+(bad[i]?'<small class="xau">'+bad[i]+'</small>':''):'<span class="tvTrong">＋</span><b>Chọn bên dưới</b>')+'</button>'
   let xem=''
   if(a&&b){
    const x=T.xem(a,b)
    xem='<div class="tvXem">'+x.dang.map(d=>'<div'+(d.quy?' class="quy"':'')+'>'+face(d)+'<b>'+Math.round(d.p)+'%</b></div>').join('')+'</div>'+quyChu(x)+
     '<p>'+ic(7)+Math.round(x.vuot*100)+'% con hơn cha mẹ, huyết mạch khoảng <b>'+Math.round(x.m+x.them[0])+' đến '+Math.round(x.m+x.them[1])+'%</b>'+(v.truot>2?' · Lần này chắc chắn':'')+'</p>'+
     '<p>'+x.tp.map((p,i)=>p>5?ic(8+i)+Math.round(p)+'%':'').join(' ')+'</p>'
   }
   const on=a&&b&&!bad[0]&&!bad[1]&&T.giu()<L.KHO&&v.an>=4
   return ['Phối giống','<div class="tvDoi">'+o(a,0)+o(b,1)+'</div>'+xem+btn('thu:phoi',ic(0)+'4 · Phối '+clock(T.nhanh()?10*L.MIN:L.PHOI),true).replace('<button','<button'+(on?'':' disabled'))+
    '<div class="tvLuoi">'+v.con.filter(c=>c.canh&&!view.cap.includes(c.id)).map(c=>'<button data-r="thu:chonCap:'+c.id+'"'+(T.vuong(c)?' class="mo"':'')+'>'+face(c)+'<b style="color:'+L.BAC[L.bacOf(c.mau)]+'">'+pct(c.mau)+'</b>'+(T.vuong(c)?'<small>'+T.vuong(c)+'</small>':he(c))+'</button>').join('')+'</div>']
  },
  // Hồ sơ một con: đường lớn, huyết mạch, thiên phú, chiêu, rồi mọi việc làm được với nó.
  ho(){
   const c=chon()
   if(!c)return ['','']
   const l=L.cua(c),dk=T.dieuKien(c),out=[nutAn(c)]
   if(c.canh)out.push(nut('rut',7,'Rút tinh huyết',false,!T.rutDuoc(c)),nut('cha',3,'Phối',view.cap.includes(c.id),!!T.vuong(c)))
   else out.push(nut('tiem',4,'Tiêm '+c.tiem+'/3',false,!v.ong.length||c.tiem>2||c.mau>=L.HET),nut('mo:gen',6,'Ghép gen',false,!v.gen.some(Boolean)))
   if(c.mau<L.HET)out.push(nut('duong',11,'Bồi huyết '+c.duong+'/5',false,c.duong>4))
   out.push(nut('nghi',15,c.khu<0?'Ra sân':'Chuyển chỗ'))
   return [ten(c)+(v.khe===c.id?' · đang ra trận':''),
    '<div class="tvDuong">'+L.canh.map((n,i)=>'<div class="'+(i===c.canh?'nay':i<c.canh?'qua':'mo')+'">'+face({...c,canh:i},'c'+i,i>c.canh)+'<small>'+n+'</small></div>').join('')+'</div>'+thanh(c)+
    '<div class="tvTin"><div>'+he(c)+' Đời '+c.doi+(c.canh?' · Sát thương bằng <b>'+Math.round(T.suc(c).phan*100)+'%</b> của bạn':'')+'</div>'+mau(c)+
    '<div>'+ic(8+c.tp)+'<b>'+L.tp[c.tp][0]+'</b> · '+L.tp[c.tp][1]+'</div><div>'+ic(10)+'<b>'+l.chieu+'</b> · '+l.text+'</div><div>'+ic(9)+'<b>'+l.ho.ten+'</b> · '+l.ho.text+(L.raTu(c)>1?'. Đứng trước đỡ đòn':'')+'</div></div>'+
    '<div class="tvLam">'+nutTran(c)+'</div>'+
    (dk?'<div class="tvCan"><b>Lên '+L.canh[c.canh+1]+'</b>'+dk.map(d=>'<span class="'+(d[0]?'du':'')+'">'+(d[0]?'✓ ':'')+d[1]+'</span>').join('')+(T.canLen(c)?btn('thu:len','Lên cảnh',true):'')+'</div>':'')+
    '<div class="tvLam luoi">'+out.join('')+'</div>']
  },
  // Chọn con ra trận. Con non hiện mờ kèm số phần ăn còn thiếu.
  tran(){
   const list=v.con.slice().sort((a,b)=>L.raDuoc(b)-L.raDuoc(a)||T.suc(b).phan-T.suc(a).phan)
   return ['Chọn thú ra trận','<p>Một con theo bạn đánh trong mọi trận. Phần trăm là sát thương so với bạn.</p><div class="tvLuoi">'+list.map(c=>{const vi=viSao(c);return '<button data-r="thu:raTran:'+c.id+'" class="'+(v.khe===c.id?'on':vi?'mo':'')+'">'+face(c)+(vi?'<b>Chưa được</b><small>'+vi+'</small>':'<b class="suc">'+Math.round(T.suc(c).phan*100)+'%</b><small>'+(v.khe===c.id?'Thu về':'Ra trận')+'</small>')+'</button>'}).join('')+'</div>'+(list.length?'':'<p>Chưa có linh thú.</p>')]
  },
  dan(){
   return ['Cả đàn '+v.con.length+'/'+L.NHA,'<div class="tvLuoi">'+v.con.slice().sort((a,b)=>b.mau-a.mau).map(c=>'<button data-r="thu:toi:'+c.id+'"'+(c.id===view.chon?' class="on"':'')+'>'+face(c)+'<b style="color:'+L.BAC[L.bacOf(c.mau)]+'">'+pct(c.mau)+'</b><small>'+(v.khe===c.id?'Ra trận':c.khu<0?'Nghỉ':L.canh[c.canh])+'</small></button>').join('')+'</div>'+(v.con.length?'':'<p>Chưa có linh thú.</p>')]
  },
  luc(){
   return ['Linh thú lục','<div class="tvLuc">'+L.loai.map((l,i)=>L.he.map((_,h)=>{const m=v.luc[i*5+h];return '<div'+(m?'':' class="mo"')+'>'+face({loai:i,he:h},'',!m)+'<b'+(m?' style="color:'+L.BAC[L.bacOf(m)]+'"':'')+'>'+(m?pct(m):'?')+'</b></div>'}).join('')).join('')+'</div>'+
    '<div class="tvQuy">'+L.quy.map((q,i)=>{const m=v.quy[i];return '<div'+(m?'':' class="mo"')+'>'+face({loai:q.loai,he:q.he,quy:1},'to',!m)+'<b>'+q.name+(m?' '+pct(m):'')+'</b><small>'+(m?q.text:L.loai[q.lai[0]].name+' × '+L.loai[q.lai[1]].name+', con hệ '+L.he[q.he])+'</small></div>'}).join('')+'</div>']
  },
  gen(){
   const c=chon()
   return ['Ghép gen',c?'<p>Đổi thiên phú của '+ten(c)+' non. Gen lấy từ linh thú đã thả về rừng.</p><div class="tvGen">'+L.tp.map(([n,m],i)=>btn('thu:ghep:'+i,ic(8+i)+'<b>'+n+' ×'+v.gen[i]+'</b><small>'+m+'</small>',c.tp===i).replace('<button','<button'+(!v.gen[i]||c.tp===i?' disabled':''))).join('')+'</div>':'']
  },
  thuc(){
   const [a,b,d,out]=L.TRON,n=T.mon(),x=env.stock()
   const o=(icon,have,need,name)=>'<div class="'+(have>=need?'':'thieu')+'">'+icon+'<b>'+have+'/'+need+'</b><small>'+name+'</small></div>'
   return ['Linh thực ×'+v.an,'<div class="tvTron">'+o(ic(1),v.coc,a,'Linh Cốc')+o(env.itemIcon('road',2),x.herb,b,'Thảo vụn')+o(env.itemIcon('herb',0),x.any,d,'Linh thảo')+'</div>'+
    '<div class="tvMua">'+btn('thu:tron:1','Nấu '+out,n>0).replace('<button','<button'+(n?'':' disabled'))+btn('thu:tron:99','Nấu hết · '+n*out).replace('<button','<button'+(n>1?'':' disabled'))+btn('thu:ruong','Gieo Linh Cốc')+'</div><p>Gieo Linh Cốc ở linh điền bằng hạt nào cũng được, 30 phút thu 4.</p>']
  },
  tha(){
   const c=chon()
   return ['Thả về rừng',c?'<div class="tvDoi"><div>'+face(c,'to')+'<b>'+ten(c)+'</b></div></div><p>'+ten(c)+' sẽ đi hẳn. Bạn nhận 1 gen '+L.tp[c.tp][0]+' và '+(1+T.cho(c))+' linh thực.</p><div class="tvMua">'+btn('thu:dong','Giữ lại',true)+btn('thu:dithat','Thả về rừng')+'</div>':'']
  }
 }
 function tamHtml(){
  const f=tam[view.tam]
  if(!f)return ''
  const [name,html]=f()
  return '<section class="tvTam"><h3>'+name+btn('thu:dong','×').replace('<button','<button aria-label="Đóng tấm"')+'</h3><div>'+html+'</div></section>'
 }
 // Vẽ lại phần chữ, giữ nguyên khung sân đang chạy.
 function draw(node){
  panel=node
  if(T.start()){save();view.khu=L.loai[v.trung[0].loai].khu;note('Hai trứng linh thú và 12 linh thực đang chờ bạn')}
  if(!node.querySelector('.tvSan')){
   node.innerHTML='<div class="tvDau"></div><div class="tvSan"><canvas aria-label="Sân linh thú"></canvas><div class="tvNoi"></div><div class="tvDuoi"></div><div class="tvDe"></div></div>'
   canvas=node.querySelector('.tvSan canvas');gan(canvas)
  }
  const keep=node.querySelector('.tvTam>div')?.scrollTop||0
  node.querySelector('.tvDau').innerHTML=dau()
  node.querySelector('.tvDe').innerHTML=tamHtml()
  node.querySelector('.tvNoi').innerHTML=bong()
  node.querySelector('.tvDuoi').innerHTML=nhac()
  datBong()
  const now=node.querySelector('.tvTam>div');if(now)now.scrollTop=keep
  veLai=true
 }
 // Bóng nút bám theo đầu con đang chọn; sát mép trên thì lật xuống dưới chân. Đang nhấc thì ẩn.
 function datBong(){
  const b=panel?.querySelector('.tvBong'),c=chon()
  if(!b||!c)return
  const a=cua(c),z=lon(c,a.y),g=choi.lech(a,nhip),[x,y0]=cho(a.x,a.y),y=y0+g.dy,w=b.offsetWidth,h=b.offsetHeight
  b.style.visibility=a.viec==='nhac'||size[0]<2?'hidden':''
  const trai=Math.max(6,Math.min(size[0]-w-6,x+g.dx-w/2)),tren=y-z*.74-h-10,lat=tren<112
  b.style.transform='translate('+Math.round(trai)+'px,'+Math.round(lat?Math.min(size[1]-h-6,y+22):tren)+'px)'
  b.style.setProperty('--mui',Math.max(16,Math.min(w-16,x+g.dx-trai))+'px');b.classList.toggle('lat',lat)
 }
 function veMat(){
  let left=false
  for(const node of panel.querySelectorAll('canvas[data-mat]')){
   if(node._xong)continue
   const [a,h,canh,bong,quy]=node.dataset.mat.split(',')
   node._xong=a==='t'?hinh.mat(node,{he:+h},false,'thu-trung',2,1):a==='q'?hinh.mat(node,{he:+h},false,'thu-quy',4,0):hinh.mat(node,{loai:+a,he:+h,canh:+canh,quy:+quy},bong==='1')
   left||=!node._xong
  }
  veLai=left
 }

 // Sân.
 const san=()=>T.o(view.khu)
 const cho=(x,y)=>[x*size[0],(DAT[0]+(DAT[1]-DAT[0])*y)*size[1]]
 const nguoc=(px,py)=>[Math.max(.09,Math.min(.91,px/size[0])),Math.max(.12,Math.min(1,(py/size[1]-DAT[0])/(DAT[1]-DAT[0])))]
 // Cỡ thân lớn dần: con non lớn theo từng phần ăn, con đã lớn nhích thêm theo tầng, sang cảnh mới thì nhảy hẳn.
 const lon=(c,y)=>size[0]*(c.canh?[0,.3,.36,.42,.45][c.canh]+.004*Math.min(6,c.tang):.19+.09*tien(c))*(.82+.2*y)
 function cua(c){
  let a=con.get(c.id)
  if(!a||a.khu!==c.khu){a={khu:c.khu,x:.2+Math.random()*.6,y:.25+Math.random()*.65,viec:'dung',tu:nhip,den:nhip+Math.random()*2,trai:Math.random()<.5};con.set(c.id,a)}
  return a
 }
 const lam=(a,viec,giay)=>{a.viec=viec;a.tu=nhip;a.den=nhip+giay}
 function toi(a,x,y,nhanh=1){a.tx=x;a.ty=y;a.nhanh=nhanh;lam(a,'di',20)}
 const dem=()=>{const h=new Date().getHours();return h>=22||h<6}
 function nghi(c,a){
  a.mon=null;a.ban=null;choi.bo(a)
  if(c.id===view.chon)return lam(a,'dung',2)               // đang được chọn thì đứng yên cho dễ bấm
  if(Math.random()<(dem()?.35:.5)&&choi.vao(c,a,view.khu))return
  const r=Math.random(),banBe=san().filter(b=>b!==c&&!cua(b).kich&&['dung','ngu'].includes(cua(b).viec))
  if(r<(dem()?.45:.14))return lam(a,'ngu',6+Math.random()*7)
  if(r<.24&&c.q)return lam(a,'an',2.6)
  if(r<.42&&banBe.length){const b=banBe[Math.floor(Math.random()*banBe.length)],o=cua(b);a.ban=b.id;return toi(a,Math.max(.1,Math.min(.9,o.x+(a.x<o.x?-.2:.2))),o.y,1.25)}
  if(r<.8)return toi(a,.12+Math.random()*.76,.2+Math.random()*.78,.8+Math.random()*.4)
  lam(a,'dung',1.5+Math.random()*3)
 }
 function buoc(dt){
  const list=san()
  choi.buoc(dt,nhip,list)
  for(const f of foods)if(!f.ai){
   const near=list.filter(c=>T.chua(c)-foods.filter(o=>o.ai===c.id).length>0&&!cua(c).mon&&!['nhac','roi'].includes(cua(c).viec)).sort((a,b)=>Math.hypot(cua(a).x-f.x,cua(a).y-f.y)-Math.hypot(cua(b).x-f.x,cua(b).y-f.y))[0]
   if(near){f.ai=near.id;f.an=false;const a=cua(near);choi.bo(a);a.mon=f;a.ban=null;a.trai=f.x<a.x;lam(a,'mung',.72);keu(near,'mung','',{to:.8})}
  }
  for(const c of list){
   const a=cua(c)
   if(a.viec==='nhac')continue
   choi.di(a,nhip)
   if(a.viec==='di'){
    const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy*.6),v0=.17*a.nhanh*dt
    if(d<=v0){
     a.x=a.tx;a.y=a.ty
     if(a.mon){a.trai=a.mon.x<a.x;a.mon.an=true;lam(a,'an',2.2);keu(c,'an')}
     else if(a.ban&&T.get(a.ban)&&con.get(a.ban)?.viec!=='nhac'){const b=con.get(a.ban);a.trai=b.x<a.x;b.trai=!a.trai;lam(a,'mung',1.5);keu(c,'mung','',{to:.45});if(['dung','ngu'].includes(b.viec))lam(b,'mung',1.5);a.ban=null}
     else if(!a.kich||!choi.tiep(c,a))lam(a,'dung',1+Math.random()*3)
    }else{a.x+=dx/d*v0;a.y+=dy/d*v0;if(Math.abs(dx)>.01)a.trai=dx<0}
   }else if(nhip>=a.den){
    if(a.mon&&a.viec==='mung')toi(a,a.mon.x+(a.x<a.mon.x?-.1:.1),a.mon.y,2.6)
    else if(a.mon&&a.viec==='an'){
     foods=foods.filter(f=>f!==a.mon);a.mon=null
     if(T.feed(c.id,1)){save();bay.push({x:a.x,y:a.y,tu:nhip,chu:'+1',c});cue('pickup');draw(panel)}
     lam(a,'mung',1.1)
    }else if(a.mon)toi(a,a.mon.x+(a.x<a.mon.x?-.1:.1),a.mon.y,2.6)
    else if(!a.kich||!choi.tiep(c,a))nghi(c,a)
   }
  }
  // Cả sân chỉ một con ngáy mỗi lần, thưa và nhỏ.
  if(nhip>ngay){
   const ngu=list.filter(c=>cua(c).viec==='ngu');ngay=nhip+3.5+Math.random()*2.5
   if(ngu.length)keu(ngu[Math.floor(Math.random()*ngu.length)],'ngu')
  }
  if(keo?.nang&&nhip>keuNhac){keuNhac=nhip+2.4+Math.random();keu(keo.p,'nhac','',{to:.75})}
  for(const f of foods)if(f.ai&&!list.some(c=>c.id===f.ai)){f.ai=0;f.an=false}
 }
 const NHIP={dung:6,di:11,an:8,ngu:4,nhac:9,vuot:6,mung:11}
 // Nền thu sẵn về đúng cỡ màn một lần, khỏi co ảnh lớn mỗi khung.
 let nenSan=null,nenKhoa=''
 function nen(bg,W,H){
  const key=bg.src+W+'x'+H
  if(key===nenKhoa)return nenSan
  nenSan??=document.createElement('canvas');nenSan.width=W;nenSan.height=H;nenKhoa=key
  const z=Math.max(W/bg.naturalWidth,H/bg.naturalHeight),bw=bg.naturalWidth*z,bh=bg.naturalHeight*z
  nenSan.getContext('2d').drawImage(bg,(W-bw)/2,(H-bh)*.6,bw,bh)
  return nenSan
 }
 function ve(){
  const k=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(canvas.width!==Math.round(w*k)||canvas.height!==Math.round(h*k)){canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)}
  size=[w,h]
  const c=canvas.getContext('2d'),quiet=still()
  c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,w,h)
  const bg=hinh.img(['thu-nen-lam','thu-nen-tri'][view.khu])
  if(bg)c.drawImage(nen(bg,canvas.width,canvas.height),0,0,w,h)
  else{c.fillStyle='#e9e2c8';c.fillRect(0,0,w,h)}
  const now=Date.now(),chu=(s,x,y,on)=>{c.font='bold 12px Philosopher,Georgia,serif';c.textAlign='center';c.lineWidth=3.5;c.strokeStyle='#fffaeb';c.strokeText(s,x,y);c.fillStyle=on?'#b23a22':'#352a1d';c.fillText(s,x,y)}
  // Hai ổ ấp và tổ phối.
  const o=w*.235
  MOC.forEach(([mx,my],i)=>{
   const [x,y]=cho(mx,my),e=i<2?T.lo()[i]:v.phoi&&{...v.phoi.trung,ap:v.phoi.end},left=e?e.ap-now:0
   const sap=e&&left<15000,f=!e?0:left<=0||sap?2+Math.floor(quiet?0:nhip*8%6):1
   if(no?.o===i){
    const u=Math.floor((nhip-no.tu)/.11)
    if(u<8)hinh.cell(c,'thu-trung',8,u,1,x,y-o*.3,o,no.he)
    else no=null
   }else if(e?.quy){hinh.cell(c,'thu-trung',8,0,2,x,y-o*.3,o);hinh.cell(c,'thu-quy',8,quiet?0:Math.floor(nhip*8%8),4,x,y-o*.36,o*.95,e.he)}
   else hinh.cell(c,'thu-trung',8,f,2,x,y-o*.3,o,e?.he)
   if(e)chu(left>0?clock(left):i<2?'Nở!':'Nhận!',x,y+13,left<=0)
   else if(i===2)chu('Tổ phối',x,y+13)
   else chu(v.trung.some(c=>!c.ap)?'Ấp trứng':'Trứng',x,y+13)
  })
  const list=san().map(p=>({p,a:cua(p)})),items=[
   ...foods.filter(f=>!f.an).map(f=>({y:f.y-.01,ve(){const [x,y]=cho(f.x,f.y),z=w*.1;if(!hinh.cell(c,'icon-thu',4,0,0,x,y-z*.35,z)){c.fillStyle='#8a6a3a';c.beginPath();c.ellipse(x,y-6,11,6,0,0,7);c.fill()}}})),
   ...list.filter(({a})=>a.viec!=='nhac').map(({p,a})=>({y:p.id===view.chon?3:a.y+choi.lech(a,nhip).lop,ve:()=>veCon(c,p,a,quiet)})),...choi.ve(c,view.khu)]
  for(const i of items.sort((a,b)=>a.y-b.y))i.ve()
  for(const {p,a} of list)if(a.viec==='nhac')veCon(c,p,a,quiet)
  const mang=choi.vat(view.khu,'mang');if(mang)chu('Cho ăn',...(([x,y])=>[x,y+12])(cho(mang.x,mang.y)))
  if(keo?.nang){const i=trenO(keo.px,keo.py);if(i===2){const [x,y]=cho(...MOC[2]);c.strokeStyle='#b23a22';c.lineWidth=2;c.beginPath();c.ellipse(x,y-o*.12,o*.5,o*.26,0,0,7);c.stroke()}}
  bay=bay.filter(b=>nhip-b.tu<1.1)
  for(const b of bay){const [x,y]=cho(b.x,b.y),u=(nhip-b.tu)/1.1;c.globalAlpha=1-u*u;chu(b.chu,x,y-lon(b.c,b.y)*.72-22*u,b.do);c.globalAlpha=1}
  if(phep){
   const n=phep.cols*phep.rows,u=Math.min(n-(phep.giu?1:0),Math.floor((nhip-phep.tu)/phep.nhip))
   if(u>=n||phep.giu&&nhip-phep.tu>n*phep.nhip+phep.giu)phep=null
   else{const [x,y]=phep.con?(a=>[cho(a.x,a.y)[0],cho(a.x,a.y)[1]-w*.1])(cua(phep.con)):[w/2,h*.55];hinh.cell(c,phep.file,phep.cols,u%phep.cols,(phep.hang||0)+Math.floor(u/phep.cols),x,y,w*phep.to,phep.he)}
  }
 }
 function veCon(c,p,a,quiet){
  const z=lon(p,a.y);let [x,y]=cho(a.x,a.y),u=nhip-a.tu
  if(a.viec==='nhac'){
   // Gáy ở (128, 64) của ô, đúng chỗ ngón tay.
   x=keo.px;y=keo.py+z*144/256
   hinh.draw(c,p,'nhac',quiet?0:nhip*NHIP.nhac%8,x,y,z,a.trai);return
  }
  const g=choi.lech(a,nhip)
  if(g.an)return
  x+=g.dx;y+=g.dy
  if(a.viec==='roi'){y=a.cao==null?y:y-(1-Math.min(1,u/.2)**2)*a.cao}
  if(!g.cao){c.fillStyle='#2f35281f';c.beginPath();c.ellipse(x,cho(a.x,a.y)[1],z*.25,z*.055,0,0,7);c.fill()}
  if(p.id===view.chon){c.strokeStyle='#b23a2299';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y,z*.3,z*.075,0,0,7);c.stroke()}
  const f=a.viec==='roi'?u/.1:quiet?0:nhip*NHIP[a.viec]*(a.viec==='di'?a.nhanh**.5:1)%8
  hinh.draw(c,p,a.viec,f,x,y,z,a.trai)
  if(v.khe===p.id)hinh.cell(c,'icon-thu',4,2,2,x+z*.28,y-z*.62,z*.22)
  // Con non có thanh lớn chia theo từng phần ăn.
  if(!p.canh&&p.id!==view.chon){
   const w=Math.max(40,z*.56),o=w/L.LON,yy=y+7,t=tien(p)*L.LON
   c.fillStyle='#fffaeb';c.fillRect(x-w/2-1.5,yy-1.5,w+3,8)
   for(let i=0;i<L.LON;i++){c.fillStyle='#d3c39b';c.fillRect(x-w/2+i*o+.5,yy,o-1,5);c.fillStyle='#5d8a45';c.fillRect(x-w/2+i*o+.5,yy,(o-1)*Math.max(0,Math.min(1,t-i)),5)}
  }
 }

 // Ngón tay.
 const trung=(px,py)=>san().map(p=>({p,a:cua(p)})).sort((a,b)=>b.a.y-a.a.y).find(({p,a})=>{const [x,y]=cho(a.x,a.y),z=lon(p,a.y);return Math.abs(px-x)<z*.36&&py<y+z*.08&&py>y-z*.74})
 const trenO=(px,py)=>MOC.findIndex(([mx,my])=>{const [x,y]=cho(mx,my),o=size[0]*.12;return Math.abs(px-x)<o&&Math.abs(py-y+o*.5)<o*1.05})
 function gan(node){
  const at=e=>{const r=node.getBoundingClientRect();return [(e.clientX-r.left)*size[0]/r.width,(e.clientY-r.top)*size[1]/r.height]}
  const nang=()=>{
   const a=cua(keo.p);keo.nang=true
   if(a.mon){a.mon.ai=0;a.mon.an=false;a.mon=null}
   a.ban=null;choi.bo(a);lam(a,'nhac',1e9);keuNhac=nhip+2.6;keu(keo.p,'nhac','paw')
  }
  node.addEventListener('pointerdown',e=>{
   e.stopPropagation();e.preventDefault?.()
   if(keo)return
   const [px,py]=at(e),m=view.tha?null:trung(px,py)
   keo={id:e.pointerId,px,py,x0:px,y0:py,tu:nhip,p:m?.p||null,nang:false}
   node.setPointerCapture?.(e.pointerId)
  })
  node.addEventListener('pointermove',e=>{
   if(keo?.id!==e.pointerId)return
   ;[keo.px,keo.py]=at(e)
   if(keo.p&&!keo.nang&&Math.hypot(keo.px-keo.x0,keo.py-keo.y0)>9)nang()
  })
  const het=e=>{
   if(keo?.id!==e.pointerId)return
   const k=keo;keo=null
   if(k.nang)return thaRoi(k)
   if(e.type==='pointerup')cham(k)
  }
  node.addEventListener('pointerup',het);node.addEventListener('pointercancel',het);node.addEventListener('lostpointercapture',het)
  gan.giu=()=>{if(keo?.p&&!keo.nang&&nhip-keo.tu>.22)nang()}
 }
 function thaRoi(k){
  if(!T.get(k.p.id))return
  const a=cua(k.p),z=lon(k.p,.6)
  if(trenO(k.px,k.py)===2&&chonCap(k.p.id)){a.x=.68;a.y=.18;a.cao=30;lam(a,'roi',.8);keu(k.p,'roi','',{cho:.16});return}
  const chan=k.py+z*144/256,mon=choi.tren(k.px,k.py+z*.3,view.khu)
  view.chon=k.p.id
  // Thả trúng món đồ thì chơi luôn món đó.
  if(mon){[a.x,a.y]=nguoc(k.px,Math.max(chan,cho(0,mon.y)[1]));if(choi.vao(k.p,a,view.khu,mon)){keu(k.p,'mung');return draw(panel)}}
  ;[a.x,a.y]=nguoc(k.px,chan)
  a.cao=Math.max(26,cho(a.x,a.y)[1]-chan);lam(a,'roi',.8);keu(k.p,'roi','impact',{cho:.16})
  draw(panel)
 }
 function cham(k){
  const i=trenO(k.px,k.py)
  if(view.tha)return thaAn(k.px,k.py)
  if(k.p){
   const a=cua(k.p)
   view.chon=k.p.id
   if(!a.mon){choi.bo(a);lam(a,'vuot',8/6);a.ban=null}
   if(T.vuotVe(k.p.id)){bay.push({x:a.x,y:a.y,tu:nhip,chu:'Vui quá!',c:k.p,do:true});note(ten(k.p)+' đang vui · Cơ hội bạo huyết ×2')}
   else if(!k.p.canh&&k.p.vui<3)bay.push({x:a.x,y:a.y,tu:nhip,chu:k.p.vui+'/3',c:k.p})
   save();keu(k.p,'vuot','paw');return draw(panel)
  }
  if(i>=0&&i<2){
   const e=T.lo()[i]
   if(!e){view.tam='trung';return draw(panel)}
   if(e.ap<=Date.now())return choNo(e.id)
   view.tam='trung';return draw(panel)
  }
  if(i===2){if(v.phoi&&v.phoi.end<=Date.now())return act('nhan');view.tam='phoi';return draw(panel)}
  if(choi.trung(k.px,k.py,view.khu,'mang'))return act('tha')
  const da=choi.cham(k.px,k.py)
  // Chạm bóng thì bóng văng, chạm đất thì con gần nhất đang rảnh chạy tới xem.
  const [x,y]=nguoc(k.px,k.py),c=san().filter(p=>['dung','ngu','di'].includes(cua(p).viec)&&!cua(p).mon).sort((a,b)=>Math.hypot(cua(a).x-x,cua(a).y-y)-Math.hypot(cua(b).x-x,cua(b).y-y))[0]
  if(c){const a=cua(c);choi.bo(a);a.ban=null;if(da)lam(a,'mung',.4),a.kich=[{bong:true}];else toi(a,x,y,1.9)}
  if(view.chon){view.chon=0;draw(panel)}
 }
 function thaAn(px,py){
  if(v.an-foods.length<=0)return note('Hết linh thực · Nấu thêm bằng Linh Cốc')
  const room=san().reduce((n,c)=>n+T.chua(c),0)-foods.length
  if(!san().length)return note('Khu này chưa có linh thú')
  if(room<=0)return note('Cả khu no rồi')
  const [x,y]=nguoc(px,py)
  foods.push({x,y,ai:0});cue('loot');draw(panel)
 }
 function choNo(id){
  const o=T.lo().findIndex(c=>c.id===id),he=T.egg(id)?.he,c=T.no(id)
  if(!c)return note(v.con.length>=L.NHA?'Đàn đã đủ '+L.NHA+' con · Thả bớt về rừng':'Trứng chưa nở')
  no={o,he,tu:nhip}
  if(c.khu>=0){view.khu=c.khu;foods=[];con.set(c.id,{khu:c.khu,x:MOC[o]?.[0]??.5,y:.2,viec:'mung',tu:nhip,den:nhip+2,trai:false})}
  view.chon=c.id;view.tam='';cue('chest');keu(c,'mung','',{cho:.55});note(ten(c)+' hệ '+L.he[c.he]+' chào đời · Huyết mạch '+pct(c.mau));save();draw(panel)
 }
 function chonCap(id){
  const c=T.get(id),why=T.vuong(c)
  if(v.phoi){note('Tổ phối đang bận');return false}
  if(why){note(why);return false}
  const cap=view.cap.map(i=>T.get(i)?i:0)
  if(cap.includes(id))return true
  cap[cap[0]?1:0]=id;view.cap=cap
  if(cap[0]&&cap[1])view.tam='phoi';else note(ten(c)+' đã vào tổ · Đưa thêm một con nữa')
  cue('paw');draw(panel);return true
 }
 function act(cmd,arg){
  const c=chon(),n=+arg
  switch(cmd){
   case 'mo':view.tam=view.tam===arg?'':arg;view.tha=false;break
   case 'dong':view.tam='';break
   case 'khu':view.khu=1-view.khu;view.chon=0;view.tam='';foods=[];con.clear();choi.reset();break
   case 'tha':view.tha=!view.tha;view.tam='';view.chon=0;if(view.tha&&!v.an){view.tha=false;view.tam='thuc'}break
   case 'mua':{const got=T.buy(n);note(got?'Thêm '+got+' trứng':T.giu()>=L.KHO?'Kho trứng đã đầy':'Cần '+env.fmt(L.GIA)+' linh thạch');if(got)cue('qua1');break}
   case 'ap':{const e=T.egg(n);if(!e)break;if(e.ap&&e.ap<=Date.now())return choNo(n);if(!T.ap(n))note(e.ap?'Trứng đang ấp':'Hai ổ ấp đều bận');else{cue('loot');if(T.lo().length>=L.LO||!v.trung.some(x=>!x.ap))view.tam=''}break}
   case 'toi':{const p=T.get(n);if(!p)break;view.chon=n;view.tam=p.khu<0?'ho':'';view.tha=false;if(p.khu>=0)choi.bo(cua(p)),lam(cua(p),'dung',2);if(p.khu>=0&&p.khu!==view.khu){view.khu=p.khu;foods=[]}break}
   case 'an':{if(!c)break;const f=T.feed(c.id,Math.min(T.chua(c),6));note(f?ten(c)+' nhận '+f+' phần linh thực':c.khu<0?'Ra sân rồi mới ăn được':v.an?'Đã no':'Hết linh thực');if(f&&c.khu===view.khu){lam(cua(c),'an',2.6);keu(c,'an')}break}
   case 'raTran':view.chon=n;return act('khe')
   case 'khe':if(c&&!L.raDuoc(c)){note(L.raTu(c)>1?ten(c)+' đứng trước đỡ đòn nên phải tới '+L.canh[L.raTu(c)]+' mới ra trận':'Còn '+conLai(c)+' phần ăn nữa '+ten(c)+' mới lớn, lớn rồi mới ra trận được');break}if(c&&T.banPhoi(c.id)){note('Đang phối giống, xong mới ra trận được');break}if(c&&T.khe(c.id)){note(v.khe?ten(c)+' theo bạn ra trận':ten(c)+' về vườn');cue('assemble');env.drawn?.();view.tam=''}break
   case 'rut':if(c&&T.rut(c.id)){note('+1 ống tinh huyết '+pct(c.mau));cue('loot')}break
   case 'tiem':{const r=c&&T.tiem(c.id);if(r){phep=r.bung?{file:'thu-bao-huyet',cols:8,rows:4,nhip:.045,to:.8,con:c,tu:nhip}:null;bay.push({x:cua(c).x,y:cua(c).y,tu:nhip,chu:'+'+pct(r.them),c,do:true});if(!cua(c).mon)lam(cua(c),'mung',1.8);cue(r.bung?'rise':'loot');keu(c,'mung','',{cho:.2});note(r.bung?'BẠO HUYẾT! Huyết mạch +'+pct(r.them):'Huyết mạch +'+pct(r.them))}break}
   case 'duong':{const r=c&&T.duong(c.id);if(r){note('Huyết mạch +'+pct(r));cue('loot')}else note('Cần 1 linh thảo từ 50 năm');break}
   case 'len':if(c&&T.len(c.id)){note(ten(c)+' đã lên '+L.canh[c.canh]);cue('rise');if(hinh.than(c))phep={file:'thu-'+hinh.than(c),cols:8,rows:1,hang:4,he:c.he,nhip:.17,to:1,giu:1.4,tu:nhip};else if(slots?.has('thu-quy'))phep={file:'thu-quy',cols:8,rows:1,hang:3,he:c.he,nhip:.11,to:.7,con:c,tu:nhip};choi.bo(cua(c));lam(cua(c),'mung',2);keu(c,'mung','',{cho:.4})}else if(c&&T.dieuKien(c))note('Còn thiếu: '+T.dieuKien(c).filter(d=>!d[0]).map(d=>d[1]).join(', '));break
   case 'ghep':if(c&&T.ghep(c.id,n)){view.tam='';note('Thiên phú mới: '+L.tp[n][0]);cue('assemble')}break
   case 'nghi':if(c){const to=c.khu<0?[L.loai[c.loai].khu,1-L.loai[c.loai].khu].find(k=>T.o(k).length<L.CHO):-1;if(to==null)note('Cả hai khu đã đủ chỗ');else if(c.khu>=0&&v.con.length)view.tam='roi';if(to>=0&&T.doi(c.id,to)){view.khu=to;foods=[]}}break
   case 'chuyen':if(c&&T.doi(c.id,n)){if(n>=0)view.khu=n;view.tam='';foods=[]}else note('Khu đã đủ chỗ');break
   case 'dithat':if(c){const name=ten(c);if(T.tha(c.id)){view.chon=0;view.tam='';note(name+' đã về rừng');view.cap=view.cap.map(i=>T.get(i)?i:0)}else note('Con này đang bận')}break
   case 'cha':if(c){if(view.cap.includes(c.id)){view.cap=view.cap.map(i=>i===c.id?0:i)}else return chonCap(c.id)}break
   case 'chonCap':return chonCap(n)
   case 'bo':view.cap[n]=0;break
   case 'phoi':if(T.phoi(...view.cap)){view.cap=[0,0];view.tam='';phep={file:'thu-phoi',cols:4,rows:4,nhip:.1,to:.9,tu:nhip};cue('summon')}break
   case 'nhan':{const e=T.nhan();if(e){view.tam='';phep={file:'thu-phoi',cols:4,rows:4,nhip:.07,to:.7,tu:nhip};note((e.quy?'TRỨNG QUÝ! '+ten(e)+' · ':'Trứng đời '+e.doi+' · ')+'Huyết mạch '+pct(e.mau));cue(e.quy?'qua3':'qua2')}break}
   case 'tron':{const g=T.tron(n);if(g){note('+'+g+' linh thực');cue('brew')}break}
   case 'ruong':return env.garden()
  }
  save();draw(panel)
 }
 tam.roi=()=>{
  const c=chon(),k=c?1-Math.max(0,c.khu):0
  return [c?ten(c):'',c?'<div class="tvMua">'+btn('thu:chuyen:'+k,'Sang '+L.khu[k]+(T.o(k).length>=L.CHO?' · đủ chỗ':''),L.loai[c.loai].khu===k)+btn('thu:chuyen:-1','Nghỉ trong chuồng')+btn('thu:mo:tha','Thả về rừng')+'</div><p>Ở đúng '+L.khu[L.loai[c.loai].khu]+' thì '+ten(c)+' ăn nhanh hơn 20%.</p>':'']
 }
 // Gọi mỗi khung khi màn đang mở.
 function frame(){
  if(!panel||!canvas?.isConnected)return
  const now=performance.now()/1000,dt=Math.min(.05,now-truoc);truoc=now;nhip=now
  gan.giu?.();buoc(dt);ve();datBong()
  if(veLai)veMat()
  if(Math.floor(now)!==frame.giay){
   frame.giay=Math.floor(now)
   for(const n of panel.querySelectorAll('[data-end]')){const left=+n.dataset.end-Date.now();n.textContent=clock(left);if(left<=0&&!n._het){n._het=true;draw(panel);break}}
   const c=chon(),n=panel.querySelector('[data-an]')
   if(n&&c){n.textContent=gio(c);panel.querySelector('[data-lon]').textContent=lonChu(c);panel.querySelector('[data-tien]').style.width=tien(c)*100+'%'}
  }
 }
 // Khi có con lớn lên hoặc lên tầng.
 function doi(list){for(const [c,k] of list){note(ten(c)+(k==='lon'?' đã lớn · Đạt Luyện Khí':' lên tầng '+c.tang));if(con.has(c.id)&&con.get(c.id).viec!=='nhac')lam(con.get(c.id),'mung',2)}if(panel?.isConnected&&!panel.hidden)draw(panel)}
 function mo(){if(typeof ThuKeu!=='undefined')ThuKeu.load();ngay=performance.now()/1000+2;foods=[];keo=null;view.tha=false;view.tam='';view.chon=0;truoc=performance.now()/1000;nhip=truoc;con.clear();choi.reset()}
 const art=()=>['thu-nen-lam','thu-nen-tri','thu-trung','son-trung','thu-phoi','thu-bao-huyet','icon-thu','linh-coc','thu-quy','son-quy',...choi.art(),...L.loai.flatMap(l=>['thu-','son-'].map(p=>p+l.id+'-nho')),...v.con.flatMap(hinh.files)].filter(n=>slots?.has(n)).map(slots.url)
 return {draw,act,frame,doi,mo,art,view}
}
