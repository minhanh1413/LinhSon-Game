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
 // Full-body sheets: hero-strike-rN holds four attacks, hero-rest-rN an idle loop
 // above a kneeling bow (js/cung-bai.js). Until a realm's file exists, its older clips keep playing.
 // Palm at frames 3 and 4 of each row, relative to the feet in the 256 px cell.
 const kinds=['throw','slam','sweep','power']
 const palms=[
  [[93,-125,93,-126],[70,-124,67,-56],[67,-99,83,-132],[67,-126,67,-126]],
  [[94,-121,89,-123],[69,-86,57,-59],[70,-72,95,-131],[70,-123,71,-121]],
  [[86,-122,82,-122],[63,-135,68,-106],[83,-94,75,-133],[66,-121,67,-121]],
  [[88,-121,86,-120],[61,-65,71,-77],[78,-125,81,-125],[69,-120,69,-119]],
  [[96,-128,95,-129],[76,-68,71,-65],[77,-134,81,-135],[70,-108,71,-128]]
 ]
 const attackFor={cut:'slam',converge:'slam',sweep:'sweep',dance:'sweep',array:'power',seal:'power',burst:'power'}
 const painted={}
 // order and times replace the plain left-to-right play of a row; the palm leaves at release.
 function sheet(name,row,ms,hand,loop=false,n=8,order=null,times=null,release=null){
  if(!window.LinhSlots?.has(name))return null
  const src=window.LinhSlots.url(name)
  if(!window.LinhLoad.image(src).naturalWidth)return null
  return painted[name+row]??={sheet:name,src,row,cols:8,cell:256,pivot:[128,221],frames:order||Array.from({length:n},(_,i)=>i),
   frameMs:times||Array(n).fill(ms/n),ms,loop,releaseMs:release??(loop?null:n>8?ms/2:ms*3/8),bodyPx:Array(n).fill(200),
   hand:Array.from({length:n},(_,i)=>{const [x,y]=hand[i]||hand[0];return [128+x,221+y]})}
 }
 const strike=(rank,id,row=kinds.indexOf(attackFor[id]||'throw'))=>{
  const [a,b,c,d]=palms[rank][row],rest=[22,-92]
  return sheet('hero-strike-r'+rank,row,600,[rest,rest,[a/2,b],[a,b],[c,d],[c/2,d],rest,rest])
 }
 // One body for each art, so a glance tells them apart. hero-ngu-rN: blades answer a pointing
 // finger, charms are flung at the sky. hero-tay-rN: three palms. Sixteen frames run over two rows.
 // Hand positions are where the fingertips are on the frame that lets go.
 const rest=[22,-92]
 const tips=[[107,-125],[95,-125],[85,-125],[89,-125],[91,-125]]
 const flung=[[-21,-209],[-21,-196],[-21,-189],[-21,-190],[-21,-188]]
 const reach=[[[89,-128],[96,-98],[85,-122]],[[81,-124],[67,-121],[75,-118]],[[83,-122],[90,-112],[85,-119]],[[90,-116],[77,-103],[78,-115]],[[84,-121],[76,-59],[85,-119]]]
 const sum=times=>times.reduce((a,b)=>a+b,0)
 // hit is the frame of release or contact; the frames before it add up to the wind-up.
 function act(name,row,times,hit,at,draw=null){
  const n=times.length
  return sheet(name,row,sum(times),Array.from({length:n},(_,i)=>i>=hit&&i<hit+5?at:i<hit&&draw?draw[i]:rest),false,n,null,times,sum(times.slice(0,hit)))
 }
 const point=rank=>act('hero-ngu-r'+rank,0,[20,35,40,40,45,45,45,120,70,70,70,70,50,50,45,45],7,tips[rank])
 const toss=rank=>act('hero-ngu-r'+rank,2,[25,55,60,60,60,65,55,90,60,60,60,60,70,50,45,45],7,flung[rank])||strike(rank,null,1)
 // Where the qi gathers on each frame before the push: the raised palm, the hand drawn back, both hands at the belt.
 const gathers=[[[22,-92],[4,-84],[47,-110]],[[22,-92],[4,-84],[-60,-116]],
  [[22,-92],[-13,-84],[-10,-84],[-6,-84],[6,-86],[60,-92],[83,-112]]]
 // The wind-up is long enough to watch the qi grow. A whole blow still fits between two blows.
 const palmMs=[[50,80,100,110,90,60,50,40],[60,110,130,110,90,60,40,40],[50,60,70,80,90,90,80,90,60,50,40,20,10,10,10,20]]
 const palm=(rank,kind)=>{
  const k=['throw','sweep','power'].indexOf(kind)
  return act('hero-tay-r'+rank,k,palmMs[k],k===2?7:3,reach[rank][k],gathers[k])
 }
 const gesture=(rank,id)=>id==='seal'&&toss(rank)||point(rank)||strike(rank,null,0)||window.SwordClips?.['r'+rank]?.[id]
 const idle=rank=>sheet('hero-rest-r'+rank,0,1280,[[22,-92]],true)
 // Long cast of a bonded relic, one sheet per realm. Nothing else may cut it short.
 // The wheel comes back to the hand, so that cast runs longer.
 const bonded=(rank,file)=>sheet('hero-bao-r'+rank+'-'+file,0,file==='luan'?2200:1600,[[22,-92]],false,16)
 // The six great arts of the high manuals: a seal and a point to the sky, or both palms pushed out.
 const great=(rank,push)=>act('hero-chieu-r'+rank,push?2:0,push?[40,45,50,55,60,60,55,45,45,110,80,70,60,55,50,50]:[40,40,45,45,50,50,50,50,55,60,120,80,70,60,50,50],push?9:10,push?[102,-115]:[95,-85])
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
    const clip=gesture(rank,id)||sets['r'+rank].sword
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
  function hand(t,kind,armed=false,pace=1){
   if(!grounded||rank<0||!move||move.bond&&t<move.until)return null
   if(volley&&!(volley.released&&t-volley.at>=.32)||!['guard','hand'].includes(move.id)&&t-move.t<(move.id==='charm'?.72:.35))return null
   // On the older sheet a lone finger belongs to the blades, so it becomes a palm.
   const raw=palm(rank,kind)||strike(rank,null,kinds.indexOf(armed&&kind==='throw'?'sweep':kind))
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
    const support={guard:'point',charm:'seal',relic:'burst'}[move.id]
    const waiting=!volley&&move.id==='guard',loop=waiting&&idle(rank)
    const c=move.bond||move.id==='hand'&&!volley?move.c:loop||volley?.clip||(support==='burst'?strike(rank,null,3):0)||gesture(rank,support)||move.c
    const rest=waiting&&!loop&&c.cell!==128
    const elapsed=volley?clamp(c.releaseMs+(t-volley.at)*1000,0,c.ms):rest?0:(t-move.t)*1000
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
   if(!s)return false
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
  // The breathing pose alone, for the character sheet.
  function rest(ctx,rank,t,x,y,size){
   const c=idle(rank)
   return !!c&&sprite(ctx,c,frame(c,t*1000),x,y,size)
  }
  return {update,sample,draw,reset,sword,hand,rest}
 }
 return {create,frame}
})()
