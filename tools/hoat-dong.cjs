const sharp=require('sharp'),{execFileSync}=require('child_process')
async function build(){
 for(const [name,width] of Object.entries({hud:640,chest:768,glow:512,ambient:1024,hub:832,path:720,stages:896,fair:800})){
  const zip=['hud','glow','chest'].includes(name)?'HUD':'MAP'
  let img=sharp(execFileSync('unzip',['-p','docs/hoat-dong/'+zip+'-LS.zip',name+'.png'],{maxBuffer:20000000}))
  if(zip==='HUD'||name==='ambient'){
   const {data,info}=await img.ensureAlpha().raw().toBuffer({resolveWithObject:true})
   for(let j=0;j<data.length;j+=4){
    const v=data[j+1]-Math.max(data[j],data[j+2])
    if(v>25){
     data[j+1]-=v-15
     data[j+3]=Math.max(0,Math.min(data[j+3],(210-v)*1.4))
    }
   }
   img=sharp(data,{raw:info})
  }
  await img.resize(width).webp({quality:87}).toFile('assets/sprites/hoat-dong/'+name+'.webp')
 }
}
build()
