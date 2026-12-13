# Địa lí 10 – Bài 17: Quy luật thống nhất và hoàn chỉnh của lớp vỏ địa lí

Slide HTML chạy trên GitHub Pages. Không build, không thư viện, ES5 thuần (chạy được trình duyệt cũ / Win 7). Engine, hiệu ứng và nền SVG lấy từ repo `2zer011-slide`.

## Chạy
- GitHub Pages: Settings → Pages → Deploy from branch → `main` / `(root)`, mở `https://<user>.github.io/<repo>/`
- Máy tính: `./test.sh` (cổng 2011) hoặc `python3 -m http.server`. Nên chạy qua máy chủ để video tải được.

## Điều khiển
`→ ↓ Space Enter` / chạm phải / vuốt trái: bước tiếp · `← ↑ Backspace` / chạm trái 28% / vuốt phải: lùi · `F` toàn màn hình · `B` tối màn hình · `L` chế độ nhẹ (máy yếu, `?lite`) · `Home/End`.
Khung cố định 1280×720, tự co theo màn hình (giữ tỉ lệ 16:9, có viền đen). Nút đáp án, 5 quyển, thẻ lật, video, đồng hồ không làm chuyển slide.

## Cấu trúc
```
index.html                      trang chọn bài
decks/bai-17-vo-dia-li.html     41 slide (có 10 slide trắc nghiệm viết sẵn)
assets/engine.*                 khung 1280x720, bước hiện dần, phím, vuốt
assets/fx.css pro.css fx3 fx4   hiệu ứng, chuyển slide (data-t), nền SVG (a-*)
assets/bai17.css / bai17.js     thành phần riêng của bài: sơ đồ, trắc nghiệm, đồng hồ, 5 quyển
assets/img/                     ảnh minh họa
videos/                         3 video dùng trong slide (+ video-khoi-dong.mp4 chưa gắn)
```

## Sửa nội dung
- Thêm bước hiện dần: `data-step` vào thẻ con. Hiệu ứng vào slide: `fx` + `d1..d4`. Chuyển slide: `data-t="cube|slice|burn|melt|..."` trên `<section>`.
- Chuỗi mũi tên: mỗi `.node` có `data-step`; mũi tên `.arr.ar2` ngay sau node, hiện cùng node đó.
- Trắc nghiệm: `section.qmc` (một đáp án, `data-a` = chỉ số đúng 0–3) và `section.qtf` (đúng/sai, `data-a` trên từng `.stmt`). Điểm tự cập nhật ở slide kết quả.
- Video: đặt file vào `videos/`, sửa `src` của thẻ `<video>`.
- Giữ ES5, không thêm thư viện/CDN. Bản quyền video thuộc VTV24, THDT và nguồn gốc.
