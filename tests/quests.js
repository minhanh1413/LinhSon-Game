// 15 nhiệm vụ chính tuyến: thứ tự, điều kiện thật, thưởng một lần, save cũ, bấm đi đúng chỗ.
const env=readFile('tests/road.js').split('const mids=')[0].replace("hash:'#test-v7'","hash:''")
eval(env.replace("'const roadSetup",()=>"readFile('js/quests.js')+';const roadSetup")+`
const Q=window.LinhQuest,C=window.LinhCraft,p=check.bridge.get()
p.plants=[0,0,0,0,0,0]
Q.init(s)
const ctx=()=>({s,p,worn:check.P.blades().length})
const at=n=>expect(s.quest.id===n,'expected quest '+n+', got '+s.quest.id)
hud();at(0)
expect(check.root!=null&&Q.list.length===15,'list')
const frozen=()=>JSON.stringify([s.xp,s.coreRealm,s.stage,p.pills,s.bossCleared])
function finish(change){
 const id=s.quest.id
 hud();at(id)
 change()
 const before=frozen(),seeds=p.seeds.join()
 hud();at(id+1)
 expect(frozen()===before,'reward must not advance cultivation, maps, pills or bosses')
 const after=JSON.stringify([s,p]);hud();expect(JSON.stringify([s,p])===after,'reward paid twice')
 expect(readRoadSave(JSON.stringify(s)),'save stays valid at quest '+(id+1))
}
// Mỗi bước còn thiếu phải mở được đúng bảng.
function follow(want){
 const {next}=Q.current(ctx());action(next.cmd);action('tab16');drawPanel()
 expect(check.panel.innerHTML.includes(Q.list[s.quest.id].name),'panel names the quest')
 action('close');expect(next.cmd===want,'step leads to '+next.cmd)
}
follow('tab21');finish(()=>{s.ore[0]=6});expect(p.gold===110,'stones once')
follow('first');finish(()=>{const x=check.P.forge(0,1);check.P.build().ids.push(x.id)})
s.xp=42;follow('formula:0');finish(()=>{p.pills[0]=1;hud();at(2);p.pills[0]=0;s.xp=47})
follow('tab21');finish(()=>{s.stage=1;s.highestMap=2;s.mapId=2;hud();at(3);s.bossCleared=s.rewardClaimed=1})
finish(()=>{s.stage=5;s.highestMap=6;hud();at(4);s.bossCleared=s.rewardClaimed=3})
expect(p.pages[2]===4&&!p.books[2],'a few pages only, recipe still has to be farmed')
finish(()=>{s.xp=100;p.pills[2]=1;hud();at(5);p.pills[2]=0;s.xp=0;s.up=true;s.coreRealm=1;s.coreTier=0})
finish(()=>{s.elites=(s.elites||0)+5;hud();at(6);s.mapId=6})
finish(()=>{p.plants.push(0,0,0)})
finish(()=>{p.harvested=10})
finish(()=>{s.sach.sk['hoi-kiem']=1})
finish(()=>{s.bossCleared=s.rewardClaimed=7})
finish(()=>{s.xp=25})
finish(()=>{s.kills+=300;hud();at(12);s.bossCleared=s.rewardClaimed=11})
finish(()=>{s.xp=75;hud();at(13);p.pills[3]=1})
finish(()=>{p.pills[3]=0;s.xp=0;s.coreRealm=2})
expect(!Q.current(ctx()),'done');hud();action('tab16');drawPanel()
expect(check.panel.innerHTML.includes('Đã đi hết chương II'),'end panel')
// Save cũ chưa có nhiệm vụ, và trường nhiệm vụ hỏng.
const old=(o)=>{const v={up:false,kills:500,seq:3,xp:0,...o};Q.init(v);return v.quest}
expect(old({}).id===0&&old({up:true}).id===6&&old({coreRealm:1}).id===6&&old({coreRealm:3}).id===15,'legacy start')
for(const quest of [5,'<b>',{id:99,kills:0,seen:0},{id:1,kills:900,seen:0},{id:1.5,kills:0,seen:0}])expect(old({quest}).id===0,'bad quest field')
expect(old({quest:{id:4,kills:2,seen:1,x:'<i>'}}).x===undefined,'unknown keys dropped')
// Nhảy cóc tu vi không làm xong nhiệm vụ boss.
const jump={...s,quest:{id:10,kills:0,seen:2},coreRealm:2,bossCleared:3}
expect(Q.current({s:jump,p,worn:1}).next.cmd==='boss','boss still required')
print('quests OK')
}})()
`+'`)')
