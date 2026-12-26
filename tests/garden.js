load('tests/lib/webp-size.js')
// JavaScriptCore: exercise canvas geometry, suspension, restart and production assets.
const window=globalThis
let ms=0,frame,draws=0,water=0
const ctx=new Proxy({drawImage(img,x,y,w,h){
 if(x<0||y<0||x+w>img.naturalWidth||y+h>img.naturalHeight)throw Error('Reflection source')
 water++
}}, {get(o,key){return o[key]||((...args)=>{if(!args.every(Number.isFinite))throw Error(key);draws++})}})
const canvas={getContext:()=>ctx,clientWidth:390,clientHeight:844}
const document={getElementById:()=>canvas}
class Image{
 set src(path){readFile(path,'binary');this.naturalWidth=941;this.naturalHeight=1672}
}
function requestAnimationFrame(cb){frame=cb;return 1}
function cancelAnimationFrame(){frame=null}
load('js/garden.js')
for(const [w,h] of [[390,844],[320,568],[530,940]]){
 canvas.clientWidth=w;canvas.clientHeight=h
 gardenAirFX(true)
 for(let i=1;i<=240;i++)frame(ms+=100)
 gardenAirFX(false)
 if(frame||canvas.width!==w)throw Error('Canvas lifecycle')
}
for(let i=1;i<=4;i++)for(let j=1;j<=4;j++){
 const [w,h]=webpSize(readFile('assets/frames/garden/0'+i+'-0'+j+'.webp','binary'))
 if(w!==128||h!==128)throw Error('Garden cell size '+w+'x'+h)
}
if(!water||!draws)throw Error('No ambient layer')
print('Garden ambient lifecycle, reflection bounds and 16 sprite cells OK')

const before=draws,reflections=water
for(const valley of [true,false])for(let i=0;i<720;i++)drawOutdoorAir(canvas,i/30,valley)
if(draws===before||water!==reflections||frame)throw Error('Outdoor scene leaked garden water or animation loop')
print('Outdoor air and garden layers isolated OK')
