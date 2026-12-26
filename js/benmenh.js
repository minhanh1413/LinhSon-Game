// Pháp bảo bản mệnh. Tiến độ ở s.bond, sửa lỗi tại chỗ để không bao giờ làm mất save.
// Thiết kế và số liệu: docs/Phap-bao-ban-menh.md
const SoulBond=(()=>{
 // boss: thứ tự boss (0–9) rơi linh phách. herb: linh thảo 500 năm. icon: ô trong icon-linh-phach.
 // power: phần góp so với kiếm, bù cho tác dụng riêng. splash: sát thương lên quái bên cạnh.
 const relics={
  11:{boss:7,soul:'Lôi Quân',herb:6,icon:0,file:'kiem',power:1,splash:.5,
   skill:'Phong Vân Trảm',info:'Chém mục tiêu chính, dư chấn lan sang quái bên cạnh.',lead:'Dồn sát thương vào một mục tiêu.'},
  4:{boss:0,soul:'Sơn Nhạc',herb:5,icon:1,file:'an',power:.9,splash:1,stun:[1.5,.8],
   skill:'Thái Sơn Áp Đỉnh',info:'Đè cả bầy, choáng quái 1,5 giây, boss 0,8 giây.',lead:'Đè cả bầy và gây choáng.'},
  5:{boss:8,soul:'Huyền Ảnh',herb:11,icon:2,file:'luan',power:.95,splash:.8,
   skill:'Song Nguyệt',info:'Chém xuyên cả hàng, lượt đi rồi lượt về.',lead:'Chém xuyên cả hàng hai lượt.'},
  10:{boss:3,soul:'Xích Diệm',herb:7,icon:3,file:'dang',power:.85,splash:.6,save:.4,
   skill:'Phượng Hoàn',info:'Sen lửa cháy bốn nhịp. Mỗi trận cứu chủ một lần, hồi 40% sinh lực.',lead:'Lửa cháy nhiều nhịp và cứu chủ khi chí tử.'}}
 // Thứ tự trên kệ. Khóa số của đối tượng luôn bị xếp tăng dần nên phải ghi riêng.
 const order=[11,4,5,10]
 const cost={core:[11,25],souls:12,ore:18,grade:3,herbs:3,years:500,ms:3600000}
 const tiers=['Sơ thành','Thông linh','Hóa hình','Hợp nhất']
 const stages=['sơ kỳ','trung kỳ','hậu kỳ','đại viên mãn']
 // Phần pháp bảo góp trong tổng sát thương, theo tầng.
 const share=[.15,.2,.27,.35]
 const need=[3000,9000,20000,0],soulNeed=[6,10,16,0]
 // Chỉ số khắc được, khóa giữ như save cũ, tên ở markNames. Đây là tỷ lệ kích hoạt, trang bị không còn cho.
 const marks={7:5,3:6,8:3,9:8,10:4,11:10},recut=3
 const markNames={7:'Liên kích',3:'Bạo kích',8:'Choáng',9:'Hút máu',10:'Né tránh',11:'Phản kích'}
 const int=(n,max=1e12)=>Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0
 const title=(v,fallback='')=>typeof v==='string'?v.replace(/[<>&"'`]/g,'').replace(/\s+/g,' ').trim().slice(0,24)||fallback:fallback
 function clean(raw,s){
  const b=raw&&typeof raw==='object'?raw:{},out={main:0,souls:{},items:{},brew:null}
  for(const id in relics){
   out.souls[id]=int(b.souls?.[id])
   const x=b.items?.[id]
   if(!x||!s.treasures[id])continue
   const lv=int(x.lv,3)
   out.items[id]={lv,xp:int(x.xp,need[lv]),name:title(x.name),kills:int(x.kills),bosses:int(x.bosses),since:int(x.since,1e14),
    lines:(Array.isArray(x.lines)?x.lines:[]).filter(k=>marks[k]).slice(0,lv+1)}
  }
  if(out.items[b.main])out.main=+b.main
  if(relics[b.brew?.id]&&!s.treasures[b.brew.id]&&Number.isFinite(b.brew.end))out.brew={id:+b.brew.id,end:b.brew.end}
  return out
 }
 // purse: {take(cây), has(cây), pay(linh thạch)} do nơi gọi đưa vào, vì linh thảo và linh thạch nằm ở save chung.
 function attach(s,hero){
  const b=s.bond=clean(s.bond,s)
  let last=null
  const realm=()=>hero().realm,open=()=>realm()>=2
  const item=()=>open()&&b.main?b.items[b.main]:null
  // Trang Uẩn Bảo cho thêm linh tính.
  const nurse=n=>{const k=typeof BiTich==='undefined'?0:BiTich.skill(s,'uan-bao');return k?Math.floor(n*(1+k)+Math.random()):n}
  const cap=()=>realm()>2?3:realm()<2?-1:hero().tier
  const self={
   b,open,item,cap,touch(){},
   get last(){return last},
   share:()=>item()?share[item().lv]*relics[b.main].power:0,
   lines(){
    const x=item()
    if(!x?.lines.length)return null
    const a=Array(12).fill(0)
    for(const k of x.lines)a[k]+=marks[k]
    return a
   },
   lacks(id,purse){
    return [b.souls[id]<cost.souls,s.ore[cost.grade]<cost.ore,!purse.has([relics[id].herb,cost.herbs,cost.years]),(purse.core?.(cost.core[0])??cost.core[1])<cost.core[1]]
   },
   start(id,purse,now){
    if(!open()||!relics[id]||s.treasures[id]||b.brew||self.lacks(id,purse).some(Boolean)||!purse.take([relics[id].herb,cost.herbs,cost.years]))return false
    purse.spendCore?.(...cost.core)
    b.souls[id]-=cost.souls;s.ore[cost.grade]-=cost.ore;b.brew={id,end:now+cost.ms}
    return true
   },
   collect(now){
    if(!b.brew||now<b.brew.end)return 0
    const {id}=b.brew
    s.treasures[id]=true;b.brew=null
    return id
   },
   swapCost:()=>b.main?2000:0,
   // Món cũ giữ nguyên tầng. Món mới nhận một nửa linh tính của món đang dùng.
   bind(id,now,pay=()=>true){
    if(!open()||!relics[id]||!s.treasures[id]||b.main===id||b.main&&!pay(self.swapCost()))return false
    const old=b.items[b.main],fresh=!b.items[id]
    const x=b.items[id]??={lv:0,xp:0,name:'',kills:0,bosses:0,since:now,lines:[]}
    if(old&&fresh)x.xp=Math.min(need[0],Math.floor(old.lv?need[0]:old.xp/2))
    b.main=id;self.touch()
    return true
   },
   rename(v){const x=item();if(x)x.name=title(v,x.name)},
   // Một món đã nhận chủ lớn theo việc diệt yêu, kể cả lúc vắng mặt.
   gain(elite,rare){
    const x=item()
    if(!x)return
    x.kills++;x.xp=Math.min(need[x.lv],x.xp+nurse(rare?5:elite?3:1))
   },
   won(floor,first){
    last=null
    if(!open())return
    const x=item()
    if(x){x.bosses++;x.xp=Math.min(need[x.lv],x.xp+nurse(first?100:20))}
    for(const id in relics)if(relics[id].boss===(floor-1)%10){
     const n=floor>20?3:1
     b.souls[id]+=n;last={id:+id,n}
    }
   },
   // Lý do chưa thăng được, hoặc '' khi đã đủ.
   blocked(){
    const x=item()
    if(!x||x.lv>2)return 'max'
    if(x.lv>=cap())return 'realm'
    if(x.lines.length<=x.lv)return 'line'
    return x.xp<need[x.lv]?'xp':b.souls[b.main]<soulNeed[x.lv]?'souls':''
   },
   rise(){
    if(self.blocked())return false
    const x=item()
    b.souls[b.main]-=soulNeed[x.lv];x.lv++;x.xp=0;self.touch()
    return true
   },
   free:()=>{const x=item();return !!x&&x.lines.length<=x.lv},
   engrave(k,n){
    const x=item()
    if(!x||!marks[k])return false
    if(n===undefined){if(!self.free())return false;x.lines.push(k)}
    else{
     if(x.lines[n]===undefined||x.lines[n]===k||b.souls[b.main]<recut)return false
     b.souls[b.main]-=recut;x.lines[n]=k
    }
    self.touch()
    return true
   },
   // Ải cao nhất đã tới được có boss rơi linh phách.
   hunt(id){
    let n=relics[id].boss+1
    while(n+10<=s.bossCleared+1)n+=10
    return n
   },
   goal(purse,now){
    if(!open())return ''
    if(b.brew)return now>=b.brew.end?'Khai lò pháp bảo':''
    if(!b.main){
     if(order.some(id=>s.treasures[id]))return 'Nhận chủ pháp bảo'
     // Nhắc món đang gom được nhiều linh phách nhất.
     const id=order.reduce((a,v)=>b.souls[v]>b.souls[a]?v:a)
     return self.lacks(id,purse).some(Boolean)?'Luyện pháp bảo · Linh phách '+Math.min(cost.souls,b.souls[id])+'/'+cost.souls:'Đủ vật liệu luyện pháp bảo'
    }
    return self.free()?'Khắc linh văn cho pháp bảo':self.blocked()?'':'Pháp bảo có thể thăng tầng'
   }
  }
  return self
 }
 // Pháp bảo có linh phách rơi ở ải này, hoặc 0.
 const dropAt=floor=>order.find(id=>relics[id].boss===(floor-1)%10)||0
 return {attach,relics,order,dropAt,cost,tiers,stages,share,need,soulNeed,marks,markNames,recut,title}
})();

// Bảng Pháp bảo. ui: các hàm dựng HTML của road.js.
function bondView(P,s,ui){
 const B=SoulBond,o=P.bond,names=B.markNames
 let rite=-9,done=-9,cut=-1
 let id=o.b.main||B.order[0]
 const art=(name,since,seconds,t)=>t-since<seconds?ui.slots?.html(name)||'':''
 const soul=(n=id)=>ui.slots?.has('icon-linh-phach')?'<i class="soulIcon" style="background-image:url('+ui.slots.url('icon-linh-phach')+');background-position:'+B.relics[n].icon*100/3+'% 0"></i>':ui.soulArt(B.relics[n].boss+1)
 const label=(x,n=id)=>x?.name||Armory.relics[n][0]
 const clock=ms=>{const v=Math.max(0,Math.ceil(ms/1000));return Math.floor(v/60)+':'+String(v%60).padStart(2,'0')}
 const stage=(extra='')=>'<span class="bStage">'+ui.showcase(false,id)+extra+'</span>'
 const bar=(name,v,max)=>'<div class="bBar"><span>'+name+'</span><progress max="'+max+'" value="'+Math.min(v,max)+'"></progress><b>'+ui.fmt(Math.min(v,max))+'/'+ui.fmt(max)+'</b></div>'
 const picks=n=>'<div class="bPicks">'+Object.entries(B.marks).map(([k,v])=>ui.btn('bond:cut:'+k+(n===undefined?'':':'+n),names[k]+'<b>+'+v+'%</b>')).join('')+'</div>'
 const need=(cmd,img,name,n,total)=>ui.btn(cmd,img+'<span>'+name+'</span><b>'+ui.fmt(n)+'/'+total+'</b>',n>=total)
 const nameBox=x=>'<div class="bName"><input maxlength="24" aria-label="Tên pháp bảo" value="'+label(x)+'">'+ui.btn('bond:name','Đặt tên')+'</div>'
 function show(t,now){
  const b=o.b,r=B.relics[id],main=b.main===id,x=main?o.item():null
  const lead='<strong>'+r.skill+'</strong> · '
  if(!o.open())return ui.exhibit(label(),stage(),[['','Kết Đan mở']],lead+(s.treasures[id]?'Pháp bảo đang phong ấn, vẫn giữ nguyên tới khi Kết Đan.':'Kết Đan rồi mới luyện được pháp bảo bản mệnh.'))
  if(b.brew?.id===id){
   const left=b.brew.end-now,scene=ui.slots?.html('bao-lo')
   return '<div class="bForge">'+(scene?'<span class="bStage">'+scene+'</span>':stage())+'<b>'+(left>0?'Đang luyện · <span class="bClock">'+clock(left)+'</span>':'Pháp bảo đã thành')+'</b>'+
    (left>0?'<small>Lò vẫn cháy khi rời game</small>':ui.btn('bond:open','Khai lò',true))+'</div>'
  }
  if(!s.treasures[id]){
   const [h,n,y]=[B.relics[id].herb,B.cost.herbs,B.cost.years],full=!b.brew&&!o.lacks(id,ui.purse).some(Boolean)
   return ui.exhibit(label(),stage(),[['Loại','Bản mệnh'],['Thần thức','0'],['Luyện','1 giờ']],lead+r.lead)+
    '<div class="ingredients">'+need('bond:hunt',soul(),'Linh phách '+r.soul,b.souls[id],B.cost.souls)+need('tab21',ui.ore(B.cost.grade),'Khoáng Thượng',s.ore[B.cost.grade],B.cost.ore)+need('tab21',ui.core(B.cost.core[0]),'Ma Tinh',ui.purse.core(B.cost.core[0]),B.cost.core[1])+
    need('seed:'+h,ui.herb(h),ui.herbName(h)+' '+y+' năm',ui.herbs(h,y),n)+'</div>'+
    ui.btn('bond:start',b.brew?'Lò đang luyện món khác':'Khai lò luyện bảo',true).replace('<button','<button'+(full?'':' disabled'))
  }
  if(!main){
   const old=b.items[id],cost=o.swapCost()
   return ui.exhibit(label(old),stage(),[['Loại','Bản mệnh'],['Tầng',old?B.tiers[old.lv]:'Chưa nhận chủ'],['Thần thức','0']],lead+r.info)+
    (cost?'<small>Mỗi lúc chỉ có một bản mệnh. '+label(o.item(),b.main)+' vẫn giữ nguyên tầng'+(old?'.':', món mới nhận nửa linh tính của món đó.')+'</small>':'')+
    ui.btn('bond:bind',cost?'Đổi bản mệnh · '+ui.fmt(cost)+' linh thạch':'Nhỏ máu nhận chủ',true)
  }
  const effect=art('bao-nhan-chu',rite,1.8,t)||art('bao-thang',done,1,t)
  const head=ui.exhibit(label(x),stage(effect),[['Tầng',B.tiers[x.lv]],['Góp sát thương',Math.round(o.share()*100)+'%'],['Thần thức','0']],
   lead+r.info+(x.lv===3?' Lần thứ ba tung tuyệt kỹ.':''))
  if(o.free())return head+'<h4>Chọn linh văn cho tầng '+B.tiers[x.lv]+'</h4>'+picks()+(x.lines.length?'':nameBox(x))
  const why=o.blocked()
  const rise=why==='max'?'<small>Đã tới tầng cao nhất</small>':
   bar('Linh tính',x.xp,B.need[x.lv])+bar('Linh phách',b.souls[id],B.soulNeed[x.lv])+
   (why==='realm'?'<small>Tầng '+B.tiers[x.lv+1]+' cần Kết Đan '+B.stages[x.lv+1]+'</small>':
    ui.btn(why==='souls'?'bond:hunt':'bond:rise',why==='souls'?'Tìm linh phách ở Vấn Đạo':'Thăng '+B.tiers[x.lv+1],!why).replace('<button','<button'+(why==='xp'?' disabled':'')))
  const lines='<div class="bLines">'+B.tiers.map((name,n)=>x.lines[n]?ui.btn('bond:pick:'+n,'<small>'+name+'</small>'+names[x.lines[n]]+' +'+B.marks[x.lines[n]]+'%',cut===n):'<span><small>'+name+'</small>Chưa mở</span>').join('')+'</div>'+
   (x.lines[cut]?'<small>Khắc lại tốn '+B.recut+' linh phách, đang có '+b.souls[id]+'</small>'+picks(cut):'')
  const days=Math.max(1,Math.ceil((now-x.since)/864e5))
  return head+rise+'<h4>Linh văn</h4>'+lines+'<h4>Sổ bản mệnh</h4><p class="bBook">Theo chủ <b>'+days+'</b> ngày · Diệt <b>'+ui.fmt(x.kills)+'</b> yêu · Hạ <b>'+ui.fmt(x.bosses)+'</b> boss</p>'+
   '<details class="bRename"><summary>Đổi tên</summary>'+nameBox(x)+'</details>'
 }
 function act(cmd,t,now){
  const [,op,k,n]=cmd.split(':')
  if(op==='pick'){cut=cut===+k?-1:+k;return}
  if(op==='name'){const v=ui.input();if(v!==undefined)o.rename(v);return 'Đã đặt tên · '+label(o.item())}
  if(op==='start')return o.start(id,ui.purse,now)?(ui.cue('forge'),'Đã khai lò · 1 giờ nữa xong'):'Chưa đủ vật liệu'
  if(op==='open'){if(o.collect(now))ui.forged();return}
  if(op==='bind'){if(!o.bind(id,now,ui.purse.pay))return 'Chưa đủ linh thạch';rite=t;cut=-1;ui.cue('rise');return}
  if(op==='rise'){if(o.rise()){done=t;ui.cue('rise');return 'Pháp bảo thăng '+B.tiers[o.item().lv]}return}
  if(op==='cut'){
   if(!o.engrave(+k,n===undefined?undefined:+n))return n===undefined?undefined:'Chưa đủ linh phách hoặc trùng linh văn cũ'
   const v=n===undefined&&o.item().lines.length===1?ui.input():undefined
   if(v!==undefined)o.rename(v)
   cut=-1;ui.cue('forge');return 'Đã khắc '+names[k]+' +'+B.marks[k]+'%'
  }
 }
 // Xem món n. label() luôn là tên của bản mệnh đang dùng.
 function focus(n){if(n!==id){id=n;cut=-1;rite=done=-9}}
 return {show,act,clock,soul,focus,label:()=>label(o.item(),o.b.main||id),get id(){return id}}
}

// Bản mệnh trong trận: tích lực, tự tung, vẽ. Mọi chuyển động thân lấy từ spritesheet.
function bondFight(P,env){
 const B=SoulBond,{ctx,slots,design,strike,cue,still}=env
 const every=8.5,gap=6
 let qi=.5,store=0,last=-99,cast=null,count=0,sparked=0,marks=[],saved=-99,flare=-99
 const loaded={}
 function sheet(name){
  if(!slots?.has(name))return null
  const src=slots.url(name),img=loaded[name]??=window.LinhLoad?.image(src)||new Image()
  if(!img.src)img.src=src
  return img.naturalWidth?img:null
 }
 // Vẽ một khung sao cho điểm (ax,ay) của ô nằm đúng (x,y).
 function cell(name,cols,size,frame,x,y,scale,ax=size/2,ay=size/2){
  const img=sheet(name)
  if(!img)return false
  ctx.drawImage(img,frame%cols*size,Math.floor(frame/cols)*size,size,size,x-ax*scale,y-ay*scale,size*scale,size*scale)
  return true
 }
 const relic=()=>B.relics[P.bond.b.main]
 // Thời điểm tung, chạm (giây) và phần sát thương mỗi lần chạm. pace: giây mỗi khung của cảnh sát thương.
 const RELEASE=.8,FLY=.3
 const plans={
  kiem:{end:2.3,pace:.075,hits:[[1.4,.3],[1.625,.3],[1.85,.4]],kind:'thunder',cues:['thunder','thunder','boom']},
  an:{end:2.3,pace:.075,hits:[[1.4,.6],[1.7,.4]],kind:'normal',cues:['boom','boom']},
  luan:{end:2.4,pace:.075,hits:[[1.175,.45],[1.7,.55]],kind:'sword',cues:['cut','steel']},
  dang:{end:2.8,pace:.1,hits:[[1.4,.2],[1.7,.2],[2,.2],[2.3,.4]],kind:'fire',cues:['flame','flame','flame','boom']}}
 const grand={}
 for(const k in plans)grand[k]={end:2.2,hits:[[1.5,1]],kind:plans[k].kind,cues:['boom']}
 // Chỗ món đồ lơ lửng lúc tụ lực: ấn nằm trên hai lòng bàn tay giơ cao, ba món kia ở trước ngực.
 const held=(file,hx,hy,foot)=>file==='an'?[hx,foot-98]:file==='kiem'?[hx+24,hy-10]:[hx+32,hy-14]
 // Vào trận với nửa thanh, để trận ngắn cũng thấy bản mệnh ra tay.
 function reset(){saved=flare=-99;qi=.5;store=count=sparked=0;last=-99;cast=null;marks=[]}
 const feed=n=>{if(P.bond?.item())store+=n}
 function spark(t){if(t-sparked>=.25){sparked=t;qi=Math.min(1,qi+.03)}}
 const feet=m=>m.y+(m.elite?34:21)
 function step(t,dt,target,foes,begin){
  const x=P.bond?.item()
  if(!x){cast=null;return}
  if(!cast){
   qi=Math.min(1,qi+dt/every)
   if(qi<1||!target||t-last<gap||!store||env.busy?.())return
   const r=relic(),part=B.share[x.lv],big=x.lv===3&&++count%3===0
   // 1,08 bù phần đã tích mà trận kết thúc trước khi kịp tung.
   cast={start:t,m:target,total:1.08*store*part/(1-part)*r.power*(env.lift?.()||1),next:0,big,plan:(big?grand:plans)[r.file]}
   last=t;qi=store=0;begin();cue('cast');return
  }
  const u=t-cast.start,hit=cast.plan.hits[cast.next],r=relic()
  if(cast.m.hp<=0&&target)cast.m=target
  if(hit&&u>=hit[0]){
   cue(cast.plan.cues[cast.next++])
   const n=cast.total*hit[1],{kind}=cast.plan
   if(r.stun&&cast.next===1)for(const e of foes)if(!(e.steady>t)){e.stun=Math.max(e.stun||0,t+r.stun[e.boss?1:0]);e.steady=e.stun+(e.boss?4:1)}
   for(const e of foes)if(cast&&e!==cast.m){strike(e,cast.big?n:n*r.splash,kind);marks.push({m:e,start:t})}
   if(cast?.m.hp>0)strike(cast.m,n,kind)
  }
  if(cast&&u>cast.plan.end)cast=null
  marks=marks.filter(v=>t-v.start<.5)
 }
 // Đèn cứu chủ khi trúng đòn chí tử: mỗi trận một lần, lúc lịch luyện thì cách nhau 60 giây.
 function rescue(t){
  if(!P.bond?.item()||!relic().save||t-saved<60)return 0
  saved=flare=t;qi=1;return relic().save
 }
 // Nền tối lại như mực loang lúc tụ lực, sáng dần sau nhát cuối.
 function back(t){
  if(!cast||still())return
  const u=t-cast.start,fade=u<RELEASE?u/RELEASE:Math.max(0,Math.min(1,(cast.plan.end-u)/.6))
  ctx.fillStyle='rgba(16,30,28,'+(cast.big?.62:.46)*fade+')';ctx.fillRect(0,0,360,640)
 }
 function front(t,hx,hy,foot){
  const x=P.bond?.item()
  if(!x)return
  const name=relic().file,time=still()?0:t,loop=x.lv*8+Math.floor(time%1.2/.15)
  const spirit=(sx,sy,scale)=>cell('bao-'+name+'-than',8,256,loop,sx,sy,scale)||env.icon(sx,sy,200*scale)
  if(!cast||t-cast.start>cast.plan.end-.4||name==='dang'&&t-cast.start>1.6)spirit(hx-36,hy-16,name==='kiem'?.36:.27)
  else if(name==='dang')spirit(...held(name,hx,hy,foot),.27)
  if(cast){
   const u=t-cast.start,m=cast.m,mx=env.at(m),ground=feet(m)
   if(u<RELEASE){
    if(name!=='dang')spirit(...held(name,hx,hy,foot),name==='luan'?.3:.42)
    if(name==='kiem'&&!slots?.has('bao-'+name+'-than'))design?.effect(ctx,'relic-bamboo-charge',u,hx+24,hy-10,95)
   }else if(cast.big&&cell('bao-'+name+'-tuyet',4,512,Math.min(15,Math.floor((u-RELEASE)/.0875)),mx,ground,360/512,256,440)){}
   else if(u<RELEASE+FLY){
    // Ấn bay chéo lên cao rồi mới sập xuống, đèn thả cánh sen xuống chân địch.
    const p=(u-RELEASE)/FLY,aim=ground-({an:190,dang:20}[name]||46),from=held(name,hx,hy,foot)[1],fx=hx+30+(mx-hx-30)*p,fy=from+(aim-from)*p
    if(!cell('bao-'+name+'-xuat',8,256,Math.floor((u-RELEASE)/.05)%8,fx,fy,.5))design?.effect(ctx,'relic-bamboo-arc',u-RELEASE,(hx+fx)/2,fy,Math.max(40,fx-hx))
   }else if(!cell('bao-'+name+'-sat',4,512,Math.min(15,Math.floor((u-RELEASE-FLY)/cast.plan.pace)),mx,ground,m.boss?.52:m.elite?.42:.34,256,440)){
    const h=name==='kiem'&&cast.plan.hits.findLast(v=>u>=v[0])
    if(h)design?.effect(ctx,'relic-bamboo-impact',u-h[0],mx,ground-40,m.boss?170:128)
   }
   // Luân bay xuyên qua địch ra khỏi màn rồi lượn về tay.
   if(name==='luan'&&!cast.big&&u>=RELEASE+FLY&&u<2){
    const y=ground-46,wheel=(x,y)=>cell('bao-luan-xuat',8,256,Math.floor((u-RELEASE)/.05)%8,x,y,.5)
    if(u<1.35)wheel(mx+(u-1.1)*760,y)
    else if(u<1.7)wheel(mx+(1.7-u)*540,y-14)
    else{const p=(u-1.7)/.3;wheel(mx+(hx+24-mx)*p,y+(hy-10-y)*p)}
   }
  }
  for(const v of marks)cell('bao-'+name+'-xuat',8,256,8+Math.min(7,Math.floor((t-v.start)/.0625)),env.at(v.m),feet(v.m)-30,.36)
  if(t-flare<.8)cell('bao-'+name+'-xuat',8,256,8+Math.min(7,Math.floor((t-flare)/.1)),hx,hy,.62)
  // Thanh linh lực dưới chân. Lúc lịch luyện, khung linh nang che chân nên thanh nằm trên thanh máu.
  const w=92,left=hx-w/2,k=w/1024,top=env.dueling()?foot+7:hy-59,fill=sheet('bao-linh-luc'),frame=sheet('bao-linh-luc-khung')
  const v=cast?Math.max(0,1-(t-cast.start)/RELEASE):qi
  if(fill&&frame){
   // Lòng khung: x 60 đến 912, y 44 đến 84 của ô 1024 × 128.
   const cut=Math.max(1,852*v)
   ctx.fillStyle='#1f302bb0';ctx.fillRect(left+60*k,top+44*k,852*k,40*k)
   ctx.drawImage(fill,60,44,cut,40,left+60*k,top+44*k,cut*k,40*k);ctx.drawImage(frame,left,top,w,128*k)
  }else{
   ctx.fillStyle='#1f302bb0';ctx.fillRect(left+12,top+2,w-24,5)
   ctx.fillStyle=v>=1?'#f3dc97':'#5fc3a0';ctx.fillRect(left+13,top+3,(w-26)*v,3)
  }
 }
 return {reset,feed,spark,rescue,step,back,front,get qi(){return qi},get cast(){return cast}}
}
