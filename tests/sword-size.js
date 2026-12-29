// Người vẽ trong trận luôn cao 64 đơn vị ở mọi cảnh giới, điểm tay khớp với tỷ lệ vẽ.
const window={LinhSlots:{has:n=>n.startsWith('hv-'),url:n=>n},LinhLoad:{image:n=>({naturalWidth:/dung|chuong[12]/.test(n)?2048:3072,naturalHeight:2048})}}
for(const file of ['nhan-vat','motion-catalog','motion']){eval(readFile('js/'+file+'.js'));globalThis.window=window}
let count=0,cell=0
const ctx={save(){},restore(){},scale(){},translate(){},drawImage(...a){if(a.length===9)cell=a[7]}}
for(let rank=0;rank<5;rank++)for(let path=0;path<12;path++){
 const ctrl=window.LinhMotion.create(true)
 ctrl.update(0,rank,80,null);ctrl.sword(1,0,path)
 for(let i=0;i<20;i++){
  const pose=ctrl.sample(1+(i-8)/30),c=pose.c;cell=0
  ctrl.draw(ctx,pose,84,false,true)
  if(Math.abs(cell*400/512-64)>.001||Math.abs(pose.hand[1]-pose.y-(c.hand[pose.i][1]-442)*cell/512)>.001)throw Error(rank+'/'+path+'/'+i+' '+cell)
  count++
 }
}
print(count+' frames OK')
