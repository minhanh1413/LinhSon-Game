# Hình nhân vật

Từ 29/12/2026 mọi chỗ có nhân vật chính đều vẽ qua js/nhan-vat.js. Không còn đường nào rơi về hình cũ: thiếu tờ nào thì đứng thở bằng `hv-rN-dung`.

## Tờ hình

`assets/sprites/moi/hv-rN-<động tác>.webp`, N là cảnh giới 0 đến 4. Bản PNG gốc ô 512, chân ở (256,442), người cao 400 px. Lưới tự tính từ cỡ ảnh nên tờ thu nhỏ vẫn đúng.

| Động tác | Khung | Chạm |
|---|---|---|
| dung | 16, lặp | |
| chuong1, chuong2 | 16 | 7 |
| chuong3 | 24 | 13 |
| kiem, phu | 24 | 11 |
| thien (ngồi thiền chính diện, màn nhân vật) | 16, lặp | |

Tờ theo cảnh, tên `hero-*` (tên bên vẽ tự đổi trong tools/nhan_vat.py):

| Tờ | Khung | Dùng ở |
|---|---|---|
| hero-chieu-r1 đến r4 | 32: 0 đến 15 chỉ trời, chạm 10; 16 đến 31 đẩy chưởng, chạm 25 | chiêu lớn công pháp |
| hero-bao-r2 đến r4 × kiem, an, luan, dang | 16, tung ở giữa | pháp bảo bản mệnh |
| hero-tc-r0, kd-r1, na-r2, ht-r3 (ngồi); tc-r1, kd-r2, na-r3, ht-r4 (đứng dậy); na-anh, ht-than | 16 | đột phá |
| hero-vai-r0 đến r4 | 32: vái, 16 vái lia lịa, 24 ngủ gật | Lư hương |
| hero-md-thi-trien, md-nga, md-tinh; hero-trac-r0; assets/loading/hero-chay | 16; chay 8 | mở đầu, trắc linh căn, màn tải |

`tho-nap-sau`, `tho-nap-truoc`: linh lực vẽ sau và trước người ngồi thiền, nhuộm theo linh căn (`qi` trong js/nhan-vat.js, màu lần lượt từng hệ ở `rootColor`, js/road.js). Tờ gốc nền đen, tools/nhan_vat.py đổi độ sáng thành alpha vì cộng sáng trên nền giấy không thấy gì. `mat-rN`: ảnh đại diện, cắt tự động từ `dung`. Hóa Thần luôn bay, độ cao đã vẽ sẵn trong tờ.

## Nhận hình mới

`python3 tools/nhan_vat.py <folder PNG>` thu cỡ, nén, cắt ảnh đại diện, làm lại danh sách. Hình đổi dáng tay thì đo lại `tips` và `gathers` trong js/motion.js (tọa độ ô 512).

## Luật

- Màn nhân vật, vòng công pháp, thần thức dùng `LinhNguoi.sit`, không dùng động tác đánh nhau (Ryan, 29/12/2026).
- Không xoay, nghiêng, nhún bằng code.
- Giờ ra tay thuộc về cân bằng, nằm ở `ms` trong js/motion.js: kiếm 0,27 giây, chưởng 0,34, 0,41, 0,52 giây, phù 0,36 giây. Đổi hình không được đổi các số này.
- Canvas vẽ theo `LinhNet` (2 hoặc 3 lần, theo màn hình), chế độ tiết kiệm pin giữ 2.

Hình cũ đã dời sang LinhSon-Design/cu/nhan-vat-cu.
