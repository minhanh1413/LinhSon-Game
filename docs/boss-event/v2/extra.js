const sets=[acts,[],[]],names=['Kim Thiền Lộc','Thụy Kiếm Nga','Thiết Sạn Mã']
for(let b of [1,2]){
 let a=b===1
 sets[b]=acts.map(([id,label,ms],i)=>[(a?'vao cho di danh khung ngu tinh lo hoa no het bai':'vao cho di danh khung nhiet xao hoa-lo hoa no dap bai').split(' ')[i],
 (a?['Xuất trận',,, 'Chém ngang',,'Ngủ gật','Nhất Kiếm Tỉnh Mộng','Phi lô',,,'Bão lông vũ']:['Dậm gót',,,'Tát xẻng',,'Tụ nhiệt','Bách Vị Phi Sạn','Hồng Lô Bạo Hỏa',,,'Nhất Sạn Bình Sơn'])[i]||label,i===2?960:ms,({6:640,7:1100,10:100,11:480})[i]||0])
}
function draw(b,i,t,fx=true){
 if(!b)return scene(i,t,fx)
 let [id,,ms]=sets[b][i],k=Math.min(15,Math.floor(t*16/ms)),a=b===1,x=i===2?690-120*t/ms:i===3?438:570,y=a?371:364,u=i===3?305:208,L=[]
 function add(n,f=k,c=x,h=y,w=314,o=440){if(f>=0&&f<16)L.push([n,f|0,Math.round(c-w/2),Math.round(h-o*w/512),w])}
 if(fx){
 if(!i)add(a?'long':'got',k,x,374,310)
 if(i===8||i===9)add(a?'gian':'lo',i===8?k:12+k%4,x,374,370)
 if(i===10&&k<11)add('bao',t/1650*16,u,374,282)
 }
 add('hero',i===10&&k>=11?12:Math.floor(t/160)%8,u,371,178)
 add(id)
 if(!fx)return L
 if(i===3)add('vet',k,x-95,266,208,256)
 if(i===5)add(a?'bong':'hoi',k,x-64,195,112,256)
 if(i===6){
 if(t<ms)add(a?'cung':'xuc',k,x-85,274,234,256)
 for(let j=0;j<(a?1:2);j++){
 let p=(t-640-j*160)/480
 add(a?'kiem':'rau',16*p,490-282*p,262-(a?0:80*Math.sin(Math.PI*p)),a?176:108,256)
 add('trung',(p-1)*12,u,265,208,256)
 }}
 if(i===7){
 let p=(t-800)/650
 add(a?'phi':'lua',16*p,485-277*p,a?342-153*Math.sin(Math.PI*p):374,a?103:200,a?256:440)
 add(a?'roi':'than',(t-1450)/78,u,374,260)
 }
 if(i===10){
 let p=(t-1650)/800
 if(a){add('song',16*p,494-286*p,260,234,256);add('bao-long',(t-1650)/53,u,372,322)}
 else{add('chan',k,x-104,371,355);add('chan-song',16*p,466-258*p,374,254)}
 }
 return L
}
