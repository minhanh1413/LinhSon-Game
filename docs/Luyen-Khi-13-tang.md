# Luyện Khí 13 tầng, đòn đánh thường (đợt 1, 23/12/2026)

Ryan duyệt kế hoạch 23/12/2026 17:30 giờ VN. Dữ liệu ở `js/khai-mo.js`, giao diện nhận quà ở `advance()` trong `js/road.js` và `css/khai-mo.css`.

## Mở dần

| Tầng | Mở | Cách lên tầng |
|---|---|---|
| 1 | Đơn tia, công pháp đòn tay bậc Trắng | |
| 2 | Phân tia, thêm một cuốn đòn tay để hợp lên Lục, độ sâu map | 5 yêu |
| 3 | Linh nang, trang bị | thêm 10 |
| 4 | Niệm tụ, Khí vận | thêm 15 |
| 5 | Phi kiếm, nhiệm vụ | thêm 20 |
| 6 | Đan phòng | thêm 35, phần cuối phải là 1 yêu tinh anh |
| 7 | Phù lục | từ đây chỉ lên bằng đan |
| 8 | Vấn Đạo | |
| 9 | Linh điền | |
| 10 | Khôi lỗi | |
| 11 | Kệ bí tịch đủ bảy dòng, vé tham ngộ, hai bộ | |
| 12, 13 | Chuẩn bị Trúc Cơ | |

- Tinh anh tính 3 yêu, yêu thú hiếm tính 5. Chỉ yêu diệt lúc đang chơi mới tính, treo máy thì không.
- Thứ chưa mở thì không vẽ nút và cũng không rơi đồ của nó (`opened` trong path.js, `waits`/`when` trong road.js).
- `s.path = {seen, kills}`. Save không có `s.path` (trước 23/12/2026) coi như đã mở hết.
- Tụ Khí Đan ở Luyện Khí cho 3 tu vi, luyện 2 phút, viên đầu 20 giây, tầng 6 tặng 2 viên. Từ Trúc Cơ công thức như cũ.

## Nhịp đầu game (Ryan chốt 23/12/2026 21:14)

Mấy tầng mở chế độ phải thật nhanh, mấy tầng sau lên bằng thử tính năng và chế đồ. Mọi số nằm ở `need`, `PACE`, `trials` đầu `js/khai-mo.js`.

- Yêu tầng 1 yếu tới mức một đòn một con, tầng 2 và 3 còn 60% máu. Qua Trúc Cơ thì không còn hỗ trợ nào.
- Ba cây linh thảo đầu tiên mọc trong 1 phút.
- Từ tầng 6 tới 12 mỗi tầng có một việc nên thử, hiện ở dòng dẫn đường, xong được 1 Tụ Khí Đan. Không bắt buộc.

| Tầng | Việc nên thử |
|---|---|
| 6 | Rèn thêm một phi kiếm |
| 7 | Tự tay vẽ một mẻ phù |
| 8 | Thắng Sơn Nhạc ở Vấn Đạo |
| 9 | Gieo, tưới và hái 3 linh thảo |
| 10 | Chế khôi lỗi rồi cho ra trận |
| 11 | Tham ngộ công pháp |
| 12 | Cường hóa trang bị 5 lần |

Độ sâu: bản đồ kế mở ở độ sâu 5. Trên đường đó bản đồ 1 cần 10 yêu mỗi độ sâu, bản đồ 2 cần 20, bản đồ 3 đến 5 cần 25 (`GATE` trong path.js). Hụt thủ vệ trên đường này không bị lùi.

## Đòn đánh thường

Ba nhịp nối nhau, mỗi nhịp 0,83 giây chia tốc đánh, nghỉ quá 1,8 giây thì về nhịp đầu. Đạn rời tay ở khung tay duỗi hết (225 ms).

| Nhịp | Hệ số | Hiệu quả |
|---|---|---|
| Đơn tia | 1 | một mục tiêu |
| Phân tia | 1,2 | tách tia bắn 3 đến 6 địch |
| Niệm tụ | 1,4 | niệm lâu, dồn một địch, đẩy lùi, quái thường choáng 0,4 giây |

Trong Vấn Đạo cả ba chia 1,2 để trung bình bằng bản cũ. Hình: hàng throw, sweep, power của `hero-strike-rN`; đạn và vụ nổ vẽ bằng `js/don-tay.js`, xem Cong-phap-Bi-tich.md.

Quái đánh theo cú: thường 0,9 giây, tinh anh 1,1, thủ vệ 1,3. Sát thương mỗi giây không đổi, chỉ dồn vào khung chạm.

## Đo

`node tests/run.cjs luyen-khi` chạy một người chơi chăm qua 13 tầng: phi kiếm phút 1 đến 2, đan phút 2, đủ 13 tầng phút 18 đến 22, chưa kể lúc đọc bảng. Người thật không bấm liên tục nên sẽ lâu hơn. Chỉnh nhịp ở `need` trong khai-mo.js và `gain`, `duration` trong crafting.js.
