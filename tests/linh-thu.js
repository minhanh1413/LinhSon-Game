// Linh thú: tỷ lệ phối, xem trước, kho trứng, nhận trứng, save hỏng và save cũ. Luật ở docs/Linh-thu.md
load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');eval(readFile('js/path.js')+`
function ok(x,m){if(!x)throw Error(m)}
let gio=1.8e12,vang=1e9,thao=1e6,seed=7
const random=()=>(seed=seed*16807%2147483647)/2147483647
const moi=(realm=1)=>{
 const s={herb:1e6,ore:[1e6,1e6,1e6,1e6,1e6]};LinhThu.migrate(s)
 const T=LinhThu.attach(s,{random,now:()=>gio,realm:()=>realm,purse:{have:()=>vang,pay:n=>{vang-=n}},herbs:{old:()=>thao,payOld:()=>thao>0&&!!thao--,any:()=>thao,payAny:n=>{thao-=n}}})
 T.show(()=>true);return {s,T,v:s.thu}
}
// Chưa đủ hình hoặc chưa Trúc Cơ thì cả khu đóng.
{const {T,v}=moi(0);ok(!T.open()&&!T.start()&&!T.buy()&&!v.trung.length,'đóng khi chưa Trúc Cơ')}
{const {T}=moi();T.show(id=>id==='long');ok(!T.open(),'cần hai loài đã vẽ');ok(T.worth().hit===1,'chưa mở thì không cộng')}
// Vòng đầu: hai trứng khác loài, ấp, ăn, lớn.
const {s,T,v}=moi()
ok(T.start()&&!T.start()&&v.trung.length===2&&v.trung[0].loai!==v.trung[1].loai&&v.an===12,'quà mở khu')
ok(T.ap(1)&&T.ap(2)&&!T.ap(1)&&!T.no(1),'ấp')
gio+=LinhThu.MIN;const a=T.no(1),b=T.no(2)
ok(a&&b&&!T.no(1)&&!T.phoi(1,2),'nở một lần, con non chưa phối')
ok(T.feed(1,99)===4&&T.feed(1)===0&&T.feed(2,4)===4&&v.an===4,'ăn vừa đủ')
gio+=5*LinhThu.MIN;ok(T.tick().length===2&&a.canh===1&&b.canh===1&&!a.q&&!T.tick().length,'lớn')
// Kho trứng đầy thì không mất tiền.
{const before=vang,got=T.buy(99);ok(got===12&&before-vang===12*LinhThu.GIA&&T.buy()===0&&!T.phoi(1,2)&&v.an===4,'kho đầy')}
v.trung.length=0
ok(T.phoi(1,2)&&!T.phoi(1,2)&&!T.nhan()&&!T.tha(1),'một tổ phối')
gio+=10*LinhThu.MIN;ok(T.nhan()&&!T.nhan()&&v.trung.length===1&&v.trung[0].doi===2,'nhận đúng một trứng')
ok(T.vuong(a)==='Đang nghỉ','cha mẹ nghỉ');gio+=LinhThu.HOI
// 100.000 lượt phối đúng tỷ lệ đã báo.
{
 Object.assign(a,{loai:0,he:2,mau:300,tp:0});Object.assign(b,{loai:3,he:4,mau:500,tp:2})
 const x=T.xem(a,b),N=1e5,dang={},tp=[0,0,0,0];let hon=0,min=1e9,max=0,lien=0,dai=0
 ok(x.dang.reduce((n,d)=>n+d.p,0)===100&&Math.abs(x.tp.reduce((n,p)=>n+p)-100)<1e-9,'xem trước cộng đủ 100%')
 for(let i=0;i<N;i++){
  v.an=4;v.trung.length=0;a.nghi=b.nghi=0
  ok(T.phoi(1,2),'phối');const e=v.phoi.trung;v.phoi=null
  dang[e.loai+':'+e.he]=(dang[e.loai+':'+e.he]||0)+1;tp[e.tp]++
  if(e.mau>400){hon++;min=Math.min(min,e.mau);max=Math.max(max,e.mau);lien=0}else{ok(e.mau>=300,'không dưới cha mẹ');dai=Math.max(dai,++lien)}
 }
 for(const d of x.dang)ok(Math.abs(dang[d.loai+':'+d.he]/N*100-d.p)<.7,'tỷ lệ dạng')
 x.tp.forEach((p,i)=>ok(Math.abs(tp[i]/N*100-p)<.7,'tỷ lệ thiên phú'))
 const p=x.vuot  // trượt ba lần thì lần thứ tư chắc lên
 ok(hon/N>=p-.01&&hon/N<p+.03&&dai<=3,'cơ hội vượt '+hon/N+' '+p)
 ok(min>=400+x.them[0]*10-2&&max<=400+x.them[1]*10+2,'khoảng cộng')
}
// Tinh huyết, gen, dưỡng huyết đều có trần.
{
 a.rut=0;ok(T.rut(1)&&!T.rut(1)&&v.ong.length===1,'một ống một ngày')
 v.trung=[{id:++v.seq,loai:1,he:3,mau:200,tp:0,doi:2,ap:1}];const c=T.no(v.seq)
 v.ong=[900,900,900,900];for(let i=0;i<3;i++){const was=c.mau,r=T.tiem(c.id);ok(r&&c.mau-was===r.them&&r.them>=10&&r.them<=60,'tiêm')}
 ok(!T.tiem(c.id)&&v.ong.length===1,'tối đa ba ống');v.gen[2]=1;ok(T.ghep(c.id,2)&&c.tp===2&&!T.ghep(c.id,2)&&!v.gen[2],'ghép gen')
 for(let i=0;i<9;i++)T.duong(c.id);ok(c.duong===5&&c.mau<=1000,'dưỡng huyết')
 ok(T.vuotVe(c.id)===false&&T.vuotVe(c.id)===false&&T.vuotVe(c.id)===true&&!T.vuotVe(c.id),'vuốt ve')
 ok(!T.khe(c.id)&&T.khe(1)&&!T.tha(1)&&T.ra()===a&&T.worth().hit>1,'kết khế')
 const n=v.con.length;ok(T.tha(c.id)&&v.con.length===n-1&&v.gen[2]===1,'thả ra gen')
}
// Dạng quý: đúng cặp, đúng tỷ lệ đã báo, hụt năm lần thì chắc chắn, truyền được, save giữ được.
{
 const {T,v}=moi(2),con=(id,x)=>({id,loai:0,he:2,mau:300,tp:0,doi:1,canh:1,no:0,tang:0,du:0,khu:-1,nghi:0,rut:0,tiem:0,duong:0,vui:0,q:null,...x})
 v.seq=9;v.dau=2;v.con=[con(1,{he:0}),con(2,{loai:2,he:0}),con(3,{loai:3,he:0}),con(4,{he:0,quy:1}),con(5,{he:0,quy:1})]
 const lai=(a,b,n)=>{let ra=0,khop=0,dai=0,lien=0;for(let i=0;i<n;i++){v.an=4;for(const c of v.con)c.nghi=0;ok(T.phoi(a,b),'phối quý');const e=v.phoi.trung;v.phoi=null;ok(!e.quy||e.loai===0&&e.he===0,'quý đúng dạng');if(e.loai===0){khop++;if(e.quy){ra++;lien=0}else dai=Math.max(dai,++lien)}}return {p:ra/n,dai}}
 const x=T.xem(T.get(1),T.get(2));ok(Math.abs(x.dang.reduce((n,d)=>n+d.p,0)-100)<1e-9&&x.dang[0].quy&&Math.abs(x.dang[0].p-10)<1e-9,'xem trước quý')
 const a=lai(1,2,40000);ok(a.p>.10&&a.p<.145&&a.dai===LinhThu.HUT,'tỷ lệ quý '+a.p+' '+a.dai)
 v.hut=0;ok(lai(1,3,3000).p===0&&v.hut===0,'cặp khác không ra quý')
 v.hut=0;ok(Math.abs(lai(4,5,20000).p-.71)<.04,'hai cha mẹ quý');v.hut=0
 T.show(id=>id!=='loi-long');ok(T.xem(T.get(1),T.get(2)).dang.every(d=>!d.quy),'chưa có hình thì không ra');T.show(()=>true)
 ok(T.suc(T.get(4)).phan>0&&LinhThu.cua(T.get(4)).id==='loi-long','sức dạng quý')
 v.trung=[{id:9,loai:0,he:0,mau:400,tp:0,doi:2,ap:1,quy:1}];ok(T.no(9).quy===1&&v.quy[0]===400&&!v.luc[0],'nở giữ dạng quý')
 const d=JSON.parse(JSON.stringify(v));ok(LinhThu.valid(d),'save dạng quý');d.con[3].he=1;ok(!LinhThu.valid(d),'quý sai hệ')
 const cu=JSON.parse(JSON.stringify(v));delete cu.quy;delete cu.hut;ok(LinhThu.valid(cu),'save đợt một');const o={thu:cu};LinhThu.migrate(o);ok(o.thu.quy.length===3&&o.thu.hut===0,'nâng save')
}
// Lên Trúc Cơ rồi Kết Đan, không vượt quá chủ.
{
 const {s,T,v}=moi(1);v.seq=1;v.con=[{id:1,loai:0,he:2,mau:300,tp:0,doi:1,canh:1,no:5,tang:0,du:0,khu:-1,nghi:0,rut:0,tiem:0,duong:0,vui:0,q:null}];const c=v.con[0]
 ok(!T.len(1),'chưa ăn đủ');c.no=6;const ore=s.ore[1];ok(T.len(1)&&c.canh===2&&!c.no&&ore-s.ore[1]===60,'Trúc Cơ')
 c.no=50;ok(!T.len(1)&&!T.dieuKien(c)[0][0],'không vượt chủ')
 const u=moi(2);u.v.seq=1;u.v.con=[{...c}];const yeu=u.T.suc(u.v.con[0]).phan;ok(u.T.len(1)&&u.v.con[0].canh===3&&u.T.suc(u.v.con[0]).phan>yeu,'Kết Đan')
 const n=moi(3);n.v.seq=1;n.v.con=[{...c,canh:3,no:24}];ok(!u.T.len(1)&&n.T.len(1)&&n.v.con[0].canh===4&&!n.T.dieuKien(n.v.con[0])&&!n.T.len(1),'Nguyên Anh')
}
// Gấu Trúc phải tới Trúc Cơ mới ra trận; save cũ đang để nó ra trận thì về vườn.
{
 const {T,v,s}=moi(2),con=(id,x)=>({id,loai:4,he:1,mau:300,tp:0,doi:1,canh:1,no:0,tang:0,du:0,khu:-1,nghi:0,rut:0,tiem:0,duong:0,vui:0,q:null,...x})
 v.seq=3;v.con=[con(1),con(2,{canh:2}),con(3,{loai:0})]
 ok(!T.khe(1)&&!v.khe&&T.khe(2)&&T.ra()===v.con[1]&&T.khe(3)&&v.khe===3,'cảnh ra trận')
 v.khe=1;ok(LinhThu.valid(v)&&T.ra()===null&&T.worth().hit===1,'chưa đủ cảnh thì không góp sức');LinhThu.migrate(s);ok(!v.khe,'save cũ về vườn')
}
// Nấu linh thực.
v.coc=9;{const an=v.an;ok(T.mon()===2&&T.tron(9)===8&&v.coc===1&&v.an===an+8,'nấu')}
// Tắt game rồi mở lại: kết quả như để máy chạy.
{v.an=24;T.feed(1,24);const was=a.tang;gio+=864e5;T.tick();ok(a.tang>was&&!a.q,'ăn khi tắt game')}
// Lưu và đọc lại.
const day=JSON.parse(JSON.stringify(v));ok(LinhThu.valid(day),'save lành')
for(const f of [d=>d.con[0].mau=1001,d=>d.con[0].id=d.con[1].id,d=>d.con[0].loai=5,d=>d.an=-1,d=>d.khe=99,d=>d.gen=[0],d=>d.con[0].q=[1,0,3],d=>d.luc[0]=NaN,d=>d.phoi={},d=>d.trung=Array(13).fill(d.con[0]),d=>delete d.hat]){
 const d=JSON.parse(JSON.stringify(day));f(d);ok(!LinhThu.valid(d),'save hỏng bị từ chối '+f)
}
const old={stage:1,sets:[0,1].map(()=>({ids:[],skills:[],pet:0,spell:1})),bag:[],ore:[3,2,1,0,0],tickets:8,last:0}
ok(readRoadSave(JSON.stringify(old)),'save cũ mở được')
const p=cultivate(old,()=>.99);p.s.thu=day
ok(readRoadSave(JSON.stringify(p.s)),'save có linh thú');p.s.thu.con[0].tp=9;ok(!readRoadSave(JSON.stringify(p.s)),'save hỏng')
`)
