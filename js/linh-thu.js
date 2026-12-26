// Linh thú: trứng, nuôi, huyết mạch, phối giống, tinh huyết và gen. Chỉ là dữ liệu và phép tính, không đụng DOM.
// Lưu ở s.thu. Mọi mốc giờ là mili giây tuyệt đối nên tắt game vẫn chạy. Luật và số đo: docs/Linh-thu.md
const LinhThu=(()=>{
 const MIN=60000,DAY=864e5
 // Thứ tự hệ trùng với js/linh-can.js.
 const he=['Kim','Mộc','Thủy','Hỏa','Thổ'],INK=['#7f8a9e','#3f8a5d','#3f73a6','#bf3a2c','#a8742a']
 const loai=[
  {id:'long',name:'Tiểu Long',he:2,khu:1,role:'don',cd:7,chieu:'Long Đằng',text:'Đánh mạnh một mục tiêu',ho:{ten:'Long Uy',loai:'pha',cd:12,text:'Phá giáp 3 địch trong 5 giây'}},
  {id:'phuong',name:'Tiểu Phượng',he:3,khu:1,role:'lan',cd:8,chieu:'Linh Hỏa Vũ',text:'Lửa rơi tới 3 mục tiêu',ho:{ten:'Niết Bàn',loai:'hoi',cd:14,text:'Hồi máu cho chủ'}},
  {id:'ho',name:'Hồ Ly',he:0,khu:0,role:'yeu',cd:8,chieu:'Mê Hồn',text:'Mê hoặc, cả nhóm chịu đòn đau hơn',ho:{ten:'Mộng Yểm',loai:'me',cd:13,text:'Ru ngủ 3 địch, boss thì chậm lại'}},
  {id:'cao',name:'Cáo',he:4,khu:0,role:'la',cd:8,chieu:'Cuồng Diệp Trảm',text:'Lá sắc chém 3 mục tiêu',ho:{ten:'Lạc Diệp Thuẫn',loai:'giap',cd:12,text:'Dựng giáp lá cho chủ'}},
  {id:'truc',name:'Gấu Trúc',he:1,khu:0,role:'truc',ra:2,cd:8,chieu:'Thái Cực Chưởng',text:'Vỗ mạnh một mục tiêu',ho:{ten:'Trúc Thể',loai:'truc',cd:13,text:'Tự hồi sức và dựng giáp cho chủ'}}
 ]
 // Dạng quý: con lai ra đúng loài và hệ, từ đúng cặp họ gốc, thì có cơ hội mang dạng này. Hệ cố định.
 const quy=[
  {id:'loi-long',name:'Lôi Long',loai:0,he:0,lai:[0,2],role:'loi',cd:7,chieu:'Cửu Thiên Lôi',text:'Sét đánh một mục tiêu, lan sang hai con cạnh',ho:{ten:'Lôi Uy',loai:'pha',cd:11,text:'Phá giáp 3 địch trong 5 giây'}},
  {id:'bang-phuong',name:'Băng Phượng',loai:1,he:2,lai:[1,0],role:'bang',cd:8,chieu:'Huyền Băng Vũ',text:'Băng rơi 3 mục tiêu, làm chúng chịu đòn đau hơn',ho:{ten:'Băng Tâm Giáp',loai:'giap',cd:12,text:'Dựng giáp băng cho chủ'}},
  {id:'cuu-vi',name:'Cửu Vĩ Thiên Hồ',loai:2,he:3,lai:[2,1],role:'cuu',cd:8,chieu:'Cửu Vĩ Linh Hỏa',text:'Chín đuôi lửa mê hoặc và đốt cả nhóm',ho:{ten:'Thiên Hồ Chúc',loai:'hoi',cd:13,text:'Hồi máu cho chủ'}}
 ]
 const QUY=[.2,.4,.7],HUT=5                                   // cơ hội khi khớp: cặp họ gốc, một cha mẹ quý, cả hai; hụt bấy nhiêu lần thì chắc chắn
 const dangQuy=(l,h)=>quy.findIndex(q=>q.loai===l&&q.he===h)
 // Tên, chiêu, hình của một con, kể cả dạng quý.
 const cua=c=>c.quy?quy[dangQuy(c.loai,c.he)]:loai[c.loai]
 // Cảnh thấp nhất được ra trận. Gấu Trúc phải tới Trúc Cơ vì đứng trước đỡ đòn (Ryan chốt 25/12/2026).
 const raTu=c=>loai[c.loai].ra||1,raDuoc=c=>!!c&&c.canh>=raTu(c)
 const tp=[['Linh Mẫn','Ra chiêu nhanh hơn 15%'],['Thiết Cốt','Đỡ đòn và khiên +12%'],['Hung Linh','Sát thương thú +12%'],['Dưỡng Linh','Tiêu thức ăn nhanh hơn 20%']]
 const bac=['Phàm huyết','Linh huyết','Huyền huyết','Địa huyết','Thiên huyết'],BAC=['#7a776a','#368450','#326da0','#865497','#c2571d']
 const khu=['Linh Lâm','Linh Trì'],canh=['Ấu thú','Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh']
 const GIA=3000,KHO=12,CHO=3,LO=2,NHA=12,ONG=30               // giá trứng, kho trứng, chỗ mỗi khu, lò ấp, số thú, ống tinh huyết
 const AN=5*MIN,AP=15*MIN,PHOI=30*MIN,HOI=30*MIN,MOI=24       // một phần ăn, ấp, phối, cha mẹ hồi, số phần xếp hàng
 const LON=4                                                  // số phần ăn để lớn
 // Điều kiện rời Luyện Khí, Trúc Cơ, Kết Đan: phần ăn, khoáng, tuổi linh thảo.
 const LEN=[null,{an:6,ore:[1,60],thao:50},{an:12,ore:[2,120],thao:100},{an:24,ore:[3,40],thao:500}]
 const TRON=[4,2,1,4]                                         // 4 linh cốc, 2 thảo vụn, 1 linh thảo ra 4 linh thực
 const GOC=.3,DO=.15,XA=.75,CAP=4                             // sát thương gốc, sức hộ chủ gốc, phần còn lại mỗi cảnh thú kém chủ, cảnh cao nhất
 const HET=1000                                               // huyết mạch lưu theo phần nghìn
 const whole=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=0&&v<=max
 // dau: 0 chưa có con lai, 1 trứng lai đầu tiên đang chờ ấp nhanh, 2 đã xong vòng đầu.
 const fresh=()=>({mo:0,seq:0,hat:0,con:[],trung:[],phoi:null,truot:0,coc:0,an:0,ong:[],gen:[0,0,0,0],luc:Array(25).fill(0),khe:0,dau:0,quy:[0,0,0],hut:0})
 // Cơ hội con vượt cha mẹ và phần cộng thêm, m là phần trăm trung bình của cha mẹ.
 const vuot=m=>Math.max(.35,.95-.0065*m)
 const them=m=>[15*(1-.45*m/100),24*(1-.45*m/100)]
 const heSo=h=>1+2*(h/HET)**1.4
 const phiTang=n=>4+2*n
 const goc=(c,seq)=>!!c&&whole(c.id,seq)&&c.id>0&&whole(c.loai,4)&&whole(c.he,4)&&whole(c.tp,3)&&whole(c.mau,HET)&&c.mau>0&&whole(c.doi)&&(c.quy===undefined||c.quy===1&&dangQuy(c.loai,c.he)>=0)
 // q = [mốc xong phần đầu, thời gian mỗi phần, số phần còn lại]
 const conOk=(c,seq)=>goc(c,seq)&&whole(c.canh,CAP)&&['no','tang','du','nghi','rut'].every(k=>whole(c[k]))&&whole(c.tiem,3)&&whole(c.duong,5)&&whole(c.vui,3)&&[-1,0,1].includes(c.khu)&&
  (c.q===null||Array.isArray(c.q)&&c.q.length===3&&c.q.every(n=>whole(n))&&c.q[1]>0&&c.q[2]>0&&c.q[2]<=MOI)
 const valid=v=>!!v&&typeof v==='object'&&[0,1].includes(v.mo)&&whole(v.seq)&&whole(v.hat,4294967295)&&whole(v.truot,3)&&whole(v.coc)&&whole(v.an)&&whole(v.khe)&&whole(v.dau,2)&&
  Array.isArray(v.gen)&&v.gen.length===4&&v.gen.every(n=>whole(n))&&Array.isArray(v.luc)&&v.luc.length===25&&v.luc.every(n=>whole(n,HET))&&
  (v.hut===undefined||whole(v.hut,HUT))&&(v.quy===undefined||Array.isArray(v.quy)&&v.quy.length===3&&v.quy.every(n=>whole(n,HET)))&&
  Array.isArray(v.ong)&&v.ong.length<=ONG&&v.ong.every(n=>whole(n,HET))&&
  Array.isArray(v.con)&&v.con.length<=NHA&&v.con.every(c=>conOk(c,v.seq))&&
  Array.isArray(v.trung)&&v.trung.length<=KHO&&v.trung.every(c=>goc(c,v.seq)&&whole(c.ap))&&
  new Set([...v.con,...v.trung].map(c=>c.id)).size===v.con.length+v.trung.length&&
  (v.khe===0||v.con.some(c=>c.id===v.khe&&c.canh>0))&&
  (v.phoi===null||!!v.phoi&&whole(v.phoi.a)&&whole(v.phoi.b)&&whole(v.phoi.end)&&goc(v.phoi.trung,v.seq)&&v.phoi.trung.ap===0)
 function migrate(s){
  const v=s.thu??=fresh();v.quy??=[0,0,0];v.hut??=0
  // Save cũ đang để con chưa đủ cảnh ra trận thì cho nó về vườn.
  const c=v.khe&&Array.isArray(v.con)&&v.con.find(c=>c?.id===v.khe);if(c&&loai[c.loai]&&c.canh>0&&!raDuoc(c))v.khe=0
 }
 // on: {random, now, realm, purse:{have,pay}, herbs:{old,payOld,any,payAny}}. Ví và dược liệu nằm ở save chung, road.js nối vào bằng link.
 const TAY={purse:{have:()=>0,pay(){}},herbs:{old:()=>0,payOld:()=>false,any:()=>0,payAny(){}}}
 function attach(s,own){
  const v=s.thu,on={...TAY,...own},now=()=>on.now()
  let ve=()=>false
  if(!v.hat)v.hat=1+Math.floor(on.random()*4294967294)
  // Hạt ngẫu nhiên nằm trong save: tải lại không đổi được kết quả.
  function rnd(){
   v.hat=(v.hat+0x6D2B79F5)>>>0
   let x=v.hat;x=Math.imul(x^x>>>15,x|1);x^=x+Math.imul(x^x>>>7,x|61)
   return ((x^x>>>14)>>>0)/4294967296
  }
  const chon=a=>a[Math.min(a.length-1,Math.floor(rnd()*a.length))],trong=(a,b)=>a+(b-a)*rnd()
  const co=()=>loai.map((_,i)=>i).filter(i=>ve(loai[i].id))
  // Chưa có hình của ít nhất hai loài thì cả khu còn đóng.
  const painted=()=>co().length>1
  const open=()=>on.realm()>0&&painted()
  const get=id=>v.con.find(c=>c.id===id),egg=id=>v.trung.find(c=>c.id===id)
  const giu=()=>v.trung.length+ +!!v.phoi          // chỗ trong kho trứng, kể cả trứng đang phối
  const o=k=>v.con.filter(c=>c.khu===k)
  const trung=(l,h,m,t,doi)=>({id:++v.seq,loai:l,he:h,mau:Math.max(10,Math.min(HET,Math.round(m*10))),tp:t,doi,ap:0})
  function quay(but=-1){
   const i=chon(co().filter(i=>i!==but)),r=rnd(),m=r<.7?trong(5,15):r<.95?trong(16,25):trong(26,35)
   return trung(i,loai[i].he,m,Math.floor(rnd()*4),1)
  }
  // Lần đầu bước vào: hai trứng khác loài và 12 linh thực, chỉ một lần.
  function start(){
   if(v.mo||!open())return false
   const a=quay()
   v.trung.push(a,quay(a.loai));v.an+=12;v.mo=1;return true
  }
  function buy(n=1){
   let got=0
   while(got<n&&open()&&giu()<KHO&&on.purse.have()>=GIA){on.purse.pay(GIA);v.trung.push(quay());got++}
   return got
  }
  // Quà sự kiện: trứng huyết mạch 26 đến 35%, hoặc trứng dạng quý. Kho đầy hoặc khu chưa mở thì trả null.
  function award(quyHiem){
   if(!open()||giu()>=KHO)return null
   const q=quyHiem&&chon(quy.filter(q=>ve(q.id))),i=q?q.loai:chon(co()),c=trung(i,q?q.he:loai[i].he,trong(26,35),Math.floor(rnd()*4),1)
   if(q)c.quy=1
   v.trung.push(c);return c
  }
  // Vòng đầu tiên đi nhanh: ấp 1 phút, ăn 1 phút, phối 10 phút, cho tới khi có con lai đầu tiên.
  const nhanh=()=>!v.dau
  const lo=()=>v.trung.filter(c=>c.ap)
  function ap(id){
   const c=egg(id)
   if(!c||c.ap||lo().length>=LO)return false
   const lai=c.doi>1&&v.dau===1
   c.ap=now()+(nhanh()||lai?MIN:AP);if(lai)v.dau=2
   return true
  }
  // Linh thú lục giữ huyết mạch cao nhất từng có của mỗi dạng.
  const ghi=c=>{const [to,i]=c.quy?[v.quy,dangQuy(c.loai,c.he)]:[v.luc,c.loai*5+c.he];to[i]=Math.max(to[i],c.mau)}
  function no(id){
   const c=egg(id)
   if(!c?.ap||c.ap>now()||v.con.length>=NHA)return null
   const nha=loai[c.loai].khu,k=[nha,1-nha].find(i=>o(i).length<CHO)??-1
   const con={id:c.id,loai:c.loai,he:c.he,mau:c.mau,tp:c.tp,doi:c.doi,canh:0,no:0,tang:0,du:0,khu:k,nghi:0,rut:0,tiem:0,duong:0,vui:0,q:null}
   if(c.quy)con.quy=1
   v.trung.splice(v.trung.indexOf(c),1);v.con.push(con);ghi(con);return con
  }
  const hop=c=>c.khu===loai[c.loai].khu
  const cham=c=>Math.round((nhanh()?MIN:AN)*(hop(c)?.8:1)*(c.tp===3?.8:1))
  // Tính các phần đã tiêu xong. Trả về [con, 'lon' hoặc 'tang'] của những con vừa đổi.
  function tick(){
   const t=now(),out=[]
   for(const c of v.con)while(c.q&&c.q[0]<=t){
    if(--c.q[2])c.q[0]+=c.q[1];else c.q=null
    c.no++
    if(!c.canh){if(c.no>=LON){if(c.q){v.an+=c.q[2];c.q=null}c.canh=1;c.no=0;out.push([c,'lon'])}continue}
    if(++c.du>=phiTang(c.tang+1)){c.tang++;c.du=0;out.push([c,'tang'])}
   }
   return out
  }
  const cho=c=>c.q?c.q[2]:0
  const chua=c=>c.khu<0?0:c.canh?MOI-cho(c):LON-c.no-cho(c)     // còn nhận được mấy phần
  function feed(id,n=1){
   const c=get(id)
   if(!c)return 0
   n=Math.min(n,chua(c),v.an)
   if(n<=0)return 0
   v.an-=n
   if(c.q)c.q[2]+=n
   else{const each=cham(c);c.q=[now()+each,each,n]}
   return n
  }
  const mon=()=>Math.min(Math.floor(v.coc/TRON[0]),Math.floor((s.herb||0)/TRON[1]),on.herbs.any())
  function tron(n=1){
   n=Math.min(n,mon())
   if(n<=0)return 0
   v.coc-=n*TRON[0];s.herb-=n*TRON[1];on.herbs.payAny(n);v.an+=n*TRON[3];return n*TRON[3]
  }
  // Điều kiện lên cảnh tiếp theo: [đủ chưa, chữ] từng mục; null khi đã ở cảnh cao nhất.
  function dieuKien(c){
   const e=c?.canh>0&&c.canh<CAP&&LEN[c.canh]
   if(!e)return null
   const ore=s.ore[e.ore[0]]
   return [[on.realm()>=c.canh,'bạn đạt '+canh[c.canh+1]],[c.no>=e.an,'ăn '+Math.min(c.no,e.an)+'/'+e.an+' phần'],
    [ore>=e.ore[1],Math.min(ore,e.ore[1])+'/'+e.ore[1]+' khoáng '+['Phàm','Hạ','Trung','Thượng'][e.ore[0]]],[on.herbs.old(e.thao)>0,'1 linh thảo '+e.thao+' năm']]
  }
  const canLen=c=>!!dieuKien(c)?.every(d=>d[0])
  function len(id){
   const c=get(id)
   if(!canLen(c)||!on.herbs.payOld(LEN[c.canh].thao))return false
   const [i,n]=LEN[c.canh].ore
   s.ore[i]-=n;c.canh++;c.no=0;return true
  }
  // Dưỡng huyết: năm lần mỗi con, mỗi lần một linh thảo từ 50 năm.
  function duong(id){
   const c=get(id)
   if(!c||c.duong>=5||c.mau>=HET||!on.herbs.payOld(50))return 0
   const was=c.mau
   c.duong++;c.mau=Math.min(HET,c.mau+Math.max(1,Math.round(10*(1-c.mau/HET))));ghi(c);return c.mau-was
  }
  const ngay=()=>Math.floor((now()-new Date(now()).getTimezoneOffset()*MIN)/DAY)
  const rutDuoc=c=>!!c&&c.canh>0&&c.rut<ngay()&&v.ong.length<ONG
  // Rút tinh huyết: mỗi con lớn một ống một ngày, không mất gì. Ống tốt nhất nằm đầu.
  function rut(id){
   const c=get(id)
   if(!rutDuoc(c))return false
   c.rut=ngay();v.ong.push(c.mau);v.ong.sort((a,b)=>b-a);return true
  }
  // Vuốt ve ba lần thì con non vui, cơ hội bạo huyết gấp đôi.
  function vuotVe(id){const c=get(id);if(!c||c.canh||c.vui>2)return false;return ++c.vui===3}
  function tiem(id){
   const c=get(id)
   if(!c||c.canh||c.tiem>=3||!v.ong.length||c.mau>=HET)return null
   const h=v.ong.shift(),bung=rnd()<(c.vui>2?.2:.1),was=c.mau
   const n=(bung?trong(40,60):trong(10,20))*(h>=c.mau-100?1:.5)
   c.tiem++;c.mau=Math.min(HET,c.mau+Math.round(n));if(c.mau>=HET-5)c.mau=HET
   ghi(c);return {bung,them:c.mau-was}
  }
  function ghep(id,g){
   const c=get(id)
   if(!c||c.canh||!v.gen[g]||c.tp===g)return false
   v.gen[g]--;c.tp=g;return true
  }
  const banPhoi=id=>!!v.phoi&&(v.phoi.a===id||v.phoi.b===id)
  function tha(id){
   const c=get(id)
   if(!c||v.khe===id||banPhoi(id))return false
   v.con.splice(v.con.indexOf(c),1);v.gen[c.tp]++;v.an+=1+cho(c);return true
  }
  function doi(id,k){
   const c=get(id)
   if(!c||c.khu===k||![-1,0,1].includes(k)||k>=0&&o(k).length>=CHO)return false
   if(k<0&&c.q){v.an+=c.q[2];c.q=null}
   c.khu=k;return true
  }
  // Vì sao con này chưa phối được, hoặc ''.
  const vuong=c=>!c?'Chọn linh thú':!c.canh?'Con non chưa phối được':banPhoi(c.id)?'Đang phối':c.nghi>now()?'Đang nghỉ':v.khe===c.id?'Đang ra trận':''
  // Cơ hội con ra dạng quý khi loài và hệ đã khớp. 0 là cặp này không ra được.
  function raQuy(a,b,l,h){
   const i=dangQuy(l,h),q=quy[i]
   if(!q||!ve(q.id))return 0
   const giong=[a,b].filter(c=>c.quy&&dangQuy(c.loai,c.he)===i).length
   if(!giong&&!(a.loai!==b.loai&&q.lai.includes(a.loai)&&q.lai.includes(b.loai)))return 0
   return v.hut>=HUT?1:QUY[giong]
  }
  // Bảng xem trước, không chạy ngẫu nhiên.
  function xem(a,b){
   const m=(a.mau+b.mau)/20,out={},[x,y]=them(m)
   for(const l of [a.loai,b.loai])for(const h of [a.he,b.he])out[l+':'+h]=(out[l+':'+h]||0)+25
   return {m,dang:Object.entries(out).flatMap(([k,p])=>{
     const [l,h]=k.split(':').map(Number),r=raQuy(a,b,l,h)
     return [{loai:l,he:h,p:p*(1-r)},{loai:l,he:h,quy:1,p:p*r}].filter(d=>d.p>0)
    }).sort((p,q)=>(q.quy||0)-(p.quy||0)||q.p-p.p),
    vuot:v.truot>2?1:vuot(m),them:[Math.min(100-m,x),Math.min(100-m,y)],tp:tp.map((_,i)=>a.tp===b.tp?(i===a.tp?90:10/3):i===a.tp||i===b.tp?45:5)}
  }
  function phoi(idA,idB){
   const a=get(idA),b=get(idB)
   if(!a||!b||a===b||vuong(a)||vuong(b)||v.phoi||giu()>=KHO||v.an<4)return false
   const l=chon([a,b]).loai,h=chon([a,b]).he,m=(a.mau+b.mau)/20,[thap,cao]=them(m)
   const len=rnd()<vuot(m)||v.truot>2,mau=len?m+trong(thap,cao):Math.max(Math.min(a.mau,b.mau)/10,m-trong(0,3))
   const r=rnd(),t=r<.45?a.tp:r<.9?b.tp:chon([0,1,2,3].filter(i=>i!==a.tp&&i!==b.tp))
   v.truot=len?0:v.truot+1;v.an-=4
   const con=trung(l,h,mau,t,Math.max(a.doi,b.doi)+1),co=raQuy(a,b,l,h)
   if(co){if(rnd()<co){con.quy=1;v.hut=0}else v.hut++}
   v.phoi={a:idA,b:idB,end:now()+(nhanh()?10*MIN:PHOI),trung:con}
   return true
  }
  function nhan(){
   const f=v.phoi
   if(!f||f.end>now())return null
   for(const id of [f.a,f.b]){const c=get(id);if(c)c.nghi=f.end+HOI}
   v.trung.push(f.trung);v.phoi=null;if(!v.dau)v.dau=1
   return f.trung
  }
  // Kết khế: đúng một con ra trận. Gọi lại con đang ra trận thì thu về.
  function khe(id){
   if(!id||v.khe===id){v.khe=0;return true}
   if(!raDuoc(get(id))||banPhoi(id))return false
   v.khe=id;return true
  }
  // Sức của một con: phan là sát thương so với chủ, do là phần khí huyết đỡ được, cd là giây hồi chiêu.
  function suc(c){
   const l=cua(c),k=heSo(c.mau)*(1+.05*c.tang),kim=c.he===0?1.08:1
   const xa=XA**Math.max(0,Math.min(CAP-1,on.realm())-(Math.max(1,c.canh)-1))
   return {phan:GOC*k*kim*(c.tp===2?1.12:1)*xa,do:Math.min(.35,DO*Math.sqrt(k)*kim*(c.tp===1?1.12:1)*xa),cd:l.cd*(c.he===2?.92:1)*(c.tp===0?.85:1)}
  }
  const ra=()=>{const c=open()&&v.khe?get(v.khe):null;return raDuoc(c)?c:null}
  // Phần góp thêm khi đánh đều, dùng cho Lực chiến.
  const MUC={don:1,lan:1.05,la:1.05,yeu:1,truc:1,loi:1.15,bang:1.15,cuu:1.15},THAN={hoi:.35,giap:.5,truc:1.3}
  function worth(){
   const c=ra()
   if(!c)return {hit:1,body:1}
   const u=suc(c),r=cua(c).role
   return {hit:1+u.phan*MUC[r],body:1+u.do*(THAN[cua(c).ho.loai]||0)}
  }
  // Có việc đang chờ thì hiện chấm đỏ.
  function ready(){
   if(!open())return false
   const t=now()
   return !v.mo||!!v.phoi&&v.phoi.end<=t||v.trung.some(c=>c.ap&&c.ap<=t)||lo().length<LO&&v.trung.some(c=>!c.ap)
  }
  return {data:v,show:f=>{ve=f},link:o=>{Object.assign(on,o)},co,open,painted,start,buy,award,ap,no,tick,feed,chua,cho,mon,tron,canLen,dieuKien,len,duong,rut,rutDuoc,vuotVe,tiem,ghep,tha,doi,vuong,banPhoi,xem,phoi,nhan,khe,suc,ra,worth,ready,get,egg,o,giu,lo,hop,cham,nhanh}
 }
 return {MIN,he,INK,loai,quy,QUY,HUT,dangQuy,cua,tp,bac,BAC,khu,canh,raTu,raDuoc,GIA,KHO,CHO,LO,NHA,ONG,AN,AP,PHOI,HOI,MOI,LON,LEN,TRON,CAP,HET,vuot,them,phiTang,fresh,valid,migrate,attach,bacOf:h=>Math.min(4,Math.floor((h-1)/200))}
})()
