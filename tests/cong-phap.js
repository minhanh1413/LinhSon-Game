// Sát thương của công pháp so với máu boss: đủ sách thì qua ải cuối của cảnh giới, không có thì chậm hẳn,
// đồ vừa tầm thua boss trên một đại cảnh giới còn đồ đỉnh thì thắng được sau một trận dài,
// và bốn lối kiếm, tay, phù, khôi lỗi không lệch nhau quá xa.
load('js/gear.js')
let seed=1
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
eval(readFile('tests/road.js').split('const mids=')[0].replace("hash:'#test-v7'","hash:''")+`
const p=check.P,g=s.personal
s.stage=5;s.highestMap=6
function dress(stat,rank,lv,plus){
 s.level=Math.max(12,rank)
 g.worn=g.worn.map((_,i)=>({id:++g.seq,slot:i,rank,lv,roll:95,lines:[[i===3&&stat===3?7:stat,85],...[7,8,3,9].filter(k=>k!==stat&&(k!==3||i!==3)).slice(0,rank<3?0:rank<5?1:2).map(k=>[k,80])]}))
 g.plus=g.worn.map(()=>plus);g.plus[0]--;g.essence=1e6;p.personal.enhance(0,4)
}
const stages=[[0,100,[7,25,4],1],[1,100,[13,36,10],2],[2,100,[20,52,16],3],[3,100,[30,65,20],4]]
// Sáu bộ quyển Cam, sáu bộ tàn quyển chắp vá không có Chân ý, và lối chỉ có cấp.
const SETS=BiTich.sets.map(b=>b.id)
// Đánh ải n sáu trận với đồ vừa tầm cảnh giới r. Trả về [số trận thắng, giây trung bình].
const best=[[16,30,5],[26,45,10],[36,55,15],[46,60,20]]
// Lối khôi lỗi dồn thần thức cho cả đội, các lối kia giữ đội nhỏ. Đánh vượt cảnh giới cần hai con Hộ vệ.
const TEAM=(r,mode,gear)=>mode==='moc'?[[6],[5,14],[16,14,5,4],[16,14,5,4,6]][r]:[[6],[5],gear===best[r]?[8,4]:[8],[8,4,6]][r]
function duel(r,mode,n,gear=stages[r][2]){
 const [,x,,q]=stages[r]
 Object.assign(s,{coreRealm:r,up:!!r,xp:x,coreTier:0});dress(7,...gear);for(const m of KhoiLoi.list.filter(m=>true)){const n=Math.min(m.max,[2,5,8,10][r]);s.khoi.co[m.id]={plan:0,sao:n,cap:n*4,manh:0}}
 const doi=TEAM(r,mode,gear),a=s.sets[0]=s.sets[s.set]={ids:[],spell:[1,2,8,8][r],aid:[0,6,6,6][r],doi,relic:false}
 // Cấp của bốn lối ở cuối bậc cảnh giới này đọc được; skill ở trọng 3, tàn quyển tới bậc đọc được.
 const lv=[14,24,34,44][r],id=mode.replace(/-le|N$/,''),whole=r>0&&!mode.endsWith('-le')
 Object.assign(s.sach,{cap:lv,tang:{kiem:lv,phu:lv,khoi:lv},sk:{},bo:{},hon:100});a.phap=BiTich.bare()
 if(id!=='không'){
  for(const k of BiTich.set(id).skills)if(k.rank<=BiTich.LEARN[r])s.sach.sk[k.id]=r>2?4:whole?3:2
  if(whole)s.sach.bo[id]=1
 }
 s.bag=[]
 if(id==='than'||id==='hon'){
  for(let k=1;k<=8;k++)for(let i=0;i<8;i++){s.ore.fill(1000);p.forge(q,k).lines={0:8,2:5}}
  if(id!=='không')BiTich.wearSet(s,a,id)
  p.quickEquip()
  // Lối một kiếm chỉ giữ thanh tốt nhất, phần thần thức còn lại để trống.
  if(id==='hon'&&!mode.endsWith('N'))a.ids=[a.ids.map(id=>({...a,ids:[id]})).sort((x,y)=>p.rating(y)-p.rating(x))[0].ids[0]]
 }else if(id!=='không')BiTich.wearSet(s,a,id)
 s.stock.fill(1e6);Object.assign(s,{bossCleared:n-1,rewardClaimed:n-1})
 let win=0,time=0
 for(let k=0;k<6;k++){
  action('floor:'+n);action('fight')
  for(let j=0;j<2500&&check.duel;j++)check.tick(.025)
  win+=+check.report.win;time+=check.report.time;action('close')
 }
 print(['LK','TC','KĐ','NA'][r],mode,'ải',n,win+'/6',(time/6).toFixed(1)+' s')
 return [win,time/6]
}
for(const [r,last] of [[0,10],[1,20],[2,30],[3,60]]){
 const times=[]
 for(const mode of SETS){
  const [win,time]=duel(r,mode,last)
  expect(win>=(r?6:1),'đủ sách phải qua ải '+last+' bằng '+mode)
  times.push(time)
  // Hai lượt, mười hai trận, để một chuỗi may rủi không làm hỏng bài thử.
  const pass=duel(r,mode,last+1)[0]+duel(r,mode,last+1)[0]
  expect(pass<6,'đồ vừa tầm mà qua ải '+(last+1)+' bằng '+mode)
  const [won,long]=duel(r,mode,last+1,best[r])
  expect(won>3&&long>15,'đồ đỉnh phải thắng ải '+(last+1)+' trong trận dài: '+won+' '+long)
 }
 if(r)expect(Math.max(...times)<Math.min(...times)*2,'sáu bộ lệch quá xa ở ải '+last+': '+times.map(v=>v.toFixed(1)))
}
{const full=duel(1,'than',20)[1],bare=duel(1,'không',20)[1];expect(bare>full*2.5,'không công pháp thì đánh ải 20 phải chậm hẳn: '+bare+' '+full)}
}})()
`+'`)')
