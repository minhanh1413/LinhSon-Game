// Người cúng ở Lư hương: đủ số người, tự tan hết, bấm dồn không giật khung, thiếu hình vẫn chạy.
globalThis.window=globalThis
load('js/nhan-vat.js')
load('js/cung-bai.js')
const check=(ok,why)=>{if(!ok)throw Error(why)}
const {cast,own,span,at,MAX}=CungBai
check(cast.length===MAX&&MAX===10,'mười người')
for(const [set,from,to] of [[own,0,31]])for(const v of cast){
 const list=set[v.kind]
 check(list?.every(([i,ms])=>i>=from&&i<=to&&ms>0),'khung '+v.kind)
 check(at(list,0)===list[0][0]&&at(list,span(list)+1)===list[list.length-1][0],'đầu cuối '+v.kind)
}
let drawn=0
const ctx={canvas:{},clearRect(){drawn=0},save(){},restore(){},translate(){},scale(){},beginPath(){},ellipse(x,y){check(x>0&&x<382&&y>0&&y<=202,'đứng ngoài khung')},fill(){},
 drawImage(img,x,y,w,h,...to){check(x>=0&&y>=0&&x+w<=img.w&&y+h<=img.h&&to.every(Number.isFinite),'cắt sai ô '+img.src);if(/hero|hv-/.test(img.src))drawn++}}
const size={'hero-vai':[2048,1024],'hv-':[2048,2048],'khoi':[2048,512],'motion-fx':[1024,512]}
window.LinhLoad={image:src=>{const [w,h]=size[Object.keys(size).find(k=>src.includes(k))];return {src,w,h,naturalWidth:w,naturalHeight:h}}}
for(const full of [false,true]){
 let still=false
 const slots={has:n=>full||n.startsWith('hv-'),url:n=>n}
 window.LinhSlots=slots
 const make=()=>cungBai({slots,rank:()=>2,still:()=>still})
 const peak=(folk,from,to)=>{let most=0;for(let t=from;t<to;t+=.02){folk.paint(ctx,382,218,t);most=Math.max(most,drawn)}return most}
 let folk=make()
 check(peak(folk,0,1)===1,'lúc rảnh chỉ có bản thân')
 folk.offer(1,1);check(peak(folk,1,4)===1,'một nén một người')
 folk.offer(3,4);check(peak(folk,4,9)===3,'ba nén ba người')
 folk.offer(300,20);check(peak(folk,20,25)===10,'nhiều nhất mười người')
 check(peak(folk,28,29)===1&&folk.crowd(28)===0,'phân thân phải tan hết')
 // Bấm dồn mười lần: vẫn mười người và không kéo dài mãi.
 folk=make();for(let i=0;i<10;i++)folk.offer(10,i*.1)
 check(peak(folk,1,2)===10&&folk.crowd(9)===0,'bấm dồn')
 still=true;folk.offer(10,30);check(peak(folk,30,33)===1,'giảm chuyển động')
}
print('cúng bái đạt')
