// Exercise the production bridge with a legacy travel constructor that must never run.
const setup=readFile('tests/world-preview.js').split('events.DOMContentLoaded()')[0]
 .replace(/load\('([^']+)'\)/g,(_,path)=>';'+readFile(path)+';')
eval(setup+`
window.cultivate=()=>{}
window.LinhTravel=()=>{throw Error('Started legacy travel')}
events.DOMContentLoaded()
function click(cmd){events.click({target:{closest:()=>({dataset:{do:cmd}})}})}
const bridge=window.roadBridge
for(const source of ['garden',0,1,2,'garden']){
 let exits=0
 bridge.leaveVisit=()=>{exits++;delete bridge.leaveVisit;bridge.home()}
 bridge.visit(source)
 const html=nodes.gardenUI.innerHTML
 if(!html.includes('botanical soil')||html.includes('herb-bed'))throw Error('Wrong field artwork')
 if(!html.includes('leaveGarden')||html.includes('tab:2')||html.includes('Thiên Địa'))throw Error('Legacy link')
 click('plot:0');click('water:0');click('harvest')
 if(!nodes.atlas.hidden||nodes.atlas.onpointerdown||nodes.gardenScene.inert||exits)throw Error('Escaped field')
 click('leaveGarden');click('leaveGarden')
 if(!nodes.atlas.hidden||!nodes.gardenScene.inert||exits!==1)throw Error('Bad return')
}
let returned=false
bridge.leaveVisit=()=>{returned=true;delete bridge.leaveVisit;bridge.home()}
bridge.visit('forge')
click('eq:pin:7')
if(returned||!nodes.atlas.hidden)throw Error('Legacy material pin')
click('sow:6')
if(!nodes.gardenUI.innerHTML.includes('Thanh Trúc')||nodes.gardenScene.inert)throw Error('Foundry to field')
click('leaveGarden')
if(!returned||!nodes.atlas.hidden)throw Error('Foundry return')
print('Repeated field visits, watering, harvest, exit OK')
`)
