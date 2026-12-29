// Đột phá đại cảnh giới: khoảng 9 tới 11 giây, trận đánh tạm dừng, không bao giờ thất bại.
// Kết quả đã tính và lưu trước khi vào phim, nên bỏ qua hay tắt máy giữa chừng không mất gì.
// Mỗi cảnh giới một phim riêng trong `films`, chung máy quay, nhịp tụ khí và bảng kết quả.
window.LinhDotPha=(()=>{
 const W=360,H=640,GROUND=432,X=180,AIR=GROUND-172
 // sit, stand: nhân vật ngồi (áo cũ) và đứng dậy (áo mới). push: chữ trên nút. sheets: hình riêng.
 // open: giây bắt đầu nghẽn thì được chạm. title, card: giây sau khi phá thì đóng tên, hiện bảng.
 // stone: giữa mặt đài đá của nền, theo khung 360x640.
 // front vẽ lúc chưa phá, after vẽ sau lưng người khi đã phá, over vẽ trước mặt.
 const films={
  1:{dir:'tc-',sit:'hero-tc-r0',stand:'hero-tc-r1',sheets:['tc-pha'],stone:432,title:1.35,card:3,
   front({t,cell}){if(t>3.5)cell('tc-pha',Math.min(3,Math.floor((t-3.5)*2)),X,GROUND-52,250,.5,.5,Math.min(.92,(t-3.5)*2.5))},
   after({b,cell,pha}){
    if(b<.12)cell('tc-pha',4,X,GROUND-52,330)
    else if(b<1.7)pha('tc-pha',5+Math.min(4,Math.floor((b-.12)*3.4)),585)
    else pha('tc-pha',b<4?10+Math.min(2,Math.floor((b-1.7)*3)):Math.min(14,13+Math.floor((b-4)*2)),420,b>4.6?1-(b-4.6)*1.5:1)
   }},
  // Kết Đan: linh dịch nén thành viên đan trên đầu, vỏ mực nứt ra, Kim Đan chìm vào đan điền.
  2:{dir:'kd-',sit:'hero-kd-r1',stand:'hero-kd-r2',sheets:['kd-dan','kd-pha'],stone:400,title:1.5,card:3.9,
   front({t,cell}){
    if(t>3.8)cell('kd-pha',Math.min(3,Math.floor((t-3.8)*2.2)),X,AIR,250,.5,260/512)
    else if(t>1.7)cell('kd-dan',t<2.8?Math.floor((t-1.7)*4.5):t<3.35?5+Math.floor((t-2.8)*9):Math.min(12,10+Math.floor((t-3.35)*7)),X,AIR,290,.5,300/512,(t-1.7)*3)
   },
   after({b,cell,pha}){
    if(b>=.12&&b<1.4)pha('kd-pha',5+Math.min(3,Math.floor((b-.12)*3.2)),585)
   },
   over({b,cell}){
    if(b<.12)return cell('kd-pha',4,X,AIR,430,.5,260/512)
    if(b>=1.4&&b<3.3)cell('kd-pha',b<2.5?9+Math.floor((b-1.4)*7)%4:Math.min(15,13+Math.floor((b-2.5)*4)),X,AIR,300,.5,265/512,(b-1.4)*4)
    cell('kd-dan',13+Math.floor(b*7)%3,X,AIR+sink(b,2.4),290,.5,300/512,1-(b-3.1)*4)
   }},
  // Nguyên Anh: mây kiếp tụ lại, sét đầu làm Kim Đan nứt, chạm để đón sét lớn, Nguyên Anh ra đời.
  3:{dir:'na-',sit:'hero-na-r2',stand:'hero-na-r3',sheets:['na-anh','na-kiep'],stone:431,push:'Chạm để đón thiên lôi',open:.7,title:2,card:4.6,
   front({t,cell,pha}){
    if(t>2)pha('na-kiep',t<3.5?Math.min(3,Math.floor((t-2)*3)):t<4.1?4+Math.min(3,Math.floor((t-3.5)*7)):t<4.4?8:2+Math.floor(t*4)%2,585,(t-2)*2)
    if(t>1.7)cell('na-anh',t<3.65?0:Math.min(3,1+Math.floor((t-3.65)*2)),X,AIR,330,.5,280/512,(t-1.7)*2)
   },
   after({b,pha}){if(b<1)pha('na-kiep',b<.08?9:b<.3?10:b<.42?11:Math.min(15,12+Math.floor((b-.42)*7)),585)},
   over({b,cell}){
    const i=b<.4?4+Math.floor(b/.2):b<1.6?6+Math.min(4,Math.floor((b-.4)*4.2)):b<2.1?11:12+Math.floor((b-2.1)*5)%4
    cell('na-anh',i,X,AIR+sink(b,3.1),330,.5,280/512,1-(b-3.85)*4)
   }},
  // Hóa Thần: không gian nứt quanh người, pháp tướng khổng lồ hiện sau lưng rồi thu về thân.
  4:{dir:'ht-',sit:'hero-ht-r3',stand:'hero-ht-r4',sheets:['ht-pha','ht-than'],stone:459,push:'Chạm để phá hư không',title:3.8,card:5,
   front({t,cell}){if(t>3)cell('ht-pha',Math.min(3,Math.floor((t-3)*1.8)),X,GROUND-62,360,.5,280/512,(t-3)*3)},
   after({b,cell,pha}){
    if(b>.8&&b<3.4){
     const i=b<2?Math.min(5,Math.floor((b-.8)*5)):b<3.05?6+Math.min(5,Math.floor((b-2)*5.8)):12
     pha('ht-than',i,540,(b-.8)*3)
    }
    if(b<.12)cell('ht-pha',4,X,GROUND-62,470,.5,280/512)
    else if(b<1.9)pha('ht-pha',5+Math.min(4,Math.floor((b-.12)*2.9)),585,1-(b-1.6)*3.3)
   },
   // Pháp tướng cuộn thành dải sáng rồi nhập vào người.
   over({b,cell}){
    if(b>=1.7&&b<3.4)cell('ht-pha',10+Math.min(5,Math.floor((b-1.7)*3.6)),X,GROUND-62,470,.5,280/512)
    if(b>=3.4&&b<4.1)cell('ht-than',13+Math.min(2,Math.floor((b-3.4)*4.3)),X,GROUND-168+112*ease((b-3.4)/.6),540,.5,281/512)
   }}
 }
 const slots=()=>window.LinhSlots,file=name=>slots()?.url(name)||''
 const names=(v,realm)=>[v.dir+'nen-xa',v.dir+'nen-gan','tc-tu',...v.sheets,v.sit,v.stand,...LinhNguoi.acts.map(a=>LinhNguoi.name(realm,a))]
 const has=realm=>!!films[realm]&&names(films[realm],realm).every(n=>slots()?.has(n))
 const urls=realm=>has(realm)?names(films[realm],realm).map(file):[]
 const ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
 // Viên đan, Nguyên Anh hạ từ trên đầu xuống đan điền, bắt đầu ở giây `from`.
 const sink=(b,from)=>(GROUND-56-AIR)*ease((b-from)/.9)
 // rows: [tên, trước, sau]; colors: màu các hệ linh căn; note: dòng nhắc chặng sau.
 function play({realm,name,rows=[],colors=['#7fae96'],note=''},done,{root=document.getElementById('road')?.parentNode||document.body,still=matchMedia('(prefers-reduced-motion: reduce)').matches,loaded=false}={}){
  if(!loaded&&window.LinhLoad?.ensure?.('Linh khí hội tụ',urls(realm),()=>start()))return
  start()
  function start(){
   const v=films[realm],node=document.createElement('section')
   node.className='dotPha';node.setAttribute('aria-label','Đột phá '+name)
   node.innerHTML='<canvas width="'+360*(window.LinhNet||2)+'" height="'+640*(window.LinhNet||2)+'"></canvas><button class="dpSkip">Bỏ qua</button><button class="dpPush" hidden>'+(v.push||'Chạm để xung quan')+'</button>'
   root.append(node)
   const c=node.querySelector('canvas').getContext('2d'),push=node.querySelector('.dpPush'),skip=node.querySelector('.dpSkip')
   const cue=id=>{if(!document.hidden)window.LS?.sound(id)}
   let t=0,last=0,frame=0,over=false,shown=0,broke=0,stage=0
   const img=n=>window.LinhLoad.image(file(n))
   // Sheet xoáy linh khí nhuộm sẵn theo từng hệ, nhuộm trước khi cần.
   const swirl=colors.map(color=>window.LinhTracLinh?.dye(img('tc-tu'),color)||img('tc-tu'))
   function cell(m,cols,rows,i,x,y,size,ax=.5,ay=.5,alpha=1){
    const iw=m?.naturalWidth||m?.width
    if(!iw||alpha<=0)return
    const w=iw/cols,h=(m.naturalHeight||m.height)/rows,hh=size*h/w
    c.globalAlpha=Math.min(1,alpha);c.drawImage(m,i%cols*w,Math.floor(i/cols)*h,w,h,x-size*ax,y-hh*ay,size,hh);c.globalAlpha=1
   }
   // Ô 4x4 theo tên hình; pha là loại có chân chạm đất ở y=440.
   const part=(name,i,...at)=>cell(img(name),4,4,i,...at)
   const pha=(name,i,size,alpha=1)=>part(name,i,X,GROUND+8,size,.5,440/512,alpha)
   const body=(name,i,dark=0)=>{
    if(dark)c.filter='brightness('+(1-dark)+')'
    LinhNguoi.draw(c,name,16,i,X,GROUND,158);c.filter='none'
   }
   // Tay người chơi, hoặc tự phá sau hai giây.
   function smash(){
    if(broke||t<3.5+(v.open||0)||over)return
    broke=t;push.hidden=true;cue('break');cue('boom')
   }
   function paint(){
    const b=broke?t-broke:0
    const shake=still?0:broke?Math.max(0,11-b*13):t>3.5?1+Math.min(3,(t-3.5)*1.6):0
    const zoom=still?1.05:broke?1.05+.16*Math.max(0,1-b*1.6):1.05+.16*ease(t/3.5)
    // Có bảng kết quả thì máy quay nhích xuống để người không bị che.
    const lift=shown?(still?1:ease((t-shown)/.5)):0
    c.setTransform(window.LinhNet||2,0,0,window.LinhNet||2,0,0);c.fillStyle='#1b2529';c.fillRect(0,0,W,H)
    // Mọi thứ vẽ theo GROUND, cả cảnh dời theo mặt đài của từng nền.
    const off=v.stone-GROUND
    c.save();c.translate(X+Math.sin(t*61)*shake*.5,GROUND-60+off-(72+off*.7)*lift+Math.cos(t*53)*shake*.5);c.scale(zoom+.22*lift,zoom+.22*lift);c.translate(-X,60-GROUND)
    const far=img(v.dir+'nen-xa');if(far.naturalWidth)c.drawImage(far,0,-off,W,H)
    const gloom=broke?Math.max(0,.55-b*.5):.2+.35*ease(t/3)
    c.fillStyle='rgba(9,15,20,'+gloom+')';c.fillRect(-40,-80,W+80,H+160)
    if(!broke){
     // Tĩnh, Tụ, Nghẽn
     const pull=Math.max(0,t-1.5),tight=t>3.5
     if(pull){
      const g=c.createRadialGradient(X,GROUND-52,4,X,GROUND-52,150);g.addColorStop(0,colors[Math.floor(t*3)%colors.length]);g.addColorStop(1,colors[Math.floor(t*3)%colors.length]+'00')
      c.globalAlpha=Math.min(.55,pull*.22);c.fillStyle=g;c.fillRect(0,GROUND-210,W,320);c.globalAlpha=1
     }
     c.fillStyle='#0a121266';c.beginPath();c.ellipse(X,GROUND+1,38,8,0,0,7);c.fill()
     const man=()=>body(v.sit,tight?Math.min(15,11+Math.floor((t-3.5)*4)):t>2.3?6+Math.floor((t-2.3)*4.2)%5:Math.floor(t*4)%6)
     if(!tight)man()
     // Mỗi hệ một lớp xoáy, lệch nhịp nhau để thấy rõ từng màu.
     if(pull)swirl.forEach((m,k)=>{
      const u=(pull-k*.22)/2
      if(u>0)cell(m,4,4,u<1?Math.floor(u*12):12+Math.floor((t*9+k*2)%4),X,GROUND-52,330-k*26,.5,300/512,Math.min(1,u*4)/(1+k*.35))
     })
     v.front({t,cell:part,pha});if(tight)man()
    }else{
     // Phá, rồi Hiện
     v.after({b,cell:part,pha})
     c.fillStyle='#0a121255';c.beginPath();c.ellipse(X,GROUND+1,30,7,0,0,7);c.fill()
     // Bóng đen giữa cột sáng rồi mới lộ áo mới.
     const seen=ease((b-1)/.7)
     if(b>4)LinhNguoi.stand(c,realm,t,X,GROUND,158,{still})
     else body(b<.5?v.sit:v.stand,b<.5?15:Math.min(15,Math.floor((b-.5)*5.2)),b<1.7?.92*(1-seen):0)
     v.over?.({b,cell:part})
    }
    const near=img(v.dir+'nen-gan');if(near.naturalWidth)c.drawImage(near,-12,-22-off,W+24,H+44)
    c.restore()
    if(broke&&b<.75){c.fillStyle='rgba(255,251,238,'+(b<.09?1:Math.max(0,1-(b-.09)*1.6))+')';c.fillRect(0,0,W,H)}
    if(b>v.title)stamp(b-v.title)
   }
   // Tên cảnh giới đóng xuống như con dấu.
   function stamp(u){
    const size=still?1:u<.16?2.1-1.1*(u/.16):1,y=150-46*(shown?Math.min(1,(t-shown)*3):0)
    c.save();c.translate(W/2,y);c.scale(size,size);c.globalAlpha=Math.min(1,u*8);c.textAlign='center';c.lineJoin='round'
    c.font='700 58px "Times New Roman",serif';c.lineWidth=9;c.strokeStyle='#fff6dcee';c.strokeText(name,0,0);c.fillStyle='#8d2f1f';c.fillText(name,0,0)
    c.restore()
   }
   function tick(dt){
    t+=dt
    if(!stage&&t>=1.5){stage=1;cue('rise')}
    if(stage===1&&t>=2.6){stage=2;cue('cast')}
    if(stage===2&&t>=3.5){stage=3;cue('thunder')}
    if(stage===3&&!broke&&t>=3.5+(v.open||0))push.hidden=false
    if(stage===3&&!broke&&t>=5.5+(v.open||0))smash()
    if(broke&&stage<4&&t-broke>=v.title){stage=4;cue('bell');if(!still)try{navigator.vibrate?.([60,40,140])}catch{}}
    if(broke&&!shown&&t-broke>=v.card)result()
    paint()
   }
   function result(){
    if(shown||over)return
    shown=t;push.hidden=skip.hidden=true
    const card=document.createElement('div')
    card.className='dpCard'
    card.innerHTML='<table>'+rows.map(([label,from,to])=>'<tr><th>'+label+'</th><td>'+from+'</td><td class="up">'+to+'</td></tr>').join('')+'</table>'+(note?'<p>'+note+'</p>':'')+'<button>Tiếp tục</button>'
    card.querySelector('button').onclick=e=>{e.stopPropagation();finish()}
    node.append(card);cue('chest')
   }
   function finish(){
    if(over)return
    over=true;cancelAnimationFrame(frame);node.classList.add('leaving');setTimeout(()=>node.remove(),500);done?.()
   }
   push.onclick=e=>{e.stopPropagation();smash()}
   node.onclick=()=>smash()
   // Bỏ qua thì tới thẳng bảng kết quả, người chơi vẫn thấy mình được gì.
   skip.onclick=e=>{e.stopPropagation();push.hidden=true;stage=4;t=Math.max(t,5.5);broke=t-v.card-1.6;cue('bell');result()}
   function loop(now){
    if(over)return
    frame=requestAnimationFrame(loop)
    const dt=Math.min(.05,(now-(last||now))/1000);last=now
    if(!document.hidden)tick(dt)
   }
   frame=requestAnimationFrame(loop)
   api.stop=()=>{over=true;cancelAnimationFrame(frame);node.remove()}
   api.tick=tick;api.hold=()=>cancelAnimationFrame(frame)
  }
 }
 // Độ dài phim khi không ai chạm nút, cho trang xem thử.
 const times=realm=>{const v=films[realm],go=5.5+(v.open||0);return {press:3.5+(v.open||0),go,title:go+v.title,card:go+v.card,end:go+v.card+2}}
 const api={play,has,urls,times}
 return api
})()
