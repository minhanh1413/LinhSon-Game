# Sự kiện và việc làm lúc đợi

Ryan duyệt 25/12/2026. Thuần cày cuốc, không có nạp. Luật: `js/su-kien.js`. Giao diện: `js/su-kien-xem.js`, `css/su-kien.css`. Test: `tests/su-kien.js`.

- Lưu ở `s.skien`. Phần này hỏng thì chỉ bỏ riêng nó, không bỏ save. Ngày tính theo `KhoiLoi.dayOf`, lùi giờ không được gì. Ngày 1 là ngày đầu mở bản có sự kiện.
- Quà KHÔNG bao giờ là tu vi, đan đột phá hay ải Vấn Đạo. Mọi quà đi qua `give`; thêm loại quà mới thì sửa `give` và `mieu` (hình).
- Đếm việc: `Luat.dem(mã, số)`, gắn một chỗ trong js/road.js (khối `nghe(...)`, `fell`, `descend`, `finishDuel`, `skStep`).
- Linh thạch trong bảng quà là đơn vị `vang`, một đơn vị = 4 + 6 × Khí vận.

## Các hoạt động
| Tên | Hiện từ | Luật |
|---|---|---|
| Quà đợi | tầng 2 | ngày đầu 8 phần (1, 3, 6, 10, 15, 25, 40, 60 phút), sau đó 6 phần mỗi ngày |
| Khai Sơn Thất Nhật | tầng 3 | 63 việc trong 7 ngày, thêm 2 ngày để nhận. Ngày đầu 15 việc, 3 chặng, 3 rương. Từ ngày 2 số lần làm đếm từ lúc ngày đó mở |
| Hôm nay | tầng 4 | Nhật khóa 11 việc, 5 rương theo điểm; điểm danh 7 ngày |
| Linh Mạch | tầng 5 | 15 yêu một cuốc, vắng mặt 10 phút một cuốc, trần 60 một ngày. Lưới 6 × 6, tìm cửa hang. Mốc mỗi 5 tầng |
| Truy nã | tầng 6 | chọn 1 trong 3 lệnh, 5 lệnh một ngày |
| Kỳ duyên | phút 8 | khoảng 6 phút một lần, 10 lần một ngày, 12 cảnh |
| Linh Vũ | tầng 3 | mưa linh thạch 20 giây. Ngày đầu phút 12, 30, 50; sau đó một lần mỗi ngày |
| Hội ba ngày | ngày 8 | bốn chủ đề xoay vòng, điểm tính từ 0 |

## Số đo (mô phỏng 25/12/2026, người chơi tự nhận hết quà)
Trúc Cơ khoảng 1,0 giờ chơi (không sự kiện 1,2 đến 1,5). Kết Đan 11 đến hơn 12 giờ (không sự kiện 10 đến 12). Mức việc từ ngày 2 đặt theo người chơi 30 đến 50 phút một ngày.
Script: /mnt/project-files/su-kien/mo-phong.

## Hình
`icon-su-kien` 4 × 2 (khai, danh, nay, doi, mo, truy, duyen, hoi), `ruong-qua` 4 × 2, `an-khai-son`, `o-linh-mach` 4 × 2 (đá, đá sáng, hốc, cửa, bốn khung vỡ), `giay-truy-na` 2 × 1, `ky-duyen` 4 × 3 theo thứ tự `SuKien.duyen`, ba nền `banner-khai-son`, `nen-linh-mach`, `nen-truy-na`. Tranh và nền chỉ tải khi mở màn (`later` trong js/loading.js, tests/loading.js giữ một bản). Gốc ở LinhSon-Design/design-ve, cắt bằng mo-phong/ghep.py.

## Tam Đại Kỳ Nhân · 26/12/2026

Mở từ tầng 7 trên hàng sự kiện. Thứ Hai tới thứ Bảy lặp Lộc, Nga, Mã hai vòng, Chủ nhật chọn từng lượt. Lấy ngày địa phương theo KhoiLoi.dayOf. Ba lượt/ngày, trừ và lưu trước khi đánh. Tải lại mất lượt đang đánh. Rút lui dừng đánh liên tục, nhận theo sát thương đã gây. Trận qua nửa đêm tính vào ngày bắt đầu. Mốc chưa nhận hết hạn khi sang kỳ mới, lệnh và kỷ lục giữ lại. Save s.kyNhan độc lập, không ghi chiến tích Vấn Đạo.

- js/ky-nhan.js quản lý lượt, ngày, tuần, giới hạn mua và rules. HP gốc bằng 30 lần máu cảnh giới RoadCore.hero, công gốc bằng 16% ATK cảnh giới. Chốt khi mở tính năng trong ngày. Tầng tiếp tăng 15% HP lũy kế và 5% công cộng dồn. Điểm mỗi lượt lấy phần nguyên của 100 lần sát thương chia HP gốc. Không kích hoạt kết liễu theo phần trăm máu trên thanh vô hạn.
- js/road.js dùng duel hiện có, bước 1/60 giây, nhân số bước khi tăng tốc. Mốc 20 giây mở chiêu, 40 giây cuồng nộ. Không có vùng né. Hươu khóa chiêu lớn, Nga tích Kiếm Ý, Mã tích nhiệt. Trận tự kết thúc khi tử trận hoặc đủ 60 giây.
- js/ky-nhan-xem.js và css/ky-nhan.css dùng tab 31. Quà thường gọi SuKien.give. Rương khoáng cấp ngay 5 khoáng Trung. Bí tịch đưa vào hàng chờ tự chọn bậc Lục.
- Chạy node tools/ky-nhan.cjs với sharp rồi python3 tools/asset_list.py để tạo lại ảnh từ docs/boss-event/v2 và tọa độ js/ky-nhan-atlas.js. Mỗi boss 7 ảnh, không đóng gói lớp báo vùng. Động tác bại giữ dự phòng vì boss vô hạn máu.
- node tests/run.cjs ky-nhan. Có 18 cặp công pháp/boss từ mẫu tests/bi-tich.js, gồm đội khôi lỗi 10 sao cấp 40 cho bộ Mộc và 5 kiếm cho bộ kiếm. Các cấu hình khác nhau về trang bị, dùng để kiểm tra luồng. Cần cân bằng lại bằng các bộ có chi phí tương đương trước khi chốt mốc thưởng.
