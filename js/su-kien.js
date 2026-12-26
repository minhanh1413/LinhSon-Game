// Sự kiện và việc làm trong lúc đợi: Khai Sơn Thất Nhật, Hôm nay, Quà đợi, Bảng Truy Nã, Đào Linh Mạch,
// Kỳ duyên, Linh Vũ, Hội ba ngày. Chỉ là dữ liệu và phép tính, không đụng DOM. Luật và số: docs/Su-kien.md
// Lưu ở s.skien. Phần này hỏng thì chỉ bỏ riêng nó, không bỏ cả save.
// Quà không bao giờ là tu vi, đan đột phá hay ải Vấn Đạo.
const SuKien=(()=>{
 const whole=(v,max=1e12)=>Number.isSafeInteger(v)&&v>=0&&v<=max
 // --- Quà -----------------------------------------------------------------
 // vang: linh thạch, tính theo đơn vị tăng dần cùng Khí vận. nang: linh nang. sach: cuốn tự chọn dòng theo bậc.
 // do: số món trang bị bậc cao nhất đang mở được. plan: bản vẽ khôi lỗi theo tier. trung: 1 thường, 2 quý.
 const unit=s=>4+6*Math.min(100,s.level)
 // --- Khai Sơn Thất Nhật ----------------------------------------------------
 // [chữ, sự kiện đếm hoặc hàm đọc save, cần, quà, nút đi, tính năng phải mở]
 const co=f=>f
 const worn=co(({s})=>s.personal?s.personal.worn.filter(Boolean).length:0)
 const plus=co(({s})=>s.personal?s.personal.plus.reduce((a,b)=>a+b,0):0)
 const boss=co(({s})=>s.bossCleared)
 const deep=co(({s})=>Math.max(...s.depth.best))
 const hoc=co(({s})=>Object.keys(s.sach.sk).length)
 const trang=co(({P})=>P.build().phap.bi.length+P.build().phap.chu.length)
 const kho=co(({s})=>Object.values(s.khoi.co).filter(d=>d.sao>0).length)
 const sao=co(({s})=>Math.max(0,...Object.values(s.khoi.co).map(d=>d.sao)))
 const realm=s=>Math.max(+!!s.up,s.coreRealm||0)
 const days=[
  {name:'Nhập môn',tasks:[
   ['Diệt 20 yêu','diet',20,{vang:3},'hunt'],
   ['Mở linh nang đầu tiên','nang',1,{nang:2},'tab27'],
   ['Mặc 3 món trang bị',worn,3,{inc:5},'tab27'],
   ['Cúng 5 nén nhang','cung',5,{nang:2},'tab5'],
   ['Lên Luyện Khí tầng 5',({s})=>realm(s)||typeof KhaiMo==='undefined'?5:KhaiMo.tier(s),5,{ore:[0,6]},'hunt'],
   ['Rèn 2 phi kiếm','ren',2,{ore:[0,12]},'first','kiem'],
   ['Luyện 2 mẻ đan','luyen',2,{hat:[[0,3],[2,3]]},'formula:0','dan'],
   ['Vẽ một mẻ phù','ve',1,{paper:10,cinnabar:10},'tab2','phu'],
   ['Mở bản đồ Hắc Thiết Sơn',({s})=>s.highestMap,2,{inc:8},'tab21'],
   ['Thắng ải 1 Vấn Đạo',boss,1,{ve:3},'boss','boss'],
   ['Hái 3 cây linh thảo','hai',3,{hat:[[0,3],[3,2]]},'garden','vuon'],
   ['Cường hóa trang bị tới +5',plus,5,{nang:3},'tab27','do'],
   ['Cho một khôi lỗi ra trận',({P})=>P.build().doi.length,1,{lenh:3},'tab4','khoi'],
   ['Tham ngộ 5 lượt','ngo',5,{ve:3},'timsach','phap'],
   ['Đột phá Trúc Cơ',({s})=>realm(s),1,{ve:4,lenh:2},'tab13','dan']],
   // Ngày đầu chia ba chặng, mỗi chặng một rương, để cứ mười lăm phút lại có thứ để mở.
   chang:[[0,5,{do:1,vang:6}],[5,10,{sach:1,ve:3}],[10,15,{do:1,ve:4,lenh:3}]]},
  {name:'Kiếm đạo',tasks:[
   ['Diệt 1.500 yêu','diet',1500,{vang:8},'hunt'],
   ['Rèn 12 phi kiếm','ren',12,{ore:[1,10]},'first','kiem'],
   ['Đeo 5 phi kiếm',({P})=>P.build().ids.length,5,{ore:[1,8]},'tab8','kiem'],
   ['Hạ 80 tinh anh','tinhanh',80,{nang:4},'hunt'],
   ['Hạ 20 thủ vệ','xuong',20,{inc:10},'hunt'],
   ['Mở 100 linh nang','nang',100,{inc:8},'tab27'],
   ['Cường hóa trang bị tới +45',plus,45,{vang:8},'tab27'],
   ['Thắng ải 15 Vấn Đạo',boss,15,{ve:2},'boss','boss']],ruong:{do:1,ore:[2,8]}},
  {name:'Tàng kinh',tasks:[
   ['Tham ngộ 15 lượt','ngo',15,{ve:2},'timsach','phap'],
   ['Tham ngộ 40 lượt','ngo',40,{ve:3},'timsach','phap'],
   ['Đọc 6 tàn quyển','hop',6,{ve:1},'tab3','phap'],
   ['Học 10 skill công pháp',hoc,10,{inc:10},'tab3'],
   ['Vận công cùng lúc 3 skill',trang,3,{vang:8},'tab3'],
   ['Vẽ 10 mẻ phù','ve',10,{paper:20,cinnabar:20},'tab2','phu'],
   ['Gặp 4 kỳ duyên','duyen',4,{nang:4},''],
   ['Thắng ải 20 Vấn Đạo',boss,20,{ve:2},'boss','boss']],ruong:{sach:2}},
  {name:'Cơ quan',tasks:[
   ['Triệu hồi 10 lượt','goi',10,{lenh:2},'tab4','khoi'],
   ['Triệu hồi 25 lượt','goi',25,{lenh:4},'tab4','khoi'],
   ['Có 5 khôi lỗi',kho,5,{part:30},'tab4','khoi'],
   ['Nâng khôi lỗi 15 cấp','capkhoi',15,{part:40},'tab4','khoi'],
   ['Một khôi lỗi đạt 6 sao',sao,6,{lenh:2},'tab4','khoi'],
   ['Ba khôi lỗi cùng ra trận',({P})=>P.build().doi.length,3,{vang:8},'tab11','khoi'],
   ['Diệt 2.000 yêu','diet',2000,{nang:5},'hunt'],
   ['Đào 45 ô linh mạch','dao',45,{ore:[2,8]},'sk:mo','kiem']],ruong:{plan:2,part:60}},
  {name:'Linh thú',tasks:[
   ['Nở 2 linh thú','no',2,{vang:12},'tab30','thu'],
   ['Cho linh thú ăn 10 phần','an',10,{thuc:4},'tab30','thu'],
   ['Một linh thú trưởng thành',({s})=>+s.thu.con.some(c=>c.canh>0),1,{thuc:6},'tab30','thu'],
   ['Cho linh thú ra trận',({s})=>+(s.thu.khe>0),1,{vang:12},'tab30','thu'],
   ['Phối giống một lần','phoi',1,{thuc:6},'tab30','thu'],
   ['Hái 25 cây linh thảo','hai',25,{hat:[[3,4],[5,3]]},'garden','vuon'],
   ['Hoàn thành 4 lệnh truy nã','truy',4,{ve:3},'sk:truy','kiem'],
   ['Thắng ải 22 Vấn Đạo',boss,22,{lenh:3},'boss','boss']],ruong:{trung:1,thuc:8}},
  {name:'Vấn đạo',tasks:[
   ['Vào Vấn Đạo 6 trận','dau',6,{inc:10},'boss','boss'],
   ['Thắng ải 25 Vấn Đạo',boss,25,{ve:3},'boss','boss'],
   ['Khí vận cấp 25',({s})=>s.level,25,{inc:12},'tab5'],
   ['Tới độ sâu 50 ở một bản đồ',deep,50,{nang:5},'tab21'],
   ['Cường hóa trang bị tới +72',plus,72,{vang:12},'tab27'],
   ['Luyện 8 mẻ đan','luyen',8,{hat:[[5,4],[6,2]]},'tab10','dan'],
   ['Hạ 150 tinh anh','tinhanh',150,{ore:[3,4]},'hunt'],
   ['Hoàn thành 5 lệnh truy nã','truy',5,{lenh:3},'sk:truy','kiem']],ruong:{sach:2,ore:[3,6]}},
  {name:'Đại thành',tasks:[
   ['Diệt 2.500 yêu','diet',2500,{nang:8},'hunt'],
   ['Xuống tầng 14 Linh Mạch','tangmo',14,{ore:[3,6]},'sk:mo','kiem'],
   ['Gặp 4 kỳ duyên','duyen',4,{inc:15},''],
   ['Tham ngộ 35 lượt','ngo',35,{ve:5},'timsach','phap'],
   ['Triệu hồi 25 lượt','goi',25,{lenh:5},'tab4','khoi'],
   ['Điểm danh 5 ngày','danh',5,{ve:3},'sk:nay'],
   ['Mở 20 rương Nhật khóa','ruongngay',20,{lenh:3},'sk:nay'],
   ['Thắng ải 27 Vấn Đạo',boss,27,{ve:4},'boss','boss']],ruong:{do:2,ve:4,lenh:4}}]
 const moc=[[8,{ve:3,nang:3}],[16,{sach:1,lenh:3}],[24,{do:1,ve:4}],[32,{lenh:6,part:60}],[40,{sach:2}],[50,{ve:6,inc:20}],[60,{chon:1}]]
 // Mốc cuối tự chọn một trong ba.
 const lon=[{sach:3},{plan:3},{trung:2}]
 const HAN=7,THEM=2
 // Từ ngày 2, số lần làm việc đếm từ lúc ngày đó mở, nên ngày nào cũng có việc thật. Ba thứ này đếm cả tuần.
 const CA_TUAN=['danh','ruongngay','tangmo']
 // --- Hôm nay -----------------------------------------------------------------
 // [mã, chữ, cần, điểm, nút đi, tính năng]
 const khoa=[
  ['diet','Diệt 500 yêu',500,15,'hunt'],
  ['tinhanh','Hạ 25 tinh anh',25,10,'hunt'],
  ['nang','Mở 15 linh nang',15,10,'tab27','do'],
  ['cung','Cúng 10 nén nhang',10,10,'tab5','van'],
  ['luyen','Luyện 3 mẻ đan',3,15,'tab10','dan'],
  ['ngo','Tham ngộ 3 lượt',3,10,'timsach','phap'],
  ['dau','Vào Vấn Đạo một trận',1,10,'boss','boss'],
  ['dao','Đào 20 ô linh mạch',20,15,'sk:mo','kiem'],
  ['truy','Xong 2 lệnh truy nã',2,15,'sk:truy','kiem'],
  ['duyen','Gặp 2 kỳ duyên',2,10,''],
  ['phut','Ở trong game 30 phút',30,10,'']]
 const ruong=[[20,{vang:4}],[40,{nang:2}],[60,{ve:1,lenh:1}],[80,{inc:8,vang:4}],[100,{ve:2,lenh:1}]]
 // Điểm danh: thêm vào phần vé và lệnh của KhoiLoi.LOGIN.
 const danh=[{nang:2},{inc:8},{nang:3},{do:1},{inc:12},{nang:4},{sach:1}]
 // --- Quà đợi: phút ở trong game kể từ đầu ngày -----------------------------------
 const DOI={dau:[1,3,6,10,15,25,40,60],thuong:[2,5,10,20,35,60]}
 const doi={dau:[{nang:1},{inc:3},{vang:3},{nang:2},{ore:[0,8]},{ve:1,vang:3},{lenh:1,nang:2},{do:1}],
  thuong:[{vang:2},{nang:1},{inc:4},{ve:1},{lenh:1},{ve:1,nang:2}]}
 // --- Linh Vũ: mưa linh thạch, chạm để hứng -----------------------------------------
 const VU={dau:[12,30,50],thuong:[15],giay:20,moi:30}
 // --- Bảng Truy Nã -------------------------------------------------------------
 // [mã đếm, chữ, số lượng một sao, tính năng]
 const viec=[['diet','Diệt # yêu',150],['tinhanh','Hạ # tinh anh',12],['xuong','Hạ # thủ vệ',3],['hiem','Bắt # yêu hiếm',1],['nang','Tịch thu # linh nang',8,'do'],['dau','Đánh # trận Vấn Đạo',1,'boss']]
 const TRUY={ngay:5,sao:[34,30,20,11,5]}
 // Yêu trên lệnh truy nã: [tên, tờ hình].
 const yeu=[['Huyết Bức Vương','bat'],['Thiết Giáp Trùng','beetle'],['Hắc Phong Trư','boar'],['Man Ngưu','buffalo'],['Độc Nhãn Xà','cobra'],['Hỏa Ngưu Vương','firebull'],['Mị Hồ','fox'],['Oán Linh','ghost'],['Thạch Quái','golem'],['Sơn Tiêu','ogre'],['Ám Ảnh','shadow'],['Tà Tu','warlock']]
 const thuong=[
  [{vang:3},{inc:4},{nang:1}],
  [{vang:5},{nang:2},{ore:[1,5]}],
  [{vang:8,nang:1},{ve:1},{ore:[2,4]}],
  [{ve:1,vang:6},{lenh:1,vang:6},{do:1}],
  [{ve:2,do:1},{lenh:1,ve:1,nang:2}]]
 // --- Đào Linh Mạch --------------------------------------------------------------
 const MO={o:6,yeu:15,ngay:60,giu:60,dau:8,moc:5,ve:2,lenh:1}
 // 0 đá, 1 linh thạch, 2 khoáng, 3 hạt giống, 4 nhang, 5 linh nang, 6 vé, 7 Cơ Lệnh, 8 cửa hang, 9 linh kiện
 const vat=[[1,5],[2,3],[3,1],[4,1],[5,1],[9,1]]
 const mocMo=t=>t%20===0?{do:1,ve:3}:t%20===15?{sach:t>40?2:1}:t%20===10?{lenh:3}:{ve:3}
 // --- Kỳ duyên ------------------------------------------------------------------
 // Mỗi lựa chọn: [chữ, giá hoặc null, [[trọng số, lời kết, quà], …]]
 const DUYEN={dau:8,nhip:6,ngay:10}
 const duyen=[
  {ten:'Lão ăn mày bên suối',loi:'Lão chìa bát mẻ, mắt lại sáng như sao.',chon:[
   ['Biếu linh thạch',{vang:2},[[60,'Lão cười, vạch áo lấy ra một quyển sách rách.',{ve:1}],[40,'Lão dúi vào tay hai chiếc túi vá.',{nang:2}]]],
   ['Ngồi trò chuyện',null,[[70,'Lão kể chuyện xưa, chia cho nén nhang.',{inc:4}],[30,'Lão ngủ mất. Bên cạnh có túi đồ để lại.',{nang:1}]]]]},
  {ten:'Tiếng khóc trong rừng',loi:'Tiếng trẻ con khóc giữa rừng trúc lúc nửa đêm.',chon:[
   ['Đi về phía tiếng khóc',null,[[55,'Một con hồ ly nhỏ mắc bẫy. Nó ngậm đến một túi đồ để tạ ơn.',{nang:2}],[45,'Yêu ảnh tan khi thấy kiếm, rơi lại linh thạch.',{vang:4}]]],
   ['Thắp nhang cầu siêu',{inc:2},[[100,'Tiếng khóc lặng dần. Gió đưa đến một mảnh phù cổ.',{paper:12,cinnabar:8,vang:2}]]]]},
  {ten:'Thương nhân lạc đường',loi:'Xe hàng nghiêng bên vực, ngựa đã bỏ chạy.',chon:[
   ['Đẩy xe giúp',null,[[100,'Người ấy chia cho nửa bao khoáng.',{ore:[1,5]}]]],
   ['Mua hàng trên xe',{vang:4},[[65,'Trong bao có hai linh nang còn niêm phong.',{nang:3}],[35,'Dưới đáy bao là một tấm lệnh bài gỗ.',{lenh:1}]]]]},
  {ten:'Bàn cờ dưới trăng',loi:'Quân trắng chờ một nước đi, đối thủ không thấy đâu.',chon:[
   ['Đi nước chắc',null,[[100,'Bàn cờ sáng lên, một ô mở ra.',{vang:3}]]],
   ['Đi nước hiểm',null,[[45,'Thắng nửa mục. Có tiếng vỗ tay từ khoảng không.',{ve:1,vang:2}],[55,'Thua trắng. Tiếng cười vọng lại, kèm một nén nhang.',{inc:1}]]]]},
  {ten:'Giếng cổ',loi:'Nước giếng phản chiếu một bầu trời khác.',chon:[
   ['Thả linh thạch xuống',{vang:3},[[50,'Mặt nước gợn, trả lại gấp đôi.',{vang:7}],[50,'Dưới đáy trồi lên một túi rêu phủ.',{nang:3}]]],
   ['Múc một gàu nước',null,[[100,'Nước tưới xuống đất, hạt giống nảy ra quanh chân.',{hat:[[0,2],[3,1]]}]]]]},
  {ten:'Cơ quan nhân gãy tay',loi:'Một con rối gỗ ngồi giữa đường, cố lắp lại cánh tay.',chon:[
   ['Sửa giúp nó',null,[[70,'Nó cúi đầu, tháo tặng mấy bánh răng thừa.',{part:12}],[30,'Trong ngực nó rơi ra một tấm Cơ Lệnh.',{lenh:1}]]],
   ['Cho nó khoáng để thay tay',{ore:[0,4]},[[100,'Tay mới vừa khít. Nó đưa cả túi linh kiện.',{part:25}]]]]},
  {ten:'Mộ kiếm',loi:'Trăm thanh kiếm gãy cắm trên đồi, gió qua nghe như tiếng hát.',chon:[
   ['Rút thanh gần nhất',null,[[60,'Lưỡi kiếm tan thành khoáng tốt.',{ore:[2,3]}],[40,'Kiếm không chịu rời. Dưới chuôi có linh thạch.',{vang:3}]]],
   ['Dâng nhang',{inc:3},[[60,'Kiếm ý khắc lên một tờ giấy cũ.',{ve:1}],[40,'Một thanh kiếm tự bay đến, hóa thành khoáng Trung.',{ore:[2,6]}]]]]},
  {ten:'Hai con khỉ giành quả',loi:'Chúng cùng nhìn sang, như chờ phân xử.',chon:[
   ['Chia đôi quả',null,[[100,'Hai con ôm nhau, ném xuống một nắm hạt giống.',{hat:[[2,2],[5,1]]}]]],
   ['Đổi quả lấy linh thạch',{vang:2},[[50,'Khỉ già lấy tiền, đưa ra túi đồ nó trộm được.',{nang:3}],[50,'Chúng cầm tiền chạy mất, quả thì để lại.',{thao:[[0,3],[2,3]]}]]]]},
  {ten:'Cánh cửa đá',loi:'Cửa không ổ khóa, trên khắc dấu một bàn tay.',chon:[
   ['Đặt tay lên',null,[[65,'Cửa mở vào kho nhỏ đầy bụi.',{nang:2}],[35,'Cửa nóng rực rồi nhả ra linh thạch.',{vang:4}]]],
   ['Gõ ba tiếng',null,[[50,'Có người bên trong đẩy ra một xấp giấy phù.',{paper:15,cinnabar:10}],[50,'Bên trong gõ lại ba tiếng. Khe cửa rơi ra nén nhang.',{inc:5}]]]]},
  {ten:'Đạo hữu bị thương',loi:'Áo người ấy rách, tay vẫn giữ chặt một hộp gấm.',chon:[
   ['Chia thảo dược',{thao:[[0,2]]},[[70,'Người ấy mở hộp, đưa một nửa số vé bên trong.',{ve:1}],[30,'Người ấy viết lại đường đi tới một kho cũ.',{nang:3}]]],
   ['Hộ tống xuống núi',null,[[100,'Tới chân núi, người ấy để lại chút lộ phí.',{vang:4}]]]]},
  {ten:'Trứng đá bên vách',loi:'Tảng đá tròn, ấm như có gì đang thở bên trong.',chon:[
   ['Áp tai nghe',null,[[100,'Đá nứt, lăn ra khoáng còn nóng.',{ore:[1,6]}]]],
   ['Ủ bằng nhang',{inc:3},[[55,'Vỏ đá vỡ, bên trong là túi đồ của ai cất từ lâu.',{nang:3}],[45,'Đá lăn xuống vực, để lại một vệt linh thạch.',{vang:6}]]]]},
  {ten:'Người đưa thư cưỡi hạc',loi:'Hạc đáp xuống, thư đề đúng tên đạo hữu.',chon:[
   ['Mở thư',null,[[60,'Sư môn gửi chút bổng lộc.',{vang:3,inc:2}],[40,'Trong thư kẹp một tấm vé tham ngộ.',{ve:1}]]],
   ['Nhờ gửi hồi âm',{vang:2},[[100,'Hạc bay một vòng, thả xuống hai gói quà.',{nang:2,inc:3}]]]]}]
 // --- Hội ba ngày: mở sau tuần đầu, xoay vòng bốn chủ đề ---------------------------------
 // diem: điểm mỗi lần làm một việc.
 const hoi=[
  {ten:'Hội Luyện Kiếm',loi:'Diệt yêu, rèn kiếm, hạ thủ vệ',diem:{diet:1,tinhanh:3,xuong:8,ren:5},cmd:'hunt'},
  {ten:'Hội Tàng Kinh',loi:'Tham ngộ, đọc sách, vẽ phù, gặp kỳ duyên',diem:{ngo:30,hop:20,ve:15,duyen:30,diet:.5},cmd:'tab3'},
  {ten:'Hội Thiên Cơ',loi:'Triệu hồi, nâng khôi lỗi, đào linh mạch',diem:{goi:40,capkhoi:10,dao:8,diet:.5},cmd:'tab4'},
  {ten:'Hội Bách Thảo',loi:'Hái thảo, luyện đan, nuôi linh thú',diem:{hai:15,luyen:15,an:8,no:40,diet:.5},cmd:'garden'}]
 const mocHoi=[[800,{vang:8,nang:2}],[2000,{ve:2}],[4000,{lenh:2,nang:3}],[6000,{do:1,ve:2}],[8500,{sach:2,lenh:2}]]
 const HOI=3

 const EV=['diet','tinhanh','hiem','xuong','nang','ren','ve','luyen','cung','ngo','hop','goi','capkhoi','dau','hai','no','an','phoi','dao','tangmo','truy','duyen','danh','ruongngay','phut']
 const fresh=at=>({v:1,tu:at,at,dem:{},nay:{},giay:0,khai:[],hop:[],goc:[],moc:[],khoa:[],doi:0,vu:0,
  mo:{tang:1,cuoc:MO.dau,le:0,them:0,ve:0,lenh:0,o:[]},truy:{ban:[],lam:-1,tu:0,xong:0},duyen:{n:0,cho:0,dang:-1,cu:[]},hoi:{ky:-1,tu:{},moc:[]}})
 const bag=o=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(([k,v])=>EV.includes(k)&&whole(v))
 const list=(a,max,len=99)=>Array.isArray(a)&&a.length<=len&&a.every(v=>whole(v,max))
 const valid=v=>!!v&&typeof v==='object'&&v.v===1&&whole(v.tu)&&whole(v.at)&&v.tu<=v.at&&bag(v.dem)&&bag(v.nay)&&
  Number.isFinite(v.giay)&&v.giay>=0&&list(v.khai,699)&&list(v.hop,99)&&Array.isArray(v.goc)&&v.goc.length<7&&v.goc.every(bag)&&list(v.moc,9)&&list(v.khoa,9)&&whole(v.doi,9)&&whole(v.vu,9)&&
  !!v.mo&&whole(v.mo.tang,1e5)&&v.mo.tang>0&&whole(v.mo.cuoc,999)&&whole(v.mo.le,99)&&whole(v.mo.them,999)&&whole(v.mo.ve,9)&&whole(v.mo.lenh,9)&&list(v.mo.o,39)&&[0,36].includes(v.mo.o.length)&&
  !!v.truy&&Array.isArray(v.truy.ban)&&v.truy.ban.length<=3&&v.truy.ban.every(b=>!!b&&!!viec[b.viec]&&!!yeu[b.yeu]&&whole(b.sao,4)&&whole(b.can,1e6)&&b.can>0&&whole(b.qua,thuong[b.sao].length-1))&&
  Number.isInteger(v.truy.lam)&&v.truy.lam>=-1&&v.truy.lam<v.truy.ban.length&&whole(v.truy.tu)&&whole(v.truy.xong,99)&&
  !!v.duyen&&whole(v.duyen.n,99)&&Number.isFinite(v.duyen.cho)&&v.duyen.cho>=0&&Number.isInteger(v.duyen.dang)&&v.duyen.dang>=-1&&v.duyen.dang<duyen.length&&list(v.duyen.cu,duyen.length)&&
  !!v.hoi&&Number.isInteger(v.hoi.ky)&&v.hoi.ky>=-1&&bag(v.hoi.tu)&&list(v.hoi.moc,9)

 // on: {P, world, C, now, random}. P là phần tiến trình của road, world() trả về save chung.
 function attach(s,on){
  const {P}=on,rnd=on.random||Math.random,dayOf=KhoiLoi.dayOf,now=()=>on.now()
  if(!valid(s.skien))s.skien=fresh(dayOf(now()))
  const v=s.skien,steps=typeof KhaiMo==='undefined'?null:KhaiMo
  const pick=n=>Math.min(n-1,Math.floor(rnd()*n))
  const lot=a=>{let r=rnd()*a.reduce((n,x)=>n+x[0],0);return a.find(x=>(r-=x[0])<0)||a[0]}
  const ctx=()=>({s,P,p:on.world()})
  const open=id=>!id||(id==='thu'?P.thu.open():!steps||steps.has(s,id))
  const tier=()=>realm(s)?13:s.path?.seen??13
  const first=()=>v.at===v.tu
  const day=()=>v.at-v.tu+1

  // --- Trao quà ---
  // Trả về các dòng [loại, số, tên, lượng, món đồ] để màn nhận quà vẽ.
  function give(g){
   const out=[],p=on.world(),C=on.C
   const put=(kind,i,name,n,more)=>out.push({kind,i,name,n,more})
   if(g.vang){const n=Math.round(g.vang*unit(s));p.gold+=n;put('gold',0,'Linh thạch',n)}
   if(g.ve||g.lenh){
    P.khoi.grant({ve:g.ve||0,lenh:g.lenh||0})
    if(g.ve)put('road',4,'Vé tham ngộ',g.ve)
    if(g.lenh)put('lenh',0,'Cơ Lệnh',g.lenh)
   }
   if(g.inc){s.inc+=g.inc;put('road',5,'Nhang',g.inc)}
   if(g.paper){s.paper+=g.paper;put('road',0,'Giấy phù',g.paper)}
   if(g.cinnabar){s.cinnabar+=g.cinnabar;put('material',5,'Chu sa',g.cinnabar)}
   if(g.ore){s.ore[g.ore[0]]+=g.ore[1];put('ore',g.ore[0],'Khoáng '+['Phàm','Hạ','Trung','Thượng','Cực'][g.ore[0]],g.ore[1])}
   if(g.part){s.khoi.part+=g.part;put('part',0,'Linh kiện',g.part)}
   if(g.thuc){s.thu.an+=g.thuc;put('thuc',0,'Linh thực',g.thuc)}
   for(const [id,n] of g.hat||[]){p.seeds[id]+=n;put('seed',id,'Hạt '+C.herbs[id],n)}
   for(const [id,n] of g.thao||[]){C.add(p,id,10,n);put('herb',id,C.herbs[id],n)}
   // Túi đầy thì phần dư đổi thành linh thạch, không mất.
   if(g.nang&&P.personal){
    const got=P.personal.gift(g.nang)
    if(got)put('nang',0,'Linh nang',got)
    if(got<g.nang)out.push(...give({vang:g.nang-got}))
   }
   for(let i=0;i<(g.do||0);i++){
    const x=P.personal?.award()
    if(x)put('do',x.slot,PersonalGear.slots[x.slot],1,x)
    else out.push(...give({vang:6}))
   }
   if(g.sach!=null){s.sach.qua.push(g.sach);put('sach',g.sach,'Công pháp '+BiTich.ranks[g.sach],1)}
   if(g.plan!=null){const m=P.khoi.award(g.plan);put('khoi',m.id,(m.dup?'Mảnh ':'Bản vẽ ')+m.name,m.dup?m.gain||m.parts:1)}
   if(g.trung){const e=P.thu.award(g.trung>1);if(e)put('trung',e.loai,g.trung>1?'Trứng dạng quý':'Trứng huyết mạch cao',1,e);else out.push(...give({vang:20}))}
   return out
  }
  // Lý do chưa nhận được, để quà quý không bị đổi thành linh thạch.
  const ket=g=>!g?.trung?'':!P.thu.open()?'Đạt Trúc Cơ để nhận trứng':P.thu.giu()>=LinhThu.KHO?'Kho trứng đã đầy':''
  // Giá của một lựa chọn: chỉ dùng vàng, nhang, khoáng, thảo 10 năm.
  function price(g){return g?.vang?{...g,vang:Math.round(g.vang*unit(s))}:g}
  function can(g){
   const c=price(g),p=on.world()
   return !c||(c.vang||0)<=p.gold&&(c.inc||0)<=s.inc&&(!c.ore||s.ore[c.ore[0]]>=c.ore[1])&&(!c.thao||on.C.enough(p,c.thao,true))
  }
  function pay(g){
   if(!can(g))return false
   const c=price(g),p=on.world()
   if(!c)return true
   if(c.vang)p.gold-=c.vang
   if(c.inc)s.inc-=c.inc
   if(c.ore)s.ore[c.ore[0]]-=c.ore[1]
   if(c.thao)on.C.take(p,c.thao,true)
   return true
  }

  // --- Đếm việc ---
  function dem(ev,n=1){
   if(!(n>0))return
   v.dem[ev]=(v.dem[ev]||0)+n;v.nay[ev]=(v.nay[ev]||0)+n
   if(ev==='diet'&&showMo()){
    v.mo.le+=n
    const k=Math.floor(v.mo.le/MO.yeu);v.mo.le%=MO.yeu
    if(k)cuoc(k)
   }
  }
  const cuoc=n=>{n=Math.min(n,MO.ngay-v.mo.them,MO.giu-v.mo.cuoc);if(n>0){v.mo.cuoc+=n;v.mo.them+=n}return Math.max(0,n)}
  // Vắng mặt: mỗi mười phút một cuốc, cùng trần trong ngày.
  const away=minutes=>showMo()?cuoc(Math.floor(minutes/10)):0
  function date(){
   const at=dayOf(now())
   if(at<=v.at)return false
   for(let d=v.goc.length+1;d<days.length&&d<=at-v.tu;d++)v.goc.push({...v.dem})
   Object.assign(v,{at,nay:{},giay:0,khoa:[],doi:0,vu:0})
   Object.assign(v.mo,{them:0,ve:0,lenh:0});v.truy.xong=0;v.duyen.n=0
   return true
  }
  // Thời gian ở trong game. Kỳ duyên đang chờ thì đồng hồ của nó đứng.
  function tick(dt){
   date()
   const was=Math.floor(v.giay/60);v.giay+=dt
   const n=Math.floor(v.giay/60)-was
   if(n>0)dem('phut',n)
   if(v.duyen.dang<0&&v.duyen.n<DUYEN.ngay&&showDuyen()&&(v.duyen.cho+=dt)>=DUYEN.nhip*60){
    v.duyen.cho=0
    const rest=duyen.map((_,i)=>i).filter(i=>!v.duyen.cu.includes(i))
    v.duyen.dang=rest[pick(rest.length)]
    v.duyen.cu.push(v.duyen.dang);if(v.duyen.cu.length>7)v.duyen.cu.shift()
    return true
   }
   return false
  }

  // --- Khi nào từng hoạt động hiện ra ---
  const showDoi=()=>tier()>1||s.kills>=5,showKhai=()=>tier()>2&&day()<=HAN+THEM&&!khaiDone()
  const showNay=()=>tier()>3,showMo=()=>tier()>4,showTruy=()=>tier()>5
  const showDuyen=()=>(v.dem.phut||0)>=DUYEN.dau-DUYEN.nhip&&tier()>2
  const showHoi=()=>day()>HAN&&tier()>9

  // --- Khai Sơn ---
  const khaiDone=()=>v.moc.length===moc.length&&v.khai.length===days.reduce((n,d)=>n+d.tasks.length,0)
  const id=(d,i)=>d*100+i
  function task(d,i){
   const [text,of,need,gift,cmd,gate]=days[d].tasks[i]
   const shut=gate&&!open(gate),have=Math.min(need,Math.max(0,Math.floor((typeof of==='string'?(v.dem[of]||0)-(d&&!CA_TUAN.includes(of)?v.goc[d-1]?.[of]??v.dem[of]??0:0):shut?0:of(ctx()))||0)))
   const done=v.khai.includes(id(d,i))
   return {d,i,text,need,have,gift,cmd,shut:shut?gate:'',done,ready:!done&&have>=need&&d<day()}
  }
  const tasks=d=>days[d].tasks.map((_,i)=>task(d,i))
  const chests=d=>(days[d].chang||[[0,days[d].tasks.length,days[d].ruong]]).map(([a,b,gift],i)=>{
   const n=v.khai.filter(k=>k>=id(d,a)&&k<id(d,b)).length,done=v.hop.includes(d*10+i)
   return {d,i,from:a,to:b,gift,have:n,need:b-a,done,ready:!done&&n===b-a}
  })
  const an=()=>v.khai.length
  const milestones=()=>moc.map(([need,gift],i)=>({i,need,gift,done:v.moc.includes(i),ready:!v.moc.includes(i)&&an()>=need}))
  function claimTask(d,i){
   if(!days[d]?.tasks[i]||!showKhai()||!task(d,i).ready)return null
   v.khai.push(id(d,i));return give(days[d].tasks[i][3])
  }
  function claimChest(d,i){
   const c=showKhai()&&days[d]&&chests(d)[i]
   if(!c||!c.ready||ket(c.gift))return null
   v.hop.push(d*10+i);return give(c.gift)
  }
  function claimMoc(i,n=-1){
   const m=milestones()[i]
   if(!m?.ready||!showKhai()||m.gift.chon&&(!lon[n]||ket(lon[n])))return null
   v.moc.push(i);return give(m.gift.chon?lon[n]:m.gift)
  }
  // Thời gian còn lại tính tới nửa đêm của ngày cuối.
  const left=last=>{const d=new Date(now());d.setHours(24,0,0,0);return Math.max(0,(v.tu+last-1-v.at)*864e5+(d-now()))}

  // --- Hôm nay ---
  const nhat=()=>khoa.filter(k=>open(k[5])).map(([ev,text,need,diem,cmd])=>({ev,text,need,diem,cmd,have:Math.min(need,v.nay[ev]||0),done:(v.nay[ev]||0)>=need}))
  const diem=()=>Math.min(100,nhat().reduce((n,k)=>n+(k.done?k.diem:0),0))
  const hopNgay=()=>ruong.map(([need,gift],i)=>({i,need,gift,done:v.khoa.includes(i),ready:!v.khoa.includes(i)&&diem()>=need}))
  function claimNhat(i){
   if(!hopNgay()[i]?.ready||!showNay())return null
   v.khoa.push(i);dem('ruongngay');return give(ruong[i][1])
  }
  function checkin(){
   if(!showNay())return null
   const n=P.khoi.streak(),r=P.khoi.checkin()
   if(!r)return null
   dem('danh')
   const out=[]
   if(r.ve)out.push({kind:'road',i:4,name:'Vé tham ngộ',n:r.ve})
   if(r.lenh)out.push({kind:'lenh',i:0,name:'Cơ Lệnh',n:r.lenh})
   return {day:n+1,list:out.concat(give(danh[n]))}
  }

  // --- Quà đợi ---
  const kind=()=>first()?'dau':'thuong'
  const cho=()=>{const at=DOI[kind()][v.doi];return at==null?null:{at,left:Math.max(0,at*60-v.giay),gift:doi[kind()][v.doi],n:v.doi,all:DOI[kind()].length}}
  function claimDoi(){const c=cho();if(!c||c.left||!showDoi())return null;v.doi++;return give(c.gift)}

  // --- Linh Vũ ---
  const mua=()=>{const at=VU[kind()][v.vu];return at!=null&&v.giay>=at*60&&tier()>2}
  // hung: số hạt đã hứng. Trần nằm ở đây, không ở phần vẽ.
  function claimVu(hung){
   if(!mua())return null
   v.vu++
   const n=Math.max(0,Math.min(VU.moi,Math.floor(hung)||0))
   return give({vang:1+n*.2,...(n>=10?{nang:1}:{}),...(n>=20?{inc:5}:{})})
  }

  // --- Truy nã ---
  function deal(){
   const jobs=viec.map((_,i)=>i).filter(i=>open(viec[i][3])),out=[]
   while(out.length<3){
    const job=jobs.splice(pick(jobs.length),1)[0]
    const w=TRUY.sao.map((n,i)=>[n,i]),sao=lot(w)[1]
    let y=pick(yeu.length);while(out.some(b=>b.yeu===y))y=(y+1)%yeu.length
    out.push({viec:job,yeu:y,sao,can:Math.max(1,Math.round(viec[job][2]*(1+sao*.6))),qua:pick(thuong[sao].length)})
   }
   v.truy.ban=out;v.truy.lam=-1
  }
  const bang=()=>{
   if(!v.truy.ban.length)deal()
   return v.truy.ban.map((b,i)=>{
    const lam=v.truy.lam===i,have=lam?Math.min(b.can,(v.dem[viec[b.viec][0]]||0)-v.truy.tu):0
    return {...b,i,ten:yeu[b.yeu][0],hinh:yeu[b.yeu][1],text:viec[b.viec][1].replace('#',b.can),gift:thuong[b.sao][b.qua],lam,have,ready:lam&&have>=b.can}
   })
  }
  const conTruy=()=>TRUY.ngay-v.truy.xong
  function nhanLenh(i){
   if(!v.truy.ban[i]||v.truy.lam>=0||conTruy()<=0||!showTruy())return false
   v.truy.lam=i;v.truy.tu=v.dem[viec[v.truy.ban[i].viec][0]]||0;return true
  }
  const giaDoi=()=>3*unit(s)
  function doiLenh(){
   if(v.truy.lam>=0||conTruy()<=0||on.world().gold<giaDoi())return false
   on.world().gold-=giaDoi();deal();return true
  }
  const boLenh=()=>{if(v.truy.lam<0)return false;v.truy.lam=-1;return true}
  function claimTruy(){
   const b=bang().find(b=>b.ready)
   if(!b)return null
   v.truy.xong++;dem('truy');deal();return give(b.gift)
  }

  // --- Đào mỏ ---
  // Một ô lưu vật*4, cộng 1 khi đã đào, cộng 2 khi thấy ánh lấp lánh từ ngoài.
  const near=i=>[i%MO.o?i-1:-1,i%MO.o<MO.o-1?i+1:-1,i-MO.o,i+MO.o].filter(j=>j>=0&&j<36)
  function cave(){
   const o=Array(36).fill(0),vao=30+pick(6)
   // Cửa hang luôn cách chỗ vào ít nhất bốn bước, nên phải chọn đường.
   const xa=j=>Math.abs(j%6-vao%6)+Math.abs((j/6|0)-(vao/6|0))
   const free=o.map((_,j)=>j).filter(j=>j!==vao)
   const take=ok=>{const a=free.filter(ok||(()=>true)),j=a[pick(a.length)];free.splice(free.indexOf(j),1);return j}
   o[take(j=>xa(j)>3)]=8*4
   for(let n=0;n<8;n++)o[take()]=lot(vat.map(([i,w])=>[w,i]))[1]*4+(n<4?2:0)
   if(rnd()<.35)o[take()]=6*4+2
   if(rnd()<.2)o[take()]=7*4+2
   o[vao]=1;v.mo.o=o
  }
  function hang(){
   if(!v.mo.o.length)cave()
   const o=v.mo.o
   return o.map((x,i)=>({i,vat:x>>2,mo:!!(x&1),sang:!(x&1)&&!!(x&2),toi:!(x&1)&&near(i).some(j=>o[j]&1)}))
  }
  function dao(i){
   const c=hang()[i]
   if(!c||c.mo||!c.toi||v.mo.cuoc<1||!showMo())return null
   v.mo.cuoc--;v.mo.o[i]|=1;dem('dao')
   const t=1+Math.min(3,v.mo.tang/10)
   if(c.vat===8)return {cua:true,list:[]}
   if(c.vat===6||c.vat===7){
    const k=c.vat===6?'ve':'lenh'
    if(v.mo[k]<MO[k]){v.mo[k]++;return {list:give({[k]:1})}}
    return {list:give({vang:2})}
   }
   const q=Math.min(3,Math.floor(s.highestMap/2))
   const g=[null,{vang:.6*t},{ore:[q,2+pick(2)]},{hat:[[pick(4),1]]},{inc:2},{nang:1},,,,{part:4}][c.vat]
   return {list:g?give(g):[]}
  }
  const cua=()=>v.mo.o.some(x=>x>>2===8&&x&1)
  function xuong(){
   if(!cua())return null
   v.mo.tang++;v.mo.o=[]
   if(v.mo.tang>(v.dem.tangmo||0))v.dem.tangmo=v.mo.tang
   return {tang:v.mo.tang,list:v.mo.tang%MO.moc?[]:give(mocMo(v.mo.tang))}
  }
  const mocSau=()=>{const t=Math.floor(v.mo.tang/MO.moc)*MO.moc+MO.moc;return [0,1,2].map(i=>({tang:t+i*MO.moc,gift:mocMo(t+i*MO.moc)}))}

  // --- Kỳ duyên ---
  const gap=()=>v.duyen.dang<0?null:duyen[v.duyen.dang]
  function chon(i){
   const c=gap()?.chon[i]
   if(!c||!pay(c[1]))return null
   const [,text,g]=lot(c[2])
   v.duyen.dang=-1;v.duyen.n++;dem('duyen')
   return {text,list:give(g)}
  }

  // --- Hội ba ngày ---
  function lehoi(){
   if(!showHoi())return null
   const ky=Math.floor((day()-HAN-1)/HOI)
   if(v.hoi.ky!==ky)Object.assign(v.hoi,{ky,tu:{...v.dem},moc:[]})
   const h=hoi[ky%hoi.length],diem=Math.floor(Object.entries(h.diem).reduce((n,[ev,d])=>n+d*Math.max(0,(v.dem[ev]||0)-(v.hoi.tu[ev]||0)),0))
   return {...h,ky,tinh:h.diem,diem,left:left(HAN+(ky+1)*HOI),moc:mocHoi.map(([need,gift],i)=>({i,need,gift,done:v.hoi.moc.includes(i),ready:!v.hoi.moc.includes(i)&&diem>=need}))}
  }
  function claimHoi(i){
   const m=lehoi()?.moc[i]
   if(!m?.ready)return null
   v.hoi.moc.push(i);return give(m.gift)
  }

  // Chấm đỏ trên hàng biểu tượng.
  const goi={
   khai:()=>showKhai()&&(days.some((_,d)=>d<day()&&(tasks(d).some(t=>t.ready)||chests(d).some(c=>c.ready)))||milestones().some(m=>m.ready)),
   danh:()=>showNay()&&P.khoi.waiting(),
   nay:()=>showNay()&&hopNgay().some(r=>r.ready),
   doi:()=>showDoi()&&cho()?.left===0,
   truy:()=>showTruy()&&(bang().some(b=>b.ready)||v.truy.lam<0&&conTruy()>0),
   mo:()=>showMo()&&(v.mo.cuoc>=5||cua()),
   hoi:()=>!!lehoi()?.moc.some(m=>m.ready)}
  return {data:v,dem,tick,date,away,day,first,left,give,ket,can,price,goi,tasks,chests,milestones,an,claimTask,claimChest,claimMoc,
   nhat,diem,ruong:hopNgay,claimNhat,checkin,cho,claimDoi,mua,claimVu,bang,conTruy,nhanLenh,doiLenh,boLenh,giaDoi,claimTruy,
   hang,dao,cua,xuong,mocSau,gap,chon,lehoi,claimHoi,
   show:{doi:showDoi,khai:showKhai,nay:showNay,mo:showMo,truy:showTruy,duyen:showDuyen,hoi:showHoi}}
 }
 return {attach,valid,fresh,days,moc,lon,khoa,ruong,danh,DOI,doi,VU,viec,yeu,thuong,TRUY,MO,DUYEN,duyen,hoi,mocHoi,HAN,THEM,HOI,unit}
})()
