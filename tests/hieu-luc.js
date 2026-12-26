// Thẻ hiệu lực, số hồi máu, giáp: gom số nhỏ, đếm giây, báo giáp mới, và giáp thật của linh thú, khôi lỗi. docs/Hieu-luc.md
load('js/phu-luc.js');load('js/bi-tich.js');load('js/khoi-loi.js');load('js/linh-thu.js');load('js/path.js');load('js/khoi-tran.js');load('js/thu-tran.js');load('js/hieu-luc.js')
function ok(x,m){if(!x)throw Error(m)}
const nodes={},text=[],node=k=>nodes[k]??={style:{},innerHTML:''}
const ctx=new Proxy({},{get:(o,k)=>k==='fillText'?v=>text.push(v):o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)})
const L=hieuLuc({ctx,fmt:n=>String(Math.round(n)),root:{querySelector:node},still:()=>false})
const giap=(n,start,left)=>({id:'thu',icon:0,text:n+' giáp',note:'Cáo',left,dur:7,start,giap:n})
L.step(1,[giap(500,1,7)],[],40)
ok(nodes['.hieuLuc'].innerHTML.includes('500 giáp')&&nodes['.hieuLuc'].innerHTML.includes('7s')&&nodes['.hieuLuc'].innerHTML.includes('Cáo')&&nodes['.hieuLuc'].style.top==='40%','thẻ giáp')
L.paint(1.1,70,300);ok(text.includes('+500')&&text.includes('Giáp · Cáo'),'báo giáp mới một lần')
text.length=0;L.step(1.5,[giap(320,1,6.5)],[],40);ok(nodes['.hieuLuc'].innerHTML.includes('320 giáp')&&L.giap===320,'giáp hao theo đòn')
L.step(4,[giap(320,1,4)],[],40);L.paint(4,70,300);ok(!text.length,'không báo lại giáp cũ')
L.step(8.2,[],[],40);ok(!nodes['.hieuLuc'].innerHTML&&!L.giap,'hết giáp thì thẻ mất')
L.heal(9,0,'Cáo');L.heal(9,10);L.heal(9.3,15);L.step(9.4,[],[],40);L.paint(9.4,70,300);ok(!text.length,'hồi nhỏ còn đang gom, hồi 0 thì im')
L.step(9.9,[],[],40);L.paint(10,70,300);ok(text.includes('+25'),'gom hai lần hồi nhỏ')
text.length=0;L.heal(12,400,'Hồi Xuân phù',true);L.paint(12,70,300);ok(text.includes('+400')&&text.includes('Hồi máu · Hồi Xuân phù'),'hồi có tên nguồn')
L.reset();text.length=0;L.paint(12.1,70,300);ok(!text.length,'dọn khi vào trận mới')
print('OK')
