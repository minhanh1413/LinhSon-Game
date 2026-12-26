load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');load('js/path.js')
function check(ok,msg){if(!ok)throw Error(msg)}
const K=KhoiLoi,save=s=>readRoadSave(JSON.stringify(s))
// Save cũ: năm con, cấp 1 đến 10, một con ra trận.
const plain=cultivate().s
for(const k of ['khoi','lenh','ngay'])delete plain[k]
Object.assign(plain,{tickets:9,pets:[6,8],puppet:[[0,5,10],[1,7,1],[0,0,1],[0,3,1],[0,40,7]].map(([plan,parts,lv])=>({plan,parts,lv,hp:40}))})
for(const b of plain.sets){delete b.doi;b.pet=8}
const old=cultivate(save(plain)),o=old.khoi.stats
check(o(6).sao===5&&o(6).cap===20&&o(8).sao===7&&o(8).cap===28&&o(4).plan===1&&!o(4).own,'cấp cũ thành sao')
check(old.s.khoi.part===55+8*(5+6+7+8+9),'linh kiện gộp và trả lại phần vượt trần')
check(old.s.tickets===5&&old.s.lenh===4&&old.build().doi.join()==='8'&&!old.s.pets&&!old.s.puppet,'vé chia đôi, đội giữ nguyên')
for(let l=1;l<=10;l++)check(Math.abs(K.growth(l,4*l)/(1+(l-1)*.12)-1)<.05,'sức đòn giữ nguyên ở cấp '+l)
check(save(old.s),'mở lại được')
const older=cultivate({owned:[4,5],parts:[0,0,0,0,0,17],pets:[4]})
check(older.khoi.stats(5).plan===1&&older.khoi.own(4)&&older.s.khoi.part===17,'save đời đầu')
check(!save({...plain,puppet:[1,2]})&&!save({...plain,pets:[3]}),'save hỏng')
// Mỗi con đi hết đường: luyện chế, cấp, sao, thăng cảnh, đúc mảnh.
const store={7:1e6,8:1e6,10:1e6,11:1e6},core={have:i=>store[i],spend(i,n){store[i]-=n}}
for(const m of K.list){
 const p=cultivate({coreRealm:4,up:true}),s=p.s,k=p.khoi
 check(!k.forge(m.id)&&!k.level(m.id)&&!k.star(m.id,core)&&!k.cast(m.id),'chưa có bản vẽ')
 s.khoi.co[m.id]={plan:1,sao:0,cap:0,manh:0};s.khoi.part=1e9;s.ore.fill(1e6)
 check(k.forge(m.id)&&!k.forge(m.id)&&k.level(m.id,99)===3,'luyện chế rồi lên bốn cấp')
 p.build().doi=[m.id];let last=p.rating()
 check(k.cast(m.id)&&k.cast(m.id)&&!k.cast(m.id)&&s.khoi.co[m.id].manh===6,'đúc hai lần một ngày')
 s.khoi.co[m.id].manh=1e6
 for(let i=1;i<m.max;i++){
  if(i%5===0){const was=JSON.stringify(s.khoi);check(!k.star(m.id,{have:()=>0,spend(){}})&&was===JSON.stringify(s.khoi),'thăng cảnh cần lõi')}
  check(k.star(m.id,core)&&k.level(m.id,99)===4,'sao '+(i+1));const now=p.rating();check(now>last,'mạnh dần');last=now
 }
 check(!k.star(m.id,core)&&k.stats(m.id).sao===m.max&&k.stats(m.id).cap===m.max*4&&save(s),'đầy sao')
 check(k.stats(m.id).form===(m.max>20?2:m.max>10?1:0),'hình theo sao')
 s.khoi.co[m.id].sao++;check(!save(s),'sao vượt trần')
}
// Sao không vượt cảnh giới chủ nhân.
for(let r=0;r<5;r++){
 const p=cultivate({coreRealm:r,up:!!r}),s=p.s;s.ore.fill(1e6);s.khoi.co[8]={plan:0,sao:1,cap:1,manh:1e6}
 while(p.khoi.star(8,core));check(s.khoi.co[8].sao===5*(r+1),'trần cảnh giới '+r)
}
// Nhiều con ra trận tùy thần thức, chắn đòn có trần, bộ tính theo số con.
const t=cultivate({coreRealm:4,up:true});for(const m of K.list)t.s.khoi.co[m.id]={plan:0,sao:5,cap:20,manh:0}
const b=t.build();b.doi=K.ids.slice()
check(t.spiritCosts(b)[2]===K.list.reduce((n,m)=>n+m.cost,0)&&t.cost(b)<=t.cap(b)&&t.khoi.block(b)===65,'cả mười sáu con ở Hóa Thần')
check(t.khoi.perks(b).joint.length===4&&save(t.s),'đủ bốn bộ')
t.s.coreRealm=1;check(t.fitSets()&&t.cost(b)<=t.cap(b)&&b.doi.length>0,'thiếu thần thức thì rút bớt')
b.doi=[];const team=t.khoi.auto(b,t.cost,t.cap(b),v=>t.rating(v));b.doi=team;check(team.length>1&&t.cost(b)<=t.cap(b),'tự xếp đội')
b.doi=[6,6];check(!save(t.s),'không trùng con');b.doi=[]
// Triệu hồi: trừ lệnh đúng, bảo đảm Cam, chọn con Cam, con chưa có hình không xuất hiện.
const g=cultivate({lenh:59,up:true},()=>0)
check(!g.khoi.draw(3).length&&g.s.lenh===59&&g.khoi.draw(1)[0].id===6&&g.khoi.draw(1)[0].gain===30,'bản vẽ rồi mới tới mảnh')
g.s.lenh=60;for(let i=0;i<5;i++)g.khoi.draw(10)
check(g.khoi.draw(10)[7].tier===4&&g.s.khoi.pity[0]===2,'sáu mươi lượt có Cam')
let seed=7;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const many=cultivate({lenh:2e4,up:true},rnd),seen={};for(let i=0;i<2000;i++)for(const v of many.khoi.draw(10))seen[v.id]=(seen[v.id]||0)+1
check(Object.keys(seen).sort().join()==='4,5,6,7,8'&&many.s.lenh===0&&save(many.s),'chỉ con đã có hình')
const full=cultivate({lenh:2e5,up:true},rnd),n=[0,0,0,0,0,0];full.khoi.show(()=>true);full.s.khoi.muon=17
let miss=0;for(let i=0;i<20000;i++)for(const v of full.khoi.draw(10)){n[v.tier]++;if(v.tier===4){miss=v.id===17?0:miss+1;check(miss<2,'trượt một lần thì lần sau trúng')}}
print(n.map(v=>(v/2000).toFixed(2)+'%').join(' '))
check(n[4]/2e5>.025&&n[4]/2e5<.04&&n[5]/2e5>.003&&n[5]/2e5<.0055,'tỷ lệ Cam và Đỏ')
// Vé rơi có trần mỗi ngày, sang ngày mới tính lại, đồng hồ lùi không được thêm.
const day=864e5,now=Date.now(),d=cultivate({tickets:0,lenh:0},()=>0)
for(let i=0;i<500;i++)d.kill()
check(d.s.tickets===K.DAY.ve&&d.s.lenh===K.DAY.lenh,'trần rơi: '+d.s.tickets+' '+d.s.lenh)
check(!d.khoi.day(now-day)&&d.khoi.day(now+day),'qua ngày');d.kill();check(d.s.tickets===K.DAY.ve+1,'rơi lại')
check(d.khoi.waiting()&&d.khoi.checkin().day===1&&!d.khoi.checkin()&&d.s.lenh===K.DAY.lenh+1+4,'điểm danh một lần')
for(let i=2;i<8;i++){d.khoi.day(now+i*day);check(d.khoi.checkin().day===i,'ngày '+i)}
d.khoi.day(now+8*day);check(d.khoi.checkin().day===1&&save(d.s),'lặp tuần')
print('khôi lỗi OK')
