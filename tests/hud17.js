load('js/gear.js')
const harness=readFile('tests/road.js').split('const mids=')[0].replace('window.check={','window.check={mock(tabId,data){tab=tabId;if(tabId===15)receipt=data;else report=data},')
eval(harness+`
function show(cmd){
 if(cmd)action(cmd)
 drawPanel()
 return check.panel.innerHTML
}
const view=show('tab18')
expect((view.match(/gslot:/g)||[]).length===8&&view.includes('hStand'),'8 gear slots')
expect(show('profile:1').includes('Bạo thương'),'detail')
expect(show('profile:2').includes('Phi kiếm'),'loadout')
expect((show('profile:3').match(/voO/g)||[]).length===8,'vòng sáu bị động, hai chủ động')
tap('close')
const orig=JSON.stringify(s)
check.mock(15,{minutes:130,n:27,changes:[3,0,0,0,2,-1]})
const rewards=show()
expect(rewards.includes('2h 10p')&&rewards.includes('Tiêu hao')&&rewards.includes('receipt:4'),'offline grid')
action('ack')
expect(JSON.stringify(s)===orig,'no second payout')
for(const win of [true,false]){
 const r={win,time:21.4,hp:30,used:2,wear:1,floor:1,first:win,damage:[24,20,18,0,5,4,2]}
 s.bossBest[1]=r
 check.mock(23,r)
 const html=show('result:0')
 expect(html.includes(win?'THẮNG':'BẠI')&&html.includes(win?'Boss tiếp':'Tái chiến'),'battle actions')
 expect(html.includes('gift:0')===win,'first clear')
 expect(show('result:1').includes('Liên kết'),'detail damage')
}
print('Batch 17 HUD OK')
}})()
`+'`)')
