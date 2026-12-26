// Danh sách chiêu của trận mở đầu. Có pháp bảo hay phi kiếm mới thì thêm một dòng ở đây là lên phim.
// Pháp bảo: {name, sheet, at, size}. at là chỗ hiện: 'hero' quanh nhân vật, 'foe' trên Ma Tôn,
//   'fly' bay từ tay tới Ma Tôn. Lưới mặc định 4×4, khác thì ghi cols và rows. foot: tâm mặt đất của ô, tính theo tỷ lệ.
// before: hình tụ lực quanh nhân vật. after: hình nổ tiếp theo khi 'fly' tới nơi. hits: số lần chạm. cue: tiếng.
window.MoDauChieu={
 swords:[1,2,3,4,5,6,7,8],
 relics:[
  {name:'Kiếm Hạp',sheet:'relic-01',at:'hero',size:150,hits:6,cue:'steel'},
  {name:'Hộ Tâm Kính',sheet:'relic-02',at:'hero',size:160,hits:1,cue:'cast'},
  {name:'Truy Phong Linh',sheet:'relic-03',at:'foe',size:230,hits:3,cue:'cast'},
  {name:'Định Sơn Ấn',sheet:'relic-04',at:'foe',size:240,hits:2,cue:'boom'},
  {name:'Huyễn Nguyệt Luân',sheet:'relic-05',at:'fly',size:150,hits:2,cue:'cut'},
  {name:'Dưỡng Sinh Bình',sheet:'relic-06',at:'hero',size:170,hits:0,cue:'rise'},
  {name:'Tụ Khí Phiên',sheet:'relic-07',at:'foe',size:240,hits:2,cue:'cast'},
  {name:'Phá Quân Toa',before:'relic-12',sheet:'relic-13',at:'fly',size:190,hits:1,cue:'flame',after:'relic-08'},
  {name:'Vạn Kiếm Đồ',sheet:'relic-09',at:'foe',size:250,hits:4,cue:'steel'},
  {name:'Lôi Ấn',sheet:'relic-11',at:'foe',size:270,hits:3,cue:'thunder'}
 ],
 // Tuyệt kỹ bản mệnh: 16 khung ô 512, mặt đất y=440.
 grand:[
  {name:'Vạn kiếm thiên lôi',sheet:'moi/bao-kiem-tuyet',cue:'thunder'},
  {name:'Sơn Quân giáng thế',sheet:'moi/bao-an-tuyet',cue:'boom'},
  {name:'Huyễn Nguyệt đồng thiên',sheet:'moi/bao-luan-tuyet',cue:'cut'},
  {name:'Niết Bàn hỏa phượng',sheet:'moi/bao-dang-tuyet',cue:'flame'}
 ],
 puppets:[8,7]
}
