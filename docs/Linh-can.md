# Linh căn (đợt 2, 23/12/2026)

Dữ liệu và công thức ở `js/linh-can.js`, màn trắc ở `js/trac-linh.js` + `css/linh-can.css`, tác động lên đòn tay ở `rootTouch` và `incoming` trong `js/road.js`. Lưu ở `s.root = {kind, el, part}`.

- Người mới trắc ngay sau trận mở đầu. Save cũ được mời mỗi khi mở game cho tới lúc nhận, bấm Để sau được, hoặc tự vào ở Thiết lập hoặc Nhân vật › Thuộc tính. Nhận rồi thì không đổi.
- Ba câu hỏi, không có may rủi. Câu 2 là hệ chính, câu 1 là hệ thứ hai, câu 3 là phẩm. Còn thiếu hệ thì theo vòng tương sinh.
- Chỉ tác động lên đòn tay và nghề. Không cộng vào phi kiếm, phù lục, pháp bảo, trang bị, và chưa tính vào số Lực chiến.

| Phẩm | Hệ | Mỗi hệ hưởng | Tu vi từ đan | Thêm |
|---|---|---|---|---|
| Thiên | 1 | 100% | +20% | |
| Chân | 2 | 75% | +10% | |
| Ngụy | 4 | 50% | | 3 luống linh điền, tàn trang bí tịch +30% |

| Hệ | Đòn tay (hưởng trọn) | Nghề (hưởng trọn) |
|---|---|---|
| Kim | trúng con đứng sau 40%, boss thì xuyên 20% giáp | rèn hoàn 10% khoáng |
| Mộc | hồi 1,2% sinh lực mỗi đòn | linh thảo nhanh 15% |
| Thủy | chậm 30% trong 1,5 giây, boss 0,35 giây | cơ hội 2 viên đan 15% lên 25% |
| Hỏa | đốt hai nhịp, mỗi nhịp 22% | luyện đan nhanh 20% |
| Thổ | chịu ít hơn 10% trong 2 giây | linh kiện khôi lỗi +20% |

- Luống thêm là 3 chứ không phải 2 như kế hoạch, vì linh điền xếp theo hàng 3. Đã đủ 15 luống thì nhận 120 linh thạch.
- Nhiều hệ thì từng đòn tay luân phiên màu và sức của từng hệ.
- Đo bằng máy chơi (seed 42), tầng 13: chưa có linh căn 65 phút, Hỏa thiên 46, Kim thiên 48, Ngụy 61.
- Hình gói 11: `tl-nen`, `tl-da` (đá trắng, code nhuộm màu), `hero-trac-r0`, `icon-linh-can`, `linh-khi-bay`, `linh-khi-cham`, `linh-khi-bao` (mỗi hàng một hệ).
