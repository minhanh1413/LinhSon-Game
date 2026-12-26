# Nhật ký ChatGPT · Linh Sơn

## 26/12/2026

| Tệp | Thay đổi | Lý do |
| --- | --- | --- |
| `docs/Nhat-Ky-ChatGPT.md` | Tạo nhật ký riêng cho các thay đổi do ChatGPT thực hiện. | Giúp Ryan đối chiếu lịch sử chỉnh sửa của ChatGPT và Antigravity. |
| `generated_images/exec-0ba*.png`, `exec-6cd*.png`, `exec-629*.png` | Vẽ theo ba mẫu của Ryan, mỗi boss 16 tư thế. | Duyệt động tác đặc trưng trước khi đưa vào game. |
| `docs/boss-event/{loc,nga,ma}.webp`, `Tam-Dai-Ky-Nhan.html`, `Tam-Dai-Ky-Nhan.gif` | Căn chân, đóng spritesheet 4 × 4, dựng bản xem riêng trên nền Thanh Trúc Lâm, kèm bản GIF so sánh đồng bộ. | Kiểm tra nét mặt, nhịp lấy đà, ra đòn và thu thế mà không thay đổi game. |
| `docs/boss-event/A1.zip … A3.zip, B1.zip … B3.zip` | Nhận 12 tờ nhân vật và 12 tờ hiệu ứng Hươu Đường Tăng từ hai phiên Gemini. Kiểm tra lưới, phát hiện khung 11–14 của hdt-chuong bị cắt. | Giữ nguyên bản gốc để đối chiếu và sửa. |
| `docs/boss-event/hdt/`, `Huou-Duong-Tang.html`, `Huou-Duong-Tang.gif` trong `docs/boss-event/` | Tách nền, dựng 12 đoạn hoạt ảnh bằng spritesheet, ghép hiệu ứng theo khung, kèm chế độ phát chậm và xem riêng. | Duyệt trước khi tích hợp, không sửa game. |
| `docs/boss-event/nga1…6.zip, ma1…6.zip, B3-fix1.zip` | Nhận 48 tờ Nga, Mã và chưởng Hươu sửa 11–14. | Bảo toàn bộ gốc. |
| `docs/boss-event/v2/`, `Tam-Dai-Ky-Nhan-v2.html`, `Tam-Dai-Ky-Nhan-v2.gif` | Demo riêng 36 động tác, 36 VFX. Nhịp và tên phụ của Nga tạm đặt. Đánh dấu lề dưới 12 px ở Nga và Mã. | Duyệt trước tích hợp. Kiểm tra logic bằng Node, chưa thử trực tiếp trên thiết bị. |
| `js/ky-nhan*.js`, `css/ky-nhan.css`, `js/{road,path,su-kien-xem,loading}.js`, `index.html` | Tích hợp Tam Đại Kỳ Nhân, combat tự động theo luật, 3 lượt, lịch tuần, thưởng, cửa hàng và lưu riêng. | Dùng lại engine Vấn Đạo, không cộng ải. |
| `tools/ky-nhan.cjs`, `assets/sprites/ky-nhan/`, danh mục và hash, `tests/{loading,ky-nhan}.js`, `docs/Su-kien.md` | 21 WebP, bỏ ba lớp báo vùng, thử 18 cặp công pháp và boss, đóng gói thử 965 tệp. | Cần kiểm tra thêm trên thiết bị và cân bằng mốc thưởng. |
| `js/ky-nhan-xem.js`, `js/road.js`, `css/ky-nhan.css`, `assets/sprites/ky-nhan/banner-*.webp`, danh mục và hash | Vẽ ba banner riêng. Tách màu chữ khỏi nền cũ, rút gọn màn đấu, chuyển lịch và luật sang nút ?, thu gọn kết quả. | Duyệt bằng `docs/boss-event/Ky-Nhan-UI.html` với số liệu mẫu. |
| Hoạt động · Tiên môn | Bản đồ tám điểm, HUD, rương, ba sân Kỳ Nhân và thanh trạng thái trận. Nguồn Gemini Edge và Mac trong docs/hoat-dong, xử lý bằng tools/hoat-dong.cjs. Thêm tests/hoat-dong.js. |
