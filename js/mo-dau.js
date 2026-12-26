// Màn mở đầu: trận cuối của Hóa Thần, vẫn lạc rồi trùng sinh. Khoảng 20 giây, bỏ qua được.
// Danh sách chiêu ở js/mo-dau-chieu.js. Ở đây chỉ có đạo diễn: lịch diễn, máy quay, chữ.
// Mọi thân người và quái đều chạy khung hình. Chỉ cả khung cảnh rung, không nghiêng nhân vật.
window.LinhMoDau=(()=>{
 const list=window.MoDauChieu,W=360,H=640,GROUND=418,HERO=78,FOE=262
 const base='assets/sprites/',slots=()=>window.LinhSlots
 const file=name=>name.startsWith('moi/')?slots()?.url(name.slice(4))||base+name+'.webp':base+name+'.webp'
 const kinds=['throw','slam','sweep','power']
 const swordAt=k=>[(k-1)%3,Math.floor((k-1)/3)]
 const urls=()=>[...new Set([...list.relics.flatMap(r=>[r.before,r.sheet,r.after]),...list.grand.map(r=>r.sheet),
  'swords','van-arts2','idle-qi','van-rare','relic-10','vandao/rage-loop','vandao/demon-blade','vandao/mask-break','vandao/spirit-dispel',
  'moi/hero-strike-r4','moi/hero-rest-r4','moi/md-nen-xa','moi/md-nen-gan','moi/md-ma-ton','moi/hero-md-thi-trien','moi/hero-md-nga','moi/md-binh','moi/hero-md-tinh','moi/mob-shadow','moi/mob-warlock','moi/mob-golem','moi/lose-ink','moi/rise-break','moi/rise-gather','moi/map-01',
  ...list.puppets.map(i=>'design/puppets/puppet-0'+i)].filter(Boolean).map(file))]
 const ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
 function play(done,{root=document.getElementById('road')?.parentNode||document.body,still=matchMedia('(prefers-reduced-motion: reduce)').matches}={}){
  const all=urls()
  if(window.LinhLoad?.ensure?.('Thiên ma phá giới',all,()=>start()))return
  start()
  function start(){
   const node=document.createElement('section')
   node.className='moDau'
   node.setAttribute('aria-label','Màn mở đầu')
   node.innerHTML='<canvas width="720" height="1280"></canvas><button class="mdSkip">Bỏ qua</button>'
   root.append(node)
   const canvas=node.querySelector('canvas'),c=canvas.getContext('2d')
   const img=name=>window.LinhLoad.image(file(name))
   const cue=id=>{if(!document.hidden)window.LS?.sound(id)}
   let t=0,last=0,over=false,frame=0
   let events=[],fx=[],minions=[],marks=[],snaps=[],snapAt=0
   let shake=0,flash=0,dark=1,title=null,line=null,combo=0
   const hero={row:-1,at:0,x:HERO,mode:'rest'},foe={x:FOE,clip:'idle',at:0,rage:false,on:false,born:0},pets=[]
   const swords=[]
   const at=(time,fn)=>events.push({time,fn})
   // ---- Vẽ
   function cell(name,cols,rows,i,x,y,size,ax=.5,ay=.5,alpha=1,angle=0){
    const m=img(name)
    if(!m.naturalWidth){if(!m.src)m.src=file(name);return}
    const w=m.naturalWidth/cols,h=m.naturalHeight/rows,hh=size*h/w
    c.save();c.globalAlpha*=Math.max(0,Math.min(1,alpha));c.translate(x,y);if(angle)c.rotate(angle)
    c.drawImage(m,i%cols*w,Math.floor(i/cols)*h,w,h,-size*ax,-hh*ay,size,hh);c.restore()
   }
   const add=(dur,draw,front=true)=>fx.push({start:t,dur,draw,front})
   const run=(name,x,y,size,dur,o={})=>add(dur,u=>cell(name,o.cols||4,o.rows||4,Math.min((o.to??15),(o.from||0)+Math.floor(u*((o.to??15)-(o.from||0)+1))),x,y,size,.5,o.ay??.5,1,o.angle||0),o.front!==false)
   function strike(kind){hero.mode='strike';hero.row=kinds.indexOf(kind);hero.at=t}
   function quake(n){shake=Math.max(shake,still?0:n)}
   const say=(text,dur=2.6)=>line={text,start:t,dur}
   const call=(text,dur=.8,big=false)=>title={text,start:t,dur,big}
   function harm(n,x,y,crit=true,kind='normal'){
    if(marks.length>6)marks.shift()
    marks.push({text:short(n),x,y,start:t,crit,kind})
   }
   const short=n=>n>=1e6?(n/1e6).toFixed(n<1e8?1:0)+'M':Math.round(n/1e3)+'K'
   function hurtFoe(n,crit=true,kind){
    const k=combo++
    harm(n,foe.x-70+k%3*52,GROUND-110-k*2%5*24,crit,kind)
   }
   const spawn=(name,x,y,born=t)=>minions.push({name,x,y,from:x,born,dead:0,size:name==='mob-golem'?96:74,speed:46+x%17})
   function sweep(limit=Infinity){let k=0;for(const m of minions)if(!m.dead&&k<limit&&m.x<370){m.dead=t+k%5*.03;if(!(k++%3))harm(1.2e6+m.x*7e3,m.x,m.y-52,false)}return k}
   // ---- Lịch diễn, khoảng 20 giây. Chiêu tung chồng lên nhau, không gọi tên từng món.
   // 1. Trời nứt, Ma Tôn bước ra
   at(.05,()=>{say('Thiên Ma phá giới. Chỉ còn một người chống đỡ.',2.3);quake(4);cue('boom')})
   for(const s of [.3,1.1,1.7])at(s,()=>{flash=.4;quake(6);cue('thunder');run('relic-11',130+s*140%200,300,190,.8,{front:false})})
   at(1.1,()=>{foe.on=true;foe.at=foe.born=t;run('relic-11',FOE-10,GROUND-40,250,.9);quake(12);cue('boom')
    add(.7,u=>cell('moi/lose-ink',8,2,15-Math.floor(u*16),FOE,GROUND-70,300))})
   for(let i=0;i<12;i++)at(.9+i*.13,()=>spawn(['mob-shadow','mob-warlock','mob-golem'][i%3],374+i%4*14,GROUND-24+i%4*14))
   // 2. Linh Bạo mở màn, phi kiếm và khôi lỗi ra cùng lúc
   at(2.2,()=>{strike('power');cue('cast')})
   at(2.42,()=>add(.24,u=>cell('idle-qi',6,6,Math.min(5,Math.floor(u*6)),HERO+34+u*130,GROUND-58,100)))
   at(2.66,()=>{for(const x of [160,226,296])run('idle-qi',x,GROUND+4,240,.5,{cols:6,rows:6,from:18,to:23,ay:.72});sweep(9);quake(12);cue('boom')})
   at(2.5,()=>{cue('steel');list.swords.forEach((k,i)=>swords.push({k,i,born:t+i*.03,shots:[]}))
    list.puppets.forEach((id,i)=>pets.push({id,x:HERO+62-i*96,y:GROUND+20-i*4,born:t,row:0,at:t}))})
   const fan=i=>[HERO-46+i%8*13,GROUND-104-Math.sin((i+.5)/list.swords.length*Math.PI)*44]
   for(let i=0;i<16;i++)at(2.9+i*.3,()=>spawn(['mob-golem','mob-shadow','mob-warlock'][i%3],374+i%5*15,GROUND-26+i%4*14))
   for(let n=0;n<46;n++)at(3.2+n*.11,()=>{
    const s=swords[n%swords.length],alive=minions.filter(m=>!m.dead&&m.x<350),m=n%3&&alive[n%Math.max(1,alive.length)]
    s.shots.push({start:t,m,x:m?m.x:foe.x,y:m?m.y-26:GROUND-66-n%4*14});if(n%2)cue('swing')
   })
   for(let n=0;n<4;n++)at(3.3+n*1.2,()=>{
    const row=n%2+1;cue('paper')
    add(.3,u=>cell('van-arts2',4,4,row*4+Math.floor(u*2),HERO+30+u*120,GROUND-70-40*Math.sin(u*3.1),92))
    at(t+.3,()=>{for(const x of n%2?[165,290]:[215])run('van-arts2',x,GROUND-40,n%2?165:210,.55,{from:12,to:15});sweep(4);cue('flame')})
    for(const p of pets){p.row=2;p.at=t}
   })
   // 3. Pháp bảo tung dồn: cả danh sách chia đều trong khoảng RELICS giây, dài thêm cũng không kéo dài phim
   const from=3.5,RELICS=4.6
   at(from-.35,()=>{hero.mode='cast';hero.at=t})
   // Ma Tôn vẫn vung thương giữa trận, không đứng chịu đòn.
   for(const s of [4.2,6.3])at(s,()=>{foe.clip='sweep';foe.at=t;at(t+.36,()=>{cue('swing');quake(6)})})
   list.relics.forEach((r,i)=>at(from+i*RELICS/list.relics.length,()=>{
    cue(r.cue)
    // Mỗi món đứng một chỗ khác nhau để nhìn rõ khi chồng nhau.
    const x=foe.x-[14,92,40,118][i%4],ground=GROUND+6
    if(r.at==='hero')run(r.sheet,HERO+(r.size>160?4:14),GROUND-64,r.size,1.15,r)
    else if(r.at==='foe')run(r.sheet,x,ground,r.size,1.2,{...r,ay:.93})
    else{
     if(r.before)run(r.before,HERO+4,GROUND-66,150,.5,{to:10})
     add(.45,u=>cell(r.sheet,4,4,Math.min(15,Math.floor(u*(r.after?8:12))),HERO+44+u*(foe.x-HERO-50),GROUND-72-i%3*16,r.size))
     at(t+.45,()=>run(r.after||r.sheet,foe.x-8,GROUND-66,r.size*1.2,.55,{from:r.after?10:8}))
    }
    if(r.hits)at(t+.45,()=>{hurtFoe((18+i*6)*1e6,true,r.cue==='thunder'?'thunder':r.cue==='flame'?'fire':'normal');sweep(5);quake(8)})
   }))
   // 4. Bốn tuyệt kỹ bản mệnh nổ chung
   const allAt=from+RELICS+.35
   at(allAt,()=>{call('Vạn bảo tề phát',1.6,true);hero.mode='push';hero.at=t;cue('rise');dark=1.25;at(t+.7,()=>{foe.clip='flinch';foe.at=t})
    list.grand.forEach((r,i)=>at(t+i*.1,()=>run(r.sheet,[foe.x,foe.x-120,foe.x+20,foe.x-66][i%4],GROUND+8,[330,280,280,300][i%4],1.5,{ay:440/512})))
    for(let k=0;k<6;k++)at(t+.7+k*.11,()=>{hurtFoe((180+k*61)*1e6,true,k%2?'normal':'mega');quake(15);sweep(9);if(k%2)cue(k%4===1?'boom':'thunder')})
    at(t+1.05,()=>{flash=.6})
   })
   // 5. Ma Tôn cuồng hóa, một nhát phá hết
   const rage=allAt+2
   at(rage,()=>{minions=[];foe.rage=true;foe.clip='rage';foe.at=t;dark=1.35;quake(14);flash=.5;cue('boom');run('vandao/mask-break',foe.x,GROUND-100,230,.6,{cols:4,rows:2,to:7})})
   at(rage+1,()=>{foe.clip='thrust';foe.at=t;cue('cut')
    add(.36,u=>cell('vandao/demon-blade',4,2,Math.floor(u*16)%8,foe.x-30-u*230,GROUND-62,200))})
   at(rage+1.3,()=>{for(const p of pets)p.dead=t;for(const s of swords)s.dead=t+s.i*.03;flash=.7;quake(17);cue('break')
    run('vandao/spirit-dispel',HERO+34,GROUND-50,210,.7,{cols:4,rows:2,to:7});hero.mode='fall';hero.at=t;harm(999e6,HERO,GROUND-110,true,'mega')})
   // 6. Vẫn lạc rồi trùng sinh
   at(rage+2.3,()=>{cue('fall')})
   at(rage+3.5,()=>{scene='rewind';sceneAt=t;fx=[];marks=[];title=line=null;shake=0;foe.on=false;cue('rise')})
   let scene='war',sceneAt=0,woke=false
   // ---- Từng lớp
   const lights=still?0:1
   function war(){
    const x=still?0:(Math.sin(t*61)+Math.sin(t*37))*shake*.5,y=still?0:(Math.cos(t*53)+Math.sin(t*43))*shake*.5
    c.save();c.translate(W/2+x,H/2+y);c.scale(1.07,1.07);c.translate(-W/2,-H/2)
    const bg=img('moi/md-nen-xa');if(bg.naturalWidth)c.drawImage(bg,0,0,W,H)
    c.fillStyle='rgba(9,16,18,'+Math.min(.6,.3*dark+(dark>1?(dark-1)*.6:0))+')';c.fillRect(0,0,W,H)
    if(lights)for(let i=0;i<2;i++){const p=(t*.43+i*.47)%1;if(p<.16)cell('van-rare',4,4,4+Math.floor(p*25),50+(Math.floor(t*.43+i)*97)%260,120,170)}
    for(const z of fx)if(!z.front)z.draw((t-z.start)/z.dur)
    // Quân ma
    for(const m of minions){
     const age=t-m.born;if(age<0)continue
     if(!m.dead||t<m.dead)m.x=Math.max(150+m.from%40,m.from-age*m.speed*1.6)
     const row=m.dead&&t>=m.dead?2:0,i=row?Math.min(5,1+Math.floor((t-m.dead)*10)):Math.floor((age+m.from)*10)%6
     shadow(m.x,m.y+22,16);cell('moi/'+m.name,6,3,row*6+i,m.x,m.y+24,m.size,.5,.95)
    }
    minions=minions.filter(m=>!m.dead||t<m.dead+.55)
    // Ma Tôn hiện ra trong mực và sét. Ô 512, chân ở y 440, thân cao 330.
    if(foe.on){
     const age=t-foe.at,size=foe.rage?326:300,[first,count,fps,loop]={idle:[0,4,5,1],sweep:[4,4,9],flinch:[4,1,3],rage:[8,4,9,1],thrust:[12,4,8]}[foe.clip]
     if(!loop&&age*fps>=count&&foe.clip!=='thrust'){foe.clip=foe.rage?'rage':'idle';foe.at=t}
     c.globalAlpha=Math.min(1,(t-foe.born)*2.5);shadow(foe.x,GROUND+4,foe.rage?52:44)
     if(foe.rage)cell('vandao/rage-loop',4,2,Math.floor(t*10.5)%8,foe.x,GROUND-84,240)
     cell('moi/md-ma-ton',4,4,first+(loop?Math.floor(age*fps)%count:Math.min(count-1,Math.floor(age*fps))),foe.x,GROUND+5,size,.5,440/512)
     c.globalAlpha=1
    }
    // Khôi lỗi
    for(const p of pets){
     const age=t-p.at,row=p.dead?3:p.row
     if(p.dead&&t-p.dead>.9)continue
     if(p.row===2&&age>.6)p.row=0
     c.globalAlpha=p.dead?Math.max(0,1-(t-p.dead)/.9):Math.min(1,(t-p.born)*3)
     shadow(p.x,p.y,20);window.LinhDesign?.puppet(c,p.id,row,p.dead?t-p.dead:age,p.x,p.y,104);c.globalAlpha=1
    }
    drawHero()
    drawSwords()
    for(const z of fx)if(z.front)z.draw((t-z.start)/z.dur)
    fx=fx.filter(z=>t-z.start<z.dur)
    const near=img('moi/md-nen-gan');if(near.naturalWidth)c.drawImage(near,-14+x*.6,-20+y*.6,W+28,H+28)
    c.restore()
    for(const m of marks){
     const u=t-m.start;c.globalAlpha=Math.max(0,1-u*u)
     if(!window.LinhDesign?.damage(c,m.text,m.x,m.y-46*u,m.crit,u,W,m.kind)){c.font='bold 22px Georgia';c.fillStyle='#ffdf9a';c.fillText(m.text,m.x-20,m.y-46*u)}
     c.globalAlpha=1
    }
    marks=marks.filter(m=>t-m.start<1)
    if(flash>0){c.fillStyle='rgba(255,246,222,'+Math.min(.9,flash)+')';c.fillRect(0,0,W,H)}
    letters()
   }
   function shadow(x,y,w){c.fillStyle='#0a121266';c.beginPath();c.ellipse(x,y,w,w*.22,0,0,7);c.fill()}
   function drawHero(){
    const age=t-hero.at,person=(name,cols,rows,i,y=0)=>cell('moi/'+name,cols,rows,i,HERO,GROUND+y,128,.5,221/256)
    if(hero.mode!=='fall')shadow(HERO,GROUND+1,24)
    if(hero.mode==='strike'&&age<.62)person('hero-strike-r4',8,4,hero.row*8+Math.min(7,Math.floor(age/.075)))
    // Nâng tay rồi giữ thế ngự bảo cho tới khi đẩy cả hai tay ra.
    else if(hero.mode==='cast')person('hero-md-thi-trien',8,2,age<.5?Math.floor(age*10):5+Math.floor((age-.5)*7)%4)
    else if(hero.mode==='push'&&age<1.7)person('hero-md-thi-trien',8,2,age<.12?9:age<1.2?10+Math.floor(age*8)%3:Math.min(15,13+Math.floor((age-1.2)*6)))
    else if(hero.mode==='fall'){
     // Trúng đòn, khuỵu, ngã, tan thành mực, chỉ còn đốm hồn bay lên.
     const i=age<1.8?Math.floor(age*7.3):13+Math.floor(age*7)%3
     const rise=Math.max(0,age-1.6)*46
     if(age>1.4){const y=GROUND-36-rise,g=c.createRadialGradient(HERO,y,2,HERO,y,46);g.addColorStop(0,'#8ff5c4aa');g.addColorStop(1,'#8ff5c400');c.fillStyle=g;c.fillRect(HERO-46,y-46,92,92)}
     person('hero-md-nga',8,2,Math.min(15,i),-rise)
    }else person('hero-rest-r4',8,2,Math.floor(t*6.25)%8)
   }
   function drawSwords(){
    for(const s of swords){
     const age=t-s.born;if(age<0)continue
     const [col,row]=swordAt(s.k),fall=s.dead&&t>s.dead?t-s.dead:0
     if(fall>.7)continue
     s.shots=s.shots.filter(v=>t-v.start<.62)
     const [hx,hy]=fan(s.i),home=[hx,hy+Math.sin(t*2+s.i)*3]
     const v=s.shots[0]
     let x=home[0],y=home[1]+fall*fall*220,angle=(s.i-3.5)*.13
     if(v&&!fall){
      const u=(t-v.start)/.62,out=u<.45,p=out?(u/.45)**1.5:1-ease((u-.45)/.55)
      if(out&&v.m&&!v.m.dead){v.x=v.m.x}
      x=home[0]+(v.x-home[0])*p;y=home[1]+(v.y-home[1])*p-Math.sin(p*Math.PI)*(24+s.i%3*16)
      angle=out?Math.atan2(v.y-home[1],v.x-home[0])+Math.PI/2:angle
      if(out)cell('van-rare',4,4,8+Math.floor(u*8)%4,x-24,y-6,88,.5,.5,.9,angle-Math.PI/2)
      if(!out&&!v.hit){v.hit=true;if(v.m&&!v.m.dead){v.m.dead=t;if(s.k%2)harm(2.4e6+s.k*3e5,v.m.x,v.m.y-50,false,'sword')}else if(s.k%4===0)hurtFoe((14+s.k)*1e6,true,'sword');cue('steel')}
     }
     cell('swords',3,3,row*3+col,x,y,62,.5,.5,Math.min(1,age*4)*(1-fall/.7),angle)
    }
   }
   const wrap=(text,width)=>{const out=[''];for(const w of text.split(' ')){const n=out[out.length-1]+(out[out.length-1]?' ':'')+w;if(c.measureText(n).width>width)out.push(w);else out[out.length-1]=n}return out}
   function letters(){
    c.save();c.textAlign='center';c.lineJoin='round'
    if(title){
     const u=t-title.start
     if(u<title.dur){
      c.globalAlpha=Math.min(1,u*9,(title.dur-u)*6);let px=title.big?35:27
      const type=()=>c.font='700 '+px+'px "Times New Roman",serif'
      type();while(px>24&&c.measureText(title.text).width>326){px--;type()}
      const rows=wrap(title.text,330),y=title.big?176:182
      rows.forEach((r,i)=>{c.lineWidth=6;c.strokeStyle=woke?'#fffbeecc':'#140f0ecc';c.strokeText(r,W/2,y+i*38);c.fillStyle=woke?'#1d463b':title.big?'#ffe2a0':'#fff4dc';c.fillText(r,W/2,y+i*38)})
     }
    }
    if(line){
     const u=t-line.start
     if(u<line.dur){
      c.globalAlpha=Math.min(1,u*3,(line.dur-u)*3);c.font='italic 20px "Times New Roman",serif'
      // Chia dòng cho đều, tránh một chữ rớt xuống dòng dưới.
      let wide=300;const count=wrap(line.text,wide).length
      while(wide>120&&wrap(line.text,wide-10).length===count)wide-=10
      wrap(line.text,wide).forEach((r,i)=>{c.lineWidth=5;c.strokeStyle=woke?'#fffbeecc':'#140f0ecc';c.strokeText(r,W/2,520+i*27);c.fillStyle=woke?'#2b3a32':'#fdf3dc';c.fillText(r,W/2,520+i*27)})
     }
    }
    c.restore()
   }
   // Tàn hồn vào bình, các cảnh vừa qua chạy ngược, rồi mở mắt ở Luyện Khí tầng 1.
   function rewind(){
    const u=t-sceneAt,cx=W/2,cy=300
    c.fillStyle='#0d1817';c.fillRect(0,0,W,H)
    if(u<2.4){
     if(u>.8&&snaps.length){
      const p=(u-.8)/1.6,k=Math.max(0,snaps.length-1-Math.floor(ease(p)*snaps.length))
      c.globalAlpha=Math.min(.85,(u-.8)*2.5);c.drawImage(snaps[k],0,0,W,H);c.globalAlpha=1
      c.fillStyle='#0f3b3055';c.fillRect(0,0,W,H)
     }
     const g=c.createRadialGradient(cx,cy,10,cx,cy,190);g.addColorStop(0,'rgba(120,235,180,'+Math.min(.55,.1+u*.13)+')');g.addColorStop(1,'rgba(20,60,50,0)')
     c.fillStyle=g;c.fillRect(0,0,W,H)
     // Hồn vào miệng bình, bình sáng, vòng thời gian quay ngược, rồi bừng lên.
     cell('moi/md-binh',4,4,u<.5?Math.floor(u*8):u<.9?4+Math.floor((u-.5)*10):u<2?8+Math.floor((u-.9)*9)%4:Math.min(15,12+Math.floor((u-2)*10)),cx,cy,400,.5,300/512)
     line??={text:'Bình xanh giữ lại một tia tàn hồn.',start:t,dur:2.4}
     letters();return
    }
    const v=u-2.4
    if(!woke){woke=true;line=null;cue('bell');title={text:'Luyện Khí tầng 1',start:t+.5,dur:2.4,big:true}}
    const bg=img('moi/map-01');if(bg.naturalWidth)c.drawImage(bg,0,0,W,H)
    shadow(W/2,GROUND+1,24);cell('moi/hero-md-tinh',8,2,Math.max(0,Math.min(15,Math.floor((v-.4)*7.5))),W/2,GROUND,128,.5,221/256)
    c.fillStyle='rgba(246,250,240,'+Math.max(0,1-v*1.5)+')';c.fillRect(0,0,W,H)
    letters()
    if(v>3)finish()
   }
   function tick(dt){
    t+=dt
    for(let k=0;k<events.length;)if(events[k].time<=t){const [e]=events.splice(k,1);e.fn();k=0}else k++
    shake=Math.max(0,shake-dt*26);flash=Math.max(0,flash-dt*2.2);dark+=(1-dark)*Math.min(1,dt*.6)
    c.setTransform(2,0,0,2,0,0)
    if(scene==='war'){
     war()
     // Cảnh nhỏ để lát nữa chiếu ngược.
     if(t>=snapAt&&snaps.length<48){snapAt=t+.4;const o=document.createElement('canvas');o.width=180;o.height=320;o.getContext('2d').drawImage(canvas,0,0,180,320);snaps.push(o)}
    }else rewind()
   }
   function loop(now){
    if(over)return
    frame=requestAnimationFrame(loop)
    const dt=Math.min(.05,(now-(last||now))/1000);last=now
    if(!document.hidden)tick(dt)
   }
   function finish(){
    if(over)return
    over=true;cancelAnimationFrame(frame);node.classList.add('leaving')
    setTimeout(()=>node.remove(),500);snaps=[];fx=[];done?.()
   }
   node.querySelector('.mdSkip').onclick=e=>{e.stopPropagation();finish()}
   frame=requestAnimationFrame(loop)
   api.tick=tick;api.finish=finish;api.hold=()=>cancelAnimationFrame(frame)
  }
 }
 const api={play,urls}
 return api
})()
