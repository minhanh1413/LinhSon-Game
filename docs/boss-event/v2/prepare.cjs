const sharp=require('sharp'),cp=require('child_process'),fs=require('fs')
;(async()=>{for(let group of ['ma','nga','hdt']){
let parts=[]
for(let n of group==='hdt'?[1]:[1,2,3,4,5,6]){
let f=group==='hdt'?'B3-fix1.zip':group+n+'.zip'
for(let name of cp.execFileSync('unzip',['-Z1',f],{encoding:'utf8'}).trim().split('\n')){
let {data:d,info:m}=await sharp(cp.execFileSync('unzip',['-p',f,name],{maxBuffer:8e6})).ensureAlpha().raw().toBuffer({resolveWithObject:true})
if(m.width!==2048||m.height!==2048)throw Error(name)
let stats=[]
for(let k=0;k<16;k++){
let l=512,r=0,t=512,b=0
for(let y=0;y<512;y++)for(let x=0;x<512;x++){
let j=4*((y+512*(k>>2))*2048+x+512*(k%4)),v=d[j+1]-Math.max(d[j],d[j+2])
if(v>0){d[j+1]-=v;d[j+3]=Math.max(0,Math.min(255,(210-v)*1.4))}
if(d[j+3]<40)d[j+3]=0
if(d[j+3]>170){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
}
stats.push([l,t,r,b])}
let key=name.slice(group.length+1,-4),img=sharp(d,{raw:m}),i=parts.length
console.log(key,stats.filter(a=>Math.min(a[0],a[1],511-a[2],511-a[3])<12).length,group=='A'?stats.map(a=>a[3]).join(','):'')
fs.writeFileSync('v2/'+group+'/'+key+'.json',JSON.stringify(stats))
await img.clone().resize(1024).webp({quality:91}).toFile('v2/'+group+'/'+key+'.webp')
parts.push({input:await img.resize(224).png().toBuffer(),left:i%4*224,top:Math.floor(i/4)*224})}}
await sharp({create:{width:896,height:1344,channels:3,background:'#f7edd9'}}).composite(parts).jpeg({quality:90}).toFile('v2/'+group+'/'+group+'.jpg')}})()
