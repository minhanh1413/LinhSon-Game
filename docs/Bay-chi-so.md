# Bảy chỉ số, trang bị và sát thương

Ryan duyệt 24/12/2026. Code: `PersonalGear` trong js/gear.js, `RoadCore.damage` và `boss` trong js/path.js, `flow`, `pen` trong js/road.js. Test: tests/personal-gear.js, tests/cong-phap.js.

## Chỉ số
| Chỉ số | Số trong save | Tác dụng | Ô có làm chỉ số chính |
|---|---|---|---|
| Khí huyết | 9 | cộng thẳng máu và hồi phục | Dây đai, Giáp trong |
| Pháp lực | 7 | cộng thẳng công, vào mọi đòn, cả phi kiếm (Pháp lực × % của kiếm, cách tính kiếm giữ nguyên) | Mũ, Nhẫn, Vòng cổ |
| Thể phách | 11 | cộng thẳng thủ | Áo |
| Thần thức | 12 | cộng thẳng trần thần thức, tối đa 25% trần gốc, không ra ở dòng | Ngọc bội |
| Thân pháp | 10 | né 45n/(n+200)% | Giày |
| Phá pháp | 3 | xuyên 100n/(n+120)% thủ địch | |
| Vận pháp | 8 | tay và phù nhanh 100n/(n+150)%, phi kiếm một nửa | |

- Số trong save là số của sáu dòng cũ (Liên kích 7, Choáng 8, Hút máu 9, Né 10, Phản kích 11, Bạo kích 3), nên save cũ không phải quay lại dòng nào. Dòng phụ cũ đổi theo `heirs`: Sinh lực thành Khí huyết, Phòng ngự thành Thể phách, Tốc đánh thành Vận pháp, Hồi phục thành Khí huyết, Công thành Pháp lực, Bạo thương thành Phá pháp. Trùng thì dòng sau nhảy sang chỉ số trống. Độ tốt, cấp, phẩm, cường hóa giữ nguyên.
- Nhẫn không ra Phá pháp: bản cũ coi món đó là lỗi, giữ vậy để còn quay lại được.
- Bạo kích, liên kích, choáng, hút máu, né, phản kích không còn trên trang bị. Vẫn có ở dòng phi kiếm và chỗ khắc bản mệnh (`SoulBond.markNames`).
- Thủ địch được so với `force` là công trước khi cộng đồ, nên thủ địch và Phá pháp luôn có nghĩa.

## Sức của món
- Chỉ số chính = `share[ô]` × `TIER[phẩm]` × (1 + 5% mỗi sao) × (1 + 0,6% mỗi cấp món) × độ tốt × (1 + 4% mỗi mức cường hóa).
- `TIER` là phần trăm sức gốc của người đeo mà cả bộ cộng thêm. Mỗi phẩm hơn phẩm trước 1,3 đến 1,45 lần, mỗi sao thêm 5%.
- Dòng: `line[loại]` × nấc bậc (`steps`) × cấp món × độ tốt × (1 + 2,5% mỗi mức cường hóa). Dòng đầu đủ, các dòng sau 45%. Số dòng (`count`): 1, từ Huyền 2, từ Thiên 3, từ Thánh 4, từ Hỗn Độn 5.

## Cộng thẳng và dòng %
Ryan 24/12/2026: dòng trên đồ cộng thẳng, dòng % hiếm, tier cao mới có. Ryan duyệt bảng 46 bậc cùng ngày: https://claude.ai/artifact/L4ixFtjDszGEs6uJfUwecZ
- `flat` đổi Khí huyết, Pháp lực, Thể phách, Thần thức ra số cộng thẳng theo sức gốc của người đeo (`hero`). Số hiện ra đúng bằng số được cộng. Người đeo lên cảnh giới thì số lớn theo, vì sức gốc tăng hơn 4 lần khi lên Nguyên Anh, khóa cứng số thì đồ cũ hỏng ngay.
- Thân pháp, Phá pháp, Vận pháp cộng điểm.
- Dòng %: tổng = (gốc + cộng thẳng) × (1 + %). Chỉ Khí huyết, Pháp lực, Thể phách, không bao giờ là dòng đầu, cường hóa không làm tăng. Mọi con số ở `rare`: từ bậc 27 (Đạo 1★), cơ hội mỗi dòng 1 đến 8%, tối đa 1 dòng mỗi món, từ bậc 37 tối đa 2. Muốn tắt hẳn thì đặt `rare.from` lớn hơn 46.
- Save: món có dòng % thêm `rare` là danh sách vị trí dòng. Món cũ giữ số dòng đang có. Bản game trước đợt này không mở được save có món 4, 5 dòng.
- Lư hương không đổi. Hàng nút cầu chỉ số lấy tên từ `names`, vẫn đúng sáu lựa chọn đã lưu.

## Thủ vệ
- Thủ vệ xuất hiện thì hồi đầy Khí huyết. Thua thì hiện thẻ 14 giây: lý do (cạn máu hay hết giờ), máu thủ vệ còn lại, ô yếu nhất (`weakest`). Không có nút bỏ qua.

## Boss hơn một đại cảnh giới
Ryan 24/12/2026: đồ tier quá cao thì mạnh thật, ép cấp vượt cảnh giới là chấp nhận được. Không còn `press`. Ba ải đầu của Kết Đan và Nguyên Anh dày máu hơn (`wall`). Boss Kết Đan, Nguyên Anh, Hóa Thần đánh người thấp hơn một đại cảnh giới đau gấp 2, 3, 6 lần (`RoadCore.BRUNT`), màn boss có ghi con số này. Sát thương là do lối đánh, còn trụ được hay không là do đồ, nên cách này chặn mọi lối như nhau mà đồ đỉnh vẫn qua. Cùng cảnh giới với boss thì không đổi gì.

## Số đo 24/12/2026
| | Trước | Sau |
|---|---|---|
| Cả bộ lên một phẩm ở Luyện Khí (công × máu) | 1 đến 5% | 18 đến 23% |
| Từ 5★ sang phẩm mới | 8 đến 10% | 20 đến 28% |
| Lên Trúc Cơ, người chơi chăm và ít chăm, 3 lượt mỗi kiểu | 0,9 đến 1,0 và 1,5 giờ | 0,9 đến 1,0 và 1,5 giờ |
| Mở đủ sáu bản đồ, người chơi chăm và ít chăm | 45 và 65 đến 69 phút | 36 đến 38 và 54 phút |
| Lên Kết Đan, 2 lượt | 12,0 và 13,9 giờ | 11,5 và 12,2 giờ |
| Đồ vừa tầm, mọi lối kể cả chiêu lớn: ải 11, 21, 31, 61 | thua | thua |
| Đồ đỉnh, mọi lối: ải 11, 21, 31, 61 | thua | thắng sau 17 đến 52 giây |

- Đứng lại ép cấp: Luyện Khí cày 10 ngày qua được ải 20, Trúc Cơ cày 14 ngày qua được ải 30. Không ai vượt quá một đại cảnh giới.
- Nhịp mở bản đồ: `GATE.hp` là máu thủ vệ từng bản đồ, [4,4,4,4,10,4]. Chỉ thủ vệ Hỏa Vân Động dày hơn. Đã thử tăng Bách Thảo Viên lên 5: Luyện Khí 8 không qua nổi thủ vệ đầu, nên giữ 4.

## Số đo sau khi đổi sang cộng thẳng
- Cả bộ (công × máu): mỗi sao thêm 5 đến 8%, sang phẩm mới thêm 17 đến 35%.
- Lên Trúc Cơ: người chơi chăm 1,2 giờ, ít chăm 1,3 đến 1,5 giờ. Đủ sáu bản đồ: 41 đến 42 và 54 đến 61 phút. Lên Kết Đan: 10,2 và 10,7 giờ.
- Boss hơn một đại cảnh giới: đồ vừa tầm thua, đồ đỉnh thắng sau 16 đến 52 giây.
