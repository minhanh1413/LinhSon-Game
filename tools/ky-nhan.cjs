// Chạy từ thư mục gốc. Giữ dáng chờ riêng cho CSS. Ghép tối đa bốn động tác mỗi ảnh.
const fs=require('fs'),sharp=require('sharp')
const out='assets/sprites/ky-nhan/',layout={}
;(async()=>{
 for(const d of ['hdt','nga','ma']){
  const dir='docs/boss-event/v2/'+d+'/'
  const files=fs.readdirSync(dir).filter(f=>f.endsWith('.webp')&&!['hero.webp','bao.webp','bg.webp','cho.webp'].includes(f)).sort()
  if(files.length!==22)throw Error(d)
  const write=(job,name)=>job.webp({quality:88}).toFile(out+d+'-'+name+'.webp')
  await write(sharp(dir+'cho.webp').resize(640),'cho')
  layout[d]={cho:['cho',0]}
  for(let i=0;i<files.length;i+=4){
   const parts=[],id='sheet'+i/4
   for(const [j,f] of files.slice(i,i+4).entries()){
    layout[d][f.slice(0,-5)]=[id,j]
    parts.push({input:await sharp(dir+f).resize(640).png().toBuffer(),left:j%2*640,top:(j>>1)*640})
   }
   await write(sharp({create:{width:1280,height:parts.length>2?1280:640,channels:4,background:'#00000000'}}).composite(parts),id)
  }
 }
 fs.writeFileSync('js/ky-nhan-atlas.js','const KyAtlas='+JSON.stringify(layout,null,1)+';\n')
})()
