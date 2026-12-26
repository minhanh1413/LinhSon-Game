// Đội khôi lỗi trên đường và trong Vấn Đạo: đứng, áp sát, ra đòn, chiêu riêng, hợp kích, gãy và lắp lại.
// Hình đều lấy từ spritesheet; code chỉ đổi vị trí và cỡ vẽ.
const khoiTran=(P,{design,slots,images,api})=>{
 // Cỡ vẽ cố định suốt trận: con đánh xa đứng cạnh chủ nhân thì nhỏ xíu, con đứng trước thì to.
 const BE=36,LON=78,DONG=66,SWING=.5,O=160,HAY=[0,1,2,3]     // HAY: đứng, đi, đánh, chiêu. O: cạnh ô trong dải cắt sẵn, đủ nét cho cỡ lớn nhất trên canvas 720
 // Chỗ đứng quanh chủ nhân (x 70, chân ở y 387) cho con đánh xa.
 // Ba cách xếp theo linh thú cạnh chủ (canh): không có, dáng thường ở góc dưới bên trái, chân thân sau lưng chủ.
 const BACK=[
  [[14,352],[36,346],[10,376],[40,394],[58,340],[16,396],[30,366],[98,396]],
  [[14,338],[38,334],[60,338],[98,398],[104,342],[82,332],[26,328],[118,400]],
  [[14,398],[36,402],[58,399],[92,401],[114,398],[24,406],[80,406],[132,402]]
 ]
 // Con đánh gần xếp hàng tính từ vạch chặn, đi đường cũng giữ chỗ đó. Ba con đầu (Hộ vệ trước) giữ hàng trước.
 const LINE=182,HOLD=3,RANK=[[0,371],[-34,345],[-34,395],[-62,359],[-80,383],[-80,338],[-82,396],[-92,371]]
 // Chỗ của địch bên kia vạch chặn: ba con đánh giáp mặt, số còn lại đứng hàng sau và nhào lên khi ra đòn.
 const FOES=[[0,371],[32,346],[32,394],[78,358],[78,383],[92,338],[96,396],[112,371]]
 // Tờ cũ: 8 hàng, ô 192. Quạ cũ cầm nỏ ở hàng đánh nên lấy hàng xòe cánh.
 const OLD={cell:192,rows:8,dung:0,di:1,danh:2,chieu:2,gay:5,lap:6}
 const NEW={cell:256,rows:5,dung:0,di:1,danh:2,chieu:3,gay:4,lap:-1}
 const AIR=new Set([9,12,19])                  // luôn bay, chân không chạm đất
 const DAN={7:0,9:1,12:2,15:3,17:4,19:5}
 let units=[],key='',ward=null,haste=0,hastened='',joint=0,scenes=[],last=0
 const painted=(id,form=0)=>{
  for(let f=form;f>=0;f--){const name='khoi-'+String(id).padStart(2,'0')+(f?'-h'+(f+1):'');if(images[name]?.naturalWidth)return name}
  return ''
 }
 // Hình mà đội đang ra trận cần: tờ của từng con, đạn, cảnh hợp kích.
 const art=()=>[...units.flatMap(u=>{
  const base='khoi-'+String(u.m.id).padStart(2,'0'),own=u.m.form&&KhoiLoi.HINH.includes(u.m.id)?base+'-h'+(u.m.form+1):base
  return slots?.has(own)?[own]:[base]
 }),...(units.some(u=>DAN[u.m.id]!=null)?['khoi-dan']:[]),...P.khoi.perks().joint.map(id=>KhoiLoi.sets[id].art)]
 const melee=u=>u.m.kind==='gan'
 const sole=m=>m.boss?388:m.y+(m.elite?34:21)
 const gap=m=>m.boss?98:m.keeper?98:m.elite?78:64,reach=m=>gap(m)+16
 const off=(m,y)=>m.x+Math.abs(sole(m)-y)*2
 let gate=LINE,canh=0,guard=0                 // guard: bề rộng thân linh thú đỡ đòn đang giữ ô đầu hàng trước, 0 là không có
 const post=i=>{
  const [dx,y]=RANK[i%RANK.length]
  // Thân linh thú to nên các con sau nó lùi thêm.
  return [i&&guard?Math.max(96,gate+dx-(guard>100?44:26)):gate+dx,y]
 }
 function sync(a,full){
  const now=canh+'/'+guard+'/'+a.doi.join()+'/'+full+'/'+a.doi.map(id=>{const d=P.s.khoi.co[id];return d?d.sao+'.'+d.cap:''}).join()
  if(now===key)return
  key=now
  const perk=P.khoi.perks(a),count={f:0,b:0}
  units=P.khoi.team(a).sort((x,y)=>(KhoiLoi.byId[y].role==='ho')-(KhoiLoi.byId[x].role==='ho')).map(id=>{
   const m=P.khoi.stats(id),was=units.find(u=>u.m.id===id),max=Math.max(1,full*m.body*perk.body)
   const u=was||{near:0,vx:0,next:0,claw:null,shot:-9,cast:-9,ready:0,broken:0,flash:-9,hp:max,max}
   u.hp=u.hp/u.max*max;u.max=max;u.m=m
   const [x,y]=melee(u)?post(count.f+++(guard?1:0)):BACK[canh][count.b++%BACK[canh].length]
   Object.assign(u,{hx:x,hy:y});if(!was){u.x=melee(u)?Math.max(84,x-50):x;u.y=y}
   return u
  })
 }
 function reset(){units=[];key='';ward=null;haste=0;joint=0;scenes=[]}
 const alive=()=>units.filter(u=>!u.broken)
 const tanks=()=>alive().filter(u=>u.m.block)
 const block=()=>Math.min(KhoiLoi.CAP,tanks().reduce((n,u)=>n+u.m.block,0))
 const lead=()=>{
  const [x,y]=post(0),own=tanks().reduce((a,u)=>!a||u.x>a.x?u:a,null)
  return guard&&!(own?.x>x)?{x,y}:own
 }
 // Phần đòn khôi lỗi nhận thay, chia theo sức chắn của từng con.
 function take(n,t,duel){
  const list=tanks(),sum=list.reduce((v,u)=>v+u.m.block,0)
  if(!sum)return
  for(const u of list){
   u.hp-=n*.45*u.m.block/sum*P.khoi.perks().rebuildHit;u.flash=t
   if(u.hp<=0){u.hp=0;u.broken=t;u.claw=null;u.back=duel?Infinity:t+KhoiLoi.REBUILD*P.khoi.perks().rebuild;api.cue('break');api.broke?.(u)}
  }
 }
 // Lá chắn của chiêu Hộ vệ đỡ trước khi tới khí huyết chủ nhân.
 function absorb(n,t){
  if(!ward||ward.until<t||ward.hp<=0)return n
  const used=Math.min(n,ward.hp);ward.hp-=used;return n-used
 }
 const amount=(u,perk)=>u.m.atk/30*perk.dmg
 // Công pháp Mộc Cơ: con đứng đầu, con đang được nối tơ, hai con cùng mục tiêu.
 const tune=(u,m)=>api.tune?.(u,u===alive()[0],m)??1
 function step(dt,{t,a,arts,target,foes,full,duel,test}){
  last=t;sync(a,full)
  const perk=P.khoi.perks(a),every=.92/arts.puppet/perk.haste/(haste>t?1.2:1),fixed=duel||test
  // Trên đường, vạch chặn đứng yên và địch dừng trước nó. Boss và hình nộm có chỗ riêng nên đội tới gần.
  gate=fixed&&foes[0]?foes[0].x-gap(foes[0]):LINE
  let lane=guard?1:0
  for(const u of units){
   if(u.broken){
    if(t>=u.back){u.broken=0;u.hp=u.max;u.rise=t;u.x=u.hx;u.y=u.hy}
    continue
   }
   if(!duel)u.hp=Math.min(u.max,u.hp+u.max*.025*dt)
   if(!u.ready)u.ready=t+u.m.chieu.cd*(.5+.1*units.indexOf(u)%5)
   const near=melee(u)
   if(near){
    // Lệch nhịp nhau để các con không cùng nhào lên một lúc.
    if(!u.next)u.next=t+.3+(lane%4)*.22
    if(u.claw&&(u.claw.m.hp<=0&&!u.claw.hit||t-u.claw.start>SWING+.06))u.claw=null
    const place=lane++,held=foes.length>0,[px,py]=post(place),hand=place<HOLD
    // Hàng trước giữ chỗ, chờ địch tới tầm. Hàng sau tới lượt mới lách lên đánh rồi về.
    let foe=u.claw?.m
    if(!foe&&held){
     const list=hand?foes.filter(m=>m.x-gate<reach(m)):u.next<=t+.25?foes.filter(m=>m.x-gate<reach(m)):[]
     foe=u.m.role==='cong'&&list.find(m=>m.elite)||list.reduce((a,m)=>!a||off(m,py)<off(a,py)?m:a,null)
    }
    const dash=foe&&!hand,tx=dash?foe.x-gap(foe)+8:hand&&u.claw?Math.min(gate,px+18):px,ty=dash?Math.min(394,sole(foe)+7):py
    const dx=tx-u.x,dy=ty-u.y,far=Math.hypot(dx,dy),go=Math.min(1,dt*(dash?430:held?hand?230:300:165)/Math.max(1,far))
    u.x+=dx*go;u.y+=dy*go
    u.vx+=((dt?dx*go/dt:0)-u.vx)*Math.min(1,dt*18)
    // near: đã áp sát mục tiêu tới đâu, để biết lúc nào tung chiêu.
    u.near+=((foe?Math.max(0,1-far/70):0)-u.near)*Math.min(1,dt*7)
    if(foe&&!u.claw&&far<12&&u.next<=t){u.next=t+every;u.claw={m:foe,start:t}}
    if(u.claw&&!u.claw.hit&&t-u.claw.start>=.25){
     u.claw.hit=true
     if(Math.abs(u.x-u.claw.m.x)<reach(u.claw.m)+20){api.deed('khoi');api.hit(u.claw.m,amount(u,perk)*tune(u,u.claw.m),'Khôi lỗi',false,0,0,0,u.m.id)}
    }
   }else{
    u.x+=(u.hx-u.x)*Math.min(1,dt*4);u.y+=(u.hy-u.y)*Math.min(1,dt*4);u.vx=0
    if(target&&u.next<=t){
     u.next=t+every*(u.next?1:.4+.15*units.indexOf(u));u.shot=t;api.deed('khoi')
     api.shoot({m:target,start:t+.25,name:'Khôi lỗi',amt:amount(u,perk)*tune(u,target),pet:u.m.id,unit:u})
    }
   }
   if(target&&u.m.skilled&&u.ready<=t&&(!near||u.near>.5||u.m.role==='tro'||u.m.chieu.kind==='khien')){u.ready=t+u.m.chieu.cd*perk.cd;u.cast=t;u.done=false}
   if(!u.done&&t-u.cast>=.3&&t-u.cast<1){u.done=true;skill(u,t,perk,target,foes,full)}
  }
  if(perk.joint.length&&target&&(joint||=t+8)<=t){
   joint=t+20
   const id=perk.joint[Math.floor(t/20)%perk.joint.length],power=units.reduce((n,u)=>n+u.m.atk,0)/30*perk.dmg*.9
   scenes.push({art:KhoiLoi.sets[id].art,x:target.x-30,start:t});api.say('Hợp kích · '+KhoiLoi.sets[id].bonus[2].replace('Hợp kích ',''))
   for(const m of foes)api.hit(m,power,'Khôi lỗi',true,0,0,0,units[0].m.id)
  }
  scenes=scenes.filter(z=>t-z.start<1.6)
 }
 function skill(u,t,perk,target,foes,full){
  const c=u.m.chieu,amt=amount(u,perk)*c.x,list=foes.filter(m=>m.hp>0),strike=(m,n,area)=>{
   if(m.hp<=0)return
   if(c.them==='choang'&&!m.boss)m.stun=Math.max(m.stun||0,t+.7)
   if(c.them==='pha')m.sunder=Math.max(m.sunder||0,t+3)
   if(c.them==='cham')m.slow=Math.max(m.slow||0,t+1.5)
   if(c.them==='dot'&&!(m.fire?.until>t))m.fire={until:t+3.2,next:t+1,spread:false,amt:n*.2,name:'Khôi lỗi',stacks:1}
   api.hit(m,n,'Khôi lỗi',area,0,0,0,u.m.id)
  }
  if(c.kind==='khien')ward={hp:full*c.x*Math.sqrt(u.m.power),until:t+6,start:t,name:u.m.name}
  else if(c.kind==='hoi')api.heal(c.x*Math.min(2,Math.sqrt(u.m.power)),u.m.name)
  else if(c.kind==='thuc'){haste=t+5;hastened=u.m.name}
  else if(c.kind==='don'){const m=u.claw?.m||target;if(m)strike(m,amt,false)}
  else if(c.kind==='gam')for(const m of list.filter(m=>Math.abs(m.x-(target?.x??u.x))<110))strike(m,amt,true)
  // Nhiều mục tiêu thì chia đều, một mục tiêu thì nhận tối đa ba phát.
  else for(let i=0;i<Math.min(c.n,Math.max(3,list.length));i++){
   const m=list[i%list.length]
   if(!m||list.length<2&&i>2)break
   if(melee(u))strike(m,amt,false)
   else api.shoot({m,start:t+.02+i*.07,name:'Khôi lỗi',amt,pet:u.m.id,unit:u,via:n=>strike(m,n,false)})
  }
  api.cue(c.kind==='gam'?'boom':c.kind==='khien'?'equip':'bowshot')
 }
 const size=u=>(melee(u)?units.filter(melee).length>5?DONG:LON:BE)*(u.m.form&&!painted(u.m.id,u.m.form)?1+.07*u.m.form:1)
 // Điểm đạn rời thân, theo tờ đang vẽ.
 function muzzle(v){
  const u=v.unit
  if(!u)return null
  if(painted(u.m.id,u.m.form))return [u.x+size(u)*.3,u.y-size(u)*(AIR.has(u.m.id)?.58:.42)]
  // Tờ cũ chỉ có con 04 đến 08; con mới mà hình chưa tải xong thì lấy giữa thân.
  return u.m.id<9&&design?.muzzle(u.m.id,u.x,u.y,size(u))||[u.x,u.y-24]
 }
 function frame(u,t){
  const on=painted(u.m.id,u.m.form),map=on?NEW:OLD,cell=(k,f)=>[map[k],Math.min(7,Math.max(0,Math.floor(f)))]
  if(u.broken){
   const left=u.back-t
   return left<.8?map.lap<0?cell('gay',left*10):cell('lap',(.8-left)*10):cell('gay',(t-u.broken)*10)
  }
  if(t-u.cast<.7)return !on&&u.m.block?[4,Math.min(7,Math.floor((t-u.cast)*11))]:crow(u,on,cell('chieu',(t-u.cast)*11.4))
  const since=u.claw?t-u.claw.start:t-u.shot
  if(since<SWING)return crow(u,on,cell('danh',since*16))
  if(melee(u)&&Math.abs(u.vx)>22)return [map.di,Math.floor(t*13)%8]
  // Linh Cung và Mộc Tích cũ giữ nguyên thế thủ giữa hai đòn, không lặp.
  const hold=!on&&{5:[7,6,0,1,2,3,4,5],6:[0,1,2,3,4,5,6,7]}[u.m.id]
  if(hold&&u.next>t-.5)return [4,hold[Math.min(7,Math.max(0,Math.floor((since-.5)*16)))]]
  return [map.dung,Math.floor(t*8+u.hx)%8]
 }
 const crow=(u,on,v)=>u.m.id===7&&!on?[7,Math.min(6,Math.max(1,v[1]))]:v
 function paint(c,u,t,still){
  const s=size(u),w=s*.21
  c.fillStyle='#1f302b30';c.beginPath();c.ellipse(u.x,u.y,w,Math.max(2.5,w*.22),0,0,7);c.fill()
  const name=painted(u.m.id,u.m.form),img=name?images[name]:design?.sheet('puppet-0'+u.m.id),map=name?NEW:OLD
  if(img?.naturalWidth){
   const [row,col]=still?[u.broken?map.gay:map.dung,u.broken?7:0]:frame(u,t),lift=name&&!u.broken&&AIR.has(u.m.id)?s*.18:0
   c.save();c.translate(u.x,u.y-lift);if(melee(u)&&u.vx<-22&&!u.claw)c.scale(-1,1)
   // Mỗi con một tờ 2048: vẽ từ dải đã cắt sẵn, đội đông mới không giật.
   if(name&&typeof daiHinh!=='undefined')c.drawImage(daiHinh.lay(name,img,row,map.cell,O,null,'',HAY),col*O,0,O,O,-s/2,-s*.8125,s,s)
   else c.drawImage(img,col*map.cell,row*map.cell,map.cell,map.cell,-s/2,-s*.8125,s,s)
   c.restore()
  }
 }
 // Thanh máu vẽ sau cùng để không con nào che mất.
 function bars(c){
  for(const u of units)if(!u.broken&&u.m.block&&u.hp<u.max*.995){
   const x=u.x-13,y=u.y-size(u)*.74
   c.fillStyle='#1b231fcc';c.fillRect(x-1,y-1,28,5);c.fillStyle=u.hp<u.max*.3?'#c4492f':'#5fa884';c.fillRect(x,y,26*u.hp/u.max,3)
  }
 }
 // Con đứng cạnh chủ nhân vẽ trước hoặc sau chủ nhân. Con ở ngoài trận xếp chung thứ tự xa gần với địch (actors).
 const beside=u=>u.x<104
 const back=(c,t,still,line)=>units.filter(u=>beside(u)&&u.y<=line).sort((a,b)=>a.y-b.y).forEach(u=>paint(c,u,t,still))
 const actors=(c,t,still)=>units.filter(u=>!beside(u)).map(u=>({y:u.y,draw:()=>paint(c,u,t,still)}))
 function fore(c,t,still,line){
  units.filter(u=>beside(u)&&u.y>line).sort((a,b)=>a.y-b.y).forEach(u=>paint(c,u,t,still))
  if(still)return
  for(const z of scenes)if(images[z.art]?.naturalWidth){
   const k=Math.min(15,Math.floor((t-z.start)*10)),w=230
   c.drawImage(images[z.art],k%4*512,(k>>2)*512,512,512,z.x-w/2,390-w*440/512,w,w)
  }
 }
 // Đạn của khôi lỗi. Trả về false khi chưa có hình riêng để road.js dùng hình cũ.
 function dan(c,v,age){
  const row=DAN[v.pet],img=images['khoi-dan']
  if(row==null||!img?.naturalWidth)return false
  c.drawImage(img,Math.floor(age*18)%8*256,row*256,256,256,-24,-24,48,48);return true
 }
 // Địch trên đường: mỗi con một chỗ. Chỗ trống ở hàng trước thì con hàng sau bước lên lấp.
 function array(mobs){
  const live=mobs.filter(m=>m.hp>0),wall=!!guard||alive().some(melee),used=new Set(live.map(m=>m.slot)),big=live.some(m=>m.elite&&m.slot<HOLD)
  const free=(from,to)=>{for(let i=from;i<to;i++)if(!used.has(i))return i;return -1}
  for(const m of live)if(m.slot==null){
   // Yêu lớn chiếm trọn hàng trước.
   let i=m.elite?live.some(o=>o!==m&&o.slot<HOLD)?-1:0:big?-1:free(0,HOLD)
   if(i<0)i=free(HOLD,99)
   m.slot=i;used.add(i)
  }
  const first=live.filter(m=>m.slot<HOLD)
  for(const m of live.filter(m=>m.slot>=HOLD).sort((a,b)=>(b.elite||0)-(a.elite||0)||a.slot-b.slot)){
   const i=m.elite?first.length?-1:0:first.some(o=>o.elite)?-1:free(0,HOLD)
   if(i<0)continue
   used.delete(m.slot);used.add(i);m.slot=i;first.push(m)
  }
  // Đông quá thì vẽ nhỏ lại một chút cho khỏi chen nhau.
  const crowd=live.length>4?.78:live.length>2?.88:1
  // Không còn con nào chặn thì địch tới sát chủ nhân.
  for(const m of live){
   const k=Math.min(m.slot,FOES.length-1),[dx,y]=FOES[k]
   m.halt=(wall?LINE+64:120)+dx+(m.keeper?34:m.elite?14:0)+(m.slot-k)*16
   m.foot=y+(m.slot-k)%3*5
   m.dash=m.slot<HOLD?0:44
   if(!m.elite)m.scale=m.scale==null?crowd:m.scale+Math.max(-.02,Math.min(.02,crowd-m.scale))
  }
  return wall
 }
 // Lá chắn đang có: {n, until, start, name} hoặc null. js/road.js dùng để hiện thẻ hiệu lực.
 const shield=t=>shieldUp(t)?{n:ward.hp,until:ward.until,start:ward.start,name:ward.name}:null
 const shieldUp=t=>ward&&ward.until>t&&ward.hp>0
 return {step,reset,art,take,absorb,block,lead,muzzle,back,fore,actors,bars,array,dan,shieldUp,ward:shield,get haste(){return {until:haste,name:hastened}},alive,get units(){return units},
  // thu-tran.js đặt trước step: guard và canh (0 không có thú cạnh chủ, 1 dáng thường, 2 chân thân). Chỗ của thú đỡ đòn là spot().
  get guard(){return guard},set guard(v){guard=+v||0},get canh(){return canh},set canh(v){canh=BACK[v]?+v:0},spot:()=>post(0)}
}
