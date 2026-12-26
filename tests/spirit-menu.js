load('js/gear.js')
eval(readFile('tests/road.js').split('const mids=')[0]+`
function screen(cmd){action(cmd);drawPanel();return check.panel.innerHTML}
const cave=screen('tab19')
expect(cave.includes('outdoorAir')&&!cave.includes('fx-map-'),'outdoor atmosphere')
expect(cave.split('cave18/map/buildings/').length===7,'six Batch 18 buildings')
for(const [origin,cmd,marker] of [[19,'garden','caveMap'],[10,'seed:0','cLo'],[2,'garden','cBan'],[7,'seed:6','Luyện bảo']]){
 if(origin!==19)screen('tab'+origin)
 screen(cmd)
 const leave=check.bridge.leaveVisit
 leave();leave()
 drawPanel()
 expect(!check.root.hidden&&check.panel.innerHTML.includes(marker),'return from field '+origin)
}
screen('tab19')
expect(!cave.includes('Nhập định')&&!cave.includes('workshop'),'no zen/workshop')
for(const name of ['Linh điền','Đan phòng','Khôi lỗi','Phù lục','Khí vận','Luyện khí'])expect(cave.includes(name),name)
for(const id of [1,10,2,4,5]){
 screen('tab'+id)
 if(id===1)screen('tab7')
 if(id===4)screen('ppage:2')
 expect(screen('close').includes('caveMap'),'return from '+id)
}
const p=check.bridge.get()
screen('tab10')
expect(screen('formula:2').includes('Ngọc Tủy Chi'),'recipe plants')
screen('track:2')
expect(screen('formula:0').includes('★ '),'pinned on shelf')
screen('formula:0')
p.gold=1000;p.herbs[0]=3;p.herbs[2]=2
expect(screen('mix:0').includes('kilnClock')&&p.queue.length===1,'queue')
expect(p.herbs[0]===0&&p.herbs[2]===0,'recipe cost')
expect(screen('mix:0').includes('ingredients')&&p.queue.length===1,'no double charge')
screen('close')
screen('close')
const spirit=screen('tab26')
expect(spirit.includes('Thần thức')&&spirit.includes('Còn '),'capacity')
for(const id of [8,9,11,12,3]){
 expect(spirit.includes('data-r="tab'+id+'"'),'link '+id)
 screen('tab'+id)
 expect(screen('close').includes('spiritSheet'),'return '+id)
}
expect(!spirit.includes('data-r="preset"')&&!screen('tab18').includes('data-r="preset"')&&!check.root.innerHTML?.includes('Bộ 1'),'ẩn đổi bộ')
const current=s.set
screen('preset')
expect(current!==s.set,'swap')
const a={ids:[],spell:1,doi:[6],relic:true,phap:BiTich.bare()}
expect(check.P.spiritCosts(a).join()==='0,1,2,2'&&check.P.cost(a)===5,'cost')
print('spirit routes and costs OK')
}})()
`+'`)')
