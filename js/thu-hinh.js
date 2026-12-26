// Hình linh thú: tìm tờ hình, nhuộm phần đỏ son theo hệ, vẽ đúng ô. Dùng chung cho trận đánh và màn nuôi.
// Mỗi ô 256, chân ở y = 208, giữa x = 128, mặt quay sang phải. Mỗi tờ 9 hàng.
const ThuHinh=slots=>{
 const CELL=192,raw={}
 const HANG={dung:0,di:1,an:2,ngu:3,chieu:4,nhac:5,roi:6,vuot:7,mung:8}
 const img=name=>{
  if(!slots?.has(name))return null
  const v=raw[name]??=window.LinhLoad?.image(slots.url(name))||new Image()
  if(!v.src)v.src=slots.url(name)
  return v.complete&&v.naturalWidth?v:null                    // mới biết cỡ mà chưa tải xong thì vẽ ra tờ trống
 }
 const co=n=>!!slots?.has('thu-'+n)
 // Dạng quý chỉ có một dáng; năm loài thường đổi dáng theo cảnh giới.
 const has=id=>co(id)||co(id+'-nho')
 const DANG=['nho','nho','lon','oai','oai']
 const dang=c=>{
  if(c.quy)return ''
  const id=LinhThu.loai[c.loai].id
  return DANG.slice(0,(c.canh??1)+1).reverse().find(d=>co(id+'-'+d))||'nho'
 }
 const name=c=>LinhThu.cua(c).id+(c.quy?'':'-'+dang(c))
 // Chân thân: từ Nguyên Anh, chỉ hiện khi ra trận. Tờ riêng 8 × 5 ô 384.
 const THAN={dung:0,di:1,don:2,chieu:3,hoa:4}
 const than=c=>c.canh>3&&co(LinhThu.cua(c).id+'-than')?LinhThu.cua(c).id+'-than':''
 const filesTran=c=>than(c)?['thu-','son-'].map(p=>p+than(c)).filter(n=>slots.has(n)):files(c)
 const files=c=>['thu-','son-'].map(p=>p+name(c)).filter(n=>slots?.has(n))
 // Một hàng đã nhuộm của tờ thu-<n>: {v, u} với u là cạnh ô. cell là cạnh ô trong tờ gốc.
 function hang(n,he,row,cell=256,cung){
  const base=img('thu-'+n),son=img('son-'+n)
  if(!base||slots.has('son-'+n)&&!son)return null
  const u=cell*CELL/256
  return {v:daiHinh.lay('thu-'+n,base,row,cell,u,son,son&&LinhThu.INK[he],cung),u}
 }
 const MOI=Object.values(HANG),CHAN=Object.values(THAN)
 const bac=c=>c.quy?LinhThu.dangQuy(c.loai,c.he):{nho:0,lon:1,oai:2}[dang(c)]
 const laTruc=c=>!c.quy&&LinhThu.loai[c.loai].id==='truc'
 // Các hàng của một con trong tờ thu-danh-*.
 const hangDanh=c=>laTruc(c)?[0,1,2,3].map(i=>Math.max(0,bac(c)-1)*4+i):[0,1].map(i=>bac(c)*2+i)
 // Cắt sẵn hình một con sắp ra trận: giải nén ở luồng khác từng tờ một, nên đòn đầu tiên không khựng.
 // them: các tờ hiệu ứng dạng [tên, [hàng]].
 async function san(c,them=[]){
  const t=than(c),viec=[t?[t,CHAN,384]:[name(c),MOI],['danh-'+(c.quy?'quy':LinhThu.loai[c.loai].id),hangDanh(c)],...them]
  for(const [n,rows,cell] of viec){
   const to=['thu-','son-'].map(p=>p+n).filter(k=>slots?.has(k))
   if(to[0]!=='thu-'+n)continue
   for(const k of to){img(k);await raw[k].decode?.().catch(()=>{})}
   hang(n,c.he,rows[0],cell,rows)
  }
 }
 // Vẽ một con: chân đặt ở (x, y), size là cạnh ô trên màn. trai: quay mặt sang trái.
 function draw(ctx,c,dong,frame,x,y,size,trai=false){
  const o=hang(name(c),c.he,HANG[dong],256,MOI)
  if(!o)return false
  const f=Math.max(0,Math.min(7,Math.floor(frame)))
  ctx.save();ctx.translate(x,y);if(trai)ctx.scale(-1,1)
  ctx.drawImage(o.v,f*o.u,0,o.u,o.u,-size/2,-size*208/256,size,size)
  ctx.restore();return true
 }
 function drawThan(ctx,c,dong,frame,x,y,size){
  const o=hang(than(c),c.he,THAN[dong],384,CHAN)
  if(!o)return false
  const f=Math.max(0,Math.min(7,Math.floor(frame)))
  ctx.drawImage(o.v,f*o.u,0,o.u,o.u,x-size/2,y-size*312/384,size,size);return true
 }
 // Động tác đánh trong trận, tờ thu-danh-<loài>: viec 0 đánh, 1 hộ chủ hoặc đỡ, 2 trúng đòn nặng, 3 kiệt sức (hai cái sau chỉ Gấu Trúc có).
 // Trả false khi chưa có tờ, nơi gọi dùng hàng chiêu của tờ thường.
 // PHONG: hệ số cỡ từng hàng để thân bằng tờ đứng (ti-le.json của gói 61).
 const PHONG={'danh-truc':[1.021,1.01,1.032,1.0,1.028,1.0,1.0,1.0],'danh-long':[1.121,1.049,1.112,1,1.02,1],'danh-phuong':[1,1,1.01,1.07,1,1.02],'danh-quy':[1.038,1.07,1,1,1,1]}
 function drawDanh(ctx,c,viec,frame,x,y,size){
  const truc=laTruc(c),n='danh-'+(c.quy?'quy':LinhThu.loai[c.loai].id)
  if(!co(n)||viec>1&&!truc)return false
  const rows=hangDanh(c),row=rows[viec],o=hang(n,c.he,row,256,rows),f=Math.max(0,Math.min(7,Math.floor(frame)))
  if(!o)return false
  size*=PHONG[n]?.[row]||1
  ctx.drawImage(o.v,f*o.u,0,o.u,o.u,x-size/2,y-size*208/256,size,size);return true
 }
 // Một ô của tờ hình khác. he: nhuộm theo hệ, bỏ trống thì giữ màu gốc.
 function cell(ctx,name,cols,col,row,x,y,size,he){
  const v=img(name)
  if(!v)return false
  const u=v.naturalWidth/cols
  if(he!=null){
   const o=hang(name.slice(4),he,row,u)
   if(!o)return false
   ctx.drawImage(o.v,col*o.u,0,o.u,o.u,x-size/2,y-size/2,size,size);return true
  }
  ctx.drawImage(v,col*u,row*u,u,u,x-size/2,y-size/2,size,size);return true
 }
 // Chân dung một con vào canvas nhỏ, chỉ nhuộm đúng một ô. bong: bóng mực của dạng chưa có.
 function mat(node,c,bong=false,file='thu-'+name(c),row=0,col=0){
  const base=img(file),son=img('son-'+file.slice(4))
  if(!base||slots.has('son-'+file.slice(4))&&!son)return false
  const x=node.getContext('2d'),n=node.width,put=(k,v)=>k.drawImage(v,col*256,row*256,256,256,0,0,n,n)
  x.clearRect(0,0,n,n);put(x,base)
  if(son||bong){
   const tint=document.createElement('canvas'),k=tint.getContext('2d')
   tint.width=tint.height=n;put(k,bong?base:son)
   k.globalCompositeOperation='source-in';k.fillStyle=bong?'#4b463b':LinhThu.INK[c.he];k.fillRect(0,0,n,n)
   if(!bong)x.globalCompositeOperation='multiply'
   x.drawImage(tint,0,0);x.globalCompositeOperation='source-over'
  }
  return true
 }
 return {has,img,san,files,filesTran,than,drawThan,drawDanh,draw,cell,name,dang,mat}
}
