// Pháp bảo bản mệnh: khóa trước Kết Đan, luyện, nhận chủ, thăng tầng, đúng phần sát thương, save cũ và save hỏng.
const env=readFile('tests/road.js').split('const mids=')[0].replace("'const roadSetup",()=>"readFile('js/gear.js')+';const roadSetup")
eval(env+`
const p=check.P,b=()=>p.bond.b,world=check.bridge.get(),view=()=>{drawPanel();return check.panel.innerHTML}
const B=SoulBond
s.stage=5;s.highestMap=6;s.treasures.fill(false);s.ore.fill(1000)
// Trước Kết Đan
Object.assign(s,{coreRealm:1,up:true,xp:100,bossCleared:18,rewardClaimed:18})
action('tab12');action('selectRelic:11');expect(view().includes('Kết Đan mở'),'locked page')
p.record({floor:18,hp:0,time:9,win:true,signature:'',at:1});expect(b().souls[11]===0,'no souls before core')
s.treasures[8]=true;action('treasure:8');expect(!p.build().treasure,'old relic sealed')
action('relic');expect(p.build().relic,'thunder seal still works');action('relic')
// Kết Đan: linh phách rơi ở ải cũ và ải sâu
s.coreRealm=2;s.xp=0
action('treasure:8');expect(p.build().treasure===8,'old relic usable after core');action('treasure:8')
p.record({floor:18,hp:0,time:9,win:true,signature:'',at:1});expect(b().souls[11]===1,'one soul')
s.bossCleared=s.rewardClaimed=28
p.record({floor:28,hp:0,time:9,win:true,signature:'',at:1});expect(b().souls[11]===4,'three deeper')
p.record({floor:27,hp:0,time:9,win:true,signature:'',at:1});expect(b().souls[11]===4&&!p.bond.last,'only its boss')
expect(p.bond.hunt(11)===28,'hunt floor')
action('bond:start');expect(!b().brew,'needs materials')
b().souls[11]=12;LinhCraft.add(world,6,500,3);action('bond:start');expect(!b().brew,'needs Ma Tinh');world.equipmentV1.m[11]=SoulBond.cost.core[1]
const ore=s.ore[3];action('tab7');expect(view().includes('12/12'),'recipe');action('bond:start')
expect(b().brew&&s.ore[3]===ore-18&&b().souls[11]===0&&LinhCraft.usable(world,6,500)===0&&!world.equipmentV1.m[11],'paid once')
action('bond:start');expect(s.ore[3]===ore-18,'one forge at a time')
expect(view().includes('Đang luyện'),'forging');action('bond:open');expect(!s.treasures[11],'not ready')
expect(cultivate(JSON.parse(JSON.stringify(s))).bond.b.brew.id===11,'forge survives reload')
b().brew.end=Date.now()-1;expect(view().includes('Khai lò'),'ready');action('bond:open');expect(s.treasures[11],'forged')
const cost=p.cost(p.build())
action('bond:bind');expect(b().main===11&&p.cost(p.build())===cost,'bound for no spirit')
expect(view().includes('bPicks'),'choose the first line')
const combo=p.stats().combo||0;action('bond:cut:7');expect(Math.abs(p.stats().combo-combo-5)<1e-6,'line acts')
action('bond:cut:3');expect(b().items[11].lines.length===1,'one line per tier')
p.bond.rename('<b>Tiểu "Trúc"</b>');expect(!/[<>"]/.test(b().items[11].name)&&b().items[11].name.includes('Tiểu'),'safe name')
view()
// Linh tính và tầng theo tiểu cảnh giới
const x=b().items[11];x.xp=0;p.kill(false);p.kill(true);p.kill(true,false,true);expect(x.xp===9&&x.kills===3,'spirit from kills')
x.xp=1e9;p.kill();expect(x.xp===B.need[0],'capped');b().souls[11]=100
action('bond:rise');expect(!x.lv,'realm gate')
for(let lv=1;lv<4;lv++){
 s.xp=25*lv;x.xp=B.need[lv-1];action('bond:rise');expect(x.lv===lv&&!x.xp,'tier '+lv)
 expect(p.bond.blocked()!=='','line first');action('bond:cut:'+[3,8,9][lv-1]);view()
}
const souls=b().souls[11];action('bond:cut:10:0');expect(x.lines[0]===10&&b().souls[11]===souls-B.recut,'recut')
expect(readRoadSave(JSON.stringify(s)),'save valid')
const back=cultivate(JSON.parse(JSON.stringify(s)));expect(JSON.stringify(back.s.bond)===JSON.stringify(s.bond),'round trip')
// Save hỏng chỉ mất phần hỏng
for(const bond of [null,5,'x',{main:9},{main:11,items:{11:{lv:99,xp:-1,lines:[1,'a',7],name:{}}},souls:{11:NaN},brew:{id:3,end:1}}]){
 const c=cultivate({...JSON.parse(JSON.stringify(s)),bond});expect(readRoadSave(JSON.stringify(c.s)),'broken bond repaired')
}
const old=JSON.parse(JSON.stringify(s));delete old.bond;old.sets[0].treasure=11
const c=cultivate(old);expect(c.s.treasures[11]&&!c.bond.b.main&&!c.build().treasure&&c.bond.bind(11,1),'old owner can bind at once')
// Phần góp sát thương đo trên bia 60 giây
for(let i=0;i<5;i++)s.ore[4]=1000,p.forge(4,1)
Object.assign(p.build(),{ids:s.bag.slice(0,5).map(v=>v.id),spell:0,phap:BiTich.bare(),pet:0,relic:false})
s.xp=100
for(let lv=0;lv<4;lv++){
 x.lv=lv;x.lines=x.lines.slice(0,lv+1);check.reset();action('test')
 let casts=0,on=false
 for(let i=0;i<1230;i++){check.tick(.05);paint();const now=!!check.bond.cast;casts+=now&&!on;on=now}
 const d=s.records[0].damage,all=Object.values(d).reduce((a,v)=>a+v,0),got=d['Bản mệnh']/all
 print('tầng',lv,(got*100).toFixed(1)+'%',casts,'lần tung')
 expect(Math.abs(got-B.share[lv])<.03,'share '+lv+' '+got);expect(casts>=5&&casts<=9,'pace')
}
// Đánh boss và farm chạy trọn, có vẽ
x.lv=3;action('floor:18');action('fight');for(let i=0;i<2600&&check.duel;i++){check.tick(.025);if(i%4===0)paint()}
expect(check.report&&check.report.damage[5]>0,'counts as relic in the report');view();action('close')
const k=s.kills,k2=x.kills;for(let i=0;i<4000;i++){check.tick(.05);if(i%5===0)paint()}
expect(s.kills>k&&x.kills-k2===s.kills-k,'farm')
// Ba món còn lại: rơi đúng boss, luyện, đổi, và phần góp
for(const [id,floor] of [[4,21],[5,29],[10,24]]){
 const had=b().souls[id];s.bossCleared=s.rewardClaimed=29
 p.record({floor,hp:0,time:9,win:true,signature:'',at:1});expect(b().souls[id]===had+3&&p.bond.last.id===id&&B.dropAt(floor)===id,'souls '+id)
 action('tab7');action('selectRelic:'+id);expect(view().includes('Linh phách '+B.relics[id].soul),'recipe '+id)
 b().souls[id]=12;s.ore[3]=100;world.equipmentV1.m[11]=SoulBond.cost.core[1];LinhCraft.add(world,B.relics[id].herb,500,3);action('bond:start');expect(b().brew?.id===id,'forge '+id)
 action('selectRelic:11');expect(!view().includes('Đang luyện'),'forge shown on its own page only')
 action('selectRelic:'+id);b().brew.end=0;action('bond:open');expect(s.treasures[id],'made '+id)
 const main=b().main;world.gold=1999;action('bond:bind');expect(b().main===main,'swap costs')
 world.gold=2000;expect(view().includes('Đổi bản mệnh'),'swap offered');action('bond:bind');expect(b().main===id&&!world.gold&&b().items[id].xp<=B.need[0]&&b().items[main],'swapped '+id)
 b().souls[id]=9;action('bond:cut:7');expect(b().items[id].lines.length===1,'line '+id);view()
 const it=b().items[id],q=B.relics[id];it.lv=3
 check.reset();action('test');let dead=0
 for(let i=0;i<1230;i++){check.tick(.05);paint()}
 const d=s.records[0].damage,got=d['Bản mệnh']/Object.values(d).reduce((a,v)=>a+v,0)
 const f=.35*q.power;print(q.file,(got*100).toFixed(1)+'%, đích',(f*100).toFixed(1)+'%');expect(Math.abs(got-f)<.035,'share '+id)
 action('floor:18');action('fight');for(let i=0;i<2600&&check.duel;i++){check.tick(.025);if(i%4===0)paint()}
 view();action('close');for(let i=0;i<1500;i++){check.tick(.05);if(i%5===0)paint()}
}
check.bond.reset();expect(check.bond.rescue(100)===.4&&!check.bond.rescue(130)&&check.bond.rescue(161)===.4,'lamp saves once a minute')
action('selectRelic:11');world.gold=5000;action('bond:bind');expect(b().main===11&&b().items[11].lv===3&&!check.bond.rescue(999),'sword kept its tier')
expect(readRoadSave(JSON.stringify(s)),'four relics saved')
print('ban menh OK')
}})()
`+'`)')
