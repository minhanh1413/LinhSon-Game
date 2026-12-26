// Giao diện sự kiện: hàng biểu tượng cạnh avatar, năm trang, màn nhận quà, kỳ duyên, mưa linh thạch.
// Luật nằm ở js/su-kien.js. Lệnh bấm dạng sk:<lệnh>:<số> do js/road.js chuyển tới act.
const suKienXem=(P,s,env)=>{
 const S=SuKien,K=env.luat,v=K.data,{btn,note,cue,slots,itemIcon,root,fmt,still}=env
 const view={trang:'khai',ngay:-1,tab:0,chon:false}
 let html='',panel=null,canh=false
 // --- Hình -----------------------------------------------------------------
 // Một ô của tờ hình cols × rows. Ô của tờ chưa vẽ thì trả chuỗi rỗng để dùng hình thay.
 const cell=(name,cols,rows,i,cls='')=>slots?.has(name)?'<i aria-hidden="true" class="skO '+cls+'" style="background-image:url('+slots.url(name)+');background-size:'+cols*100+'% '+rows*100+'%;background-position:'+(cols>1?i%cols*100/(cols-1):0)+'% '+(rows>1?Math.floor(i/cols)*100/(rows-1):0)+'%"></i>':''
 const img=(name,cls='')=>slots?.has(name)?'<i aria-hidden="true" class="skO '+cls+'" style="background:url('+slots.url(name)+') center/contain no-repeat"></i>':''
 const ICON={khai:0,danh:1,nay:2,doi:3,mo:4,truy:5,duyen:6,hoi:7,kn:8,vu:9,hub:10,shop:11,gem:12,time:13,gift:14,best:15}
 const icon=id=>'<i class="hdIcon" aria-hidden="true" style="background-position:'+ICON[id]%4*100/3+'% '+Math.floor(ICON[id]/4)*100/3+'%"></i>'
 // Một dòng quà: [loại, số, tên, lượng, món] của SuKien.give.
 const gear=(x,i)=>'<span class="skDo">'+(env.apparel?.tile(x,i)||'')+'</span>'
 function face(q){
  const {kind,i,more}=q
  return kind==='lenh'?env.khoi.seal():kind==='part'?env.khoi.partIcon():kind==='nang'?img('linh-nang')||itemIcon('consumable',7):
   kind==='sach'?'<span style="--tone:'+BiTich.colors[i]+'">'+(cell('bia-sach',5,3,4)||itemIcon('road',4))+'</span>':
   kind==='do'?gear(more||{rank:Math.min(PersonalGear.max,s.level),lv:0},i):
   kind==='khoi'?env.khoi.icon(KhoiLoi.byId[i]):kind==='plan'?itemIcon('puppet-plan',8):
   kind==='trung'?'<span class="skTrung">'+cell('thu-trung',8,3,0)+cell('son-trung',8,3,0)+'</span>':
   kind==='thuc'?'<i aria-hidden="true" class="thuIcon" style="background-position:33.33% 0"></i>':kind==='chon'?icon('doi'):itemIcon(kind,i)
 }
 // Quà chưa nhận: đọc từ bảng luật, không cộng gì vào save.
 function mieu(g){
  const out=[],put=(kind,i,name,n)=>out.push({kind,i,name,n})
  if(g.chon)put('chon',0,'Chọn 1 trong 3 món quý',1)
  if(g.trung)put('trung',0,g.trung>1?'Trứng dạng quý':'Trứng huyết mạch cao',1)
  if(g.sach!=null)put('sach',g.sach,'Công pháp '+BiTich.ranks[g.sach],1)
  if(g.plan!=null)put('plan',g.plan,'Bản vẽ khôi lỗi '+KhoiLoi.tiers[g.plan],1)
  if(g.do)put('do',0,'Trang bị bậc cao nhất',g.do)
  if(g.ve)put('road',4,'Vé tham ngộ',g.ve)
  if(g.lenh)put('lenh',0,'Cơ Lệnh',g.lenh)
  if(g.nang)put('nang',0,'Linh nang',g.nang)
  if(g.vang)put('gold',0,'Linh thạch',Math.round(g.vang*S.unit(s)))
  if(g.inc)put('road',5,'Nhang',g.inc)
  if(g.ore)put('ore',g.ore[0],'Khoáng',g.ore[1])
  if(g.part)put('part',0,'Linh kiện',g.part)
  if(g.thuc)put('thuc',0,'Linh thực',g.thuc)
  if(g.paper)put('road',0,'Giấy phù',g.paper)
  if(g.cinnabar)put('material',5,'Chu sa',g.cinnabar)
  for(const [id,n] of g.hat||[])put('seed',id,'Hạt giống',n)
  for(const [id,n] of g.thao||[])put('herb',id,'Linh thảo',n)
  return out
 }
 const chip=q=>'<span class="skQ" title="'+q.name+'" aria-label="'+q.name+' '+q.n+'">'+face(q)+'<b>'+fmt(q.n)+'</b></span>'
 const qua=(g,max=3)=>'<span class="skQs">'+mieu(g).slice(0,max).map(chip).join('')+'</span>'
 const clock=ms=>{const n=Math.ceil(ms/1000);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
 const dai=ms=>{const h=Math.floor(ms/36e5);return h>=24?Math.floor(h/24)+' ngày '+h%24+' giờ':h?h+' giờ '+Math.floor(ms%36e5/6e4)+' phút':Math.max(1,Math.ceil(ms/6e4))+' phút'}
 const dot='<em class="skCham" aria-label="Có quà"></em>'

 // --- Hàng biểu tượng ---------------------------------------------------------
 const TEN={hub:'Tiên môn',kn:'Kỳ Nhân',khai:'Khai Sơn',danh:'Điểm danh',nay:'Nhật khóa',truy:'Truy nã',mo:'Linh Mạch',doi:'Quà đợi',hoi:'Kỳ hội'}
 const show=id=>!!K.show[id==='danh'?'nay':id]?.()
 const alert=id=>!!K.goi[id]?.()
 const entry=(id,label=TEN[id],on=alert(id))=>btn('sk:'+(id==='danh'?'diem':id),'<span class="skV">'+icon(id)+'</span><small>'+label+'</small>'+(on?dot:'')).replace('class="','class="sk-'+id+(on?' co ':' '))
 const order=['khai','danh','nay','truy','mo','kn','hoi','doi']
 function hang(){
  if(!show('hub'))return ''
  const c=show('doi')&&K.cho(),ready=order.some(id=>show(id)&&alert(id))
  const quick=show('nay')?entry('nay','Nhật khóa',alert('nay')||alert('danh')):show('khai')?entry('khai'):''
  return entry('hub','Tiên môn',ready)+(v.gon?'':quick+(show('kn')?entry('kn'):'')+(c?entry('doi',c.left?clock(c.left*1000):'Nhận'):'') )+
   btn('sk:gon','<b>'+(v.gon?'›':'‹')+'</b>').replace('<button','<button aria-label="'+(v.gon?'Mở':'Thu')+' hàng sự kiện"').replace('class="','class="skGon')
 }
 function hub(){
  const lock=['Tầng 3','Tầng 4','Tầng 4','Tầng 6','Tầng 5','Tầng 7',K.day()>=8?'Tầng 10':'Ngày 8','Tầng 2']
  return dau('Đại hội Tiên môn','','hdTop')+'<div class="hdMap">'+order.map((id,i)=>{
   const active=show(id),c=id==='doi'&&active&&K.cho()
   const hint=!active?(id==='khai'&&(s.path?.seen||0)>=3?'Đã kết thúc':lock[i]):id==='kn'?3-env.kn.current().used+'/3':id==='mo'?'×'+v.mo.cuoc:id==='truy'?K.conTruy()+'/5':id==='doi'?(c?c.left?clock(c.left*1000):'Nhận':'Đã nhận'):id==='hoi'?dai(K.lehoi().left):''
   const label='<span>'+TEN[id]+(hint?'<small>'+hint+'</small>':'')+(active&&alert(id)?dot:'')+'</span>'
   return active&&(id!=='doi'||c)?btn('sk:'+(id==='danh'?'diem':id),label):'<div class="hdLock">'+label+'</div>'
  }).join('')+'</div>'
 }
 // Kỳ duyên và mưa linh thạch nổi bên phải đường đi, chỉ khi đang chờ.
 let tai=null
 function gap(){
  if(!tai&&K.gap()&&slots?.has('ky-duyen')&&typeof Image!=='undefined'){tai=new Image();tai.src=slots.url('ky-duyen')}
  return (K.mua()&&!mua?btn('sk:vu','<span class="skV">'+icon('vu')+'</span><small>Linh Vũ</small>'+dot):'')+
   (K.gap()?btn('sk:gap','<span class="skV">'+icon('duyen')+'</span><small>Kỳ duyên</small>'+dot):'')
 }

 // Nền của ba trang, chỉ tải khi mở trang đó.
 const NEN={khai:'banner-khai-son',mo:'nen-linh-mach',truy:'nen-truy-na'}
 // --- Các trang ---------------------------------------------------------------
 const dau=(title,sub,cls='')=>'<header class="skDau '+cls+'"><div><h2>'+title+'</h2><p>'+sub+'</p></div>'+btn('close','×').replace('<button','<button aria-label="Đóng"')+'</header>'
 const nhan=(cmd,label='Nhận')=>btn(cmd,label,true)
 const thanh=(a,b)=>'<u><i style="width:'+Math.min(100,100*a/b)+'%"></i></u>'
 const GATE={kiem:5,do:3,van:4,dan:6,phu:7,boss:8,vuon:9,khoi:10,phap:11}
 function dong(t,cmd){
  const end=t.done?'<span class="skXong">✓</span>':t.shut?'<span class="skKhoa">'+(t.shut==='thu'?'Trúc Cơ':'Tầng '+GATE[t.shut])+'</span>':t.ready?nhan(cmd):t.cmd?btn(t.cmd,'Đi'):'<span class="skKhoa">Đang chờ</span>'
  return '<div class="skNv'+(t.done?' xong':t.ready?' duoc':'')+'">'+icon(({hunt:'kn',tab3:'nay',tab4:'hoi','sk:truy':'truy',garden:'duyen',tab7:'mo'})[t.cmd]||'gift')+'<div><b>'+t.text+'</b>'+thanh(t.have,t.need)+'<small>'+fmt(t.have)+' / '+fmt(t.need)+'</small></div>'+(t.gift?qua(t.gift,2):'<span class="skDiem">+'+t.diem+'</span>')+end+'</div>'
 }
 const hop=(c,cmd,label)=>'<div class="skHop'+(c.done?' xong':c.ready?' duoc':'')+'"><span class="skR">'+(cell('ruong-qua',4,2,c.done?7:0)||icon('doi'))+'</span><div><b>'+label+'</b>'+thanh(c.have,c.need)+'</div>'+qua(c.gift)+(c.done?'<span class="skXong">✓</span>':c.ready?nhan(cmd):'<span class="skKhoa">'+c.have+'/'+c.need+'</span>')+'</div>'
 const mocs=(list,have,cmd)=>'<div class="skMoc" style="--den:'+Math.min(100,100*list.filter(m=>have>=m.need).length/list.length)+'%">'+list.map(m=>'<button data-r="'+cmd+':'+m.i+'" class="'+(m.done?'xong':m.ready?'duoc':'')+'" aria-label="Mốc '+m.need+': '+mieu(m.gift).map(q=>q.name+' '+q.n).join(', ')+'">'+'<span class="hdChest"></span>'+(m.done?'<em>✓</em>':'')+'<small>'+m.need+'</small></button>').join('')+'</div>'
 function khai(){
  const today=K.day(),at=Math.min(S.days.length,today)-1
  if(view.ngay<0||view.ngay>=S.days.length){
   const co=S.days.findIndex((_,d)=>d<=at&&(K.tasks(d).some(t=>t.ready)||K.chests(d).some(c=>c.ready)))
   view.ngay=co<0?at:co
  }
  const d=view.ngay,list=K.tasks(d),chests=K.chests(d),khoa=d>at
  const xep=t=>t.done?2:t.ready?0:1
  const body=chests.slice().sort((a,b)=>a.done-b.done).map(c=>(chests.length>1?'<h3>Chặng '+(c.i+1)+'</h3>':'')+(c.done?[]:list.slice(c.from,c.to)).sort((a,b)=>xep(a)-xep(b)).map(t=>dong(khoa?{...t,shut:'',cmd:'',ready:false}:t,'sk:nv:'+(d*100+t.i))).join('')+hop(c,'sk:ruong:'+(d*10+c.i),chests.length>1?'Rương chặng '+(c.i+1):'Rương ngày '+(d+1))).join('')
  const days=S.days.map((x,i)=>{
   const on=i<=at&&(K.tasks(i).some(t=>t.ready)||K.chests(i).some(c=>c.ready)),het=K.chests(i).every(c=>c.done)
   return btn('sk:ngay:'+i,'<b>'+(het?'✓':i+1)+'</b>'+(on?dot:''),i===d).replace('<button','<button style="--i:'+i+'" aria-label="Ngày '+(i+1)+', '+x.name+'"').replace('class="','class="'+(i>at?'sau ':''))
  }).join('')
  const con=K.left(today>S.HAN?S.HAN+S.THEM:S.HAN)
  return dau('Khai Sơn<br>Thất Nhật',(today>S.HAN?'Còn '+dai(con)+' để nhận quà':'Còn '+dai(con)),'bia')+
   '<nav class="skNgay">'+days+'</nav><div class="skThan" data-cuon="khai'+d+'">'+'<h3 class="skTenNgay">Ngày '+(d+1)+' · '+S.days[d].name+'</h3>'+(khoa?'<p class="skTin">Mở vào ngày '+(d+1)+'. Từ lúc đó mới đếm.</p>':'')+body+'</div>'+
   '<div class="skChan"><b>'+(img('an-khai-son')||'')+'Ấn Khai Sơn '+K.an()+'</b>'+mocs(K.milestones(),K.an(),'sk:moc')+'</div>'
 }
 function nay(){
  const cho=P.khoi.waiting()
  const tabs='<nav class="skTab">'+btn('sk:nay','Nhật khóa'+(K.goi.nay()?dot:''),!view.tab)+btn('sk:diem','Điểm danh'+(cho?dot:''),!!view.tab)+'</nav>'
  if(view.tab){
   const at=cho?P.khoi.streak():(s.ngay.chuoi+6)%7
   const o=S.danh.map((g,i)=>{
    const [ve,lenh]=KhoiLoi.LOGIN[i],done=i<at||i===at&&!cho,q=mieu({...g,ve,lenh})
    return '<div class="'+(done?'xong':i===at?'duoc':'')+(i===6?' lon':'')+'"><small>Ngày '+(i+1)+'</small>'+q.map(chip).join('')+(done?'<em>✓</em>':'')+'</div>'
   }).join('')
   return dau('Hôm nay','Điểm danh ngày '+(at+1)+' trong bảy ngày')+tabs+'<div class="skThan" data-cuon="diem"><div class="skLich">'+o+'</div>'+(cho?nhan('sk:danh','Nhận quà hôm nay'):'<p class="skTin">Đã nhận. Mai quay lại nhận tiếp.</p>')+'</div>'
  }
  const n=K.diem()
  return dau('Nhật khóa',n+' điểm')+tabs+
   '<div class="skThan" data-cuon="nay">'+K.nhat().sort((a,b)=>a.done-b.done).map(k=>dong({...k,ready:false})).join('')+'</div><div class="skChan">'+(K.goi.nay()?nhan('sk:all','Nhận tất cả'):'')+mocs(K.ruong(),n,'sk:khoa')+'</div>'
 }
 const sao=n=>'<span class="skSao" aria-label="'+(n+1)+' sao">'+'★'.repeat(n+1)+'<i>'+'★'.repeat(4-n)+'</i></span>'
 function truy(){
  const list=K.bang(),con=K.conTruy(),lam=list.some(b=>b.lam)
  const to=b=>'<div class="skLenh'+(b.lam?' lam':lam?' mo':'')+'">'+'<span class="skYeu">'+cell('giay-truy-na',2,1,b.ready?1:0,'giay')+(b.ready?'':'<span>'+cell('mob-'+b.hinh,8,4,0)+'</span>')+'</span><div><h3>'+b.ten+'</h3>'+sao(b.sao)+'<p>'+b.text+'</p>'+(b.lam?thanh(b.have,b.can)+'<small>'+b.have+' / '+b.can+'</small>':'')+'</div><aside>'+qua(b.gift)+
   (b.ready?nhan('sk:xong','Nhận thưởng'):b.lam?btn('sk:bo','Bỏ lệnh'):lam||con<1?'':btn('sk:nhanlenh:'+b.i,'Nhận lệnh',true))+'</aside></div>'
  return dau('Bảng Truy Nã',con?'Hôm nay còn '+con+' lệnh':'Hôm nay đã xong 5 lệnh, mai có lệnh mới','truy')+'<div class="skThan skBang" data-cuon="truy">'+list.map(to).join('')+
   (con&&!lam?btn('sk:doilenh','Đổi ba lệnh khác '+chip({kind:'gold',i:0,name:'Linh thạch',n:K.giaDoi()})):'')+'</div>'
 }
 const VAT=[null,['gold',0],['ore',1],['seed',0],['road',5],['nang',0],['road',4],['lenh',0],null,['part',0]]
 function mo(){
  const cua=K.cua(),g=K.hang().map(o=>{
   const q=VAT[o.vat],hinh=o.mo?o.vat===8?cell('o-linh-mach',4,2,3)||'<b class="skCua">▼</b>':(cell('o-linh-mach',4,2,2))+(q?face({kind:q[0],i:q[1]}):''):cell('o-linh-mach',4,2,o.sang?1:0)
   return '<button data-r="'+(o.mo&&o.vat===8?'sk:xuong':'sk:dao:'+o.i)+'" data-o="'+o.i+'" class="'+(o.mo?'trong':o.toi?'toi':'xa')+(o.sang?' sang':'')+(o.mo&&o.vat===8?' cua':'')+'" aria-label="'+(o.mo?'Đã đào':o.sang?'Đá có ánh sáng':'Đá')+'">'+hinh+(o.i===vua?cell('o-linh-mach',4,2,4,'dap'):'')+'</button>'
  }).join('')
  const yeu=S.MO.yeu-v.mo.le,het=v.mo.them>=S.MO.ngay
  return dau('Linh Mạch tầng '+v.mo.tang,cua?'Đã thấy cửa hang. Đào nốt hoặc xuống tiếp.':'Đào từ ô đã mở, tìm cửa hang để xuống sâu','mo')+
   '<div class="skThan skHang" data-cuon="mo"><div class="skLuoi">'+g+'</div><div class="skCuoc"><b>'+icon('mo')+' × '+v.mo.cuoc+'</b><small>'+(het?'Hôm nay đã nhận đủ cuốc':'Diệt '+yeu+' yêu nữa thêm 1 cuốc')+'</small>'+(cua?nhan('sk:xuong','Xuống tầng '+(v.mo.tang+1)):'')+'</div></div>'+
   '<div class="skChan skTangs">'+K.mocSau().map(m=>'<div><small>Tầng '+m.tang+'</small>'+qua(m.gift)+'</div>').join('')+'</div>'
 }
 function hoi(){
  const h=K.lehoi()
  if(!h)return khai()
  const VIEC={diet:'Diệt một yêu',tinhanh:'Hạ một tinh anh',xuong:'Hạ một thủ vệ',ren:'Rèn một phi kiếm',ngo:'Tham ngộ một lượt',hop:'Hợp nhất một lần',ve:'Vẽ một mẻ phù',duyen:'Gặp một kỳ duyên',goi:'Triệu hồi một lượt',capkhoi:'Nâng khôi lỗi một cấp',dao:'Đào một ô linh mạch',hai:'Hái một cây',luyen:'Luyện một mẻ đan',an:'Cho thú ăn một phần',no:'Nở một linh thú'}
  return dau(h.ten,'Còn '+dai(h.left),'hoi hdFair'+h.ky%3)+'<div class="skThan" data-cuon="hoi">'+Object.entries(h.tinh).map(([ev,n])=>'<div class="skNv">'+icon(({diet:'kn',ren:'kn',truy:'truy',dao:'mo',duyen:'duyen',goi:'hoi',hai:'duyen'})[ev]||'nay')+'<div><b>'+VIEC[ev]+'</b></div><span class="skDiem">+'+String(n).replace('.',',')+'</span></div>').join('')+btn(h.cmd,'Đi làm',true)+'</div><div class="skChan"><b>'+fmt(h.diem)+' điểm hội</b>'+mocs(h.moc,h.diem,'sk:hoimoc')+'</div>'
 }
 const trang={hub,khai,nay,truy,mo,hoi}
 K.show.hub=()=>order.some(show)
 K.goi.hub=()=>order.some(id=>show(id)&&alert(id))
 if(env.kn){
  trang.kn=()=>env.knUI.render(g=>g.kn?icon('shop'):qua(g,2))
  K.show.kn=env.kn.open
  K.goi.kn=()=>{
   if(!env.kn.open())return false
   const a=env.kn.current()
   return a.used<3||KyNhan.daily.some(([n],i)=>n<=a.points&&!(a.dc&1<<i))||KyNhan.weekly.some(([n],i)=>n<=a.week&&!(a.wc&1<<i))
  }
 }
 // Dải nhỏ cuối màn để qua lại giữa các hoạt động mà không phải đóng.
 const nut=()=>{
  if(view.trang==='hub')return ''
  const l=Object.keys(trang).filter(id=>K.show[id]())
  return l.length<2?'':'<nav class="skQuaLai">'+l.map(id=>btn('sk:'+id,icon(id)+'<small>'+TEN[id]+'</small>'+(K.goi[id]()||id==='nay'&&K.goi.danh()?dot:''),id===view.trang)).join('')+'</nav>'
 }
 function draw(to=panel,force=true){
  if(!to)return
  panel=to
  if(!K.show[view.trang]?.())view.trang=Object.keys(trang).find(id=>K.show[id]())||'khai'
  const next=trang[view.trang]()+nut()
  if(!force&&next===html)return
  if(!force&&view.trang==='hub'&&html.includes('hdMap')&&panel.querySelectorAll){
   const strip=x=>x.replace(/<small>\d+:\d+<\/small>/g,'')
   if(strip(next)===strip(html)){
    const c=K.cho(),clockEl=panel.querySelector('.hdMap [data-r="sk:doi"] small')
    if(c?.left&&clockEl)clockEl.textContent=clock(c.left*1000)
    html=next;return
   }
  }
  const file=NEN[view.trang],nen=slots?.has(file)?'--nen:url('+new URL(slots.url(file),document.baseURI)+')':''
  const old=panel.querySelector('.skThan'),key=old?.dataset?.cuon,top=old?.scrollTop||0
  html=next;panel.innerHTML='<div class="sk31 sk31-'+view.trang+'" style="'+nen+'">'+next+'</div>'
  const body=panel.querySelector('.skThan')
  if(body&&key===body.dataset?.cuon)body.scrollTop=top
 }
 // Gọi mỗi lần HUD làm mới. Không vẽ lại khi ngón tay đang giữ nút.
 const lamMoi=()=>{if(panel&&env.dang()&&!panel.matches?.(':active'))draw(panel,false)}

 // --- Nhận quà ---------------------------------------------------------------
 // Quà nhỏ hiện một dải ngắn rồi tự tan. Quà lớn mở rương và chờ chạm.
 let nho=null,lon=null
 function trao(list,cap,title){
  if(!list?.length)return
  cue('qua'+cap)
  if(cap<2&&!list.some(q=>['do','sach','khoi','trung'].includes(q.kind))){
   nho?.remove();nho=env.tao('skNho',list.map(chip).join(''));const me=nho
   env.sau(()=>me.remove(),1700);return
  }
  lon?.remove()
  const x=list.filter(q=>q.kind==='do'&&manh(q.more)).map(q=>btn('sk:mac:'+q.more.id,'Mặc '+q.name,true)).join('')
  lon=env.tao('skTrao','<div class="skTraoVo" data-r="sk:dong"><h2 class="cBang">'+env.bang(title)+'</h2><div class="skRuong">'+'<span class="hdChest hdOpen"></span>'+'</div><div class="skQuaLon">'+
   list.map((q,i)=>'<div style="--i:'+i+'">'+face(q)+'<b>'+(q.n>1?'+'+fmt(q.n):'')+'</b><small>'+q.name+(q.kind==='do'?' '+PersonalGear.grades[PersonalGear.grade(q.more.rank)]:'')+'</small></div>').join('')+'</div><div class="skNutLon">'+x+
   (list.some(q=>q.kind==='sach')?btn('sk:sach','Chọn dòng sách',true):'')+btn('sk:dong','Nhận')+'</div></div>')
 }
 const manh=x=>P.rating(P.build(),x)>P.rating()

 // --- Kỳ duyên ----------------------------------------------------------------
 function gapGo(ket){
  const d=ket?ket.d:K.gap();if(!d)return
  const i=S.duyen.indexOf(d),tranh=cell('ky-duyen',4,3,i)||icon('duyen')
  lon?.remove()
  lon=env.tao('skTrao skDuyen','<div class="skTraoVo"><div class="skTranh">'+tranh+'</div><h2 class="cBang">'+env.bang(d.ten)+'</h2><p>'+(ket?ket.text:d.loi)+'</p>'+(ket?'<div class="skQuaLon">'+ket.list.map((q,i)=>'<div style="--i:'+i+'">'+face(q)+'<b>+'+fmt(q.n)+'</b><small>'+q.name+'</small></div>').join('')+'</div><div class="skNutLon">'+btn('sk:dong','Đi tiếp',true)+'</div>':
   '<div class="skLua">'+d.chon.map((c,i)=>btn('sk:chon:'+i,'<b>'+c[0]+'</b>'+(c[1]?mieu(c[1]).map(chip).join(''):'')).replace('<button','<button'+(K.can(c[1])?'':' disabled'))).join('')+'</div>'+btn('sk:dong','Để sau'))+'</div>')
 }

 // --- Linh Vũ -----------------------------------------------------------------
 // Hạt rơi vẽ trên canvas riêng. Số hạt hứng được chặn trần ở luật.
 let mua=null
 function vu(){
  if(mua||!K.mua())return
  const node=env.tao('skMua','<canvas></canvas><header><b>0</b><i><u></u></i></header><p>Chạm vào linh thạch đang rơi</p>')
  const canvas=node.querySelector('canvas'),c=canvas.getContext('2d'),box=node.getBoundingClientRect(),W=box.width||375,H=box.height||600
  canvas.width=W*2;canvas.height=H*2;c.scale(2,2)
  const da=env.anh('linh-thach'),hat=[],no=[],g=mua={hung:0,t:0,next:0,last:performance.now()}
  const xong=()=>{node.remove();mua=null;const n=g.hung,list=K.claimVu(n);env.luu();trao(list,2,'Hứng được '+n+' linh thạch')}
  node.addEventListener('pointerdown',e=>{
   e.preventDefault();const r=node.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
   let best=null,gan=46*46
   for(const h of hat){const d=(h.x-x)**2+(h.y-y)**2;if(d<gan){gan=d;best=h}}
   if(!best)return
   hat.splice(hat.indexOf(best),1);g.hung+=best.to?3:1;no.push({x:best.x,y:best.y,t:g.t,n:best.to?3:1})
   node.querySelector('b').textContent=g.hung;cue('pickup')
  })
  function ve(now){
   if(!node.isConnected){mua=null;return}
   const dt=document.hidden?0:Math.min(.05,(now-g.last)/1000);g.last=now;g.t+=dt
   if(g.t>=S.VU.giay)return xong()
   if(g.t>=g.next&&g.t<S.VU.giay-1.6){g.next=g.t+.42-.012*g.t;const to=Math.random()<.12;hat.push({x:34+Math.random()*(W-68),y:-30,v:(still()?90:125)+g.t*5+Math.random()*50,to})}
   c.clearRect(0,0,W,H)
   for(let i=hat.length;i--;){
    const h=hat[i];h.y+=h.v*dt
    if(h.y>H+40){hat.splice(i,1);continue}
    const k=h.to?66:44
    if(da?.naturalWidth)c.drawImage(da,h.x-k/2,h.y-k/2,k,k);else{c.fillStyle='#6fb7a6';c.beginPath();c.arc(h.x,h.y,k/3,0,7);c.fill()}
   }
   c.font='700 22px Philosopher,Georgia,serif';c.textAlign='center'
   for(let i=no.length;i--;){
    const p=no[i],u=(g.t-p.t)/.6
    if(u>1){no.splice(i,1);continue}
    c.globalAlpha=1-u;c.lineWidth=4;c.strokeStyle='#fff6dc';c.fillStyle='#155b4d';c.strokeText('+'+p.n,p.x,p.y-34*u);c.fillText('+'+p.n,p.x,p.y-34*u);c.globalAlpha=1
   }
   node.querySelector('u').style.width=100*(1-g.t/S.VU.giay)+'%'
   requestAnimationFrame(ve)
  }
  requestAnimationFrame(ve)
 }

 // --- Lệnh bấm ----------------------------------------------------------------
 const mocNhan=(i,list,claim,title,cap)=>{
  const m=list[i];if(!m||m.done)return
  if(!m.ready)return note('Mốc '+m.need+': '+mieu(m.gift).map(q=>q.name+(q.n>1?' × '+q.n:'')).join(', '))
  const why=K.ket(m.gift);if(why)return note(why)
  trao(claim(i),cap,title)
 }
 function act(cmd,arg){
  const n=+arg
  if(Object.hasOwn(trang,cmd)&&show(cmd)){if(cmd==='kn')env.knUI.page(0);view.trang=cmd;view.tab=0;if(cmd==='khai')view.ngay=-1;canh=true;return env.mo()}
  switch(cmd){
   case 'gon':v.gon=v.gon?0:1;return
   case 'diem':view.trang='nay';view.tab=1;return env.mo()
   case 'ngay':view.ngay=n;return
   case 'dong':lon?.remove();lon=null;return
   case 'sach':lon?.remove();lon=null;return env.go('tab3')
   case 'mac':env.go('gwear:'+n);lon?.querySelector('[data-r="sk:mac:'+n+'"]')?.remove();return
   case 'doi':{
    const c=K.cho();if(!c)return
    if(c.left)return note('Quà '+(c.n+1)+'/'+c.all+' sau '+clock(c.left*1000)+': '+mieu(c.gift).map(q=>q.name+' '+fmt(q.n)).join(', '))
    return trao(K.claimDoi(),c.n===c.all-1?2:1,'Quà đợi')
   }
   case 'danh':{const r=K.checkin();if(r)trao(r.list,r.day===4||r.day===7?3:2,'Điểm danh ngày '+r.day);return}
   case 'nv':{const list=K.claimTask(Math.floor(n/100),n%100);if(list)trao(list,1,'Nhiệm vụ');return}
   case 'ruong':{
    const d=Math.floor(n/10),c=K.chests(d)[n%10],why=c&&K.ket(c.gift);if(why)return note(why)
    const list=K.claimChest(d,n%10);if(list)trao(list,3,S.days[d].chang?'Xong chặng '+(n%10+1):'Xong ngày '+(d+1)+': '+S.days[d].name);return
   }
   case 'moc':{
    const m=K.milestones()[n]
    if(m?.ready&&m.gift.chon){
     lon?.remove()
     lon=env.tao('skTrao','<div class="skTraoVo"><h2 class="cBang">'+env.bang('Chọn một món')+'</h2><div class="skLua">'+S.lon.map((g,i)=>{const why=K.ket(g);return btn('sk:lon:'+(n*10+i),mieu(g).map(q=>face(q)+'<b>'+q.name+'</b>').join('')+(why?'<small>'+why+'</small>':'')).replace('<button','<button'+(why?' disabled':''))}).join('')+'</div>'+btn('sk:dong','Để sau')+'</div>')
     return
    }
    return mocNhan(n,K.milestones(),K.claimMoc,'Ấn Khai Sơn '+m?.need,2)
   }
   case 'lon':{const list=K.claimMoc(Math.floor(n/10),n%10);if(list)trao(list,3,'Khai Sơn đại thành');return}
   case 'all':{
    const list=K.ruong().filter(m=>m.ready&&!K.ket(m.gift)).flatMap(m=>K.claimNhat(m.i)||[])
    if(list.length)trao(list,2,'Nhật khóa')
    return
   }
   case 'khoa':return mocNhan(n,K.ruong(),K.claimNhat,'Nhật khóa',n>3?2:1)
   case 'hoimoc':{const h=K.lehoi();return h&&mocNhan(n,h.moc,K.claimHoi,h.ten,n>2?3:2)}
   case 'nhanlenh':if(K.nhanLenh(n)){cue('paper');note('Đã nhận lệnh · Việc làm từ giờ mới tính')}return
   case 'bo':if(K.boLenh())cue('break');return
   case 'doilenh':if(K.doiLenh())cue('paper');else note('Cần '+K.giaDoi()+' linh thạch');return
   case 'xong':{const b=K.bang().find(b=>b.ready),list=K.claimTruy();if(list)trao(list,b.sao>2?3:b.sao?2:1,'Bắt được '+b.ten);return}
   case 'dao':{
    if(v.mo.cuoc<1&&!K.hang()[n]?.mo)return note(v.mo.them>=S.MO.ngay?'Hết cuốc, mai đào tiếp':'Hết cuốc · Diệt yêu để có thêm')
    const o=K.hang()[n];if(!o||o.mo)return
    if(!o.toi)return note('Đào ô nằm cạnh lối đã mở')
    const r=K.dao(n);if(!r)return
    cue('steel');vo(n)
    if(r.cua){cue('qua1');note('Thấy cửa hang')}else trao(r.list,1)
    return
   }
   case 'xuong':{const r=K.xuong();if(!r)return;cue('rise');if(r.list.length)trao(r.list,2,'Linh Mạch tầng '+r.tang);return}
   case 'gap':return gapGo()
   case 'chon':{const d=K.gap(),r=K.chon(n);if(!r)return note('Chưa đủ để đổi');cue(r.list.some(q=>q.kind==='lenh'||q.i===4&&q.kind==='road')?'qua2':'qua1');return gapGo({d,...r})}
   case 'vu':return vu()
  }
 }
 // Ô vừa đào chạy bốn khung vỡ đá của tờ o-linh-mach, đè lên ô đã mở.
 let vua=-1
 const vo=i=>{vua=i;env.sau(()=>{if(vua===i)vua=-1},400)}
 return {hang,gap,draw:to=>draw(to),lamMoi,act,trao,get ban(){return !!(lon?.isConnected||mua)},view}
}
