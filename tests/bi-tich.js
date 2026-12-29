// Công pháp và sách nghề: dữ liệu, tham ngộ, đọc sách, vận công, sáu lối đánh trong trận, chuyển save cũ và chặn save hỏng.
eval(readFile('tests/road.js').split('const mids=')[0]+`
const B=BiTich,p=check.P,same=(a,b,m)=>expect(JSON.stringify(a)===JSON.stringify(b),m+': '+JSON.stringify(a)+' khác '+JSON.stringify(b))
const load=v=>readRoadSave(typeof v==='string'?v:JSON.stringify(v))
const lucky=list=>()=>list.length>1?list.shift():list[0]

// Dữ liệu
same(B.sets.map(b=>b.skills.length),[8,8,11,9,8,8],'52 skill')
expect(new Set(B.skills.map(k=>k.id)).size===52&&new Set(B.skills.map(k=>k.icon)).size===52,'khóa và biểu tượng không trùng')
for(const b of B.sets){
 same(b.skills.filter(k=>!k.extra).map(k=>k.rank),[0,0,1,1,2,2,3,3],'bậc của '+b.id)
 for(const k of b.skills){
  expect(k.v.length===5&&k.v.every(v=>v>0),'mức của '+k.id)
  for(let lv=1;lv<6;lv++)expect(!/[{}]|undefined|NaN/.test(B.say(s,k.id,lv)),'lời của '+k.id)
  if(k.active)expect(ChieuLon.list[k.id]&&k.every>4,'chiêu '+k.id)
 }
 for(const lv of [1,2])expect(!/[{}]|undefined/.test(B.sayHeart(b.id,lv)),'Chân ý '+b.id)
}
expect(Object.keys(ChieuLon.list).length===12,'mười hai chiêu')
for(const v of Object.values(ChieuLon.list))for(const held of [v.held||0,1,2]){
 let last=0,seen=[]
 for(let u=0;u<ChieuLon.life(v,held);u+=.01){const i=ChieuLon.frame(v,u,held);if(i!=null){expect(i>=0&&i<16,'khung '+i);seen.push(i)}}
 expect(seen.at(-1)>=(v.frames||16)-1&&v.from+v.hits.at(-1)[0]*v.pace<ChieuLon.life(v,v.held||0),'đủ khung '+v.file+' '+seen.at(-1))
}
same(B.books.map(b=>b.pages.length),[5,5],'sách nghề')
const code=readFile('js/road.js')+readFile('js/path.js')+readFile('js/crafting.js')
for(const g of B.pages)expect(code.includes("('"+g.ev+"'"),'chưa có chỗ nào đếm '+g.ev)

// Tham ngộ
Object.assign(s,{sach:B.fresh(),tickets:400,coreRealm:0,up:false,root:null,pity:[0,0]})
same(B.draw(s,'than',lucky([.5,.1,.1,.6])),{got:[{skill:'hoi-kiem',rank:0}]},'một tàn quyển của bộ đang chọn')
same(B.draw(s,'than',lucky([.5,.99,.1,.1])),{got:[{skill:'hop-kiem',rank:3}]},'bậc Tím')
same([s.sach.tq,s.tickets],[{'hoi-kiem':1,'hop-kiem':1},398],'vào túi')
expect(B.draw(s,'hoa',lucky([.001])).got[0].set==='hoa'&&s.sach.qc.hoa===1&&s.pity[0]===0,'may mắn ra quyển Cam đúng bộ')
{let n=0;for(let i=0;i<B.CAM;i++)n+=B.draw(s,'phu',()=>.5).got.filter(v=>v.set).length;expect(n===1&&s.sach.qc.phu===1,'lượt cuối chắc được quyển Cam')}
s.tickets=0;expect(B.draw(s,'than',()=>0)===null&&s.tickets===0,'hết vé thì thôi')
s.tickets=99;s.sach.tan.dan=14;same(B.draw(s,'dan',lucky([.5,.7])),{whole:0,books:1,scraps:3},'sách nghề vẫn ra tàn trang')

// Đọc sách
s.sach=B.fresh();s.sach.tq={'khai-thuc':15,'kiem-tran':1};s.sach.qc={than:5}
expect(!B.read(s,'kiem-tran')&&!B.readBook(s,'than')&&!B.read(s,'hop-kiem'),'Luyện Khí chỉ đọc tới Lam')
same([1,2,3,4,5,6,7].map(()=>B.read(s,'khai-thuc')),[1,2,3,4,5,0,0],'11 tàn quyển lên đủ năm trọng')
expect(s.sach.tq['khai-thuc']===4&&B.trade(s)===1&&!s.sach.tq['khai-thuc'],'bốn quyển thừa đổi một vé')
s.up=true;expect(B.read(s,'kiem-tran')===1,'Trúc Cơ đọc được Tím')
expect(B.readBook(s,'than')===1&&s.sach.bo.than===1&&B.set('than').skills.every(k=>s.sach.sk[k.id]>=3)&&s.sach.sk['khai-thuc']===5,'quyển Cam học cả bộ, không hạ trọng cũ')
expect(!B.readBook(s,'than'),'lên Đỏ cần Kết Đan');s.coreRealm=2
s.sach.qc.than=2;expect(!B.readBook(s,'than'),'lên Đỏ cần ba quyển');s.sach.qc.than=4
expect(B.readBook(s,'than')===2&&s.sach.sk['hoi-kiem']===5,'lên Đỏ thì đủ năm trọng')
{const had=s.tickets;expect(B.readBook(s,'than')===3&&s.tickets===had+B.OVER&&!s.sach.qc.than,'dư nữa thì ra vé')}
for(const k of B.set('moc').skills.slice(0,7))s.sach.sk[k.id]=1
expect(!B.bind(s,'moc'),'thiếu một skill');s.sach.sk['hop-kich']=1;expect(!B.bind(s,'moc'),'chưa đủ trọng');for(const k of B.set('moc').skills)s.sach.sk[k.id]=3;expect(B.bind(s,'moc')&&s.sach.bo.moc===1&&!B.bind(s,'moc'),'đủ tám tàn quyển hợp thành quyển Cam')

// Vận công
const b=p.build();b.phap=B.bare();b.ids=[];s.coreRealm=0;s.up=false
expect(!B.wear(s,b,'luu-hoa'),'chưa học không đeo được')
expect(B.wear(s,b,'khai-thuc')&&B.wear(s,b,'hoi-kiem')&&!B.wear(s,b,'kiem-mang')&&!B.wear(s,b,'kiem-tran'),'Luyện Khí hai ô bị động, chưa có ô chủ động')
expect(B.wear(s,b,'khai-thuc')&&b.phap.bi.length===1,'bấm lần nữa là thu công')
s.up=true;B.wearSet(s,b,'than')
same([b.phap.bi.length,b.phap.chu.length,b.phap.tam,B.heart(s,b).id],[6,2,'than','than'],'vận cả bộ thì có Chân ý')
expect(B.follow(s,b,'moc')&&!B.heart(s,b)&&!B.follow(s,b,'hon'),'chủ tu bộ khác mà không đủ bốn skill thì tắt')
B.follow(s,b,'than')
expect(B.arts(s,b,0,2).great.length===0&&B.arts(s,b,0,3).great.length===1&&B.arts(s,b,0,4).great.length===2,'đủ kiếm mới tung')
s.sach.sk['vo-kiem']=5;s.sach.sk['doan-kiem']=5;s.sach.sk['khong-thu']=5;b.phap={bi:['vo-kiem','doan-kiem','khong-thu'],chu:[],tam:''}
expect(B.arts(s,b,0,0).tay>B.arts(s,b,0,1).tay*1.5&&B.arts(s,b,0,0).quick>1&&B.arts(s,b,0,1).quick===1,'tay không thì mạnh hơn, đeo kiếm vẫn đánh bình thường')
expect(B.count4(b,'hoa')===2,'đếm skill cùng bộ')

// Trận thật: mỗi bộ chạy Chân ý và tung cả hai chiêu, vẽ không lỗi
{
 const keep=JSON.stringify(s.sach),worn=b.phap,base=JSON.stringify({spell:b.spell,auto:s.auto})
 s.coreRealm=2;s.up=true;s.stage=5;s.highestMap=6
 for(const v of B.sets){
  for(const x of s.sets)x.phap=B.bare()
  s.sach=B.fresh();s.sach.qc={[v.id]:1};B.readBook(s,v.id);s.bag=[];b.ids=[]
  if(v.src==='kiem'){for(let k=1;k<6;k++){s.ore.fill(100);p.forge(0,k)};b.ids=s.bag.map(x=>x.id).slice(0,5)}
  if(v.src==='khoi'){s.khoi.co[8]={plan:0,sao:10,cap:40,manh:0};b.doi=[8]}
  b.phap=B.bare();B.wearSet(s,b,v.id);b.spell=v.id==='phu'?1:0;s.auto=false;s.stock[1]=1e4;p.selectMap(6);check.reset()
  const seen=new Set(),was=s.stock[1];let on=0,off=0
  for(let i=0;i<1600;i++){check.tick(.05);if(check.art.cast)seen.add(check.art.cast.id);if(check.bo.stance)on++;else off++;if(i%2)paint()}
  same([...seen].sort(),v.skills.filter(k=>k.active).map(k=>k.id).sort(),'tung cả hai chiêu của '+v.id)
  if(v.id==='phu')expect(s.stock[1]<was,'phù bị trừ')
  if(v.id==='than')expect(on>200&&off>200,'phân thần có lúc chạy có lúc nghỉ: '+on+' '+off)
  if(v.id==='hon')expect(s.sach.hon>20&&s.sach.hon<=100,'gom hồn '+s.sach.hon)
  expect(load(s),'save của bộ '+v.id)
 }
 // Huyết Bất Diệt cứu một lần mỗi trận, đốt hết hồn
 s.sach=B.fresh();s.sach.sk={'bat-diet':3};b.phap={bi:['bat-diet'],chu:[],tam:''};b.doi=[];s.sach.hon=50;p.selectMap(1);check.reset();check.tick(.05)
 check.incoming({hp:1,x:300,y:340,stats:{def:0}},1e12);expect(check.hp>0&&s.sach.hon===0,'đứng dậy');check.incoming({hp:1,x:300,y:340,stats:{def:0}},1e12);expect(check.hp<=0,'chỉ một lần');check.reset()
 // Sách nghề: ô riêng dùng chung hai bộ
 for(const g of B.pages)s.sach.hoc[g.id]=6
 for(const g of B.books)s.sach.doc[g.id]=6
 expect(B.wear(s,b,'on-lo')&&B.wear(s,b,'ngung-duoc')&&!B.wear(s,b,'ket-dan'),'Kết Đan có hai ô nghề')
 expect(B.skill(s,'on-lo')===.2&&B.skill(s,'ket-dan')===0,'chỉ trang đang đeo có tác dụng')
 s.sach.nghe=['luyen-khoang','giai-khi']
 for(let k=1;k<=8;k++){s.ore.fill(1e5);for(let i=0;i<300;i++){const x=p.forge(0,k);p.salvage(x)}expect(s.ore[0]<1e5-300,'rèn rồi phân giải sinh lời: '+k+' '+s.ore[0])}
 s.sach.nghe=['tinh-khi'];s.ore.fill(1e5)
 for(let i=0;i<200;i++){const x=p.forge(4,5);if(!x)break;for(const [i,v] of Object.entries(x.lines))expect(Number.isInteger(v)&&v<=p.limits[i],'dòng vượt trần');s.bag.shift()}
 for(const cmd of ['dong:1','tilesach','timsach:hoa','timsach:la','dong:2','so:dan','so:phu','so:khoi','so:la','xemsach:dan','trongo:nghe','dong:0','xemsach:la','xemsach:hoa'])expect((action(cmd),drawPanel(),true),cmd)
 for(const id of ['so-dan-0','so-dan-5','so-phu-8','so-khoi-6']){action('trang:'+id);drawPanel();expect(check.panel.innerHTML.includes('docLieu')&&!/undefined|NaN/.test(check.panel.innerHTML),'trang '+id)}
 tap('trang:so-la-1');tap('trang:so-dan-99');tap('close')
 s.sach=JSON.parse(keep);b.phap=B.bare();s.coreRealm=0;s.up=false;s.bag=[];b.ids=[];Object.assign(b,{spell:JSON.parse(base).spell});s.auto=JSON.parse(base).auto
}

// Thang 48 cấp của bốn lối đánh: tự lên bằng cách dùng, chặn ở cảnh giới
{
 s.sach=B.fresh()
 const strikes=()=>{let n=0;while(!B.rise(s)&&n<2000)n++;return n+1}
 same(Array.from({length:7},strikes),Array(7).fill(15),'cấp 2 đến 8 mỗi cấp 15 đòn')
 same([strikes(),B.line(s,'tay')],[40,9],'sang bậc Lục')
 let n=0;while(B.climb(s).shut==null&&n++<9000)B.rise(s)
 same([B.line(s,'tay'),B.climb(s).shut],[24,3],'Luyện Khí dừng ở cấp 24')
 B.count(s,'kiem',30);same([B.line(s,'kiem'),B.line(s,'phu')],[2,1],'dùng lối nào lối đó lên')
 s.coreRealm=2;s.up=true;n=0;while(B.climb(s)&&n++<20000)B.rise(s)
 same([B.line(s,'tay'),B.climb(s),B.rise(s)],[48,null,0],'cấp cao nhất')
 same([1,8,9,16,24,32,40,48].map(v=>Math.round(B.force(v))),[3,25,28,50,100,150,220,300],'sức theo cấp')
 for(let v=2;v<=48;v++)expect(B.force(v)>B.force(v-1),'cấp sau phải mạnh hơn '+v)
 for(const bad of [0,49,2.5,'8'])expect(!B.valid({...s.sach,cap:bad}),'cấp hỏng '+bad)
 // Hình và cách khống chế
 same([1,8,9,17,25,33,41,48].map(DonTay.tier),[0,0,1,2,3,4,5,5],'bậc hình')
 expect(DonTay.tiers.length===6&&DonTay.foes.length===6,'sáu bậc')
 for(const v of DonTay.tiers)expect(v.bay.every(i=>i>=0&&i<8*(v.rows||4)),'khung ngoài tấm '+v.file)
 DonTay.tiers.reduce((a,v)=>(expect(v.dur<a.dur&&v.size>a.size,'bậc sau phải nhanh và dài hơn'),v))
 const K=DonTay.pick
 same([K(0,24,{big:1}),K(0,25,{big:1}),K(0,48,{})],[0,4,0],'Liên tia cho địch to')
 same([K(1,16,{row:4,split:3}),K(1,17,{row:3,split:3}),K(1,48,{row:2,split:4})],[1,3,1],'Xuyên tia khi địch thẳng hàng')
 same([K(2,32,{others:2}),K(2,33,{others:2}),K(2,40,{big:1}),K(2,41,{big:1,others:2}),K(2,48,{})],[2,5,2,6,2],'nhịp niệm')
 const row=[{x:150,y:350},{x:200,y:352},{x:250,y:350},{x:220,y:300}]
 same(DonTay.line(row[0],row,77,350).map(v=>v.x),[150,200,250],'hàng thẳng')
}

// Quà vượt ải
s.sach=B.fresh();for(let n=1;n<=60;n++)B.reward(s,n)
same(s.sach.qua,[1,2,3],'quà ở ải 10, 20, 30')
expect(B.choose(s,'la')===null&&B.kids[B.choose(s,'moc').skill].rank===1&&s.sach.qua.length===2,'chọn bộ rồi nhận')
s.sach.qua=[4];expect(B.choose(s,'hon').set==='hon'&&s.sach.qc.hon===1,'quyển Cam tự chọn bộ')

// Lệnh trong game
s.coreRealm=0;s.up=true;s.highestMap=6;s.stage=5;s.path={...s.path,seen:13,kills:99,intro:1};s.sach.chon='than';s.tickets=12
const shown=cmd=>{action(cmd);drawPanel();return check.panel.innerHTML}
expect((shown('tab3').match(/voO/g)||[]).length===8,'vòng tám ô')
{// Màn Công pháp và túi chỉ hiện thứ đã có; đủ sáu bộ chỉ có ở màn tham ngộ.
 const seen=B.sets.filter(b=>shown('tab3').includes('aria-label="'+b.name+'"')||check.panel.innerHTML.includes('<strong>'+b.name)).map(b=>b.id)
 const got=B.sets.filter(b=>s.sach.bo[b.id]||s.sach.qc[b.id]||b.skills.some(k=>B.level(s,k.id)||s.sach.tq[k.id])).map(b=>b.id)
 same(seen,got,'chỉ hiện bộ đã có')
 expect(B.skills.every(k=>B.level(s,k.id)||s.sach.tq[k.id]||!check.panel.innerHTML.includes('trang:'+k.id+'"')),'không hiện skill chưa có')
 expect(B.sets.every(b=>shown('timsach').includes('data-r="sach:'+b.id+'"')),'màn tham ngộ đủ sáu bộ')
}
tap('thamngo:10');expect(s.tickets===2,'mười vé: còn '+s.tickets)
tap('thamngo:10');expect(s.tickets===0,'không âm vé')
tap('docdu');expect(!B.unread(s).length&&Object.keys(s.sach.sk).length>1,'đọc hết')
tap('docbo:hon');expect(s.sach.bo.hon===1&&B.heart(s,p.build()).id==='hon','đọc quyển Cam là vận cả bộ')
tap('docbo:hon');expect(s.sach.bo.hon===1,'bấm lại không mất gì')
tap('vancong:thu-hon');expect(!B.worn(p.build(),'thu-hon'),'thu công');tap('vancong:thu-hon');expect(B.worn(p.build(),'thu-hon'),'vận lại')
s.sach.cuon.dan=[2,0,0,0,0,0];s.sach.doc.dan=1;tap('hop:dan:0');same(s.sach.cuon.dan,[0,1,0,0,0,0],'hợp một cặp')
for(const g of [...B.pages,...B.skills])expect(shown('trang:'+g.id).includes('>'+g.name+'</h3>')&&!/undefined|NaN/.test(check.panel.innerHTML),'mở '+g.id)
for(const v of B.sets)expect(shown('trang:bo-'+v.id).includes(v.name)&&!/undefined|NaN/.test(check.panel.innerHTML),'mở bộ '+v.id)
for(const cmd of ['trang:khong-co','sach:la','hop:la:9','linhngo:la','vancong:la','doc:la','doc:hoa-khai','docbo:la','docbo:moc','hopbo:than','vanbo:la','vanbo:phu','chutu:moc','doithua','nhansach','ke:la:3','trongo','trongo:chu'])tap(cmd)
expect(load(s),'save sau khi bấm lung tung vẫn đọc được')
tap('close')

// Tải lại giữa chừng
s.sach.tien['on-lo']=7;s.sach.tan.dan=3
same(load(s).sach,JSON.parse(JSON.stringify(s.sach)),'tải lại không mất, không nhân đôi')
expect(cultivate(load(s)).s.tickets===s.tickets,'mở lại không cộng thêm vé')

// Save có bốn công pháp thời đầu: đổi lại thành vé
const old=JSON.parse(JSON.stringify(s));delete old.sach
Object.assign(old,{owned:[0,2],parts:[15,0,15,5,0,0],targets:[0,4],tickets:8,bossCleared:22,rewardClaimed:22})
for(const v of old.sets){delete v.phap;v.skills=[0,2]}
expect(load(old),'đọc được save cũ')
const moved=cultivate(load(old)).s
expect(moved.tickets===8+Math.ceil(95/2.25)&&moved.sach.hoan===Math.ceil(95/2.25),'hoàn vé: '+moved.tickets)
expect(!('owned' in moved)&&!('parts' in moved)&&moved.sets.every(v=>!v.skills&&v.phap.bi.join()==='ngung-nguyen'),'dọn dữ liệu cũ')

// Save bảy dòng sách trước ngày 26/12/2026: skill, cấp, quyển Cam giữ lại, phần dư thành vé, chỉ đổi một lần
{
 const v=JSON.parse(JSON.stringify(s)),lines=['kiem','tay','phu','than','khoi','dan','luyen'],per=f=>Object.fromEntries(lines.map((k,i)=>[k,f(k,i)]))
 v.coreRealm=2;v.up=true;v.xp=50
 v.sach={cuon:per(k=>k==='kiem'?[3,0,0,0,1,0]:k==='phu'?[0,2,0,0,0,0]:[0,0,0,0,0,0]),doc:per(k=>({kiem:5,phu:2,tay:3,dan:2})[k]||0),tan:per((k,i)=>i),
  hoc:{'ngung-kiem':5,'hop-kiem':5,'hoi-kiem':3,'dan-linh':3,'dan-phu':2,'minh-tam':2,'on-lo':2},cap:20,tien:{'dan-linh':4,'on-lo':1},qua:[2],nghe:['on-lo'],ve:30,chon:'phu'}
 for(const x of v.sets){delete x.phap;x.trang=['ngung-kiem','hoi-kiem','hop-kiem']}
 expect(load(v),'đọc được save bảy dòng')
 const had=v.tickets,m=cultivate(load(v)).s,h=m.sach
 same([h.cap,h.tang,h.bo,h.qc],[20,{kiem:40,phu:16},{than:1},{}],'cấp và quyển')
 expect(B.set('than').skills.every(k=>h.sk[k.id]>=3)&&h.tq['khai-thuc']===2&&h.tq['hoi-kiem']===1,'cả bộ và tàn quyển')
 same([h.hoc,h.nghe,h.doc,h.tan],[{'on-lo':2},['on-lo'],{dan:2,luyen:0},{dan:5,luyen:6}],'sách nghề giữ nguyên')
 expect(m.tickets===had+4+2&&h.qua.join()==='2'&&m.sets.every(x=>B.heart(m,x)?.id==='than'),'vé và Chân ý: '+(m.tickets-had))
 same(cultivate(load(m)).s.sach,h,'chỉ đổi một lần');expect(cultivate(load(m)).s.tickets===m.tickets,'không cộng vé hai lần')
 for(const bad of [x=>x.sach.cuon.kiem=[1],x=>x.sach.doc.tay=9,x=>x.sach.tan.phu=99]){const c=JSON.parse(JSON.stringify(v));bad(c);let r=null;try{r=load(c)}catch{}expect(!r,'save cũ hỏng')}
}
// Người mới có sẵn Ngưng Nguyên
{
 const first=cultivate({}).s
 same([first.sach.sk,first.sets.map(x=>x.phap.bi.join()).join()],[{'ngung-nguyen':1},'ngung-nguyen,ngung-nguyen'],'có công pháp từ đầu')
 expect(!B.learned(first)&&!B.started(first),'skill có sẵn không tính là đã tham ngộ')
 const step=new Function(readFile('js/khai-mo.js')+';return KhaiMo')().list[2]
 expect(step.gift.scroll&&B.kids[step.gift.scroll].rank===0,'quà tầng 2')
}

// Save hỏng
const broken=f=>{const v=JSON.parse(JSON.stringify(s));f(v);let r=null;try{r=load(v)}catch{}return !r}
expect(broken(v=>v.sach.cuon.dan=[1,2]),'thiếu bậc')
expect(broken(v=>v.sach.tan.dan=99),'tàn trang quá mức')
expect(broken(v=>v.sach.sk['hoa-an']=9),'trọng lạ')
expect(broken(v=>v.sach.sk.la=1),'skill lạ')
expect(broken(v=>v.sach.bo.than=3)&&broken(v=>v.sach.tq['hoa-an']=-1)&&broken(v=>v.sach.hon=101),'quyển, tàn quyển, hồn')
expect(broken(v=>v.sets[0].phap.bi=['phan-niem']),'đeo skill chưa học')
expect(broken(v=>{v.sach.sk['hoa-an']=1;v.sets[0].phap.bi=['hoa-an','hoa-an']}),'đeo trùng')
expect(broken(v=>v.sets[0].phap.tam='moc'),'chủ tu quyển chưa có')
expect(broken(v=>v.sach.nghe=['hoa-an']),'skill không vào ô nghề')

// Máu boss
same([1,10,11,20,21,30,60].map(B.bulk),[1,1,2,4,4,8,10],'thang máu boss')
print('Công pháp: 6 bộ, 52 skill, tham ngộ, đọc sách, vận công, sáu lối đánh, save cũ và save hỏng OK')
}})()
`+'`)')
