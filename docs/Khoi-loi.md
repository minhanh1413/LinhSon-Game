# Khôi lỗi: đội nhiều con, sao, bộ, triệu hồi

Vào game 24/12/2026. Ryan duyệt 22:35 cùng ngày, kèm bốn ý: giảm vé rơi và có trần mỗi ngày; hai ba con hóa hình khi lên cảnh giới; quạ không cầm nỏ; số con ra trận tùy thần thức, vẽ nhỏ lại, con đánh gần chỉ to lên khi đã áp sát (ý cuối này Ryan đổi ngày 25/12: cỡ cố định, xem Chỗ đứng trong trận).

| File | Việc |
|---|---|
| js/khoi-loi.js | Bảng 16 con, giá, tỷ lệ, trần rơi, điểm danh, đổi save cũ, mọi phép tính (`P.khoi`) |
| js/khoi-tran.js | Trong trận: chỗ đứng, áp sát, cỡ vẽ, đòn, chiêu, hợp kích, máu, gãy và lắp lại |
| js/khoi-xem.js, css/khoi-loi.css | Màn Khôi lỗi (từng con), Đội và bộ, Triệu hồi, thẻ Điểm danh ở Hành trình |
| tests/puppets.js, tests/cong-phap.js | Luật và cân bằng |

## Luật

- Sao tối đa theo bậc: Bạc 5, Lục 10, Lam 15, Tím 20, Cam và Đỏ 25. Năm sao một cảnh giới, không vượt cảnh giới chủ nhân. Mỗi sao mở 4 cấp.
- Sức đòn `1 + 0,016 × (cấp - 1) + 0,05 × (sao - 1)`. Chiêu riêng mở ở 3 sao.
- Thần thức mỗi con theo bậc: 2, 3, 4, 5, 6, 8. Không có giới hạn số con khác.
- Hộ vệ nhận thay sát thương, cộng cả đội tối đa 65%. Phần nhận thay trừ vào máu của chúng. Gãy thì 20 giây lắp lại, riêng Vấn Đạo thì nghỉ hết trận. Không còn độ bền và sửa chữa.
- Chỉ con có chắn đòn mới có máu và gãy, các con khác không nhận đòn. Song Đao Vệ có ô bị động Vô Ảnh Bộ nói rõ điều đó (Ryan, 25/12/2026), không cộng sức mạnh; bảng `NE` trong js/khoi-loi.js.
- Bộ tính theo số con đang ra trận, mốc 2, 3, 4. Bốn con có hợp kích mỗi 20 giây.
- Con nghỉ góp 0,2% đòn khôi lỗi cho mỗi sao.
- Nguyên liệu: linh kiện (một loại, lên cấp), mảnh của đúng con (lên sao), khoáng và lõi (thăng cảnh ở sao 6, 11, 16, 21). Trùng bản vẽ được 30 mảnh; con đã đủ mảnh thì đổi ra linh kiện. Đúc 3 mảnh, hai lượt mỗi ngày.
- Triệu hồi bằng Cơ Lệnh (`s.lenh`): 42 / 30 / 17 / 8,5 / 2,2 / 0,3%. Cam chậm nhất 60 lượt, Đỏ 400. Cam trượt con đang chọn một lần thì lần sau trúng.
- Bậc chưa có con nào có hình thì phần tỷ lệ dồn xuống bậc dưới.

## Vé

- Vé tham ngộ rơi 1% mỗi yêu (trước 2%), tối đa 30 một ngày. Cơ Lệnh 0,4%, tối đa 8. Treo máy còn 6% của mức đó và chung trần.
- Điểm danh bảy ngày, thắng ải Vấn Đạo lần đầu, nhiệm vụ không tính vào trần. Mã quà và sự kiện sau này gọi `P.khoi.grant({ve,lenh})`. Mã quà thật cần server kiểm, nếu không ai đọc code cũng thấy mã.
- Ngày tính theo giờ máy người chơi, không lùi được. Chỉnh đồng hồ tới trước vẫn lách được, muốn chặn cũng cần server.

## Chỗ đứng trong trận

- Hai phe cách nhau một vạch (`LINE` trong js/khoi-tran.js; khi đánh thủ vệ thì vạch tính theo chỗ đứng của nó). Quái dừng ở vạch, không đi xuyên qua khôi lỗi.
- Mỗi khôi lỗi một ô (`RANK`), mỗi quái một ô (`FOES`). Con Hộ luôn xếp trước. Ba con cận chiến đầu giữ hàng trước, con sau tới lượt mới lao lên rồi về chỗ.
- Tinh anh, thủ lĩnh chiếm cả hàng trước. Hàng trước trống thì quái hàng sau bước lên. Từ 3 quái vẽ còn 88%, từ 5 quái còn 78%.
- Không còn khôi lỗi cận chiến nào thì quái đi tới sát nhân vật như cũ.
- Cỡ vẽ cố định suốt trận, không phình ra khi áp sát (Ryan, 25/12/2026): con đánh xa cạnh chủ nhân 36, con cận chiến phía trước 78, hoặc 66 khi có trên 5 con cận chiến. Sửa ở `BE`, `LON`, `DONG`.
- Linh thú: js/thu-tran.js đặt `squad.guard` (bề rộng thân con đang đỡ đòn ở ô đầu, chỗ là `squad.spot()`) và `squad.canh` (0, 1 dáng thường, 2 chân thân) để khôi lỗi tự nhường chỗ.
- Vẽ theo chiều sâu, con đứng thấp hơn vẽ sau. Thanh máu vẽ sau cùng.

## Hình

Đủ 16 con và ba con hóa hình từ 25/12/2026. Tất cả ở assets/sprites/moi, đặc tả ở khoi-loi/dat-ve.

- `khoi-NN` (8 × 5, ô 256; hàng đứng, đi, đánh, chiêu, gãy; chân ở 81,25% chiều cao ô). `khoi-NN-h2`, `-h3`: hình ở Kết Đan và Hóa Thần của Kim Sư 08, Kỳ Lân 18, Chu Tước 19.
- `khoi-dan` đạn, `hk-*` hợp kích, `co-lenh`, `icon-khoi`, `icon-khoi-chieu`, `khoi-nen`, `khoi-dai`.
- `icon-khoi-mat` (8 × 3 ô 128): chân dung cắt từ khung đứng đầu tiên. Vẽ lại con nào thì cắt lại ô của con đó.
- Tờ con rối, đạn và hợp kích không tải lúc mở game. Chỉ tải tờ của đội đang ra trận (`squad.art`) và con đang mở xem.
- Màn Khôi lỗi ít chữ, ý nghĩa nằm ở icon, theo bố cục Linh Thú của Tiểu Yêu Tầm Đạo mà Ryan gửi.

## Số đo

- Save cũ: cấp cũ N thành N sao, 4N cấp. Đòn gốc của Linh Cung, U Ảnh, Kim Sư giảm khoảng 27% vì có thêm chiêu và ra được nhiều con.
- Người chơi thường (nguoi-thuong.js, 2 giờ một ngày): Trúc Cơ 0,9 giờ, Kết Đan 11,2 giờ, trước khi đổi là 1,0 và 12,0.
- Đo trên boss vừa tầm, đội mạnh nhất (Thiên Tướng, Song Đao Vệ, Linh Cung, Cương Giáp) và đã có đủ 16 con: nhanh hơn lối chậm nhất 2,1 đến 2,3 lần. Trần là 2,4 lần, tests/cong-phap.js giữ con số này.
