// Sự kiện: đếm việc, nhận một lần, qua ngày, trần đào mỏ, truy nã, kỳ duyên, tổng quà, save hỏng. Luật ở docs/Su-kien.md
globalThis.window=globalThis;load('js/crafting.js')
load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');load('js/gear.js');load('js/khai-mo.js');load('js/su-kien.js')
eval(readFile('js/path.js')+`
function ok(x,m){if(!x)throw Error(m)}
const day=864e5,C=window.LinhCraft
let gio=new Date(2026,11,26,9).getTime(),seed=7
const rnd=()=>(seed=seed*16807%2147483647)/2147483647
Date.now=()=>gio
function moi(old){
 const P=cultivate(old||{...KhaiMo.fresh(),last:gio},rnd),p={active:[],equipmentV1:{items:[],worn:[]}}
 C.init(p);p.gold=1e4;P.thu.show(()=>true);P.khoi.show(()=>true)
 const K=SuKien.attach(P.s,{P,world:()=>p,C,now:()=>gio,random:rnd})
 return {P,p,s:P.s,K,v:K.data}
}
const luu=s=>readRoadSave(JSON.stringify(s))
// Người mới: hiện dần theo tầng, chưa có gì để nhận.
{
 const {s,K,v}=moi()
 ok(!K.show.khai()&&!K.show.mo()&&!K.show.doi(),'tầng 1 chưa hiện')
 s.path.seen=3;ok(K.show.khai()&&K.show.doi()&&!K.show.nay()&&K.day()===1&&K.first(),'tầng 3')
 K.dem('diet',20);ok(!v.mo.le&&K.goi.khai(),'chưa mở mỏ thì yêu không ra cuốc')
 ok(K.claimTask(0,0).length===1&&!K.claimTask(0,0)&&!K.claimTask(1,0)&&!K.claimTask(0,1)&&K.an()===1,'nhận một lần, ngày sau còn khóa')
 ok(!K.claimChest(0,0)&&!K.claimMoc(0)&&!K.checkin()&&!K.claimNhat(0),'chưa đủ')
 ok(luu(s)&&SuKien.valid(JSON.parse(JSON.stringify(v))),'save')
 // Phần sự kiện hỏng chỉ bỏ riêng nó.
 for(const bad of [{...v,at:-1},{...v,khai:['<b>']},{...v,mo:{...v.mo,o:[1,2]}},{...v,truy:{ban:[{viec:99}],lam:-1,tu:0,xong:0}},{...v,duyen:{...v.duyen,dang:99}},null,7,'x']){
  ok(!SuKien.valid(bad),'phải coi là hỏng');const t=moi({...JSON.parse(JSON.stringify(s)),skien:bad});ok(t.v.khai.length===0&&t.s.path.seen===3,'chỉ bỏ sự kiện')
 }
}
// Trọn tuần: mọi nhiệm vụ đủ thì nhận hết, đúng 63 việc, quà không có tu vi, đan hay ải.
{
 const {P,p,s,K,v}=moi();Object.assign(s,{up:true,coreRealm:1,xp:10,level:40,stage:5,highestMap:6,bossCleared:27,rewardClaimed:27});s.path.seen=13
 s.depth.best=[50,9,9,9,9,9];s.personal.plus.fill(9)
 for(let i=0;i<8;i++){const x=P.personal.award();ok(x&&x.rank===40&&x.roll===100,'đồ bậc cao nhất');P.personal.wear(x.id)}
 ok(new Set(s.personal.worn.map(x=>x.slot)).size===8,'món thưởng rải đủ tám ô')
 for(const id of [6,9,4,10,5])s.khoi.co[id]={plan:0,sao:6,cap:3,manh:0}
 P.build().doi=[6,9,4];for(const id of ['a'])P.build().ids=[1,2,3,4,5]
 for(const k of BiTich.skills.slice(0,12))s.sach.sk[k.id]=1;P.build().phap={bi:['khai-thuc','kiem-mang','phan-quang'],chu:[],tam:''}
 P.thu.start();s.thu.con.push({id:99,canh:1});s.thu.khe=99
 const lam=()=>{for(const ev of Object.keys(v.dem).concat('diet','tinhanh','xuong','nang','ren','ve','luyen','cung','ngo','hop','goi','capkhoi','dau','hai','no','an','phoi','dao','truy','duyen','danh','ruongngay'))K.dem(ev,9999)}
 lam()
 v.dem.tangmo=20
 const xp=s.xp,pills=p.pills.join(),boss=s.bossCleared,ve=s.tickets,lenh=s.lenh
 let n=0,tong={}
 const gop=l=>{for(const q of l||[])tong[q.name.replace(/Trang bị.*/,'')]=(tong[q.name]||0)+q.n;return !!l}
 for(let d=0;d<7;d++){
  if(d)gio+=day
  K.date();ok(K.day()===d+1,'ngày '+d);if(d){ok(!K.claimTask(d,0),'ngày mới đếm lại');lam()}s.thu.trung.length=0
  SuKien.days[d].tasks.forEach((t,i)=>{ok(gop(K.claimTask(d,i)),'việc '+d+'-'+i+' '+t[0]);n++})
  K.chests(d).forEach((c,i)=>ok(gop(K.claimChest(d,i))&&!K.claimChest(d,i),'rương '+d+'-'+i))
 }
 ok(n===63&&K.an()===63,'63 việc: '+n)
 s.thu.trung.length=LinhThu.KHO;ok(!K.claimMoc(6,2)&&!v.moc.includes(6),'kho trứng đầy thì giữ mốc');s.thu.trung.length=0
 SuKien.moc.forEach((m,i)=>ok(gop(K.claimMoc(i,2))&&!K.claimMoc(i,2),'mốc '+i))
 ok(s.thu.trung[0]?.quy===1&&LinhThu.valid({...s.thu,con:[],khe:0}),'trứng quý')
 ok(s.xp===xp&&p.pills.join()===pills&&s.bossCleared===boss,'không cho tu vi, đan, ải')
 print('  Khai Sơn cả tuần: vé '+(s.tickets-ve)+', lệnh '+(s.lenh-lenh))
 ok(s.tickets-ve<=70&&s.lenh-lenh<=50,'tổng vé')
 gio+=2*day;K.date();ok(K.day()===9&&!K.show.khai(),'nhận hết thì ẩn')
}
// Quá hạn: hai ngày để nhận, sau đó đóng. Hội mở từ ngày 8, xoay vòng ba ngày.
{
 const {s,K,v}=moi();s.path.seen=13;K.dem('diet',5000)
 gio+=7*day;K.date();ok(K.show.khai()&&K.claimTask(0,0),'ngày 8 còn nhận')
 const h=K.lehoi();ok(h&&h.diem===0&&h.left>2*day&&h.left<=3*day,'hội bắt đầu từ 0')
 K.dem('diet',800);ok(K.lehoi().diem===800&&K.claimHoi(0)&&!K.claimHoi(0),'điểm hội')
 gio+=3*day;K.date();ok(!K.show.khai()&&!K.claimTask(0,1)&&K.lehoi().ten!==h.ten&&K.lehoi().diem===0,'hội sau')
}
// Điểm danh, nhật khóa, quà đợi, linh vũ và ngày mới.
{
 const {s,K,v,P}=moi();s.path.seen=13;P.khoi.day(gio)
 ok(K.checkin().day===1&&!K.checkin(),'điểm danh')
 for(const k of SuKien.khoa)K.dem(k[0],999)
 ok(K.diem()===100&&K.claimNhat(4)&&!K.claimNhat(4)&&v.dem.ruongngay>=1,'nhật khóa')
 ok(!K.claimDoi(),'chưa tới giờ');for(let i=0;i<61;i++)K.tick(1)
 ok(K.claimDoi()&&!K.claimDoi()&&K.cho().at===3,'quà đợi')
 ok(!K.mua(),'mưa chưa tới');v.giay=12*60;ok(K.mua()&&K.claimVu(1e9)&&!K.claimVu(3),'hứng một lần')
 v.giay=3600*5;let n=0;while(K.claimDoi())n++;ok(n===7&&!K.cho(),'tám phần ngày đầu')
 gio-=2*day;ok(!K.date(),'lùi giờ không được gì');gio+=3*day;ok(K.date()&&K.cho().at===2&&K.diem()===0&&!K.first(),'ngày mới')
 v.giay=3600;ok(K.claimVu(0),'hứng 0 vẫn có quà')
}
// Đào mỏ: trần cuốc, ô phải cạnh lối, luôn tới được cửa, vé và lệnh có trần.
{
 const {s,K,v}=moi();s.path.seen=13;v.mo.cuoc=0
 K.dem('diet',1e5);ok(v.mo.cuoc===SuKien.MO.ngay&&(K.dem('diet',1e4),v.mo.cuoc===SuKien.MO.ngay)&&!K.away(600),'trần cuốc')
 ok(!K.dao(0)&&!K.xuong(),'ô xa và chưa có cửa')
 const ve=s.tickets,lenh=s.lenh;let dig=0
 for(let t=0;t<60;t++){
  let g=0;while(!K.cua()){v.mo.cuoc=9;const o=K.hang().filter(o=>o.toi);ok(o.length&&g++<36,'đường tới cửa');ok(K.dao(o[Math.floor(rnd()*o.length)].i),'đào');dig++}
  if((v.mo.tang+1)%5)ok(K.xuong(),'xuống');else{const a=s.tickets+s.lenh+s.sach.qua.length+s.personal.pack.length;ok(K.xuong().list.length&&s.tickets+s.lenh+s.sach.qua.length+s.personal.pack.length>a,'mốc tầng')}
 }
 ok(v.mo.ve<=2&&v.mo.lenh<=1&&luu(s),'trần vé trong mỏ')
 print('  Đào mỏ: trung bình '+(dig/60).toFixed(1)+' cuốc một tầng')
 ok(dig/60>6&&dig/60<26,'độ sâu một ngày')
}
// Truy nã và kỳ duyên.
{
 const {s,p,K,v}=moi();s.path.seen=13
 for(let i=0;i<5;i++){
  const b=K.bang()[1];ok(K.bang().length===3&&new Set(K.bang().map(b=>b.yeu)).size===3&&K.nhanLenh(1)&&!K.nhanLenh(0)&&!K.doiLenh()&&!K.claimTruy(),'nhận lệnh')
  K.dem(SuKien.viec[b.viec][0],b.can);ok(K.claimTruy()&&!K.claimTruy(),'xong lệnh')
 }
 ok(!K.nhanLenh(0)&&!K.conTruy(),'năm lệnh một ngày')
 v.giay=0;let gap=0
 for(let i=0;i<4*3600;i++)if(K.tick(1)){gap++;const d=K.gap(),g0=p.gold;ok(d&&SuKien.valid(JSON.parse(JSON.stringify(v))),'gặp');p.gold=0;ok(!d.chon[1][1]?.vang||!K.chon(1),'thiếu tiền');p.gold=g0;if(K.gap())ok(K.chon(gap%2)||K.chon(0),'chọn')}
 ok(gap===SuKien.DUYEN.ngay,'mười kỳ duyên: '+gap)
 for(const d of SuKien.duyen)for(const c of d.chon)ok(c[2].reduce((n,x)=>n+x[0],0)===100,'tỷ lệ '+d.ten)
}
print('sự kiện OK')
`)
