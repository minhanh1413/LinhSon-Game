const window=globalThis
load('js/crafting.js')
function ok(x,m){if(!x)throw Error(m)}
const C=window.LinhCraft,zeros=n=>Array(n).fill(0)
const base=()=>{
 const p={born:1,last:2,dewTime:2,xp:0,lv:3,gold:320,chapter:0,dew:3,plants:[{id:1,end:99},0,0,0,0,0],
  seeds:zeros(12),herbs:zeros(12),learn:zeros(24),active:[],marks:[],log:['<b>'],queue:[{id:0,n:1,end:50}],
  equipmentV1:{items:[],worn:[],pending:[],seen:[],m:zeros(12)}}
 C.init(p);p.herbs[2]=7;p.aged={2:{50:4}};return p
}
const good=C.readWorld(JSON.parse(JSON.stringify(base())))
ok(good&&good.gold===320&&good.herbs[2]===7&&good.plants[0].id===1&&good.queue.length===1&&!good.log.length,'round trip')
ok(C.readWorld({...base(),pills:zeros(6)}),'save from before the newer recipes')
for(const patch of [{gold:-1},{gold:'9'},{herbs:zeros(3)},{seeds:null},{plants:[1]},{plants:[{id:40,end:1},0,0,0,0,0]},
 {queue:[{id:0,n:1}]},{equipmentV1:null},{aged:{2:{50:9}}},{tracked:'<img>'}])
 ok(!C.readWorld({...base(),...patch}),'accepted '+JSON.stringify(patch))
for(const bad of [null,[],5,{}])ok(!C.readWorld(bad),'shape')
print('save file: shared half round trip and rejection')
