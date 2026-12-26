# Đột phá đại cảnh giới (đợt 3, 23/12/2026)

`js/dot-pha.js` + `css/dot-pha.css`, gọi từ `case 'rise'` trong `js/road.js`. Có phim cho Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần. Phim nào chưa đủ hình thì game dùng hiệu ứng cũ.

- Sáu nhịp: Tĩnh 0 đến 1,5 giây, Tụ tới 3,5, Nghẽn (chạm để xung quan, 2 giây không chạm thì tự phá), Phá, Hiện (áo mới, tên cảnh giới đóng xuống), Kết (chỉ số trước và sau).
- Không bao giờ thất bại. Cảnh giới mới được tính và lưu trước khi phim chạy, nên bỏ qua hay tắt máy giữa chừng không mất gì. Bỏ qua thì tới thẳng bảng kết quả.
- Linh khí tụ lại theo màu linh căn, mỗi hệ một lớp.
- Mỗi cảnh giới một mục trong `films`: hình riêng, chữ trên nút, giây đóng tên (`title`) và hiện bảng (`card`), `front` vẽ lúc chưa phá, `after` vẽ khi đã phá.
- Kết Đan (`kd-`): linh dịch nén thành đan trên đầu, vỏ mực nứt, Kim Đan chìm vào đan điền.
- Nguyên Anh (`na-`): mây kiếp tụ, sét đầu làm Kim Đan nứt, chạm để đón sét lớn, Nguyên Anh ra đời rồi nhập thân.
- Hóa Thần (`ht-`): không gian nứt, pháp tướng hiện sau lưng rồi thu về thân.
- Lên Hóa Thần cần 100 tu vi, mở bản đồ 6, 1 Hóa Thần Đan và đã thắng Vấn Đạo ải 50. Ải 50 đo bằng máy: Nguyên Anh trung kỳ đủ đồ bậc 24 thắng 15/15. Bật tắt một chỗ: `PEAK` trong js/path.js, đổi 4 thành 3 là người chơi lại dừng ở Nguyên Anh.
- Xem không cần chơi: mục Đột phá trong xem-thu.html.
- Hình của các màn toàn cảnh (`md-`, `tl-`, `tc-`, `kd-`, `na-`, `ht-`) không tải lúc mở game, chỉ tải khi sắp dùng (`later` và `quiet` trong js/loading.js).
