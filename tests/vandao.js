// Check every sprite crop and every boss with a cold, isolated image cache.
const window={}
eval(readFile('js/vandao-atlas.js')+readFile('js/vandao.js'))
const seen=new Set()
for(let i=0;i<10;i++){
 const loaded=new Set()
 window.LinhLoad={image(src){return {src,naturalWidth:1}},ensure(label,urls){urls.forEach(src=>loaded.add(src))}}
 const ctx={drawImage(img,...args){
  if(!loaded.has(img.src)||!args.every(Number.isFinite))throw Error('invalid draw '+img.src)
  seen.add(img.src.split('/').pop())
  if(args.length===8){
   const [x,y,w,h]=args
   if(x<0||y<0||x+w>(w===256?2048:img.src.includes('ambient')?1536:768)||y+h>(w===256?2048:h*2))throw Error('bounds '+img.src)
  }
 }}
 const quiet={matches:false},art=window.vanDaoArt(ctx,quiet)
 art.prepare(i)
 const kind=['quake','armor','claw','fire','summon','heal','shield','bolt','shadow','demon'][i]
 const f={start:0,index:i,kind,m:{x:249},events:[],release:-Infinity,cast:4,flashes:{}}
 const flashes=[[],['armor-break'],[],['fire-resist'],[],['heal-burn','heal-pulse'],['shield-break','shield-crack'],[],[],['mask-break']]
 const types=[['wave'],['smash'],['smash','smash','smash'],['orb'],['spirit','orb'],['orb'],['smash'],['lightning','orb'],['blink'],['blade','spirit']][i]
 for(let tick=0;tick<=400;tick++){
  const t=tick/60
  if(tick===240){
   f.release=t;f.cast=12
   f.events=types.map((type,k)=>({type,from:t,end:t+.6,claw:i===2?'claw-'+'abc'[k]:null}))
   f.shield=i===6?8:0;f.m.phase=i===9;f.weak=i===8?7:0;f.plate=i===1?7:0;f.regen=i===5?3:0
   for(const name of flashes[i])f.flashes[name]=t
  }
  if(tick===276)for(const e of f.events)e.done=true
  if(tick===283)for(const e of f.events)if(e.type==='spirit')e.dispelled=true
  if(tick===375){f.dead=true;f.killedAt=t}
  quiet.matches=tick===400
  art.arena(t);art.actor(f,t,76,355,150,false)
 }
}
if(seen.size!==43)throw Error('missing '+Object.values(window.VanDaoAtlas).filter(v=>!seen.has(v[0]+'.webp')).map(v=>v[0]))
// Common blows must not move the boss; a stagger does. Its own pose for a guard stays through blows.
for(const painted of [false,true]){
 const files=new Set()
 window.LinhSlots={has:()=>painted,url:name=>'moi/'+name}
 window.LinhLoad={image:src=>({src,naturalWidth:1}),ensure(label,urls){urls.forEach(src=>files.add(src))}}
 for(let i=0;i<10;i++){
  const ctx={save(){},restore(){},drawImage(img,...v){
   if(!files.has(img.src)||!v.every(Number.isFinite))throw Error('invalid draw '+img.src)
   if(v.length===8&&v[2]===512&&(v[0]+512>2048||v[1]+512>2048))throw Error('bounds '+img.src)
  }}
  const art=window.vanDaoArt(ctx,{matches:false});art.prepare(i)
  const kind=['quake','armor','claw','fire','summon','heal','shield','bolt','shadow','demon'][i],ranged=[3,4,5,7].includes(i)
  const f={start:0,index:i,kind,ranged,m:{x:249},events:[],release:-Infinity,cast:4,strike:2.2,reel:-9,shield:0,weak:0,plate:0,regen:0,flashes:{}}
  const at=t=>{f.m.flash=t;art.actor(f,t,76,355,150,false);return art.pose(f,t)[0]}
  if(at(1)!=='idle')throw Error('a common blow moved boss '+i)
  f.shield=4;if(at(1)!==(painted?'idle':i?'special':'idle'))throw Error('guard pose '+i)
  f.reel=1;if(at(1.1)!=='hit'||at(1.4)==='hit')throw Error('stagger '+i)
  if(at(2)!=='attack')throw Error('no wind-up '+i)
  if(at(3.5)!=='windup')throw Error('no windup '+i)
  f.release=4;f.cast=12;f.strike=6.4
  if(at(4.02+(kind==='shield'?.24:kind==='claw'?.12:0))!=='release')throw Error('no release '+i)
  f.dead=true;f.killedAt=5
  for(let t=5;t<6.3;t+=.05)if(at(t)!=='death')throw Error('death '+i)
 }
}
print('10 bosses, 31 FX, ambient, arena and poses OK')

// The introduction: names the boss, compares realms, ends once and hands over to the duel.
{
 eval(readFile('js/path.js').split('\nfunction ')[0].replace('const RoadCore=','globalThis.RoadCore='))
 const store=new Map(),nodes=[]
 globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v))}
 const canvas=new Proxy({},{get:()=>()=>({addColorStop(){}}),set:()=>true})
 const make=()=>{const parts={};return {setAttribute(){},classList:{add(){},toggle(){}},append(){},remove(){},getContext:()=>canvas,querySelector:k=>parts[k]??=make()}}
 globalThis.document={hidden:false,createElement(){const v=make();nodes.push(v);return v},getElementById:()=>null}
 const saved=globalThis.setTimeout;globalThis.setTimeout=()=>0;globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{}
 window.LinhSlots=null
 eval(readFile('js/gioi-thieu.js'))
 const {ranks}=RoadCore,stage={ground(){},portrait(){}},root={append(){}}
 const foe={name:'Ma Tôn',skill:'Ma Kiếp',hint:'x',index:9,stats:ranks[2][1]}
 const say=(a,b)=>window.LinhGioiThieu.compare(a,b).join()
 if(say(ranks[2][1],ranks[1][3])!=='over,Hơn ngươi 2 bậc'||say(ranks[1][0],ranks[0][12])!=='over,Hơn ngươi 1 bậc'||say(ranks[0][0],ranks[0][2])!=='under,Kém ngươi 2 bậc'||say(ranks[3][0],ranks[3][0])!=='even,Ngang cảnh giới')throw Error('realm gap')
 let done=0
 const first=window.LinhGioiThieu.play({foe,floor:12,mine:ranks[2][0]},()=>done++,stage,{root,still:false})
 if(!nodes[0].innerHTML.includes('Kết Đan trung kỳ')||!nodes[0].innerHTML.includes('Ma Kiếp'))throw Error('introduction text')
 for(let i=0;i<60;i++)first.tick(.05)
 first.finish()
 if(done!==1||first.end!==2.6)throw Error('introduction end')
 if(window.LinhGioiThieu.play({foe,floor:12,mine:ranks[2][0]},()=>{},stage,{root,still:false}).end!==.8)throw Error('rematch is short')
 globalThis.setTimeout=saved
}
print('introduction OK')
