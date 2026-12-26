// Trắc linh căn: ba câu hỏi, đá sáng lên, xem trước sức mạnh rồi mới nhận.
// Hình riêng nằm ở gói 11 (tl-nen, tl-da, hero-trac-r0, icon-linh-can). Chưa có thì dùng hình sẵn.
window.LinhTracLinh=(()=>{
 const Can=LinhCan,W=360,H=640,GROUND=252,HERO=112,STONE=190
 const base='assets/sprites/',slots=()=>window.LinhSlots
 const moi=name=>slots()?.has(name)?slots().url(name):''
 const scene=()=>({
  bg:moi('tl-nen')||base+'cave18/rooms/dot-pha/bg.webp',floor:moi('tl-nen')?417:476,
  stone:moi('tl-da'),reach:moi('hero-trac-r0'),icon:moi('icon-linh-can'),
  rest:moi('hero-rest-r0'),strike:moi('hero-strike-r0'),gather:moi('rise-gather'),burst:moi('rise-break')})
 const urls=()=>{const v=scene();return [v.bg,v.stone,v.reach,v.icon,v.rest,v.strike,v.gather,v.burst].filter(Boolean)}
 // Nhuộm một sheet theo màu, giữ nguyên nét và độ trong. Mỗi màu chỉ nhuộm một lần.
 const dyed=new Map()
 function dye(img,color){
  if(!img?.naturalWidth)return null
  const key=img.src+color
  if(!dyed.has(key)){
   const o=document.createElement('canvas'),g=o.getContext('2d')
   o.width=img.naturalWidth;o.height=img.naturalHeight
   g.drawImage(img,0,0);g.globalCompositeOperation='color';g.fillStyle=color;g.fillRect(0,0,o.width,o.height)
   g.globalCompositeOperation='destination-in';g.drawImage(img,0,0)
   dyed.set(key,o)
  }
  return dyed.get(key)
 }
 const seal=e=>{
  const v=Can.elements[e],icon=moi('icon-linh-can')
  return icon?'<i class="tlSeal tlArt" style="background-image:url('+icon+');background-position:'+(-4.5-45*e)+'px -4.5px"></i>':'<i class="tlSeal" style="--el:'+v.ink+'">'+v.name+'</i>'
 }
 const label=e=>'<b style="color:'+Can.elements[e].ink+'">'+Can.elements[e].name+'</b>'
 // Bảng sức mạnh, dùng ở đây và ở trang nhân vật.
 const table=r=>'<ul class="tlPerks">'+Can.perks(r).map(p=>p.name?'<li>'+seal(p.el)+'<span>'+label(p.el)+' · '+p.hand+'<small>'+p.work+'</small></span></li>':'<li class="tlPlus"><span>'+p.text+'</span></li>').join('')+'</ul>'
 function play(done,{later=false,root=document.getElementById('road')?.parentNode||document.body,still=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
  if(window.LinhLoad?.ensure?.('Đá trắc linh',urls(),()=>start()))return
  start()
  function start(){
   const art=scene(),node=document.createElement('section')
   node.className='tracLinh';node.setAttribute('aria-label','Trắc linh căn')
   node.innerHTML='<canvas width="720" height="1280"></canvas>'+(later?'<button class="tlLater">Để sau</button>':'')+'<div class="tlPanel" aria-live="polite"></div>'
   root.append(node)
   const c=node.querySelector('canvas').getContext('2d'),panel=node.querySelector('.tlPanel')
   const img=src=>src?window.LinhLoad.image(src):null
   const cue=id=>{if(!document.hidden)window.LS?.sound(id)}
   let t=0,last=0,frame=0,over=false,step=-1,lit=[],glowAt=-9,ritual=-1,result=null
   const answers=[]
   const timers=[],wait=(fn,ms)=>timers.push(setTimeout(fn,ms))
   function cell(m,cols,rows,i,x,y,size,ax=.5,ay=.5,alpha=1){
    const iw=m?.naturalWidth||m?.width
    if(!iw)return
    const w=iw/cols,h=(m.naturalHeight||m.height)/rows,hh=size*h/w
    c.globalAlpha=Math.max(0,Math.min(1,alpha));c.drawImage(m,i%cols*w,Math.floor(i/cols)*h,w,h,x-size*ax,y-hh*ay,size,hh);c.globalAlpha=1
   }
   // Màu đang sáng trên đá: câu hỏi thì theo hệ vừa chọn, lúc trắc thì lần lượt từng hệ.
   function color(){
    if(ritual>=0&&result){const u=(t-ritual)/2.2,el=result.el;return Can.elements[el[Math.min(el.length-1,Math.floor(u*el.length))]].color}
    return lit.length?Can.elements[lit[lit.length-1]].color:'#7fae96'
   }
   function paint(){
    c.setTransform(2,0,0,2,0,0);c.fillStyle='#efe6cf';c.fillRect(0,0,W,H)
    const bg=img(art.bg)
    if(bg?.naturalWidth)c.drawImage(bg,0,GROUND-art.floor,W,H)
    const now=color(),u=ritual>=0?t-ritual:0,strength=ritual>=0?Math.min(1,.4+u*.35):lit.length?Math.max(.45,1-(t-glowAt)*.4):.55
    const g=c.createRadialGradient(STONE,GROUND-62,6,STONE,GROUND-62,130)
    g.addColorStop(0,now);g.addColorStop(1,now+'00');c.globalAlpha=strength*.5;c.fillStyle=g;c.fillRect(0,GROUND-200,W,270);c.globalAlpha=1
    c.fillStyle='#1d2a2222'
    for(const [x,r] of [[HERO,24],[STONE,30]]){c.beginPath();c.ellipse(x,GROUND+1,r,r*.22,0,0,7);c.fill()}
    if(art.stone){
     const m=img(art.stone),i=ritual>=0?Math.min(15,Math.floor(u*7)):lit.length?4+Math.floor(Math.min(1,(t-glowAt)*2)*3):Math.floor(t*4)%4
     cell(m,4,4,i,STONE,GROUND,236,.5,440/512)
     if(m?.naturalWidth)cell(dye(m,now),4,4,i,STONE,GROUND,236,.5,440/512,strength)
    }else{
     // Chưa có đá: một vòng linh khí tụ trên bệ, cùng chỗ và cùng cỡ.
     const m=img(art.gather)
     if(m?.naturalWidth)cell(dye(m,now),8,2,still?8:Math.floor(t*(ritual>=0?16:9))%16,STONE,GROUND-62,150,.5,.5,.35+strength*.65)
    }
    if(ritual>=0&&art.reach)cell(img(art.reach),8,2,Math.min(11,Math.floor(u*9)),HERO,GROUND,146,.5,221/256)
    else if(ritual>=0&&art.strike)cell(img(art.strike),8,4,Math.min(4,Math.floor(u*8)),HERO,GROUND,146,.5,221/256)
    else cell(img(art.rest),8,2,still?0:Math.floor(t*6.25)%8,HERO,GROUND,146,.5,221/256)
    if(ritual>=0&&u>2.2&&u<3&&!still){const m=img(art.burst);if(m?.naturalWidth)cell(dye(m,now),8,2,Math.min(15,Math.floor((u-2.2)*20)),STONE,GROUND-62,260)}
   }
   const option=(i,mark,text,small='')=>'<button data-tl="'+i+'">'+mark+'<span>'+text+(small?'<small>'+small+'</small>':'')+'</span></button>'
   const dots=n=>'<div class="tlDots" aria-label="Câu '+(n+1)+' trên 3">'+(n?'<button class="tlBack" data-tl="back">‹ Câu trước</button>':'')+[0,1,2].map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</div>'
   function ask(n){
    step=n
    const rows=n===2?Can.kinds.map((v,i)=>option(i,'',v.path,v.name+': '+v.note)):Can.elements.map((v,i)=>option(i,seal(i),label(i)+' · '+(n?v.power:v.lack)))
    panel.className='tlPanel ask'+n
    panel.innerHTML=dots(n)+'<h2>'+['Kiếp trước ta ngã xuống vì thiếu điều gì?','Kiếp này muốn nắm sức nào trước?','Đường tu lần này đi thế nào?'][n]+'</h2><div class="tlList">'+rows.join('')+'</div>'
    panel.scrollTop=0
   }
   function touch(){
    panel.className='tlPanel hush';panel.innerHTML='<p>Đặt tay lên đá trắc linh…</p>'
    result=Can.choose(...answers);ritual=t;cue('rise')
    wait(()=>cue('bell'),2200);wait(show,still?600:3000)
   }
   function show(){
    if(over)return
    step=3;panel.className='tlPanel tlResult'
    panel.innerHTML='<h2>'+Can.title(result)+'</h2>'+(result.kind===1?'<div class="tlEls">'+result.el.map(seal).join('')+'</div>':'')+table(result)+
     '<div class="tlEnd"><button data-tl="take" class="on">Nhận linh căn này</button><button data-tl="again">Chọn lại</button></div><p class="tlNote">Nhận rồi sẽ theo suốt kiếp này.</p>'
    panel.scrollTop=0
   }
   panel.onclick=e=>{
    const b=e.target.closest('[data-tl]')
    e.stopPropagation()
    if(!b||over)return
    const v=b.dataset.tl
    if(v==='take'){cue('bell');return finish(result)}
    if(v==='again'){answers.length=0;lit=[];ritual=-1;result=null;cue('paper');return ask(0)}
    if(v==='back'){answers.pop();lit.pop();cue('paper');return ask(step-1)}
    answers.push(+v);cue('cast')
    if(step<2){lit.push(+v);glowAt=t;ask(step+1)}else touch()
   }
   function finish(r){
    if(over)return
    over=true;cancelAnimationFrame(frame);timers.forEach(clearTimeout);dyed.clear();node.classList.add('leaving')
    setTimeout(()=>node.remove(),500);done?.(r)
   }
   if(later)node.querySelector('.tlLater').onclick=e=>{e.stopPropagation();finish(null)}
   function loop(now){
    if(over)return
    frame=requestAnimationFrame(loop)
    if(document.hidden){last=now;return}
    t+=Math.min(.05,(now-(last||now))/1000);last=now;paint()
   }
   panel.className='tlPanel hush';panel.innerHTML='<p>Đá trắc linh không hỏi tên. Nó chỉ hỏi ba điều.</p>'
   wait(()=>ask(0),still?300:2000)
   frame=requestAnimationFrame(loop)
  }
 }
 return {play,urls,dye,seal,table}
})()
