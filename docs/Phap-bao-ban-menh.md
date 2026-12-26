# Pháp bảo bản mệnh

Ryan duyệt 22/12/2026, làm trọn Thanh Trúc Phong Vân Kiếm trước. 23/12/2026 Ryan duyệt làm nốt ba món: Định Sơn Ấn, Huyễn Nguyệt Luân, Niết Bàn Đăng.

| Món | Linh phách | Linh thảo 500 năm | Phần góp so với kiếm | Lan sang bên | Riêng |
|---|---|---|---|---|---|
| Thanh Trúc Phong Vân Kiếm | Lôi Quân, ải 8, 18, 28 | Thanh Trúc | 1 | 50% | Dồn một mục tiêu |
| Định Sơn Ấn | Sơn Nhạc, ải 1, 11, 21 | Ngọc Tủy Chi | 0,9 | 100% | Choáng quái 1,5 giây, boss 0,8 giây |
| Huyễn Nguyệt Luân | Huyền Ảnh, ải 9, 19, 29 | Bạch Mai | 0,95 | 80% | Chém lượt đi và lượt về |
| Niết Bàn Đăng | Xích Diệm, ải 4, 14, 24 | Bạch Liên | 0,85 | 60% | Cháy bốn nhịp, mỗi trận cứu chủ một lần, hồi 40% (lịch luyện: 60 giây một lần) |

Đo 20 trận mỗi món, Kết Đan viên mãn đủ đồ, tầng 4: ải 30 thắng hết trong 4,2 đến 4,4 giây, ải 31 thua hết, boss còn 74 đến 79%. Độ sâu treo máy bằng nhau.

Code: `js/benmenh.js` (SoulBond luật và save, bondView bảng, bondFight trong trận), `css/benmenh.css`. Gắn vào path.js (kill, record, rating, sealRelics), gear.js (`extra`), road.js (relicShelf, action `bond:*`, bondStrike), motion.js (dáng `bonded`). Test: `tests/benmenh.js`.

## Luật
- Mở ở Kết Đan. Trước đó chỉ Lôi ấn dùng được, pháp bảo đã có trong save cũ bị phong ấn chứ không mất.
- Luyện: 12 linh phách, 18 khoáng Thượng, 3 linh thảo 500 năm, 25 Ma Tinh, 1 giờ, chạy cả khi rời game, luôn thành công.
- Linh phách rơi khi thắng đúng boss (dưới ải 21 cho 1, từ ải 21 cho 3), đánh lại vẫn rơi, chỉ khi đã Kết Đan.
- Đổi bản mệnh tốn 2.000 linh thạch. Món cũ giữ nguyên tầng, món mới nhận nửa linh tính.
- Nhận chủ rồi đặt tên. Không tốn thần thức, dùng chung cho cả hai bộ. Pháp bảo cũ vẫn đeo được song song và vẫn tốn thần thức.
- Linh tính: quái 1, tinh anh 3, hiếm 5, thắng boss 20, thắng lần đầu 100. Tính cả lúc vắng mặt.

| Tầng | Cần | Linh tính để lên | Linh phách | Góp sát thương |
|---|---|---|---|---|
| Sơ thành | Kết Đan sơ kỳ | | | 15% |
| Thông linh | trung kỳ | 3.000 | 6 | 20% |
| Hóa hình | hậu kỳ | 9.000 | 10 | 27% |
| Hợp nhất | đại viên mãn | 20.000 | 16 | 35%, lần tung thứ ba quét cả màn |

- Mỗi tầng khắc một linh văn: liên kích 5, bạo kích 6, choáng 3, hút máu 8, né tránh 4, phản kích 10 (%). Khắc lại tốn 3 linh phách.

## Trong trận
Thanh linh lực đầy sau 8,5 giây, nhanh hơn khi bạo kích, liên kích, né, phản kích; hai lần tung cách nhau ít nhất 6 giây. Vào trận có sẵn nửa thanh. Mỗi đòn của cả bộ được tích lại, lúc tung nhả ra theo phần góp của tầng, nên bộ nào mạnh thì pháp bảo mạnh theo và tỷ lệ luôn đúng. Phần nhả đã qua giáp và kháng, không tính lại.

## Cân bằng
Máu boss ải 22 đến 30 nhân 1/(1 − phần góp) theo tiểu cảnh giới của ải. Ải 21 giữ nguyên vì Trúc Cơ viên mãn phải còn cửa. Đo 30 trận mỗi mức: Kết Đan viên mãn đủ đồ, tầng 4 thua 30/30 ở ải 31, boss còn 78% máu.

## Hình
Ba món mới: gói 8 (ấn), 9 (luân), 10 (đăng). Nhịp trong `plans` khớp khung tác động của từng cảnh sát thương; mọi tuyệt kỹ chạm ở khung 8.
Gói 7 ở LinhSon-Design. Thiếu file nào thì dùng hiệu ứng cũ (relic-bamboo-*). Hình bao-* chỉ tải khi đang dùng.

Từ 24/12/2026 đồ không còn mất tác dụng trước boss hơn một đại cảnh giới, nên các câu "thua hết ải 31, 61" ở trên chỉ đúng với đồ vừa tầm. Số mới: Bay-chi-so.md.
