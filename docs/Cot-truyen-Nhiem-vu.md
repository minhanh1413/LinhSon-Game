# Linh Sơn · Cốt truyện và nhiệm vụ chính tuyến

Nguồn: chat ChatGPT "Đề xuất cốt truyện" (21 và 22/12/2026). Ryan đã yêu cầu thu gọn: main quest tới Nguyên Anh là đủ. Bản 5 chương 75 ải trước đó không dùng nữa. Phần "Khớp với game" do Claude đối chiếu với code ngày 22/12/2026. Chưa nhiệm vụ nào trong bảng được code theo thiết kế này.

## Mạch truyện

Một thiếu niên nhặt được chiếc bình xanh có khả năng thúc linh thảo lớn nhanh, từ đó bước vào con đường tu tiên. Trúc Cơ xong, tài nguyên ngày càng khan hiếm, ma đạo xâm nhập. Kết Đan thành công thì cổ truyền tống trận khởi động, đưa nhân vật tới Loạn Tinh Hải. Ở đó luyện pháp bảo bản mệnh, vào Hư Thiên Điện tìm đường ngưng anh. Muốn thành Nguyên Anh phải thắng Tâm Ma, một bóng mực mang chính hình dáng và bộ đồ của người chơi.

Mạch dài hơn, chỉ để tham khảo khi mở rộng: trở về Thiên Nam suy tàn, linh khí cạn dần, chiếc bình là mảnh vỡ của cổ vật từng duy trì linh khí thế giới, kết thúc bằng phi thăng.

## Lời dẫn từng chương

- **I. Phàm nhân nhập đạo:** Tiên phàm cách biệt, một bước vào tiên môn, từ đây không còn đường quay lại.
- **II. Tiên lộ gian nan:** Trúc Cơ thành công, thọ nguyên tăng trưởng. Thế nhưng con đường phía trước ngày càng gian nan, tài nguyên tu luyện cũng ngày càng khan hiếm.
- **III. Phong vân hải vực:** Cổ truyền tống trận vô tình khởi động. Khi tỉnh lại, trước mắt chỉ còn một vùng biển vô tận, linh khí xa lạ và vô số yêu thú chưa từng thấy.
- **IV. Nghịch thiên ngưng anh:** Kim Đan đã đạt cực hạn. Muốn tiến thêm một bước, trước hết phải tự tay phá vỡ thành quả tu luyện suốt mấy trăm năm.
- **Kết:** Kim Đan vỡ, Nguyên Anh sinh. Từ nay, dù nhục thân tiêu tán, nguyên thần vẫn có thể tồn tại giữa thiên địa.

## Đã code: nhiệm vụ 01 đến 15 (22/12/2026)

Nguồn chuẩn là js/quests.js. Ryan chốt: nhiệm vụ chỉ dẫn hướng, người chơi phải tự cày đồ và đánh boss, không được chạy thẳng lên Kết Đan. Vì vậy thưởng chỉ là nguyên liệu nhỏ, không có tu vi hay đan, và đan phương chỉ thưởng vài mảnh. Khác bảng dưới:

- 04: Thanh Trúc Lâm độ sâu 3 và thắng ải 1. 05: mở map 6 (đếm từng độ sâu của bản đồ đang mở) và thắng Vấn Đạo ải 3. 07: hạ 5 yêu tinh anh ở Trúc Cơ Bí Cảnh. 08: mở thêm 3 luống linh điền.
- 10: học 1 công pháp hoặc nâng khôi lỗi cấp 3. 11: thắng ải 4 (Xích Diệm) và ải 7. 13: diệt 300 yêu tính từ lúc nhận và thắng ải 11.
- Save cũ đã Trúc Cơ bắt đầu từ 07, đã Kết Đan thì coi như xong. Phần bỏ qua không phát thưởng.
- Nhiệm vụ không khóa đột phá. Đột phá vẫn cần đủ map, tu vi và đan như trước.

## 30 nhiệm vụ

Khớp: **Có** là game đã có cơ chế, chỉ cần nối nhiệm vụ. **Chỉnh** là lệch với game hiện tại. **Thiếu** là phải làm nội dung mới.

| ID | Nhiệm vụ | Điều kiện | Thưởng / mở khóa | Khớp với game |
|---|---|---|---|---|
| 01 | Sơ nhập tiên môn | 6 khoáng thạch | Luyện khí cụ | Có |
| 02 | Thanh kiếm đầu tiên | Rèn và đeo 1 phi kiếm | Ngự kiếm thuật | Có |
| 03 | Dẫn khí nhập thể | Luyện và dùng Tụ Khí Đan | Công pháp cơ bản | Có |
| 04 | Tiểu thí thân thủ | Thắng Sơn Nhạc | Luyện đan | Có, Vấn Đạo ải 1 |
| 05 | Thanh Vân trừ ma | Vượt ải 5, thắng Ma Tôn | Đan phương Trúc Cơ | Chỉnh. Ma Tôn giờ ở Vấn Đạo ải 10, mở map không cần boss. Đề xuất chỉ yêu cầu mở map 6 |
| 06 | Trúc Cơ | 100 tu vi, đột phá | Trúc Cơ sơ kỳ | Có. Thay 3 dược liệu bằng 1 Trúc Cơ Đan |
| 07 | Ngự kiếm phi hành | Tới Hoàng Phong Cốc | Phi hành | Chỉnh. Bản đồ di chuyển cũ không còn nạp trong game |
| 08 | Khai mở động phủ | Khai khẩn dược viên | Dược viên, lục bình | Có |
| 09 | Linh thảo sơ thành | Trồng, thu 10 linh thảo | Bồi Nguyên Đan | Có, cần bộ đếm |
| 10 | Bách nghệ tu tiên | 1 kỹ năng lên cấp 3 | Tàn quyển công pháp | Chỉnh. 4 công pháp hiện không có cấp. Đề xuất nâng khôi lỗi hoặc học thêm 1 công pháp |
| 11 | Huyết Sắc thí luyện | Thắng Cửu Vĩ Yêu Hồ | Đan phương Kết Kim Đan | Chỉnh. Không có trong 10 boss mới. Đề xuất dùng Xích Diệm, cũng là hồ yêu |
| 12 | Trúc Cơ trung kỳ | Đạt trung kỳ | Thưởng khác | Có. Bỏ thưởng thần thức vì đã chốt thần thức chỉ tăng theo đại cảnh giới |
| 13 | Ma đạo xâm nhập | 300 yêu ma, 1 thủ lĩnh | Nguyên liệu luyện khí | Chỉnh. Chưa có thủ lĩnh ma đạo, dùng 1 boss Vấn Đạo nhóm Trúc Cơ |
| 14 | Trúc Cơ đại thành | Đại viên mãn, có Kết Kim Đan | Mở đột phá | Có |
| 15 | Kim Đan đại đạo | Đột phá Kết Đan | Pháp bảo | Có |
| 16 | Lưu lạc hải ngoại | Tới Loạn Tinh Hải | Khu vực mới | Thiếu map |
| 17 | Hải thú hung mãnh | 100 hải thú | Yêu đan | Thiếu quái biển |
| 18 | Pháp bảo bản mệnh | Đủ nguyên liệu luyện chế | Lò pháp bảo | Có |
| 19 | Bách luyện thành bảo | Luyện 1 pháp bảo | Kỹ năng pháp bảo | Có |
| 20 | Thần thông sơ hiện | Kích hoạt pháp bảo 10 lần | Linh thạch | Có, cần bộ đếm |
| 21 | Kết Đan trung kỳ | Đạt trung kỳ | Thưởng khác, không thần thức | Có |
| 22 | Ngoại tinh hải | Thắng Giao Long | Nguyên liệu quý | Thiếu boss |
| 23 | Cổ tu di tích | 3 mảnh cổ đồ | Hư Thiên Điện | Thiếu vật phẩm |
| 24 | Hư Thiên bí cảnh | Vượt 3 tầng bí cảnh | Tàn quyển Ngưng Anh | Thiếu bí cảnh |
| 25 | Kết Đan hậu kỳ | Đạt hậu kỳ | Công pháp cao cấp | Có mốc, chưa có công pháp cao cấp |
| 26 | Tranh đoạt dị bảo | Thắng thủ lĩnh Hư Thiên Điện | Đan phương Ngưng Anh | Thiếu boss |
| 27 | Kim Đan viên mãn | Đại viên mãn | Mở điều kiện ngưng anh | Có |
| 28 | Chuẩn bị ngưng anh | Luyện Ngưng Anh Đan | Tâm Ma Kiếp | Có |
| 29 | Tâm ma vấn đạo | Thắng Tâm Ma | Mở đột phá | Thiếu chế độ đấu bản sao |
| 30 | Phá đan thành anh | Đột phá | Nguyên Anh sơ kỳ | Có |

Tổng: 18 có, 5 chỉnh, 7 thiếu nội dung.

## Quy tắc nhiệm vụ

- Mỗi lúc chỉ hiện 1 nhiệm vụ chính. Bấm vào điều kiện còn thiếu thì đi thẳng tới chỗ cần làm.
- Tự nhận, tự hoàn thành, tự nhận thưởng. Việc đã làm từ trước được tính luôn. Save đã Trúc Cơ tự xong 01 đến 06.
- Không ép theo kiếm, phù hay khôi lỗi. Không yêu cầu phẩm chất phụ thuộc may rủi.
- Không khóa tăng tu vi. Chỉ khóa đột phá đại cảnh giới ở mốc quan trọng.
- Không ngắt tự đánh khi xong nhiệm vụ thường. Dẫn truyện ngắn, chỉ ở mốc lớn, bỏ qua được.
- Tâm Ma: dùng đúng bộ đồ người chơi, nền trắng đen, thua được thử lại và không mất đan.

## Lưu ý

Hàn Lập, Loạn Tinh Hải, Hư Thiên Điện, Thanh Trúc Phong Vân Kiếm là tên trong Phàm Nhân Tu Tiên. Nên đổi tên riêng trước khi phát hành thương mại.
