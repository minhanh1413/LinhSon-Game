// The saved copy on a player's device is keyed by asset-hash.json. A stale list would
// keep showing old art, so any change to a picture needs python3 tools/asset_list.py.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const hashes=JSON.parse(fs.readFileSync('asset-hash.json','utf8')),window={}
vm.runInNewContext(fs.readFileSync('js/asset-list.js','utf8'),{window})
const stale=Object.keys(hashes).filter(f=>!fs.existsSync(f)||crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0,8)!==hashes[f])
assert.deepEqual(stale,[],'chạy lại python3 tools/asset_list.py')
assert([...window.LinhAssets].every(f=>hashes[f]))

;(async()=>{
 // Worker: first visit stores, second reads locally, a changed hash downloads again, offline still works.
 const on={},stored=new Map(),net=[],waits=[]
 let map={'assets/a.webp':'1','assets/b.webp':'1'},online=true
 const store={match:async k=>stored.get(k),put:async(k,v)=>{stored.set(k,v)},keys:async()=>[...stored.keys()].map(url=>({url})),
  delete:async r=>stored.delete(r.url),matchAll:async u=>[...stored].filter(([k])=>k.split('?')[0]===u).map(e=>e[1])}
 const self={location:'https://x.test/sw.js',addEventListener:(n,f)=>on[n]=f,skipWaiting(){},clients:{claim(){}}}
 const fetch=async url=>{
  if(!online)throw Error('offline')
  if(url.endsWith('.json'))return {ok:true,json:async()=>map}
  net.push(url);return {status:200,url,clone(){return this}}
 }
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches:{open:async()=>store},fetch,URL,Map,Promise,Array,Object})
 const visit=()=>on.fetch({request:{mode:'navigate'}})
 const get=async name=>{let out;on.fetch({request:{method:'GET',mode:'no-cors',url:'https://x.test/'+name,headers:{has:()=>false}},respondWith:p=>out=p});return out}
 const fill=async()=>{on.message({data:'fill',waitUntil:p=>waits.push(p)});await Promise.all(waits)}
 visit();await fill();assert.equal(net.length,2)
 visit();await get('assets/a.webp');assert.equal(net.length,2,'local copy')
 map={'assets/a.webp':'2'};visit();await get('assets/a.webp');assert.equal(net.length,3,'new version')
 await fill();assert.deepEqual([...stored.keys()],['https://x.test/assets/a.webp?v=2'],'old copies dropped')
 online=false;visit();assert((await get('assets/a.webp')).url,'offline copy')
 assert.equal(await get('js/road.js'),undefined,'code always comes from the network')
 console.log('Asset hashes and local cache OK')
})().catch(e=>{console.error(e);process.exit(1)})
