// Use the same isolated road fixture as the spirit menu.
eval(readFile('tests/road.js').split('const mids=')[0]+`
const p=check.P,b=p.build()
s.stage=5
s.ore.fill(2000)
s.bag=[];b.ids=[];b.spell=1
const pool=[1,1,1,1,1,2,2,3,4,5,6,7].map(k=>p.forge(0,k))
const other=s.sets[1]
other.ids=[pool[11].id]
const opponent=JSON.stringify(other)
let top=0
for(let mask=0;mask<1<<pool.length;mask++){
 const candidate={...b,ids:pool.filter((x,i)=>mask&(1<<i)).map(x=>x.id)}
 if(p.cost(candidate)<=p.cap())top=Math.max(top,p.rating(candidate))
}
tap('tab0');tap('bag:2')
drawPanel();expect(check.panel.innerHTML.includes('quickEquip'),'inventory shortcut')
tap('quickEquip')
expect(p.rating()===top&&p.cost(b)<=p.cap()&&b.spell===1&&JSON.stringify(other)===opponent,'optimal and isolated')
const locked=p.forge(0,3),skip=p.forge(0,3),scrap=p.forge(0,3),higher=p.forge(1,3)
locked.lock=true
const protectedIds=b.ids.concat(other.ids,locked.id,skip.id,higher.id)
const oldOre=s.ore[0]
tap('massStart');tap('massKind:3');tap('massPick:'+skip.id)
const refund=s.bag.filter(x=>x.k===3&&!x.q&&x!==skip&&p.salvageable(x)).length*4
tap('massConfirm')
expect(s.ore[0]===oldOre+refund&&!s.bag.includes(scrap)&&protectedIds.every(id=>s.bag.some(x=>x.id===id)),'bulk protection and refund')
const size=s.bag.length
tap('tab8');tap('massStart');tap('massGrade:1');tap('massCancel')
expect(s.bag.length===size,'no salvage on cancel')
tap('tab7');tap('selectRelic:0')
drawPanel();expect(check.panel.innerHTML.includes('Cơ bản')&&check.panel.innerHTML.includes('Thiên lôi'),'starter relic')
s.relic=false
const field=check.bridge.get()
field.equipmentV1.m[7]=1;LinhCraft.add(field,6,50,2)
const oreBefore=s.ore[2]
tap('relic')
expect(s.relic&&s.ore[2]===oreBefore-8&&field.equipmentV1.m[7]===0,'starter recipe')
s.coreRealm=3
tap('relic')
expect(b.relic&&p.relicCost(b)===2,'starter cost')
s.treasures[1]=true
tap('treasure:1')
expect(!b.relic&&b.treasure===1,'mutually exclusive')
for(let i=0;i<15;i++)p.forge(4,1)
tap('quickEquip')
expect(b.ids.length>=5&&new Set(b.ids).size===b.ids.length&&p.cost(b)<=p.cap()&&b.treasure===1,'large set')
tap('tab1')
for(let i=1;i<=8;i++){
 tap('base:'+i);drawPanel()
 expect(check.panel.innerHTML.includes('data-piece="s'+(i-1)+'"'),'HD sword '+i)
}
for(const screen of ['tab7','tab12']){
 tap(screen)
 for(let i=0;i<12;i++){
  s.treasures[i]=true;tap('selectRelic:'+i);drawPanel()
  expect(check.panel.innerHTML.includes('data-piece="r'+i+'"'),'HD relic '+i)
 }
}
print('forge actions OK')
}})()
`+'`)')
