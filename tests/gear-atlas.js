load('js/gear.js')
function Image(){this.naturalWidth=1024;this.naturalHeight=1664}
Object.defineProperty(Image.prototype,'src',{set(src){
 if(src!=='assets/sprites/gear.webp')throw Error(src)
 this.onload()
}})
const view=gearView({g:{}},{level:46},(_,html)=>html)
const positions=new Set()
for(let rank=1;rank<=46;rank++){
 for(let slot=0;slot<8;slot++){
  const html=view.tile({rank,slot,lv:1},slot)
  const pos=html.match(/background-position:([\d.]+)% ([\d.]+)%/)
  const row=rank<=6?rank-1:5+Math.floor((rank-7)/5)
  if(!html.includes('gt atlas')||!pos||Math.round(pos[1]*.07)!==slot||Math.round(pos[2]*.12)!==row||
   !html.includes('<em>'+'★'.repeat(rank<=6?0:1+(rank-7)%5)+'</em>'))throw Error(html)
  positions.add(pos[0])
 }
}
if(positions.size!==104)throw Error('atlas')
print('104 icons, 368 slot/rank combinations OK')
