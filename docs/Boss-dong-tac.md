# Động tác boss trong Vấn Đạo

Ryan duyệt 23/12/2026. Chỉ đổi hình ảnh và nhịp nhìn, không đổi sát thương, độ khó hay giờ ra đòn.

## Khi nào boss khựng

- Đòn thường và nhát kiếm lẻ chỉ hiện tia và số, boss vẫn làm tiếp động tác của mình.
- Boss khựng (0,32 giây) khi khoảng 4% máu tối đa mất trong chừng 1 giây, khi vỡ giáp hoặc vỡ khiên. Hai lần cách nhau ít nhất 2,5 giây. Xem `stagger` và `duelTake` trong js/road.js.
- Tia trúng đòn nhỏ sát nhau dưới 0,25 giây thì bỏ bớt (`bare`), bạo kích luôn hiện đủ.

## Thứ tự dáng (`pose` trong js/vandao.js)

Chết, ra chiêu, vận công, đánh thường, khựng, chạy vào sân, dáng riêng (giáp, khiên, hút khí, cuồng hóa), đứng thở.

- Đánh thường: lấy đà 0,35 giây trước giờ ra đòn, giữ khung trúng khoảng 0,14 giây. Boss cận chiến chạy vào bằng khung chạy.
- Chiêu nhiều nhịp (Sơn Nhạc 2, Nha Lang 3, Xích Diệm 3...) diễn lại ở mỗi nhịp: bảng `beats`.
- Chết 1,2 giây rồi mới hiện kết quả.
- Đòn nặng rung nền sân 0,22 giây. Không xoay, nghiêng hay nhún thân boss bằng code.

## Màn giới thiệu trước trận

Ryan muốn thêm 23/12/2026. Bấm Khiêu chiến: vệt mực quét ngang, boss hiện lớn, tên, số ải, cảnh giới và chiêu cần dè chừng, rồi vào trận.

- Gặp ải lần đầu 2,6 giây, đánh lại 0,8 giây, chạm là vào ngay. Ải cao nhất đã xem lưu ở `linhson.boss-seen` trong localStorage, không nằm trong save.
- Màu cảnh giới: đỏ là hơn người chơi, vàng là ngang, xanh là kém, kèm số bậc chênh.
- Đồng hồ trận chỉ chạy khi màn này xong. Thiếu js/gioi-thieu.js thì vào thẳng trận như cũ.
- Nền để sáng vì bốn boss màu đen sẽ chìm nếu để tối.

## Hình boss, ô 512

Ghép đủ 22 hình 23/12/2026, boss vẽ cỡ 204. Bản gốc PNG ở design-ve gói 14 đến 18.

`bo-NN-than` là đứng thở, đi, khựng. `bo-NN-don` là đánh thường, vận công, ra chiêu, thu thế. Ma Tôn dùng `md-ma-ton` và `bo-10-them`. Thiếu một trong hai file thì boss đó về lại hình cũ `vd-NN`, nhớ chạy tools/asset_list.py để hình cũ được liệt kê lại. Đạn riêng `bo-dan-05`, `bo-dan-06`, `bo-dan-08`; vệt mực `bo-vet-muc`, `bo-vet-day`. Các file `bo-` chỉ tải khi bấm Khiêu chiến.

Ảnh nền trong còn viền trắng: `python3 tools/tach_vien.py <folder ra> <ảnh PNG>` (cần numpy, scipy).
