// Render in the same 360 x 640 space as the idle lane. Atlas pivots are in source pixels.
window.vanDaoArt=(ctx,quiet)=>{
 const dir='assets/sprites/vandao/',images={},url=id=>dir+id+'.webp'
 const sheets=[
  'quake-wave quake-hit','armor-on armor-loop armor-break','claw-a claw-b claw-c',
  'fire-orb fire-hit fire-resist','summon-gate spirit-run spirit-hit spirit-dispel',
  'heal-root heal-pulse heal-burn','shield-segment shield-crack shield-break',
  'bolt-warning bolt-column bolt-hit','shadow-cut shadow-trail weak-loop',
  'demon-blade demon-spirit spirit-hit spirit-dispel mask-break rage-loop'
 ]
 const id=i=>'vd-'+String(i+1).padStart(2,'0')
 const nn=i=>String(i+1).padStart(2,'0'),slots=()=>window.LinhSlots,range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
 // Basic shots of the ranged bosses. [painted sheet, stand-in flight, stand-in impact, size]
 const shots={summon:['bo-dan-05','quake-wave','quake-hit',84],heal:['bo-dan-06','heal-pulse','',54],bolt:['bo-dan-08','shadow-cut','',62]}
 const stand=[,,,,'quake-wave quake-hit',,,'shadow-cut']
 // The larger repainted sheets take over once a boss has all of its files.
 const needs=i=>i===9?['md-ma-ton','bo-10-them']:['bo-'+nn(i)+'-than','bo-'+nn(i)+'-don']
 const big=i=>needs(i).every(name=>slots()?.has(name))
 // A pose list holds [file, columns, cell, ground line, frame].
 const books=[]
 function book(i){
  if(books[i])return books[i]
  const cut=(file,cols,cell,foot)=>list=>list.map(n=>[file,cols,cell,foot,n])
  if(big(i)){
   const [first,second]=needs(i).map(name=>cut(name,4,512,440))
   return books[i]=i===9?{size:204,idle:first([0,1,2,3]),rage:first([8,9,10,11]),walk:second(range(0,5)),reel:second(range(6,9)),
    ready:first([4,5]),strike:first([6]),after:first([7]),wind:second(range(10,13)),burst:second([14]),settle:second([15])}:
    {size:204,idle:first(range(0,5)),walk:first(range(6,11)),reel:first(range(12,15)),
     ready:second([0,1,2]),strike:second([3]),after:second([4,5]),wind:second(range(6,10)),burst:second([11,12]),settle:second([13,14,15])}
  }
  const old=cut(id(i),8,256,211),row=(r,a=0,b=7)=>old(range(r*8+a,r*8+b))
  // Which frames of the state row can repeat: [first, last, frame to return to].
  const [from,to,back]=[[0,-1,0],[0,7,7],[0,7,0],[0,7,0],[0,5,0],[1,6,1],[0,6,0],[1,4,1],[1,7,1],[0,5,0]][i]
  return books[i]={size:132,idle:row(0),walk:row(1),reel:row(5),ready:row(2,0,1),dash:row(2,2,2),strike:row(2,3,3),after:row(2,4,7),
   wind:row(3),burst:row(4,0,0),settle:row(4,1,7),state:row(6,from,to),back:back-from,die:row(7)}
 }
 function prepare(index,done){
  const files=['vd-arena','vd-ambient',...sheets[index].split(' '),...(stand[index]?.split(' ')||[])]
  const painted=[...(big(index)?[...needs(index),'lose-ink']:[]),shots[['','','','','summon','heal','','bolt'][index]]?.[0],'bo-vet-muc','bo-vet-day'].filter(name=>name&&slots()?.has(name))
  if(!big(index))files.push(id(index))
  const list=[...files.map(key=>[key,url(key)]),...painted.map(key=>[key,slots().url(key)])]
  for(const [key,src] of list){
   if(images[key])continue
   const img=images[key]=window.LinhLoad?.image(src)||new Image()
   if(!window.LinhLoad)img.src=src
  }
  return window.LinhLoad?.ensure?.('Vào Vấn Đạo Đài',list.map(v=>v[1]),done)
 }
 function draw(key,age,x,y,size,progress){
  if(!(age>=0))return
  const [file,cols,row,w,h,ox,oy,ms,loop]=window.VanDaoAtlas[key],img=images[file]
  if(!img?.naturalWidth)return
  const i=Math.floor(progress==null?age*1000/ms:progress*8)
  if(!loop&&progress==null&&i>=8)return
  const n=quiet.matches?3:loop&&progress==null?i%8:Math.min(7,i),s=size/w
  ctx.drawImage(img,n%cols*w,row+Math.floor(n/cols)*h,w,h,x-ox*s,y-oy*s,size,h*s)
 }
 function cell([file,cols,box,foot,n],x,y,size,alpha=1,to=ctx){
  const img=images[file]
  if(!img?.naturalWidth)return
  const k=size/box
  if(alpha<1){to.save();to.globalAlpha*=alpha}
  to.drawImage(img,n%cols*box,Math.floor(n/cols)*box,box,box,x-size/2,y-foot*k,size,size)
  if(alpha<1)to.restore()
 }
 // Frames by clock, going back to `back` when the list ends.
 function turn(list,age,ms,back=0){
  let n=quiet.matches?0:Math.max(0,Math.floor(age*1000/ms))
  if(n>=list.length)n=back+(n-list.length)%(list.length-back)
  return list[n]
 }
 const part=(list,v)=>list[Math.max(0,Math.min(list.length-1,Math.floor(v*list.length)))]
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 // Moments of one skill that need the whole body, counted from its release.
 const beats=f=>({quake:[0,.65],fire:[0,.32,.64],summon:[0,.6],claw:[0,.45,.9]})[f.kind]||(f.kind==='demon'&&f.m.phase?[0,.4]:[0])
 // Time between a beat and its blow, while the last tense pose stays.
 const leads={shield:.24,claw:.12},HOLD=.18,RAISE=.35
 // What the body shows right now. Reads the fight, changes nothing.
 function pose(f,t){
  const b=book(f.index),{m}=f,u=t-f.start,since=u-f.release,wind=1+u-f.cast
  if(f.dead)return ['death',b.die&&part(b.die,(t-f.killedAt)/1.1)]
  const list=beats(f),lead=leads[f.kind]||0,hold=f.kind==='armor'?.42:HOLD
  if(since>=0&&since<list.at(-1)+lead+hold+.3){
   const i=list.findLastIndex(v=>since>=v),d=since-list[i]-lead,next=list[i+1]-since
   if(d<0||next<.14)return ['windup',b.wind.at(-1)]
   if(d<hold)return ['release',part(b.burst,d/hold)]
   return ['release',part(b.settle,(d-hold)/.3)]
  }
  if(wind>=0)return ['windup',part(b.wind,wind)]
  const blow=f.events.findLast(e=>!e.skill&&['smash','orb'].includes(e.type)),a=blow?u-blow.from:9
  const melee=!f.ranged,land=melee?.15:0
  if(a<land+HOLD+.25){
   if(a<land)return ['attack',b.dash?b.dash[0]:b.ready.at(-1)]
   if(a<land+HOLD-.04)return ['attack',b.strike[0]]
   return ['attack',part(b.after,(a-land-HOLD+.04)/.29)]
  }
  // The blow is due at f.strike unless a skill is close, so the wind-up can start before it.
  const raise=u-f.strike+RAISE
  if(raise>=0&&f.cast-f.strike>1){
   if(melee&&raise>.2)return ['attack',turn(b.walk,raise-.2,60)]
   return ['attack',part(b.ready,raise/(melee?.2:RAISE))]
  }
  const hurt=u-f.reel
  if(hurt<.32)return ['hit',part(b.reel,hurt/.32)]
  if(m.x>(f.ranged?279:249))return ['enter',turn(b.walk,u,b.size>132?80:100)]
  const held=f.shield||f.plate>u||f.regen||f.weak>u||m.phase||u<f.specialUntil
  if(held&&m.phase&&b.rage)return ['special',turn(b.rage,u,130)]
  if(held&&b.state?.length)return ['special',turn(b.state,Math.min(u,since),125,b.back)]
  return ['idle',turn(b.idle,u,b.idle.length<8?160:125)]
 }
 // How far the body has run in, from 0 at its place to 1 beside the hero.
 function reach(f,u){
  if(f.dead||quiet.matches)return 0
  const run=(from,end,early)=>u<end+.12?ease((u-from+early)/(end-.03-from+early)):1-ease((u-end-.12)/.32)
  const list=f.events.filter(e=>['smash','blink'].includes(e.type)).map(e=>run(e.from,e.end,e.skill?0:RAISE-.2))
  if(!f.ranged&&f.cast-f.strike>1&&u<f.strike)list.push(run(f.strike,f.strike+.18,RAISE-.2))
  return Math.max(0,...list)
 }
 function arena(t,f){
  // A heavy blow shakes the ground, never the bodies.
  const blow=quiet.matches?null:f?.events.find(e=>e.done&&!e.dispelled&&e.loss>=13&&t-f.start-e.end<.22)
  const k=blow?3*(1-(t-f.start-blow.end)/.22):0
  const bg=images['vd-arena']
  if(bg?.naturalWidth)ctx.drawImage(bg,k*Math.sin(t*97)-3,k*Math.cos(t*83)-3,366,646)
  draw('vd-ambient/cloud',t,77,206,165)
  draw('vd-ambient/cloud',t+.35,302,220,130)
  draw('vd-ambient/banner',t,27,230,84)
 }
 function actor(f,t,hx,hy,px,tank){
  const {m,kind,events}=f,u=t-f.start,dt=u-f.release,wind=1+u-f.cast,weak=f.weak>u,b=book(f.index)
  const k=b.size/132,y=388,bodyY=388-43*k
  const x=m.x-(tank?14:k>1?92:128)*reach(f,u)
  m.vx=x;m.tall=k>1
  const strike=events.find(e=>e.type==='blink'&&u>=e.from&&u<e.end+.18)
  if(!f.dead){
   if(f.regen)draw('heal-root',dt,x,y,135*k,dt%1)
   if(kind==='summon')draw('summon-gate',dt,x,y,132*k)
   if(kind==='shadow'&&strike)draw('shadow-trail',u-strike.from,m.x,bodyY,124)
   if(kind==='bolt'&&wind>=0)draw('bolt-warning',wind,hx,388,116,wind)
  }
  const [name,frame]=pose(f,t)
  if(frame)cell(frame,x,y,b.size)
  else if(name==='death'){
   const v=(t-f.killedAt)/1.1
   cell(part(b.reel,v*3),x,y,b.size,Math.max(0,1-v*1.4))
   if(v<1)cell(['lose-ink',8,256,128,Math.floor(v*16)],x,bodyY,270)
  }
  if(f.dead)return
  if(f.plate>u)draw(dt<.48?'armor-on':'armor-loop',dt,x,bodyY,138*k)
  if(f.shield)for(let i=0;i<f.shield;i++){
   const angle=i*Math.PI/4+(quiet.matches?0:u*.65)
   draw('shield-segment',u,x+47*k*Math.cos(angle),bodyY+44*k*Math.sin(angle),32*k)
  }
  if(m.phase)draw('rage-loop',u,x,bodyY,144*k)
  if(weak)draw('weak-loop',dt,x,bodyY,135*k)
  for(const [key,start] of Object.entries(f.flashes))draw(key,u-start,x,bodyY,(key.startsWith('shield')?56:124)*k)
  for(const e of events){
   const a=u-e.from
   if(a<0)continue
   const dx=tank&&e.type!=='lightning'?px:hx,v=Math.min(1,a/(e.end-e.from)),sx=m.x+(dx-m.x)*v,b=u-e.end
   if(e.dispelled){draw('spirit-dispel',b,e.dispelX??dx,hy,90);continue}
   if(e.type==='lightning'){
    if(!e.done)draw('bolt-column',a,hx,388,122,v)
    else draw('bolt-hit',b,hx,388,128)
   }else if(e.type==='spirit'){
    if(!e.done)draw(kind==='demon'?'demon-spirit':'spirit-run',a,sx,388,94,v)
    else draw('spirit-hit',b,dx,hy,90)
   }else if(e.type==='wave'){
    if(!e.done)draw('quake-wave',a,sx,388,105,v)
    else draw('quake-hit',b,dx,388,110)
   }else if(e.type==='blade'&&!e.done)draw('demon-blade',a,sx,hy,92,v)
   else if(e.type==='orb'&&shots[kind])bolt(shots[kind],e,a,b,sx,dx,hy-20*Math.sin(v*Math.PI),v)
   else if(e.type==='orb'&&!e.done)draw('fire-orb',a,sx,hy-20*Math.sin(v*Math.PI),64,v)
   else if(e.type==='blink')draw('shadow-cut',a,dx,hy,119)
   else if(e.claw)draw(e.claw,a,dx,hy,104)
   else if(e.done&&kind==='fire')draw('fire-hit',b,dx,hy,92)
   else if(e.done&&b<.22)drawImpact(dx,hy,b)
  }
 }
 // The introduction shows the same body on its own canvas: it stands, then gathers its power.
 function ground(to){
  const bg=images['vd-arena']
  if(bg?.naturalWidth)to.drawImage(bg,0,0,360,640)
 }
 function portrait(to,index,u,x,y,alpha){
  const b=book(index),gather=u-1
  const frame=quiet.matches?b.wind.at(-1):gather<0?turn(b.idle,u,b.idle.length<8?160:125):part(b.wind,gather/.7)
  if(alpha>0)cell(frame,x,y,b.size>132?400:250,alpha,to)
 }
 function bolt([art,fly,hit,size],e,a,b,x,to,y,v){
  if(images[art]?.naturalWidth){
   if(!e.done)cell([art,4,256,128,Math.floor(a*14)%4],x,y,96)
   else if(b<.32)cell([art,4,256,128,4+Math.floor(b*12.5)],to,y,104)
  }else if(!e.done)draw(fly,a,x,fly==='quake-wave'?388:y,size,v)
  else if(hit)draw(hit,b,to,388,96)
  else if(b<.22)drawImpact(to,y,b)
 }
 function drawImpact(x,y,age){window.LinhDesign?.effect(ctx,'hit-normal-a',age,x,y,84)}
 return {prepare,arena,actor,pose,ground,portrait}
}
