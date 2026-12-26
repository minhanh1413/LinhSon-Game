const acts=[
['vao','Liên đài giáng thế',1400],['cho','Chờ giao đấu',1600],['di','Bộ pháp',840],['danh','Điểm quạt',800],['khung','Trúng đòn',480],['tung','Tụng kinh',1600],['lien','Liên Hoa Phất',1280,520],['chau','Thập Bát Châu',1600,1550],['hoa','Chuyển pha',1600],['no','Nộ tướng',1200],['phat','Đại Phật Trấn Sơn',2400],['bai','Bại trận',1800,580]]
function scene(i,t,fx=true){
 const [name,,ms]=acts[i],k=Math.min(15,Math.floor(t*16/ms)),x=name==='di'?690-120*t/ms:name==='danh'?440:570,y=371,u=name==='danh'?305:208
 const layers=[],add=(id,f,c,b,w,anchor=440)=>layers.push([id,Math.min(15,Math.max(0,f|0)),Math.round(c-w/2),Math.round(b-anchor*w/512),w])
 if(fx){
 if(name==='vao')add('sen-den',k,x,y+16,342)
 if(name==='tung')add('tich',k,x,y,348)
 if(name==='hoa'||name==='no')add('phap-luan',name==='hoa'?k:12+k%4,x,y+4,372)
 if(name==='phat'){
 add('phat-anh',k,x+28,y-25,396)
 if(k<11)add('bao',t/1650*16,u,y,304,267)
 }}
 add('hero',name==='phat'&&k>=11?12:Math.floor(t/160)%8,u,y,178)
 add(name,k,x,y,314)
 if(fx){
 if(name==='danh')add('vet',k,x-90,y-100,190,256)
 if(name==='lien'){
 if(t<1280)add('quat-cung',k,x-94,y-113,238,256)
 let p=(t-640)/480
 if(p>=0&&p<1)add('lien-dan',16*p,470-262*p,y-110,148,256)
 if(p>=1&&t<1760)add('lien-trung',(t-1120)/40,u,y-100,258,256)
 }
 if(name==='chau'){
 for(let j=0;j<6;j++){let p=(t-800-j*120)/530;if(p>=0&&p<1)add('chau-dan',16*p,498-290*p,y-113+(j-2.5)*25*Math.sin(Math.PI*p),85,256)}
 if(t>=1330&&t<2930)add('chau-khoa',(t-1330)/100,u,y,222)
 }
 if(name==='phat')add('chuong',k,u,y,374)
 }
 return layers
}
