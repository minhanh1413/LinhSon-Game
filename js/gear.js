// Personal equipment. Never reads or writes sword bags, presets or spirit.
const PersonalGear=(()=>{
 const slots=['Áo','Mũ','Giày','Nhẫn','Ngọc bội','Vòng cổ','Dây đai','Giáp trong']
 const grades=['Phàm','Linh','Huyền','Địa','Thiên','Cổ','Tiên','Thần','Thánh','Đạo','Hỗn Độn','Hồng Mông','Vô Cực']
 const max=6+(grades.length-5)*5
 const grade=r=>r<=6?r-1:5+Math.floor((r-7)/5)
 const stars=r=>r<=6?0:1+(r-7)%5
 const label=r=>grades[grade(r)]+(stars(r)?' '+stars(r)+'★':'')
 const odds=[2,8,20,35,25,10]
 function rates(level){
  const out={}
  odds.forEach((v,i)=>{const rank=Math.max(1,Math.min(max,level)-i);out[rank]=(out[rank]||0)+v})
  return out
 }
 // Seven stats. The numbers are the ones older saves use, so nobody's items had to be renamed on disk.
 const names={9:'Khí huyết',7:'Pháp lực',11:'Thể phách',12:'Thần thức',10:'Thân pháp',3:'Phá pháp',8:'Vận pháp'}
 const shown=[9,7,11,12,10,3,8]
 // These four add a plain number to the hero's own stat; the rest are points with falling returns.
 const plain={9:'hp',7:'atk',11:'def',12:'spirit'}
 // What a line can hold. Thần thức only comes from the jade. The order is the one the filter saves.
 const combat=[7,8,9,10,11,3]
 // Lines from before the seven stats, and what they turned into.
 const heirs={0:9,1:11,2:8,4:9,5:7,6:3}
 // The stat each slot always gives, and how much of a full set's worth of it.
 const main=[11,7,10,7,12,7,9,9]
 const share=[1,.294,1.125,.4125,0,.294,.425,.575]
 // What a full set adds by grade, as a percent of the wearer's own stat. The wearer sees and gets the plain
 // number (see flat), so a set grows with its wearer and is not left behind at a breakthrough. One grade up is always felt; a star inside a grade is a smaller step.
 const TIER=[24,34,46,61,78,97,133,182,243,338,460,638,880],STAR=.05
 const line={9:5,7:3,11:9,10:9,3:9,8:8}
 const extra=.45
 // How lines grow with the rank: plain numbers follow the main stat at a slower pace, points climb gently.
 const steps=r=>[(TIER[grade(r)]*(1+STAR*stars(r))/TIER[0])**.6,1.1**(grade(r)+.15*stars(r))]
 // Percent lines raise the total, gear included. None before rank from (Đạo 1★), one per item until rank two
 // (Hồng Mông 1★), never as the first line. chance, in percent per extra line, and size grow with every rank to the last.
 const rare={from:27,two:37,chance:[1,8],size:[1,2],line:{9:3,7:2,11:4}}
 const climb=(r,[a,b])=>a+(b-a)*(r-rare.from)/(max-rare.from)
 const level=x=>1+.006*(x.lv-1)
 const core=(x,plus)=>{
  const g=grade(x.rank),up=1+.04*plus
  // Thần thức is scarce, so grades sit close together and the roll of the item stays out of it.
  return main[x.slot]===12?(2+1.9*g+.2*stars(x.rank))*up:share[x.slot]*TIER[g]*(1+STAR*stars(x.rank))*level(x)/1.1*x.roll/100*up
 }
 const most=x=>x.rank<rare.from?0:x.rank<rare.two?1:2
 const count=rank=>[2,4,8,10].reduce((n,g)=>n+(grade(rank)>=g),1)
 // Phá pháp never lands on a ring: builds from before the seven stats refuse such an item.
 const fits=(slot,k)=>k!==3||slot!==3
 // What an item gives in its slot by stat number, enhancement included. bare leaves out the main stat.
 function lines(x,plus=0,bare=false){
  const a=Array(13).fill(0)
  if(x){
   if(!bare)a[main[x.slot]]=core(x,plus)
   const v=level(x)*(1+.025*plus),[wide,slow]=steps(x.rank)
   x.lines.forEach(([k,roll],n)=>{if(!isRare(x,n))a[k]+=v*(plain[k]?wide:slow)*line[k]*roll/100*(n?extra:1)})
  }
  return a.map(n=>Math.round(n*100)/100)
 }
 const isRare=(x,n)=>!!x.rare?.includes(n)
 // One decimal while numbers are small, so an early enhancement still shows.
 const tidy=n=>n>=20?Math.round(n):Math.round(n*10)/10
 // The same as lines, with the plain numbers this hero gets. Shown and added are the same number.
 function flat(x,plus,hero,bare=false){
  const a=lines(x,plus,bare)
  for(const k in plain)if(a[k])a[k]=Math.max(.1,tidy(a[k]*hero[plain[k]]/100))
  return a
 }
 // Percent lines of an item by stat number. Enhancement leaves them alone.
 function boosts(x){
  const a=Array(13).fill(0)
  x?.rare?.forEach(n=>{const [k,roll]=x.lines[n];a[k]+=Math.round(rare.line[k]*climb(x.rank,rare.size)*roll/10)/10})
  return a
 }
 // Points into effect, in percent: dodged blows, armour ignored, faster hands and charms.
 const dodge=n=>45*n/(n+200),pierce=n=>100*n/(n+120),haste=n=>100*n/(n+150)
 const score=(x,plus=0)=>x?Math.round(10*lines(x,plus).map((n,k)=>n+boosts(x)[k]).reduce((a,b)=>a+b,0)):0
 const reward=x=>[x.rank*2+x.lv,1+grade(x.rank)]
 const enhanceCost=plus=>Math.round(10*(plus+1)*(1+plus*.25))
 const rerollCost=x=>50*(1+grade(x.rank))
 // Tẩy luyện tốn khoáng hợp với phẩm món đồ: [loại khoáng, số lượng].
 const rerollOre=x=>{const q=Math.min(4,Math.floor(grade(x.rank)/2));return [q,[12,10,8,5,3][q]]}
 const limit=realm=>[5,10,15,20,25][realm]
 const BAG={each:60,cap:400,away:4}
 // Opened items wait here until the player wears or breaks them.
 const PACK=200
 // Each map leans toward one battle stat. A wish at the incense altar comes first,
 // and a higher fortune level answers it more often.
 const lean=[7,11,10,9,8,3]
 const answer=level=>Math.min(50,15+level)
 // The incense altar holds fortune at 11, 16, 21… until it is raised: spirit stones and minutes.
 const altars=[[1000,30],[4000,120],[10000,360],[20000,720],[40000,1440],[70000,2160],[100000,2880]]
 const ceiling=n=>n>=altars.length?Infinity:11+5*n
 const between=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b
 function rankFor(level,roll){
  let p=roll*100
  return Math.max(1,Math.min(max,level)-odds.findIndex(v=>(p-=v)<0))
 }
 // Items from before battle stats existed keep their extra line and gain one.
 function upgrade(x){
  if(x&&x.lines===undefined&&between(x.sub,0,6)){
   x.lines=[[7+x.id%5,95]]
   if(x.rank>1)x.lines.push([x.sub,100])
   delete x.sub
  }
  if(!x||!Array.isArray(x.lines)||!x.lines.every(v=>Array.isArray(v)&&between(v[0],0,11)))return
  // The quality stays. Two old lines that became the same stat are told apart by moving the later one.
  const used=[]
  for(const v of x.lines){
   if(!combat.includes(v[0]))v[0]=[heirs[v[0]],...combat].find(k=>!used.includes(k)&&fits(x.slot,k))
   used.push(v[0])
  }
 }
 function attach(s,credit,rng=Math.random){
  const g=s.personal??={worn:Array(8).fill(null),pack:[],seq:0,essence:0}
  // Older builds hold one waiting item per slot and refuse a save without that list. Opened from
  // disk they share this storage, so the list stays, empty, and what they put there moves over.
  g.pack??=[]
  if(Array.isArray(g.pending)&&Array.isArray(g.pack))g.pack.push(...g.pending.filter(x=>x!==null).slice(0,Math.max(0,PACK-g.pack.length)))
  g.pending=Array(8).fill(null)
  // How a drop shows up: 0 stays in the bag, 1 opens onto a card, 2 opens the comparison.
  g.show??=1
  g.plus??=Array(8).fill(0);g.bags??=[];g.dry??=0;g.idle??=0;g.offer??=null
  g.filter??={grade:0,keep:combat.map(()=>1)}
  if(g.filter.keep?.length===5)g.filter.keep.push(1)
  g.wish??=-1
  // Older saves keep the fortune they reached.
  g.altar??=Math.max(0,Math.min(altars.length,Math.ceil((s.level-11)/5)))
  g.altarEnd??=0
  const bad=()=>{throw Error('Trang bị lỗi')}
  const ids=new Set()
  if(!between(g.seq,0,1e12)||!between(g.essence,0,1e14))bad()
  const line=v=>Array.isArray(v)&&v.length===2&&combat.includes(v[0])&&between(v[1],60,100)
  const check=(x,slot)=>{
   upgrade(x)
   if(!x||x.slot!==slot||!between(slot,0,7)||!between(x.id,1,g.seq)||ids.has(x.id)||!between(x.rank,1,Math.min(s.level,max))||
    !between(x.lv,1,60)||!between(x.roll,90,100)||!Array.isArray(x.lines)||!x.lines.length||x.lines.length>5||!x.lines.every(line)||
    x.lines.some(([k])=>!fits(slot,k))||new Set(x.lines.map(v=>v[0])).size!==x.lines.length||
    x.rare!==undefined&&(!Array.isArray(x.rare)||!x.rare.length||x.rare.length>most(x)||new Set(x.rare).size!==x.rare.length||
     !x.rare.every(n=>between(n,1,x.lines.length-1)&&rare.line[x.lines[n][0]]))||
    x.keep!==undefined&&x.keep!==1)bad()
   ids.add(x.id)
  }
  if(!Array.isArray(g.worn)||g.worn.length!==8||!Array.isArray(g.pack)||g.pack.length>PACK)throw Error('Thiếu ô trang bị')
  for(const [i,x] of g.worn.entries())if(x!==null)check(x,i)
  for(const x of g.pack)check(x,x?.slot)
  // A line on offer follows the same renaming.
  if(g.offer&&Array.isArray(g.offer.line)&&heirs[g.offer.line[0]]!=null){
   const x=g.worn[g.offer.slot],held=(x?.lines||[]).filter((_,i)=>i!==g.offer.i).map(v=>v[0])
   g.offer.line[0]=[heirs[g.offer.line[0]],...combat].find(k=>!held.includes(k)&&fits(g.offer.slot,k))
  }
  if(!Array.isArray(g.plus)||g.plus.length!==8||!g.plus.every(n=>between(n,0,limit(4)))||!between(g.dry,0,BAG.each)||!(g.idle>=0&&g.idle<1)||
   !Array.isArray(g.bags)||!g.bags.every(b=>b&&between(b.kv,1,s.level)&&between(b.lv,0,55)&&between(b.map,1,6)&&between(b.n,1,BAG.cap))||
   !g.filter||!between(g.filter.grade,0,grades.length)||!Array.isArray(g.filter.keep)||g.filter.keep.length!==combat.length||!g.filter.keep.every(v=>v===0||v===1)||
   !between(g.altar,0,altars.length)||s.level>ceiling(g.altar)||!between(g.altarEnd,0,1e14)||
   g.wish!==-1&&!combat.includes(g.wish)||!between(g.show,0,2)||
   g.offer!==null&&(!between(g.offer.slot,0,7)||!between(g.offer.i,0,4)||!line(g.offer.line)||g.offer.rare!==undefined&&(g.offer.rare!==1||!g.offer.i||!rare.line[g.offer.line[0]])))bad()
  if(bagCount()>BAG.cap)bad()
  let cached,base,wearer,last=0,dropped=null
  // The rating of the whole loadout decides what counts as stronger. Set by cultivate.
  // extra: chances engraved on the bonded relic: 3 critical, 7 second blow, 8 stun, 9 leech, 10 dodge, 11 return blow.
  // hero: the wearer without gear, what plain numbers are counted from.
  const self={extra:()=>null,touch(){base=null},hero:()=>wearer,g,stats,loot,rest,open,openDrop,wear,drop,best,trial,enhance,reroll,settle,bagCount,cap:()=>ceiling(g.altar),raise,kindle,gift:add,award,judge:null,get last(){return last}}
  function bagCount(){return g.bags.reduce((n,b)=>n+b.n,0)}
  function stats(b,candidate){
   wearer=b
   if(!candidate&&base===b)return cached
   const worn=g.worn.map((x,i)=>candidate?.slot===i?candidate:x)
   let out=b
   const own=self.extra()
   if(own||worn.some(Boolean)){
    const total=v=>v.reduce((a,v)=>a.map((n,i)=>+(n+v[i]).toFixed(2)),Array(13).fill(0))
    const sum=total(worn.map((x,i)=>flat(x,g.plus[i],b))),more=total(worn.map(boosts))
    const add=(n,k)=>+((n+sum[k])*(1+more[k]/100)).toFixed(3),mark=k=>own?.[k]||0,hp=add(b.hp,9)
    // force: attack before gear. Armour is weighed against it, so foes' armour matters however strong the hero.
    out={...b,force:b.atk,hp,regen:+(b.regen*hp/b.hp).toFixed(3),atk:add(b.atk,7),def:add(b.def,11),
     sense:Math.min(b.spirit*.25,sum[12]),pen:+pierce(sum[3]).toFixed(2),flow:+(1+haste(sum[8])/100).toFixed(4),
     dodge:+Math.min(45,dodge(sum[10])+mark(10)).toFixed(2),crit:b.crit+mark(3),combo:mark(7),stun:mark(8),leech:mark(9),counter:mark(11),sum,more}
   }
   if(!candidate){base=b;cached=out}
   return out
  }
  function raise(pay,now){
   const next=altars[g.altar]
   if(!next||g.altarEnd||s.level<ceiling(g.altar)||!pay(next[0]))return false
   g.altarEnd=now+next[1]*60000
   return true
  }
  function kindle(now){
   if(!g.altarEnd||now<g.altarEnd)return false
   g.altarEnd=0;g.altar++
   return true
  }
  function scrap(x){
   const [gold,dust]=reward(x)
   g.essence+=dust
   credit?.(gold)
   return [gold,dust]
  }
  const pick=n=>Math.floor(rng()*n)
  function add(n){
   n=Math.min(n,BAG.cap-bagCount())
   if(n<=0)return 0
   const bag={kv:Math.min(s.level,max),lv:5*(s.mapId-1)+Math.min(30,(s.depth?.at[s.mapId-1]||1)-1),map:s.mapId}
   const same=g.bags.find(b=>b.kv===bag.kv&&b.lv===bag.lv&&b.map===bag.map)
   if(same)same.n+=n
   else g.bags.push({...bag,n})
   dropped=same||g.bags.at(-1)
   return n
  }
  // Foes drop closed bags, about one in forty. The first one comes early to show how it works.
  function loot(source){
   last=0
   if(source==='first')last=add(2+pick(2))
   else if(!g.seq&&!g.bags.length&&s.kills>=12||rng()<({boss:.3,elite:.08,repeat:.5,normal:.018}[source]||0))last=add(1)
   return last
  }
  function rest(minutes){
   const n=g.idle+minutes/BAG.away
   g.idle=n%1
   return add(Math.floor(n))
  }
  function leading(slot,map,used=[]){
   const free=combat.filter(k=>fits(slot,k)&&!used.includes(k))
   for(const [k,chance] of [[g.wish,answer(s.level)/100],[lean[map-1],.35]])if(free.includes(k)&&rng()<chance)return k
   return free[pick(free.length)]
  }
  const roll=()=>60+pick(41)
  // Fills x.lines[i], or a new line. Returns the line and whether it is a percent one.
  function another(x,i){
   const used=x.lines.filter((_,n)=>n!==i).map(v=>v[0])
   const held=(x.rare||[]).filter(n=>n!==i).length,scarce=Object.keys(rare.line).map(Number).filter(k=>!used.includes(k))
   if(held<most(x)&&scarce.length&&rng()*100<climb(x.rank,rare.chance))return [[scarce[pick(scarce.length)],roll()],true]
   const free=combat.filter(k=>fits(x.slot,k)&&!used.includes(k))
   return [[free[pick(free.length)],roll()],false]
  }
  const stronger=(x,y)=>self.judge?(self.judge(x)-self.judge(y||null)||score(x)-score(y)):score(x)-score(y)
  function make(bag,only=-1){
   const best=Math.min(max,bag.kv)
   let rank=rankFor(bag.kv,rng())
   if(++g.dry>=BAG.each||only>=0)rank=best
   if(rank===best)g.dry=0
   const slot=only>=0?only:pick(8)
   const x={id:++g.seq,slot,rank,lv:1+bag.lv+pick(5),roll:only>=0?100:90+pick(11),lines:[[leading(slot,bag.map),roll()]]}
   while(x.lines.length<count(rank)){
    const [v,scarce]=another(x,-1)
    if(scarce)(x.rare??=[]).push(x.lines.length)
    x.lines.push(v)
   }
   return x
  }
  // Quà sự kiện: một món bậc cao nhất đang mở được, cho ô yếu nhất, lăn đủ 100. Vào thẳng túi đồ.
  function award(){
   if(g.pack.length>=PACK)return null
   const weak=Array.from({length:8},(_,i)=>i).sort((a,b)=>score(g.worn[a])-score(g.worn[b]))
   // Món thưởng còn nằm trong túi thì chọn ô khác, để hai món liền nhau không trùng.
   const slot=weak.find(i=>!g.pack.some(x=>x.slot===i&&x.rank>=Math.min(max,s.level)))??weak[0],dry=g.dry
   const x=make({kv:s.level,lv:5*(s.mapId-1)+Math.min(30,(s.depth?.at[s.mapId-1]||1)-1),map:s.mapId},slot)
   g.dry=dry;g.pack.push(x)
   return x
  }
  const wanted=x=>g.filter.keep[combat.indexOf(x.lines[0][0])]===1
  // One item per bag. Anything stronger than what is worn is always kept, whatever the filter says.
  // Stops when the pack is full, so nothing is broken for lack of room.
  function open(n=1,from=null){
   const out=[]
   while(out.length<n&&g.bags.length&&g.pack.length<PACK){
    const bag=from||g.bags[0]
    if(from&&!g.bags.includes(from))break
    if(!--bag.n)g.bags.splice(g.bags.indexOf(bag),1)
    const x=make(bag),up=stronger(x,g.worn[x.slot])>0
    if(up||grade(x.rank)>=g.filter.grade&&wanted(x)){g.pack.push(x);out.push({x,up,kept:true})}
    else out.push({x,up,kept:false,gain:scrap(x)})
   }
   return out
  }
  // Opens what the last foe left, not the bags already waiting.
  function openDrop(){
   return last&&dropped?open(last,dropped):[]
  }
  // Puts an item from the pack on and breaks the one it replaces. Returns what that gave.
  function wear(id){
   const n=g.pack.findIndex(x=>x.id===id)
   if(n<0)return null
   const [x]=g.pack.splice(n,1),old=g.worn[x.slot]
   delete x.keep
   g.worn[x.slot]=x;base=null
   if(g.offer?.slot===x.slot)g.offer=null
   return old?scrap(old):[0,0]
  }
  function drop(ids){
   const gone=new Set(ids),sum=[0,0]
   g.pack=g.pack.filter(x=>{
    if(!gone.has(x.id))return true
    scrap(x).forEach((v,i)=>sum[i]+=v)
    return false
   })
   return sum
  }
  // Runs a check as if the items were worn. No draw or tick can happen in between.
  function trial(items,run){
   const worn=g.worn
   g.worn=worn.slice()
   for(const x of items)g.worn[x.slot]=x
   base=null
   try{return run()}finally{g.worn=worn;base=null}
  }
  // The stronger item for each slot. While the player follows chosen stats, a slot that already
  // carries one of them never trades it away; those items come back as skipped.
  function best(){
   const worn=g.worn,list=[],picky=g.filter.keep.includes(0)
   let skipped=[]
   // Wearing one item changes what the next is worth, so later passes look again.
   g.worn=worn.slice()
   try{
    for(let pass=0,more=true;more&&pass<3;pass++){
     more=false;skipped=[]
     for(let i=0;i<8;i++){
      const mine=g.pack.filter(x=>x.slot===i&&stronger(x,g.worn[i])>0)
      const top=v=>v.reduce((x,y)=>!x||stronger(y,x)>0?y:x,null)
      const x=top(picky&&worn[i]&&wanted(worn[i])?mine.filter(wanted):mine)
      if(x){list[i]=x;g.worn[i]=x;base=null;more=true}
      else if(mine.length)skipped.push(top(mine))
     }
    }
   }finally{g.worn=worn;base=null}
   return {list:list.filter(Boolean),skipped}
  }
  // Belongs to the slot, so a new item keeps it.
  function enhance(i,realm=0){
   const cost=enhanceCost(g.plus[i])
   if(g.plus[i]>=limit(realm)||g.essence<cost)return false
   g.essence-=cost;g.plus[i]++;base=null
   return true
  }
  // Offers a new line. The old one stays until settle takes the offer.
  function reroll(i,n,pay){
   const x=g.worn[i]
   const [q,ore]=x?rerollOre(x):[]
   if(!x?.lines[n]||s.ore&&s.ore[q]<ore||!pay(rerollCost(x)))return false
   if(s.ore)s.ore[q]-=ore
   const [v,scarce]=n?another(x,n):[[leading(i,s.mapId,x.lines.slice(1).map(v=>v[0])),roll()],false]
   g.offer={slot:i,i:n,line:v}
   if(scarce)g.offer.rare=1
   return true
  }
  function settle(take){
   const o=g.offer
   if(!o)return false
   const x=g.worn[o.slot]
   if(take&&x?.lines[o.i]){
    const held=(x.rare||[]).filter(n=>n!==o.i).concat(o.rare?[o.i]:[])
    x.lines[o.i]=o.line;base=null
    if(held.length)x.rare=held
    else delete x.rare
   }
   g.offer=null
   return true
  }
  return self
 }
 return {attach,rankFor,slots,combat,grades,grade,stars,label,rates,lines,flat,boosts,isRare,plain,rare,climb,count,most,main,altars,ceiling,names,shown,dodge,pierce,haste,score,reward,max,enhanceCost,rerollCost,rerollOre,limit,BAG,PACK,lean,answer}
})();

// Two strips of colour, now over next, and a chip for each kind that can drop.
function chances(title,list,level){
 const pc=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:1})+'%'
 const strip=(key,label)=>'<div class="oddsRow"><small>'+label+'</small><i>'+list.filter(v=>v[key]>0).map(v=>'<u style="flex:'+v[key]+' 0 0;--c:'+v.color+';--s:'+(v.star||0)+'"></u>').join('')+'</i></div>'
 return '<div class="oddsBox"><b>'+title+'</b>'+strip('now','Cấp '+level)+strip('next','Cấp '+(level+1))+'<div class="oddsKeys">'+
  list.filter(v=>v.now>=.05||v.next>=.05).map(v=>'<span style="--c:'+v.color+';--s:'+(v.star||0)+'"><i></i>'+v.name+'<b>'+(v.now>=.05?pc(v.now):'mới')+'</b>'+(Math.abs(v.next-v.now)<.05?'':v.next>v.now?'<em class="up">▲</em>':'<em>▼</em>')+'</span>').join('')+'</div></div>'
}

function gearView(engine,s,button,P,purse=()=>0){
 const G=PersonalGear,{g}=engine
 const colors=['#858780','#47875a','#397aab','#855496','#cb7724','#a8392d','#c79b35','#208575','#e4d4a8','#332e27','#453158','#862a32','#c2e3dc']
 const inks={12:'#3d5f6b',7:'#2f6b57',8:'#5b4a9a',9:'#a03a2c',10:'#2f6d96',11:'#7a5a2c',3:'#a8601a'}
 // focus: slot on the comparison screen; chosen: id of the item it is compared with.
 let focus=0,chosen=0,forging=false,atlas=false,rendered=''
 // summary: what the last opening gave; fresh: ids it added; shown: the last drop on the road.
 let summary=null,fresh=new Set(),openedAt=-9,shown=null,shownAt=-9
 // marks: items to spare while breaking the rest, or null outside that mode.
 let view=0,follow=-1,tuning=false,marks=null
 const queue=[]
 const memo=new Map()
 let measured='',now=0
 // Ratings are costly with a full pack, so they last until something worn or trained changes.
 function measure(){
  now=P.rating(P.build())
  const key=now+'/'+g.worn.map(x=>x?.id).join()+'/'+g.plus.join()
  if(key!==measured){memo.clear();measured=key}
 }
 function power(x){
  if(!x)return now
  if(!memo.has(x.id))memo.set(x.id,P.rating(P.build(),x))
  return memo.get(x.id)
 }
 const up=x=>power(x)>now
 const ranked=(list=g.pack)=>list.slice().sort((x,y)=>up(y)-up(x)||(up(x)?power(y)-power(x):(y.keep||0)-(x.keep||0)||power(y)-power(x)||y.id-x.id))
 const candidates=i=>ranked(g.pack.filter(x=>x.slot===i))
 const find=id=>g.pack.find(x=>x.id===id)
 const key=()=>[g.seq,g.pack.length,s.level,P.rating(P.build()),g.essence,engine.bagCount(),g.plus.join(),JSON.stringify(g.offer),JSON.stringify(g.filter),g.show,g.wish,g.altar,g.altarEnd,atlas].join('/')
 if(typeof Image!=='undefined'){
  const sheet=new Image()
  sheet.onload=()=>{atlas=sheet.naturalWidth===1024&&sheet.naturalHeight===1664}
  sheet.src='assets/sprites/gear.webp'
 }
 function tile(x,i,plus=0){
  const rank=x?.rank||1,row=G.grade(rank),n=x?G.stars(rank):0
  const bg=x?colors[row]:'#d6ceba'
  const style='--base:'+bg+';--a:'+n*.115+';--edge:'+['transparent','#ffbd88','#ff974b','#ffc64f','#ffe388','#fff6cf'][n]+';background-position:'+i*100/7+'% '+row*100/12+'%'
  return '<span class="gt'+(x&&atlas?' atlas':'')+'" style="'+style+'">'+
   (x&&atlas?'':(x?'':'<i class="hIcon" style="background-position:'+i*100/7+'% 0"></i>')+'<span>'+G.slots[i]+'</span>')+
   (x?'<em>'+ '★'.repeat(n)+'</em><u>Lv.'+x.lv+'</u>':'')+(plus?'<s>+'+plus+'</s>':'')+'</span>'
 }
 const fmt=n=>n>=1e5?(n>=1e6?Math.floor(n/1e4)/100+'M':Math.floor(n/1e3)+'K').replace('.',','):n.toLocaleString('vi-VN',{maximumFractionDigits:2})
 const leadOf=x=>x.lines[0][0]
 const whole=k=>'Tổng '+G.names[k]
 const seal=i=>'<mark class="gSeal" style="--ink:'+inks[i]+'">'+G.names[i]+'</mark>'
 // Brush pouch until the painted one arrives as assets/sprites/moi/linh-nang.webp.
 const painted=typeof window==='undefined'?'':window.LinhSlots?.url('linh-nang')
 const slots=typeof window==='undefined'?null:window.LinhSlots
 const pouch=slots?.has('linh-nang-dong')?'<i class="bagArt"></i>':painted?'<img alt="" src="'+painted+'">':'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 20C8 30 5 44 11 54c5 6 37 6 42 0 6-10 3-24-11-34Z" fill="#4f7468" stroke="#1d332c" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 45c9 6 24 6 32 0" fill="none" stroke="#e2c98a" stroke-width="2"/><path d="M20 20c-3-6-5-9-3-13 4 3 6 2 8-1 3 3 6 5 8 0 3 5 6 3 8 0 2 4 5 4 7 2 1 5-2 8-5 12Z" fill="#6d9485" stroke="#1d332c" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 21c8 4 18 4 26 0" fill="none" stroke="#c39a4e" stroke-width="4" stroke-linecap="round"/><path d="M40 23c5 3 6 8 4 12" fill="none" stroke="#c39a4e" stroke-width="2.4" stroke-linecap="round"/><circle cx="31" cy="38" r="6.5" fill="none" stroke="#e2c98a" stroke-width="2"/></svg>'
 const light=x=>'<span class="gLight" style="--glow:'+colors[G.grade(x.rank)]+'"></span>'+(slots?.glow(G.grade(x.rank))||'')
 function pouchButton(cmd,opening){
  const n=engine.bagCount()
  return button(cmd,(opening?light(opening):'')+'<span class="gPouch'+(opening?' opening':n?' stocked':'')+'">'+pouch+'</span><b>'+n+'</b>').replace('class="','class="gBag ').replace('<button','<button aria-label="Linh nang, còn '+n+' túi. Chạm để mở một túi"'+(n?'':' disabled'))
 }
 const disabled=(html,off)=>off?html.replace('<button','<button disabled'):html
 const twoLines=v=>gain(v).replace(' · ','<br>')
 const gain=([gold,dust])=>'+'+fmt(gold)+' linh thạch · +'+fmt(dust)+' tinh hoa'
 // Inside of the big pouch button at the foot of the road.
 function rail(){
  const n=engine.bagCount()
  return '<i class="vong" aria-hidden="true"></i><span class="gPouch'+(n?' stocked':'')+'">'+pouch+'</span><span class="ten">Mở túi</span>'+(n?'<b>'+n+'</b>':'')
 }
 // A card for a stronger item stays 8 seconds, then only the arrow on the character button is left.
 let offered=0,offeredAt=-9
 function idle(t=0){
  measure()
  const recent=shown&&t-shownAt<5&&t>=shownAt
  if(!g.show)return ''
  if(recent&&!shown.kept)return '<div class="gOffer"><div>'+G.slots[shown.x.slot]+' '+G.label(shown.x.rank)+' '+seal(leadOf(shown.x))+'<small>Yếu hơn, đã phân giải · +'+shown.gain[1]+' tinh hoa</small></div></div>'
  const x=recent&&shown.kept&&find(shown.x.id)||ranked().find(up)
  if(!x)return ''
  if(x.id!==offered||t<offeredAt){offered=x.id;offeredAt=t}
  if(!recent&&t-offeredAt>8)return ''
  return '<div class="gOffer">'+tile(x,x.slot)+'<div>'+G.slots[x.slot]+' '+G.label(x.rank)+'<small class="'+(up(x)?'up':'down')+'">'+seal(leadOf(x))+' '+(up(x)?'↑ ':'↓ ')+fmt(Math.abs(power(x)-now))+'</small></div>'+
   button('gitem:'+x.id,'So sánh')+(up(x)?button('gwear:'+x.id,'Mặc',true):'')+'</div>'
 }
 const realm=()=>P.stats().realm
 function show(){
  measure()
  rendered=key()
  const i=focus,w=g.worn[i],x=find(chosen),plus=g.plus[i]
  const hero=engine.hero(),a=G.flat(w,plus,hero),b=G.flat(x,plus,hero),am=G.boosts(w),bm=G.boosts(x)
  const n=v=>(v?'+':'')+fmt(Math.round(v*10)/10)
  const card=(item,title)=>'<section><small>'+title+'</small>'+tile(item,i,item?plus:0)+'<b>'+(item?G.label(item.rank)+' '+seal(leadOf(item)):'Trống')+'</b></section>'
  const row=(name,old,next,mark='',pc='')=>'<div'+(mark?' class="'+mark+'"':'')+'><span>'+name+'</span><em>'+n(old)+pc+'</em>'+(x?'<strong class="'+(next>old?'up':next<old?'down':'')+'">'+n(next)+pc+(next>old?' ↑':next<old?' ↓':'')+'</strong>':'')+'</div>'
  const rows=[G.main[i],...G.shown.filter(k=>k!==G.main[i])].map(k=>a[k]||b[k]?row(G.names[k],a[k],b[k],k===G.main[i]?'core':''):'').join('')+
   G.shown.map(k=>am[k]||bm[k]?row('✦ '+whole(k),am[k],bm[k],'scarce','%'):'').join('')
  const rest=candidates(i).filter(v=>v!==x).slice(0,12)
  const diff=x?power(x)-now:0
  return '<div class="gearUI"><h3>'+G.slots[i]+'</h3><div class="gCompare">'+card(w,'Đang mặc')+(x?card(x,'Món mới'):'')+'</div>'+
   (x?'<p class="gPower">Lực chiến '+fmt(now)+' → <b class="'+(diff<0?'down':'up')+'">'+fmt(power(x))+'</b> <b class="'+(diff<0?'down':'up')+'">('+(diff<0?'−':'+')+fmt(Math.abs(diff))+')</b></p>':'')+
   (rows?'<div class="gRows">'+rows+'</div>':'')+
   (x?'<div class="gactions">'+button('ghold:'+x.id,x.keep?'✓ Đang giữ':'Giữ trong túi',!!x.keep)+button('gforge','Cường hóa ô này '+(forging?'▴':'▾'))+'</div>':'')+
   (rest.length?'<h4>'+(x?'Món khác':'Trong túi')+' cho ô này</h4><div class="gOthers">'+rest.map(v=>button('gitem:'+v.id,tile(v,i)+(up(v)?'<b>↑</b>':'')).replace('<button','<button aria-label="'+G.label(v.rank)+'"')).join('')+'</div>':'')+
   (!x||forging?smithy(i,w,plus):'')+
   (queue.length?'<small>Còn '+queue.length+' món vừa rơi</small>':'')+
   (x&&g.show===2?button('gshowset','Đổi cách hiện đồ rơi ›'):'')+
   (x?'<div class="gBar">'+button('gdrop:'+x.id,'Bỏ<em>'+twoLines(G.reward(x))+'</em>')+button('gwear:'+x.id,'Mặc'+(w?'<em>Món cũ '+twoLines(G.reward(w))+'</em>':''),true)+'</div>':'')+'</div>'
 }
 function smithy(i,w,plus){
  const cap=G.limit(realm()),cost=G.enhanceCost(plus),gold=purse()
  const plusRow='<h4>Cường hóa ô '+G.slots[i]+' · +'+plus+'</h4>'+
   (plus>=cap?'<small>Đã tới mức cao nhất của cảnh giới này</small>':
    button('gplus:'+i,'+'+plus+' → +'+(plus+1)+'<em>'+(slots?.has('icon-do-sau')?'<i class="landIcon" style="background-position:85.71% 0"></i>':'')+fmt(g.essence)+'/'+cost+' tinh hoa</em>',true).replace('<button','<button'+(g.essence<cost?' disabled':'')))
  if(!w)return '<div class="gSmith">'+plusRow+'<small>Mọi món mặc vào ô này đều hưởng mức cường hóa</small></div>'
  const price=G.rerollCost(w),[oq,on]=G.rerollOre(w),offer=g.offer?.slot===i?g.offer:null
  // The place of the line matters: the first counts in full.
  const value=(v,n,scarce)=>{
   const x={...w,lines:w.lines.map((old,i)=>i===n?v:[old[0],0]),rare:scarce?[n]:[]}
   return scarce?'✦ '+whole(v[0])+' +'+fmt(G.boosts(x)[v[0]])+'%':G.names[v[0]]+' +'+fmt(Math.round(G.flat(x,plus,engine.hero(),true)[v[0]]*10)/10)
  }
  const rows=w.lines.map((v,n)=>'<div class="gLine'+(G.isRare(w,n)?' rare':'')+'"><span>'+value(v,n,G.isRare(w,n))+(v[1]>=95?' · cực phẩm':'')+(offer?.i===n?'<b>→ '+value(offer.line,n,!!offer.rare)+'</b>':'')+'</span>'+
   (offer?.i===n?button('gkeep','Giữ cũ')+button('gtake','Lấy mới',true):button('groll:'+i+':'+n,'Tẩy').replace('<button','<button'+(gold<price||s.ore[oq]<on||offer?' disabled':'')))+'</div>').join('')
  return '<div class="gSmith">'+plusRow+'<h4>Tẩy luyện · '+price+' linh thạch và '+on+' khoáng '+['Phàm','Hạ','Trung','Thượng','Cực'][oq]+'</h4>'+rows+'<small>Đang có '+fmt(Math.floor(gold))+' linh thạch, '+fmt(s.ore[oq])+' khoáng · Các dòng khác giữ nguyên</small></div>'
 }
 const modes=['Vào hết túi','Kiểm tra nhanh','Kiểm tra từng món']
 const modeNotes=['Túi rơi ra để nguyên, tự vào đây mở','Tự mở, hiện thẻ có nút So sánh và Trang bị','Tự mở và hiện ngay bảng so sánh']
 function tuneBox(){
  const chips=G.grades.slice(0,G.grade(Math.min(G.max,s.level))+1).map((name,i)=>button('ggrade:'+i,i?'Dưới '+name:'Không',g.filter.grade===i)).join('')
  const keep=G.combat.map((k,i)=>button('gstat:'+i,(g.filter.keep[i]?'✓ ':'')+G.names[k],!!g.filter.keep[i])).join('')
  return '<div class="gTune"><h4>Khi đồ rơi</h4><div class="gChips">'+modes.map((name,i)=>button('gshow:'+i,name,g.show===i)).join('')+'</div><small>'+modeNotes[g.show]+'</small>'+
   '<h4>Tự phân giải khi mở</h4><div class="gChips">'+chips+'</div><h4>Chỉ giữ món có dòng đầu là</h4><div class="gChips">'+keep+'</div>'+
   '<small>Món mạnh hơn đồ đang mặc luôn được giữ lại</small></div>'
 }
 function tuneNote(){
  const n=g.filter.keep.filter(Boolean).length
  return [modes[g.show],g.filter.grade?'bỏ dưới '+G.grades[g.filter.grade]:'',n<6?'giữ '+n+' chỉ số':''].filter(Boolean).join(' · ')
 }
 function listed(){
  const list=ranked().filter(x=>marks||(view===1?up(x):view===2?x.keep:true))
  return follow<0||marks?list:list.filter(x=>leadOf(x)===follow)
 }
 const doomed=()=>g.pack.filter(x=>!marks.has(x.id))
 function bags(t=0,altar=''){
  measure()
  rendered=key()
  const n=engine.bagCount(),lit=fresh.size&&t-openedAt<1.6&&t>=openedAt
  const list=listed(),leads=G.combat.filter(k=>g.pack.some(x=>leadOf(x)===k))
  let order=0
  const cells=list.map(x=>{
   const spared=marks?marks.has(x.id):x.keep,isNew=fresh.has(x.id),flash=lit&&isNew&&order<10
   return button((marks?'gmark:':'gitem:')+x.id,(flash?light(x):'')+tile(x,x.slot)+seal(leadOf(x))+
     '<small class="'+(up(x)?'up':'')+'">'+(up(x)?'↑ '+fmt(power(x)-now):G.slots[x.slot])+'</small>'+(spared?'<b class="gHeld">✓</b>':isNew&&!marks?'<b class="gNew"></b>':''))
    .replace('class="','class="'+(flash?'flash ':'')+(marks&&!spared?'gone ':''))
    .replace('<button','<button style="--n:'+(flash?order++:0)+'"'+(marks?' aria-pressed="'+!!spared+'"':''))
  }).join('')
  const opening=lit&&summary?.n===1&&summary.last
  const pity='<small>Còn '+(G.BAG.each-g.dry)+' túi chắc chắn có đồ '+G.label(Math.min(G.max,s.level))+'</small>'
  const top='<div class="gStage'+(g.pack.length?' it':'')+'">'+pouchButton('gbag:1',opening)+'</div>'+
   '<div class="gPity">'+(n?pity:'<small>Hết túi · '+pity.slice(7))+'<progress max="'+G.BAG.each+'" value="'+g.dry+'"></progress></div>'+
   (n?'<div class="gactions gMo">'+button('gbag:1','Mở 1')+button('gbag:0','Mở hết · '+n,true)+'</div>':'')+(g.pack.length?'':altar)+
   (summary?'<p class="gSum">Mở '+summary.n+' túi · giữ '+summary.kept+(summary.broken?' · phân giải '+summary.broken+' <small>'+gain(summary.gain)+'</small>':'')+'</p>':'')
  // Có đồ trong túi thì danh sách đồ lên trước, Lư hương và bộ lọc xuống dưới.
  const tune=button('gtune','<span>Cài đặt lọc</span><em>'+tuneNote()+'</em>'+(tuning?'▴':'▾')).replace('class="','class="gTuneRow ')+(tuning?tuneBox():'')
  const views='<div class="gChips line">'+[['Tất cả',g.pack.length],['↑ Mạnh hơn',g.pack.filter(up).length],['✓ Đang giữ',g.pack.filter(x=>x.keep).length]].map(([name,k],i)=>button('gview:'+i,name+' '+k,view===i)).join('')+'</div>'+
   (leads.length>1?'<div class="gChips small line">'+leads.map(k=>button('gfollow:'+k,G.names[k],follow===k)).join('')+'</div>':'')
  const spare='<p class="gSum">Chạm vào món muốn giữ. Món có dấu ✓ sẽ ở lại.</p><div class="gChips small line"><span>Giữ thêm</span>'+leads.map(k=>button('gspare:'+k,G.names[k])).join('')+'</div>'
  const body=g.pack.length?(marks?spare:views)+(cells?'<div class="gResults">'+cells+'</div>':'<p>Không có món nào ở mục này</p>'):'<p>'+(n?'Mở túi để xem bên trong có gì':'Diệt yêu để nhặt túi')+'</p>'
  let bar=''
  if(marks){
   const out=doomed(),sum=out.reduce((a,x)=>G.reward(x).map((v,i)=>a[i]+v),[0,0])
   bar=button('gcull:0','Quay lại')+disabled(button('gcullok','Bỏ '+out.length+' món<em>'+twoLines(sum)+'</em>',true),!out.length)
  }else if(g.pack.length){
   const {list:pick,skipped}=engine.best()
   const after=pick.length?engine.trial(pick,()=>P.rating(P.build())):now
   bar=(skipped.length?'<small>'+skipped.length+' ô có món mạnh hơn nhưng mất chỉ số đang theo, tự xem ở mục ↑</small>':'')+
    disabled(button('gbest',pick.length?'Mặc nhanh '+pick.length+' món<em>Lực chiến '+fmt(now)+' → '+fmt(after)+'</em>':'Đang mặc đồ tốt nhất',true),!pick.length)+button('gcull:1','Bỏ hết<em>Chọn món giữ lại</em>')
  }
  return '<div class="gBagUI'+(marks?' culling':'')+'">'+(marks?'':top+(g.pack.length?'':tune))+body+(marks||!g.pack.length?'':altar+tune)+
   (bar?'<div class="gBar">'+bar+'</div>':'')+'</div>'
 }
 // Chances as a strip of colours: this fortune level above, the next one below, one legend for both.
 function odds(){
  const now=G.rates(s.level),next=G.rates(s.level+1)
  return chances('Trang bị',Object.keys({...now,...next}).reverse().map(k=>({name:G.label(+k),color:colors[G.grade(+k)],star:G.stars(+k),now:now[k]||0,next:next[k]||0})),s.level)
 }
 // Incense altar: the stat to ask for. Fortune level sets how often a bag answers.
 function wish(){
  return '<h4>Cầu nguyện cho linh nang</h4><div class="gChips">'+[-1,...G.combat].map(k=>button('gwish:'+k,k<0?'Không cầu':G.names[k],g.wish===k)).join('')+'</div>'+
   '<small>'+(g.wish<0?'Chọn một chỉ số để túi mở ra hay có nó hơn':'Mỗi túi có '+G.answer(s.level)+'% ứng lời cầu '+G.names[g.wish])+' · Khí vận tăng một cấp thêm 1%, tối đa 50%</small>'
 }
 // Why fortune is stuck, and the way out.
 function altar(now,clock){
  const next=G.altars[g.altar]
  if(!next)return ''
  const cap=G.ceiling(g.altar),gold=purse(),name=G.grades[G.grade(cap+1)]
  if(g.altarEnd)return '<div class="gAltar"><h4>Đang nâng Lư hương</h4><b class="aClock">'+clock(Math.max(0,g.altarEnd-now))+'</b><small>Xong thì mở được đồ '+name+'</small></div>'
  if(s.level<cap)return '<small>Khí vận '+cap+' thì nâng Lư hương để mở đồ '+name+'</small>'
  const wait=next[1]<60?next[1]+' phút':next[1]/60+' giờ'
  return '<div class="gAltar"><h4>Lư hương đã đầy</h4>'+button('altar','Nâng Lư hương · '+fmt(next[0])+' linh thạch · '+wait,true).replace('<button','<button'+(gold<next[0]?' disabled':''))+'<small>Mở đồ '+name+' · Đang có '+fmt(Math.floor(gold))+' linh thạch</small></div>'
 }
 // What the whole set adds, for the character sheet: the points and what they do.
 function battle(){
  const v=P.stats(),sum=v.sum||Array(13).fill(0),more=v.more||sum,pc=n=>fmt(Math.round(n*10)/10)+'%'
  const does={9:()=>'máu và hồi phục',7:()=>'mọi đòn, phi kiếm, phù',11:()=>'giảm sát thương nhận vào',12:()=>'thêm chỗ cho kiếm, phù; tối đa 25%',
   10:n=>'né '+pc(G.dodge(n)),3:n=>'xuyên '+pc(G.pierce(n))+' thủ địch',8:n=>'tay và phù nhanh '+pc(G.haste(n))+', kiếm '+pc(G.haste(n)/2)}
  return G.shown.map(k=>'<div class="gLine"><span>'+seal(k)+'<small>'+does[k](sum[k])+'</small></span><b>+'+fmt(Math.round(sum[k]*10)/10)+(v.more&&more[k]?'<small>✦ tổng +'+pc(more[k])+'</small>':'')+'</b></div>').join('')
 }
 function filter(kind,i){
  if(kind==='wish'&&(i===-1||G.combat.includes(i)))g.wish=i
  if(kind==='grade'&&i>=0&&i<G.grades.length)g.filter.grade=i
  if(kind==='stat'&&g.filter.keep[i]!=null)g.filter.keep[i]=1-g.filter.keep[i]
 }
 function select(i,id){
  measure()
  focus=i;forging=false
  chosen=id||candidates(i).find(up)?.id||0
 }
 // The slot to look at after a loss: the lowest grade, then the ones that answer this kind of loss.
 function weakest(why){
  const helps=why==='time'?[7]:[9,11]
  const cost=i=>(g.worn[i]?.rank||0)*100+(helps.includes(G.main[i])?0:50)+g.plus[i]
  return G.slots.map((_,i)=>i).sort((a,b)=>cost(a)-cost(b))[0]
 }
 return {tile,idle,rail,show,bags,odds,filter,wish,altar,battle,weakest,
  stronger:()=>{measure();return g.pack.some(up)},
  better:i=>{measure();return g.pack.some(x=>x.slot===i&&up(x))},
  // n of 0 opens everything there is room for.
  openBags(n,t){
   const out=engine.open(n||G.BAG.cap)
   if(out.length){
    const broken=out.filter(v=>!v.kept)
    summary={n:out.length,kept:out.length-broken.length,broken:broken.length,gain:broken.reduce((a,v)=>v.gain.map((x,i)=>a[i]+x),[0,0]),last:out[0].x}
    fresh=new Set(out.filter(v=>v.kept).map(v=>v.x.id));openedAt=t
   }
   return out
  },
  // A bag just dropped on the road opens by itself unless the player keeps bags closed.
  dropped(t){
   if(!g.show)return
   for(const v of engine.openDrop()){
    shown=v;shownAt=t
    if(g.show===2&&v.kept)queue.push(v.x.id)
   }
  },
  // Next dropped item to compare, once the road is clear.
  next(){
   while(queue.length){
    const x=find(queue.shift())
    if(x){select(x.slot,x.id);return true}
   }
   return false
  },
  forget(){summary=null;fresh=new Set();marks=null;view=0;follow=-1;tuning=false},
  open(){measure();const x=ranked().find(up);select(x?x.slot:0,x?.id)},
  select(i){if(G.slots[i])select(i)},
  inspect(id){const x=find(id);if(x)select(x.slot,id);return !!x},
  forge(){forging=!forging},
  tune(on=!tuning){tuning=on},
  look(i){view=i},
  follow(k){follow=follow===k?-1:k},
  hold(id){const x=find(id);if(x){if(x.keep)delete x.keep;else x.keep=1}},
  mode(i){if(modes[i])g.show=i;if(i!==2)queue.length=0},
  cull(on){measure();const {list,skipped}=engine.best();marks=on?new Set([...g.pack.filter(x=>x.keep),...list,...skipped].map(x=>x.id)):null},
  mark(id){if(marks&&!marks.delete(id))marks.add(id)},
  spare(k){if(marks)for(const x of g.pack)if(leadOf(x)===k)marks.add(x.id)},
  // Breaks what was not spared. Spared items stay marked, except the ones kept for being stronger.
  finishCull(){
   if(!marks)return null
   measure()
   const out=doomed(),kept=marks
   const sum=engine.drop(out.map(x=>x.id))
   for(const x of g.pack)if(kept.has(x.id)&&!up(x))x.keep=1
   marks=null
   return {n:out.length,gain:gain(sum)}
  },
  changed:()=>rendered!==key(),
  burst(m,root){
   if(!root.append||typeof document==='undefined')return
   const node=document.createElement('div')
   node.className='gdrop';node.innerHTML='<span class="gPouch">'+pouch+'</span>'
   if(!node.style)return
   node.style.left=Math.min(90,m.x/3.6)+'%';node.style.top=m.y/6.4+'%'
   root.append(node);setTimeout(()=>node.remove(),1100)
  }}
}
