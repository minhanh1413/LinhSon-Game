// Hình nhân vật chính, một nơi duy nhất. Mỗi cảnh giới N (0 Luyện Khí … 4 Hóa Thần) một bộ tờ:
//   hv-rN-dung (16 khung, lặp) · chuong1, chuong2 (16, chạm khung 7) · chuong3 (24, chạm 13)
//   kiem, phu (24, chạm 11) · thien (16, lặp, ngồi thiền chính diện) · mat-rN (ảnh đại diện)
// Ô vuông, chân ở (50%, 86,3%), người đứng cao 78% ô. Hóa Thần luôn bay, độ cao vẽ sẵn trong ô.
// Lưới tự đọc từ cỡ ảnh nên tờ mới xếp mấy cột, ô bao nhiêu px cũng được. Đổi hình: tools/nhan_vat.py.
// Số px thật cho mỗi đơn vị trên khung 360 × 640: 2 là 720 px như trước, màn hình nét thì 3 (1080 px).
window.LinhNet=typeof innerWidth==='number'?Math.min(3,Math.max(2,Math.ceil((window.devicePixelRatio||1)*Math.min(innerWidth,innerHeight*.5625)/360-.25))):2
window.LinhNguoi=(()=>{
 const AX=.5,AY=221/256
 const acts=['dung','chuong1','chuong2','chuong3','kiem','phu']
 const slots=()=>window.LinhSlots,has=n=>!!slots()?.has(n)
 const clamp=r=>Math.max(0,Math.min(4,r|0))
 const name=(rank,act)=>'hv-r'+clamp(rank)+'-'+act
 // Tờ chưa có hoặc chưa tải xong thì trả null; tờ có mà chưa ai gọi thì bắt đầu tải.
 function image(n){
  if(!has(n))return null
  const src=slots().url(n),img=window.LinhLoad.image(src)
  if(!img.naturalWidth){if(!img.src)img.src=src;return null}
  return img
 }
 // Số cột, số hàng của tờ có n ô vuông.
 function grid(img,n){
  const cols=Math.max(1,Math.round(Math.sqrt(n*img.naturalWidth/img.naturalHeight)))
  return [cols,Math.ceil(n/cols)]
 }
 // size là cạnh ô theo đơn vị của ctx, (x, y) là chân.
 function draw(ctx,n,total,i,x,y,size,{flip=false,alpha=1,ax=AX,ay=AY,img=image(n)}={}){
  if(!img)return false
  const [cols]=grid(img,total),w=(img.naturalWidth||img.width)/cols
  ctx.save();ctx.globalAlpha*=Math.max(0,Math.min(1,alpha));ctx.translate(x,y);if(flip)ctx.scale(-1,1)
  ctx.drawImage(img,i%cols*w,Math.floor(i/cols)*w,w,w,-size*ax,-size*ay,size,size);ctx.restore()
  return true
 }
 const loop=(t,still,fps=10)=>still?0:Math.floor(t*fps)%16
 const stand=(ctx,rank,t,x,y,size,o={})=>draw(ctx,name(rank,'dung'),16,loop(t,o.still),x,y,size,o)
 // Linh khí là tờ trắng, độ đậm nằm ở alpha. Mỗi lần vẽ nhuộm đúng một ô trên canvas nháp, hai khung kề
 // nhau hòa vào nhau cho mượt. light: 0 giữ nguyên màu, 1 là trắng.
 let pad=null
 function qi(ctx,n,t,x,y,size,color,light){
  const img=image(n)
  if(!img)return
  pad??=document.createElement('canvas').getContext('2d')
  const [cols]=grid(img,16),w=img.naturalWidth/cols,at=t*12%16,i=Math.floor(at),side=pad.canvas.width
  if(side!==w)pad.canvas.width=pad.canvas.height=w
  pad.globalCompositeOperation='source-over';pad.globalAlpha=1;pad.clearRect(0,0,w,w)
  pad.globalCompositeOperation='lighter'
  for(const [k,a] of [[i,1-at+i],[(i+1)%16,at-i]]){pad.globalAlpha=a;pad.drawImage(img,k%cols*w,Math.floor(k/cols)*w,w,w,0,0,w,w)}
  pad.globalCompositeOperation='source-in';pad.globalAlpha=1;pad.fillStyle=color;pad.fillRect(0,0,w,w)
  if(light){pad.globalCompositeOperation='source-atop';pad.globalAlpha=light;pad.fillStyle='#fff';pad.fillRect(0,0,w,w)}
  ctx.drawImage(pad.canvas,x-size*AX,y-size*AY,size,size)
 }
 // Ngồi thiền ở màn nhân vật: linh khí sau lưng, người, linh khí trước ngực. color: màu linh căn.
 // Hóa Thần ngồi lơ lửng nên linh khí dời lên theo. Chưa có hình ngồi thì đứng thở.
 function sit(ctx,rank,t,x,y,size,{still=false,color=''}={}){
  const seat=name(rank,'thien'),up=clamp(rank)===4?size*40/512:0,hue=color||'#5f8f86'
  if(!image(seat))return stand(ctx,rank,t,x,y,size*.78,{still})
  if(!still)qi(ctx,'tho-nap-sau',t,x,y-up,size,hue,0)
  draw(ctx,seat,16,loop(t,still,8),x,y,size)
  if(!still)qi(ctx,'tho-nap-truoc',t,x,y-up,size,hue,.45)
  return true
 }
 // Mọi tờ một cảnh giới cần khi vào trận và ở màn nhân vật.
 const files=rank=>[...acts.map(a=>name(rank,a)),name(rank,'thien'),'tho-nap-sau','tho-nap-truoc'].filter(has).map(n=>slots().url(n))
 // Cảnh giới trong save, để màn tải chỉ tải đúng bộ đang mặc.
 function saved(){
  try{const s=JSON.parse(localStorage.getItem('linhson.path.7'));return clamp(Math.max(+!!s.up,s.coreRealm||0))}catch{return 0}
 }
 return {AX,AY,acts,name,has,image,grid,draw,stand,sit,files,saved}
})()
