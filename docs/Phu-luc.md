# Phù lục, phi kiếm và ba thế đánh

Ryan yêu cầu ngày 24/12/2026. Số liệu từng loại phù nằm trong `js/phu-luc.js`, phần tung và vẽ nằm trong `js/road.js`.

## Hai ô phù

- Công phù (`b.spell`): tung mỗi 2,4 giây khi đủ số quái đặt trước. Hỏa Cầu, Liên Châu, Hàn Triều, Thiên Lôi.
- Trợ phù (`b.aid`): tốn 1 thần thức, tự tung khi cần, hồi 10 đến 14 giây. Kim Cang, Phá Giáp, Phần Thiên, Hồi Xuân, Tật Phong, Định Thân.
- Số thứ tự trong `PhuLuc.list` được lưu vào save, chỉ thêm vào cuối. Save cũ được bù ô trống khi nạp.
- Lên cảnh giới mở phù mới và tặng 10 lá một lần (`s.phu` ghi loại đã tặng). Người chưa từng đeo trợ phù được đeo sẵn loại đầu tiên nếu còn thần thức.

## Đường bay

Lá phù rời tay ở 0,37 giây, tới đỉnh và bốc cháy ở 0,84, rơi từ 1,14, chạm đất ở 1,95 (`TOSS` trong road.js). Sát thương tính lúc chạm đất, vào nhóm quanh con ở giữa bầy. Cháy là `m.scorch`: không cộng dồn, không kích liên kích hay hút máu, có ngắt hồi máu.

## Hình

Ryan yêu cầu Gemini vẽ riêng (24/12/2026), gói 26 đến 31. Mỗi loại dùng hình nào ghi ở `own` trong `js/phu-luc.js`, tải khi đeo (`summon` trong road.js).

- `phu-bay-1`, `phu-bay-2`: lá phù, mỗi hàng một loại, 4 khung bay rồi 4 khung cháy. `icon-phu`: icon trong túi.
- `phu-roi-*`: 4×4, khung 0 đến 5 tụ, 6 đến 15 lặp khi rơi. Điểm chạm đất trong ô 512: lửa 484, băng 467, chùy 481.
- Hình đứng trên đất và quanh người: 4×4, mặt đất ở 440, vẽ qua `scene` và `paintScene`. `loop` là đoạn giữ khi hiệu lực còn.
- Ryan chốt 29/12/2026: hiệu ứng phải nhỏ, đơn giản, KHÔNG che quái. Vì vậy vệt nổ, sét, trụ đá đều vẽ sau lưng địch (`behind`), nổ dài 0,3 đến 0,7 giây, chỉ dùng vài khung đầu, bỏ khói (`cells` trong `scene`). Đừng thêm cảnh to phủ cả bầy.
- Cỡ hiện tại: quả rơi 84 (Liên Châu 62, Phần Thiên 50), nổ 104 đến 112 (Liên Châu 84 mỗi quả), sét 132, sét lan 88, trụ Định Thân 84, lửa bám 60 sau và 26 trước. Boss: sét gấp 1,25, trụ 150.
- Liên Châu nổ ba lần nhỏ ở ba chỗ. Phần Thiên chỉ còn lửa bám từng con. `phu-no-lien-chau`, `phu-phan-thien` không còn dùng.
- `phu-chay`, `phu-han-bam`, `phu-giap-nut`, `tr-choang`: 8×2, bám trên địch, vẽ trong `ailing`.
- `kiem-khi`: chỉ dùng hàng 1, vết kiếm chạm. Hàng 0 là vệt chạy theo kiếm, Ryan chê che mất hình thanh kiếm (24/12/2026) nên bỏ. Đừng thêm vệt sau kiếm.
- Chuông Kim Cang mờ đi sau khi úp xuống để còn thấy động tác bên trong.

## Phi kiếm chọn mục tiêu

`pickFoe`: mỗi thanh giữ một địch tới khi địch ngã. Khi chọn mới thì lấy con đang ít kiếm nhất, gần trước, bỏ qua con sắp ngã vì đòn đang bay. Tinh anh tính như ba con. Trọng Nhạc ưu tiên tinh anh vì mạnh dần trên một mục tiêu. Vấn Đạo và Thí kiếm không đổi.

## Ba thế

- Thúc kiếm: `hv-rN-kiem`, một tay chỉ kiếm quyết ngang vai, tối đa một lần mỗi 1,15 giây.
- Ném phù: `hv-rN-phu`, rút lá phù, tung lên trời. Tay không chỉ chen vào sau 0,72 giây.
- Tay không: `hv-rN-chuong1`, `chuong2`, `chuong3` cho Linh Chỉ, Linh Chưởng, Linh Bạo.

Nhịp từng khung nằm ở `point`, `toss`, `palm` trong motion.js. Khung và điểm tay ở docs/Nhan-vat.md.

## Cân bằng đã đo

Vấn Đạo gần bằng bản trước, Kết Đan vẫn không thắng được ải 31, Nguyên Anh không thắng được ải 61. Lịch Luyện: bộ chỉ có kiếm ở Luyện Khí diệt nhanh hơn 45 đến 58%, bộ có phù gần như cũ, số lá phù tiêu mỗi phút giảm khoảng một nửa.

Từ 24/12/2026 đồ không còn mất tác dụng trước boss hơn một đại cảnh giới, nên các câu "thua hết ải 31, 61" ở trên chỉ đúng với đồ vừa tầm. Số mới: Bay-chi-so.md.
