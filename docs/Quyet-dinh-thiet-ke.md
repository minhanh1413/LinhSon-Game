# Linh Sơn · Quyết định đã chốt với ChatGPT

Rút từ 6 chat Ryan gửi ngày 22/12/2026. Chỉ ghi điều Ryan yêu cầu hoặc duyệt triển khai. Số liệu đang chạy tra ở Engine-Gameplay.md và code.

## Mỹ thuật
- Thủy mặc có màu, có chiều sâu, chi tiết, không khí tiên hiệp. Ryan đã loại cả bản quá màu mè lẫn bản quá đơn giản.
- Giữ tạo hình và trang phục gốc của nhân vật. Chuyển động tham khảo Tiểu Yêu Tầm Đạo: mượt, đơn giản, đẹp.
- Tránh cảm giác web do AI gen: ít chữ, dùng icon, vật phẩm lớn ở giữa có chuyển động, thông tin ngắn bên cạnh, nguyên liệu và nút chế ở dưới.
- Vấn Đạo chỉ hiện boss, số ải và quà dạng icon. Chạm vật phẩm để xem mô tả và nơi kiếm. Map farm cũng hiện vật phẩm bằng icon.

## Sức mạnh cảnh giới
- Dưới Nguyên Anh: viên mãn với đồ tốt có thể thắng sơ kỳ của cảnh giới sau.
- Từ Nguyên Anh: mỗi tiểu cảnh giới cách rõ. Sơ kỳ đủ đồ ngang trung kỳ, trung kỳ đủ đồ ngang hậu kỳ. Kết Đan đủ đồ không thể thắng Nguyên Anh.
- Trần thần thức gốc theo đại cảnh giới: 6, 12, 24, 48, 96. Trang Khai Thức cộng thêm nhiều nhất một phần tư.
- Bốn công pháp đầu chỉ là bản thử, đã bỏ hẳn. Có công pháp thì sát thương mọi lối phải tăng rất nhiều (Ryan, 24/12/2026). Chi tiết: Cong-phap-Bi-tich.md
- Lịch luyện và Vấn Đạo dùng chung một bộ chỉ số và preset đang chọn, không tự đổi sang bộ Boss.

## Luyện chế
- Linh thảo có tuổi 10 đến 3.000 năm, lục bình thúc chín. Đột phá bắt buộc dùng đan.
- Không có luyện đan thất bại. Mặc định giữ cây từ 500 năm cho công thức cao cấp.
- Chưa làm: phẩm chất đan, mở rộng chế khôi lỗi.
- Lôi ấn là pháp bảo cơ bản. Thanh Trúc Phong Vân Kiếm là pháp bảo, không phải kiếm rèn.

## Farm và trang bị (Ryan duyệt 22/12/2026)
- Map có độ sâu, map kế mở ở độ sâu 10, thay thử thách 60 giây. Chấp nhận lên chậm hơn.
- Đồ rơi thành linh nang tự tay mở, có bộ lọc. Chi tiết: Do-sau-Linh-nang.md. Bí cảnh chưa duyệt.
- Không dùng lưu phái đặt sẵn. Đồ có chỉ số trực tiếp, người chơi tự ghép build; cúng bái cầu được một chỉ số.
- Đồ phải mạnh thật: đồ xịn khi farm ăn được đối thủ hơn 3 đến 5 bậc nhỏ. Luật không vượt đại cảnh giới chỉ áp dụng với boss.
- Treo máy không tự làm mạnh lên, chỉ cho nguyên liệu để về tự làm.
- Màn chính không có hàng Công, Sinh lực, Thủ, Thần thức. Linh nang là nút riêng ở cạnh trái (Ryan, 23/12/2026).
- Túi: bấm vào tự lựa, chọn nhiều món giữ lại, có Mặc nhanh và Bỏ hết. Người chơi tự chọn một trong ba cách hiện đồ rơi (Ryan, 23/12/2026).
- Chỉ dùng một bộ trang bị. Phần đổi Bộ 1, Bộ 2 đang ẩn, sau này thành tính năng riêng: code và dữ liệu còn nguyên, bật lại bằng `oneSet` trong js/path.js (Ryan, 25/12/2026).
- Thanh trên cùng ở màn chính chỉ có linh thạch, không hiện khoáng, vé, thảo (Ryan, 25/12/2026). Hình linh thạch gọi bằng `icon('gold',0)`, file là assets/sprites/moi/linh-thach.webp.
- Khổ màn hình chuẩn để thiết kế là 375×629, vẫn phải dùng được ở 320×568.

- Pháp bảo bản mệnh (Ryan duyệt 22/12/2026): mở ở Kết Đan, phải luyện, một món bản mệnh, tự tung chiêu. Chi tiết: Phap-bao-ban-menh.md.
- Công pháp (Ryan duyệt 24/12/2026): bỏ hẳn bốn công pháp cũ, có công pháp thì sát thương phải tăng rất nhiều. Sáu chiêu lớn tự tung, không có nút. Chi tiết: Cong-phap-Bi-tich.md.

## Boss
- Đúng 10 boss xoay vòng, mỗi con một bộ kỹ năng, chỉ số tăng dần theo tầng.

## Hết hiệu lực
- Kế hoạch làm lại màn nhập định và bản đồ Thiên Địa: Batch 18 đã bỏ tĩnh thất và nhập định khỏi Động phủ, game chuyển hẳn sang idle.

## Cách làm việc
- Ryan muốn kết quả cụ thể, tốn ít token, không đập đi làm lại.
- Deploy bằng Cloudflare Pages, kéo thả folder. Bản ở V6 dùng dist, LinhSon-Game chưa có bước xuất bản.
- 25/12/2026: Ryan chốt giao diện đợt 1: đáy gọn với nút Mở túi, tám ô đồ dời vào Nhân vật, Khí vận nằm trong túi, Vấn Đạo thu nhỏ, mỗi loại nút có hiệu ứng bấm riêng. Chi tiết: docs/Giao-dien.md
- 25/12/2026: Ryan duyệt đợt 2, 3, 4: mọi bảng thành cảnh hoặc hộp sẫm, Vẽ phù và Phù xuất chiến gộp làm một, lưu và nhập tiến độ dời về Thiết lập, Deploy gộp mã. Chi tiết: docs/Giao-dien.md
