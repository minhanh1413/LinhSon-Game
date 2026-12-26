// Cảm giác khi bấm nút trong #road: nút lún ngay khi chạm, nhả ra thì nảy lên kèm một nháy
// hiệu ứng vẽ sẵn (sprite sheet). Mỗi loại nút một kiểu, chọn trong `kind`. Hình và nhịp ở css/khung.css.
window.LinhCham=(()=>{
 const HOLD=90
 let held=null,since=0
 const kind=(button,cmd)=>{
  if(cmd==='tab27')return 'tui'
  if(/^(boss|fight|rise|test)$/.test(cmd))return 'tran'
  if(button.closest('footer'))return 'dock'
  if(cmd==='close'||cmd==='ack')return ''
  if(/^(bow|tab5$|gwish)/.test(cmd))return 'nhang'
  if(button.closest('.skHang2,.skGap,.rh,.resources'))return 'dock'
  return button.classList.contains('on')||button.closest('.luCard')?'chinh':'phu'
 }
 function press(e){
  const button=e.target.closest?.('button')
  if(!button||button.disabled||e.button>0)return
  held?.classList.remove('nhan');held=button;since=Date.now();button.classList.add('nhan')
 }
 // A quick tap still shows the button going down.
 function lift(){
  const button=held
  if(!button)return
  held=null
  setTimeout(()=>button.classList.remove('nhan'),Math.max(0,HOLD-(Date.now()-since)))
 }
 function nha(root,button,cmd,rect,still){
  if(still||!root.append||!rect?.width||!button.closest)return
  const type=kind(button,cmd)
  // The panel may have been drawn again, so the bounce goes to the button that is there now.
  const now=button.isConnected?button:[...root.querySelectorAll('article [data-r]')].find(b=>b.dataset.r===cmd)
  if(now){now.classList.remove('bung');void now.offsetWidth;now.classList.add('bung');setTimeout(()=>now.classList.remove('bung'),420)}
  if(!type)return
  const home=root.getBoundingClientRect(),node=document.createElement('i')
  node.className='cham cham-'+type;node.setAttribute('aria-hidden','true')
  const size={tui:190,tran:170,dock:92,nhang:120,chinh:Math.min(170,rect.width+30),phu:84}[type]
  Object.assign(node.style,{left:rect.left-home.left+rect.width/2+'px',top:rect.top-home.top+rect.height/2+'px',width:size+'px'})
  root.append(node);setTimeout(()=>node.remove(),700)
 }
 if(typeof addEventListener==='function'){
  addEventListener('pointerdown',press,{passive:true})
  for(const name of ['pointerup','pointercancel','blur'])addEventListener(name,lift,{passive:true})
 }
 return {nha,kind}
})()
