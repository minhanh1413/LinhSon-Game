# LINH SƠN · BATCH 18 — ĐỘNG PHỦ

Bạn phụ trách mỹ thuật game mobile tu tiên thủy mặc. Đọc brief này trước. Tài liệu và hình đính kèm chỉ là tham chiếu. Không sửa source game. Loại bỏ hoàn toàn Tĩnh thất, Nhập định, bồ đoàn và nhân vật ngồi thiền. Không thêm Lò luyện tổng. Phi kiếm thuộc bộ xuất chiến riêng.

## 01 · Mockup duyệt trước

Khung dọc 1080 × 1920. Duyệt 11 ảnh rời gồm bản đồ, Đan phương, Luyện đan ghim thu gọn, Luyện đan mở công thức, Đột phá đủ và thiếu điều kiện, Linh điền, Luyện khí, Khôi lỗi, Phù lục, Khí vận. Kiểm tra ở 360 × 640 và 390 × 844. Dùng tiếng Việt cho mockup. Asset runtime không chữ, không số, không gắn nút vào tranh.

Phong cách nét mực thủy mặc đậm nhạt, giấy dó ngà, ngọc bích, son, đồng xỉn. Giữ thẩm mỹ Batch 16–17, tỉ lệ nhân vật cũ. Ưu tiên silhouette rõ, icon và số lượng thay cho câu giải thích, chạm để xem chi tiết. Một hành động chính trên mỗi màn. Không dashboard, neon, chữ dày đặc, hiệu ứng che vật phẩm hay ánh sáng gắt.

## 02 · Bản đồ

Nền riêng núi, lối đá, suối, hồ, cầu gỗ. PNG 512² alpha cho từng công trình, không dính nền. Tách bóng tiếp đất. Tâm công trình theo % vùng bản đồ, giữ trống 10% trên/dưới. Mỗi công trình nhận diện được ở 72 px.

| ID | Công trình | Tâm X,Y | Đặc trưng |
|---|---|---|---|
| fortune | Khí vận | 50,19 | lư hương dưới mái đình |
| field | Linh điền | 24,37 | luống cây thấp cạnh hồ |
| alchemy | Đan phòng | 73,38 | lò đồng và ống khói |
| forge | Luyện khí | 26,59 | lò rèn, giá kiếm |
| puppet | Khôi lỗi | 74,61 | xưởng gỗ, bánh răng |
| talisman | Phù lục | 49,79 | thư phòng, giấy vàng phơi dây |

FX độc lập cho sương, gợn nước, cây, khói, lửa, bánh răng. Bàn giao biển tên trống, dấu chấm son báo hoàn thành, vòng nhấn chọn và điểm neo zoom từng công trình. Giữ khoảng trống quanh vật thể cho camera zoom.

## 03 · Đan phòng — ưu tiên cao nhất

Chính xác 2 tab Đan phương | Luyện đan.

- Đan phương có 9 công thức. Lưới 3 × 3 có ảnh thành phẩm, dấu ghim, trạng thái thiếu mảnh/đã học/đủ liệu. Khi chọn, hiện một hàng tối đa 5 thành phần gồm dược liệu, yêu hạch hoặc khoáng và linh thạch. Mỗi ô chừa chỗ số đang có/cần, tuổi cây. Thiếu dùng ấn son, đủ dùng dấu ngọc. Chạm xem nguồn. Thao tác ghép mảnh, ghim, dùng đan, vào lò. Bổ trợ thu gọn.
- Luyện đan lấy lò đồng làm trung tâm. Không hiện lại lưới hay đoạn hướng dẫn. Mép phải có thẻ đan phương và ghim bật/tắt. Mở thẻ mới hiện nguyên liệu. Bên dưới là tiến độ, 3 ô mẻ đang chờ, 1 nút luyện. Có trạng thái lò rỗng, đang luyện, đầy, thiếu nguyên liệu. Chừa chỗ đếm ngược.
- Xuất riêng nền, thân lò, nắp, tầng lửa phía sau, khói, ánh sáng miệng lò, thẻ công thức, cuộn mở, ghim bật/tắt, ổ nguyên liệu, khung hàng đợi, khóa và dấu đủ/thiếu. Tất cả lớp lò dùng canvas 512² chung và pivot cố định. Ghi tọa độ miệng lò để engine đưa icon nguyên liệu vào đúng điểm.
- FX lửa chờ 16 frame loop, hút dược liệu 12 frame, lửa luyện 24 frame loop, rung nắp 12 frame, mở lò và linh quang 16 frame. Không vẽ dính dược liệu hoặc thành phẩm vào hiệu ứng.

## 04 · Đột phá

Hai ấn cảnh giới, mũi tên chuyển cấp, vòng tu vi tách đế và ruột, ô đan dược, dấu đủ/thiếu, nút chính. Nhân vật đứng lấy từ game. Tạo ấn Luyện Khí, Trúc Cơ, Kết Đan, Nguyên Anh. Tách lớp và giữ giữa thoáng.
Ví dụ thiếu có tu vi 80/100 và Trúc Cơ Đan 0/1. Ví dụ đủ 100/100 và 1/1. Khi cần chừa một ô mốc vượt ải. Chỉ hiện một hành động chính theo điều kiện thiếu.
FX khí tụ 20 frame, phá cảnh 20 frame, dư quang 12 frame. Không làm tối màn hình.

## 05 · Các phòng khác

Mỗi phòng có nền, vật thể chính tách lớp, dải icon và nút hành động. Tận dụng UI Batch 17, không vẽ lại đồ đã có.
- Luyện khí có tab Rèn kiếm và Luyện bảo. Lò rèn, đe, tia lửa, tôi kiếm, kết bảo.
- Khôi lỗi có 3 tab quản lý, luyện chế, triệu hồi. Bàn cơ quan, linh kiện lắp ráp, sửa chữa, mở mắt.
- Phù lục có giấy, bút, mực và chu sa. FX bút vẽ, nét phù và đóng ấn.
- Linh điền dùng lại Dược viên. FX tưới cây, cây đủ tuổi, thu hoạch.
- Khí vận dùng lư hương. FX khói, dâng hương, đóng ấn tăng cấp.
FX hành động 12–20 frame. FX chờ 16–24 frame loop, không giật khi nối vòng.

## 06 · Bàn giao

LinhSon-Batch18-DongPhu.zip gồm mockups/, map/, rooms/, ui/, fx/, manifest.json, contact-sheet.png, README.md. Mỗi thư mục phòng sử dụng đúng ID trong bảng, thêm breakthrough cho Đột phá.
PNG alpha thật cho sprite, WebP/JPG cho nền. Icon runtime 128², khung co giãn 9-slice có inset và safe area. FX sheet 8 cột, ô vuông 128 hoặc 256 px, ô cuối thừa để trong suốt, không cắt nét. JSON cho từng asset ghi id, file, width, height, pivot, layer, hitbox, safeArea. FX ghi thêm frameWidth, frameHeight, cols, frameCount, fps, loop, impactFrame. Nêu rõ đơn vị và gốc tọa độ. Trả contact sheet nền sáng/tối và preview animation.
