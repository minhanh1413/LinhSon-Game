# LINH SƠN — Engine & Gameplay Reference

**Bản rà soát 22/12/2026 · V7 · Working tree local (HEAD `fa7b75b`)**

Tài liệu mô tả triển khai hiện tại của game, dùng để Ryan review balance, nghiệp vụ và làm đầu vào cho agent phát triển tiếp. Các giá trị lấy từ JavaScript trong source, bao gồm thay đổi local chưa commit tại thời điểm rà soát. Không suy từ tên file ảnh hoặc các phương án thiết kế cũ. Mục **Cần review** ghi riêng những điểm chưa hoàn thiện hoặc có nguy cơ sai lệch. Không thay đổi gameplay trong đợt lập tài liệu này.

## 0. Mục lục

1. [Tổng quan và vòng lặp](#1-tổng-quan-và-vòng-lặp-gameplay)
2. [Kiến trúc và module](#2-kiến-trúc-và-module)
3. [Tiến trình và đột phá](#3-cảnh-giới-tu-vi-và-đột-phá)
4. [Chỉ số, thần thức và tính sát thương](#4-chỉ-số-nhân-vật-và-engine-sát-thương)
5. [Lịch luyện, drop và khí vận](#5-lịch-luyện-tài-nguyên-và-khí-vận)
6. [Phi kiếm](#6-phi-kiếm)
7. [Công pháp, phù lục, khôi lỗi](#7-công-pháp-phù-lục-và-khôi-lỗi)
8. [Pháp bảo](#8-pháp-bảo)
9. [Trang bị nhân vật](#9-trang-bị-nhân-vật)
10. [Động phủ, dược viên, luyện đan](#10-động-phủ-dược-viên-và-luyện-đan)
11. [Vấn Đạo và Thí Kiếm](#11-vấn-đạo-và-thí-kiếm)
12. [Nhiệm vụ và nội dung](#12-main-quest-và-chỉ-dẫn)
13. [Offline và save](#13-offline-save-và-tương-thích)
14. [HUD, animation, audio](#14-hud-animation-và-âm-thanh)
15. [Hướng dẫn mở rộng, QA](#15-hướng-dẫn-phát-triển-và-kiểm-thử)
16. [Backlog review](#16-các-quyết-định-cần-review)

## 1. Tổng quan và vòng lặp gameplay

Game tu tiên idle 2D, màn chiến đấu tự động. Nhân vật ở bên trái, quái tiến đến từ bên phải, phi kiếm bay theo lượt, phù lục và pháp bảo kích hoạt theo điều kiện, khôi lỗi cận chiến có thể chạy ra chắn và đánh. HUD quản lý trực tiếp các hệ thống trên màn chính, các màn chế tạo bật lên hoặc đi sang Linh điền. Người chơi đầu tư vào build và tài nguyên, tiến trình sức mạnh đến từ cảnh giới, công pháp, phi kiếm, pháp bảo, khôi lỗi, trang bị cá nhân và đồ tiêu hao.

| Vòng lặp | Input | Hành động | Output |
|---|---|---|---|
| Farm idle | Build, map, phù | Giết quái tự động | Khoáng, linh thảo, giấy, chu sa, nguyên liệu, nhang, vé, trang bị |
| Mở map | Build đang dùng | Thử thách diệt quái trong 60 giây | Map có phẩm khoáng và tài nguyên mới |
| Vấn Đạo | Build chốt trước trận | Đấu boss đơn theo tầng | Thưởng lần đầu, đan phương, lõi, trang bị, chiến báo |
| Luyện khí | Khoáng đúng phẩm | Rèn hoặc phân giải phi kiếm | Số lượng kiếm, thuộc tính, cộng hưởng |
| Luyện đan | Đan phương, cây đúng tuổi, lõi, tiền | Xếp mẻ, chờ, dùng đan | Tu vi, đan đột phá |
| Linh điền | Hạt giống, thời gian, lục dịch | Trồng, dưỡng tuổi, thu hoạch | Linh thảo và hạt giống |
| Khí vận | Điểm cơ duyên, nhang | Farm và vái lư hương | Phẩm loot tốt hơn |
| Tham ngộ | Vé | Lĩnh ngộ công pháp / bản vẽ | Công pháp, mảnh, khôi lỗi |
| Build | Ngân sách thần thức | Chọn kiếm, phù, bảo, rối, công pháp | Hiệu quả theo mục tiêu farm/boss |
| Đột phá | Tu vi đầy, đan đúng loại, mở map | Chuyển đại cảnh giới | Tăng chỉ số, thần thức, diện mạo |

Ba loại chiến đấu chủ đạo có vai trò khác nhau:

- **Lịch luyện** là nguồn tài nguyên thường xuyên. Thua chỉ bị đẩy lùi, hồi máu và tiếp tục.
- **Vấn Đạo** là kiểm tra build qua boss đơn, có giới hạn 60 giây, chiến báo và thưởng.
- **Thí Kiếm** là sân DPS 60 giây, mục tiêu máu rất lớn, không farm tài nguyên.

Không có PvP, backend, tài khoản trực tuyến, giao dịch người chơi hay hệ thống nhiệm vụ phụ hoàn chỉnh trong luồng idle hiện tại.

## 2. Kiến trúc và module

### 2.1 Đường chạy thực tế

Source nằm trong thư mục `LinhSon/`. Entry chính là `index.html` với `#realm.roadOnly`. JavaScript thuần qua script tags, DOM/CSS kết hợp Canvas 2D, không cần framework hay server xử lý gameplay. Canvas idle có backing 720×1280, scale 2, hệ tọa độ logic 360×640.

```mermaid
flowchart TD
    A[index.html + loading] --> B[world.js: tài nguyên dùng chung]
    B --> C[roadBridge]
    C --> D[road.js: idle / UI / Vấn Đạo]
    D --> E[path.js: state và toán]
    E --> F[gear.js: trang bị cá nhân]
    D --> G[crafting.js: công thức]
    D --> H[Motion / RealmArt / Design]
    B --> I[Garden]
    B -. luồng kiểm thử cũ .-> J[game.js / fieldEngine]
    D --> K[localStorage s]
    B --> L[localStorage p]
```

**Quy tắc khi phát triển:** xác định trước tính năng thuộc luồng Road hiện hành hay luồng Field/World cũ. Cả hai cùng tồn tại trong repo; các cơ chế có tên giống nhau nhưng công thức và dữ liệu có thể khác. Ví dụ `Armory.swords` cung cấp tên kiếm và dữ liệu legacy, còn sức mạnh kiếm của idle được xác định bằng `cultivate().types` trong path.js.

### 2.2 Bản đồ source

| Mục | File & điểm vào | Trách nhiệm |
|---|---|---|
| Entry | `index.html` | Thứ tự script, DOM gốc, CSS |
| Core math & state | `js/path.js`: RoadCore, cultivate, readRoadSave | Realm stats, damage, loại kiếm, drop, boss, gear budget, offline, mở map, gacha, salvage |
| Idle runtime | `js/road.js`: goal, hud, drawPanel, action, step, hit, land, bossStep, duelHit | UI, xử lý input, lịch luyện, attack loop, phần thưởng, Vấn Đạo, save Road |
| Tài nguyên chung | `js/world.js`: p, save, advance, harvest, act, roadBridge | Linh thạch, dược liệu/hạt, đan, lõi, Linh điền, timers |
| Luyện chế | `js/crafting.js`: LinhCraft | Công thức, tuổi cây, kiểm tra và trừ nguyên liệu, queue, mảnh sách |
| Trang bị cá nhân | `js/gear.js`: PersonalGear, gearView | 8 ô, drop, phẩm, stat, so sánh và phân giải |
| Tên / dữ liệu trang bị legacy | `js/equipment.js`: Armory | Tên kiếm/pháp bảo, kỹ năng, nguyên liệu, bộ trang bị Field |
| UI legacy | `js/armory-ui.js` | Lò/túi/skill thuộc World |
| Field engine legacy | `js/game.js`: fieldEngine, start, update, settle | Đánh theo đợt, map World, tháp/preview cũ; vẫn tham gia boot |
| Legacy save/audio | `js/systems.js`: LS | Meta game cũ, checkpoint, SFX |
| Map tự do legacy | `js/travel.js` | Thiên Nam/Loạn Tinh Hải, phi hành, độn thuật; file còn tồn tại nhưng index Road không nạp |
| Dược viên | `js/garden.js`, world.js | Layer vườn, phản chiếu, trồng/thu hoạch |
| Nhân vật | `js/realm-art.js`, `js/motion.js` | Model theo cảnh giới, cast, motion, hand/feet anchor |
| Catalog | design-catalog, motion-catalog, sword-catalog, puppet-catalog, combo-skill-catalog, skill-preview-catalog | Mapping asset, clip, frame, pivot |
| FX, HUD | `js/design.js`: LinhDesign | Icon, frame, hiệu ứng hit/drop/UI, animation thanh tiến độ |
| Vấn Đạo art | vandao-atlas.js, vandao.js | Atlas boss rotation, sân, FX đặc trưng |
| Relic legacy | relic-battle.js | Kỹ năng pháp bảo trong Field; Road có relicStep riêng |
| Tải tài nguyên | asset-list.js, loading.js | Manifest, decode/cache, màn loading và retry |
| Audio | music.js, systems.js, assets/audio | BGM và SFX |
| Styles | css/path.css, css/cave.css, css/gear.css, css/hud17.css và các CSS khác | UI Road, phòng chế tạo/trang bị, chiến báo |
| Tests | `tests/` | JSC test mô phỏng DOM/data; một số test Node/Python |
| Xuất bản | `build.sh`, `tools/` | Copy source, atlas, manifest, xuất dist |

### 2.3 Ownership dữ liệu

- **s = Road state:** nhân vật chiến đấu, realm, tu vi, map, level khí vận, khoáng, kiếm, phù, vé, công pháp, khôi lỗi, pháp bảo, cá nhân, boss, thống kê.
- **p = World state:** linh thạch, hạt giống, cây đang trồng, dược liệu và tuổi, đan, đan phương, queue, lục dịch, nguyên liệu lõi trong equipmentV1.m.
- **a = build hiện tại:** `s.sets[s.set]`, một trong hai preset.
- **P = API engine Road:** tạo qua `cultivate()`, dùng chung cho UI/Idle/Vấn Đạo.
- **LinhCraft = C:** API thao tác dữ liệu p. Road gọi `world()` qua bridge thay vì cache đối tượng p lâu dài.
- Các biến runtime như hp, mobs, shots, fx, cool, trial, duel được giữ trong closure của road.js.

## 3. Cảnh giới, tu vi và đột phá

Nguồn: `RoadCore.ranks`, `hero(s)` trong path.js, `gate/canRise/risePanel/action('rise')` trong road.js.

| Đại cảnh giới | coreRealm | Bậc nội bộ | HP qua các bậc | Thần thức |
|---|---:|---|---|---:|
| Luyện Khí | 0 | 13 tầng | 100, 110, 120, 130, 140, 150, 160, 170, 180, 195, 210, 230, 250 | 6 |
| Trúc Cơ | 1 | sơ, trung, hậu, đại viên mãn | 350, 450, 600, 750 | 12 |
| Kết Đan | 2 | sơ, trung, hậu, đại viên mãn | 1100, 1450, 1900, 2400 | 24 |
| Nguyên Anh | 3 | sơ, trung, hậu | 10000, 16000, 25600 | 48 |
| Hóa Thần | 4 | sơ, trung, hậu | 100000, 160000, 256000 | 96 |

Hóa Thần là cảnh giới cao nhất lên được từ 24/12/2026 (`RoadCore.PEAK`), phải thắng Vấn Đạo ải 50 trước (`RoadCore.proof`).

- Thanh tu vi = `s.xp`, 0–100 cho **mỗi đại cảnh giới**.
- Luyện Khí tier = floor(xp × 12 / 100), giới hạn 0–12. Các realm khác tier = floor(xp × số bậc / 100) và chặn ở bậc cuối.
- Nếu có coreTier đã lưu, dùng max(tier suy ra, coreTier), sau đó giới hạn trong bảng.
- Bậc nhỏ tự tăng theo tu vi. Không có mỗi lần bấm đột phá nhỏ.
- Trúc Cơ và Kết Đan đạt trung/hậu/viên mãn ở các mốc 25/50/75. Nguyên Anh đạt trung/hậu từ 34/67 xp nguyên. Tầng cuối Luyện Khí cần 100 xp.
- Nguồn tăng tu vi Road hiện là dùng đan tu vi; khí vận và kill thông thường không trực tiếp tăng s.xp.
- Cần qua map đầu, có đan phù hợp và xp chưa đầy để dùng đan. Tu vi dư trên 100 bị mất.
- Đan cấp thấp vẫn dùng được ở realm cao hơn nhưng giảm hiệu quả theo công thức: floor(xp gốc / (1 + 2 × max(0, realm hiện tại − realm yêu cầu))).

| Đột phá đại cảnh giới | Điều kiện | Kết quả |
|---|---|---|
| Luyện Khí → Trúc Cơ | s.stage = 5, xp = 100, Trúc Cơ Đan ×1 | coreRealm=1, xp=0, coreTier=0, p.lv tối thiểu 14 |
| Trúc Cơ → Kết Đan | s.stage = 5, xp = 100, Kết Kim Đan ×1 | coreRealm=2, xp=0, coreTier=0, p.lv tối thiểu 18 |
| Kết Đan → Nguyên Anh | s.stage = 5, xp = 100, Ngưng Anh Đan ×1 | coreRealm=3, xp=0, coreTier=0, p.lv tối thiểu 22 |
| Nguyên Anh → Hóa Thần | s.stage = 5, xp = 100, s.bossCleared ≥ 50, Hóa Thần Đan ×1 | coreRealm=4, xp=0, coreTier=0, p.lv tối thiểu 26 |

Đột phá thành công tiêu hao đúng một viên, đầy HP theo stat mới, tải art cảnh giới và chạy hiệu ứng đột phá. Không có xác suất thất bại, linh thạch riêng hay boss gate bổ sung cho Kết Đan/Nguyên Anh. Đan luyện chế vẫn tốn linh thạch. Nút bên phải thanh tu vi vào risePanel, dẫn đến đan phòng khi thiếu đan hoặc xp.

**Review**: Nội dung mốc trung/hậu và Nguyên Anh đã có số liệu nhưng đại cảnh giới sau chưa có map riêng. Chưa có thời gian nhập định hay thiên kiếp trong progression này. p.lv chỉ được đồng bộ ở đại đột phá; p.xp và s.xp là hai dữ liệu khác nhau.

## 4. Chỉ số nhân vật và engine sát thương

### 4.1 Stat cơ sở

Từ HP H theo bảng trên:

| Chỉ số | Công thức mặc định |
|---|---|
| HP | H |
| Công lực (atk) | round(0,3 × H) |
| Phòng ngự (def) | round(0,1 × H) |
| Hồi phục/giây (regen) | H/100 |
| Bạo kích | 5% |
| Bạo thương | 1,7 lần |
| Tốc đánh | 1 |
| Thần thức | 6/12/24/48/96 theo cảnh giới |

Trang bị cá nhân bổ sung HP, atk, def, tốc đánh, hồi phục theo phần trăm; crit cộng điểm %, critDamage cộng trực tiếp theo %/100. Điểm thần thức hiện không tăng từ trang bị cá nhân. Chỉ số kiếm là hệ số và hiệu ứng của từng kiếm; không cộng toàn bộ vào atk cơ sở.

### 4.2 Công thức đánh

```text
crit = RNG × 100 < min(75, crit người đánh + bonus crit từ kiếm)
raw = atk người đánh × hệ số chiêu × (crit ? bạo thương : 1)
effectiveDef = max(0, def mục tiêu + extraDef)
damage = raw × atk / (atk + effectiveDef) × realmSuppression × modifier
d = max(2, realm mục tiêu) − max(2, realm người đánh)
realmSuppression = d > 0 ? 0.4^d : 1.25^(-d)
```

Luyện Khí/Trúc Cơ/Kết Đan được coi cùng mức khi tính hệ số áp chế, chênh lệch sức mạnh ở các realm này đến chủ yếu từ stat cơ sở. Kết Đan đánh Nguyên Anh bị nhân 0,4; Nguyên Anh đánh Kết Đan được nhân 1,25. Một đòn từ Nguyên Anh lên Hóa Thần cũng nhân 0,4.

Ví dụ bỏ qua crit, trang bị, skill, các modifier khác:

| Người đánh → mục tiêu cùng bậc | Atk / Def địch | Hệ số cảnh giới | Damage hệ số 1 trước làm tròn |
|---|---|---:|---:|
| Luyện Khí tầng 13 → Trúc Cơ sơ | 75 / 35 | 1 | 51,14 |
| Trúc Cơ viên mãn → Kết Đan sơ | 225 / 110 | 1 | 151,12 |
| Kết Đan viên mãn → Nguyên Anh sơ | 720 / 1000 | 0,4 | 120,56 |
| Nguyên Anh sơ → Kết Đan viên mãn | 3000 / 240 | 1,25 | 3472,22 |

- Damage thực tế làm tròn, tối thiểu 1 và không vượt HP còn lại đối với hit ra. Đòn vào có thể là số lẻ theo dt.
- Xuyên giáp tổng giới hạn 90%; def hiệu dụng không âm. Đánh dấu Xuyên Tâm cộng ×1,35 damage nhận trong 5 giây.
- Vấn Đạo gọi chung RoadCore.damage, sau đó áp cơ chế đặc trưng boss.
- Trang Minh Tâm giảm mọi sát thương nhận, Ngưng Thần giảm sát thương từ chiêu của boss. Khôi lỗi chắn giảm theo tỷ lệ block; sét boss chỉ tính nửa lượng chắn.
- Hồi máu liên tục theo dt, trần HP tối đa. Hồi từ pháp bảo một lần có thể tạm vượt max trước tick giới hạn.

### 4.3 Thần thức và preset

Có 2 preset; mỗi preset có `ids`, `trang`, `spell`, `pet`, `treasure` hoặc `relic`. Trang bị thân thể dùng chung.

| Thành phần | Chi phí |
|---|---:|
| Mỗi phi kiếm | 1–8, theo loại, có thể giảm 1 do affix |
| Phù đang xuất chiến | 1 |
| Khôi lỗi | 2 đến 8 mỗi con, theo bậc |
| Trang công pháp đang vận công | 0, chỉ chiếm ô |
| Pháp bảo | 0–5 tùy loại (Lôi ấn = 2) |

Tổng không vượt cap. Khi thao tác vượt cap, restore preset cũ. Khi migrate save, fitSets chủ động tháo bớt lần lượt kiếm dư, bảo, rối, phù hoặc kiếm cuối. Đồ vẫn trong túi.

### 4.4 Lực chiến vs DPS

`P.rating()` là điểm quy đổi ước lượng để so sánh build, không phải DPS đo thực tế:

- Giá trị gốc 30/0,83 từ đòn thường.
- Kiếm: 0,3 × power% (giá trị lưu dạng 100, 180...) × ước lượng thiên phú/cộng hưởng × quality / period, nhân hệ số công pháp của phi kiếm.
- Lôi ấn +360/5; pháp bảo có điểm cố định; phù +90/1,6 hoặc 240/1,6; khôi lỗi atk/0,92. Mỗi nguồn nhân hệ số công pháp của nó (`BiTich.arts`).
- Kết quả = round(10 × tổng giá trị × (1 + điểm đồ cá nhân/10000) × atk cơ sở/30 × 1,035 / √(phần sát thương còn nhận sau Minh Tâm × (1 + phần còn nhận từ chiêu boss) / 2) × (1 + block/100)).
- DPS thật của Thí Kiếm = tổng sát thương gây ra trong 60 giây / 60, có phân nguồn.
- Đánh nhiều địch, đốt, đóng băng, thiếu phù, boss kháng và animation delay có thể làm rating lệch DPS thực tế.

## 5. Lịch luyện, tài nguyên và khí vận

### 5.1 Map và mở khóa

Nguồn: `P.maps`, `P.unlock`, `RoadCore.enemy`, `road.step`. Có 6 map, stage = số map đã vượt (0–5), highestMap = stage + 1. Farm tự do map đã mở. Để mở map tiếp theo, phải bắt đầu thử thách trên map cao nhất, đủ số quái trong 60 giây. Từ map 3 cần diệt ít nhất một tinh anh. Map 6 không có map kế tiếp.

| ID | Map | Quái cần diệt | Trọng số phẩm khoáng [Phàm/Hạ/Trung/Thượng/Cực] | Dược liệu quý/quái | Tài nguyên nổi bật |
|---:|---|---:|---|---:|---|
| 1 | Thanh Trúc Lâm | 12 | 90/10/0/0/0 | 0% | Giấy, chu sa, khoáng |
| 2 | Hắc Thiết Sơn | 16 | 78/20/2/0/0 | 0% | Khoáng, thảo vụn |
| 3 | Yêu Thú Cốc | 20 + tinh anh | 64/27/8/1/0 | 0% | Linh kiện, mảnh/lõi từ tinh anh |
| 4 | Bách Thảo Viên | 24 + tinh anh | 52/31/14/3/0 | 0,5% | 12 loại linh thảo |
| 5 | Hỏa Vân Động | 30 + tinh anh | 42/33/18/6/1 | 1% | Mực, khoáng |
| 6 | Trúc Cơ Bí Cảnh | — | 32/34/22/10/2 | 2% | Dược liệu, khoáng phẩm cao |

Quái theo map luôn realm=0 ở RoadCore.enemy. Dùng HP cơ sở Luyện Khí tại index [0,2,4,6,9,12] ứng với sáu map.

| Loại quái | HP multiplier | Atk multiplier | Def multiplier |
|---|---:|---:|---:|
| Thường | 0,5 | 0,3 | 0,3 |
| Tinh anh | 2 | 0,6 | 0,8 |
| Yêu thú hiếm | 4 | 0,8 | 1 |

Spawn theo cụm: RNG ≥0,97 hiếm, ≥0,85 và <0,97 tinh anh, còn lại cụm thường 1–5 con. Cách nhau 0,24s trong cụm, 1,3+0,04×(map−1)s giữa cụm. Tối đa 30 mob trong runtime. Trial sử dụng chuỗi RNG cố định cho cấu trúc cụm. Ưu tiên mục tiêu tinh anh trong phạm vi, đòn thường đang chọn mobs[0].

### 5.2 Loot Road

| Tài nguyên | Quy tắc |
|---|---|
| Khoáng bất kỳ | Thường 12%, tinh anh 60%; map 2 và 5 ×1,25, thành 15%/75%. Offline 0,8% hoặc 1% |
| Phẩm khoáng | Roll lần 2 từ trọng số map sau khi áp khí vận; không rơi phẩm có weight 0 |
| Đảm bảo kiếm đầu | Mỗi 6 kill trong 36 kill đầu nếu chưa rèn và thiếu khoáng Phàm so với mốc, đảm bảo thêm Phàm |
| Chu sa | 1 mỗi 3 kill |
| Giấy | 1 mỗi 3 kill; map 1 có 25% thêm 1 |
| Thảo vụn | Từ map 2, 1 mỗi 4 kill; map 4 có 25% thêm 1 |
| Mực | Từ map 5, 1 mỗi 5 kill; map 5 có 25% thêm 1 |
| Dược liệu quý | Theo tỷ lệ map (bảng trên) |
| Nhang | 8% mỗi kill, quái hiếm online thêm 1 nén |
| Vé tham ngộ, Cơ Lệnh | 1% và 0,4% mỗi kill, trần 30 và 8 mỗi ngày |
| Linh kiện khôi lỗi | Mỗi 10 kill 65% được một; bản đồ 3 thêm 80% một linh kiện nữa |
| Cơ duyên | Thường 1, tinh anh (kể cả hiếm) 5 |
| Linh thạch | Mỗi 8 kill +3 vào p.gold (chưa kể phân giải đồ cá nhân) |
| Linh thảo | Mỗi 8 kill +1 (map 4 luân phiên 12 loại, các map khác chỉ 3 loại đầu) |
| Hạt giống | Mỗi 40 kill +1 hạt, luân phiên 12 loại |
| Tàn quyển đan + lõi | Mỗi 4 tinh anh tại map ≥3 gọi C.reward(p, map−2); thắng Vấn Đạo cũng gọi C.reward |
| Trang bị cá nhân | Roll độc lập (xem mục 9) |

Loot quý và loot khi offline dùng chung hàm kill, có khác biệt xác suất khoáng và không spawn tinh anh offline. Quái trong Thí Kiếm/Vấn Đạo không gọi kill farm thường. 

### 5.3 Khí vận

- Khởi tạo level=1, qi=0. Điểm cần lên level kế tiếp = 40×level². Khi đủ, trừ điểm và tăng level, có thể tăng nhiều cấp.
- Vái 1 nhang = +20 cơ duyên. Có thao tác 1 hoặc 10 nén.
- Trọng số phẩm i tại khí vận L = weight gốc × (1 + 0,025×min(19,L−1))^i. Normalize toàn bộ weights để ra tỷ lệ %. Hiệu ứng khoáng đạt trần ở level 20. Không thay đổi tỷ lệ rơi khoáng tổng.
- Khí vận cũng quyết định bậc phẩm trang bị cá nhân (mục 9).
- ETA tới cấp sau = ceil((need−qi)/rate), rate đo điểm cơ duyên mỗi phút, UI chuyển thành ngày/giờ/phút.
- Sau mỗi 20s farm thường, lưu quái/phút, phù/phút, điểm/phút và ước lượng tài nguyên/giờ theo map. Đổi cấu hình ảnh hưởng chữ ký đo hiệu suất sẽ xóa mẫu cũ.

## 6. Phi kiếm

Phi kiếm là một hệ riêng, túi riêng, dùng thần thức riêng trong ngân sách chung. 8 loại kiếm rèn được; Thanh Trúc Phong Vân Kiếm là pháp bảo số 11, không phải kiếm rèn thứ 9.

### 6.1 Catalog và cơ chế

Nguồn: path.js types, period, scale; tên từ equipment.js; thi triển road.js land/power/step.

| ID | Tên | Power ở Phàm | Chu kỳ cơ sở (s) | Thần thức | Mở sau số map | Khoáng cùng phẩm |
|---:|---|---:|---:|---:|---:|---:|
| 1 | Thanh Trúc Kiếm | 100% | 1,2 | 1 | 0 | 6 |
| 2 | Tùng Văn Kiếm | 65% | 0,6 | 2 | 1 | 8 |
| 3 | Hàn Thiết Kiếm | 180% | 1,6 | 2 | 3 | 12 |
| 4 | Bạch Lộ Kiếm | 85% | 1,3 | 2 | 2 | 10 |
| 5 | Xích Sa Kiếm | 135% | 1,5 | 3 | 3 | 14 |
| 6 | Lưu Vân Kiếm | 90% | 0,9 | 3 | 4 | 16 |
| 7 | Tử Điện Kiếm | 160% | 1,4 | 4 | 5 | 18 |
| 8 | Trọng Nhạc Kiếm | 1200% | 3,5 | 8 | 5 | 24 |

| Kiếm | Thiên phú thực thi | Cộng hưởng 3 thanh cùng loại | Cộng hưởng 5 thanh cùng loại |
|---|---|---|---|
| Thanh Trúc | Bay nhanh 1,18× | +15% damage | Mỗi 5 hit tạo thêm 1 hit |
| Tùng Văn | 10% liên kích (+affix) | +20 điểm % liên kích | Mỗi 10 hit đánh thêm 3 hit |
| Hàn Thiết | Xuyên 20% giáp | Mỗi hit phá 5% giáp, max 30%, 5s | Chia sẻ phá giáp cho các đòn khác trong 5s |
| Bạch Lộ | Làm chậm 2s, speed địch ×0,7 | Tích hàn khí, kéo dài slow | Đủ 3 tầng đóng băng 1,5s |
| Xích Sa | Đốt 3s, tick mỗi 1s, 24% hệ số hit mỗi tầng, max 3 | Lửa lan khi mục tiêu chết | Đủ 3 tầng nổ trong bán kính 95 |
| Lưu Vân | Xuyên thêm 2 địch | Xuyên thêm 4 địch tổng | Đánh lại các địch đã xuyên khi về |
| Tử Điện | Khi crit gọi sét hit thêm ×0,7 | Lan tới 3 địch | Nếu không còn địch khác, thêm hit ×1,4 lên địch đơn |
| Trọng Nhạc | Mỗi đòn cùng mục tiêu +20%, max +100%; tốc bay 0,62× | +30% ở Vấn Đạo/Thí Kiếm | Mỗi đòn thứ 4 nhân đôi |

Cộng hưởng tính theo số kiếm thật đang đeo cùng k, không theo tổng kiếm trong túi. Từng kiếm có cooldown, offset ban đầu theo index, đòn trúng tại thời gian flight age 0,31; đường về có thể hit tại 0,61 và kết thúc 0,68. Age nhân tốc bay. Chọn art/motion phù hợp qua sword catalog và RealmArt.body.

### 6.2 Phẩm và roll affix

Phẩm q=0..4 là Phàm, Hạ, Trung, Thượng, Cực. Power = round(basePower×(1+0,2×q)); hệ số tương ứng 1/1,2/1,4/1,6/1,8. Không tăng thần thức do phẩm. Số dòng ngẫu nhiên = 1+floor(q/2), tương ứng 1/1/2/2/3. Các dòng không trùng nhau.

| ID | Thuộc tính | Max | Trọng số khi roll |
|---:|---|---:|---:|
| 0 | Công | 15% | 30 |
| 1 | Thu kiếm / giảm chu kỳ | 12% | 25 |
| 2 | Bạo kích | 9 điểm % | 20 |
| 3 | Đánh boss | 24% | 15 |
| 4 | Tinh anh | 26% | 10 |
| 5 | Xuyên giáp | 18% | 10 |
| 6 | Bạo thương | 32% | 10 |
| 7 | Quái thường | 25% | 10 |
| 8 | Kết liễu khi HP ≤30% | 30% | 10 |
| 9 | Liên kích | 15% | 12 chỉ Tùng Văn |
| 10 | Thời gian hiệu ứng | 40% | 12 chỉ Bạch Lộ và Xích Sa |
| 11 | Tốc bay | 20% | 8 |
| 12 | Tiết kiệm thần thức | 1 | 3 từ kiếm ID≥5 |

Trọng số được normalize mỗi lượt và xóa dòng đã roll. Tier roll độc lập: 75% thấp, 22% trung, 3% cao. Dòng 0–4 dùng khoảng riêng: Công 3–6/7–10/11–15, Thu kiếm 3–5/6–9/10–12, Crit 1–3/4–6/7–9, Boss 5–9/10–16/17–24, Tinh anh 6–10/11–18/19–26. Các dòng còn lại lấy khoảng [ceil(max×0,2), ceil(max×0,4)] / [ceil(max×0,45), ceil(max×0,7)] / [ceil(max×0,75), max].

Hệ số hit của kiếm = power/100 × (1+công%) × (1+affix đúng loại địch%). Kết liễu, cộng hưởng, crit, armor và mark áp tiếp sau. Chu kỳ = basePeriod × (1−thuKiếm%) × (Kiếm ảnh ? 0,85 : 1) × (Tụ Khí Phiên ? 0,5 : 1) / tốc đánh.

### 6.3 Túi, so sánh, phân giải

- Túi tối đa 120 UID; forge kiểm tra nguyên liệu, stage và sức chứa trước khi trừ khoáng.
- Đeo/tháo, kéo thả vào đội hình, đổi kiếm cụ thể, so sánh; hai preset chia sẻ túi.
- Quick equip giải bài toán chọn tập kiếm tối ưu rating trong phần thần thức còn lại, xét đóng góp cộng hưởng (1–2, 3–4, ≥5 cùng loại); giữ nguyên phù/rối/bảo/công pháp.
- Không phân giải kiếm khóa hoặc đang dùng trong bất kỳ preset nào.
- Phân giải trả 2 khoáng đúng phẩm; riêng Hàn Thiết trả 4. Phân giải hàng loạt lọc theo phẩm và loại, bỏ chọn món muốn giữ.
- Tuỳ chọn recycle tự phân giải kiếm Phàm mới nếu cả hai preset đều không còn chỗ và kiếm không cải thiện rating khi thay vào. Mặc định không tự hủy.
- Luyện khí hiện có showcase kiếm to và animation xem mẫu; dữ liệu asset tách khỏi logic.

## 7. Công pháp, phù lục và khôi lỗi

### 7.1 Công pháp

Từ 24/12/2026 công pháp là 7 dòng bí tịch (5 đánh, 2 nghề), 41 trang, 6 bậc: tham ngộ, hợp nhất, lĩnh ngộ, vận công. Luật, số và cách lưu: [Cong-phap-Bi-tich.md](Cong-phap-Bi-tich.md). Bốn công pháp đầu tiên đã bỏ.

### 7.2 Phù lục

| Phù | Mở | Công thức / mẻ | Thành phẩm | Damage thực thi |
|---|---|---|---:|---|
| Hỏa Cầu | Ban đầu | 1 giấy + 1 chu sa | 10 | 3×atk, tối đa 7 mục tiêu |
| Liên Châu | stage≥4 | 2 giấy + 2 chu sa + 1 mực | 10 | 8×atk, tối đa 12 mục tiêu |

- Đeo một loại tốn 1 thần thức, mỗi cast tiêu hao 1 lá; cooldown 1,6s. Hệ số thêm theo Huyền Hỏa Phù Kinh.
- Idle chỉ dùng khi số quái nhìn thấy ≥ threshold, chỉnh được 1–8 (mặc định 4). Vấn Đạo/Thí Kiếm không cần threshold. Thí Kiếm không tiêu hao kho phù.
- Auto chế bù khi dùng, có mức reserve 0/20/50/100 (mặc định 20); không tự dùng nguyên liệu khác thiếu công thức.
- Có xử lý nguyên liệu: 2 Thanh Trúc 10 năm → 10 giấy; 2 Huyết Linh Chi 10 năm → 5 mực; 2 Xích Sa (material id5) → 5 chu sa. Cây lâu năm không dùng ở chế biến thường.
- UI hiện ghi 95/240 công theo số cứng; hệ số thực tế ở Road là 300%/800% trước crit và giáp.

### 7.3 Khôi lỗi

Làm lại 24/12/2026: đội nhiều con theo thần thức, sao, bộ, máu riêng, triệu hồi bằng Cơ Lệnh. Luật và số liệu: docs/Khoi-loi.md.

## 8. Pháp bảo

Có một slot pháp bảo trong build, Lôi ấn và treasure 1–11 loại trừ nhau. Không giới hạn cảnh giới trực tiếp trong action makeRelic; điều kiện chính là nguyên liệu. Mỗi loại sở hữu boolean, không có roll phẩm/affix như kiếm.

| ID | Pháp bảo / tuyệt kỹ | Thần thức | CD | Luyện chế (khoáng + linh thảo/lõi) | Hiệu ứng Road thực thi |
|---:|---|---:|---:|---|---|
| 0 | Lôi ấn / Thiên lôi | 2 | 5s | 8 Trung, 2 Thanh Trúc ≥50 năm, 1 Yêu hạch | 12×atk một mục tiêu |
| 1 | Kiếm Hạp / Bách Kiếm Xuất Hạp | 3 | 12s | 6 Hạ, 5 Thanh Trúc | 6 hit ×1,5, đổi mục tiêu nếu chết |
| 2 | Hộ Tâm Kính / Kính Phản | 2 | 16s | 6 Hạ, 1 Ngọc Tủy Chi | 3s chặn sát thương và trả phản kích |
| 3 | Truy Phong Linh / Phong Nhãn | 2 | 12s | 6 Hạ, 8 Thanh Trúc | Hút quái ~3s, 6 nhịp ×1 trong vùng 90 |
| 4 | Định Sơn Ấn / Thái Sơn Áp Đỉnh | 3 | 15s | 12 Trung, 2 Tùng Chi | Hit ×6 trong vùng 100, choáng 2s, xóa event boss đang chờ |
| 5 | Huyễn Nguyệt Luân / Song Nguyệt | 3 | 11s | 12 Trung, 2 Bạch Mai | Hai nhịp ×3 toàn bộ địch trong phạm vi |
| 6 | Dưỡng Sinh Bình / Cam Lộ | 0 | 1 lần | 12 Trung, 2 Bạch Liên ≥500 năm | Khi HP≤50%, hồi 30% HP |
| 7 | Tụ Khí Phiên / Linh Khí Triều | 3 | 18s | 12 Trung, 4 Tụ Khí Thảo | 5s chu kỳ kiếm ×0,5 |
| 8 | Phá Quân Toa / Xuyên Tâm | 4 | 14s | 18 Thượng, 3 Tùng Chi | Sau 1,3s hit ×8 toàn bộ địch, mark mục tiêu +35% damage trong 5s |
| 9 | Vạn Kiếm Đồ / Thiên Kiếm Trận | 5 | 20s | 18 Thượng, 5 Thanh Trúc ≥100 năm | 8 nhịp ×2 vùng 105, trong 4s |
| 10 | Niết Bàn Đăng / Phượng Hoàn | 0 | 1 lần | 18 Thượng, 3 Liên Ngẫu | Khi chí tử, hồi 50% và hit ×5 toàn bộ địch |
| 11 | Thanh Trúc Phong Vân Kiếm / Tịch Tà Thần Lôi | 3 | 10s | 24 Cực, 12 Thanh Trúc ≥1000 năm | 3 nhịp ×5, nhịp đầu lan tới 4 địch ×3 và xóa event boss |

Với pháp bảo 1–11, khoáng cần = phẩm index ×6. Hệ số damage trong bảng là theo atk chủ nhân trước crit và mitigation. Hầu hết tự kích hoạt khi có mục tiêu và hết cooldown; hai bảo phòng ngự tự kích hoạt theo HP. Cooldown/cờ dùng một lần nằm trong cool, reset khi reset trận/map.

**Cần review:** mô tả trong equipment.js thuộc cả legacy, ví dụ Kiếm Hạp + kiếm phụ, hồi chiêu khác của Tụ Khí Phiên, Cam Lộ hồi khôi lỗi, charge theo số Thanh Trúc. Những hiệu ứng đó không đồng nghĩa Road đã thực thi. Road Thanh Trúc Phong Vân Kiếm hiện kích 3 nhịp theo CD 10s, không có charge theo số kiếm thật. Hai pháp bảo CD=0 chiếm slot dù không tốn thần thức.

## 9. Trang bị nhân vật

**Tách biệt phi kiếm và pháp bảo.** Nguồn gear.js, PersonalGear. Có 8 slot duy nhất, mỗi slot chỉ có 1 món đang mặc và 1 món mới chờ xử lý. Không dùng thần thức, không nằm trong s.bag phi kiếm.

| Slot | Dòng chính |
|---|---|
| Áo | Sinh lực |
| Mũ | Phòng ngự |
| Giày | Tốc đánh |
| Nhẫn | Bạo kích |
| Ngọc bội | Hồi phục |
| Vòng cổ | Công |
| Dây đai | Sinh lực |
| Giáp trong | Phòng ngự |

### 9.1 Phẩm và level

- 13 tên phẩm: Phàm, Linh, Huyền, Địa, Thiên, Cổ, Tiên, Thần, Thánh, Đạo, Hỗn Độn, Hồng Mông, Vô Cực.
- Rank 1–6 là 6 phẩm không sao; rank 7 trở lên phân nhóm 5 sao bắt đầu từ Cổ. Công thức thực tế max=6+(13−5)×5=46, danh mục rank 7–46 thuộc Cổ đến Hồng Mông; rank 6 và rank 7–11 cùng tên Cổ. Vô Cực có tên và art nhưng bảng index hiện chưa tới. Cần review cách mapping.
- Khí vận L quyết định rank trần min(L,46). Trừ ngẫu nhiên 0/1/2/3/4/5 với xác suất 2%/8%/20%/35%/25%/10%; hạ giới hạn rank=1.
- Item level=1+5×(map−1)+random nguyên 0–4. Map 1 Lv1–5, map 6 Lv26–30.
- Roll nội tại nguyên 90–100, đồng xác suất. Với rank>1 có một dòng phụ ngẫu nhiên trong 6 dòng còn lại.

### 9.2 Công thức thuộc tính

```text
v = (1 + 0.095×(rank−1)) × (1 + 0.018×(lv−1)) × roll/100
dòng chính = round2(v × hệ số dòng)
dòng phụ = round2(v × hệ số dòng × 0.4)
```

Hệ số theo [HP, DEF, speed, crit, regen, atk, critDamage] = [1,6; 2; 0,6; 0,8; 3; 1,6; 2].

Điểm đơn món score=round((1+0,095×(rank−1))×(1+0,018×(lv−1))×roll×(rank>1?1,4:1)). Chỉ số tất cả món cộng dồn rồi áp vào base stats. Gear không cung cấp thần thức hoặc kiếm phụ.

### 9.3 Drop và luồng nhận

| Nguồn | Tỷ lệ | Số món khi rơi |
|---|---:|---:|
| Quái thường | 0,5% | 1 |
| Tinh anh | 5% | 1 |
| Yêu thú hiếm (source boss) | 30% | 1–2 |
| Vấn Đạo thắng lần đầu | 100% | 2–3 |
| Vấn Đạo thắng lại | 20% | 1 |

Slot ngẫu nhiên đều. Nếu pending đang có điểm cao hơn hoặc bằng, phân giải đồ mới. Nếu đồ mới tốt hơn, phân giải pending cũ và giữ pending mới. Người chơi xem so sánh với món đang dùng, chọn **Giữ nguyên** (phân giải món mới) hoặc **Thay trang bị** (phân giải món cũ và mặc mới). Trả rank×2+lv linh thạch và 1+gradeIndex tinh hoa. Tinh hoa đã lưu nhưng chưa có cơ chế tiêu hao/nâng đồ cá nhân hoàn chỉnh. Chưa có chế tạo đồ cá nhân hoặc reroll stat.

## 10. Động phủ, dược viên và luyện đan

### 10.1 Động phủ

Màn chính của động phủ là bản đồ tĩnh có animation môi trường theo batch 18: lư hương Khí vận, Linh điền, Đan phòng, Luyện khí, Khôi lỗi, Phù lục. Có đường vào Thí Kiếm, Chiến báo và Thiết lập. Pháp bảo có lò luyện riêng từ menu hoặc showcase. `cavePanel`, `alchemyPanel`, `swordPanel`, `treasurePanel`, `puppetPanel` nằm trong road.js. Linh điền dùng bridge tới world.js.

### 10.2 Linh điền

| Thuộc tính | Quy tắc |
|---|---|
| Số luống | 6 ban đầu, mỗi lần mở +3 với 120 linh thạch, max 15 |
| Hạt giống | Ban đầu 1 mỗi loại trong 12 loại |
| Gieo | Tốn 1 hạt, hẹn end=now+10 phút |
| Thu hoạch | Sau end nhận 1 cây đúng tuổi, +2 hạt, dọn luống |
| Lục dịch | Ban đầu 3 giọt; mỗi 2h hồi 1, cap=5+world.rank() (rank Phàm=0, Luyện Khí=1, Trúc Cơ=2...) |
| Tưới | 1 giọt giảm thời điểm chín 2h, dùng tiếp được với cây đã chín tới 3000 năm |
| Compost | 4 thảo vụn đổi 1 lục dịch khi chưa đầy bình |

| Tuổi cây | Thời gian tương đương từ lúc gieo | Mục đích |
|---|---:|---|
| 10 năm | 10 phút | Đan/phù cơ bản |
| 50 năm | 60 phút | Lôi ấn, Hoàng Long |
| 100 năm | 4 giờ | Trúc Cơ Đan, Kim Tủy, Vạn Kiếm Đồ |
| 500 năm | 12 giờ | Kết Kim Đan, Dưỡng Nguyên, Dưỡng Sinh Bình |
| 1000 năm | 24 giờ | Ngưng Anh Đan, Thanh Trúc Phong Vân Kiếm |
| 3000 năm | 72 giờ | Hóa Thần Đan |

C.age dựa trên g.end và thời gian hiện tại. Tuổi được cập nhật theo wall clock kể cả offline. Có 12 loại cây theo ID ổn định:

| ID | Linh thảo | ID | Linh thảo |
|---:|---|---:|---|
| 0 | Thanh Linh Thảo | 6 | Thanh Trúc |
| 1 | Huyết Linh Chi | 7 | Bạch Liên |
| 2 | Tụ Khí Thảo | 8 | Liên Ngẫu |
| 3 | Tử Hầu Hoa | 9 | Chu Lan |
| 4 | Thiên Linh Quả | 10 | Tùng Chi |
| 5 | Ngọc Tủy Chi | 11 | Bạch Mai |

`p.herbs[id]` là tổng cây mọi tuổi. `p.aged[id][tuổi]` là tập con ≥50 năm. Cây 10 năm = tổng trừ cây ≥50. Lấy nguyên liệu ưu tiên đáp ứng yêu cầu tuổi cao trước, sau đó cây thường và cây đủ tuổi tăng dần. Bảo vệ mặc định cây ≥500 năm khỏi công thức yêu cầu tuổi thấp, có nút cho phép dùng cây cổ. Cần giữ invariant tổng tuổi không vượt tổng cây.

### 10.3 Toàn bộ đan phương

Ký hiệu tuổi trong ngoặc là yêu cầu tối thiểu; không ghi tuổi nghĩa là 10 năm. Mọi mẻ cần học đan phương, đủ nguyên liệu, tiền và hàng đợi còn chỗ.

| ID | Đan | Cảnh giới yêu cầu dùng | Mảnh học | Tu vi gốc | Linh thảo / mẻ | Lõi | Phí | Phút |
|---:|---|---|---:|---:|---|---|---:|---:|
| 0 | Tụ Khí Đan | Luyện Khí | 0 | 10 | Thanh Linh Thảo×3, Tụ Khí Thảo×2 | — | 10 | 2 |
| 1 | Bồi Nguyên Đan | Luyện Khí | 3 | 18 | Huyết Linh Chi×2, Tụ Khí Thảo×3 | — | 10 | 4 |
| 2 | Trúc Cơ Đan | Luyện Khí | 5 | Đột phá | Ngọc Tủy Chi×1 (100 năm), Tử Hầu Hoa×3, Thiên Linh Quả×2 | Yêu hạch×2 | 10 | 6 |
| 3 | Kết Kim Đan | Trúc Cơ | 12 | Đột phá | Bạch Liên×2 (500 năm), Liên Ngẫu×3, Ngọc Tủy Chi×2 | Sơn Tủy×3 | 20 | 8 |
| 4 | Ngưng Anh Đan | Kết Đan | 20 | Đột phá | Chu Lan×2 (1000 năm), Tùng Chi×4, Ngọc Tủy Chi×3 | Ma Tinh×5 | 30 | 10 |
| 5 | Hóa Thần Đan | Nguyên Anh | 10 | Đột phá | Bạch Mai×1 (3000 năm), Thiên Linh Quả×4, Tùng Chi×4 | Độc Tinh×5 | 40 | 12 |
| 6 | Hoàng Long Đan | Trúc Cơ | 8 | 24 | Tử Hầu Hoa×2 (50 năm), Huyết Linh Chi×2 | — | 20 | 6 |
| 7 | Kim Tủy Đan | Kết Đan | 15 | 32 | Ngọc Tủy Chi×2 (100 năm), Bạch Liên×3 | — | 30 | 8 |
| 8 | Dưỡng Nguyên Đan | Nguyên Anh | 18 | 40 | Chu Lan×2 (500 năm), Thiên Linh Quả×2 | — | 40 | 10 |

- Tụ Khí Đan biết sẵn. Track/Ghim ưu tiên nhận mảnh đan phương đó; nếu hoàn thành hoặc chưa ghim, thứ tự pool [1,2,6,3,7,4,8,5]. Mỗi C.reward nhận 1 mảnh, 1% nhận đủ mảnh. Ghép tiêu hao đủ mảnh để đặt books[id]=1.
- Nguồn C.reward: thắng một lần Vấn Đạo bất kỳ (thắng lại cũng được) hoặc mỗi 4 tinh anh map≥3. level≥1 nhận Yêu hạch ID7; ≥2 thêm Sơn Tủy ID8; ≥3 Ma Tinh ID11; ≥4 Độc Tinh ID10. Mỗi loại +1. Có thể đổi 3 dược liệu quý → 1 Yêu hạch.
- Từ 2026-12-25 một mẻ luyện được nhiều lần: `C.brew(p,i,t,times)`, trần `C.most()` là 99 lần hoặc đủ 8 giờ lửa, đan đột phá mỗi mẻ một lần. Nguyên liệu và phí nhân theo số lần, thời gian cộng dồn, từng viên ra lò khi xong. Mẻ lưu thêm `more` (số lần còn chờ) và `ms` (thời gian mỗi lần).
- Kho tối đa 3 mẻ đang chạy/chờ. Giờ kết thúc mẻ mới = max(now,end mẻ cuối)+duration; chạy nối tiếp.
- Trừ toàn bộ nguyên liệu ngay khi đặt mẻ. Thành phẩm 85% một viên / 15% hai viên. Không có thất bại. Thành phẩm tự vào kho khi hết thời gian, kể cả offline.
- Việc brew hiện không check realm trước chế; realm check khi dùng đan tu vi. Đan đột phá chỉ dùng ở gate tương ứng.
- Tỷ lệ giảm hiệu quả đan cấp thấp xem mục 3. Ví dụ Tụ Khí Đan ở Trúc Cơ chỉ +3 tu vi, ở Kết Đan +2.
- Không có hệ thống phẩm chất viên, độc đan hay hủy mẻ.

## 11. Vấn Đạo và Thí Kiếm

### 11.1 Vấn Đạo

Đấu boss 1 mục tiêu trong màn idle riêng, cùng hệ tọa độ. Tầng tối đa chọn = bossCleared+1. Mỗi 10 tầng xoay vòng 10 model và skill, tăng stat theo bảng cảnh giới. Chuẩn bị build trước khi vào; snapshot a bằng deep copy. Khi đang đánh chỉ được rút lui; không chỉnh cấu hình. Thời gian trận 60 giây. Thua nếu hết giờ/hết HP/rút lui, thắng khi HP boss về 0.

| Vị trí vòng | Boss | Cơ chế | Chu kỳ chiêu |
|---:|---|---|---:|
| 1 | Sơn Nhạc | Hai sóng chấn địa | 7s |
| 2 | Thiết Nham | +80 giáp 3s, raw hit ≥6×atk boss phá giáp | 9s |
| 3 | Cuồng Phong | Ba vồ cách 0,45s | 7s |
| 4 | Xích Diệm | Ba hỏa cầu, kháng 45% sát thương phù | 8s |
| 5 | Cự Linh | Hai linh thú/ma ảnh lao tới; phù có thể phá từng bóng | 8s |
| 6 | Thanh Mộc | Hồi 2% HP mỗi nhịp ×3, phù ngắt hồi | 8s |
| 7 | Kim Cang | 8 lớp khiên, giảm 60% damage mỗi hit, tái tạo | 10s |
| 8 | Lôi Quân | Sét xuyên nửa tỷ lệ chắn | 9s |
| 9 | Huyền Ảnh | Blink, nhận 0,75 damage bình thường hoặc ×1,9 trong 3s suy yếu | 8s |
| 10 | Ma Tôn | Dưới 50% máu cuồng hóa, CD chiêu 5s, đòn thường nhanh hơn, thêm ma ảnh | 8s |

Chiêu đầu tại 4s. Đòn thường đầu 2,2s, sau đó thông thường 2,4s; cuồng hóa 1,6s. Đòn thường event loss=6; chiêu đặc biệt loss khác nhau; damage vào nhân vật qua damage chung và guard/hộ thể. Boss có thể bị kéo lùi lịch cast bởi stun/frozen/slow. Quái xa dừng x≈279, gần x≈249.

### 11.2 Thang độ khó boss

Nguồn `RoadCore.boss(n)`, với n bắt đầu từ 1.

```text
group = floor((n−1)/10)
i = (n−1)%10
realm = min(4, group<3 ? group : group<6 ? 3 : 4)
tier = realm<3 ? floor(i×(số bậc−1)/9)
       : group>=8 ? 2 : (group−3)%3
step = n>90 ? n−81 : i
endurance = [30,136,225,269,715,716,800][min(group,6)]
HP boss  = round(baseHP × (endurance + step))
DEF boss = baseDEF × (1+0,035×step)
ATK boss = baseATK × (1+0,035×step) × (realm>0 ? 2,5 : 1)
```

| Tầng | Cảnh giới boss | Ví dụ stat tầng đầu nhóm |
|---|---|---|
| 1–10 | Luyện Khí | 1: HP 3000, ATK 30, DEF 10 |
| 11–20 | Trúc Cơ | 11: HP 47600, ATK 262,5, DEF 35 |
| 21–30 | Kết Đan | 21: HP 247500, ATK 825, DEF 110 |
| 31–40 | Nguyên Anh sơ | 31: HP 2690000, ATK 7500, DEF 1000 |
| 41–50 | Nguyên Anh trung | 41: HP 11440000, ATK 12000, DEF 1600 |
| 51–60 | Nguyên Anh hậu | 51: HP 18329600, ATK 19200, DEF 2560 |
| 61–70 | Hóa Thần sơ | 61: HP 80000000, ATK 75000, DEF 10000 |
| 71–80 | Hóa Thần trung | 71: HP 128000000, ATK 120000, DEF 16000 |
| ≥81 | Hóa Thần hậu | 81: HP 204800000, ATK 192000, DEF 25600 |

Boss có base HP nhân endurance rất cao để biến Vấn Đạo thành kiểm tra DPS trong 60s. Không có trần tầng cứng. Các con số này không trực tiếp tương đương sức mạnh một tu sĩ PvP cùng cảnh giới.

### 11.3 Thưởng và chiến báo

- Thắng tầng mới: +5 vé tham ngộ, +3 nhang, +100 cơ duyên, drop 2–3 trang bị cá nhân. Cập nhật bossCleared/rewardClaimed.
- Thắng lại: không nhận gói lần đầu, vẫn roll trang bị và nhận mảnh đan phương/lõi.
- Mọi lần kết thúc (kể cả thua) hao 3 độ bền rối đang dùng; phù tiêu hao thực tế. Gọi offline khi kết trận theo thời gian chưa settle. 
- History tối đa 30 trận, lưu win, % máu boss còn, time, signature build, used, wear, damage theo nguồn. bossBest[tầng] ưu tiên HP boss còn thấp hơn rồi thời gian ngắn hơn.
- Vấn Đạo UI chọn tầng, tên boss, quà dưới dạng icon, mô tả item, chỉnh build, chiến báo. Combat chạy chung P.stats() với idle.
- Thí Kiếm 60s dùng stats phòng ngự của tầng boss chọn, mục tiêu HP 1e15. Lưu tối đa 8 kết quả DPS, damage theo tên nguồn và build. Có thể preview model theo cảnh giới; model preview không thay đổi stat thực.

## 12. Main quest và chỉ dẫn

### 12.1 Hiện trạng

Chỉ dẫn hiện viết trực tiếp trong `goal()`, HUD .guide, `drawPanel(tab=16)`:

| Điều kiện hiển thị hành trình | Hoàn thành khi |
|---|---|
| Rèn phi kiếm | bag.length>0 |
| Trang bị phi kiếm | preset có kiếm |
| Mở Hắc Thiết Sơn | stage>0 |
| Luyện Tụ Khí Đan | xp>0 hoặc đã Trúc Cơ |
| Mở Trúc Cơ Bí Cảnh | stage=5 |
| Đột phá Trúc Cơ | s.up |
| Đột phá Kết Đan | coreRealm≥2 |
| Đột phá Nguyên Anh | coreRealm≥3 |

goal ưu tiên trang bị/rèn kiếm đầu, sau đó đột phá sẵn sàng, dùng Tụ Khí Đan, mở map tiếp hoặc chuẩn bị đan/tu vi. Khi tới Nguyên Anh gợi ý Thí Kiếm. Các nút điều hướng đến màn liên quan. Chưa có lịch sử từng nhiệm vụ, thưởng quest riêng, nhiệm vụ NPC, hệ thống chapter narrative hay 30 main quest được cấu hình. Quest đang suy trực tiếp từ state (có thể hiện chưa hoàn thành lại nếu phân giải hết kiếm).

### 12.2 Đề xuất mở rộng đến Nguyên Anh (chưa triển khai)

Giữ phạm vi MVP: mở nội dung theo gameplay sẵn có. Không thêm map/boss/art mới chỉ để khớp tên nhiệm vụ khi engine chưa hỗ trợ.

| Chặng | Các mốc nhiệm vụ đề xuất | Điều kiện cuối |
|---|---|---|
| Luyện Khí | Rèn, đeo kiếm; thử thách map 1; luyện đan; học công pháp; mở đủ 6 map; tìm Trúc Cơ Đan | Đột phá Trúc Cơ |
| Trúc Cơ | Gieo/dưỡng cây; chọn preset; lĩnh ngộ công pháp hoặc chế khôi lỗi; thắng Vấn Đạo đầu nhóm Trúc Cơ; học Kết Kim Đan; đạt tu vi 100 | Đột phá Kết Đan |
| Kết Đan | Luyện một pháp bảo; cải thiện hệ trang bị; thắng Vấn Đạo nhóm Kết Đan; nuôi Chu Lan 1000 năm; học/ngưng đan; đạt tu vi 100 | Đột phá Nguyên Anh |
| Endgame tạm | Hoàn thiện build, Thí Kiếm, Vấn Đạo tiếp, farm và luyện chế | Chờ mở rộng Hóa Thần |

Khi quyết định bổ sung quest engine, tách các trường quest id, prerequisite, objective, counter type, target, unlock, navigation, reward, status. Ghi nhận event hoàn thành một lần độc lập inventory hiện tại, migrate save cũ theo realm và progress, cho phép hoàn thành trước khi nhận, không ép nhánh build. Cần xem xét riêng việc boss gate có nên bắt buộc để đột phá hay chỉ là chỉ dẫn.

## 13. Offline, save và tương thích

### 13.1 Offline

`P.offline(now)` lấy from=max(last,lastSettledAt), không nhận lại nếu now≤from. Tính tối đa 480 phút (8 giờ). Cơ sở quái/phút theo map=[12,9,7,5,4,3]. Speed=min(300, kpm hoặc rate hoặc base). Nhu cầu phù dựa trên usage đã đo, max 40 lá/phút nếu có kpm. Nếu phù không đủ, phối hợp tốc độ có phù và tốc độ plain/base theo tỷ lệ đủ phù; tiêu hao thật và auto chế nếu đủ nguyên liệu. Lưu phần lẻ fraction và charmFraction để không mất tiến độ làm tròn.

Giả lập từng kill thường với flag idle; nhận tài nguyên, cơ duyên, mảnh/linh kiện/hạt, gear và hao rối như logic kill, không tự mở map hoặc thắng Vấn Đạo. Offline khoáng có tỷ lệ thấp hơn online. `s.last=s.lastSettledAt=now` trước roll, lưu và mở chiến báo khi trở về.

Wall-clock của World xử lý lục dịch, tuổi cây và mẻ đan; tick 1s khi visible, advance/save khi đổi visibility. Road mode tắt training cũ; mặc định không tự tăng s.xp offline.

### 13.2 Keys và schema

| localStorage key | Owner | Vai trò |
|---|---|---|
| linhson.path.7 | road.js | Road save format version=8 |
| linhson.path.7.backup | road.js | Bản Road trước lần lưu gần nhất |
| linhson.path.7.v7 | road.js | Giữ bản dữ liệu cũ chưa có version khi migrate |
| linhson.path.test.7 | road.js (#test-v7) | Save riêng của mode test |
| linhson.world.1 | world.js | Dược viên, tiền, đan, sách, nguyên liệu, legacy data |
| linhson.run.7 | systems.js | Save meta/checkpoint Field game cũ |
| linhson.test.relics.1 | world.js (#test-relics local) | Bộ đồ test legacy pháp bảo |
| linhson.music | music.js | Bật/tắt BGM |

Field chính của Road s:

| Nhóm | Field |
|---|---|
| Progression | version, stage, mapId, highestMap, xp, up, coreRealm, coreTier |
| Economy | level, qi, kills, inc, tickets, ore[5], paper, ink, cinnabar, herb, rare, stock[3] |
| Build | set, sets[2], bag, seq, owned, parts, pity, khoi, lenh, ngay, relic, treasures[12], personal |
| Auto/offline | auto, reserve, threshold, rate, kpm, plain, usage, last, lastSettledAt, fraction, charmFraction, measured, starter |
| Boss | bossCleared, rewardClaimed, bossBest, history, farmStats, records |

Schema đối tượng phổ biến:

```js
// Ví dụ hình dạng dữ liệu, không phải file save đầy đủ.
s.bag = [{id: 1, k: 1, q: 0, forged: true, cost: 1, power: 100, lines: {0: 5}, lock: false}]
s.sets = [{ids:[1], skills:[], pet:0, spell:1, relic:false, treasure:0}, {ids:[], skills:[], pet:0, spell:0, relic:false}]
s.personal = {worn: Array(8).fill(null), pending: Array(8).fill(null), seq:0, essence:0}
// item cá nhân: {id, slot, rank, lv, roll, sub}
p.plants = [{id:0, end:0}, 0, 0, 0, 0, 0]
p.queue = [{id:0, n:1, end:0}]
// books, pages, pills: 9 phần tử; herbs, seeds: 12; aged: object theo id và tuổi.
```

`readRoadSave` parse, normalize qua cultivate, check integer/range/array length, stage≤5, highestMap=stage+1, map hợp lệ, rewardClaimed=bossCleared, UID không trùng và preset tham chiếu đúng, gear validation trong PersonalGear.attach. Save lỗi thử backup, nếu cả hai lỗi thì chạy tạm và giữ dữ liệu gốc. Khi đổi schema phải cập nhật validate và migrate. Legacy crown k9 đổi sang treasure 11. Chuyển save World cũ lấy lv để suy coreRealm, copy kiếm phù hợp và pháp bảo vào Road nếu chưa có stored.

Xuất/nhập JSON trong Hành trang hiện **chỉ chứa Road s**, giới hạn file nhập 2 MB, có xác nhận thay, backup trước replace, reload và tắt recycle. World p (linh thạch, hạt/cây, đan, công thức, lõi) được giữ nguyên. Do đó file export chưa phải backup toàn bộ game.

Đây là local browser save, chưa có đồng bộ cloud hay chống can thiệp thời gian/RNG. Đổi origin/domain hoặc xóa site data có thể mất tiến độ. Nên làm export/import hai phần s+p và đồng bộ version nếu muốn save hoàn chỉnh.

## 14. HUD, animation và âm thanh

### 14.1 Bản đồ chức năng Road

| Tab / đường dẫn | Nội dung |
|---|---|
| tab0 | Hành trang, tài nguyên, phi kiếm, lưu/nhập |
| tab1 / tab7 | Rèn kiếm / Luyện bảo, showcase + nguyên liệu |
| tab2 / tab9 | Bàn phù (cùng một bảng) |
| tab3 | Công pháp, tham ngộ |
| tab4 / tab11 | Khôi lỗi: đội hình, bồi dưỡng, triệu hồi |
| tab5 | Khí vận, lư hương, tỷ lệ loot |
| tab6 / tab17 | Chiến báo Thí Kiếm / lực chiến |
| tab8 | Phi kiếm đang đeo, túi và so sánh |
| tab10 | Đan phòng, công thức và queue |
| tab12 | Pháp bảo xuất chiến |
| tab13 | Đột phá |
| tab14 | Kết quả rèn |
| tab15 | Lịch luyện trở về (offline) |
| tab16 | Hành trình |
| tab18 / tab25 / tab26 | Nhân vật / trang bị cá nhân / thần thức |
| tab19 | Bản đồ Động phủ |
| tab20 | Thiết lập |
| tab21 / tab24 | Map farm / chi tiết vật phẩm |
| tab22 / tab23 | Vấn Đạo / chiến báo boss |
| garden, seed:id | Bridge sang Linh điền |

`data-r` command do road.action xử lý, `data-do` thuộc world.act. Không kết nối tác vụ bằng text label, giữ identifier ổn định. UI tránh quá nhiều chữ, dùng icon có tooltip/chi tiết khi bấm, hình lớn trung tâm ở đồ và pháp bảo. HUD phi kiếm là kiếm riêng, không gộp với 8 món cơ thể.

### 14.2 Runtime và asset

- Main loop requestAnimationFrame, chạy bước tối đa dt=0,1s; bỏ frame dưới 15ms hoặc 33ms khi reduced-motion.
- Mô phỏng ngừng khi loading, busy hoặc document.hidden. Khi sửa animation không gắn damage trực tiếp vào số frame render.
- `road.step` tick trạng thái, spawn, cast và quyết định hit; `paint` vẽ cảnh và hiệu ứng; `motion.update/sample` xác định pose/hand và timing đòn kiếm; `RealmArt` quản lý sprite model theo rank.
- `shots` giữ đường bay và origin chốt ở thời điểm cast; `fx` giữ impact, crit, loot, spell. Khi chỉnh motion cần giữ hand/feet anchor đúng lúc launch. Atlas boss có windup/attack/special/enter/hit/death; vandao.actor đọc event timeline của bossStep. Kỹ năng pháp bảo có effect sheet riêng; chu kỳ/hit thuộc gameplay, clip thuộc art.
- Catalog ghi file, frame size, số frame, pivot, duration, loop; dùng cùng cơ chế ở preview và runtime. Kiểm tra frame thật, alpha, anchor, không dùng một atlas nhầm loại.
- Asset handoff: PNG/WebP atlas có metadata JSON hoặc catalog, mô tả clip, pivot, ms/frame, loop, layer, preview. Đọc ANIMATION_GUIDE.md và file design brief tương ứng khi thêm art.
- Loading: asset-list.js trước loading.js; LinhLoad cache ảnh theo URL, decode, worker max 8 song song, font/BGM/SFX khi boot nếu hỗ trợ, retry khi lỗi. Scene ensure tải nhóm asset chưa sẵn sàng. Manifest cần update khi thêm/xóa file. Chú ý loader block input và loop; tránh URL khác nhau của cùng ảnh.
- Audio: music.js dùng ascension-peak.wav (~19 MB), lưu preference music, xử lý autoplay/visibility. SFX từ assets/audio/spritepilot.js và LS.sound. Bản quyền/licence lưu cùng thư mục audio. Không thêm âm thanh hardcoded nếu đã có SFX phù hợp.
- Style game thủy mặc, sprite minh họa/cắt atlas, HUD tối giản theo art hiện tại. Kiểm tra portrait mobile, nút chạm, overlay không che chiến đấu, tỉ lệ sprite đồng nhất.

## 15. Hướng dẫn phát triển và kiểm thử

### 15.1 Thêm nội dung hoặc sửa balance

| Task | Source cần chỉnh | Đồng bộ bắt buộc |
|---|---|---|
| Realm/stat/áp chế | path.js RoadCore | boss, P.stats, profile, test core-attributes; world lv chỉ đồng bộ nếu cần |
| Gate đột phá | road.js gate/canRise/risePanel/action; crafting.js | tu vi, đan, p.lv, quest HUD, animation, save |
| Map/drop | P.maps, rates, kill, enemy, selectMap/unlock | UI map, lootBook, offline base, gather, gear item level/rank validation, tests |
| Kiếm mới | types, scale, forge, swordScore; road land/step | tên Armory, affix, resonance, cap, save validation, art catalog |
| Pháp bảo mới | Armory.relics/skills, C.relics, road relicStep/incoming | relicCost, rating, icon/showcase, asset, save |
| Công pháp | js/bi-tich.js, js/chieu-lon.js, js/doc-sach.js, action trong js/road.js | save sach, b.trang, điều kiện học, UI |
| Rối | models, drawPlans, maintain, wear | UI, damage/block, art, validate |
| Trang bị | gear.js slots/grades/lines/rates/drop/resolve | Road stats/rating, atlas, migration, validation |
| Đan / cây | crafting.js, world.js, road alchemyPanel | tuổi, recipe ID, queue, reward/loot sources, save |
| Boss | P.bosses, RoadCore.boss, road bossStep/duelHit | vandao art/atlas, skill timeline, chiến báo |
| Quest | road goal, tab16 hoặc module mới | persistence, objective event, reward một lần, navigation |
| Asset mới | catalog + assets/sprites + asset-list.js | preview/main loader, frame pivot, build |

Giữ ID cũ vì save tham chiếu trực tiếp index và UID. Không tạo một công thức damage riêng cho UI. So sánh item dùng cùng nguồn stat với runtime. Giao dịch trừ nguyên liệu cần kiểm tra đủ toàn bộ trước khi ghi. Định nghĩa rõ reward lần đầu/repeat, tránh double claim.

### 15.2 Test local

Thực hiện tại thư mục LinhSon. macOS có JavaScriptCore.

```sh
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc
"$JSC" tests/road.js
"$JSC" tests/core-attributes.js
"$JSC" tests/crafting.js
```

| Nhóm | Test |
|---|---|
| Math & realm | core-attributes |
| Road gameplay & battle | road, shared-idle, spirit-menu |
| Farm progression & save | map-journey, map-save, map-balance |
| Giao dịch đồ | personal-gear, equipment, forge, forge-actions |
| Chế đan, dược viên | crafting, garden, world-preview |
| Boss | vandao, tower, field-balance (legacy) |
| HUD & asset | hud, hud17, gear-atlas, design, puppet-art, sword-size |
| Loading & sound | loading, smoke, music, spritepilot |
| Legacy combat | combat, progression, armory-combat, field-isolation, travel |

Kết quả rà soát lần này: đã chạy 12 test JSC gồm core-attributes, crafting, personal-gear, road, map-journey, map-save, vandao, spirit-menu, shared-idle, garden, loading và smoke. Các test in kết quả thành công, core-attributes chạy hết các case và in kết quả Nguyên Anh. Chưa chạy toàn bộ test còn lại hoặc kiểm thử UI trên mobile/Cloudflare trong đợt này. Test mô phỏng không thay thế cân bằng thực tế bằng tài khoản chơi mới.

### 15.3 Build/deploy

- Sửa source trong `LinhSon/`; dist là output. Thư mục cha, preview và design-work không phải nguồn runtime chính.
- Entry sản xuất `index.html`. `test.html` chuyển sang #test-relics (legacy), #test-v7 là mode Road test riêng. Preview animation/relic/realm dùng để rà art.
- `sh build.sh` copy HTML, js, css, assets/audio, fonts, sprites và một số frame lẻ sang dist. Script hiện không dọn dist cũ. Nên kiểm tra build sạch, kiểm tra asset thiếu/thừa và số file trước deploy.
- Khi thêm asset mới ngoài thư mục copy, bổ sung script. Kiểm tra load đủ trên mạng chậm và đường dẫn tương đối.
- Repo Git và Cloudflare Pages là cách triển khai đã dùng cho dự án. File này mô tả working tree local có thay đổi chưa commit; không khẳng định bản đang host có cùng toàn bộ tính năng.

## 16. Các quyết định cần review

Các mục dưới đây là vấn đề/đề xuất dựa trên source. Chưa sửa và các ngưỡng mới chưa được chốt.

| ID | Ưu tiên gợi ý | Hạng mục | Hiện trạng / câu hỏi cần quyết định |
|---|---|---|---|
| R01 | P0 | Main quest | Chỉ có 8 mốc hardcoded. Chốt quest data đến Nguyên Anh và reward/điều kiện từng mốc. |
| R02 | P0 | Farm sau Trúc Cơ | Chỉ 6 map và tất cả quái realm=0, không có vùng farm riêng Kết Đan/Nguyên Anh. Chốt số map mới và scaling drop. |
| R03 | P0 | Backup | Export chỉ s, không có p. Khôi phục sang thiết bị khác thiếu đan, linh thảo, linh thạch. Chốt backup hợp nhất/migration. |
| R04 | P0 | Balance realm | Trúc Cơ viên mãn có HP=750, Kết Đan sơ=1100; Kết Đan viên mãn=2400, Nguyên Anh sơ=10000 kèm áp chế. Giữ nguyên tắc khoảng cách nhưng test thực tế build max. |
| R05 | P1 | Boss scaling | Endurance tăng mạnh theo nhóm, không có trần tầng; review TTK, khả năng sống và số lần farm trước mỗi mốc, đặc biệt tầng 31+. |
| R06 | P1 | Kinh tế đan | Đan cổ cần 500/1000 năm và lượng nguyên liệu lớn. Simulate thời gian F2P để đến Nguyên Anh với 6–15 luống và lục dịch. |
| R07 | P1 | Pháp bảo | Chiêu Road chưa parity tất cả legacy descriptions, Thanh Trúc hiện 3 nhịp CD10s, chưa charge theo kiếm. Chốt mô tả chuẩn và logic. |
| R08 | P1 | Sức mạnh kiếm | Trọng Nhạc 1200% với 8 thần thức, cộng dồn mạnh; rating không đo chính xác đa mục tiêu. Test farm vs boss theo budget ngang nhau và resonance. |
| R10 | P1 | Personal gear | Rank tối đa 46 và mapping Cổ bị lặp, Vô Cực không roll được; score mang tính đại diện và pending tự phân giải. Review phẩm/sao, cap crit, hiệu quả stat. |
| R11 | P1 | Offline | Trần 8h, khoáng thấp; dùng thành phần speed đã đo, fallback khi không có sample, wear rối trong offline. Review tính công bằng online/offline. |
| R12 | P1 | Giao dịch thảo | Cây ≥500 năm được khóa theo công thức; kiểm tra tình huống chỉ có cây cổ, nhiều yêu cầu trùng loại, thao tác chế liên tục. |
| R13 | P1 | Nguyên liệu nguồn | Một số material legacy như Xích Sa dùng chế chu sa nhưng nguồn Road hiện ưu tiên lõi id7/8/11/10. Review khả năng kiếm từng material trong loop hiện hành. |
| R14 | P1 | Dữ liệu giữa engine | p.lv/world capacity và s.coreRealm/P.cap khác nguồn. Tránh vô tình dùng hệ số legacy trong Road; có kế hoạch dọn hoặc cô lập legacy. |
| R15 | P2 | UX chỉ dẫn | Goal luôn ưu tiên kiếm (kể cả build phù/rối), gợi ý Tụ Khí Đan khi realm cao, nhãn mở map có thể vẫn ghi tên map hiện tại. Review gợi ý theo điều kiện thực. |
| R16 | P2 | Art/loading | Asset lớn, nhiều atlas; review footprint, file lượng lớn và decode RAM, đồng thời không để atlas dùng nhầm hoặc dựa vào ảnh chưa load. |
| R17 | P2 | Đột phá về sau | Hóa Thần có stat/đan nhưng chưa có gate Road. Chỉ mở khi quest và tài nguyên tới mốc đó hoàn chỉnh. |
| R18 | P2 | Kết quả loot/quest | UI hiển thị quà Vấn Đạo lần đầu có vé/nhang/cơ duyên, phần mảnh/lõi/trang bị cần thống nhất với drop thực tế và chiến báo. |
| R19 | P2 | Meta và số liệu | Đảm bảo bảng tỷ lệ rơi, tooltip phù/boss/kiếm, lực chiến và DPS đều cập nhật từ dữ liệu thực thi, tránh text hardcoded lệch. |
| R20 | P2 | Chống double settlement | Kiểm thử đóng tab đúng lúc kết trận, đang dùng phù, đang luyện đan, nhập save, browser crash giữa lưu World/Road. |

### Chỉ số đề xuất đo trong vòng playtest

Ghi lại thời gian chơi thực và thời gian offline riêng, không chỉ nhìn HP/ATK.

| Giai đoạn | KPI nên thu thập |
|---|---|
| Onboarding | Phút đến lần rèn kiếm đầu, số kill, tỷ lệ mở map 1 lần đầu |
| Luyện Khí | Phút/giờ tới map 6 và Trúc Cơ, thời gian tìm sách và dược liệu |
| Trúc Cơ | Ngày tới Kết Đan, tỷ lệ bottleneck cây/lõi/mảnh, số lần Vấn Đạo |
| Kết Đan | Ngày tới Nguyên Anh; số bảo và preset; tỷ lệ boss 21–30, chi phí phù |
| Build diversity | DPS đơn, kill/phút, damage theo nguồn, tỉ lệ sống tại cùng thần thức |
| Economy | Tài nguyên/giờ theo map, hiện có/thiếu, tỷ lệ phân giải, tỷ lệ drop theo phẩm |
| UX | Số bước đến mục tiêu quest, tỷ lệ bỏ trận, thời gian nhận biết thiếu điều kiện |
| Performance | Load cold/warm, RAM atlas, FPS và stutter khi nhiều projectile hoặc mở panel |

### Thứ tự ưu tiên phát triển đề xuất

1. Chốt bảng balance theo cảnh giới và nguồn tài nguyên, sử dụng các chỉ số hiện tại làm baseline.
2. Hoàn thiện progression/quest thật đến Nguyên Anh và mở rộng map theo nhu cầu nhiệm vụ.
3. Đảm bảo save toàn bộ trạng thái, migration và giao dịch reward nhất quán.
4. Cập nhật công pháp, pháp bảo, trang bị và đồ rơi theo cùng engine; bổ sung animation song song qua catalog.
5. Playtest xuyên suốt thay vì chỉ dùng test account full đồ. Đo thời gian đột phá, build diversity, DPS và nguồn thiếu tài nguyên.

**Tài liệu liên quan trong repo:** AGENTS.md (điểm vào), CodingGuideline.md (giao tiếp module, lưu, build), ANIMATION_GUIDE.md (asset/clip), ART_REFERENCE.md (art), docs/Kiem-Va-Phap-Bao.md (thiết kế kiếm/bảo), docs/Van-Dao-Design.md (boss/atlas), docs/Batch18-DongPhu.md (động phủ), docs/LinhSon-MVP-V7.md (lịch sử thiết kế). Nếu chúng khác với hành vi game, đối chiếu source đang chạy tại từng module.
