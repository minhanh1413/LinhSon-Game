// Bí tịch và công pháp. Chỉ là dữ liệu và phép tính, không đụng DOM hay trận đấu.
// Sáu bộ công pháp: tàn quyển dạy từng skill lẻ, quyển Cam dạy cả bộ và Chân ý. Hai bộ sách nghề giữ cách cũ (trang, tham ngộ, hợp nhất).
// Lưu ở s.sach, skill đang vận công ở b.phap của từng bộ. Luật và số: docs/Cong-phap-Bi-tich.md
// Khóa của bộ, skill, trang nằm trong save nên không đổi, chỉ thêm vào cuối.
const BiTich=(()=>{
 const ranks=['Trắng','Lục','Lam','Tím','Cam','Đỏ']
 const colors=['#8d8a7c','#368450','#326da0','#865497','#c07a1c','#a8322a']
 const SLOTS=[[2,0],[6,2],[6,2],[6,2],[6,2]] // số ô bị động, chủ động theo cảnh giới
 const CRAFT=[1,1,2,2,2]               // số ô nghề, dùng chung cho cả hai bộ
 const LEARN=[2,4,5,5,5]               // bậc cao nhất đọc được theo cảnh giới
 const TOP=5,HEART=4                   // số trọng của một skill, số skill cùng bộ để Chân ý chạy
 const MAIN=[25,50,100,150,220,300]    // phần cộng của một lối đánh ở cuối mỗi bậc tám cấp
 const SIDE=.5                         // lối không phải lối chính chỉ hưởng chừng này phần cộng
 // Phần cộng của lối chính cho mỗi thần thức còn trống, theo cảnh giới. hon là huyết kiếm, dành cho người đeo ít kiếm.
 const SPARE={tay:[.8,1,1.5,1.5,1.5],phu:[.4,.45,.45,.45,.45],khoi:[.7,.35,.3,.25,.25],hon:[.5,.6,.9,.42,.42]}
 const SCRAPS=15,PITY=50               // sách nghề: tàn trang cho một cuốn Trắng, lượt bảo đảm trọn cuốn
 const CAM=100,LUCK=.005               // tham ngộ công pháp: lượt chắc được quyển Cam, cơ hội mỗi lượt
 // Số tàn quyển để lên từng trọng, số quyển Cam để lên Đỏ, trọng cả tám skill để hợp thành quyển Cam, số tàn quyển thừa đổi một vé.
 const FEE=[1,1,2,3,4],RED=3,RIPE=3,SWAP=4
 const ODDS=[.52,.29,.15,.04]          // bậc của tàn quyển
 const FOCUS=.65                       // phần tàn quyển thuộc bộ đang chọn
 const EFFORT=[1,1.25,1.5,2,2.5,3]     // số lần luyện trang nghề nhân theo bậc
 // Bốn lối đánh tự lên cấp bằng cách dùng: 6 bậc × 8 cấp. Lối tay lưu ở s.sach.cap, ba lối kia ở s.sach.tang.
 const STEPS=8,CLIMB=[15,40,100,250,500,900] // số đòn tay cho một cấp, theo bậc của cấp sắp lên
 const PACE={tay:1,kiem:2,phu:.12,khoi:1.3}  // các lối ra đòn thưa hay dày hơn tay thì cần ít hay nhiều đòn hơn
 const LINES={tay:'Đòn tay',kiem:'Phi kiếm',phu:'Phù lục',khoi:'Khôi lỗi'}
 const GIFTS={10:1,20:2,30:3}          // ải thắng lần đầu tặng một cuốn bậc này, tự chọn bộ

 // rank: bậc tàn quyển. v: mức theo năm trọng. n: số phụ trong lời. bare: chỉ có tác dụng khi không đeo phi kiếm.
 const skill=(id,name,rank,v,text,more)=>({id,name,rank,v,text,...more})
 // Skill chủ động tự tung: gom {v}% sát thương lối của bộ rồi trút một lần. every: giây giữa hai lần, paper: phù mỗi lần, swords: số kiếm phải đeo.
 const cast=(id,name,every,v,text,more)=>({...skill(id,name,3,v,text+', gây thêm {v}% sát thương {l} vừa đánh',more),every,active:true})
 const sets=[
  {id:'than',name:'Phân Thần Ngự Kiếm Lục',short:'Phân Thần',phai:'Chính đạo',src:'kiem',color:'#3f7fa6',
   heart:'Cứ {c} giây, phi kiếm phân thần {d} giây: lượn liên tục giữa bầy, mỗi thanh thêm một kiếm ảnh gây {v}% sát thương',heartV:[80,120],lasts:8,rest:10,want:'Thần thức, nhiều phi kiếm',skills:[
   skill('khai-thuc','Khai Thức',0,[1,2,3,5,8],'Thêm {v} thần thức'),
   skill('hoi-kiem','Hồi Kiếm',0,[10,15,20,25,30],'Kiếm hạ địch thì bật ngay sang con kế, nhát đó mạnh hơn {v}%'),
   skill('phan-quang','Phân Quang',1,[25,32,40,48,56],'Nhát thứ ba của mỗi kiếm tách một kiếm ảnh, chém con bên cạnh bằng {v}% nhát đó. Chỉ còn một địch thì chém nó, còn một nửa'),
   skill('kiem-mang','Kiếm Mang',1,[12,16,20,25,30],'Chém cùng một địch 5 nhát thì phá {v}% giáp trong 4 giây'),
   skill('kiem-thuan','Kiếm Thuẫn',2,[8,10,12,14,16],'Đeo từ 3 kiếm: kiếm bay quanh người, giảm {v}% sát thương nhận vào'),
   skill('duong-kiem','Dưỡng Kiếm',2,[40,50,60,70,80],'Mỗi kiếm cứ nhát thứ tư là một nhát nặng, mạnh hơn {v}%'),
   cast('hop-kiem','Hợp Kiếm',6,[20,26,32,40,50],'Đeo từ 3 kiếm: vạn kiếm hợp một chém xuống',{swords:3}),
   cast('kiem-tran','Kiếm Trận',9,[25,32,40,50,65],'Đeo từ 4 kiếm: kiếm trận vây cả bầy',{swords:4})]},
  {id:'hon',name:'Thôn Hồn Huyết Kiếm Kinh',short:'Thôn Hồn',phai:'Ma đạo',src:'kiem',color:'#8e2a26',
   heart:'Mọi phi kiếm nhập thành một huyết kiếm. Đủ 20, 50, 100 hồn thì kiếm lớn thêm một nấc, mạnh tới {v}%',heartV:[45,70],want:'Một kiếm thật tốt, thần thức để trống',skills:[
   skill('thu-hon','Thu Hồn',0,[1,1.3,1.6,2,2.5],'Địch chết nhả hồn, hồn bay về hồi {v}% khí huyết'),
   skill('huyet-te','Huyết Tế',0,[15,20,25,30,40],'Càng mất máu đánh càng đau, tối đa thêm {v}% sát thương phi kiếm'),
   skill('khat-huyet','Khát Huyết',1,[20,25,30,40,50],'Vừa hạ địch thì phi kiếm ra đòn nhanh hơn {v}% trong 2 giây'),
   skill('doat-phach','Đoạt Phách',1,[8,10,12,15,18],'Yêu thường còn dưới {v}% máu bị chém chết ngay'),
   skill('oan-linh','Oán Linh',2,[12,15,18,22,28],'Mỗi 10 hồn nuôi một oán linh, cứ 4 giây lao ra cắn {v}% Pháp lực'),
   skill('bat-diet','Huyết Bất Diệt',2,[15,20,25,30,40],'Cạn máu thì đốt hết hồn để đứng dậy với {v}% khí huyết, thêm 0,3% mỗi hồn. Một lần mỗi trận, trên đường là mỗi phút'),
   cast('huyet-nguyet','Huyết Nguyệt Trảm',6,[20,26,32,40,50],'Đốt một phần tư số hồn, trăng máu quét ngang màn'),
   cast('van-hon','Vạn Hồn Phiên',9,[25,32,40,50,65],'Mở phiên, hồn bu vào cả bầy')]},
  {id:'hoa',name:'Lạc Anh Mê Tâm Quyết',short:'Lạc Anh',phai:'Mị đạo',src:'tay',color:'#b9627c',
   heart:'Đòn tay hóa cánh hoa bám vào địch. Đủ 5 cánh thì hoa nở mạnh thêm {v}%, địch bị mê đánh đồng bọn 3 giây. Boss thì đòn kế tiếp yếu đi 30%',heartV:[45,70],want:'Đánh tay không, tốc đánh, càng đông địch càng lợi',skills:[
   skill('hoa-an','Hoa Ấn',0,[20,25,30,40,50],'Đòn tay có {v}% cơ hội gieo một cánh hoa. Đủ 5 cánh thì nở, trả lại 35% sát thương các đòn đã gieo'),
   skill('huong-me','Hương Mê',0,[.5,.7,.9,1.1,1.4],'Địch dính hoa thì ra đòn chậm trong {v} giây'),
   skill('truyen-huong','Truyền Hương',1,[50,60,70,85,100],'Địch chết thì hoa bay sang con bên cạnh, giữ {v}% sức'),
   skill('hoa-duong','Hoa Dưỡng',1,[.3,.4,.5,.6,.8],'Hoa nở thì hồi {v}% khí huyết'),
   skill('kinh-hoa','Kính Hoa',2,[20,18,16,15,14],'Cứ {v} giây để lại một hoa ảnh nhận thay một đòn'),
   skill('dong-tam','Đồng Tâm',2,[10,13,16,20,25],'Địch đang mê chịu thêm {v}% sát thương từ mọi nguồn'),
   cast('lac-anh-vu','Lạc Anh Vũ',7,[20,26,32,40,50],'Mưa hoa cả màn, mỗi con dính 3 cánh'),
   cast('hoa-khai','Nhất Niệm Hoa Khai',10,[25,32,40,50,65],'Mọi cánh hoa nở cùng lúc'),
   skill('khong-thu','Không Thủ',1,[6,9,12,15,18],'Không đeo phi kiếm: đòn tay ra nhanh hơn {v}%',{bare:true}),
   skill('vo-kiem','Vô Kiếm Tâm',2,[12,16,20,25,30],'Không đeo phi kiếm: đòn tay và hoa gây thêm {v}% sát thương',{bare:true}),
   skill('van-hoa','Vạn Hoa Quy Tâm',2,[20,28,36,45,60],'Không đeo phi kiếm: mỗi lần gieo có {v}% cơ hội dính thêm một cánh',{bare:true})]},
  {id:'huyen',name:'Huyền Nguyên Hóa Linh Kinh',short:'Huyền Nguyên',phai:'Khí tu',src:'tay',color:'#2f7d74',
   heart:'Tia để lại linh áp trên địch, đủ 10 lớp thì nổ, trả lại {v}% sát thương đã tích cho cả quanh đó. Không đeo phi kiếm thì tích nhanh gấp đôi',heartV:[45,70],want:'Pháp lực, để trống thần thức',skills:[
   skill('ngung-nguyen','Ngưng Nguyên',0,[15,20,25,32,40],'Đơn tia, Liên tia dội thêm một tia nhỏ bằng {v}% sát thương'),
   skill('huyen-chuong','Huyền Chưởng',0,[10,14,18,24,30],'Phân tia, Xuyên tia trúng thêm một địch và mạnh hơn {v}%'),
   skill('tu-quang','Tụ Quang',1,[30,38,46,58,70],'Niệm tụ xuyên tới con đứng sau bằng {v}% sát thương. Chỉ có một địch thì dội lại nó, còn một nửa'),
   skill('linh-thuan','Linh Thuẫn',1,[10,13,16,20,25],'Mỗi lần Niệm tụ có khiên khí 1,5 giây, giảm {v}% sát thương nhận vào'),
   skill('tinh-nguyen','Tinh Nguyên',2,[12,16,20,25,30],'Đòn tay bỏ qua {v}% phòng ngự'),
   skill('hoi-nguyen','Hồi Nguyên',2,[.4,.5,.6,.8,1],'Xong ba nhịp đòn tay thì skill chủ động hồi nhanh thêm {v} giây'),
   cast('pha-nguyen','Phá Nguyên Linh Chưởng',6,[20,26,32,40,50],'Đẩy ra chưởng ấn lớn'),
   cast('linh-bao','Huyền Nguyên Linh Bạo',9,[25,32,40,50,65],'Nén linh lực cho nổ giữa bầy'),
   skill('doan-kiem','Đoạn Kiếm Minh Tâm',1,[12,16,21,27,34],'Không đeo phi kiếm: đòn tay gây thêm {v}% sát thương',{bare:true})]},
  {id:'phu',name:'Huyền Hỏa Phù Kinh',short:'Phù Kinh',phai:'Phù đạo',src:'phu',color:'#b5522a',
   heart:'Phù nổ để lại hỏa ấn dưới đất. Phù sau rơi trúng thì hỏa ấn nổ dây chuyền, thêm {v}% sát thương',heartV:[34,58],want:'Phù, giấy, chu sa',skills:[
   skill('luu-hoa','Lưu Hỏa',0,[8,12,16,22,30],'Phù để lại lửa, đốt thêm {v}% đòn nổ trong 3 giây'),
   skill('linh-van','Linh Văn',0,[5,8,12,18,25],'Phù nổ mạnh hơn {v}%, trúng thêm {n} địch',{n:[1,1,2,2,3]}),
   skill('tiet-phu','Tiết Phù',1,[15,20,25,32,40],'Mỗi lá tung ra có {v}% cơ hội không mất phù'),
   skill('tran-phu','Trấn Phù',1,[.5,.6,.7,1,1.3],'Địch trúng phù bị chậm {v} giây'),
   skill('song-phu','Song Phù',2,[40,50,60,75,90],'Lá thứ ba nổ thêm một lần bằng {v}% sát thương'),
   skill('dan-hoa','Dẫn Hỏa',2,[1,1,2,2,3],'Địch đang cháy mà chết thì lửa lan sang {v} con khác'),
   cast('lien-bao','Huyền Hỏa Liên Bạo',6,[20,26,32,40,50],'Đốt 2 lá phù, lửa nổ liên hoàn',{paper:2}),
   cast('phong-an','Huyền Phù Phong Ấn',10,[18,23,29,38,50],'Đốt 1 lá phù, xiềng cả bầy 2 giây, boss 1 giây',{paper:1,hold:[2,1]})]},
  {id:'moc',name:'Mộc Cơ Linh Kinh',short:'Mộc Cơ',phai:'Cơ quan',src:'khoi',color:'#7d5a33',
   heart:'Giật tơ linh lực: mỗi 1,2 giây một khôi lỗi được nối tơ, đòn kế tiếp mạnh thêm {v}%',heartV:[60,90],want:'Đội khôi lỗi đông và khỏe',skills:[
   skill('dan-ti','Dẫn Ti',0,[10,14,18,24,30],'Khôi lỗi đứng đầu đội gây thêm {v}% sát thương'),
   skill('co-giap','Cơ Giáp',0,[3,4,5,7,9],'Khôi lỗi ra trận: chủ nhân thêm {v}% khí huyết'),
   skill('tu-co','Tu Cơ',1,[12,16,20,26,32],'Khôi lỗi mất máu ít hơn {v}%, gãy thì lắp lại nhanh hơn {v}%'),
   skill('dong-co','Đồng Cơ',1,[20,26,32,40,50],'Hai khôi lỗi đánh cùng mục tiêu thì cứ đòn thứ ba nối thêm {v}% đòn đó'),
   skill('co-bao','Cơ Bạo',2,[150,190,230,290,360],'Khôi lỗi gãy thì nổ vào bầy, gây {v}% Pháp lực'),
   skill('phan-niem','Phân Niệm',2,[60,75,90,110,140],'Cứ 6 giây một khôi lỗi đang nghỉ lao ra đánh, gây {v}% Pháp lực'),
   cast('van-ti','Vạn Ti Khiên',10,[15,19,24,30,38],'Tơ trói cả bầy 2 giây, boss nửa giây',{hold:[2,.5]}),
   cast('hop-kich','Cơ Quan Hợp Kích',8,[20,26,32,40,50],'Cả đội khôi lỗi dồn chung một đòn')]}
 ]
 sets.forEach((b,row)=>b.skills.forEach((k,i)=>Object.assign(k,{set:b.id,src:b.src,extra:i>7,icon:i>7?48+['khong-thu','vo-kiem','van-hoa','doan-kiem'].indexOf(k.id):row*8+i})))
 const skills=sets.flatMap(b=>b.skills),kids=Object.fromEntries(skills.map(k=>[k.id,k]))
 const set=id=>sets.find(b=>b.id===id)

 // ---- Sách nghề
 // from: bậc đầu tiên có trang. v: mức theo sáu bậc, tính bằng %. ev, need, todo: việc phải làm để lĩnh ngộ.
 const page=(id,name,from,v,text,ev,need,todo)=>({id,name,from,v,text,ev,need,todo})
 const books=[
  {id:'dan',craft:true,cover:4,name:'Thanh Lô Đan Kinh',tab:'Đan đạo',pages:[
   page('on-lo','Ôn Lô',0,[5,8,11,14,17,20],'Luyện đan nhanh hơn {v}%','dan',3,'Luyện đan (mẻ)'),
   page('ngung-duoc','Ngưng Dược',1,[0,6,10,15,20,30],'Luyện đan tốn ít linh thạch hơn {v}%','dan',4,'Luyện đan (mẻ)'),
   page('ket-dan','Kết Đan Thuật',2,[0,0,4,7,11,15],'Đan tu vi có thêm {v}% cơ hội ra 2 viên','dan',6,'Luyện đan (mẻ)'),
   page('tinh-luyen','Tinh Luyện',3,[0,0,0,10,15,20],'Đan tu vi có {v}% cơ hội trả lại nửa số thảo 10 năm','dan',8,'Luyện đan (mẻ)'),
   page('duong-duoc','Dưỡng Dược',4,[0,0,0,0,15,25],'Cây gieo lớn nhanh hơn {v}%. Hái cây dưới 500 năm có {v}% được thêm một cây','gat',3,'Thu hái cây từ 50 năm')]},
  {id:'luyen',craft:true,cover:6,name:'Huyền Khí Luyện Bảo Chân Giải',tab:'Luyện khí',pages:[
   page('luyen-khoang','Luyện Khoáng',0,[8,12,16,20,25,30],'Rèn kiếm có {v}% cơ hội trả lại nửa số khoáng','ren',3,'Rèn kiếm'),
   page('tinh-khi','Tinh Khí',1,[0,4,8,12,16,20],'Kiếm mới rèn có các dòng mạnh hơn {v}%, không vượt mức tối đa','ren',4,'Rèn kiếm'),
   page('giai-khi','Giải Khí',2,[0,0,15,25,35,50],'Phân giải kiếm được thêm {v}% khoáng','giai',5,'Phân giải kiếm'),
   page('bao-khi','Bảo Khí',3,[0,0,0,10,15,20],'Pháp bảo và bản mệnh gây thêm {v}% sát thương','ren',6,'Rèn kiếm'),
   page('uan-bao','Uẩn Bảo',4,[0,0,0,0,15,25],'Bản mệnh tích linh tính nhanh hơn {v}%','boss',2,'Thắng boss Vấn Đạo')]}
 ]
 const book=id=>books.find(b=>b.id===id)
 const pages=books.flatMap(b=>b.pages.map(p=>Object.assign(p,{book:b.id})))
 const byId=Object.fromEntries(pages.map(p=>[p.id,p]))
 const heard={}
 for(const p of pages)(heard[p.ev]??=[]).push(p)

 const realm=s=>Math.max(+!!s.up,s.coreRealm||0)
 const whole=v=>Number.isSafeInteger(v)&&v>=0
 const perBook=make=>Object.fromEntries(books.map(b=>[b.id,make()]))
 // Công pháp. sk: trọng của từng skill. bo: 1 khi có quyển Cam, 2 khi có quyển Đỏ. tq: tàn quyển chưa đọc. qc: quyển Cam chưa đọc.
 // cap, tang: cấp bốn lối đánh. qua: các cuốn tặng chờ chọn bộ. chon: bộ hoặc sách nghề đang chọn trên kệ.
 // Nghề. cuon: số bản theo bậc. doc: bậc cao nhất từng có + 1. tan: tàn trang lẻ. hoc: bậc đã lĩnh ngộ + 1. tien: số lần đã luyện.
 const fresh=()=>({sk:{},bo:{},tq:{},qc:{},cap:1,tang:{},cuon:perBook(()=>[0,0,0,0,0,0]),doc:perBook(()=>0),tan:perBook(()=>0),hoc:{},tien:{},qua:[],nghe:[],ve:0,chon:'huyen'})
 const table=(o,ok)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(ok)
 const MOST=48
 const crafts=d=>Array.isArray(d.qua)&&d.qua.every(v=>whole(v)&&v<6)&&whole(d.ve)&&
  (d.nghe==null||Array.isArray(d.nghe)&&d.nghe.length<=2&&new Set(d.nghe).size===d.nghe.length&&d.nghe.every(id=>byId[id]&&d.hoc[id]>0))
 // Khóa của bản trước 26/12/2026: bảy dòng sách, 41 trang. Chỉ dùng để đọc và đổi save cũ.
 const OLD=['kiem','tay','phu','than','khoi'],oldBook=k=>book(k)||OLD.includes(k)
 const legacy=d=>!!d&&typeof d==='object'&&!d.sk&&!!d.cuon
 const validOld=d=>table(d.cuon,([k,a])=>oldBook(k)&&Array.isArray(a)&&a.length===6&&a.every(whole))&&
  table(d.doc,([k,v])=>oldBook(k)&&whole(v)&&v<=6)&&table(d.tan,([k,v])=>oldBook(k)&&whole(v)&&v<SCRAPS)&&
  table(d.hoc,([k,v])=>/^[a-z-]+$/.test(k)&&whole(v)&&v<=6)&&table(d.tien,([k,v])=>/^[a-z-]+$/.test(k)&&whole(v))&&
  (d.cap==null||whole(d.cap)&&d.cap<=MOST)&&crafts(d)
 const valid=d=>legacy(d)?validOld(d):!!d&&typeof d==='object'&&
  (d.hon==null||whole(d.hon)&&d.hon<=100)&&table(d.sk,([k,v])=>kids[k]&&whole(v)&&v>=1&&v<=TOP)&&table(d.bo,([k,v])=>set(k)&&(v===1||v===2))&&
  table(d.tq,([k,v])=>kids[k]&&whole(v))&&table(d.qc,([k,v])=>set(k)&&whole(v))&&
  whole(d.cap)&&d.cap>=1&&d.cap<=MOST&&table(d.tang,([k,v])=>k!=='tay'&&LINES[k]&&whole(v)&&v>=1&&v<=MOST)&&
  table(d.cuon,([k,a])=>book(k)&&Array.isArray(a)&&a.length===6&&a.every(whole))&&
  table(d.doc,([k,v])=>book(k)&&whole(v)&&v<=6)&&table(d.tan,([k,v])=>book(k)&&whole(v)&&v<SCRAPS)&&
  table(d.hoc,([k,v])=>byId[k]&&whole(v)&&v<=6)&&table(d.tien,([k,v])=>(byId[k]||LINES[k])&&whole(v))&&crafts(d)&&!!(set(d.chon)||book(d.chon))
 const bare=()=>({bi:[],chu:[],tam:''})
 const validWorn=(s,w)=>!!w&&[w.bi,w.chu].every((a,i)=>Array.isArray(a)&&a.length<=[6,2][i]&&new Set(a).size===a.length&&a.every(id=>kids[id]&&!!kids[id].active===!!i&&s.sach.sk[id]>0))&&
  (w.tam===''||s.sach.bo[w.tam]>0)

 // Bốn công pháp thời đầu. Trung bình một vé được 2,25 mảnh, 30 mảnh là một bộ.
 const refund=s=>{
  const old=(a,f)=>(Array.isArray(a)?a:[]).slice(0,f?6:undefined)
  const parts=old(s.parts,1).slice(0,4).reduce((n,v)=>n+(whole(v)?v:0),0)
  const sets=new Set(old(s.owned).filter(i=>i<4)).size
  return Math.ceil((parts+30*sets)/2.25)
 }
 // Sách bản trước đổi sang bộ mới: dòng cũ thành bộ, trang thành skill, trang chính thành cấp của lối đánh.
 // Từng có sách Cam thì nhận quyển Cam, Đỏ thì quyển Đỏ. Bản dư thành tàn quyển cùng bậc, trang không còn chỗ thành vé.
 const MOVED={kiem:'than',than:'than',tay:'huyen',phu:'phu',khoi:'moc'}
 const PAGES={'hoi-kiem':1,'kiem-mang':0,'phan-quang':2,'ho-kiem':['kiem-thuan',3],'khai-thuc':0,'ngung-nguyen':1,'huyen-chuong':1,'tu-quang':2,'tinh-nguyen':3,
  'linh-van':1,'luu-hoa':2,'tran-phu':2,'tinh-phu':['tiet-phu',3],'phan-niem':2,'co-giap':1,'tu-co':2,'hop-kiem':4,'kiem-tran':5,'pha-nguyen':4,'linh-bao':5,'lien-bao':4,'phong-an':5}
 const LOST=['ngung-than','minh-tam','tinh-than','luyen-co','ngu-co']
 function convert(s){
  const o=s.sach,n=Object.assign(fresh(),{qua:[...o.qua],nghe:o.nghe||[],ve:o.ve,hoc:{},tien:{}})
  if(o.hoan)n.hoan=o.hoan
  for(const b of books){n.cuon[b.id]=o.cuon[b.id]||n.cuon[b.id];n.doc[b.id]=o.doc[b.id]||0;n.tan[b.id]=o.tan[b.id]||0}
  for(const id in byId){if(o.hoc[id])n.hoc[id]=o.hoc[id];if(o.tien[id])n.tien[id]=o.tien[id]}
  let ve=0
  n.cap=Math.max(1,o.cap&&Math.ceil(o.cap/STEPS)===o.hoc['dan-linh']?o.cap:(o.hoc['dan-linh']||0)*STEPS)
  for(const [k,id] of [['kiem','ngung-kiem'],['phu','dan-phu'],['khoi','dan-co']])if(o.hoc[id])n.tang[k]=o.hoc[id]*STEPS
  for(const [id,v] of Object.entries(PAGES))if(o.hoc[id]){const [to,from]=Array.isArray(v)?v:[id,v];n.sk[to]=Math.max(n.sk[to]||0,Math.min(TOP,o.hoc[id]-from))}
  for(const id of LOST)ve+=2*(o.hoc[id]||0)
  for(const k of OLD){
   const to=MOVED[k],doc=o.doc[k]||0
   if(doc>=5)n.bo[to]=Math.max(n.bo[to]||0,doc-4)
   ve+=Math.floor((o.tan[k]||0)/2.25)
   const list=[...o.cuon[k]||[]]
   if(doc)list[doc-1]=Math.max(0,list[doc-1]-1)
   list.forEach((c,r)=>{
    if(r>3){n.qc[to]=(n.qc[to]||0)+c*(r>4?2:1);return}
    const pick=set(to).skills.filter(v=>v.rank===r)
    for(let i=0;i<c;i++){const id=pick[i%pick.length].id;n.tq[id]=(n.tq[id]||0)+1}
   })
  }
  for(const id in n.qc)if(!n.qc[id])delete n.qc[id]
  for(const id in n.bo)for(const k of set(id).skills)n.sk[k.id]=Math.max(n.sk[k.id]||0,n.bo[id]>1?TOP:3)
  n.chon=set(MOVED[o.chon])?MOVED[o.chon]:book(o.chon)?o.chon:'huyen'
  if(ve)s.tickets+=ve
  // Người đã qua Trúc Cơ mà chưa có quyển nào thì nhận quyển Cam đầu tiên, tự chọn bộ.
  if(realm(s)&&(s.quest?.id??99)>6&&!Object.keys(n.bo).length&&!Object.keys(n.qc).length)n.qua.unshift(4)
  n.doi=1
  s.sach=n
  for(const b of s.sets){
   if(!b.trang&&b.phap)continue
   const old=Array.isArray(b.trang)?b.trang:[],w=b.phap=bare()
   // Đeo lại những skill tương ứng trước, còn ô trống thì lấy thêm của bộ mạnh nhất.
   const owned=old.map(id=>({'ngung-kiem':'than','dan-linh':'huyen','dan-phu':'phu','dan-co':'moc'}[id])).filter(id=>n.bo[id])
   w.tam=owned[0]||Object.keys(n.bo)[0]||''
   const want=[...(w.tam?set(w.tam).skills.filter(k=>!k.extra).map(k=>k.id):[]),...old.map(id=>Array.isArray(PAGES[id])?PAGES[id][0]:id),...Object.keys(n.sk)]
   for(const id of want)if(kids[id]&&n.sk[id]&&!worn(b,id))wear(s,b,id)
  }
 }
 // Ai cũng có sẵn Ngưng Nguyên từ Luyện Khí tầng 1.
 function starter(s){
  if(Object.keys(s.sach.sk).length||Object.keys(s.sach.tq).length)return
  s.sach.sk['ngung-nguyen']=1
  for(const b of s.sets)if(!b.phap.bi.length)b.phap.bi=['ngung-nguyen']
 }
 function attach(s){
  if(s.sach==null){
   s.sach=fresh()
   const back=refund(s)
   if(back){s.tickets+=back;s.sach.hoan=back}
   for(const [n,r] of Object.entries(GIFTS))if((s.rewardClaimed||0)>=+n)s.sach.qua.push(r)
  }else if(legacy(s.sach)&&validOld(s.sach))convert(s)
  if(!legacy(s.sach)&&valid(s.sach))for(const b of books){s.sach.cuon[b.id]??=[0,0,0,0,0,0];s.sach.doc[b.id]??=0;s.sach.tan[b.id]??=0}
  s.sach.nghe??=[]
  delete s.owned;delete s.parts;delete s.targets
  for(const b of s.sets){delete b.skills;delete b.trang;b.phap??=bare()}
  if(valid(s.sach))starter(s)
 }

 // ---- Skill
 const level=(s,id)=>s.sach.sk[id]||0
 const slots=(s,active)=>SLOTS[realm(s)][+!!active]
 const worn=(b,id)=>!!b.phap&&(b.phap.bi.includes(id)||b.phap.chu.includes(id))
 const readable=(s,id)=>kids[id].rank<=LEARN[realm(s)]
 const fee=(s,id)=>FEE[level(s,id)]||0
 const canRead=(s,id)=>!!kids[id]&&level(s,id)<TOP&&readable(s,id)&&s.sach.tq[id]>=fee(s,id)
 // Đọc tàn quyển: học skill, hoặc lên một trọng. Trả về trọng mới, 0 khi không đọc được.
 function read(s,id){
  const d=s.sach
  if(!canRead(s,id))return 0
  if(!(d.tq[id]-=fee(s,id)))delete d.tq[id]
  return d.sk[id]=level(s,id)+1
 }
 const teach=(s,id,floor)=>{for(const k of set(id).skills)s.sach.sk[k.id]=Math.max(level(s,k.id),floor)}
 // Đọc quyển Cam: 1 là Cam, 2 là Đỏ, 3 là dư nên đổi ra vé, 0 khi chưa đọc được.
 const OVER=10
 const bookOpen=(s,id)=>s.sach.qc[id]>=(s.sach.bo[id]===1?RED:1)&&realm(s)>=(s.sach.bo[id]===1?2:1)
 function readBook(s,id){
  const d=s.sach,has=d.bo[id]||0
  if(!bookOpen(s,id))return 0
  if(!(d.qc[id]-=has===1?RED:1))delete d.qc[id]
  if(has>1){s.tickets+=OVER;return 3}
  d.bo[id]=has+1;teach(s,id,has?TOP:3)
  return has+1
 }
 // Cả 8 skill của một bộ tới trọng RIPE thì hợp thành quyển Cam, không mất gì.
 const gathered=(s,id)=>set(id).skills.filter(k=>!k.extra&&level(s,k.id)).length
 const ripe=(s,id)=>set(id).skills.filter(k=>!k.extra&&level(s,k.id)>=RIPE).length
 const canBind=(s,id)=>!s.sach.bo[id]&&realm(s)>0&&ripe(s,id)===8
 function bind(s,id){
  if(!canBind(s,id))return false
  s.sach.bo[id]=1;teach(s,id,3)
  return true
 }
 // Tàn quyển của skill đã đủ trọng: SWAP cuốn đổi một vé.
 const surplus=s=>Object.entries(s.sach.tq).filter(([id])=>level(s,id)>=TOP).reduce((n,[,v])=>n+v,0)
 function trade(s){
  const ve=Math.floor(surplus(s)/SWAP)
  let left=ve*SWAP
  for(const id of Object.keys(s.sach.tq))if(left&&level(s,id)>=TOP){const n=Math.min(left,s.sach.tq[id]);left-=n;if(!(s.sach.tq[id]-=n))delete s.sach.tq[id]}
  s.tickets+=ve
  return ve
 }
 function wear(s,b,id){
  const k=kids[id]
  if(!k)return craftWear(s,id)
  const key=k.active?'chu':'bi',a=b.phap[key]
  if(a.includes(id)){b.phap[key]=a.filter(v=>v!==id);return true}
  if(!level(s,id)||a.length>=slots(s,k.active))return false
  b.phap[key]=a.concat(id)
  // Quyển đầu tiên tự thành quyển chủ tu.
  if(!b.phap.tam&&s.sach.bo[k.set])b.phap.tam=k.set
  return true
 }
 // Lắp cả bộ: sáu bị động và hai chủ động. Không đeo kiếm thì skill tay không thay cho skill phụ của bộ.
 function wearSet(s,b,id){
  if(!set(id)||!gathered(s,id))return false
  const own=set(id).skills.filter(k=>level(s,k.id)),free=!b.ids.length
  const bi=own.filter(k=>!k.active&&(free||!k.bare)).sort((x,y)=>free?(y.bare||0)-(x.bare||0):0),keep=b.phap.bi.filter(v=>kids[v].set!==id),fight=b.phap.chu.filter(v=>kids[v].set!==id)
  b.phap={bi:[...bi.map(k=>k.id),...keep].slice(0,slots(s)),chu:[...own.filter(k=>k.active).map(k=>k.id),...fight].slice(0,slots(s,true)),tam:s.sach.bo[id]?id:b.phap.tam}
  return true
 }
 const count4=(b,id)=>b.phap?[...b.phap.bi,...b.phap.chu].filter(v=>kids[v].set===id).length:0
 // Chân ý đang chạy: {id, lv} hoặc null.
 const heart=(s,b)=>{const id=b?.phap?.tam;return id&&s.sach.bo[id]&&count4(b,id)>=HEART?{id,lv:s.sach.bo[id],v:set(id).heartV[s.sach.bo[id]-1]}:null}
 function follow(s,b,id){if(!s.sach.bo[id])return false;b.phap.tam=id;return true}

 // ---- Cấp của bốn lối đánh
 const line=(s,k)=>k==='tay'?s.sach.cap:s.sach.tang[k]||1
 const force=c=>{
  if(!c)return 0
  const r=Math.ceil(c/STEPS)-1,low=r?MAIN[r-1]:0
  return low+(MAIN[r]-low)*(c-r*STEPS)/STEPS
 }
 // Cấp kế của một lối: cần bao nhiêu đòn, đã có bao nhiêu. shut là bậc phải đột phá mới lên được.
 function climb(s,k='tay'){
  const c=line(s,k),r=Math.floor(c/STEPS)
  if(c>=MOST)return null
  const need=Math.max(1,Math.round(CLIMB[r]*PACE[k]))
  return {to:c+1,rank:r,need,have:Math.min(need,s.sach.tien[k]||0),shut:r>LEARN[realm(s)]?r:null}
 }
 // Trả về cấp mới khi vừa lên.
 function rise(s,n=1,k='tay'){
  const v=climb(s,k)
  if(!v||v.shut!=null)return 0
  if(v.have+n<v.need){s.sach.tien[k]=v.have+n;return 0}
  delete s.sach.tien[k]
  if(k==='tay')s.sach.cap=v.to;else s.sach.tang[k]=v.to
  return v.to
 }

 const rankOf=(s,id)=>(s.sach.hoc[id]||0)-1
 // Bậc đọc được lúc này của một sách nghề, -1 khi chưa có sách.
 const reach=(s,id)=>Math.min(s.sach.doc[id]-1,LEARN[realm(s)])
 // Việc còn phải làm cho một trang, hoặc null khi đã học tới bậc đọc được.
 function task(s,p){
  const r=reach(s,p.book),known=rankOf(s,p.id)
  if(r<p.from||known>=r)return null
  const need=Math.max(1,Math.ceil(p.need*EFFORT[r]*(known>=0?.5:1))),have=Math.min(need,s.sach.tien[p.id]||0)
  return {rank:r,need,have,ready:have>=need}
 }
 const waiting=s=>pages.filter(p=>task(s,p)?.ready)
 // Đếm một việc vừa làm. Trả về các trang vừa đủ điều kiện.
 function count(s,ev,n=1){
  let done=null
  if(ev in PACE&&ev!=='tay')rise(s,n,ev)
  for(const p of heard[ev]||[]){
   const v=task(s,p)
   if(!v||v.ready)continue
   s.sach.tien[p.id]=v.have+n
   if(v.have+n>=v.need)(done??=[]).push(p)
  }
  return done
 }
 function learn(s,id){
  const p=byId[id],v=p&&task(s,p)
  if(!v?.ready)return false
  s.sach.hoc[id]=v.rank+1;delete s.sach.tien[id]
  return true
 }
 // Trang đang chờ lĩnh ngộ thì sách lên bậc vẫn lĩnh ngộ được ngay, không phải luyện bù.
 function gain(s,id,r){
  const done=book(id).pages.filter(p=>task(s,p)?.ready)
  s.sach.cuon[id][r]++
  s.sach.doc[id]=Math.max(s.sach.doc[id],r+1)
  for(const p of done)s.sach.tien[p.id]=task(s,p).need
 }
 function scraps(s,id,n){
  const sum=s.sach.tan[id]+n,made=Math.floor(sum/SCRAPS)
  s.sach.tan[id]=sum%SCRAPS
  for(let i=0;i<made;i++)gain(s,id,0)
  return made
 }
 // Một cuốn tặng bậc r của một bộ: tới Tím là tàn quyển, ưu tiên skill chưa có, từ Cam là cả quyển.
 function give(s,id,r,random=Math.random){
  if(book(id)){gain(s,id,r);return {book:id,rank:r}}
  if(r>3){s.sach.qc[id]=(s.sach.qc[id]||0)+1;return {set:id,rank:4}}
  const all=set(id).skills.filter(k=>k.rank===r),fresh=all.filter(k=>!level(s,k.id)&&!s.sach.tq[k.id]),list=fresh.length?fresh:all
  const k=list[Math.floor(random()*list.length)]
  s.sach.tq[k.id]=(s.sach.tq[k.id]||0)+1
  return {skill:k.id,rank:r}
 }
 // Một vé tham ngộ. Chọn bộ công pháp: ra tàn quyển, hiếm thì quyển Cam của đúng bộ đang chọn. Chọn sách nghề: tàn trang hoặc trọn cuốn Trắng.
 function draw(s,id,random){
  if(!book(id)&&!set(id)||s.tickets<1)return null
  s.tickets--;s.sach.ve++
  s.pity[0]++
  const lucky=s.root?.kind===2
  if(set(id)){
   if(s.pity[0]>=CAM||random()<LUCK){s.pity[0]=0;return {got:[give(s,id,4)]}}
   const one=()=>{
    let f=random(),r=0
    while(r<3&&f>=ODDS[r])f-=ODDS[r++]
    const from=random()<FOCUS?set(id):sets[Math.floor(random()*sets.length)],list=from.skills.filter(k=>k.rank===r),k=list[Math.floor(random()*list.length)]
    s.sach.tq[k.id]=(s.sach.tq[k.id]||0)+1
    return {skill:k.id,rank:r}
   }
   const got=[one()]
   if(lucky&&random()<.3)got.push(one())
   return {got}
  }
  if(s.pity[0]>=PITY||random()<.01){s.pity[0]=0;gain(s,id,0);return {whole:1,books:1,scraps:0}}
  const f=random()
  let n=f<.6?1:f<.85?3:f<.97?5:10
  if(lucky)n+=Math.floor(n*.3+random())
  return {whole:0,books:scraps(s,id,n),scraps:n}
 }
 function fuse(s,id,r){
  const a=s.sach.cuon[id]
  if(!a||!(r>=0&&r<5)||a[r]<2)return false
  a[r]-=2;gain(s,id,r+1)
  return true
 }
 // Hợp nhất từ bậc thấp lên cho tới khi không còn cặp nào. Trả về bậc cao nhất vừa ra, -1 nếu không có.
 function fuseAll(s,id){
  let top=-1
  for(let r=0;r<5;r++)while(fuse(s,id,r))top=r+1
  return top
 }
 function reward(s,floor){if(GIFTS[floor]!=null)s.sach.qua.push(GIFTS[floor])}
 // Nhận cuốn tặng đầu tiên cho bộ đang chọn. Trả về món vừa nhận, null khi không có.
 function choose(s,id){
  if(!s.sach.qua.length||!book(id)&&!set(id))return null
  return give(s,id,s.sach.qua.shift())
 }

 // Mức của một skill đang vận công, 0 khi không đeo.
 const value=(s,b,id)=>worn(b,id)?kids[id].v[level(s,id)-1]||0:0
 // Trang nghề đang vận công, dùng chung cho cả tài khoản. Trả về phần cộng, 0 khi không đeo.
 const craftSkill=(s,id)=>s?.sach?.nghe?.includes(id)?byId[id].v[rankOf(s,id)]/100||0:0
 // Phần gom thêm của mỗi skill chủ động tung được với bộ đang đeo.
 const casts=(s,b,swords=0)=>(b.phap?.chu||[]).filter(id=>swords>=(kids[id].swords||0)).map(id=>({id,share:value(s,b,id)/100}))
 const root=s=>[6,12,24,48,96][realm(s)]
 // Khai Thức không vượt quá một phần tư trần gốc.
 const spirit=(s,b)=>Math.min(value(s,b,'khai-thuc'),Math.floor(root(s)/4))
 // Bộ chính: bộ đang chủ tu, không thì bộ có nhiều skill đang đeo nhất. Lối của bộ này là lối chính, hưởng đủ phần cộng và thần thức trống.
 function lead(s,b,swords=0){
  const h=heart(s,b)
  if(h)return h.id
  const n=sets.map(v=>[count4(b,v.id),v.id]).filter(v=>v[0]).sort((x,y)=>y[0]-x[0])
  return n[0]?.[0]>(n[1]?.[0]||0)?n[0][1]:''
 }
 // Phần đi kèm cấp của mỗi lối, theo bậc: xuyên giáp, nhịp nhanh, nhát chính của kiếm; ba nhịp tay; nổ, cháy của phù; nhịp khôi lỗi.
 const WITH={pierce:[4,7,10,17,25,35],swift:[0,2,3,5,8,10],focus:[0,0,3,5,8,13],beats:[0,4,8,15,25,50],hand:[0,0,0,10,20,30],
  blast:[0,3,4,8,11,20],linger:[0,0,4,8,11,18],hold:[0,0,8,12,20,30],aid:[0,0,0,8,12,18],puppet:[0,0,0,0,6,10]}
 // Mọi hệ số của bộ đang đeo. free là thần thức còn trống, swords là số kiếm.
 function arts(s,b,free=0,swords=0){
  const v=id=>value(s,b,id)/100,main=lead(s,b,swords),src=main?set(main).src:'',r=realm(s)
  const tier=k=>Math.ceil(line(s,k)/STEPS)-1,w=(id,k)=>WITH[id][tier(k)]/100*(src===k||!src?1:SIDE)
  const mains=Object.fromEntries(Object.keys(LINES).map(k=>[k,force(line(s,k))/100*(src===k||!src?1:SIDE)]))
  const room=main==='hon'?'hon':src,open=SPARE[room]&&(room!=='tay'||s.sach.cap>16)?1+SPARE[room][r]*Math.max(0,free):1
  const boost=k=>(1+mains[k])*(src===k?open:1)
  const other=1+Math.max(...Object.values(mains)),bao=1+craftSkill(s,'bao-khi'),great=casts(s,b,swords)
  const burst=k=>1+great.reduce((n,c)=>n+(kids[c.id].src===k?c.share:0),0)
  const alone=swords?0:1,h=heart(s,b)
  return {kiem:boost('kiem'),tay:boost('tay')*(1+alone*(v('vo-kiem')+v('doan-kiem'))),phu:boost('phu'),khoi:boost('khoi'),khac:other*bao,bao,great,burst:{kiem:burst('kiem'),tay:burst('tay'),phu:burst('phu'),khoi:burst('khoi')},
   lead:src,main,heart:h,on:id=>value(s,b,id),
   pierce:{kiem:w('pierce','kiem'),tay:w('hand','tay')+v('tinh-nguyen'),phu:w('hold','phu')},
   swift:1-w('swift','kiem'),focus:swords>=3?1+w('focus','kiem'):1,quick:1+alone*v('khong-thu'),
   // Cấp đòn thường quyết định hình tia và các cách khống chế.
   level:s.sach.cap,
   beats:[1+w('beats','tay'),1+w('beats','tay')+v('huyen-chuong'),1+w('beats','tay')],
   hunt:src==='phu',blast:1+w('blast','phu')+v('linh-van'),more:worn(b,'linh-van')?kids['linh-van'].n[level(s,'linh-van')-1]:0,linger:w('linger','phu')+v('luu-hoa'),hold:1+w('hold','phu'),aid:1-w('aid','phu'),
   skill:1,guard:swords>=3?1-v('kiem-thuan'):1,puppet:1+w('puppet','khoi')}
 }
 // Sức thêm của Chân ý và skill bị động lên lối của mình, chỉ để tính lực chiến.
 function worth(s,b,swords=0){
  const v=id=>value(s,b,id)/100,h=heart(s,b),out={kiem:1,tay:1,phu:1,khoi:1}
  out.kiem+=v('phan-quang')/6+v('duong-kiem')/4+v('kiem-mang')*.3+v('huyet-te')*.3
  out.tay+=v('ngung-nguyen')/3+v('tu-quang')/6+(worn(b,'hoa-an')?.4*(h?.id==='hoa'?1:v('hoa-an')):0)
  out.phu+=v('song-phu')/3;out.khoi+=v('dan-ti')/3+v('dong-co')/3
  if(h)out[set(h.id).src]*=1+h.v/100*({than:.45,khoi:.4}[h.id]||.6)
  return out
 }
 // Tu Cơ giúp khôi lỗi bền hơn, trả về phần còn lại phải trả.
 const saving=(s,b,id)=>kids[id]?1-value(s,b,id)/100:1
 // Phần cộng vào chỉ số nhân vật.
 function body(s,b,v){
  const life=value(s,b,'co-giap'),mind=spirit(s,b)
  return life||mind?{...v,spirit:v.spirit+mind,hp:v.hp*(b.doi?.length?1+life/100:1)}:v
 }
 function craftWear(s,id){
  const a=s.sach.nghe
  if(a.includes(id)){a.splice(a.indexOf(id),1);return true}
  if(!byId[id]||!(s.sach.hoc[id]>0)||a.length>=CRAFT[realm(s)])return false
  a.push(id)
  return true
 }
 const number=n=>(Math.round(n*10)/10).toLocaleString('vi-VN')
 // Lời của một skill ở trọng lv, của Chân ý ở quyển Cam (1) hoặc Đỏ (2), của một trang nghề ở bậc r.
 const say=(s,id,lv)=>{const k=kids[id],i=Math.max(0,lv-1);return k.text.replaceAll('{v}',number(id==='khai-thuc'?Math.min(k.v[i],Math.floor(root(s)/4)):k.v[i])).replace('{n}',k.n?.[i]).replace('{l}',LINES[k.src].toLowerCase())}
 const sayHeart=(id,lv)=>{const b=set(id);return b.heart.replace('{v}',b.heartV[lv-1]).replace('{c}',b.lasts+b.rest).replace('{d}',b.lasts)}
 const tell=(s,p,r)=>p.text.replaceAll('{v}',p.v[r])
 const copies=(s,id)=>s.sach.cuon[id].reduce((n,v)=>n+v,0)
 const mergeable=(s,id)=>s.sach.cuon[id].slice(0,5).some(n=>n>1)
 // Máu boss tăng cùng nhịp với công pháp. Mười ải đầu giữ nguyên.
 const ramp=(a,b,u)=>a+(b-a)*Math.max(0,Math.min(1,u))
 const bulk=n=>n<=10?1:n<=20?ramp(2,4,(n-11)/9):n<=30?ramp(4,8,(n-21)/9):ramp(8,10,(n-31)/29)
 // Tàn quyển đọc được ngay, quyển Cam đọc được, bộ gom đủ.
 const unread=s=>Object.keys(s.sach.tq).filter(id=>canRead(s,id))
 const ready=s=>unread(s).length>0||sets.some(b=>bookOpen(s,b.id)||canBind(s,b.id))
 return {ranks,colors,STEPS,MOST,TOP,HEART,SLOTS,CRAFT,LEARN,MAIN,SPARE,SCRAPS,PITY,CAM,LUCK,ODDS,FOCUS,GIFTS,OVER,RED,RIPE,SWAP,fee,canRead,ripe,LINES,sets,set,skills,kids,books,book,pages,byId,fresh,bare,legacy,valid,validWorn,attach,refund,
  level,slots,worn,readable,read,bookOpen,readBook,gathered,canBind,bind,surplus,trade,wear,wearSet,heart,count4,follow,line,climb,rise,force,lead,
  rankOf,reach,task,waiting,count,learn,gain,give,scraps,draw,fuse,fuseAll,reward,choose,value,spirit,arts,worth,saving,skill:craftSkill,body,say,sayHeart,tell,copies,mergeable,bulk,unread,ready,
  // Skill học được ngoài skill có sẵn.
  learned:s=>Math.max(0,Object.keys(s.sach.sk).length-1),started:s=>s.sach.ve>0||Object.keys(s.sach.sk).length>1}
})()
