# Giao diện chung (bốn đợt, Ryan duyệt 25/12/2026)

Mục tiêu: hết cảm giác "giống web". Nằm ở css/khung.css (khung chung), css/canh.css (nạp sau cùng: cảnh, hộp, HUD trận, popup), js/canh.js (dựng HTML các cảnh), js/cham.js (cảm giác bấm) và hai luật nút chung trong css/path.css.

## Màn chính
- Trên: thanh sẫm viền vàng (ảnh đại diện theo áo cảnh giới, linh thạch, thiết lập), hàng sự kiện, bảng tên ải, thanh độ sâu. Không còn sáu chấm bản đồ và dòng quái, xem ở Lịch luyện.
- Vấn Đạo: 62%, sát mép phải, vùng chạm rộng hơn hình.
- Đáy: thanh tu vi, rồi năm nút Nhân vật, Hành trang, **Mở túi**, Công pháp, Động phủ. Tám ô đồ nằm trong Nhân vật.
- Đồ mạnh hơn: thẻ có So sánh và Mặc hiện 8 giây thay chỗ dòng hành trình (`idle` trong js/gear.js), sau đó còn mũi tên xanh trên nút Nhân vật (`coDoManh`).
- Thần thức mở từ Nhân vật. Khí vận nằm trong bảng Linh nang (`altarCard`), vẫn vào được từ Động phủ. Đóng thì về bảng đã mở nó (`cameFrom`).
- Hết túi mà còn nhang cúng được: chấm đỏ trên nút Mở túi.

## Nút
- `.on` là nút chính (xanh, hud17/ui-07), nút thường là nền giấy (hud17/ui-08). Chữ kem trên nền sẫm luôn dùng viền `--vien`. Một phông: `--script`.
- Bảng dưới lên và bảng sự kiện dùng nút X đỏ (ui-10), phòng trong Động phủ dùng mũi tên quay lại.

## Cảm giác bấm (js/cham.js)
Chạm là nút lún ngay, nhả ra thì nảy và nháy một tờ sprite. Loại chọn ở `kind`:
| Loại | Nút | Hình |
|---|---|---|
| tui | Mở túi | túi bung ra (linh-nang-dong) và linh quang vàng |
| tran | Vấn Đạo, Khiêu chiến, Đột phá | linh quang đỏ |
| nhang | Cúng, cầu nguyện | khói linh quang bậc 3 |
| chinh | nút xanh | mực xoáy nổ (collect-burst) |
| dock, phu | thanh đáy, sự kiện, nút thường | khói mực nhẹ |
| đóng | X, quay lại | chỉ lún và nảy |

Tắt hiệu ứng khi người chơi chọn giảm chuyển động, hiệu ứng nhẹ hoặc yên tĩnh.

## Bốn kiểu bảng (`Canh.dress` trong js/canh.js gắn lớp cho #road)
| Lớp | Bảng | Hình dạng |
|---|---|---|
| canh | Hành trang, Phù lục, Công pháp, Phi kiếm, Pháp bảo, Lịch luyện, Vấn Đạo, Thần thức, Nghiên cứu | chiếm trọn màn, nền tranh, biển tên cp-03, nút X |
| hop | Hành trình, Lực chiến, Thiết lập, Vật phẩm, Trang bị, Bí tịch, Kiếm vừa rèn, Chiến báo | hộp sẫm viền vàng giữa màn |
| toi | Rèn, Luyện bảo, Khôi lỗi, trang phụ Nhân vật, sự kiện, kết quả Vấn Đạo | giữ bố cục riêng, tấm sẫm thay giấy sáng |
| không lớp | Khí vận, Đan phòng, Đột phá, Động phủ, Linh Thú Viên | cảnh vẽ sẵn |

Thêm bảng mới: cho số bảng vào `full`, `box` hoặc `dark`. Chữ ngoài nút tự thành màu kem; khối giấy sáng phải đổi sang `--ngoc` hoặc tự đặt chữ tối.

- Phù lục: tab2 và tab9 là một bàn phù (`charmPanel`). Hàng Phù tấn công (`cong`) và hàng Phù hỗ trợ (`tro`), mỗi hàng đeo một lá. Chạm một lá để xem (`phu:N`), vẽ và xuất chiến ở tấm dưới.
- Nền riêng: nen-ban-phu, nen-dai-kiem, nen-tang-kinh, nen-thu-phong. Nền neo theo bề ngang màn (cqw) để đồ nằm đúng mặt bàn, mặt đài.
- HUD Vấn Đạo: `Canh.boss` ở trên, `Canh.hero` ở dưới. Máu boss không còn vẽ trên canvas.
- Nhận quà: `Canh.got(tên, [{img,name,n,tone}], ghi chú, nút thêm)`. Quà sự kiện vẫn do `trao` ở js/su-kien-xem.js, cùng một mặt. Quà nhỏ hiện dải nhanh.
- Thông báo nhanh: `note()`, một kiểu.

## Gom Deploy
`python3 tools/gom_deploy.py ../LinhSon-Deploy` gộp css, js thành ba file (LinhSon-Game giữ file rời) và báo số file so với trần 1.000. Script không xoá gì; file thừa thì nó liệt kê để dời tay.

## Màn nhận quà offline và màn Phi kiếm (2026-12-25, tối)

- Lịch luyện trở về (bảng 15): `awayReport()` trong js/road.js soạn dữ liệu, `Canh.away()` dựng HTML, `Canh.run()` cho số chạy lên. Nền là tranh nơi đang cày. Tối đa 4 món quý đứng trên có tên, thứ tự quý ở mảng `precious`; món còn lại xếp lưới, chạm để xem tên. Thưởng đã cộng trước khi bảng hiện, nút "Nhận hết" chỉ đóng bảng.
- Thêm loại tài nguyên vào `resources()` thì phải thêm tên ở `reportNames` và hình ở `picture` trong `awayReport()`.
- Phi kiếm (bảng 8): Ryan yêu cầu kiếm đứng dọc, bay vòng quanh người. Hai animation chạy cùng nhịp: `swordCircle` đi theo vòng, `kiemXa` đổi độ lớn và lớp trước sau.
- Băng rôn (br-01, br-02): thêm lớp `cBang` và dựng ruột bằng `Canh.bang(chữ)`. Cuộn mở .8 giây rồi viết chữ. Lớp `xong` để không trải lại khi vẽ lại cùng một bảng.
- Ô quà trong `.cQua` và `.cVeQua` có vệt sáng chạy quanh khung (`cVien`), chỉ xoay một lớp gradient nằm dưới ô.

## Đan phòng (bảng 10, 2026-12-25)

- Một màn duy nhất, bỏ hai thẻ Đan phương và Luyện đan. `alchemyPanel()` trong js/road.js soạn dữ liệu, `Canh.kiln()` dựng HTML, `Canh.feed()` cho nguyên liệu bay vào lò.
- Nguyên liệu của phương đang chọn xếp hai bên lò, bấm vào là tới chỗ kiếm. Từ năm vị trở lên dùng lớp `nhieu` (vị nằm ngang).
- Nút chính đổi theo tình huống: Luyện, Tìm nguyên liệu còn thiếu, Thiếu linh thạch, Lò đầy, Tìm hoặc Ghép đan phương.
- Chọn số lần luyện: `brewn:up`, `brewn:down`, `brewn:max`, rồi `mix:<đan>:<số lần>`. Số nguyên liệu cần hiện theo số lần đang chọn. Tuổi cây chỉ ghi khi trên 10 năm.
- Hình đan: sáu loại đầu ở icon-pill, ba loại sau ở moi/dan-moi.webp.

## Lực chiến tăng (2026-12-25)

- `showPower()` trong js/road.js so lực chiến trước và sau mỗi lần bấm, và khi vừa lên tầng, rồi gọi `Canh.rise(từ, tới)` hiện dải số giữa màn 2 giây. Không hiện khi đang đánh Vấn Đạo, Thí kiếm, hoặc đang có màn đột phá, chương truyện che. Tính năng mới làm lực chiến tăng không cần gọi gì thêm, đừng ghi lại con số trong thông báo.
- Lực chiến giảm chỉ báo bằng dòng thông báo.

Số lực chiến vẽ bằng tờ `assets/sprites/moi/so-tien.webp`: một hàng 14 ô bằng nhau (0 đến 9, dấu chấm, cộng, mũi tên lên, nhân), mỗi ô rộng 0,707 lần chiều cao. `digits()` trong js/canh.js đổi chuỗi số thành ô, cỡ số là `font-size` của khung bọc. Số nhảy tối đa 16 nấc, mỗi nấc 85 ms, chữ số nào đổi thì chữ số ấy nảy. Phần cộng thêm dùng chung hình, đổi sang xanh bằng filter.
