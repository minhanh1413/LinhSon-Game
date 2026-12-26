// Tiếng kêu của linh thú. Cả 50 tiếng nằm trong một file assets/audio/thu-keu.js, chỉ tải khi cần
// (thẻ script thay vì fetch, để mở game bằng file:// vẫn có tiếng).
var ThuKeu=(()=>{
 const HAI=['nhac','vuot','mung'],TO={ngu:.8,vuot:.9}         // hành động có hai bản; hành động kêu nhỏ hơn
 let job,bank=null
 const lan={}
 function load(){
  if(job||typeof document==='undefined'||!window.LS?.decode)return job
  return job=new Promise((ok,no)=>{
   const n=document.createElement('script')
   n.src='assets/audio/thu-keu.js';n.onload=ok;n.onerror=no;document.head.append(n)
  }).then(()=>{
   const d=window.thuKeuData
   return LS.decode(Uint8Array.from(atob(d.aac),c=>c.charCodeAt(0)).buffer).then(buffer=>{bank={buffer,mark:d.mark};delete window.thuKeuData})
  }).catch(()=>{job=null})
 }
 // c: con thú. Trả về false khi chưa phát được, để chỗ gọi dùng tiếng cũ.
 function play(c,viec,{to=1,cho=0}={}){
  if(!bank){load();return false}
  // Đang ở Linh Thú Viên thì không nghe tiếng chiêu của trận chạy phía sau.
  if(document.hidden||viec==='chieu'&&document.querySelector?.('.tvSan')?.offsetParent)return true
  const loai=LinhThu.loai[c.loai].id,k=loai+'-'+viec
  lan[k]=(lan[k]||0)+1
  const m=bank.mark[HAI.includes(viec)&&lan[k]%2===0?k+'2':k]
  if(!m)return false
  // Con từ Trúc Cơ giọng trầm hơn, Kết Đan trầm nữa; dạng quý có quãng giọng riêng. Mỗi lần kêu lệch nhẹ để không bị lặp.
  const rate=(c.canh>=3?.76:c.canh>=2?.84:1)*(c.quy?{long:.86,phuong:1.16,ho:.92}[loai]:1)*(.96+Math.random()*.08)
  return LS.clip(bank.buffer,m[0],m[1],{rate,vol:.42*to*(TO[viec]||1),cho,key:'thu'+c.id+viec,cach:viec==='mung'?.6:.25})
 }
 return {load,play}
})()
