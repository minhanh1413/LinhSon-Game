// Màn khôi lỗi: từng con, đội và bộ, triệu hồi. Trả về HTML; lệnh bấm do js/road.js nhận.
const khoiXem=(P,s,{btn,band,fmt,itemIcon,ore,colors,slots,mat,core})=>{
 const K=KhoiLoi,k=P.khoi,view={page:0,id:6,cards:[],tip:0,info:false}
 const file=(id,form=0)=>{
  for(let f=form;f>=0;f--){const n='khoi-'+String(id).padStart(2,'0')+(f?'-h'+(f+1):'');if(slots?.has(n))return slots.url(n)}
  return ''
 }
 // Tờ chân dung icon-khoi-mat, 8 × 3 ô: mười sáu con theo thứ tự trong KhoiLoi, rồi hình 2 và 3 của ba con hóa hình.
 const icon=m=>{
  const form=K.HINH.includes(m.id)?k.stats(m.id).form:0,i=form?15+K.HINH.indexOf(m.id)*2+form:K.list.findIndex(v=>v.id===m.id)
  return '<span class="puArt">'+(slots?.has('icon-khoi-mat')?cell(slots.url('icon-khoi-mat'),8,3,i):m.id<9?itemIcon('puppet',m.id):'')+'</span>'
 }
 const model=(m,cls='')=>{
  const own=file(m.id,m.form)
  return '<div class="puModel '+(own?'moi ':'')+cls+'" style="background-image:url('+(own||'assets/sprites/design/puppets/puppet-0'+m.id+'.webp')+')"></div>'
 }
 const seal=()=>slots?.has('co-lenh')?'<img alt="" class="puSeal" src="'+slots.url('co-lenh')+'">':itemIcon('puppet-plan',8)
 // Biểu tượng: có tờ vẽ riêng (icon-khoi, icon-khoi-chieu) thì dùng, chưa có thì mượn hình sẵn trong game.
 const S='assets/sprites/design/sprites/',cell=(url,cols,rows,i)=>
  '<i class="puIc" style="background-image:url('+url+');background-size:'+cols*100+'% '+rows*100+'%;background-position:'+(cols>1?i%cols*100/(cols-1):0)+'% '+(rows>1?Math.floor(i/cols)*100/(rows-1):0)+'%"></i>'
 const arts=i=>cell(S+'icon-arts.webp',6,4,i),state=i=>slots?.has('icon-state')?cell(slots.url('icon-state'),8,2,i):'',status=n=>cell(S+'status-'+n+'.webp',8,1,0)
 const NAMES=['cong','chan','luc','than','ra','ve','xep','duc','thu','vu','binh','co','chua','khoa','tin','hinh']
 const spare={cong:()=>arts(0),chan:()=>status('block'),luc:()=>arts(14),than:()=>itemIcon('road',11),ra:()=>state(6),ve:()=>state(7),xep:()=>arts(17),duc:()=>cell('assets/sprites/design/puppets/icon-puppet-action.webp',3,1,2),
  thu:()=>cell(S+'icon-pet.webp',4,1,3),vu:()=>cell(S+'icon-mount.webp',5,2,8),binh:()=>cell(S+'icon-path.webp',3,2,1),co:()=>arts(13),chua:()=>arts(17),khoa:()=>state(5),tin:()=>state(13),hinh:()=>arts(21)}
 const ic=n=>slots?.has('icon-khoi')?cell(slots.url('icon-khoi'),4,4,NAMES.indexOf(n)):spare[n]()
 const move=m=>{
  if(slots?.has('icon-khoi-chieu'))return cell(slots.url('icon-khoi-chieu'),4,4,K.list.findIndex(v=>v.id===m.id))
  const c=m.chieu
  return c.kind==='loat'?c.them?status('slow'):cell(S+'icon-path.webp',3,2,5):status(({khien:'shield',hoi:'regen',thuc:'haste',don:'crit'})[c.kind]||({choang:'stun',dot:'scorch'})[c.them]||'attack-up')
 }
 // Năm ngôi một cảnh giới: sao đang có tô màu theo cảnh giới của nó.
 const stars=m=>'<span class="puStars r'+K.realmOf(Math.max(1,m.sao))+'">'+Array.from({length:5},(_,i)=>'<i class="'+(i<(m.sao?(m.sao-1)%5+1:0)?'on':'')+'"></i>').join('')+'</span>'
 // Nền sân và dải chỉ số, khi đã có hình.
 const back=(n,extra='')=>slots?.has(n)?'background:url('+slots.url(n)+') center '+extra+';':''
 const rank=m=>m.sao?m.sao+' sao · '+K.realms[K.realmOf(m.sao)]:m.plan?'Có bản vẽ':'Chưa có'
 const hit=atk=>Math.round(atk/.3)+'%'
 // Việc làm được ngay của một con: chấm đỏ.
 const ready=m=>m.own?m.rise>0&&k.data.part>=m.rise||k.canStar(m.id,core):m.plan>0&&k.data.part>=m.need[0]&&s.ore[m.ore]>=m.need[1]
 const dot='<u class="puDot"></u>'
 const face=(id,cmd,on,team)=>{
  const m=k.stats(id)
  return '<button class="puTile '+(on?'chon ':'')+(m.own?'':'chua')+'" style="--ink:'+colors[m.tier]+'" data-r="'+cmd+':'+id+'" aria-label="'+m.name+(m.own?' '+m.sao+' sao':' chưa có')+'" aria-pressed="'+on+'">'+icon(m)+
   (team.includes(id)?'<span class="puOn">'+ic('ra')+'</span>':'')+'<em>'+(m.own?m.sao+'★':m.plan?'Bản vẽ':ic('khoa'))+'</em>'+(ready(m)?dot:'')+'</button>'
 }
 const spirit=()=>{
  const b=P.build(),used=P.cost(b),cap=P.cap(b)
  return '<span class="puSpirit" title="Thần thức">'+ic('than')+'<b>'+used+'/'+cap+'</b></span>'
 }
 const chip=(img,have,want)=>'<span class="puChip '+(have>=want?'ok':'no')+'">'+img+fmt(have)+'/'+fmt(want)+'</span>'
 const partIcon=()=>itemIcon('puppet-part',6)
 function skillText(m){
  const c=m.chieu,x=Math.round(c.x*100)
  return ({khien:'Khiên '+Math.round(c.x*Math.sqrt(m.power)*100)+'% khí huyết',
   hoi:'Hồi '+Math.round(c.x*Math.min(2,Math.sqrt(m.power))*100)+'% khí huyết',
   thuc:'Cả đội đánh nhanh +20%',don:'Một đòn '+x+'%',
   gam:'Cả vùng '+x+'%',loat:c.n+' phát, mỗi phát '+x+'%'})[c.kind]+
   ({choang:', làm choáng',pha:', phá giáp',cham:', làm chậm',dot:', thiêu đốt'}[c.them]||'')+' · '+c.cd+' giây'
 }
 // Các ô bên dưới con rối: chiêu, bị động (nếu có), bộ, hóa hình. Chạm ô nào thì hiện một dòng về ô đó.
 function traits(m){
  const n=K.pieces(k.team())[m.bo],lock='<em>'+ic('khoa')+'</em>'
  const list=[
   {name:m.chieu.name,img:move(m),shut:!m.skilled,text:m.skilled?skillText(m):'Mở ở '+K.SKILL+' sao. '+skillText(m)},
   ...(m.ne?[{name:m.ne[0],img:status('haste'),text:m.ne[1]}]:[]),
   {name:K.sets[m.bo].name,say:'Bộ '+K.sets[m.bo].name,img:ic(m.bo),tag:'<em>'+n+'/4</em>',text:'Đang ra trận '+n+'/4 con cùng bộ'},
   ...(K.HINH.includes(m.id)?[{name:'Hóa hình',img:ic('hinh'),shut:m.form<1,text:m.form>1?'Đã tới hình cuối':'Hóa hình ở '+(m.form?'21':'11')+' sao'}]:[])]
  const tip=Math.min(list.length-1,view.tip)
  return '<div class="puTraits">'+list.map((v,i)=>
   '<button class="puTrait '+(i===tip?'chon ':'')+(v.shut?'khoa':'')+'" data-r="ptip:'+i+'" aria-label="'+(v.say||v.name)+'">'+v.img+(v.tag||(v.shut?lock:''))+'</button>').join('')+
   '<p><b>'+list[tip].name+'</b>'+list[tip].text+'</p></div>'
 }
 const big=(cmd,name,cost,live,main)=>'<button class="puDo '+(main?'chinh ':'')+(live?'':'mo')+'" data-r="'+cmd+'"><b>'+name+'</b><span>'+cost+'</span>'+(live&&main?dot:'')+'</button>'
 function carePage(){
  const team=k.team(),b=P.build(),list=k.roster().sort((x,y)=>(k.own(y.id)-k.own(x.id))||y.tier-x.tier||k.stats(y.id).sao-k.stats(x.id).sao)
  if(!list.some(m=>m.id===view.id))view.id=list[0].id
  const m=k.stats(view.id),on=team.includes(m.id)
  const gain=m.own?on?P.rating(b)-P.rating({...b,doi:b.doi.filter(id=>id!==m.id)}):P.rating({...b,doi:[...b.doi,m.id]})-P.rating(b):0
  const scene='<div class="puScene puStage" style="'+back('khoi-nen','78%/cover')+'--ink:'+colors[m.tier]+'"><strong><i>'+m.color+'</i>'+m.name+'</strong>'+
   (m.own?'<small>'+stars(m)+'<b>Cấp '+m.cap+'</b></small>':'')+spirit()+model(m,m.own?'':'chua')+
   (slots?.has('kl-altar')?'<img alt="" class="puStand" src="'+slots.url('kl-altar')+'">':'')+
   (m.own?'<button class="puSend '+(on?'ve':'')+'" data-r="use:'+m.id+'">'+ic(on?'ve':'ra')+'<b>'+(on?'Thu hồi':'Ra trận')+'</b><em>'+ic('than')+m.cost+'</em></button>':'')+'</div>'
  const line='<div class="puLine'+(slots?.has('khoi-dai')?' ve':'')+'" style="'+back('khoi-dai','/124% 165% no-repeat')+'"><span title="Đòn đánh">'+ic('cong')+hit(m.atk)+'</span>'+(m.block?'<span title="Chắn đòn">'+ic('chan')+m.block+'%</span>':'<span>'+K.roles[m.role]+'</span>')+
   (m.own?'<span title="Lực chiến">'+ic('luc')+'+'+fmt(gain)+'</span>':'')+'</div>'
  let work=''
  if(!m.own)work='<div class="puWork">'+(m.plan?big('pforge','Luyện chế',chip(partIcon(),k.data.part,m.need[0])+chip(ore(m.ore),s.ore[m.ore],m.need[1]),ready(m),true):big('ppage:2','Triệu hồi bản vẽ',seal()+s.lenh,true))+'</div>'
  else{
   const cast=!m.full&&k.room(m.id)>0,fee=k.castFee(m.id),left=K.CAST.perDay-k.data.duc
   const cost=m.locked?ic('khoa')+'Cần '+K.realms[K.realmOf(m.sao+1)]:chip(icon(m),m.manh,m.shards)+(m.gate?chip(mat(m.gate[0]),core.have(m.gate[0]),m.gate[1])+chip(ore(m.ore),s.ore[m.ore],m.gate[2]):'')
   const pour=cast&&left>0&&k.data.part>=fee.part&&s.ore[m.ore]>=fee.ore
   work='<div class="puWork">'+
    (m.rise?'<div class="puPair">'+big('plevel:1','Lên cấp',chip(partIcon(),k.data.part,m.rise),k.data.part>=m.rise,true)+btn('plevel:99','Tối đa')+'</div>':big('plevel:1','Lên cấp',m.full?'Đã tối đa':'Lên sao trước',false))+
    '<div class="puPair">'+(m.full?big('pstar',m.max+' sao','Đã đủ sao',false):big('pstar',m.gate?'Thăng cảnh':'Lên sao',cost,k.canStar(m.id,core),true))+
    (cast?'<button class="puCast '+(pour?'':'mo')+'" data-r="pcast" aria-label="Đúc '+K.CAST.shard+' mảnh, tốn '+fee.part+' linh kiện và '+fee.ore+' khoáng, còn '+left+' lượt">'+ic('duc')+'<em>'+left+'/'+K.CAST.perDay+'</em></button>':'')+'</div></div>'
  }
  return scene+line+traits(m)+work+band('Khôi lỗi '+list.filter(v=>k.own(v.id)).length+'/'+list.length)+'<div class="puTiles">'+list.map(v=>face(v.id,'pselect',v.id===view.id,team)).join('')+'</div>'
 }
 // Đội đang ra trận và bốn bộ.
 function teamPage(){
  const b=P.build(),team=k.team(b),n=K.pieces(team),gain=P.rating(b)-P.rating({...b,doi:[]})
  return '<div class="puScene puField" style="'+back('khoi-nen','78%/cover')+'">'+(team.length?team.map(id=>{const m=k.stats(id);return '<button data-r="pselect:'+id+'" aria-label="'+m.name+'">'+model(m)+'</button>'}).join(''):'<p>Chưa có khôi lỗi ra trận</p>')+spirit()+
   '<button class="puSend" data-r="pauto">'+ic('xep')+'<b>Tự xếp</b></button></div>'+
   '<div class="puLine'+(slots?.has('khoi-dai')?' ve':'')+'" style="'+back('khoi-dai','/124% 165% no-repeat')+'"><span title="Lực chiến">'+ic('luc')+'+'+fmt(gain)+'</span><span title="Chắn đòn">'+ic('chan')+k.block(b)+'%</span>'+(k.trove(b)?'<span title="Con nghỉ góp sức">'+ic('chua')+'+'+(k.trove(b)*100).toFixed(1).replace('.',',')+'%</span>':'')+'</div>'+
   '<div class="puSets">'+Object.entries(K.sets).map(([id,v])=>'<div class="'+(n[id]>1?'co':'')+'">'+ic(id)+'<div><b>'+v.name+'<span class="puPips">'+[1,2,3,4].map(i=>'<i class="'+(n[id]>=i?'co':'')+'"></i>').join('')+'</span></b>'+
    v.bonus.map((t,i)=>'<span class="'+(n[id]>i+1?'co':'')+'"><u>'+(i+2)+'</u>'+t+'</span>').join('')+'</div></div>').join('')+'</div>'
 }
 function drawPage(){
  const w=k.rates(),red=w[5]>0,wish=k.wish(),cams=k.roster().filter(m=>m.tier===4),cards=view.cards
  const totals=()=>{
   const news=cards.filter(v=>!v.dup),sum={};let part=0
   for(const v of cards){if(v.gain)sum[v.name]=(sum[v.name]||0)+v.gain;part+=v.parts||0}
   return '<div class="puTotals"><b>Nhận được</b>'+[...news.map(v=>'<span class="new">Bản vẽ '+v.name+'</span>'),...Object.entries(sum).map(([n,v])=>'<span>+'+v+' mảnh '+n+'</span>'),...(part?['<span>+'+part+' linh kiện</span>']:[])].join('')+'</div>'
  }
  // Còn bao nhiêu lượt thì chắc chắn ra.
  const sure=(tier,i)=>'<div class="puSure" style="--ink:'+colors[tier]+'"><b>'+K.tiers[tier]+'</b><progress max="'+K.PITY[i]+'" value="'+k.data.pity[i]+'"></progress><span>còn '+(K.PITY[i]-k.data.pity[i])+' lượt</span></div>'
  const call=n=>'<button class="puDo '+(n>1?'chinh ':'')+(s.lenh>=n?'':'mo')+'" data-r="pdraw:'+n+'"><b>'+n+' lượt</b><span>'+seal()+n+'</span></button>'
  return '<div class="puTop"><span class="puHave" title="Cơ Lệnh">'+seal()+'<b class="puTickets">'+s.lenh+'</b></span><button class="puInfo '+(view.info?'chon':'')+'" data-r="pinfo" aria-label="Tỷ lệ và cách nhận Cơ Lệnh">'+ic('tin')+'</button></div>'+
   (view.info?'<div class="puRates">'+w.map((v,i)=>v?'<span style="--ink:'+colors[i]+'">'+K.tiers[i]+' '+(+v.toFixed(1)).toString().replace('.',',')+'%</span>':'').join('')+'<p>Cơ Lệnh rơi khi diệt yêu (hôm nay '+s.ngay.lenh+'/'+K.DAY.lenh+'), điểm danh và thắng ải Vấn Đạo.'+(cams.length>1?' Ra Cam mà trượt con đang chọn thì lần Cam sau chắc chắn trúng.':'')+'</p></div>':'')+
   (cards.length?'<div class="puCards '+(cards.length===1?'solo':'')+'">'+cards.map((v,i)=>'<button data-r="pcard:'+v.id+'" style="--ink:'+colors[v.tier]+';--face:'+Math.min(4,v.tier)*25+'%;--wait:'+(360+i*85)+'ms"><span class="puGlow" style="background-image:url(assets/sprites/design/puppets/pu-reveal-r'+Math.min(4,v.tier)+'.webp)"></span>'+icon(v)+'<b>'+v.name+'</b><small>'+v.color+'</small>'+(v.gain?'+'+v.gain+' mảnh':v.parts?'+'+v.parts+' linh kiện':'Bản vẽ mới')+'</button>').join('')+'</div>'+totals():
    '<div class="puAltar"><img width="128" height="112" style="object-fit:contain" src="'+(slots?.url('kl-altar')||'assets/sprites/design/puppets/pu-altar.webp')+'" alt=""></div>')+
   sure(4,0)+(red?sure(5,1):'')+'<div class="puWork">'+call(1)+call(10)+'</div>'+
   (cams.length>1?band('Con Cam muốn có')+'<div class="puTiles">'+cams.map(m=>face(m.id,'pwish',m.id===wish.id,[])).join('')+'</div>':'')
 }
 const panel=()=>'<header>'+btn('close','×')+'<b>Khôi lỗi</b></header><div class="puBody">'+[carePage,teamPage,drawPage][view.page]()+'</div><div class="puNav">'+
  ['Khôi lỗi','Đội và bộ','Triệu hồi'].map((v,i)=>btn('ppage:'+i,v+([k.roster().some(m=>ready(k.stats(m.id))),false,s.lenh>=10][i]?dot:''),i===view.page)).join('')+'</div>'
 return {view,panel,icon,rank,hit,seal,partIcon,stars}
}
