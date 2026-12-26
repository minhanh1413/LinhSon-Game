const fs=require('fs'),sharp=require('sharp'),{draw,sets}=new Function(['../hdt/scene.js','extra.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return {draw,sets}')()
;(async()=>{
let frames=[],delay=[],cache={}
for(let i of [6,10])for(let t=0;t<(i===6?1900:2500);t+=100){
let panels=[]
for(let b=0;b<3;b++){
let parts=[]
for(let [n,f,x,y,w] of draw(b,i,t)){
let path=(['hero','bg'].includes(n)?'hdt':['hdt','nga','ma'][b])+'/'+n+'.webp'
let {data,info}=cache[path]??=await sharp(path).ensureAlpha().raw().toBuffer({resolveWithObject:true}),c=n==='hero'?8:4,s=info.width/c
parts.push({input:await sharp(data,{raw:info}).extract({left:f%c*s,top:(f/c|0)*s,width:s,height:s}).resize(w).png().toBuffer(),left:x,top:y})
}
parts.push({input:Buffer.from('<svg width="840" height="80"><text x="420" y="56" text-anchor="middle" font-family="Arial" font-size="38" font-weight="bold" fill="#652d1e">'+sets[b][i][1]+'</text></svg>'),left:0,top:0})
panels.push({input:await sharp('hdt/bg.webp').composite(parts).png().toBuffer(),left:844*b,top:0})}
let buf=await sharp({create:{width:2528,height:470,channels:3,background:'#264239'}}).composite(panels).png().toBuffer()
if(t===1800)await sharp(buf).resize(900).toFile('/tmp/boss'+i+'.jpg')
frames.push(await sharp(buf).resize(1080,200,{fit:'fill'}).removeAlpha().raw().toBuffer());delay.push(100)}
await sharp(Buffer.concat(frames),{raw:{width:1080,height:200*frames.length,channels:3,pageHeight:200}}).gif({delay,loop:0,dither:.2,effort:2}).toFile('../Tam-Dai-Ky-Nhan-v2.gif')
})()
