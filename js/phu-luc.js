// Danh sách phù lục. Chỉ là dữ liệu và phép tính, không đụng DOM hay trận đấu.
// Số thứ tự lưu trong save (s.stock, b.spell, b.aid) nên không đổi chỗ, chỉ thêm vào cuối.
// slot: 'cong' đeo ở ô công phù (b.spell), 'tro' đeo ở ô trợ phù (b.aid).
// cost: giấy, chu sa, mực cho 10 lá. need: [cảnh giới, tu vi] để lĩnh ngộ.
// amt là số lần công khi rơi trúng, burn là [số lần công mỗi nhịp, số nhịp] cháy sau đó.
// look: cách bay. fall: hóa thành đạn rồi rơi, rain: mỗi địch một quả, bolt: sét, self: lên người mình.
// el: hệ của hình (0 kim, 1 mộc, 2 thủy, 3 hỏa, 4 thổ). worth: điểm lực chiến mỗi giây.
const PhuLuc=(()=>{
 const EVERY=2.4                       // giây giữa hai công phù
 const WARD=.2,SUNDER=.25,WIND=.25     // giảm sát thương nhận, giảm giáp địch, tăng tốc đánh
 const list=[null,
  {name:'Hỏa Cầu',slot:'cong',cost:[1,1,0],look:'fall',el:3,max:7,amt:4.2,burn:[.2,3],worth:56,text:'480% công lên 7 địch, cháy 3 giây'},
  {name:'Liên Châu',slot:'cong',cost:[2,2,1],look:'fall',balls:3,el:3,max:12,amt:11,burn:[.6,3],worth:150,text:'Ba cầu lửa, 1280% công lên 12 địch'},
  {name:'Kim Cang',slot:'tro',cost:[1,1,0],need:[0,67],look:'self',every:12,lasts:6,worth:12,text:'Giảm 20% sát thương nhận trong 6 giây'},
  {name:'Hàn Triều',slot:'cong',cost:[1,2,0],need:[0,84],look:'fall',el:2,max:7,amt:4,slow:2.6,worth:62,text:'400% công lên 7 địch, làm chậm 2,6 giây'},
  {name:'Phá Giáp',slot:'tro',cost:[2,1,0],need:[0,100],look:'fall',el:0,max:6,every:10,lasts:6,sunder:true,worth:14,text:'Giảm 25% giáp của 6 địch trong 6 giây'},
  {name:'Phần Thiên',slot:'tro',cost:[2,2,0],need:[1,0],look:'rain',el:3,max:12,every:10,burn:[.8,5],worth:14,text:'Thiêu cả bầy 80% công mỗi giây, 5 giây'},
  {name:'Hồi Xuân',slot:'tro',cost:[2,2,0],need:[1,34],look:'self',every:14,heal:.15,worth:14,text:'Dưới 65% máu thì hồi 15%, đấu Vấn Đạo hồi 8%'},
  {name:'Thiên Lôi',slot:'cong',cost:[2,2,1],need:[2,0],look:'bolt',max:4,amt:13,chain:.5,worth:162,text:'1300% công vào địch mạnh nhất, lan 3 địch'},
  {name:'Tật Phong',slot:'tro',cost:[2,1,1],need:[2,34],look:'self',every:12,lasts:6,worth:18,text:'Tăng 25% tốc đánh trong 6 giây'},
  {name:'Định Thân',slot:'tro',cost:[2,3,1],need:[3,0],look:'rain',el:4,max:6,every:12,stun:1.6,worth:14,text:'Giữ chân tối đa 6 địch, boss chỉ khựng'}]
 const ids=list.map((_,i)=>i).slice(1)
 const of=slot=>ids.filter(i=>list[i].slot===slot)
 const field=i=>list[i].slot==='tro'?'aid':'spell'
 const realm=s=>Math.max(+!!s.up,s.coreRealm||0)
 function open(s,i){
  const v=list[i]
  if(!v)return false
  if(i===1)return true
  if(i===2)return s.stage>=4
  return realm(s)>v.need[0]||realm(s)===v.need[0]&&s.xp>=v.need[1]
 }
 const stages=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
 const where=i=>i===2?'Mở ở bản đồ 5':'Mở ở '+stages[list[i].need[0]]+
  (list[i].need[0]?' '+(list[i].need[1]?'trung kỳ':'sơ kỳ'):' tầng '+Math.floor(list[i].need[1]*12/100+1))
 // Số mẻ 10 lá vẽ được từ giấy, chu sa, mực đang có.
 function batches(s,i){
  if(!open(s,i))return 0
  const have=[s.paper,s.cinnabar,s.ink]
  return Math.min(...list[i].cost.map((n,k)=>n?Math.floor(have[k]/n):Infinity))
 }
 function pay(s,i,n){
  const [a,b,c]=list[i].cost
  s.paper-=n*a;s.cinnabar-=n*b;s.ink-=n*c;s.stock[i]+=10*n
 }
 // Hình riêng của từng loại, tải khi đeo. bay là lá phù, kế đó là hình rơi, hình chạm, hình bám.
 const own=[,['roi-hoa','no-hoa','chay'],['roi-hoa','no-lien-chau','chay'],['kim-cang'],['roi-han','no-han','han-bam'],['roi-kim','no-kim','giap-nut'],
  ['roi-hoa','no-hoa','phan-thien','chay'],['hoi-xuan'],['thien-loi'],['tat-phong'],['dinh-than']]
 const paper=i=>'phu-bay-'+(i<6?1:2)
 const art=i=>[paper(i),...own[i].map(n=>'phu-'+n)]
 const price=i=>list[i].cost.map((n,k)=>n?n+' '+['giấy','chu sa','mực'][k]:'').filter(Boolean).join(' · ')
 // Save cũ chỉ có hai loại phù.
 function pad(s){
  if(Array.isArray(s.stock))while(s.stock.length<list.length)s.stock.push(0)
 }
 // Phù vừa đủ cảnh giới mà chưa được tặng. Hỏa Cầu và Liên Châu theo đường cũ.
 function learn(s){
  const seen=s.phu??=[],now=ids.filter(i=>i>2&&!seen.includes(i)&&open(s,i))
  for(const i of now){seen.push(i);s.stock[i]+=10}
  return now
 }
 const valid=(b,slot)=>b==null||b===0||of(slot).includes(b)
 return {EVERY,WARD,SUNDER,WIND,list,ids,of,field,open,where,batches,pay,price,paper,art,pad,learn,valid}
})()
