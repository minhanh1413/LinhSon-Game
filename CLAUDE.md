# Linh Sơn

Game idle tu tiên thủy mặc, màn hình dọc, chơi offline trong trình duyệt. JavaScript thuần, không framework, không bước build. Mở `index.html` là chơi.

Folder này tách từ `V6/LinhSon` ngày 22/12/2026, chỉ gồm file game dùng. Bản cũ còn nguyên trong `V6` (ảnh gốc `assets/source`, frame lẻ, công cụ cắt ảnh `tools/`, các bộ thiết kế `design-work/`, file preview). Sửa code ở đây, không sửa ở V6.

## Vòng chơi hiện tại

Màn chính là `#road`. Nhân vật tự đánh quái → rơi khoáng, giấy, mực, thảo, trang bị → rèn kiếm, chế phù, khôi lỗi, luyện đan → mở map và đột phá. Hai nhánh:

- **Lịch Luyện** · 6 map farm (Thanh Trúc Lâm → Trúc Cơ Bí Cảnh). Mỗi map có độ sâu không giới hạn, map kế mở khi tới độ sâu 10, không cần đánh boss.
- **Vấn Đạo** · tháp boss 1 đấu 1, 10 hình boss lặp lại theo vòng, chỉ số tăng theo tầng.

Thần thức là ngân sách chung cho kiếm, phù, khôi lỗi, pháp bảo. Công pháp có ô riêng, không tốn thần thức. Có 2 bộ cấu hình (`s.sets`). Khôi lỗi ra trận nhiều con, danh sách ở `sets[i].doi`: docs/Khoi-loi.md. Sự kiện, nhật khóa, quà đợi, truy nã, đào mỏ, kỳ duyên (`s.skien`, tab 31): docs/Su-kien.md. Linh thú (`s.thu`, tab 30) đi theo một con, ẩn tới khi có hình: docs/Linh-thu.md. Động phủ có Khí vận, Linh điền, Đan phòng, Luyện khí, Khôi lỗi, Phù lục.

## Tìm code

| Việc | File |
|---|---|
| Công thức sát thương, cảnh giới, chỉ số boss, save, tỷ lệ rơi | js/path.js · RoadCore, readRoadSave, cultivate |
| Màn chính, HUD, mọi bảng, động phủ, rèn | js/road.js + css/path.css, hud17.css, cave.css |
| Bộ khung giao diện: thanh trên, đáy, nút, tiêu đề, cảm giác bấm | css/khung.css + js/cham.js. Luật: docs/Giao-dien.md |
| Bảng dạng cảnh, hộp, HUD trận, popup Nhận được | css/canh.css (nạp sau cùng) + js/canh.js |
| Gom bản kéo thả lên Cloudflare | python3 tools/gom_deploy.py ../LinhSon-Deploy |
| Vấn Đạo, hình và động tác boss | js/vandao.js (`pose` chọn dáng, `book` chọn bộ hình), js/vandao-atlas.js, `bossStep`, `stagger` trong js/road.js. Luật: docs/Boss-dong-tac.md |
| Màn giới thiệu boss trước trận | js/gioi-thieu.js + css/gioi-thieu.css, gọi ở `introduce` trong js/road.js. Mô tả: docs/Boss-dong-tac.md |
| Thẻ hiệu lực (giáp, buff, đếm giây), số hồi máu, giáp quanh người, hiệu lực xấu trên boss | js/hieu-luc.js + css/hieu-luc.css; `mend`, `shield`, `buffs`, `ailments` trong js/road.js. Quy ước: docs/Hieu-luc.md |
| Nhiệm vụ chính tuyến (15 nhiệm vụ, chương I và II), lời dẫn chương | js/quests.js (dữ liệu, điều kiện, thưởng) + css/quests.css; gắn vào road.js ở questCheck, questPanel, goal. Lưu ở `s.quest` |
| Mở dần tính năng theo 13 tầng Luyện Khí, đòn đánh ba nhịp | js/khai-mo.js, `bareHand`, `advance` trong js/road.js + css/khai-mo.css, lưu ở `s.path`. Luật và số: docs/Luyen-Khi-13-tang.md |
| Trận mở đầu Hóa Thần (chỉ người chơi mới, xem lại ở Thiết lập) | js/mo-dau-chieu.js là danh sách chiêu, thêm pháp bảo mới ở đó; js/mo-dau.js đạo diễn; css/khai-mo.css (phần cuối). Dài khoảng 20 giây, không liệt kê từng chiêu (Ryan chốt) |
| Màn đột phá bốn cảnh giới, điều kiện lên Hóa Thần (`PEAK`, `proof` trong js/path.js) | js/dot-pha.js, css/dot-pha.css, `case 'rise'` trong js/road.js. docs/Dot-pha.md |
| Linh căn: trắc bằng 3 câu hỏi, màu và sức của đòn tay, lợi thế nghề | js/linh-can.js (số liệu), js/trac-linh.js (màn trắc), css/linh-can.css, `rootTouch` trong js/road.js, lưu ở `s.root`. Luật và số: docs/Linh-can.md |
| Bảy chỉ số, trang bị 8 ô, linh nang, cường hóa, tẩy luyện | js/gear.js + css/gear.css. Luật và số: docs/Bay-chi-so.md |
| Người vái ở Lư hương, ×10 phân thân mười người | js/cung-bai.js (chỗ đứng `cast`, nhịp khung `own`), `paintShrine` và `case 'bow'` trong js/road.js. Hình riêng: hero-vai-rN, khoi-phan-than; thiếu thì đứng thở |
| Độ sâu map, địa khí, thủ vệ | js/path.js (RoadCore.enemy, descend, ascend), js/road.js (step) |
| Pháp bảo bản mệnh (mở ở Kết Đan) | js/benmenh.js + css/benmenh.css, lưu ở `s.bond`. Luật và số: docs/Phap-bao-ban-menh.md |
| Phù lục (10 loại, hai ô), phi kiếm chọn mục tiêu, ba thế đánh | js/phu-luc.js (số liệu), `throwCharm`, `charmLands`, `paintCharm`, `pickFoe` trong js/road.js, `paintScene` trong js/road.js, `point`, `toss`, `palm` trong js/motion.js, lưu ở `s.stock`, `b.spell`, `b.aid`, `s.phu`. Luật và số: docs/Phu-luc.md |
| Công pháp theo bộ (6 bộ, 52 skill, 12 chiêu chủ động), sách nghề, máu boss theo sách | js/bi-tich.js (số liệu, luật), js/bo-tran.js (lối đánh từng bộ), js/chieu-lon.js (chiêu trong trận), js/don-tay.js (hình ba đòn tay), js/doc-sach.js + css/bi-tich.css (giao diện), `arts`, `deed`, `bookFx` trong js/road.js, lưu ở `s.sach`, `b.phap`. Luật và số: docs/Cong-phap-Bi-tich.md |
| Nghiên cứu (bốn đường đầu tư), ghép khoáng | js/nghien-cuu.js + css/nghien-cuu.css, `studyPanel` trong js/road.js, lưu ở `s.study`. Toàn bộ số rơi, giá, nhịp: docs/Economy.md |
| Quái thường trúng đòn, giật lùi, lóe sáng, ngã | `flinch`, `recoil`, `pale`, `clinging` trong js/road.js. Luật và số: docs/Trung-don.md |
| Phi kiếm, pháp bảo | js/equipment.js, js/relic-battle.js, js/armory-ui.js |
| Đan phương, dược viên | js/crafting.js, js/garden.js |
| Hình nhân vật (một chỗ vẽ duy nhất, 5 cảnh giới) | js/nhan-vat.js (`LinhNguoi.draw`, `stand`, `sit`; tờ `hv-rN-<động tác>`, ô 512, chân ở 256,442), ảnh đại diện `mat-rN`. Nhận hình mới: `python3 tools/nhan_vat.py <folder PNG>`. Luật và điểm tay: docs/Nhan-vat.md |
| Động tác lúc đánh, giờ ra tay | js/motion.js; js/realm-art.js chỉ còn hiệu ứng mực |
| Tải tài nguyên, màn loading | js/loading.js, css/loading.css, js/asset-list.js; sw.js giữ ảnh trên máy người chơi |
| Hệ thống cũ (bản đồ GPS, Tháp) còn được màn chính dùng chung dữ liệu | js/world.js, js/travel.js, js/game.js, js/systems.js |

`*-catalog.js`, `vandao-atlas.js`, `asset-list.js` là file sinh tự động. 

## Ảnh và tốc độ tải

Game tải hết tài nguyên rồi mới mở, nên dung lượng ảnh là thời gian chờ. Từ 22/12/2026 mọi ảnh trong game là WebP (jpg cũ giữ nguyên), nhạc là m4a; code và css chỉ gọi đuôi `.webp`.

- Thêm hoặc đổi ảnh: bỏ PNG đúng tên vào chỗ của nó, chạy `python3 tools/nen_anh.py`. Lệnh này thay PNG bằng WebP và cập nhật `js/asset-list.js` cùng `asset-hash.json`. PNG gốc không được giữ lại trong game, nên để bản gốc ở LinhSon-Design. Ảnh đã là WebP thì chỉ cần `python3 tools/asset_list.py`.
- Luôn chạy một trong hai lệnh trước khi deploy. `sw.js` nhận biết ảnh mới bằng `asset-hash.json`; quên chạy thì người chơi cũ vẫn thấy ảnh cũ. Test `asset-cache` báo lỗi khi quên.
- Ảnh của hệ thống đã bỏ nằm trong `retired` ở tools/asset_list.py: vẫn còn trên đĩa, không tải lúc mở game.
- Hình chỉ hiện khi đeo hoặc khi chạy tới (pháp bảo, boss, phù, chiêu lớn, cảnh đột phá) nằm trong `later` ở js/loading.js: không chờ lúc mở game, code phải gọi `LinhLoad.quiet` trước khi cần. Test `loading` giữ bản sao của biểu thức này.
- Sheet không được to hơn cỡ hiện thật quá nhiều: ảnh 2048 × 3072 chiếm 25 MB bộ nhớ khi giải nén.
- `sw.js` chỉ chạy trên https, mở bằng file hay localhost thì luôn đọc ảnh mới nhất.
- Màn loading: nhân vật chạy là sheet 8 khung `assets/loading/hero-chay.webp`, đủ hai bước chân (tờ 16 khung run.webp cũ đã bỏ vì nửa sau đứng khựng); đổi số khung thì sửa cả bề rộng và steps ở css/loading.css, tốc độ nền phải khớp bước chân; nền `far` và `near` cắt từ van-pass, chỉ nền trôi.

## Độ mượt

- Bảng che kín màn (`hidesRoad` trong js/road.js) thì trận phía sau ngừng vẽ nhưng vẫn đánh; bảng nhỏ thì vẽ nửa số khung. Thêm bảng che kín mới thì thêm số vào đó.
- Không dùng `shadowBlur` hay filter mỗi khung, và không đặt CSS filter lên canvas đang chạy. Số sát thương (js/design.js) và ô tia đã nhuộm (js/don-tay.js) được vẽ sẵn một lần rồi giữ lại.
- Khôi lỗi và linh thú vẽ qua `js/dai-hinh.js`: cắt sẵn từng hàng của tờ hình ra canvas nhỏ (nhuộm hệ luôn), giữ tối đa 80 MB. Linh thú sắp ra trận được giải nén và cắt trước (`san` trong js/thu-hinh.js). Thêm tờ hình lớn cho nhân vật đông thì đi đường này, đừng vẽ thẳng từ tờ 2048.
- Mọi tờ hình lớn vẽ trong trận tự đi qua `js/giu-hinh.js`: giải nén ở luồng phụ ngay khi tải xong, thu về cỡ sẽ vẽ rồi giữ lại (240 MB, máy cảm ứng 90 MB). Chiêu mới thì khai tờ hình ở `summon()` (js/road.js) để được giữ trước lúc tung; quên thì chiêu đầu khựng 60 đến 100 ms. Mở thẳng từ tệp thì trình duyệt không giải nén ở luồng phụ được, vẫn khựng nhẹ lúc đầu trận.
- Màn thấp hoặc hẹp như iPhone 13 mini (375 × 629 trong Safari): chỉnh ở cuối css/readable.css. Chữ từ 12px, nút từ 38px.

## Ghép hình mới từ LinhSon-Design

Bỏ file vào `assets/sprites/moi/` đúng tên trong `LinhSon-Design/cong-cu/spec.json`, chạy `python3 tools/nen_anh.py` là game tự dùng. Thiếu file nào thì giữ hình cũ. Danh sách chỗ cắm: js/art-slots.js (cảnh rèn, vẽ phù, lửa khói lò đan, khôi lỗi, đột phá, map-01…06, mob-*). Riêng khung máu và các icon HUD chưa có chỗ cắm, cần đo tọa độ khi có file. Hình nhân vật đi đường riêng, xem docs/Nhan-vat.md.

css/readable.css nạp sau cùng, giữ các chỉnh sửa theo góp ý tester 22/12/2026.

Save chính là `linhson.path.7` trong localStorage (bản dự phòng `.backup`), save thế giới cũ là `linhson.world.1`. Sửa cấu trúc save phải cập nhật `readRoadSave` và giữ đọc được save cũ.

## Test

`node tests/run.cjs` chạy tất cả, `node tests/run.cjs road hud17` chạy phần vừa sửa. Các bản `*-balance` là mô phỏng dài, chỉ chạy khi chỉnh cân bằng.

## Tài liệu

Đọc trước khi thêm nội dung: docs/Cot-truyen-Nhiem-vu.md (cốt truyện, 30 nhiệm vụ, phần nào khớp game), docs/Quyet-dinh-thiet-ke.md (điều Ryan đã chốt), docs/Engine-Gameplay.md (công thức, dữ liệu, save, danh sách điểm cần review; phần map, đồ rơi và trang bị đã thay bằng docs/Do-sau-Linh-nang.md; đường dẫn và lệnh test trong đó viết cho V6).

Giao tiếp giữa module và save: CodingGuideline.md. Làm ảnh và animation: ANIMATION_GUIDE.md. Thiết kế lịch luyện và boss: docs/Ke-hoach-Map-Boss.md, docs/Ket-qua-Map-Boss.md. Các docs khác có thể mô tả bản cũ, code là chuẩn.
