const window=globalThis
load('js/crafting.js');load('js/khai-mo.js');load('js/nghien-cuu.js');load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');load('js/path.js')
const ok=(v,m)=>{if(!v)throw Error(m)}
const N=NghienCuu,C=LinhCraft
const P=cultivate({}),{s}=P,p={gold:1e7,seeds:Array(12).fill(200),herbs:Array(12).fill(300),aged:{3:{500:290}},queue:[],pills:Array(9).fill(0),books:Array(9).fill(1),pages:Array(9).fill(0),plants:[],equipmentV1:{m:Array(12).fill(0)}}
C.link(s)
for(const id in N.list)ok(N.level(s,id)===0&&N.price(s,id).length,'start '+id)
ok(!N.upgrade(s,p,'phu')&&!s.study,'refuse without paper')
Object.assign(s,{paper:1e6,cinnabar:1e6,ink:1e6,rare:1e6,herb:1e6,tickets:1e6})
s.khoi.part=5e6
const old=s.khoi.part,before=N.have(s,p,'herb')
ok(N.upgrade(s,p,'vuon')&&N.have(s,p,'herb')===before-60,'herbs paid exactly')
ok(p.aged[3][500]===290&&p.herbs[3]>=290,'old plants stay')
ok(N.upgrade(s,p,'khoi')&&s.khoi.part===5e6-115,'parts paid exactly')
const seedsLeft=N.have(s,p,'seed');ok(seedsLeft===2400-23,'seeds paid exactly')
const base=P.stats(),power=P.rating()
for(let i=0;i<4;i++)ok(N.upgrade(s,p,'phap'),'manual '+i)
ok(!N.free(s,'phap')&&!N.choose(s,'phap',0),'no point before level 5')
N.upgrade(s,p,'phap');ok(N.choose(s,'phap',0)&&!N.choose(s,'phap',0),'one point')
ok(Math.abs(P.stats().atk/base.atk-1.01)<1e-9&&P.rating()>power,'attack rises')
ok(readRoadSave(JSON.stringify(s)),'save')
N.clear(s,'phap');ok(N.free(s,'phap')===1&&P.stats().atk===base.atk,'free to choose again')
for(const id in N.list){p.seeds.fill(1e5);p.herbs.fill(1e5);p.gold=1e9;while(N.upgrade(s,p,id));ok(N.level(s,id)===N.list[id].max&&!N.ready(s,p,id),'max '+id)}
for(const id of ['phu','khoi','phap'])while(N.free(s,id))N.choose(s,id,0)
ok(Math.abs(N.charm(s)-1.03)<1e-9&&Math.abs(N.puppet(s)-1.04)<1e-9&&Math.abs(P.stats().atk/base.atk-1.05)<1e-9,'total at most 12%')
ok(N.valid(s.study)&&!N.valid({...s.study,lv:{...s.study.lv,phu:99}}),'validation')
const broken=cultivate({study:{lv:{},pick:{}}});ok(!broken.s.study&&broken.stats().atk>0,'broken data dropped')
// Cây lên tuổi nhanh hơn 20% ở cấp tối đa.
ok(C.age({end:0},50*60000*.8)===50&&C.jar()===4,'garden')
s.ore=[9,0,0,0,0];ok(!N.fuse(s,p,0,2)&&N.fuse(s,p,0)&&s.ore.join()==='4,1,0,0,0'&&!N.fuse(s,p,2),'fuse')
// Treo máy không được khoáng Thượng, Cực. Tự đánh thì có.
const far=cultivate({stage:5,highestMap:6,mapId:6,depth:{at:[1,1,1,1,1,40],best:[10,10,10,10,10,40],kills:0}})
for(let i=0;i<20000;i++)far.kill(false,true)
ok(!far.s.ore[3]&&!far.s.ore[4]&&far.s.ore[0]&&far.s.paper>50&&far.s.paper<500&&far.s.inc>1500,'away')
for(let i=0;i<20000;i++)far.kill()
ok(far.s.ore[3]&&far.s.ore[4]&&far.s.paper>2500,'by hand')
// Đan thấp hơn hai bậc không còn tác dụng, đan đúng bậc lấp đầy trong 20 đến 25 viên.
ok(C.gain(6,1)===5&&C.gain(7,2)===4&&C.gain(8,3)===4&&C.gain(6,2)===1&&C.gain(0,2)===0&&C.gain(1,0)===5,'pill strength')
for(const rows of C.plants)ok(rows.length<=5,'five ingredients')
print('nghien cuu OK')
