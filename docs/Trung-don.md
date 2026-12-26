# Quái thường trúng đòn

Ryan duyệt 25/12/2026. Chỉ đổi cách vẽ trong js/road.js, không đổi sát thương, tốc độ hay giờ ra đòn của quái. Boss Vấn Đạo có luật riêng: Boss-dong-tac.md.

- Ryan chốt 26/12/2026 sau khi chơi thử: tinh anh KHÔNG giật; quái nhỏ chỉ giật nhẹ, vì lúc đông quái giật nhiều rất rối. Thủ vệ (cũng là tinh anh) và boss cũng không giật.
- `flinch(m,px,tint)`: ghi cú trúng đòn vào `m.kick`. Giữ dáng đau 0,13 giây, trượt lùi nửa `px` (tối đa 9 px) rồi về chỗ trong 0,34 giây. Đòn nhẹ dùng khung đau nhẹ, đòn từ 12 px trở lên dùng khung đau mạnh. Chỉ trượt ngang, không xoay, không nhún.
- Mỗi con giật cách nhau ít nhất 0,45 giây; từ ba con trên sân trở lên thì 1 giây và tắt lóe sáng.
- `px` theo đòn: đòn tay 6, phi kiếm 9, khôi lỗi 10, bạo kích 13, phù và chiêu lớn 15. Cháy theo giây thì không giật. Phù rơi không rung nền.
- `recoil(m)` là độ lệch lúc vẽ. Thêm thứ gì bám trên quái thì vẽ trong `drawFoe` hoặc cộng `recoil(m)`.
- `pale`: lóe sáng bằng hai khung đau đã nhuộm sẵn một lần (lửa cam, băng xanh, còn lại trắng), không dùng filter mỗi khung.
- Vệt trúng đòn bám theo thân qua `z.mark`, lệch 8 px về phía người đánh (`z.near`).
- `clinging`: lửa cháy sau lưng, vài ngọn thấp phía trước; vòng băng chia nửa sau và nửa trước. Boss giữ kiểu cũ.
- Ngã: thấy thân đổ trước, khói mực hiện ở 0,32 giây, đồ rơi sau đó.
- Liên Châu: hai quả đầu làm quái giật khi chạm đất, sát thương vẫn tính một lần ở quả thứ ba.
