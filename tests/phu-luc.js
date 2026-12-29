// Phù lục, chia mục tiêu phi kiếm và ba thế đánh.
let seed=7
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
eval(readFile('tests/road.js').split('const mids=')[0]+`
const T=PhuLuc.list,p=check.P
for(const i of PhuLuc.ids){
 const v=T[i]
 expect(v.name&&v.text&&['cong','tro'].includes(v.slot)&&v.cost.length===3&&v.worth>0,'entry '+i)
 expect(v.slot==='cong'?v.amt>0:v.every>=8,'pace '+i)
}
// Save cũ: ba ô phù, không có trợ phù.
const old=JSON.parse(JSON.stringify(cultivate({}).s))
old.stock=[0,12,3];delete old.phu
const text=JSON.stringify(old),read=readRoadSave(text)
expect(read&&cultivate(read).s.stock.length===T.length&&cultivate(read).s.stock[2]===3,'old save')
for(const bad of [{spell:3},{spell:99},{aid:1},{aid:'3'}]){const x=JSON.parse(text);Object.assign(x.sets[0],bad);expect(!readRoadSave(JSON.stringify(x)),'bad charm '+JSON.stringify(bad))}
{const x=JSON.parse(text);x.sets[0].aid=3;x.sets[0].spell=4;expect(readRoadSave(JSON.stringify(x)),'both slots')}
// Lĩnh ngộ theo cảnh giới, tặng đúng một lần.
const u=cultivate({}).s
expect(PhuLuc.learn(u).length===0,'nothing at start')
u.xp=100;expect(PhuLuc.learn(u).join()==='3,4,5'&&u.stock[4]===10&&!PhuLuc.learn(u).length,'thirteenth step')
u.up=true;u.coreRealm=3;u.xp=0;expect(PhuLuc.learn(u).join()==='6,7,8,9,10','later realms')
// Vẽ phù trừ đúng nguyên liệu, và khóa khi chưa đủ cảnh giới.
const w=cultivate({paper:9,cinnabar:9,ink:9,xp:0})
expect(!w.craft(3)&&w.craft(1)&&w.s.paper===8&&w.s.ink===9,'locked and paid')
w.s.coreRealm=3;w.s.up=true
for(const i of PhuLuc.ids.slice(2)){const a=[w.s.paper,w.s.cinnabar,w.s.ink],n=w.s.stock[i];Object.assign(w.s,{paper:9,cinnabar:9,ink:9});expect(w.craft(i)&&w.s.stock[i]===n+10&&[w.s.paper,w.s.cinnabar,w.s.ink].every((v,k)=>v===9-T[i].cost[k]),'cost '+i)}
w.s.auto=false;expect(w.spend(3,{aid:7},7)===3&&w.s.stock[7]===7,'helping charm pays from its own pile')
// Màn chọn và vẽ phù
s.coreRealm=0;s.up=false;s.xp=70
action('tab9');action('phu:8');drawPanel();expect(check.panel.innerHTML.includes('Kim Cang')&&!check.panel.innerHTML.includes('craft:8')&&check.panel.innerHTML.includes('Mở ở Kết Đan sơ kỳ'),'shelf')
action('spell:8');expect(s.sets[s.set].spell!==8,'locked')
action('spell:3');expect(s.sets[s.set].aid===3&&s.sets[s.set].spell===1,'two slots')
action('spell:3');expect(!s.sets[s.set].aid,'recall')
action('tab2');action('phu:3');drawPanel();expect(check.panel.innerHTML.includes('craft:3')&&check.panel.innerHTML.includes('spell:3'),'desk');action('close')
// Phi kiếm: sáu thanh gặp năm con thì không dồn vào một con.
s.coreRealm=2;s.up=true;s.xp=0
s.bag=[];s.seq=0
for(let i=0;i<6;i++){s.ore[0]=50;p.forge(0,1).lines={}}
const b=s.sets[s.set];Object.assign(b,{ids:s.bag.map(x=>x.id),spell:0,aid:0,phap:BiTich.bare(),doi:[],relic:false})
const foe=(x,extra={})=>({stats:{...RoadCore.enemy(1,false,false,1)},look:0,x,born:-9,y:350,hp:1e9,max:1e9,type:0,...extra})
const pack=(...list)=>{check.reset();check.mobs.push(...list);return list}
const aimed=(n=40)=>{const m=new Map();for(let i=0;i<n;i++){check.tick(.05);for(const v of check.melee.shots)if(v.x&&!v.seen){v.seen=true;m.set(v.m,(m.get(v.m)||0)+1)}}return m}
{const five=pack(...[150,180,210,240,270].map(x=>foe(x))),m=aimed(16)
 expect(five.every(e=>m.get(e)),'five foes, all under attack');expect(Math.max(...m.values())<=2,'at most two of six on one')}
{const [weak,chief]=pack(foe(150),foe(200,{elite:true})),m=aimed(16)
 expect(m.get(chief)>m.get(weak)&&m.get(weak),'elite draws more, not all')}
{const [a1]=pack(foe(200)),m=aimed(16);expect(m.get(a1)>=4,'one foe takes them all '+[...m.values()])}
{const list=pack(foe(150,{hp:1,max:1}),foe(200),foe(230)),m=aimed(16);expect((m.get(list[0])||0)<=2,'no overkill')}
// Ba thế: ngón tay cho kiếm, vung phù lên trời, chưởng cho tay không. Đánh xen được cả ba.
window.LinhSlots={has:n=>n.startsWith('hv-'),url:n=>n}
b.spell=1;s.stock[1]=1e4
pack(...[150,180,210,240,270].map(x=>foe(x)))
const seen={};let charmCut=0,tossed=-9,clock=0
for(let i=0;i<600;i++){
 check.tick(.02);clock+=.02;const v=check.pose;seen[v.id]=(seen[v.id]||0)+1
 if(check.effects.some(z=>z.scroll&&!z.marked)){for(const z of check.effects)if(z.scroll)z.marked=true;tossed=clock}
 if(clock-tossed<.4&&v.id!=='charm')charmCut++
 for(const m of check.mobs)m.x=Math.max(m.x,150)
}
expect(seen.sword>30&&seen.charm>30&&seen.hand>30,'all three poses '+JSON.stringify(seen));expect(charmCut<=2,'nothing cuts a toss '+charmCut);print('thế',JSON.stringify(seen))
// Hỏa phù: không chạm địch khi còn trên trời, rơi thì trúng cả nhóm, rồi cháy ba nhịp.
Object.assign(b,{ids:[],spell:1})
const run=(secs,each)=>{for(let i=0;i<secs*50;i++){check.tick(.02);each?.(i*.02)}}
{const list=pack(...[150,180,210,240].map(x=>foe(x)));let first=0,burns=0
 run(2.3,at=>{if(!first&&check.effects.some(z=>z.charm))first=at})
 expect(first>1.8&&first<2.1,'lands near two seconds '+first);expect(list.every(m=>m.scorch),'whole pack burns')}
// Từng loại phù để lại đúng tác dụng.
const cast=(id,list,secs=2.2)=>{Object.assign(b,{spell:0,aid:0,[PhuLuc.field(id)]:id});s.stock[id]=1000;pack(...list);run(secs);return list}
expect(cast(4,[150,180,210,240].map(x=>foe(x))).every(m=>m.slow>0),'cold')
{const m=cast(5,[150,180,210,240].map(x=>foe(x)))[0],q=m.hp;expect(m.sunder>0,'sunder')}
expect(cast(6,[150,180,210,240].map(x=>foe(x))).every(m=>m.scorch?.left>=4),'field of fire')
expect(cast(10,[150,180,210,240].map(x=>foe(x))).every(m=>m.stun>0),'held')
{const l=cast(8,[foe(150),foe(180),foe(210,{max:2e9,hp:2e9}),foe(240)],1.6);const lost=l.map(m=>m.max-m.hp);expect(Math.max(...lost)===lost[2],'lightning seeks the strongest')}
{s.depth.kills=0;pack(foe(100,{attack:true}));Object.assign(b,{spell:0,aid:7});s.stock[7]=100;const top=p.stats().hp
 while(check.hp>top*.6)check.incoming(check.mobs[0],top*.1);const low=check.hp;run(1.2);expect(check.hp>low+top*.08&&s.stock[7]===99,'mends when hurt')}
{const loss=aid=>{Object.assign(b,{spell:0,aid});s.stock[3]=100;pack(foe(150),foe(180),foe(210));run(1);const was=check.hp;check.incoming(check.mobs[0],10);return was-check.hp}
 expect(Math.abs(loss(3)-8)<.5&&loss(0)>9.5,'ward takes a fifth')}
action('tab9');for(let i=0;i<4;i++)paint()
}})()
`+'`)')

// Mọi hình của mọi loại phù và bộ động tác của năm cảnh giới phải có trong danh sách ảnh.
{
 const window={};eval(readFile('js/asset-list.js'));eval(readFile('js/phu-luc.js')+';globalThis.Phu=PhuLuc')
 const have=n=>window.LinhAssets.includes('assets/sprites/moi/'+n+'.webp')
 const need=[...Phu.ids.flatMap(Phu.art),'icon-phu','kiem-khi','tr-choang',...[0,1,2,3,4].flatMap(r=>['mat-r'+r,...['dung','chuong1','chuong2','chuong3','kiem','phu'].map(a=>'hv-r'+r+'-'+a)])]
 if(!need.every(have))throw Error('thiếu hình '+need.filter(n=>!have(n)))
 print('hình',new Set(need).size)
}
