// Sách nghề ở lò đan và linh điền: phí, thời gian, thêm viên, trả thảo, và trần 35%.
const window=globalThis
load('js/crafting.js');load('js/khai-mo.js');load('js/nghien-cuu.js');load('js/linh-can.js');load('js/bi-tich.js')
const C=window.LinhCraft,B=BiTich,expect=(v,m)=>{if(!v)throw Error(m)},near=(a,b,m)=>expect(Math.abs(a-b)<1e-9,m+': '+a+' khác '+b)
const s={coreRealm:2,sets:[{ids:[],doi:[]}],tickets:0,herb:1e4,rare:1e4,rewardClaimed:0}
B.attach(s);C.link(s)
const w={gold:1e6,equipmentV1:{}};C.init(w);w.books.fill(1);w.herbs.fill(500);w.equipmentV1.m.fill(500)
const plain=[C.fee(3),C.duration(1),C.growth(w)]
for(const g of B.pages)s.sach.hoc[g.id]=6
expect(C.fee(3)===plain[0]&&C.duration(1)===plain[1],'học mà không đeo thì chưa có tác dụng')
s.sach.nghe=['on-lo','ngung-duoc'];expect(C.fee(3)===560,'phí '+C.fee(3));near(C.duration(1),3.2,'thời gian')
s.study={lv:{phu:0,vuon:20,khoi:0,phap:0},pick:{phu:[0,0],khoi:[0,0],phap:[0,0,0]}}
s.sach.nghe=['duong-duoc'];near(C.growth(w),6.5,'trần 35% tính cả Nghiên cứu')
const dice=Math.random
Math.random=()=>.19;s.sach.nghe=['ket-dan','tinh-luyen']
expect(C.brew(w,1,0)&&w.queue[0].n===2&&w.herbs[1]===499&&w.herbs[2]===498,'thêm viên và trả nửa thảo: '+w.queue[0].n+' '+w.herbs.slice(0,3))
w.queue=[];w.aged={5:{100:200}};w.herbs.fill(500)
expect(C.brew(w,2,0)&&w.queue[0].n===1&&w.herbs[3]===492,'đan đột phá không được thêm viên hay trả thảo')
s.sach.nghe=['duong-duoc'];const had=w.herbs[0]
expect(C.reap(w,0,100)===2&&w.herbs[0]===had+2&&w.aged[0][100]===2,'được thêm một cây')
expect(C.reap(w,0,500)===1,'cây 500 năm không được thêm')
Math.random=dice
s.sach.hoc={};s.sach.nghe=[];s.sach.doc.dan=5;s.sach.tien={};w.queue=[];w.herbs.fill(500)
C.brew(w,0,0);expect(s.sach.tien['on-lo']===1,'mỗi mẻ là một lần luyện')
C.reap(w,0,10);expect(!s.sach.tien['duong-duoc'],'cây non chưa tính')
C.link(null);near(C.duration(1),plain[1],'chưa có save lịch luyện vẫn chạy')
print('Sách nghề ở lò đan và linh điền OK')
