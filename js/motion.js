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
 function sprite(ctx,c,i,x,y,size,flip,alpha=1,pose=null){
  const img=window.LinhLoad.image(c.src||'assets/sprites/motion/'+c.sheet+'.webp')
  // Sheets outside the boot queue arrive on first use.
  if(!img.naturalWidth){if(!img.src)img.src=c.src||'assets/sprites/motion/'+c.sheet+'.webp';return false}
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y+(pose?.bob||0))
  const cell=c.cell||128,scale=bodyScale(c,i,size),sx=pose?.sx||1,sy=pose?.sy||1
  ctx.scale(flip?-scale*sx:scale*sx,scale*sy)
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
  [[59,-89,62,-91],[48,-132,54,-41],[67,-121,69,-130],[63,-108,46,-124]],
  [[94,-121,89,-123],[69,-86,57,-59],[70,-72,95,-131],[70,-123,71,-121]],
  [[86,-122,82,-122],[63,-135,68,-106],[83,-94,75,-133],[66,-121,67,-121]],
  [[88,-121,86,-120],[61,-65,71,-77],[78,-125,81,-125],[69,-120,69,-119]],
  [[96,-128,95,-129],[76,-68,71,-65],[77,-134,81,-135],[70,-108,71,-128]]
 ]
 const attackFor={cut:'slam',converge:'slam',sweep:'sweep',dance:'sweep',array:'power',seal:'power',burst:'power'}
 const painted={}
 // Luyện Khí chibi sheets sit a little shorter on the thrust and overhead rows so the sword stays in the cell.
 const tall=(name,row)=>!name.endsWith('-r0')?200:name.startsWith('hero-strike-r0')?(row===0?173:row===1?179:202):202
 // order and times replace the plain left-to-right play of a row; the palm leaves at release.
 function sheet(name,row,ms,hand,loop=false,n=8,order=null,times=null,release=null){
  if(!window.LinhSlots?.has(name))return null
  const src=window.LinhSlots.url(name)
  if(!window.LinhLoad.image(src).naturalWidth)return null
  return painted[name+row]??={sheet:name,src,row,cols:8,cell:256,pivot:[128,221],frames:order||Array.from({length:n},(_,i)=>i),
   frameMs:times||Array(n).fill(ms/n),ms,loop,releaseMs:release??(loop?null:n>8?ms/2:ms*3/8),bodyPx:Array(n).fill(tall(name,row)),
   hand:Array.from({length:n},(_,i)=>{const [x,y]=hand[i]||hand[0];return [128+x,221+y]})}
 }
 const strike=(rank,id,row=kinds.indexOf(attackFor[id]||'throw'))=>{
  const [a,b,c,d]=palms[rank][row],rest=rank? [22,-92]:[30,-54]
  return sheet('hero-strike-r'+rank,row,600,[rest,rest,[a/2,b],[a,b],[c,d],[c/2,d],rest,rest])
 }
 // One body for each art, so a glance tells them apart. hero-ngu-rN: blades answer a pointing
 // finger, charms are flung at the sky. hero-tay-rN: three palms. Sixteen frames run over two rows.
 // Hand positions are where the fingertips are on the frame that lets go.
 const rest=[22,-92]
 const tips=[[78,-141],[95,-125],[85,-125],[89,-125],[91,-125]]
 const flung=[[49,-190],[-21,-196],[-21,-189],[-21,-190],[-21,-188]]
 const reach=[[[50,-132],[58,-129],[42,-128]],[[81,-124],[67,-121],[75,-118]],[[83,-122],[90,-112],[85,-119]],[[90,-116],[77,-103],[78,-115]],[[84,-121],[76,-59],[85,-119]]]
 const sum=times=>times.reduce((a,b)=>a+b,0)
 // hit is the frame of release or contact; the frames before it add up to the wind-up.
 function act(name,row,times,hit,at,draw=null,idle=rest){
  const n=times.length
  return sheet(name,row,sum(times),Array.from({length:n},(_,i)=>i>=hit&&i<hit+5?at:i<hit&&draw?draw[i]:idle),false,n,null,times,sum(times.slice(0,hit)))
 }
 const pointMs=[20,35,40,40,45,45,45,120,70,70,70,70,50,50,45,45]
 const pointR0=[24,34,40,42,46,48,46,110,62,58,70,68,52,48,42,40]
 const tossMs=[25,55,60,60,60,65,55,90,60,60,60,60,70,50,45,45]
 // Charm stays painted through the raise; it leaves on frame 10 of the chibi toss.
 const tossR0=[36,48,52,54,58,60,56,70,52,50,42,58,54,48,44,42]
 const point=rank=>act('hero-ngu-r'+rank,0,rank?pointMs:pointR0,7,tips[rank],null,rank?rest:[32,-68])
 const toss=rank=>act('hero-ngu-r'+rank,2,rank?tossMs:tossR0,rank?7:10,flung[rank],null,rank?rest:[32,-68])||strike(rank,null,1)
 // Where the qi gathers on each frame before the push: the raised palm, the hand drawn back, both hands at the belt.
 const gathers=[[[22,-92],[4,-84],[47,-110]],[[22,-92],[4,-84],[-60,-116]],
  [[22,-92],[-13,-84],[-10,-84],[-6,-84],[6,-86],[60,-92],[83,-112]]]
 const gathersR0=[[[32,-68],[60,-128],[58,-130]],[[32,-68],[46,-120],[50,-122]],
  [[32,-68],[51,-100],[58,-100],[58,-106],[56,-109],[54,-130],[56,-130]]]
 // The wind-up is long enough to watch the qi grow. A whole blow still fits between two blows.
 const palmMs=[[50,80,100,110,90,60,50,40],[60,110,130,110,90,60,40,40],[50,60,70,80,90,90,80,90,60,50,40,20,10,10,10,20]]
 const palmR0=[[55,85,105,70,55,50,45,40],[60,100,120,80,60,50,40,40],[55,65,75,85,90,85,70,55,50,45,40,35,30,40,40,35]]
 const palm=(rank,kind)=>{
  const k=['throw','sweep','power'].indexOf(kind)
  return act('hero-tay-r'+rank,k,rank?palmMs[k]:palmR0[k],k===2?(rank?7:8):3,reach[rank][k],rank?gathers[k]:gathersR0[k],rank?rest:[32,-68])
 }
 const gesture=(rank,id)=>id==='seal'&&toss(rank)||point(rank)||strike(rank,null,0)||window.SwordClips?.['r'+rank]?.[id]
 const idle=rank=>sheet('hero-rest-r'+rank,0,1280,[rank?[22,-92]:[32,-68]],true)
 // Long cast of a bonded relic, one sheet per realm. Nothing else may cut it short.
 // The wheel comes back to the hand, so that cast runs longer.
 const bonded=(rank,file)=>sheet('hero-bao-r'+rank+'-'+file,0,file==='luan'?2200:1600,[rank?[22,-92]:[32,-68]],false,16)
 // The six great arts of the high manuals: a seal and a point to the sky, or both palms pushed out.
 const great=(rank,push)=>act('hero-chieu-r'+rank,push?2:0,push?[40,45,50,55,60,60,55,45,45,110,80,70,60,55,50,50]:[40,40,45,45,50,50,50,50,55,60,120,80,70,60,50,50],push?9:10,push?[102,-115]:[95,-85])
 // Paths follow the order of the twelve curves in road.js.
 const gestures=['cut','point','sweep','guide','orbit','dance','array','seal','remote','converge','recall','burst']
 const breathe=(t,size,still)=>{
  if(still)return {bob:0,sx:1,sy:1}
  const w=Math.sin(t*Math.PI*2/1.28)
  return {bob:w*size*.018,sx:1-w*.008,sy:1+w*.014}
 }
 const live=(c,elapsed,t,size,still,idlePose)=>{
  if(still)return {bob:0,sx:1,sy:1}
  if(idlePose||c.loop)return breathe(t,size,false)
  if(c.releaseMs==null)return {bob:0,sx:1,sy:1}
  const rel=c.releaseMs,u=elapsed/Math.max(1,c.ms)
  if(elapsed<rel){
   const k=smooth(elapsed/Math.max(1,rel))
   return {bob:k*size*.01,sx:1+k*.028,sy:1-k*.04}
  }
  const after=(elapsed-rel)/Math.max(1,c.ms-rel)
  if(after<.2)return {bob:-size*.012,sx:.972,sy:1.045}
  if(after>.78){
   const k=smooth((after-.78)/.22)
   return {bob:k*size*.008,sx:1+k*.02,sy:1-k*.03}
  }
  return {bob:Math.sin(u*Math.PI)*size*.006,sx:1,sy:1}
 }
 function create(grounded=false){
  let volley=null,lastAir=-Infinity,pointed=-Infinity
  let rank=-1,move,turn=0,evade=0,nextEvade=0,nextSpecial=0,lastCast=-1,lastSkill=-1
  let fade=null
  function reset(){volley=null;pointed=-Infinity;lastAir=-Infinity;rank=-1;move=null;turn=evade=nextEvade=nextSpecial=0;lastCast=lastSkill=-1;fade=null}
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
    // Keep a predicted wind-up instead of snapping to the release frame.
    if(!lead&&volley&&!volley.released&&volley.clip===clip){
     volley.released=true;volley.last=t;volley.wound=true;pointed=t
     return
    }
    volley={at:t+lead,last:t+lead,released:!lead,clip,id,wound:!!lead}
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
   if(!lead&&volley&&!volley.released&&volley.clip===clip){
    volley.released=true;volley.last=t;volley.wound=true
    return
   }
   volley={at,last:at,released:lead===0,clip,wound:lead>0}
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
    if(volley){
     const span=volley.released?(volley.wound?(volley.clip.ms-volley.clip.releaseMs)/1000:volley.clip.ms/1000):.04
     if(t>(volley.released?volley.last:volley.at)+span)volley=null
    }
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
   if(['escape','vault','signature','finisher'].includes(id))lastAir=t
   start(id,Math.max(move.until,t-.1),x,move.to,limit)
  }
  function swordElapsed(c,t){
   if(!volley.released)return clamp(c.releaseMs+(t-volley.at)*1000,0,c.releaseMs)
   if(volley.wound)return clamp(c.releaseMs+(t-volley.at)*1000,0,c.ms)
   return clamp((t-volley.at)*1000,0,c.ms)
  }
  function sample(t,limit=155,still=false,anchor=null){
   if(!move)return null
   if(grounded){
    // Keep the same costume and empty hands between volleys, including support casts.
    const support={guard:'point',charm:'seal',relic:'burst'}[move.id]
    const waiting=!volley&&move.id==='guard',loop=waiting&&idle(rank)
    const c=move.bond||move.id==='hand'&&!volley?move.c:loop||volley?.clip||(support==='burst'?strike(rank,null,3):0)||gesture(rank,support)||move.c
    const rest=waiting&&!loop&&c.cell!==128
    const elapsed=volley?swordElapsed(c,t):rest?0:(t-move.t)*1000
    const i=frame(c,still?0:elapsed),hand=c.hand[i],scale=bodyScale(c,i,84)
    const pose=live(c,elapsed,t,84,still,!!loop||rest)
    const x=70,y=387
    return {time:t,id:volley?'sword':move.id,gesture:volley?.id,release:volley?.released?volley.last:null,c,i,x,y,ground:y,h:0,
     u:elapsed/c.ms,elapsed,...pose,hand:[x+(hand[0]-c.pivot[0])*scale*pose.sx,y+pose.bob+(hand[1]-c.pivot[1])*scale*pose.sy]}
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
    elapsed=!volley.released||t<volley.at?Math.max(0,pose.releaseMs+1000*(t-volley.at)):
     volley.wound?pose.releaseMs+(pose.ms-pose.releaseMs)*clamp((age-.30)/.19,0,1):
     clamp((t-volley.at)*1000,0,pose.ms)
   }
   const i=frame(pose,still?0:elapsed),y=ground-h,hand=pose.hand[i]
   const scale=pose.bodyPx?bodyScale(pose,i,anchor?.size||84):(anchor?.size||84)/128
   const hide=pose===c&&!still&&tele&&u>=.39&&u<.49
   const livePose=live(pose,elapsed,t,anchor?.size||84,still,pose.loop)
   return {time:t,id:name,c:pose,u:pose===c?u:elapsed/pose.ms,elapsed,i,x:xx,y,h,ground,hide,tele:pose===c&&tele,...livePose,
    hand:[xx+(hand[0]-(pose.pivot?.[0]||64))*scale*livePose.sx*(anchor?.flip?-1:1),y+livePose.bob+(hand[1]-(pose.pivot?.[1]||111))*scale*livePose.sy]}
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
   let drawn=s.hide
   if(!s.hide){
    const pose=still?null:{bob:s.bob,sx:s.sx,sy:s.sy}
    if(!still&&fade&&s.time-fade.t<.09&&(fade.c!==c||fade.i!==i)){
     const k=smooth((s.time-fade.t)/.09)
     sprite(ctx,fade.c,fade.i,x,y,size,flip,1-k,fade.pose)
     drawn=sprite(ctx,c,i,x,y,size,flip,k,pose)
    }else drawn=sprite(ctx,c,i,x,y,size,flip,1,pose)
    if(!still){
     if(!fade||fade.c!==c)fade={c,i,t:s.time,pose:{bob:s.bob,sx:s.sx,sy:s.sy}}
     else fade.i=i,fade.pose={bob:s.bob,sx:s.sx,sy:s.sy}
    }
   }
   if(!still&&!s.hide&&c.releaseMs!=null&&['sword','signature','charm','relic','finisher'].includes(id)){
    const elapsed=id==='sword'?(volley.released?(s.time-volley.last)*1000:-1):u*c.ms-c.releaseMs
    if(elapsed>=0&&elapsed<180)fx('condense',elapsed*1.3,...s.hand,.36)
   }
   return drawn
  }
  // The breathing pose alone, for the character sheet.
  function rest(ctx,rank,t,x,y,size){
   const c=idle(rank)
   if(!c)return false
   const still=!t,pose=breathe(t,size,still)
   return sprite(ctx,c,frame(c,still?0:t*1000),x,y,size,false,1,pose)
  }
  return {update,sample,draw,reset,sword,hand,rest}
 }
 return {create,frame}
})()
