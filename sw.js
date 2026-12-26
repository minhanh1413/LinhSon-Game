// Keeps artwork, music and fonts on the player's device. Every file is stored under
// the hash in asset-hash.json, so a new deploy only downloads what changed.
const STORE='linhson-assets',scope=new URL('./',self.location).href
let hashes
const latest=()=>hashes??=fetch(scope+'asset-hash.json',{cache:'no-store'})
 .then(r=>r.ok?r.json():null).catch(()=>null).then(map=>{if(!map)hashes=undefined;return map})
const key=(name,hash)=>scope+name+'?v='+hash
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
async function download(name,hash,store){
 const response=await fetch(scope+name,{cache:'no-cache'})
 // A full disk must never stop the game from getting its picture.
 if(response.status===200&&hash)await store.put(key(name,hash),response.clone()).catch(()=>{})
 return response
}
async function serve(name){
 const store=await caches.open(STORE),map=await latest()
 if(!map){
  const [old]=await store.matchAll(scope+name,{ignoreSearch:true})
  return old||fetch(scope+name)
 }
 return map[name]&&await store.match(key(name,map[name]))||download(name,map[name],store)
}
self.addEventListener('fetch',e=>{
 const {request}=e
 // A new visit asks for the current list first.
 if(request.mode==='navigate'){hashes=undefined;return}
 if(request.method!=='GET'||request.headers.has('range')||!request.url.startsWith(scope+'assets/'))return
 e.respondWith(serve(request.url.slice(scope.length).split(/[?#]/)[0]))
})
// After the first visit: store what the page has just downloaded and drop old versions.
async function fill(){
 const map=await latest()
 if(!map)return
 const store=await caches.open(STORE),wanted=new Map(Object.entries(map).map(([name,hash])=>[key(name,hash),name]))
 for(const request of await store.keys())if(!wanted.delete(request.url))await store.delete(request)
 const queue=[...wanted.values()]
 await Promise.all(Array.from({length:6},async()=>{
  for(let name;name=queue.pop();)await download(name,map[name],store).catch(()=>{})
 }))
}
self.addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(fill())})
