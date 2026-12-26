// Linh căn: hệ và phẩm của người chơi. Chỉ là dữ liệu và phép tính, không đụng DOM.
// Lưu ở s.root = {kind, el, part}: kind 0 Thiên, 1 Chân, 2 Ngụy; el là các hệ, hệ chính đứng đầu;
// part là phần tu vi lẻ từ đan, cộng dồn cho lần sau. Save chưa trắc thì không có s.root.
// Chỉ tác động lên đòn tay và nghề. Không cộng vào phi kiếm, phù lục hay trang bị.
const LinhCan=(()=>{
 // craft là số phần trăm khi hưởng trọn; text viết theo số thật của từng phẩm.
 const elements=[
  {name:'Kim',color:'#d9a728',ink:'#8a5f0c',lack:'một đòn đủ dứt khoát',power:'đòn tay xuyên sang con đứng sau',
   hand:k=>'đòn tay trúng con đứng sau '+k(40)+'%, boss thì xuyên '+k(20)+'% giáp',craft:10,work:n=>'Rèn kiếm hoàn lại '+n+'% khoáng'},
  {name:'Mộc',color:'#4f9b54',ink:'#2c6a35',lack:'hơi sức để trụ thêm một khắc',power:'đòn tay hồi máu cho mình',
   hand:k=>'đòn tay mỗi đòn hồi '+k(1.2)+'% sinh lực',craft:15,work:n=>'Linh thảo lớn nhanh hơn '+n+'%'},
  {name:'Thủy',color:'#3f86cf',ink:'#1f588f',lack:'một nhịp để lùi lại',power:'đòn tay làm yêu thú chậm lại',
   hand:k=>'đòn tay làm chậm 30% trong '+k(1.5)+' giây',craft:10,work:n=>'Cơ hội ra 2 viên đan '+n+'%',base:15},
  {name:'Hỏa',color:'#d8502e',ink:'#9c2f17',lack:'sức công phá',power:'đòn tay đốt thêm hai nhịp',
   hand:k=>'đòn tay đốt thêm hai nhịp, mỗi nhịp '+k(22)+'%',craft:20,work:n=>'Luyện đan nhanh hơn '+n+'%'},
  {name:'Thổ',color:'#a27443',ink:'#6d4820',lack:'một tấm thân đủ vững',power:'ra đòn tay thì chịu đòn tốt hơn',
   hand:k=>'ra đòn tay xong chịu ít hơn '+k(10)+'% trong 2 giây',craft:20,work:n=>'Linh kiện khôi lỗi nhiều hơn '+n+'%'}]
 const kinds=[
  {name:'Thiên linh căn',size:1,share:1,pill:.2,path:'Đi thật nhanh một đường',note:'1 hệ, hưởng trọn 100%. Đan thêm 20% tu vi'},
  {name:'Chân linh căn',size:2,share:.75,pill:.1,path:'Vừa đi nhanh, vừa có hai sở trường',note:'2 hệ, mỗi hệ 75%. Đan thêm 10% tu vi'},
  {name:'Ngụy linh căn',size:4,share:.5,pill:0,path:'Đi chậm mà tinh nhiều nghề',note:'4 hệ, mỗi hệ 50%. Thêm luống và tàn trang'}]
 // Ngũ hành tương sinh: Kim, Thủy, Mộc, Hỏa, Thổ.
 const next=[2,3,1,4,0]
 // Hệ muốn nắm đứng đầu, hệ từng thiếu đứng sau, còn chỗ thì theo vòng tương sinh.
 function choose(lack,want,kind){
  const el=[want]
  if(lack!==want)el.push(lack)
  for(let e=want;el.length<4;){e=next[e];if(!el.includes(e))el.push(e)}
  return {kind,el:el.slice(0,kinds[kind].size),part:0}
 }
 const valid=r=>!!r&&typeof r==='object'&&!!kinds[r.kind]&&Array.isArray(r.el)&&r.el.length===kinds[r.kind].size&&
  new Set(r.el).size===r.el.length&&r.el.every(e=>Number.isInteger(e)&&e>=0&&e<5)&&Number.isFinite(r.part)&&r.part>=0&&r.part<1
 // Phần sức được hưởng của một hệ, 0 nếu không có.
 const share=(r,e)=>r&&r.el.includes(e)?kinds[r.kind].share:0
 const craft=(r,e)=>elements[e].craft*share(r,e)/100
 // Hệ của nhịp đòn thứ i. Nhiều hệ thì luân phiên qua từng đòn.
 const beat=(r,i)=>r?r.el[i%r.el.length]:null
 const bonus=r=>1+(r?kinds[r.kind].pill:0)
 // Tu vi nhận từ một viên đan, giữ phần lẻ lại cho viên sau.
 function pill(r,n){
  if(!r)return n
  const sum=n*bonus(r)+r.part,whole=Math.floor(sum+1e-9)
  r.part=Math.max(0,Math.min(.999,sum-whole))
  return whole
 }
 const num=n=>(Math.round(n*100)/100).toLocaleString('vi-VN')
 const pillText=(r,n)=>num(n*bonus(r))
 const title=r=>r.kind===0?elements[r.el[0]].name+' '+kinds[0].name.toLowerCase():kinds[r.kind].name
 // Từng dòng sức mạnh, đúng số người chơi nhận được.
 function perks(r){
  const v=kinds[r.kind],k=n=>num(n*v.share)
  return [...r.el.map(e=>({el:e,name:elements[e].name,hand:elements[e].hand(k),work:elements[e].work(num(elements[e].craft*v.share+(elements[e].base||0)))})),
   ...(v.pill?[{text:'Mỗi viên đan cho thêm '+v.pill*100+'% tu vi'}]:[{text:'Có ngay thêm 3 luống linh điền'},{text:'Tàn trang tham ngộ được nhiều hơn 30%'}])]
 }
 // Lò đan và linh điền dùng chung cho cả tài khoản nên đọc linh căn đang dùng ở đây.
 let current=null
 const use=r=>current=valid(r)?r:null
 return {elements,kinds,choose,valid,share,craft,beat,bonus,pill,pillText,title,perks,use,
  works:e=>craft(current,e),pages:()=>current?.kind===2?.3:0}
})()
