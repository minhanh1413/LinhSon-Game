// Hiệu lực trong trận: thẻ buff có trị số và đồng hồ đếm giây, số máu hồi, số giáp nhận, lớp giáp quanh người.
// Chỉ hiển thị. Danh sách hiệu lực do `buffs` và `ailments` trong js/road.js soạn. Quy ước: docs/Hieu-luc.md
// Một hiệu lực: {id, icon, text, note, left, dur, giap}. left và dur tính bằng giây; giap là lượng giáp còn lại.
function hieuLuc({ctx,design,slots,fmt,root,still}){
 const MAX=[3,4]                              // số thẻ hiện cùng lúc: lịch luyện, Vấn Đạo
 const LIFE=1.5,GOM=.8                        // giây một số nổi, giây gom các lần hồi nhỏ
 const TO=100,CHO=.55                         // cỡ lớp giáp, giây chờ cảnh dựng giáp riêng của linh thú
 const PACE=.075                              // giây mỗi khung hình giáp, hồi máu
 // Ô icon trong icon-hieu-luc và icon cũ dùng khi chưa có tờ đó.
 const ICONS=['shield','regen','block','haste','dispel','lifesteal','immune','block','dispel','slow','stun','scorch','poison','haste','haste','block']
 let texts=[],bursts=[],small=0,since=0,seen={},giap=0,shell=null,struck=-9,last=-9,html={}
 const loaded={}
 function sheet(name){
  if(!slots?.has(name))return null
  const src=slots.url(name),img=loaded[name]??=window.LinhLoad?.image(src)||new Image()
  if(!img.src)img.src=src
  return img.naturalWidth?img:null
 }
 const icon=i=>slots?.has('icon-hieu-luc')
  ?'<i style="background-image:url('+slots.url('icon-hieu-luc')+');background-size:400% 400%;background-position:'+i%4*100/3+'% '+(i>>2)*100/3+'%"></i>'
  :'<i style="background-image:url(assets/sprites/design/sprites/status-'+ICONS[i]+'.webp);background-size:800% 100%"></i>'
 function reset(){texts=[];bursts=[];small=0;seen={};giap=0;shell=null;struck=last=-9}
 // Các số nổi cách nhau một nhịp để không chồng lên nhau.
 function say(t,kind,n,name){
  const start=Math.max(t,...texts.map(v=>v.start+.32))
  texts.push({start,kind,n,name});if(texts.length>5)texts.shift()
 }
 // name rỗng là hồi lặt vặt (hút máu, đòn tay hệ Mộc): gom lại rồi mới hiện. own: nguồn đã có cảnh hồi máu riêng.
 function heal(t,n,name='',own=false){
  if(!(n>0))return
  if(!name){if(!small)since=t;small+=n;return}
  say(t,'heal',n,name)
  if(!own)bursts.push({row:0,start:t})
 }
 const absorbed=t=>{if(t-struck>1.2)struck=t}
 const tag=v=>'<div class="hl'+(v.giap?' giap':'')+(v.left<2?' sap':'')+(v.note?'':' gon')+'">'+icon(v.icon)+'<b>'+v.text+'</b><em>'+Math.max(1,Math.ceil(v.left))+'s</em>'+(v.note?'<small>'+v.note+'</small>':'')+
  '<u style="width:'+Math.round(100*Math.max(0,Math.min(1,v.left/v.dur)))+'%"></u></div>'
 function fill(name,list,most){
  const text=list.slice(0,most).map(tag).join('')
  if(html[name]===text)return
  html[name]=text
  const node=root.querySelector(name)
  if(node)node.innerHTML=text
 }
 // Gọi mỗi khung. top: mép dưới của cột thẻ theo phần trăm chiều cao màn.
 function step(t,mine,foe,top,duel=false){
  const now=mine.reduce((n,v)=>n+(v.giap||0),0),keep={}
  for(const v of mine)if(v.giap){
   keep[v.id]=v.start
   if(seen[v.id]!==v.start)say(t,'giap',v.giap,v.note)
  }
  seen=keep
  if(now&&!giap)shell={row:0,start:t+(mine.some(v=>v.giap&&v.own)?CHO:0)}
  else if(!now&&giap)shell={row:3,start:t}
  else if(now&&struck===t&&!shell)shell={row:2,start:t}
  giap=now
  if(small&&t-since>=GOM){say(t,'heal',small,'');bursts.push({row:1,start:t});small=0}
  if(t-last<.1&&t>=last)return
  last=t
  fill('.hieuLuc',mine,MAX[+duel]);fill('.hieuDich',foe,MAX[1])
  const at=Math.round(top)+'%',box=root.querySelector('.hieuLuc')
  if(box?.style&&html.top!==at){html.top=at;box.style.top=at}
 }
 function cell(name,row,frame,x,foot,size){
  const img=sheet(name)
  if(img)ctx.drawImage(img,frame*256,row*256,256,256,x-size/2,foot-size*220/256,size,size)
 }
 // Lớp giáp ôm người từ lúc nhận tới lúc hết, vỡ thì có cảnh vỡ.
 function aura(t,x,foot){
  const quiet=still(),k=shell?Math.floor((t-shell.start)/PACE):9
  if(shell&&k>7)shell=null
  if(shell&&!quiet){if(k>=0)cell('ho-than',shell.row,k,x,foot,TO)}
  else if(giap)cell('ho-than',1,quiet?0:Math.floor(t/.11)%8,x,foot,TO)
  bursts=bursts.filter(v=>t-v.start<8*PACE)
  if(!quiet)for(const v of bursts)cell('hoi-mau',v.row,Math.max(0,Math.floor((t-v.start)/PACE)),x,foot,v.row?92:124)
 }
 function paint(t,x,y){
  texts=texts.filter(v=>t-v.start<LIFE)
  for(const v of texts){
   const u=(t-v.start)/LIFE
   if(u<0)continue
   const big=!!v.name,ny=y-26*Math.min(1,u*1.6),nx=Math.max(44,x+4),text='+'+fmt(Math.max(1,Math.round(v.n))),green=v.kind==='heal'
   ctx.save();ctx.globalAlpha=u<.7?1:(1-u)/.3
   ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=3.5;ctx.strokeStyle='#fffaeb';ctx.fillStyle=green?'#1c6b3c':'#23506e'
   if(!design?.damage(ctx,text,nx,ny,false,u,360,green?'heal':'block',big?25:17)){
    ctx.font='bold '+(big?20:15)+'px Philosopher,Georgia,serif';ctx.strokeText(text,nx,ny);ctx.fillText(text,nx,ny)
   }
   if(big){
    const note=(green?'Hồi máu':'Giáp')+' · '+v.name
    ctx.font='bold 12px Philosopher,Georgia,serif'
    const cx=Math.max((ctx.measureText?.(note)?.width||90)/2+6,nx)
    ctx.strokeText(note,cx,ny+13);ctx.fillText(note,cx,ny+13)
   }
   ctx.restore()
  }
 }
 // Vạch giáp sát trên thanh máu, dài theo phần giáp so với khí huyết.
 function strip(x,y,w,full){
  if(!giap)return
  ctx.fillStyle='#14252ecc';ctx.fillRect(x-1,y-1,w+2,5);ctx.fillStyle='#8fd0ee';ctx.fillRect(x,y,w*Math.min(1,giap/full),3)
 }
 return {reset,heal,absorbed,step,aura,paint,strip,art:['ho-than','hoi-mau'],get giap(){return giap}}
}
