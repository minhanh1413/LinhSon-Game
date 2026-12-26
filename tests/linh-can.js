// Linh căn: cách chọn, số liệu, tác động lên nghề, save cũ và save hỏng.
let seed=7
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
load('js/gear.js');load('js/khai-mo.js');load('js/linh-can.js');load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');load('js/path.js')
globalThis.window=globalThis.window||{};load('js/crafting.js')
const ok=(v,m)=>{if(!v)throw Error(m)}
for(let lack=0;lack<5;lack++)for(let want=0;want<5;want++)for(let kind=0;kind<3;kind++){
 const r=LinhCan.choose(lack,want,kind)
 ok(LinhCan.valid(r)&&r.el[0]===want,'valid root, wanted element first')
 if(kind&&lack!==want)ok(r.el[1]===lack,'the missing element comes second')
 ok(LinhCan.perks(r).length===r.el.length+(kind===2?2:1),'every strength is listed')
}
// Đan: phần lẻ không mất, cũng không sinh thêm.
for(const [kind,total] of [[0,360],[1,330],[2,300]]){
 const r=LinhCan.choose(0,1,kind);let sum=0
 for(let i=0;i<100;i++)sum+=LinhCan.pill(r,3)
 ok(Math.abs(sum-total)<=1&&LinhCan.valid(r),'pill total '+sum+' for kind '+kind)
}
ok(LinhCan.pill(null,3)===3&&LinhCan.pillText(LinhCan.choose(0,1,0),3)==='3,6','no root changes nothing')
// Save cũ không có linh căn vẫn chạy như trước, dữ liệu hỏng thì bỏ.
ok(cultivate({last:0}).s.root===undefined,'old save has no root')
for(const root of ['x',{kind:3,el:[0],part:0},{kind:0,el:[0,1],part:0},{kind:1,el:[2,2],part:0},{kind:0,el:[5],part:0},{kind:0,el:[1],part:2}])ok(cultivate({root}).s.root===undefined,'bad root dropped')
const forged=root=>{const P=cultivate({root,last:0,stage:5});let used=0;for(let i=0;i<400;i++){P.s.ore[0]=6;P.forge(0,1);used+=6-P.s.ore[0];P.s.bag=[]}return used/2400}
ok(Math.abs(forged(LinhCan.choose(0,0,0))-.9)<.02&&forged()===1,'metal returns a tenth of the ore')
const parts=root=>{const P=cultivate({root,last:0});for(let i=0;i<120000;i++)P.kill();return P.s.khoi.part}
ok(Math.abs(parts(LinhCan.choose(4,4,0))/parts()-1.2)<.05,'earth finds a fifth more parts')
const C=window.LinhCraft||LinhCraft
LinhCan.use(LinhCan.choose(3,3,0));ok(Math.abs(C.duration(0)-2.4)<1e-9,'fire brews faster')
LinhCan.use(LinhCan.choose(3,3,2));ok(Math.abs(C.duration(0)-2.7)<1e-9,'half of it with four elements')
LinhCan.use(null);ok(C.duration(0)===3,'back to normal')
print('Linh căn OK')
