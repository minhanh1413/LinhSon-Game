const fs=require('fs'),sharp=require('sharp'),read=f=>fs.readFileSync(f,'utf8'),code=read('scene.js'),{scene,acts}=new Function(code+';return {scene,acts}')()
;(async()=>{
let path='../../../assets/sprites/moi/'
await sharp(path+'map-01.webp').resize(840).extract({left:0,top:480,width:840,height:470}).modulate({saturation:.7,brightness:1.06}).webp({quality:90}).toFile('bg.webp')
await sharp(path+'hero-rest-r1.webp').resize(1536).webp({quality:90}).toFile('hero.webp')
let src={};for(let f of fs.readdirSync('.').filter(f=>f.endsWith('.webp')))src[f.slice(0,-5)]=fs.readFileSync(f).toString('base64')
let html=read('shell.html').replace('/*SCENE*/',code).replace('/*DATA*/',JSON.stringify(src));new Function(html.split('<script>')[1].split('</script>')[0]);fs.writeFileSync('../Huou-Duong-Tang.html',html)
let data={},frames=[],times=[]
for(let key in src)data[key]=await sharp(key+'.webp').ensureAlpha().raw().toBuffer({resolveWithObject:true})
for(let i=0;i<12;i++){
let ms=acts[i][2],step=ms/16
for(let t=0;t<ms+(acts[i][3]||0);t+=step){
let parts=[]
for(let [n,f,x,y,w] of scene(i,t)){
let {data:d,info:m}=data[n],cols=n==='hero'?8:4,s=m.width/cols
let input=await sharp(d,{raw:m}).extract({left:f%cols*s,top:Math.floor(f/cols)*s,width:s,height:s}).resize(w).png().toBuffer()
parts.push({input,left:x,top:y})}
let pic=sharp('bg.webp').composite(parts)
if(t===step*11&&[6,10].includes(i))await pic.clone().jpeg().toFile('view'+i+'.jpg')
frames.push(await pic.png().toBuffer().then(b=>sharp(b).resize(504,282).removeAlpha().raw().toBuffer()));times.push(Math.round(step/10)*10)
}}
console.log(frames.length)
await sharp(Buffer.concat(frames),{raw:{width:504,height:282*frames.length,channels:3,pageHeight:282}}).gif({delay:times,loop:0,dither:.2,effort:2,colours:128}).toFile('../Huou-Duong-Tang.gif')
})()
