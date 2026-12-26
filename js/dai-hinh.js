// Dải hình: cắt sẵn từng hàng của một tờ hình lớn ra canvas nhỏ đúng cỡ vẽ, nhuộm hệ luôn nếu cần.
// Trận đông vẽ hai mươi tờ cỡ 2048 mỗi khung thì trình duyệt phải giải nén lại liên tục; vẽ từ dải thì không.
// Giữ tối đa TRAN byte, dải lâu không dùng nhất nhường lại trước.
const daiHinh=(()=>{
 const TRAN=80e6,kho=new Map()
 let dung=0
 const bo=k=>{const v=kho.get(k);dung-=v.width*v.height*4;v.width=0;kho.delete(k)}
 // Giải nén tờ gốc mới là phần tốn, nên thiếu một hàng thì cắt luôn các hàng trong `cung`, những hàng sẽ dùng chung.
 function lay(key,img,row,cell,px,son,muc,cung=[]){
  const ten=r=>key+'|'+r+'|'+px+'|'+(muc||''),id=ten(row),old=kho.get(id)
  if(old){kho.delete(id);kho.set(id,old);return old}
  for(const r of cung)if(r!==row&&!kho.has(ten(r)))cat(ten(r),img,r,cell,px,son,muc)
  return cat(id,img,row,cell,px,son,muc)
 }
 // img: tờ hình, cell: cạnh ô trong tờ, px: cạnh ô trong dải. son, muc: tờ đỏ son cùng khuôn và màu nhuộm.
 function cat(id,img,row,cell,px,son,muc){
  const node=document.createElement('canvas'),x=node.getContext('2d'),w=img.naturalWidth,wide=Math.round(w/cell)*px
  node.width=wide;node.height=px
  x.drawImage(img,0,row*cell,w,cell,0,0,wide,px)
  if(son&&muc){
   const tint=document.createElement('canvas'),k=tint.getContext('2d')
   tint.width=wide;tint.height=px;k.drawImage(son,0,row*cell,w,cell,0,0,wide,px)
   k.globalCompositeOperation='source-in';k.fillStyle=muc;k.fillRect(0,0,wide,px)
   x.globalCompositeOperation='multiply';x.drawImage(tint,0,0)
   tint.width=0
  }
  kho.set(id,node);dung+=wide*px*4
  while(dung>TRAN&&kho.size>1)bo(kho.keys().next().value)
  return node
 }
 return {lay,so:()=>[kho.size,dung]}
})()
if(typeof window!=='undefined')window.daiHinh=daiHinh
