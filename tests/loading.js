// JavaScriptCore integration smoke test, including an injected sprite failure.
eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+`
const panel={},realm={},requests=[]
function setTimeout(){}
function clearTimeout(){}
document.body={classList:{toggle(){}},append(root){panel.root=root}}
document.querySelectorAll=()=>[realm]
const create=document.createElement
document.createElement=()=>({...create(),querySelector:k=>panel[k]??={focus(){}}})
let fail='assets/sprites/demons.webp'
Object.defineProperty(Image.prototype,'src',{get(){return this.url},set(url){
 this.url=url;requests.push(url)
 Promise.resolve().then(()=>url===fail?this.onerror?.():this.onload?.())
}})
eval(readFile('assets/audio/spritepilot.js'))
let samples=0
window.window=window
window.OfflineAudioContext=class OfflineAudioContext{decodeAudioData(bytes,ok){samples++;ok({})}}
window.atob=function(s){return 'mp3'}
const location=window.location={protocol:'file:',hash:'#test-relics'}
class Audio{constructor(){this.readyState=4}}
document.fonts={load:async()=>[{}]}
eval(readFile('js/asset-list.js'))
eval(readFile('js/loading.js'))
eval(readFile('js/game.js'))
function assert(ok,name){if(!ok)throw Error(name)}
assert(realm.inert&&LinhLoad.busy&&!panel.root.hidden,'boot blocks')
drainMicrotasks()
assert(!fieldEngine.ready()&&LinhLoad.busy&&realm.inert,'boot stays blocked')
assert(panel.small.textContent==='demons.webp'&&!panel.button.hidden,'retry')
fail=''
panel.button.onclick()
drainMicrotasks()
assert(fieldEngine.ready()&&panel.b.textContent==='100%','ready')
frames.shift()(0)
assert(realm.inert&&!panel.root.hidden,'first scene paints under the cover')
frames.pop()(0)
assert(!realm.inert&&panel.root.hidden,'unblocked')
assert(samples===34&&LinhLoad.has('assets/audio/ascension-peak.m4a')&&LinhLoad.has('assets/fonts/Philosopher-Bold.ttf'),'sound and font ready')
assert(LinhAssets.every(s=>LinhLoad.has(s)||/\\/ky-nhan\\/|\\/hoat-dong\\/(?!hud\\.webp)|\\/relic-\\d|\\/moi\\/((hero-)?(bao|md|tc|kd|na|ht)-|ch-|pt-|th-|la-|hn-|ph-|mc-|icon-chieu-lon|bo-|tl-|phu-|hv-|tho-nap|hero-(trac|chieu|vai)-|khoi-(\\d|dan)|hk-|icon-linh-can|thu-(long|phuong|ho|cao|truc|loi|bang|cuu|quy|nen|trung|phoi|bao|chieu|dan|no)|vuon-|son-|icon-thu|linh-coc|ky-duyen|nen-(linh-mach|truy-na)|o-linh-mach|giay-truy-na|banner-khai-son|ho-than|hoi-mau)/.test(s)),'all screens, late art aside')
assert(requests.filter(s=>s.endsWith('demons.webp')).length===3,'one silent retry, then the button')
assert(requests.filter(s=>s.endsWith('item-idle-r2.webp')).length===1,'kept good sprites')
assert(!fieldEngine.prepare({effects:{},tools:[]},()=>{}),'warm combat')
print('All screens cached, boot gate and isolated retry OK')
`)
