# Đợt 1: độ sâu, linh nang, trang bị, cân kiếm

Ryan duyệt 22/12/2026. Thay các phần tương ứng trong Engine-Gameplay.md (thử thách 60 giây, đồ rơi thẳng, 0 đến 1 dòng phụ).

## Độ sâu · js/path.js
- Lưu ở `s.depth = {at[6], best[6], kills}`. Hằng số: `RoadCore.GATE`, `RoadCore.RISE`, `RoadCore.lands`.
- Máu quái = gốc × RISE[map] × 1,15^(sâu−1). Công = gốc × 1,03^(map−1) × 1,05^(sâu−1).
- Từ độ sâu 5, đủ 50 quái (bản đồ 1 là 10, bản đồ 2 là 25) thì thủ vệ ra (máu gấp 4 tinh anh, hạn 40 giây). Thắng: `P.descend()`. Hết máu hoặc hết giờ: `P.ascend()`, lên một bậc.
- Trên đường mở bản đồ kế (bản đồ xa nhất, dưới độ sâu 5): chỉ cần 10/20/25/25/25 quái. Hụt thủ vệ thì đứng lại và giữ nửa số quái (`P.hold()`), không bị lùi. Quái thường hạ gục vẫn lùi một bậc.
- Map kế mở lần đầu tới độ sâu 5 (trước 24/12/2026 là 10, Ryan chê quá nhiều). Save đã qua độ sâu 5 thì vào chơi là mở luôn. Khoáng và dược liệu rơi thêm 5% mỗi bậc, tối đa gấp 3. Farm ngoại tuyến không đổi độ sâu.
- Địa khí: 1 đông, máu thấp · 2 giáp gấp 3 · 3 nhanh, đánh đau · 4 hồi 3% máu mỗi giây, đang cháy thì không hồi · 5 kháng 45% phù · 6 nhiều tinh anh.

## Linh nang · js/gear.js
- Lưu ở `s.personal.bags`, gộp theo khí vận, cấp, map lúc rơi. Tối đa 400 túi. Phẩm chỉ quay khi mở.
- Rơi: quái thường 1,8%, tinh anh 8%, hiếm 30%, thắng ải lần đầu 2 đến 3 túi. Ngoại tuyến 4 phút một túi.
- `dry` đếm tới 60 thì chắc chắn ra phẩm cao nhất của khí vận lúc túi rơi.
- Lọc khi mở: `filter.grade` (bậc phẩm), `filter.keep` (chỉ xét dòng đầu của món). Món làm tăng lực chiến luôn được giữ.
- Túi đồ đã mở (Ryan duyệt 23/12/2026): `personal.pack`, tối đa 200 món, thay `pending` cũ mỗi ô một món (save cũ tự chuyển). Đầy thì ngừng mở, không tự phá món nào. `keep:1` là món người chơi đánh dấu giữ.
- `wear(id)` mặc và phân giải ngay món cũ, `drop(ids)` bỏ, `best()` món mạnh nhất từng ô cho nút Mặc nhanh, `trial()` tính thử lực chiến cả bộ. Khi đang lọc theo chỉ số, Mặc nhanh không thay món có chỉ số đang theo bằng món không có.
- Bỏ hết: chọn sẵn để giữ gồm món đã đánh dấu và món mạnh nhất mỗi ô, người chơi chạm để giữ thêm rồi mới bỏ phần còn lại.
- Đồ vừa rơi hiện theo `personal.show`: 0 vào hết túi, 1 kiểm tra nhanh (mặc định, thẻ có So sánh và Trang bị), 2 kiểm tra từng món (tự mở bảng so sánh). Chỉ mở túi vừa rơi, túi treo máy vẫn chờ tự tay mở.
- Hình tạm là SVG. Có `assets/sprites/moi/linh-nang.webp` thì game tự dùng.

## Trang bị
Bảy chỉ số, luật đồ, công thức và số đo: docs/Bay-chi-so.md. Ryan chốt 22/12/2026: không có lưu phái đặt sẵn, người chơi tự ghép build từ chỉ số.
- Cúng bái: ở Lư hương chọn một chỉ số để cầu (`s.personal.wish`). Mỗi túi mở ra có 15% + 1% mỗi cấp Khí vận (tối đa 50%) ra đúng dòng đầu đó. Không ứng thì 35% nghiêng theo map (`PersonalGear.lean`).
- Cường hóa thuộc về ô (`plus`), trần 5/10/15/20/25 theo cảnh giới. Tẩy luyện tốn 50 linh thạch × bậc phẩm cùng khoáng (docs/Economy.md), dòng mới chờ ở `offer` tới khi chọn.

## Phi kiếm
- Sức: 100, 62, 200, 150, 215, 165, 300, 900. Trọng Nhạc 6 thần thức. Từ thanh thứ 6 cùng loại còn 35%. Kiếm cũ đổi một lần qua `s.swordRev`.

## Đã đo (mô phỏng)
- `tests/map-journey.js`: người chơi chăm mở map 6 sau khoảng 2 đến 3 giờ, người 20 phút mới ngó một lần khoảng 2 đến 3,5 giờ.
- `tests/depth-balance.js` (chậm, `globalThis.part` chọn depth, tower hoặc realm): đo từng bộ, rào boss, và đồ đáng giá bao nhiêu bậc cảnh giới.
- Boss vượt đại cảnh giới: xem docs/Bay-chi-so.md.
- Chưa làm: tách phần tính trận khỏi phần vẽ trong road.js. Cần khi làm Diễn toán ở đợt 2.

## Sức mạnh đồ và cúng bái (Ryan duyệt 22/12/2026)
- Uy áp (đồ mất tác dụng trước boss hơn một đại cảnh giới) đã bỏ ngày 24/12/2026 theo Ryan.
- Máu boss cùng cảnh giới tăng thêm (`geared` trong `RoadCore.boss`), ba ải đầu của Kết Đan và Nguyên Anh thêm `wall`. Máu phải tăng dần theo ải, tests/tower.js kiểm.
- Lư hương: Khí vận dừng ở 11, 16, 21… 41. Nâng tốn linh thạch và thời gian (`PersonalGear.altars`), lưu ở `s.personal.altar`, `altarEnd`. Cơ duyên dư khi đầy đổi lại thành nhang.
- Treo máy: quái cho nhang (13%) thay vì cộng Khí vận, nên treo không tự mạnh lên.
- Nhãn cảnh giới của độ sâu: `RoadCore.peer`, tính theo máu quái. Thắng thủ vệ hơn từ 2 bậc ở độ sâu mới nhất: 5 nhang mỗi bậc và 1 linh nang.
- Đo ở map 6 (`part=realm`): Trúc Cơ hậu kỳ không đồ trụ độ sâu 8, đồ thường 17, đồ xịn 28, ngang Kết Đan viên mãn không đồ (27).
