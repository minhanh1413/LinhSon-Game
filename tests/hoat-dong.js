// Dùng cùng môi trường, nhân vật và vòng chiến đấu như tests/road.js.
const harness=readFile('tests/road.js').split('const mids=new Set()')[0]
 .replace("readFile('js/su-kien.js')", "readFile('js/asset-list.js')+readFile('js/ky-nhan.js')+readFile('js/ky-nhan-atlas.js')+readFile('js/ky-nhan-anh.js')+readFile('js/ky-nhan-xem.js')+readFile('js/su-kien.js')")
 .replace('window.check={land','window.check={Sk,Luat,land')
eval(harness+`
document.body={append(){}}
s.path={...s.path,seen:10};s.xp=80
const target={innerHTML:'',querySelector:()=>null}
function screen(cmd){
 tap(cmd)
 check.Sk.draw(target)
 return target.innerHTML
}
const mapUI=screen('sk:hub')
expect(mapUI.includes('hdMap')&&mapUI.includes('sk:kn'),'bản đồ Tiên môn')
expect(screen('sk:kn').includes('knIdle'),'đấu trường')
for(let i=0;i<3;i++){
 expect(screen('kn:view:'+i).includes('stage'+i),'xem boss '+i)
 expect(!s.kyNhan.used,'xem không mất lượt')
}
expect(screen('kn:page:1').includes('knStats'),'thưởng')
expect(screen('kn:page:2').includes('knRow'),'đổi')
}})()`+'\x60)')
