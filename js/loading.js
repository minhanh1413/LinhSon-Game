// One decoded image per URL, shared by the map, combat and preview players.
window.LinhLoad=(()=>{
 const root=document.createElement('div')
 root.id='lsLoad'
 root.innerHTML=`<div class="lsFar" aria-hidden="true"></div><div class="lsNear" aria-hidden="true"></div>
 <div class="lsRun" aria-hidden="true"><i></i></div>
 <strong>Linh Sơn</strong>
 <div class="lsPanel"><div class="lsRow" role="status"><span>Đang khởi động</span><b>0%</b></div>
 <progress max="1" value="0" aria-label="Tiến độ tải"></progress>
 <small></small><button type="button" hidden>Thử lại</button></div>`
 document.body.append(root)
 const label=root.querySelector('span'),pct=root.querySelector('b'),bar=root.querySelector('progress')
 const info=root.querySelector('small'),retry=root.querySelector('button')
 const cache=new Map(),ready=new Set(),pending=new Map()
 const audioPath='assets/audio/ascension-peak.m4a'
 const music=typeof Audio==='function'?new Audio():null
 const font='assets/fonts/Philosopher-Bold.ttf'
 const extras=new Map()
 if(document.fonts)extras.set(font,async()=>{
  const faces=await document.fonts.load('700 16px Philosopher')
  if(!faces.length)throw Error(font)
 })
 if(music)extras.set(audioPath,async()=>{
  music.preload='auto'
  if(location.protocol!=='file:'){
   const controller=new AbortController()
   const timer=setTimeout(()=>controller.abort(),90000)
   try{
    const response=await fetch(audioPath,{signal:controller.signal})
    if(!response.ok)throw Error(audioPath)
    const blob=await response.blob()
    if(!blob.size)throw Error(audioPath)
    music.src=URL.createObjectURL(blob)
   }finally{clearTimeout(timer)}
  }else music.src=audioPath
  if(music.readyState>=4)return
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(fail,45000)
   function finish(){clearTimeout(timer);music.removeEventListener('canplaythrough',finish);music.removeEventListener('error',fail);resolve()}
   function fail(){reject(Error(audioPath));finish()}
   music.addEventListener('canplaythrough',finish)
   music.addEventListener('error',fail)
   music.load()
  })
 })
 let busy=0,epoch=0
 function image(src){
  if(!cache.has(src))cache.set(src,new Image())
  return cache.get(src)
 }
 // Downloads only. Decoding hundreds of sheets up front costs phones many seconds
 // and the browser throws most of it away again before anything is drawn.
 function fetchImage(src){
  const img=image(src)
  return new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error(src)),90000)
   img.onload=()=>{clearTimeout(timer);resolve(img)}
   img.onerror=()=>{clearTimeout(timer);reject(Error(src))}
   img.src=src
  })
 }
 function fetchAsset(src){
  if(ready.has(src))return Promise.resolve(cache.get(src))
  if(pending.has(src))return pending.get(src)
  if(extras.has(src)){
   const job=extras.get(src)().then(()=>ready.add(src)).catch(()=>{throw Error(src)}).finally(()=>pending.delete(src))
   pending.set(src,job)
   return job
  }
  const task=fetchImage(src).catch(()=>fetchImage(src)).then(result=>{ready.add(src);return result}).finally(()=>pending.delete(src))
  pending.set(src,task)
  return task
 }
 function block(show){
  root.hidden=!show
  for(const el of document.querySelectorAll('body > main,body > #realm,#road,#roadBack'))el.inert=show
 }
 // Later visits read artwork from this device. Local copies always read from disk.
 function keep(){
  if(location.protocol!=='https:'||!navigator.serviceWorker)return
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready)
   .then(r=>r.active.postMessage('fill')).catch(()=>{})
 }
 // Relics, bosses, charms, great arts, the hero of other realms and the full-screen scenes load only
 // when they are about to show.
 const later=/\/ky-nhan\/|\/hoat-dong\/(?!hud\.webp)|\/relic-\d|\/moi\/((hero-)?bao-|ch-|pt-|th-|la-|hn-|ph-|mc-|icon-chieu-lon|bo-|(hero-)?(md|tc|kd|na|ht)-|tl-|phu-|hv-|tho-nap|hero-(trac|chieu|vai)-|khoi-(\d|dan)|hk-|icon-linh-can|thu-(long|phuong|ho|cao|truc|loi|bang|cuu|quy|nen|trung|phoi|bao|chieu|dan|no)|vuon-|son-|icon-thu|linh-coc|ky-duyen|nen-(linh-mach|truy-na)|o-linh-mach|giay-truy-na|banner-khai-son|ho-than|hoi-mau)/
 // Fetch ahead without covering the screen. A failure here is met again, and shown, by ensure.
 const quiet=urls=>urls.forEach(url=>fetchAsset(url).then(img=>window.giuHinh?.giu(img)).catch(()=>{}))
 function load(title,urls,boot=false){
  if(boot&&typeof OfflineAudioContext==='function'&&window.LS?.preloadSample){
   for(const name of Object.keys(window.spritePilot||{}))extras.set('SFX/'+name,()=>window.LS.preloadSample(name))
  }
  const list=[...new Set(boot?[...extras.keys(),...(window.LinhAssets||[]).filter(f=>!later.test(f)),...window.LinhNguoi?.files(window.LinhNguoi.saved())||[],...urls]:urls)]
  if(!boot&&list.every(url=>ready.has(url)))return Promise.resolve(list.map(image))
  busy++
  const token=++epoch
  block(true)
  return new Promise(resolve=>{
   async function attempt(){
    let completed=0,failed=false
    function progress(){
     if(token!==epoch||failed)return
     bar.max=list.length||1;bar.value=completed
     pct.textContent=Math.floor(completed/bar.max*100)+'%'
     info.textContent=completed+' / '+list.length+' tài nguyên'
    }
    label.textContent=title;retry.disabled=true;retry.hidden=true;progress()
    try{
     const result=[]
     let next=0,problem
     async function worker(){
      while(next<list.length){
       const i=next++
       try{result[i]=await fetchAsset(list[i]);completed++;progress()}
       catch(err){problem??=err}
      }
     }
     await Promise.all(Array.from({length:Math.min(list.length,24)},worker))
     if(problem)throw problem
     if(boot)window.LinhDesign?.ready?.()
     // Hình của boss được giữ sẵn trong lúc màn giới thiệu còn che trận.
     if(!boot)result.forEach(img=>window.giuHinh?.giu(img,.75))
     busy--;resolve(result)
     // The first scene paints under the cover, so its sheets decode out of sight.
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!busy)block(false)}))
    if(boot)keep()
    }catch(e){
     failed=true;label.textContent='Không tải được tài nguyên'
     info.textContent=e.message.split('/').pop()
     pct.textContent='';retry.hidden=false;retry.disabled=false;retry.onclick=attempt;retry.focus()
    }
   }
   attempt()
  })
 }
 function ensure(title,urls,resume){
  if(urls.every(url=>ready.has(url)))return false
  load(title,urls).then(resume)
  return true
 }
 function relics(ids){
  const sheets=new Set(ids)
  if(sheets.has(8)){sheets.add(12);sheets.add(13)}
  if(sheets.has(11))sheets.add(14)
  return [...sheets].map(i=>'assets/sprites/relic-'+String(i).padStart(2,'0')+'.webp')
 }
 return {music,image,load,ensure,quiet,relics,has:src=>ready.has(src),get busy(){return busy>0}}
})()
