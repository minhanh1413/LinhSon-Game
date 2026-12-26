// Màn giới thiệu boss trước trận Vấn Đạo: vệt mực quét ngang, boss hiện ra, tên và cảnh giới.
// Gặp ải lần đầu chạy 2,6 giây, đánh lại chỉ 0,8 giây, chạm màn hình là vào trận ngay.
window.LinhGioiThieu=(()=>{
 const W=360,H=640,GROUND=404,BAND=497,KEY='linhson.boss-seen',ink='bo-vet-muc',solid='bo-vet-day'
 const slots=()=>window.LinhSlots,painted=()=>!!slots()?.has(ink)
 const urls=()=>painted()?[ink,solid].filter(n=>slots().has(n)).map(n=>slots().url(n)):[]
 const ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
 const seen=()=>{try{return +localStorage.getItem(KEY)||0}catch{return 0}}
 const remember=floor=>{try{if(floor>seen())localStorage.setItem(KEY,floor)}catch{}}
 // Bậc cảnh giới đếm liền từ Luyện Khí tầng 1, để so hai bên hơn kém mấy bậc.
 const rung=v=>RoadCore.ranks.slice(0,v.realm).reduce((n,row)=>n+row.length,0)+RoadCore.ranks[v.realm].findIndex(r=>r.name===v.name)
 function compare(boss,mine){
  const d=rung(boss)-rung(mine)
  return d>0?['over','Hơn ngươi '+d+' bậc']:d<0?['under','Kém ngươi '+-d+' bậc']:['even','Ngang cảnh giới']
 }
 // foe là P.tower(ải), mine là P.stats(), stage là bộ vẽ Vấn Đạo (vanDaoArt).
 function play({foe,floor,mine,full=floor>seen()},done,stage,{root=document.getElementById('road')?.parentNode||document.body,still=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
  remember(floor)
  const [kind,gap]=compare(foe.stats,mine),end=full?2.6:.8,OUT=.35
  const node=document.createElement('section')
  node.className='bossIntro'+(full?'':' quick')+(still?' still':'');node.setAttribute('aria-label',foe.name+', '+foe.stats.name)
  node.innerHTML='<div class="biFrame"><canvas width="720" height="1280"></canvas><div class="biText"><div class="biName"><h2>'+foe.name+'</h2><i class="biSeal">Ải<b>'+floor+'</b></i></div><strong class="'+kind+'">'+foe.stats.name+' <small>'+gap+'</small></strong>'+
   (full?'<p><b>'+foe.skill+':</b> '+foe.hint+'</p>':'')+'</div></div><button class="biSkip" aria-label="Vào trận ngay"><span>Chạm để vào trận</span></button>'
  root.append(node)
  const c=node.querySelector('canvas').getContext('2d'),text=node.querySelector('.biText')
  const cue=id=>{if(!document.hidden)window.LS?.sound(id)}
  let t=0,last=0,frame=0,over=false,step=0
  // Vệt mực chạy ngang, đứng yên bằng tấm nét cao, rồi rút về phải.
  const inkArt=name=>slots()?.has(name)?window.LinhLoad?.image(slots().url(name)):null
  function stroke(){
   const leave=Math.max(0,(t-end+OUT)/OUT),img=inkArt(ink),day=inkArt(solid),size=590
   if(!img?.naturalWidth)return
   if(!leave&&(still||t>=.3)&&day?.naturalWidth)return c.drawImage(day,-60,BAND-size/4,size,size/2)
   const n=leave?10+Math.min(5,Math.floor(leave*6)):still?6:Math.min(5,Math.floor(t*20))
   c.drawImage(img,n%4*512,Math.floor(n/4)*512,512,512,-60,BAND-size/4,size,size/2)
  }
  function paint(){
   c.setTransform(2,0,0,2,0,0)
   const gone=still?0:ease((t-end+OUT)/OUT)
   backdrop(gone)
   stage.portrait(c,foe.index,Math.max(0,t-.15),190,GROUND,still?1:Math.min(1,Math.max(0,t-.15)*5)*(1-gone))
   stroke()
  }
  // Khi sương đã đầy thì nền đứng yên, vẽ một lần rồi chép lại.
  let calm=null
  function backdrop(gone){
   const settled=!gone&&(still||t>=.25)
   if(settled&&calm)return c.drawImage(calm,0,0,W,H)
   stage.ground(c)
   // Nền chìm vào sương để boss nổi lên, kể cả boss màu đen.
   const mist=c.createRadialGradient(190,GROUND-120,60,190,GROUND-120,420),k=(1-gone)*(still?1:ease(t/.25))
   mist.addColorStop(0,'rgba(248,241,223,'+.86*k+')');mist.addColorStop(.55,'rgba(238,228,204,'+.7*k+')');mist.addColorStop(1,'rgba(96,88,68,'+.62*k+')')
   c.fillStyle=mist;c.fillRect(0,0,W,H)
   if(settled){calm=document.createElement('canvas');calm.width=c.canvas.width;calm.height=c.canvas.height;calm.getContext('2d').drawImage(c.canvas,0,0)}
  }
  function tick(dt){
   t+=dt
   if(!step){step=1;cue('swing')}
   if(step===1&&t>=(full?.55:.2)){step=2;cue('break')}
   text.classList.toggle('on',t>=.2&&t<end-OUT)
   if(t>=end)return finish()
   paint()
  }
  function finish(){
   if(over)return
   over=true;cancelAnimationFrame(frame);node.classList.add('leaving');setTimeout(()=>node.remove(),300);done?.()
  }
  node.querySelector('.biSkip').onclick=e=>{e.stopPropagation();finish()}
  function loop(now){
   if(over)return
   frame=requestAnimationFrame(loop)
   const dt=Math.min(.05,(now-(last||now))/1000);last=now
   if(!document.hidden)tick(dt)
  }
  paint();frame=requestAnimationFrame(loop)
  return {end,tick,finish,hold:()=>cancelAnimationFrame(frame)}
 }
 return {play,urls,compare}
})()
