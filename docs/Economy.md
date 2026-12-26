# Economy nguyên liệu, bản 2

Đích: khoáng, giấy, thảo, linh kiện đều có chỗ tiêu; cảnh giới lên theo nhịp khoảng 3 tuần, mỗi ngày chừng 2 giờ.
Ryan duyệt ngày 24/12/2026.

## Đồ rơi
- Tỷ lệ mỗi quái: `kill()` trong js/path.js. Giấy và chu sa 15% (bản đồ 1 là 25%), mực 18% ở bản đồ 5 và 12% ở bản đồ 6, thảo vụn 10% (bản đồ 4 là 18%), vé 1% và Cơ Lệnh 0,4%, có trần mỗi ngày (docs/Khoi-loi.md).
- Linh thảo từng loại theo bản đồ: `sources` trong js/crafting.js, tính trên 1000 quái.
- Treo máy: bảng `AWAY` trong js/path.js, nguyên liệu còn 5 đến 8%. Nhang và linh nang giữ nguyên. Khoáng Thượng và Cực chỉ rơi khi tự đánh.
- Lõi theo bản đồ (`coreAt`): bản đồ 3 Yêu hạch, 4 Sơn Tủy, 5 Ma Tinh, 6 Độc Tinh. Cứ 20 tinh anh cho 1 lõi. Boss Vấn Đạo cho 1 lõi đúng cảnh giới.

## Chỗ tiêu
- Đan: `plants`, `cores`, `extra`, `fee`, `pages` trong js/crafting.js. Đan đúng cảnh giới cho 4 đến 5 tu vi, thấp một bậc còn 1, thấp hơn nữa là 0.
- Tẩy luyện: `rerollOre` trong js/gear.js, 12 Phàm tới 3 Cực theo bậc phẩm.
- Đan đột phá: Trúc Cơ Đan 8 Yêu hạch, 1 Ngọc Tủy Chi 50 năm, 8 Tử Hầu Hoa, 8 Thiên Linh Quả, 5 Thanh Trúc, đan phương 12 mảnh. Kết Kim Đan 65 Sơn Tủy.
- Ryan chơi thật và kẹt trước Trúc Cơ (24/12/2026): số cũ là 28 hạch, 2 cây 100 năm, 20/20/15 thảo, 20 mảnh, và 45 lần thủ vệ thay vì 20. Lỗi là lấy người chơi tối ưu làm mốc.
- Sách nghề (24/12/2026) giảm thời gian, phí và trả lại một phần nguyên liệu. Rút ngắn thời gian và cơ hội thêm viên đều không quá 35%, đan đột phá không được thêm viên hay trả thảo. Số từng trang: Cong-phap-Bi-tich.md.
- Khôi lỗi: linh kiện gộp một loại. Chế 8 đến 90, mỗi cấp 8 / 24 / 60 / 140 / 260 theo cảnh giới của cấp, cộng 15% mỗi bậc. Xem docs/Khoi-loi.md.
- Bản mệnh: thêm 25 Ma Tinh.
- Ghép khoáng: 5 Phàm và 3 linh thạch ra 1 Hạ; 5 Hạ và 6 linh thạch ra 1 Trung.
- Nghiên cứu (js/nghien-cuu.js): Phù đạo 30 cấp, Linh điền 20, Khôi lỗi 20, Luận đạo 25. Mỗi đường cộng nhiều nhất 3 đến 5%, để không phá cân bằng cảnh giới. Cây lâu năm không bao giờ bị lấy.
- Mỗi hạt gieo một cây, hái trả lại một hạt.

## Nhịp đo bằng người chơi mô phỏng
Ba lịch chơi khác nhau, chiến đấu chạy thật, người chơi tối ưu. Đơn vị giờ chơi.

| Mốc | Trước | Bản 2 |
|---|---|---|
| Trúc Cơ | 1,1 đến 1,5 | 1,2 (chơi thường), 1,5 (ít chăm đồ) |
| Kết Đan | 1,6 đến 2,3 | 11,4 đến 11,8 |
| Có bản mệnh | có khi sau Nguyên Anh | 14,8 đến 15,2 |
| Nguyên Anh | 2,2 đến 3,0 | 37 đến 41 |

Đo cùng phù lục nhiều loại và phi kiếm chia mục tiêu (24/12/2026). Ở Kết Đan tiêu 53 đến 84% mực, 48 đến 61% hạt giống, giấy và chu sa gần hết.
Riêng Trúc Cơ đo theo người chơi thường: 4 phút mới dọn đồ một lần, không tẩy luyện, không Nghiên cứu, chỉ đi gom đồ đột phá sau khi mở bản đồ 6. Cùng cách đo, trước khi giảm là 3,3 đến 4,2 giờ. Luôn dùng kiểu này làm mốc cho người mới.
Bộ mô phỏng: LinhSon-Design/economy/mo-phong (nguoi-thuong.js là người chơi thường, it-cham.js là người ít chăm đồ). Đổi số nào ở đây cũng nên chạy lại.

## Save cũ
Đồ, đan, sách đã học, mẻ đang luyện, cây đang trồng giữ nguyên. `s.study` hỏng thì bỏ riêng phần đó. Giá mới áp dụng cho lần luyện sau.
