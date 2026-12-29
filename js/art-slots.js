// Places waiting for new artwork. A file dropped into assets/sprites/moi/ takes
// over as soon as tools/asset_list.py has listed it; until then the game keeps
// what it has. Grids follow LinhSon-Design/cong-cu/spec.json.
(()=>{
 const dir='assets/sprites/moi/'
 // name: [columns, rows, seconds, loops]
 const sheets={
  'forge-scene':[4,4,1.6],'talisman-scene':[4,4,1.4],
  'dp-fire':[8,2,1.33,true],'dp-steam':[8,2,1.6,true],'dp-absorb':[8,2,.8],'dp-open':[8,2,1],
  'kl-upgrade':[8,2,1],'kl-assemble':[8,2,1],'kl-repair':[8,2,.8],'kv-levelup':[8,2,1],'kv-smoke':[8,2,2,true],
  'rise-gather':[8,2,1.2],'rise-break':[8,2,1],'rise-afterglow':[8,2,1],
  'win-burst':[8,2,1],'lose-ink':[8,2,1],'record-burst':[8,2,1],'collect-burst':[8,2,.7],'rare-loop':[8,2,1.33,true],
  'bao-lo':[4,4,1.6,true],'bao-nhan-chu':[4,4,1.8],'bao-thang':[8,2,1],
  'cuong-hoa':[8,2,.6],'tay-luyen':[8,2,.8],
  'linh-ngo':[4,4,1.5],'hop-nhat':[4,4,1.5],'lat-trang':[4,2,.45],
  'linh-quang-1':[8,2,.9],'linh-quang-2':[8,2,.9],'linh-quang-3':[8,2,.9],'linh-quang-4':[8,2,.9],'linh-quang-5':[8,2,.9]
 }
 // Which older effects each new sheet replaces.
 const instead={
  'dp-absorb-herbs dp-lid-shake':'dp-absorb','dp-open-glow':'dp-open',
  'kl-assemble kl-awaken-eyes':'kl-assemble','kl-repair':'kl-repair','kv-levelup-seal':'kv-levelup',
  'pl-brush-stroke pl-seal-stamp':'talisman-scene',
  'dotpha-qi-gather dotpha-breakthrough dotpha-afterglow':'rise-gather rise-break rise-afterglow'
 }
 const banners={5:'rare-loop',6:'collect-burst',7:'win-burst',8:'lose-ink',9:'record-burst'}
 const foes={0:'ghost',1:'boar',2:'bat',3:'ogre',b0:'shadow',b1:'beetle',b2:'firebull',b3:'buffalo',s0:'golem',s1:'cobra',s2:'fox',s3:'warlock'}
 const files=new Map((window.LinhAssets||[]).filter(f=>f.startsWith(dir)).map(f=>[f.slice(dir.length).replace(/\.\w+$/,''),f]))
 const has=name=>files.has(name),url=name=>files.get(name)||''
 // Parts of a sequence stay hidden until their turn.
 const starts={'rise-break':1.15,'rise-afterglow':1.95}
 const html=name=>has(name)?'<span aria-hidden="true" class="newArt new-'+name+'"></span>':''
 const steps=(cols,rows)=>{
  const n=cols*rows
  return '@keyframes grid'+cols+'x'+rows+'{'+Array.from({length:n+1},(_,i)=>{
   const k=Math.min(i,n-1)
   return i/n*100+'%{background-position:'+k%cols*100/(cols-1)+'% '+Math.floor(k/cols)*100/(rows-1)+'%}'
  }).join('')+'}'
 }
 const present=Object.keys(sheets).filter(has)
 // The hero wherever css draws him: face, standing, seated, and the two palms shown at level-up.
 const heroes=()=>[0,1,2,3,4].map(r=>{
  const on='#realm #road.ao'+r+' ',bg=n=>'{background-image:url('+url(n)+')}'
  return (has('mat-r'+r)?on+'.portrait'+bg('mat-r'+r):'')+(has('hv-r'+r+'-dung')?on+':is(.cNguoi,.cDung)'+bg('hv-r'+r+'-dung'):'')
 }).join('')+
  [['chuong2',4],['chuong3',6]].filter(([n])=>has('hv-r0-'+n)).map(([n,cols])=>'#road .stepUp .heroPose.'+n+'{background-image:url('+url('hv-r0-'+n)+');background-size:'+cols*100+'% 400%;animation:grid'+cols+'x4 1.2s steps(1) infinite}').join('')
 if(files.size&&document.head){
  const style=document.createElement('style')
  style.textContent=steps(8,2)+steps(4,4)+steps(4,2)+steps(6,4)+heroes()+'@keyframes artTurn{from{opacity:0}to{opacity:1}}'+
   ['now','next'].map((n,i)=>has('realm-seal-'+n)?'#road .risePanel>strong span'+(i?':nth-child(3)':'')+'{background-image:url('+url('realm-seal-'+n)+')}':'').join('')+
   '.newArt{position:absolute;left:50%;top:50%;width:100%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none;background-repeat:no-repeat}'+
   (has('linh-nang-dong')?'#road .gPouch i.bagArt{background-image:url('+url('linh-nang-dong')+')}':'')+
   (has('icon-do-sau')?'#road .landIcon{background-image:url('+url('icon-do-sau')+')!important}':'')+
   (has('icon-state')?'#road .stateIcon,#road .status:not(:empty):before{background-image:url('+url('icon-state')+')}':'')+
   (has('icon-thu')?'.thuIcon{background-image:url('+url('icon-thu')+')!important}':'')+
   (has('linh-coc')?'.botanical.riceArt{background-image:url('+url('linh-coc')+');background-size:400% 100%}':'')+
   (has('nha-linh-thu')?'.thuNha{background:url('+url('nha-linh-thu')+') center/contain no-repeat!important}':has('thu-trung')?'.thuNha{background-image:url('+url('thu-trung')+')}':'')+
   (has('hero-hp-fill')?'#road .hpArt u{background-image:url('+url('hero-hp-fill')+')}':'')+
   present.map(name=>{
    const [cols,rows,seconds,loops]=sheets[name]
    return '.new-'+name+'{background-image:url('+url(name)+');background-size:'+cols*100+'% '+rows*100+'%;animation:grid'+cols+'x'+rows+' '+seconds+'s steps(1) '+(loops?'infinite':(starts[name]||0)+'s both'+(starts[name]?',artTurn .01s '+starts[name]+'s both':''))+'}'
   }).join('')
  document.head.append(style)
 }
 // Light for an opened pouch, by item grade. Missing levels borrow the nearest one.
 const glow=grade=>{
  const want=grade<2?1:grade<4?2:grade<6?3:grade<9?4:5
  const near=[1,2,3,4,5].filter(i=>has('linh-quang-'+i)).sort((a,b)=>Math.abs(a-want)-Math.abs(b-want))[0]
  return near?html('linh-quang-'+near):''
 }
 window.LinhSlots={
  glow,
  has,html,url,foes,
  // New sheets for a group of older effects, or '' while any of them is missing.
  effects(names){
   const list=(instead[names]||'').split(' ').filter(Boolean)
   return list.length&&list.every(has)?list.map(html).join(''):''
  },
  banner:i=>html(banners[i]),
  // Files the main canvas should load: painted maps and full foe sheets.
  canvas:[...files].filter(([name])=>/^(map|mob|thu|linh-khi|phu|kiem|tr|khoi|hk)-/.test(name))
 }
})()
