// Mười hai skill chủ động của sáu bộ công pháp trong trận: gom sát thương của lối mình, tự tung, vẽ.
// Số liệu từng chiêu nằm ở js/bi-tich.js. Mọi chuyển động lấy từ spritesheet, 4 × 4 ô 512, mặt đất y = 440.
const ChieuLon=(()=>{
 // push: thế đẩy chưởng, còn lại là thế kết ấn. from: giây bắt đầu hiện hình, pace: giây mỗi khung.
 // hits: [khung chạm, phần sát thương]. reach: tầm lan quanh mục tiêu, địch đứng cạnh nhận nửa.
 const list={
  'hop-kiem':{file:'ch-hop-kiem',from:.25,pace:.075,hits:[[8,1]],reach:70,size:.95,kind:'sword',cues:['boom']},
  'kiem-tran':{file:'ch-kiem-tran',from:.1,pace:.085,hits:[[7,.2],[9,.2],[11,.6]],reach:999,size:1.02,kind:'sword',cues:['steel','steel','boom']},
  'pha-nguyen':{file:'ch-pha-nguyen-chuong',push:true,from:.05,pace:.07,hits:[[8,1]],reach:70,size:1,kind:'normal',cues:['boom']},
  'linh-bao':{file:'ch-linh-bao',push:true,from:.05,pace:.08,hits:[[8,1]],reach:999,size:1.02,kind:'normal',cues:['boom'],frames:15},
  'lien-bao':{file:'ch-lien-bao',from:.3,pace:.08,hits:[[6,.2],[8,.2],[10,.6]],reach:90,size:1.05,kind:'fire',cues:['flame','flame','boom']},
  'phong-an':{file:'ch-phong-an',from:.25,pace:.075,hits:[[7,1]],reach:999,size:1.05,kind:'normal',cues:['boom'],loop:[8,13]},
  // Chạm theo giờ của khung, kể cả khi đang lặp. held: số giây giữ đoạn lặp.
  'huyet-nguyet':{file:'ch-huyet-nguyet',from:.2,pace:.075,hits:[[8,1]],reach:999,size:1.05,kind:'fire',cues:['boom']},
  'van-hon':{file:'ch-van-hon',from:.15,pace:.08,hits:[[7,.25],[14,.25],[21,.25],[28,.25]],reach:999,size:1.05,kind:'normal',cues:['boom','impact','impact','impact'],loop:[8,13],held:1.8},
  'lac-anh-vu':{file:'ch-lac-anh-vu',from:.2,pace:.08,hits:[[7,1]],reach:999,size:1.08,kind:'normal',cues:['cast'],loop:[8,12],held:1.3},
  'hoa-khai':{file:'ch-hoa-khai',from:.2,pace:.08,hits:[[8,1]],reach:999,size:.84,kind:'normal',cues:['boom']},
  'van-ti':{file:'ch-van-ti',from:.2,pace:.075,hits:[[8,1]],reach:999,size:.92,kind:'normal',cues:['steel'],loop:[8,12]},
  'hop-kich':{file:'ch-co-quan',from:.2,pace:.075,hits:[[8,1]],reach:999,size:.88,kind:'normal',cues:['boom']}}
 const FRAMES=16
 // Khung đang hiện sau `age` giây. held: số giây giữ đoạn lặp. null khi đã hết.
 function frame(v,age,held=0){
  let i=Math.floor(age/v.pace)
  if(v.loop){
   const [a,b]=v.loop,rounds=Math.ceil(held/v.pace/(b-a))*(b-a)
   if(i>=a&&i<a+rounds)i=a+(i-a)%(b-a)
   else if(i>=a+rounds)i=i-rounds+(rounds?b-a:0)
  }
  return i<0||i>=(v.frames||FRAMES)?null:i
 }
 const life=(v,held=0)=>v.from+v.pace*(FRAMES+(v.loop?Math.ceil(held/v.pace/(v.loop[1]-v.loop[0]))*(v.loop[1]-v.loop[0]):0))
 return {list,frame,life}
})()

function chieuFight(P,env){
 const {ctx,slots,strike,cue,still}=env,{list,frame,life}=ChieuLon,pages=BiTich.kids
 const gap=2.6                          // giây tối thiểu giữa hai chiêu bất kỳ
 let handX=60,store={},next={},cast=null,rest=-99
 const loaded={}
 function sheet(name){
  if(!slots?.has(name))return null
  const src=slots.url(name),img=loaded[name]??=window.LinhLoad?.image(src)||new Image()
  if(!img.src)img.src=src
  return img.naturalWidth?img:null
 }
 function reset(){store={};next={};cast=null;rest=-99}
 // Mỗi chiêu gom riêng phần của mình từ đòn thường của dòng đó.
 function feed(src,n,great){for(const {id} of great)if(pages[id].src===src)store[id]=(store[id]||0)+n}
 // pay(n): trả n lá phù, false khi hết.
 function step(t,great,target,foes,{pay,begin,crowded,more}){
  if(!cast){
   // Chờ địch vào đủ gần để hình nằm gọn trong màn.
   if(!target||!crowded||t<rest||env.at(target)>292||env.busy())return
   for(const {id,share} of great){
    const p=pages[id],v=list[id]
    next[id]??=t+p.every*.45
    if(t<next[id]||!store[id]||p.paper&&!pay(p.paper))continue
    const m=v.reach>300?foes[foes.length>>1]||target:target
    cast={id,v,start:t,m,x:env.at(m),y:env.feet(m),big:m.boss?.43:m.elite?.36:.33,total:store[id]*share*(more?.(id)??1),hit:0,held:p.hold?p.hold[m.boss?1:0]:v.held||0}
    store[id]=0;next[id]=t+p.every;rest=t+gap
    begin(!!v.push);cue('cast')
    break
   }
   return
  }
  const {v}=cast,u=t-cast.start,hit=v.hits[cast.hit]
  if(cast.m.hp<=0&&target)cast.m=target
  if(hit&&u>=v.from+hit[0]*v.pace){
   cue(v.cues[cast.hit++])
   const n=cast.total*hit[1],hold=pages[cast.id].hold,x=env.at(cast.m)
   for(const e of foes){
    if(e!==cast.m&&Math.abs(env.at(e)-x)>v.reach)continue
    if(hold&&!(e.steady>t)){e.stun=Math.max(e.stun||0,t+hold[e.boss?1:0]);e.steady=e.stun+(e.boss?4:1)}
    const id=cast.id,dealt=e===cast.m?n:n/2
    strike(e,dealt,v.kind,pages[id].src)
    if(e.hp>0)env.touch?.(id,e,dealt)
    // Đòn kết liễu có thể đổi bản đồ hoặc kết thúc trận, khi đó chiêu đã bị dọn.
    if(!cast)return
   }
  }
  if(cast&&u>life(v,cast.held))cast=null
 }
 // Trong Vấn Đạo nền tối nhẹ lúc tụ lực, sáng lại sau nhát cuối.
 function back(t){
  if(!cast||still())return
  if(env.dueling())dim(t)
  if(under(t))draw(t)
 }
 function dim(t){
  const u=t-cast.start,end=cast.v.from+cast.v.hits.at(-1)[0]*cast.v.pace
  ctx.fillStyle='rgba(16,30,28,'+.34*Math.max(0,Math.min(1,u/.25,1-(u-end)/.4))+')';ctx.fillRect(0,0,360,640)
 }
 function front(t,hx,hy){
  if(!cast)return
  const u=t-cast.start
  handX=hx
  if(u<1){const icons=sheet('bo-icon'),k=pages[cast.id].icon;if(icons){const u=icons.naturalWidth/8;ctx.drawImage(icons,k%8*u,(k>>3)*u,u,u,hx-60,hy-62,40,40)}}
  if(!under(t))draw(t)
 }
 // Qua khung chạm đầu tiên thì hình lùi ra sau địch để luôn nhìn rõ nó; hình trói thì vẫn trùm phía trước.
 const under=t=>!still()&&!pages[cast.id].hold&&t-cast.start>cast.v.from+(cast.v.hits[0][0]+1)*cast.v.pace
 function draw(t){
  const {v}=cast,u=t-cast.start,img=sheet(v.file)
  const i=still()?(u<v.from+.6?v.hits.at(-1)[0]:null):frame(v,u-v.from,cast.held)
  if(!img||i==null)return
  let size=cast.big*v.size*512,x=Math.min(cast.x,362-size*.4)-size/2,y=cast.y-size*440/512
  // Chưởng ấn nối liền từ tay nhân vật tới chỗ chạm, mực ở mép trái ô tan dần về phía tay.
  if(v.push&&cast.id==='pha-nguyen'){
   size=512*Math.max(.36,Math.min(cast.m.boss?.38:.42,(cast.x-handX)/250))
   x=Math.min(cast.x,300)-(cast.m.boss?36:0)-size*330/512;y=cast.y-(cast.m.boss?58:34)-size*280/512
  }
  ctx.drawImage(img,i%4*512,Math.floor(i/4)*512,512,512,x,y,size,size)
 }
 const art=(great,rank)=>great.length?['hero-chieu-r'+Math.min(4,rank),'bo-icon',...great.map(c=>list[c.id].file)]:[]
 // Rút ngắn thời gian hồi của mọi chiêu.
 const hasten=n=>{for(const id in next)next[id]-=n}
 return {reset,feed,step,back,front,art,hasten,get cast(){return cast},busy:()=>!!cast}
}
