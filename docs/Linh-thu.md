# Linh Thú Viên

Mở ở Trúc Cơ, và chỉ khi `assets/sprites/moi/` có hình dáng nhỏ của ít nhất hai loài (`thu-<loài>-nho`). Trước đó mọi lối vào đều ẩn.

| File | Việc |
|---|---|
| `js/linh-thu.js` | Luật và số liệu, không đụng DOM. Lưu ở `s.thu` |
| `js/thu-hinh.js` | Tìm hình, nhuộm hệ, vẽ một ô |
| `js/thu-vien.js`, `css/linh-thu.css` | Màn nuôi, tab 30. Lệnh bấm dạng `thu:<lệnh>:<số>` |
| `js/thu-tran.js` | Linh thú ra trận |
| `js/thu-choi.js` | Đồ chơi, ổ ngủ trong sân: chỗ đặt (`SAN`), từng trò là một chuỗi bước (`TRO`), quả bóng |
| `js/thu-keu.js`, `assets/audio/thu-keu.js` | Tiếng kêu từng loài. Nguồn CC0 ở `assets/audio/thu-keu-NGUON.md` |
| `tools/son_thu.py` | Tách phần đỏ son để nhuộm. Chạy sau `tools/nen_anh.py` |
| `tests/linh-thu.js` | 100.000 lượt phối, save hỏng, save cũ |

## Màn nuôi
Sân chiếm cả màn, không có thanh menu riêng (Ryan chốt 25/12/2026).
- Chạm một con: bóng nút nổi trên đầu nó và đi theo nó, có thanh lớn, Ra trận, Cho ăn, Phối (con non: Tiêm), Hồ sơ. Mọi việc còn lại của con đó nằm trong Hồ sơ.
- Ô Ra trận ở góc trên cho biết con nào đang theo chủ, chạm vào để chọn. Con non bị khóa và nói rõ còn thiếu mấy phần ăn.
- Ổ ấp mở kho trứng, tổ phối mở phối giống, máng bật chế độ thả đồ ăn. Ba nút tròn: đổi khu, đàn, lục.
- Cỡ thân tính ở `lon()`: con non to dần theo từng phần ăn, con đã lớn nhích theo tầng, sang cảnh thì to hẳn.

## Vòng chơi
- Lần đầu vào nhận hai trứng khác loài và 12 linh thực. Trứng mua 3.000 linh thạch.
- Ấp 15 phút, hai ổ. Con non ăn 4 phần thì lớn, mỗi phần 5 phút (đúng khu nhanh hơn 20%). Phối 30 phút, tốn 4 linh thực, cha mẹ nghỉ 30 phút.
- Tới khi có con lai đầu tiên: ấp 1 phút, ăn 1 phút, phối 10 phút.
- Linh Cốc gieo ở linh điền bằng một hạt bất kỳ, 30 phút thu 4. Trong `p.plants` là cây mã 12 (`LinhCraft.COC`), không có ô trong `herbs`, `seeds`. 4 Linh Cốc, 2 thảo vụn, 1 linh thảo thường nấu ra 4 linh thực.

## Huyết mạch
Lưu theo phần nghìn. Sức thú nhân `1 + 2 × (huyết mạch)^1,4`.
- Trứng mua: 70% ra 5 đến 15%, 25% ra 16 đến 25%, 5% ra 26 đến 35%.
- Với m là trung bình cha mẹ (%): cơ hội vượt = lớn hơn trong 35% và 95% − 0,65 × m; vượt thì cộng 15 đến 24 nhân (1 − 0,45 × m/100). Trượt ba lần thì lần sau chắc vượt. Không bao giờ thấp hơn con kém hơn trong hai cha mẹ.
- Rút tinh huyết: mỗi con lớn một ống một ngày, không mất gì. Tiêm con non tối đa ba ống, mỗi ống +1 đến 2%, bạo huyết 10% cho +4 đến 6%. Vuốt ve ba lần thì cơ hội bạo huyết gấp đôi. Ống kém con non quá 10% thì tác dụng còn nửa.
- Dưỡng huyết: 5 lần mỗi con, mỗi lần một linh thảo từ 50 năm.
- Thả về rừng nhận một gen thiên phú, ghép được cho con non.
- Mô phỏng 1.000 người chơi: 80% khoảng đời 6, 100% khoảng đời 8, ngày thứ ba.

## Cảnh giới
Luyện Khí lên Trúc Cơ: ăn 6 phần, 60 khoáng Hạ, 1 linh thảo 50 năm. Trúc Cơ lên Kết Đan: ăn 12 phần, 120 khoáng Trung, 1 linh thảo 100 năm. Kết Đan lên Nguyên Anh: ăn 24 phần, 40 khoáng Thượng, 1 linh thảo 500 năm. Thú không vượt cảnh giới của chủ.

Từ Nguyên Anh, thú ra trận thì hóa chân thân: đứng sau lưng chủ, to hơn, đòn và đạn cũng to hơn. Trong sân vẫn là dáng oai.

## Dạng quý
Lưu bằng `quy: 1` trên con hoặc trứng, sách ở `s.thu.quy`, số lần hụt ở `s.thu.hut`.

| Dạng | Cha mẹ | Con phải ra |
|---|---|---|
| Lôi Long | Tiểu Long × Hồ Ly | Tiểu Long hệ Kim |
| Băng Phượng | Tiểu Phượng × Tiểu Long | Tiểu Phượng hệ Thủy |
| Cửu Vĩ Thiên Hồ | Hồ Ly × Tiểu Phượng | Hồ Ly hệ Hỏa |

Khi loài và hệ đã khớp: 20%. Có một cha hoặc mẹ cùng dạng quý thì 40% và không cần đúng cặp, cả hai thì 70%. Hụt 5 lần khớp thì lần sau chắc chắn. Chưa có hình của dạng nào thì dạng đó không ra.

## Trong trận
Đúng một con kết khế. `hit` và `bondStrike` trong road.js gửi mọi sát thương vào hai kho của thú: nửa cho đòn thường, nửa cho chiêu đánh. Thú trút kho × `phan`, không tính giáp lần nữa. Đòn của thú không quay lại kho, cũng không nuôi chiêu lớn hay bản mệnh. Không có trần đóng góp (Ryan chốt 25/12/2026).

`phan` = 30% × huyết mạch × (1 + 5% mỗi tầng) × Kim 1,08 × Hung Linh 1,12 × 0,75 mỗi cảnh thú kém chủ. Đo cùng cảnh: huyết mạch 30% góp thêm khoảng 50% sát thương của chủ, 60% góp 80%, 100% góp 150%. `do` (sức hộ chủ) tính tương tự với gốc 15%, theo căn bậc hai của huyết mạch, trần 35%.

- Đòn thường mỗi 1,5 giây: đạn linh lực bay từ thú tới địch, Gấu Trúc thì quét gậy.
- Chiêu đánh và chiêu hộ chủ có ngay từ Luyện Khí, tên chiêu nổi trên đầu thú.

| Loài | Chiêu đánh | Chiêu hộ chủ |
|---|---|---|
| Tiểu Long | Long Đằng, 7 giây: cả kho vào một địch | Long Uy, 12 giây: phá giáp 3 địch, 5 giây |
| Tiểu Phượng | Linh Hỏa Vũ, 8 giây: ba địch, mỗi con nửa kho; một địch thì 85% | Niết Bàn, 14 giây: hồi máu khi chủ dưới 85% |
| Hồ Ly | Mê Hồn, 8 giây: 60% kho, con khác 25%, địch chịu thêm 80% × phan trong 4,5 giây | Mộng Yểm, 13 giây: ru ngủ 3 địch 1,4 giây, boss chậm 1,5 giây |
| Cáo | Cuồng Diệp Trảm, 8 giây: như Linh Hỏa Vũ | Lạc Diệp Thuẫn, 12 giây: giáp 7 giây |
| Gấu Trúc | Thái Cực Chưởng, 8 giây: cả kho vào một địch | Trúc Thể, 13 giây: hồi 35% sức của nó và giáp cho chủ |
| Lôi Long | Cửu Thiên Lôi, 7 giây: 120% kho, lan 35% sang hai con cạnh | Lôi Uy, 11 giây: như Long Uy |
| Băng Phượng | Huyền Băng Vũ, 8 giây: ba địch mỗi con 60%, một địch thì cả kho; chịu thêm 35% × phan trong 3,5 giây | Băng Tâm Giáp, 12 giây: giáp 7 giây |
| Cửu Vĩ | Cửu Vĩ Linh Hỏa, 8 giây: 75% kho, các con khác 35%, chịu thêm 80% × phan trong 4,5 giây | Thiên Hồ Chúc, 13 giây: hồi máu |

Hệ: Mộc hồi 1,5% máu mỗi chiêu đánh, Thổ thêm giáp 1,5%, Hỏa +10%, Kim +8%, Thủy hồi chiêu nhanh 8%.

### Gấu Trúc
Từ Trúc Cơ mới ra trận (`ra: 2`, Ryan chốt 25/12/2026); save cũ đang để con non hơn ra trận thì nó tự về vườn, nút ra trận ghi "Cần Trúc Cơ". Nó giữ ô đầu của hàng trước, chịu thay chủ `14% + do × 45%` đòn, trần 38%. Đỡ thì mất sức; hết sức lùi về cạnh chủ nghỉ 12 giây rồi ra lại với 60%.

### Chỗ đứng
Các con khác đứng cạnh chủ (`NHA`), chân thân đứng sau lưng. thu-tran.js và road.js báo cho đội khôi lỗi qua `squad.guard` (bề rộng Gấu Trúc đang chặn, 0 nếu không) và `squad.canh` (0 không có thú cạnh chủ, 1 dáng thường, 2 chân thân); khoi-tran.js tự xếp khôi lỗi tránh ra. Ô của Gấu Trúc lấy từ `squad.spot()`.

### Giới hạn khi cân
Đồ vừa tầm và huyết mạch 60% vẫn thua boss trên một đại cảnh giới (ải 21, 31, 61). Huyết mạch 100% thì được phép thắng ở một số ải.

## Hình
Ô 256, chân y = 208, giữa x = 128, mặt sang phải.
- `thu-<long|phuong|ho|cao|truc>-<nho|lon|oai>` và `thu-<loi-long|bang-phuong|cuu-vi>`: 8 × 9. Đứng, đi, ăn, ngủ, chiêu, bị nhấc (gáy ở 128, 64), rơi, được vuốt ve, mừng. Hình vẽ giao thành hai tờ (tờ chính và `-vui`), nối bằng `tools/noi_thu.py` để ít file.
- `thu-<con>-than`: chân thân, 8 × 5 ô 384, chân y = 312. Thủ thế, lao tới, đòn thường, tuyệt kỹ, hóa chân thân.
- `thu-dan` (đạn, lặp, bay sang phải), `thu-no` (nổ): 8 × 8, hàng theo Long, Phượng, Hồ, Cáo, Gấu Trúc, Lôi Long, Băng Phượng, Cửu Vĩ. `thu-ho`: 8 × 5, hồi máu, giáp, phá giáp, ru ngủ, khiên của Gấu Trúc.
- `thu-danh-<long|phuong|ho|cao|quy>` (8 × 6) và `thu-danh-truc` (8 × 8): động tác đánh và hộ chủ, hàng tính ở `drawDanh`. Thiếu thì dùng hàng chiêu của tờ chính.
- `thu-quy`: 8 × 5. Ba chiêu của dạng quý, lên cảnh giới, trứng quý.
- `vuon-do` (4 × 3 ô 512) và `vuon-dong` (8 × 5 ô 256): đồ trong sân, đặc tả ở gói vẽ 60. Thiếu thì sân không có đồ. Bệ nằm, bệ leo, tấm ván xích đu chỉnh theo hình ở `SAN`, `TRO`, `GHE`.
- `son-...`: khuôn phần đổi màu, do `tools/son_thu.py` tạo, đừng vẽ tay.
- `thu-nen-lam`, `thu-nen-tri`, `thu-trung` (8 × 3), `thu-phoi` (4 × 4 ô 512), `thu-bao-huyet` (8 × 4), `thu-chieu` (8 × 5), `icon-thu` (4 × 4), `linh-coc` (4 × 1), `nha-linh-thu` (nhà trên bản đồ động phủ).
- `canh` 2 dùng dáng lớn, 3 dùng dáng oai; thiếu tờ thì lùi về dáng nhỏ hơn. Dạng quý chỉ có một dáng.

## Tiếng kêu
Mỗi loài bảy hành động: `nhac`, `roi`, `vuot`, `mung`, `an`, `ngu`, `chieu`; ba hành động `nhac`, `vuot`, `mung` có hai bản thay nhau. Một file cho cả 50 tiếng, chỉ tải khi mở Linh Thú Viên hoặc có thú ra trận. Theo nút tắt hiệu ứng âm thanh chung. Con từ Trúc Cơ (`canh` 2) giọng trầm hơn 16%. Sửa tiếng: `build.py` ở kho file dự án, thư mục `linh-thu/tieng`.

## Chưa làm
Tổ phối thứ hai.
