// Thân nhân vật trong trận: kiếm, phù, chưởng, pháp bảo đều lấy từ bộ hv-rN, đúng khung chạm và đúng giờ.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
require('./lib/webp-size.js')
const dir='assets/sprites/moi/',extra=new Set(),asked=new Set()
const has=n=>extra.has(n)||fs.existsSync(dir+n+'.webp')
const size={}
// Canvas nháp để nhuộm linh khí ngồi thiền.
const mist=[],pad={canvas:{pad:true,width:0,height:0},clearRect(){},fillRect(){},drawImage(img,x,y,w,h){assert(x>=0&&y>=0&&x+w<=img.naturalWidth&&y+h<=img.naturalHeight,'cắt sai '+img.n);mist.push(img.n)}}
pad.canvas.getContext=()=>pad
const document={createElement:()=>pad.canvas}
const window={LinhSlots:{has,url:n=>n},LinhLoad:{image:n=>{asked.add(n);if(n.includes('motion-fx'))return {n,naturalWidth:1024,naturalHeight:512};const [w,h]=size[n]??=extra.has(n)?[1024,1024]:webpSize(fs.readFileSync(dir+n+'.webp'));return {n,naturalWidth:w,naturalHeight:h}}}}
for(const f of ['nhan-vat','motion-catalog','motion'])vm.runInNewContext(fs.readFileSync('js/'+f+'.js','utf8'),{window,document,localStorage:{getItem:()=>null}})
const M=window.LinhMotion,N=window.LinhNguoi
assert.equal(N.saved(),0)
const ctx={save(){},restore(){},translate(){},scale(){},globalAlpha:1,drawImage(img,x,y,w,h,...to){
 if(img.pad)return
 assert(x>=0&&y>=0&&x+w<=img.naturalWidth&&y+h<=img.naturalHeight&&to.every(Number.isFinite),'cắt sai ô '+img.n)
}}
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' ≠ '+b)
for(let r=0;r<5;r++){
 for(const a of N.acts)assert(has(N.name(r,a)),'thiếu '+N.name(r,a))
 assert(has('mat-r'+r))
 // Phi kiếm: khung 11 đúng lúc kiếm rời tay.
 for(let path=0;path<12;path++){
  const c=M.create(true);c.update(0,r,80,null);c.sword(.76,.24,path)
  assert.equal(c.sample(.76).release,null)
  c.sword(1,0,path)
  const v=c.sample(1),hit=v.c.sheet.endsWith('chuong3')?13:11
  assert.equal(v.i,hit);assert.equal(v.release,1);assert(c.draw(ctx,v))
  c.sword(1.12,0,2);const after=c.sample(1.12)
  assert(after.i>=hit&&after.release===1.12&&after.x===70&&after.h===0&&after.hand.every(Number.isFinite))
  c.update(1.9,r,65,null);assert.equal(c.sample(1.9).id,'guard');assert.equal(c.sample(1.9).c.sheet,N.name(r,'dung'))
 }
 // Ba chưởng: giờ ra tay giữ như cân bằng cũ, trọn đòn trước nhịp kế (0,83 giây).
 for(const [kind,act,at,hit] of [['throw','chuong1',.34,7],['sweep','chuong2',.41,7],['power','chuong3',.52,13]]){
  const c=M.create(true);c.update(0,r,80,null)
  near(c.hand(1,kind),at)
  const v=c.sample(1+at+.001);assert.equal(v.c.sheet,N.name(r,act));assert.equal(v.i,hit);assert(v.c.ms<830)
  for(let i=0;i<40;i++){const s=c.sample(1+i*.02);assert(s.hand.every(Number.isFinite)&&c.draw(ctx,s))}
  near(M.create(true).hand(1,kind)??0,0)
 }
 // Phù: lá bùa đã rời tay ở giây .37 của ném phù.
 const p=M.create(true);p.update(0,r,80,null);p.update(1,r,80,{priority:3,start:1})
 const s=p.sample(1.37);assert.equal(s.c.sheet,N.name(r,'phu'));assert.equal(s.i,11);assert(s.hand[1]<387-40)
 // Pháp bảo và chiêu lớn: có hình riêng thì dùng, chưa có thì vẫn là nhân vật mới.
 for(const own of [false,true])for(const skill of [{id:'bond',file:'kiem'},{id:'bond',file:'luan'},{id:'great',push:true},{id:'great',push:false}]){
  const name=skill.id==='bond'?'hero-bao-r'+r+'-'+skill.file:'hero-chieu-r'+r
  if(own)extra.add(name);else if(has(name))continue
  const c=M.create(true);c.update(0,r,80,null);c.update(1,r,80,null,{...skill,time:1})
  const v=c.sample(1.3);assert.equal(v.id,'relic');assert(own?v.c.sheet===name:v.c.sheet.startsWith('hv-r'+r));assert(c.draw(ctx,v))
  if(own&&skill.push)assert(v.c.frames[0]===16)
 }
 for(const n of [...extra])extra.delete(n)
 for(const fps of [30,60,120]){
  const c=M.create(true),frames=new Set()
  for(let i=0;i<fps*8;i++){const t=i/fps;c.update(t,r,72,null);if(i%(fps/10)===0)c.sword(t);const v=c.sample(t);assert(v.x===70&&v.y===387&&!v.h);frames.add(v.i)}
  assert(frames.size>=4)
 }
 mist.length=0
 assert(N.stand(ctx,r,3.3,0,0,100)&&N.sit(ctx,r,3.3,0,0,100))
 assert.equal(mist.join(),'tho-nap-sau,tho-nap-sau,tho-nap-truoc,tho-nap-truoc','linh khí trước và sau người ngồi thiền')
 assert(asked.has('hv-r'+r+'-thien'),'ngồi thiền có hình riêng')
}
assert(![...asked].some(n=>/hero-(rest|strike|tay|ngu)|motion-r|sword-r|van-rank/.test(n)),'không gọi hình cũ')
// Hình chưa tải: không vẽ thân cũ, không lỗi.
const empty={LinhSlots:{has:()=>true,url:n=>n},LinhLoad:{image:n=>({src:'',naturalWidth:0})}}
for(const f of ['nhan-vat','motion-catalog','motion'])vm.runInNewContext(fs.readFileSync('js/'+f+'.js','utf8'),{window:empty,localStorage:{}})
const c=empty.LinhMotion.create(true);c.update(0,1,80,null);c.sword(1)
assert.equal(c.hand(1,'throw'),null);assert.equal(c.draw(ctx,c.sample(1)),false);assert(c.sample(1).hand.every(Number.isFinite))
console.log('Thân nhân vật đạt cho 5 cảnh giới')
