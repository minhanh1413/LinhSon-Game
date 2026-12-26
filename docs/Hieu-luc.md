# Hiệu lực trong trận

Ryan yêu cầu 25/12/2026: trong trận phải nhìn ra được buff bao nhiêu giáp, còn bao lâu, hồi máu bao nhiêu, từ ai. Phần này chỉ hiển thị, không đổi con số nào của trận.

## Người chơi thấy gì
- Thẻ hiệu lực: icon, trị số, tên nguồn, số giây còn lại, vạch cạn dần. Giáp viền lam và số giáp giảm theo đòn. Dưới 2 giây thì số giây chuyển đỏ. Lịch luyện: cột trái trên đầu nhân vật, tối đa 3 thẻ. Vấn Đạo: hàng trên khung máu, tối đa 4.
- Thanh máu: vạch lam là phần giáp; khung Vấn Đạo ghi thêm `+số giáp`. `Chắn` gồm cả khôi lỗi hộ vệ và Gấu Trúc.
- Số nổi trên đầu: xanh lục là hồi máu, xanh thép là giáp, kèm tên nguồn. Hút máu và đòn tay hệ Mộc gom 0,8 giây rồi hiện số nhỏ không tên. Hồi tự nhiên mỗi giây không hiện. Đầy máu thì không hiện số hồi.
- Boss Vấn Đạo: thẻ đỏ góc phải cho phá giáp, chịu đòn đau hơn, choáng, chậm, cháy.

## Thêm nguồn mới
- Hồi máu: luôn gọi `mend(lượng, tên, own)` trong js/road.js, đừng cộng thẳng vào `hp`. `own` là true khi nguồn đã có cảnh hồi riêng.
- Buff có thời hạn: thêm một dòng `add` trong `buffs()`. Hiệu lực xấu trên boss: `ailments()`.
- Giáp: trả `{n, until, start, name}` như `giap` ở js/thu-tran.js, `ward` ở js/khoi-tran.js. `start` đổi thì số giáp mới nổi lên.

## Hình (assets/sprites/moi)
- `ho-than` 8 × 4 ô 256: giáp hiện, giữ (lặp), trúng đòn, vỡ. `hoi-mau` 8 × 2 ô 256: hồi lớn, hồi nhỏ. Người đứng giữa ô, chân y = 220. Thiếu thì chỉ có số và thẻ.
- `icon-hieu-luc` 4 × 4 ô 128, thứ tự ô theo `ICONS` trong js/hieu-luc.js. Thiếu thì dùng icon status cũ.
- Đặc tả: hieu-luc/dat-ve/dat-ve-hieu-luc.md ở kho file dự án.
