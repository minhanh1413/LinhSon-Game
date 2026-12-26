function kyNhanXem(kn,btn,fmt){
 let page=0,preview=-1,prize=()=>""
 const {names,daily,weekly,shop,weekday}=KyNhan
 const button=(cmd,text,on=false)=>btn('kn:'+cmd,text,on)
 const traits=['Tụng kinh giảm sát thương. Chuỗi hạt khóa đại chiêu.','Khi ngủ, Nga nhận thêm 35% sát thương. Mỗi đòn đánh tăng Kiếm Ý phản công.','Mã đập xẻng khi đủ 100 nhiệt. Lửa gây sát thương trong 4 giây.']
 const stat=(name,n)=>'<div><strong>'+fmt(n)+'</strong>'+name+'</div>'
 const ready=(rows,n,mask)=>rows.some(([need],i)=>n>=need&&!(mask&(1<<i)))
 function rewards(label,n,rows,mask,group){
  return '<div class="knCap">'+label+'<b>'+fmt(n)+' điểm</b></div><progress max="'+rows.at(-1)[0]+'" value="'+n+'"></progress>'+
   rows.map(([need,name,gift],i)=>'<div class="knRow">'+prize(gift)+'<span><b>'+fmt(need)+'</b> '+name+'</span>'+
    (mask&(1<<i)?'<em>Đã nhận</em>':n>=need?button(group+':'+i,'Nhận',true):'<em>Thiếu '+fmt(need-n)+'</em>')+'</div>').join('')
 }
 const medal=n=>'<i class="hdIcon" style="background-position:'+n%4*100/3+'% '+Math.floor(n/4)*100/3+'%"></i>'
 function home(a,d,id){
  const r=kn.result,left=3-a.used,seen=preview<0?id:preview
  const portrait=b=>'<span style="background-image:url('+KyAnh.prefix(b)+'cho.webp)"></span>'
  const pick='<div class="knFaces">'+names.map((name,b)=>button('view:'+b,portrait(b)+'<small>'+['Lộc','Nga','Mã'][b]+'</small>',seen===b).replace('<button','<button aria-label="'+name+'"')).join('')+'</div>'
  const stage='<div class="knStage stage'+seen+'"><div class="knIdle">'+portrait(seen)+'</div><div class="knSeal">'+['Khống chế','Phản công','Thiêu đốt'][seen]+'</div><div class="knTitle">'+names[seen]+'</div></div>'
  const gems='<span class="knGems" aria-label="'+left+' lượt">'+[0,1,2].map(i=>i<left?medal(12):'<i></i>').join('')+'</span>'
  const next= daily.findIndex(([n],i)=>!(a.dc&1<<i))
  const track=next<0?'<div class="knEnd">Đã nhận đủ quà ngày</div>':button('page:1','<span class="hdChest"></span><span class="knGauge"><b>'+fmt(a.points)+' / '+fmt(daily[next][0])+'</b><u style="--fill:'+Math.min(100,a.points/daily[next][0]*100)+'%"></u></span>'+prize(daily[next][2])+'<span>›</span>',a.points>=daily[next][0]).replace('<button','<button aria-label="Thưởng ngày"')
  const actions=seen!==id?button('view:'+id,'Về trận hôm nay',true):left?button('one',r?'Đánh tiếp':'Khiêu chiến',true)+(left>1?button('auto','Đánh liên tục'):''):'<div class="knEnd">Hết lượt · Hẹn ngày mai</div>'
  return stage+pick+'<div class="knMeta">'+medal(13)+' 60 giây '+gems+'</div><div class="knActs">'+actions+'</div>'+
   (r?'<details class="knReport"><summary>'+(r.record?'Kỷ lục mới · ':'')+'+'+fmt(r.score)+' điểm · '+fmt(r.total)+' sát thương</summary>'+
    ({dead:'Tử trận',retreat:'Rút lui',timeout:'Hết giờ'}[r.reason])+' · '+r.time.toFixed(1)+' giây · '+fmt(Math.round(r.total/Math.max(.01,r.time)))+' DPS<br>Phá '+r.bars+' thanh máu<div class="knLoot">'+prize({vang:3,thuc:2})+medal(11)+' ×10</div></details>':'')+
   '<div class="knTrack">'+track+'</div>'
 }
 function guide(d,id){
  return '<div class="knGuide"><div class="knCap">Lịch tuần</div><div class="knDays">'+['Lộc','Nga','Mã','Lộc','Nga','Mã','Chọn'].map((n,i)=>'<span class="'+(d===i?'today':'')+'">'+(i===6?'CN':'T'+(i+2))+'<br>'+n+'</span>').join('')+'</div>'+
   '<div class="knCap">'+names[id]+'</div>'+traits[id]+
   '<div class="knCap">Khiêu chiến</div>Mỗi ngày có 3 lượt. Đánh liên tục dùng lần lượt các lượt còn lại. Mỗi lượt tính ngay khi vào trận, kể cả khi rút lui hoặc tải lại.'+
   '<div class="knCap">Điểm và quà</div>Sát thương bằng một thanh máu đầu tiên được 100 điểm. Nhận thưởng ngày trước 0h và thưởng tuần trước 0h thứ Hai. Lệnh giữ qua tuần.</div>'
 }
 function render(items){
  if(items)prize=items
  const a=kn.current(),d=weekday(a.day),id=a.id
  const dot=ready(daily,a.points,a.dc)||ready(weekly,a.week,a.wc)
  const head='<div class="knHead"><div>Tam Đại Kỳ Nhân</div>'+button('page:'+(page===3?0:3),page===3?'‹':'?',page===3).replace('<button','<button aria-label="'+(page===3?'Quay lại':'Luật và lịch tuần')+'"')+btn('close','×').replace('<button','<button aria-label="Đóng"')+'</div>'
  const tabs='<div class="knNav">'+[medal(8)+'Đấu',medal(14)+'Thưởng'+(dot?'<i></i>':''),medal(11)+'Đổi'].map((n,i)=>button('page:'+i,n,page===i)).join('')+'</div>'
  let body
  if(page===0)body=home(a,d,id)
  if(page===1)body='<div class="knStats">'+stat('Điểm ngày',a.points)+stat('Điểm tuần',a.week)+stat('Kỷ lục',a.best)+'</div>'+rewards('Hôm nay',a.points,daily,a.dc,0)+rewards('Tuần này',a.week,weekly,a.wc,1)
  if(page===2)body='<div class="knCap">Kỳ Nhân Lệnh<b>'+fmt(a.coin)+'</b></div>'+shop.map(([cost,name,gift,limit],i)=>'<div class="knRow">'+prize(gift)+'<span>'+name+'<em>Còn '+(limit-a.bought[i])+'/'+limit+'</em></span>'+(a.bought[i]===limit?'<em>Hết</em>':button('2:'+i,cost+' lệnh',a.coin>=cost))+'</div>').join('')
  if(page===3)body=guide(d,id)
  return head+tabs+'<div class="skThan knBody" data-cuon="kn'+page+'">'+body+'</div>'
 }
 return {render,preview:i=>{preview=i},page:i=>{preview=-1;if([0,1,2,3].includes(i))page=i}}
}
