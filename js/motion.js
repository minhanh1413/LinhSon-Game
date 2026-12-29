// Visual controller. Combat alone decides hit times, costs and damage.
window.LinhMotion=(()=>{
 const sets=window.MotionClips
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
 function frame(c,ms){
  ms=c.loop?ms%c.ms:clamp(ms,0,c.ms)
  let i=0
  while(i<c.frames.length-1&&ms+1e-7>=c.frameMs[i])ms-=c.frameMs[i++]
  return i
 }
 // Keep the V15 silhouette at 64 logical pixels, anchored at the feet.
 const bodyScale=(c,i,size)=>c.bodyPx?size*64/(84*c.bodyPx[i]):size/(c.cell||128)
 function sprite(ctx,c,i,x,y,size,flip,alpha=1){
  if(c.painted)return Nguoi.draw(ctx,c.sheet,c.painted,c.frames[i],x,y,size*512*64/(84*400),{flip,alpha})
  const img=window.LinhLoad.image(c.src||'assets/sprites/motion/'+c.sheet+'.webp')
  // Sheets outside the boot queue arrive on first use.
  if(!img.naturalWidth){if(!img.src)img.src=c.src||'assets/sprites/motion/'+c.sheet+'.webp';return false}
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y)
  const cell=c.cell||128,scale=bodyScale(c,i,size)
  ctx.scale(flip?-scale:scale,scale)
  const index=c.frames[i],cols=c.cols||8
  ctx.drawImage(img,index%cols*cell,(c.row+Math.floor(index/cols))*cell,cell,cell,-c.pivot[0],-c.pivot[1],cell,cell)
  ctx.restore()
  return true
 }
 // The painted hero, one set of sheets per realm: see js/nhan-vat.js. Hands are where the fingertips are,
 // in the 512 px cell whose feet stand at (256,442). Frames before `hit` are the wind-up; the blade, the
 // paper or the qi leaves when `hit` begins.
 const Nguoi=window.LinhNguoi
 const rest=[300,258]
 // Fingertips on the frame that lets go, by realm.
 const tips={
  chuong1:[[423,203],[443,195],[437,192],[410,189],[389,146]],
  chuong2:[[425,192],[422,190],[437,198],[400,172],[408,140]],
  chuong3:[[423,208],[408,216],[409,197],[402,199],[386,147]],
  kiem:[[444,183],[375,194],[418,195],[384,186],[416,131]],
  phu:[[360,142],[399,105],[386,139],[397,133],[395,92]]}
 // Where the qi gathers while the arm draws back: [frame, x, y], straight lines in between.
 const gathers={
  chuong1:[[[1,332,303],[2,352,279],[3,324,311],[4,324,262],[5,332,262],[6,389,225]],[[1,350,300],[4,358,307],[5,340,243],[6,422,205]],
   [[1,366,287],[4,366,287],[5,392,230],[6,417,210]],[[1,330,292],[4,346,294],[5,392,223],[6,397,200]],[[1,240,240],[2,307,225],[4,371,210],[5,379,164],[6,346,154]]],
  chuong2:[[[1,338,303],[2,352,276],[3,389,307],[5,381,303],[6,389,209]],[[2,218,282],[3,133,269],[4,154,184],[5,346,218],[6,392,200]],
   [[2,371,230],[4,358,210],[5,302,230],[6,389,195]],[[2,212,294],[3,218,287],[4,123,195],[5,340,205],[6,389,197]],[[2,282,218],[4,294,218],[5,366,212],[6,384,184]]],
  chuong3:[[[1,358,246],[2,295,283],[4,297,287],[5,338,256],[6,285,268],[7,268,281],[10,277,281],[11,369,225],[12,379,219]],
   [[1,366,265],[2,373,258],[3,283,287],[5,276,301],[6,208,280],[10,208,280],[11,373,233],[12,380,226]],
   [[1,391,247],[3,391,247],[4,265,269],[6,233,280],[10,233,280],[11,391,208],[12,391,200]],
   [[1,376,247],[2,376,247],[3,308,258],[5,308,258],[6,172,269],[9,172,269],[10,340,233],[11,391,215],[12,387,208]],
   [[1,229,211],[3,344,222],[5,344,222],[6,305,208],[9,305,208],[10,308,222],[11,337,179],[12,326,179]]]}
 function drawn(points,i){
  let a=points[0],b=a
  for(const p of points){b=p;if(p[0]>=i)break;a=p}
  const u=b[0]>a[0]?clamp((i-a[0])/(b[0]-a[0]),0,1):0
  return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]
 }
 const sum=times=>times.reduce((a,b)=>a+b,0)
 const held=(n,ms)=>Array(n).fill(ms)
 const painted={}
 // Null until the sheet is there; asking for it starts the download.
 function sheet(name,times,hands,{loop=false,release=null,from=0,total=times.length,key=name}={}){
  if(!Nguoi?.image(name))return null
  return painted[key]??={sheet:name,painted:total,cell:512,pivot:[256,442],row:0,frames:times.map((_,i)=>from+i),
   frameMs:times,ms:sum(times),loop,releaseMs:release,bodyPx:held(times.length,400),hand:hands}
 }
 // The hand stays out for eight frames after the hit, then drops.
 function act(rank,id,times,hit){
  const at=tips[id][rank],draw=gathers[id]?.[rank]
  return sheet(Nguoi?.name(rank,id),times,times.map((_,i)=>i>=hit&&i<hit+8?at:i<hit&&draw?drawn(draw,i):rest),{release:sum(times.slice(0,hit))})
 }
 // Every wind-up keeps the length the fight was tuned to: .27 s for a blade, .34, .41 and .52 for the palms,
 // and paper is in the air at .37 (TOSS.up in road.js). A whole palm fits between two blows.
 const ms={
  chuong1:[...held(6,48),52,90,...held(8,36)],
  chuong2:[...held(6,58),62,90,...held(8,33)],
  chuong3:[...held(13,40),80,...held(10,22)],
  kiem:[...held(5,24),...held(6,25),120,...held(12,39)],
  phu:[...held(5,32),...held(5,33),35,90,...held(12,36)]}
 const hitAt={chuong1:7,chuong2:7,chuong3:13,kiem:11,phu:11}
 const play=(rank,id)=>act(rank,id,ms[id],hitAt[id])
 const point=rank=>play(rank,'kiem')
 const toss=rank=>play(rank,'phu')
 const palm=(rank,kind)=>play(rank,{throw:'chuong1',sweep:'chuong2',power:'chuong3'}[kind])
 const gesture=(rank,id)=>id==='seal'?toss(rank):id==='burst'?palm(rank,'power'):point(rank)
 const idle=rank=>sheet(Nguoi?.name(rank,'dung'),held(16,100),held(16,rest),{loop:true})
 // The same body in a longer move, for a cast whose own sheet has not arrived.
 function slow(rank,id,total,release){
  const c=play(rank,id)
  if(!c)return null
  const k=hitAt[id],before=release/k,after=(total-release)/(c.frames.length-k)
  return painted[c.sheet+total]??={...c,frameMs:c.frames.map((_,i)=>i<k?before:after),ms:total,releaseMs:release}
 }
 // Long cast of a bonded relic, one sheet per realm. Nothing else may cut it short.
 // The wheel comes back to the hand, so that cast runs longer.
 const bonded=(rank,file)=>{
  const total=file==='luan'?2200:1600
  return sheet('hero-bao-r'+rank+'-'+file,held(16,total/16),held(16,rest),{release:total/2})||slow(rank,file==='an'?'chuong3':'kiem',total,total/2)
 }
 // The great arts of the high manuals: a seal and a point to the sky, or both palms pushed out.
 const reach=[[[401,105],[418,125],[431,144],[404,54]],[[432,210],[412,209],[436,193],[431,128]]]
 const great=(rank,push)=>{
  const times=push?[40,45,50,55,60,60,55,45,45,110,80,70,60,55,50,50]:[40,40,45,45,50,50,50,50,55,60,120,80,70,60,50,50],hit=push?9:10
  return sheet('hero-chieu-r'+rank,times,held(16,reach[+push][rank-1]||reach[+push][0]),{release:sum(times.slice(0,hit)),from:push?16:0,total:32,key:'chieu'+rank+push})||
   slow(rank,push?'chuong3':'phu',sum(times),sum(times.slice(0,hit)))
 }
 // Paths follow the order of the twelve curves in road.js.
 const gestures=['cut','point','sweep','guide','orbit','dance','array','seal','remote','converge','recall','burst']
 function create(grounded=false){
  let volley=null,lastAir=-Infinity,pointed=-Infinity
  let rank=-1,move,turn=0,evade=0,nextEvade=0,nextSpecial=0,lastCast=-1,lastSkill=-1
  function reset(){volley=null;pointed=-Infinity;lastAir=-Infinity;rank=-1;move=null;turn=evade=nextEvade=nextSpecial=0;lastCast=lastSkill=-1}
  function start(id,t,x,lane,limit){
   const c=sets['r'+rank][id]
   const end=clamp(x+c.dx,42,limit)
   const side=id==='sidestep'||id==='escape'||id==='swap'||(end===x&&c.dx!==0)
   move={id,c,t,x,lane,end,to:side?(lane>=387?370:404):387,limit,until:t+c.ms/1000}
  }
  // Positive lead means a predicted launch. Only an actual launch commits the pose.
  function sword(t,lead=0,path=1){
   if(grounded){
    if(rank<0||move?.bond)return
    // A charm or a palm already under way is played to its end; the blades fly on their own.
    if(['charm','hand'].includes(move?.id)&&t<move.until)return
    // The finger does not follow every blade, or the bare hands would never be seen.
    if(!volley&&t-pointed<1.15)return
    const id=gestures[path]||'point'
    const clip=gesture(rank,id)
    if(!clip)return
    if(lead>clip.releaseMs/1000)return
    // One follow-through per short group. Each blade still emits a hand cue.
    if(volley?.released&&t-volley.at<Math.min(.34,(volley.clip.ms-volley.clip.releaseMs)/1000)){
     if(!lead)volley.last=t
     return
    }
    if(volley?.released&&(lead||t-pointed<1.15))return
    volley={at:t+lead,last:t+lead,released:!lead,clip,id}
    if(!lead)pointed=t
    return
   }
   if(rank<0)return
   const clip=sets['r'+rank].sword
   const at=t+lead
   if(volley&&volley.released&&t<volley.last+.34){
    if(!lead)volley.last=t
    return
   }
   if(lead>clip.releaseMs/1000)return
   volley={at,last:at,released:lead===0,clip}
  }
  // One bare-handed blow: point, sweep or push. Blades, charms and relics come first.
  // Returns seconds until the arm is out, or null while the body is busy.
  // pace below 1 shortens the whole blow for a faster fighter.
  function hand(t,kind,pace=1){
   if(!grounded||rank<0||!move||move.bond&&t<move.until)return null
   if(volley&&!(volley.released&&t-volley.at>=.32)||!['guard','hand'].includes(move.id)&&t-move.t<(move.id==='charm'?.72:.35))return null
   const raw=palm(rank,kind)
   if(!raw)return null
   const c=pace<1?{...raw,ms:raw.ms*pace,frameMs:raw.frameMs.map(v=>v*pace),releaseMs:raw.releaseMs*pace}:raw
   volley=null
   move={id:'hand',c,t,x:70,lane:387,end:70,to:387,limit:155,until:t+c.ms/1000}
   return c.releaseMs/1000
  }
  function update(t,r,foe,cast,skill=null){
   if(grounded){
    if(rank!==r||!move||t<move.t){
     reset();rank=r;start('guard',t,70,387,155)
    }
    if(move.bond&&t<move.until)return
    if(skill?.id==='bond'&&skill.time!==lastSkill&&t-skill.time<.08){
     const c=bonded(rank,skill.file);lastSkill=skill.time
     if(c){volley=null;move={id:'relic',bond:true,c,t,x:70,lane:387,end:70,to:387,limit:155,until:t+c.ms/1000};return}
     start('relic',t,70,387,155)
    }
    if(skill?.id==='great'&&skill.time!==lastSkill&&t-skill.time<.08){
     const c=great(rank,skill.push);lastSkill=skill.time
     if(c){volley=null;move={id:'relic',bond:true,c,t,x:70,lane:387,end:70,to:387,limit:155,until:t+c.ms/1000};return}
    }
    if(volley&&t>volley.at+(volley.released?(volley.clip.ms-volley.clip.releaseMs)/1000:.04))volley=null
    if(cast?.priority===3&&cast.start!==lastCast&&t-cast.start<.08){
     volley=null
     start('charm',t,70,387,155);lastCast=cast.start
     const c=gesture(rank,'seal');if(c)move.until=t+c.ms/1000
    }else if(!volley&&skill&&skill.time!==lastSkill&&t-skill.time<.08&&skill.id==='relic'){
     start(skill.id,t,70,387,155);lastSkill=skill.time
    }else if(move.id!=='guard'&&(volley||t>=move.until))start('guard',t,70,387,155)
    return
   }
   const limit=clamp(foe-48,42,155)
   if(r!==rank||!move||t<move.t-1e-8){
    reset();rank=r;start('entry',t,42,387,limit);nextSpecial=t+9
   }
   if(volley&&t>volley.last+(volley.released ? .49 : .04))volley=null
   if(t+1e-9<move.until)return
   const x=Math.min(limit,move.end),close=foe-x<94
   let id='guard'
   if(foe===Infinity)id=x<75?'advance':x>110?'brake':'guard'
   else if(close&&t>=nextEvade){
    const choices=x<62?['duck','sidestep','parry','escape']:['retreat','sidestep','parry','swap']
    id=choices[evade++%choices.length]
    if(id==='escape'&&t-lastAir<8)id='duck'
    nextEvade=t+2.6
   }else if(!volley&&skill&&skill.time!==lastSkill){
    id=skill.id;lastSkill=skill.time
    if(id==='finisher'&&t-lastAir<8)id='parry'
   }else if(!volley&&cast&&cast.start!==lastCast&&cast.priority===3){id='charm';lastCast=cast.start}
   else if(!volley&&close&&t>=nextSpecial&&t-lastAir>=8){
    id=['vault','signature','skyfold'][turn++%3];nextSpecial=t+10
   }else if(!close&&foe<Infinity&&x<70)id='advance'
   else if(!close&&foe<Infinity&&x>100)id='brake'
   else if(!volley&&foe<Infinity&&move.id==='guard')id='sidestep'
   if(['escape','vault','signature','skyfold','finisher'].includes(id))lastAir=t
   start(id,Math.max(move.until,t-.1),x,move.to,limit)
  }
  function sample(t,limit=155,still=false,anchor=null){
   if(!move)return null
   if(grounded){
    // Keep the same costume and empty hands between volleys, including support casts.
    const support={charm:'seal',relic:'burst'}[move.id]
    // A gesture still on its way from the network leaves the hero breathing; the older bodies never return.
    const c=move.bond||move.id==='hand'&&!volley?move.c:volley?.clip||support&&gesture(rank,support)||idle(rank)
    if(!c)return {time:t,id:move.id,c:null,i:0,x:70,y:387,ground:387,h:0,u:0,hand:[77,353],release:null}
    const elapsed=volley?clamp(c.releaseMs+(t-volley.at)*1000,0,c.ms):(t-move.t)*1000
    const i=frame(c,still?0:elapsed),hand=c.hand[i],scale=bodyScale(c,i,84)
    const x=70,y=387
    return {time:t,id:volley?'sword':move.id,gesture:volley?.id,release:volley?.released?volley.last:null,c,i,x,y,ground:y,h:0,
     u:elapsed/c.ms,hand:[x+(hand[0]-c.pivot[0])*scale,y+(hand[1]-c.pivot[1])*scale]}
   }
   const {id,c,x,lane,end,to}=move
   const ms=Math.max(0,(t-move.t)*1000),u=clamp(ms/c.ms,0,1)
   const tele=rank>=2&&['blink','swap','skyfold','echo'].includes(id)
   let p=smooth((u-.1)/.76),xx=x+(end-x)*p
   if(id==='retreat')xx=x+(end-x)*smooth(u/.74)
   if(id==='rebound')xx=x+18*Math.sin(2*Math.PI*u)
   if(id==='echo')xx=x+34*(tele?Number(u>=.45&&u<.82):Math.sin(Math.PI*u))
   else if(tele)xx=u<.45?x:end
   if(id==='signature'){
    if(rank===0)xx-=26*Math.sin(Math.PI*u)
    if(rank===1)xx+=17*Math.sin(2*Math.PI*u)
    if(rank===2)xx+=26*Math.sin(2*Math.PI*u)
    if(rank>=3)xx=u<.32?x:u<.6?x+34:end
   }
   const v=clamp((u-.13)/.7,0,1)
   let h=c.height*4*v*(1-v)
   if(id==='signature'&&rank===1)h=c.height*Math.abs(Math.sin(2*Math.PI*v))
   if(tele&&id==='skyfold')h=u<.45?0:c.height*(1-smooth((u-.45)/.42))
   if(!['vault','skyfold','signature','finisher','escape'].includes(id))h=0
   else h*=.72
   if(still)h=0
   const ground=anchor?anchor.y:lane+(to-lane)*p
   xx=anchor?anchor.x:clamp(still?end:xx,42,Math.max(42,Math.min(limit,move.limit)))
   let pose=c,name=id,elapsed=ms
   if(volley&&t<=volley.last+.49){
    pose=volley.clip;name='sword'
    // Keep the extended hand through staggered blades, then recover once.
    const age=t-volley.last
    // Hold the pointing frame across gaps up to 290 ms between blades.
    elapsed=t<volley.at?Math.max(0,pose.releaseMs+1000*(t-volley.at)):
     pose.releaseMs+(pose.ms-pose.releaseMs)*clamp((age-.30)/.19,0,1)
   }
   const i=frame(pose,still?0:elapsed),y=ground-h,hand=pose.hand[i]
   const scale=(anchor?.size||84)/128
   const hide=pose===c&&!still&&tele&&u>=.39&&u<.49
   return {time:t,id:name,c:pose,u:pose===c?u:elapsed/pose.ms,i,x:xx,y,h,ground,hide,tele:pose===c&&tele,hand:[xx+(hand[0]-64)*scale*(anchor?.flip?-1:1),y+(hand[1]-111)*scale]}
  }
  function draw(ctx,s,size=84,flip=false,still=false,anchored=false){
   if(!s?.c)return false
   const {id,c,u,i,x,y,ground,tele}=s
   const fx=(key,age,xx,yy,ratio=.88)=>{
    const clip=sets.fx[key]
    if(age>=0&&age<clip.ms)sprite(ctx,clip,frame(clip,age),xx,yy,size*ratio,flip)
   }
   if(!still){
    if(tele){
     if(!anchored)fx('dissolve',(u-.27)*c.ms,move.x,move.lane-size*.37)
     fx('condense',(u-.45)*c.ms,x,y-size*.37)
    }
    if(!anchored&&rank>=3&&u>.35&&u<.9&&(tele||id==='signature')){
     sprite(ctx,c,1,move.x,move.lane,size,flip,.23)
     if(rank===4&&id==='signature'&&u>.6)sprite(ctx,c,3,move.x+34,move.lane-40,size,flip,.17)
    }
    if(s.h>0||['vault','skyfold','signature','finisher','escape'].includes(id)){
     fx('dust',(u-.08)*c.ms,anchored?x:move.x,anchored?ground:move.lane)
     fx('ripple',(u-.8)*c.ms*2,x,ground)
    }
   }
   const drawn=s.hide||sprite(ctx,c,i,x,y,size,flip)
   if(!still&&!s.hide&&c.releaseMs!=null&&['sword','signature','charm','relic','finisher'].includes(id)){
    const elapsed=id==='sword'?(volley.released?(s.time-volley.last)*1000:-1):u*c.ms-c.releaseMs
    if(elapsed>=0&&elapsed<180)fx('condense',elapsed*1.3,...s.hand,.36)
   }
   return drawn
  }
  return {update,sample,draw,reset,sword,hand}
 }
 return {create,frame}
})()
