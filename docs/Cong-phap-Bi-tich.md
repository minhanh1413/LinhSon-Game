# Công pháp theo bộ

Ryan duyệt 26/12/2026, thay hẳn bảy dòng sách 41 trang của ngày 24/12. Dữ liệu và luật: `js/bi-tich.js`. Lối đánh trong trận và hình: `js/bo-tran.js`. Chiêu chủ động: `js/chieu-lon.js`. Giao diện: `js/doc-sach.js`, `css/bi-tich.css`. Test: `tests/bi-tich.js`, `tests/nghe.js`, `tests/cong-phap.js`.

## Vòng chơi
1. **Tham ngộ** bằng vé, chọn bộ trước, 65% ra đúng bộ đó. Ra một tàn quyển (Trắng 52%, Lục 29%, Lam 15%, Tím 4%) hoặc 0,8% ra quyển Cam, lượt 80 chắc được. Nhiệm vụ và quà ải cũng cho sách. Sách nằm trong túi.
2. **Đọc**. Tàn quyển học một skill lẻ, đọc thêm thì tăng trọng, tối đa 5. Quyển Cam học trọn 8 skill ở trọng 3 và có Chân ý; quyển thứ hai (Kết Đan) lên Đỏ, đủ trọng 5. Học đủ 8 skill bằng tàn quyển thì hợp thành quyển Cam. Bậc đọc được theo cảnh giới: Luyện Khí tới Lam, Trúc Cơ tới Tím và Cam.
3. **Vận công** quanh nhân vật: Luyện Khí 2 ô bị động, từ Trúc Cơ 6 bị động và 2 chủ động. Mỗi bộ cấu hình có `phap = {bi, chu, tam}`.
4. **Chân ý** là lối đánh riêng của bộ, cần có quyển Cam và đang đeo từ 4 skill cùng bộ. Một lúc một Chân ý.
5. Tàn quyển thừa: hai quyển đổi một vé.

Ai cũng có sẵn Ngưng Nguyên. Tầng 2 tặng tàn quyển Huyền Chưởng, tầng 11 mở kệ, nhiệm vụ Ngự kiếm phi hành sau Trúc Cơ tặng quyển Cam tự chọn, ải 10, 20, 30 tặng tàn quyển.

## Sáu bộ
| Bộ | Lối | Chân ý |
|---|---|---|
| Phân Thần Ngự Kiếm Lục (`than`) | nhiều kiếm | Phân thân điều khiển kiếm 8 giây, nghỉ 10 giây (Ryan: có thời hạn, không chạy suốt trận) |
| Thôn Hồn Huyết Kiếm Kinh (`hon`) | một kiếm | Địch chết thành hồn, hồn (`s.sach.hon`, tối đa 100) nuôi huyết kiếm |
| Lạc Anh Mê Tâm Quyết (`hoa`) | tay không | Đủ 5 cánh hoa thì nở, địch bị mê đánh đồng bọn |
| Huyền Nguyên Hóa Linh Kinh (`huyen`) | đòn tay | 10 lớp linh áp thì nổ |
| Huyền Hỏa Phù Kinh (`phu`) | phù | Hỏa ấn dưới đất nổ dây chuyền |
| Mộc Cơ Linh Kinh (`moc`) | khôi lỗi | Giật tơ, đòn kế tiếp của một khôi lỗi mạnh thêm |

Bốn skill thưởng tay không (cờ `bare`): Không Thủ, Vô Kiếm Tâm, Vạn Hoa Quy Tâm, Đoạn Kiếm Minh Tâm. Ryan yêu cầu: chỉ là skill thêm, người chơi vẫn đeo phi kiếm được, khi đó bốn skill này không có tác dụng.

Mười hai chiêu chủ động tự tung, không có nút: gom một phần sát thương đòn thường cùng lối rồi trút ra một lần, chỉ khi gặp boss, tinh anh hoặc từ 3 địch. Khung chạm và nhịp ở `ChieuLon.list`.

## Sức mạnh
- Cấp của lối cộng 25, 50, 100, 150, 220, 300% ở cuối mỗi bậc, có hay không có công pháp cũng vậy.
- Lối tay, phù, khôi lỗi, một kiếm mạnh thêm theo thần thức để trống (`SPARE`).
- Khai Thức cộng thần thức không quá một phần tư trần gốc. Máu boss theo `bulk`.
- Đo với đồ vừa tầm: cả sáu bộ qua ải 10, 20, 30, 60 và chặn ở ải 11, 21, 31, 61; đồ đỉnh thì qua. Giữa các bộ chênh không quá 2 lần thời gian. Tàn quyển chắp vá được khoảng 70% sức quyển Cam. Không vận công thì đánh ải 20 lâu gấp hơn 2,5 lần.
- Chưa mô phỏng lại nhịp vé nhiều ngày.

## Đòn đánh thường
Một tia linh khí bắn thẳng từ tay vào địch, càng lên cấp càng thon, nhọn và nhanh. Ryan chốt 2026-12-24: đơn giản, không bay vòng, không màu mè; công pháp cơ bản nhất, có từ Luyện Khí lên max. Thang 48 cấp Ryan duyệt cùng ngày.

Cấp đòn tay lưu ở `s.sach.cap`; kiếm, phù, khôi lỗi có thang 48 cấp riêng ở `s.sach.tang`. Dùng lối nào thì lối đó tự lên, không cần vé hay sách, trần theo cảnh giới (Luyện Khí 24). Vắng mặt không tích.

| Bậc | Cấp | Bay (giây) | Đòn mỗi cấp | % ở cấp cuối |
|---|---|---|---|---|
| Trắng | 1 đến 8 | 0,26 | 15 | 25 |
| Lục | 9 đến 16 | 0,19 | 40 | 50 |
| Lam | 17 đến 24 | 0,16 | 100 | 100 |
| Tím | 25 đến 32 | 0,13 | 250 | 150 |
| Cam | 33 đến 40 | 0,085 | 500 | 220 |
| Đỏ | 41 đến 48 | 0,06 | 900 | 300 |

Trong một bậc % chia đều cho 8 cấp. Hình và cách khống chế theo cấp.

Ba nhịp nối nhau, mỗi nhịp tự chọn cách hợp thế trận (`DonTay.pick`). Tổng sát thương một nhịp không đổi theo cách.

| Nhịp | Hệ số | Cách, cấp mở | Dùng khi | Trang nâng |
|---|---|---|---|---|
| Đơn | 1 | Đơn tia, 1 | mặc định | Ngưng Nguyên |
| | | Liên tia, 25: ba tia nối đuôi, chia ba | boss, tinh anh, thủ vệ | |
| Đa | 1,2 mỗi địch | Phân tia, tầng 2: 3 đến 6 địch | mặc định | Huyền Chưởng |
| | | Xuyên tia, 17: một tia xuyên cả hàng | số địch thẳng hàng không ít hơn Phân tia bắn được | |
| Niệm | 1,4 | Niệm tụ, tầng 4: dồn một địch, đẩy lùi | mặc định | Tụ Quang |
| | | Song niệm, 33: hai tia, chia đôi | có từ hai địch | |
| | | Nhất tuyến, 41: giữ lâu nhất, tới nơi gần như tức thì | boss, tinh anh, thủ vệ | |

- Người bận tay thì tia nhanh rời tay muộn hơn, nên mọi bậc trúng cùng nhịp. Liên tia tính là một đòn: chỉ tia cuối kéo theo choáng, hút máu, linh căn.
- Hình `dt-chi-a`, `dt-chi-b` (tia), `dt-khi` (khí tụ trong tay), `dt-luc` (lực xuyên ra sau lưng địch) 8 × 4 ô 256; `dt-tia` 8 × 2 ô cho bậc Lam và Đỏ. Trung tính, nhuộm theo linh căn lúc vẽ.
- `dt-chuong-*`, `dt-bao-*` không còn dùng, để dành cho chiêu khác.
- Đo: người chơi thường đánh tay đạt cấp 24 khoảng phút 56, cấp 40 khoảng 2,6 giờ, sang Kết Đan mới tới cấp 41. Tốc độ lên cảnh giới và thời gian hạ boss gần như bản trước, ải 31 và 61 vẫn chặn.

## Sách nghề
Thanh Lô Đan Kinh (lò đan, linh điền) và Huyền Khí Luyện Bảo Chân Giải (rèn kiếm, pháp bảo, bản mệnh). `BiTich.skill(s,id)` trả phần cộng của trang đang đeo, 0 khi không đeo.
- Rút ngắn thời gian luyện và cây lớn không quá 35%, tính cả linh căn và Nghiên cứu. Cơ hội ra 2 viên cũng không quá 35%.
- Đan đột phá không được thêm viên, không trả thảo. Cây từ 500 năm không được hái thêm.
- Rèn rồi phân giải luôn lỗ khoáng, có test giữ.

Ba sổ công thức (đan phương, phù, khôi lỗi) chỉ để tra, đọc thẳng dữ liệu của lò đan, bàn vẽ phù, xưởng khôi lỗi (`ledgers` trong js/road.js), không thêm khóa mới.

Mô phỏng 20 ngày có đủ chiêu và nghề: Trúc Cơ 2,3 đến 2,4 giờ chơi, Kết Đan 9 đến 12,4, Nguyên Anh 33,8 đến 36,6.

## Lưu
`s.sach`: `sk` (trọng từng skill), `bo` (1 Cam, 2 Đỏ), `tq`, `qc` (sách chưa đọc trong túi), `cap`, `tang`, `hon`, `qua`, `ve`, `chon`; sách nghề giữ `cuon, doc, tan, hoc, tien, nghe`. Khóa nằm trong save nên không đổi, chỉ thêm.
Save bảy dòng được đổi một lần (`convert`): trang đã lĩnh ngộ thành skill, cuốn Cam, Đỏ thành quyển Cam, phần không còn chỗ thành vé. Người đã Trúc Cơ mà chưa có quyển nào được tặng một quyển Cam tự chọn. Save `owned`, `parts` thời đầu vẫn đổi thành vé.

## Hình
Trong `assets/sprites/moi`: `bo-bia` (4 × 2), `bo-icon` (8 × 7), `vong-cong`, `ch-*` (4 × 4 ô, mặt đất y = 440/512), `pt-anh`, `th-*`, `la-*`, `hn-ap`, `ph-an`, `mc-to`. Chỉ tải tờ của bộ đang vận công. Thiếu tờ nào thì game bỏ hiệu ứng đó.

## Ba màn và hình trong trận (Ryan, 26/12)

- Tab Công pháp có ba thẻ ở đáy: Công pháp (vòng vận công, chỉ hiện bộ và skill đã học hoặc còn tàn quyển), Tham ngộ (màn riêng, đủ sáu bộ và hai sách nghề), Sách nghề. Trong túi cũng chỉ có quyển và tàn quyển đang giữ. Lệnh: `dong:0|1|2`, `timsach[:bộ]`, `xemsach:bộ`.
- Hình phải đúng tên skill: Kiếm Thuẫn là 3 đến 6 kiếm quang dựng đứng xoay quanh người, cần từ ba phi kiếm, lóe lên khi đỡ đòn; Hồi Kiếm và Phân Quang có kiếm quang bay sang con kế; Kiếm Mang làm nứt giáp; Truyền Hương là cánh hoa bay sang; Đoạt Phách rút hồn; Huyết Tế là vết chém máu khi còn dưới 60% máu.
