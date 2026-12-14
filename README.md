# Địa lí 10 – Bài 17 (giao diện; nền đã chụp thử bằng Chromium headless, chưa thử trên máy chiếu thật)
- decks/bai-17-vo-dia-li.html: 41 slide, sinh từ build.py (python3 build.py .)
- assets/scenes.js (v3 cinematic hùng vĩ, cảnh thực): 16 cảnh nền SVG nhiều lớp thị sai (đỉnh núi, hẻm núi, thác tepui, thiên hà, cực quang, bình minh quỹ đạo, bóng người nhỏ bé tạo cảm giác quy mô) + khai báo hạt canvas (SCENE_FX)
- assets/b17.css, b17.js: giao diện + tương tác; engine.* giữ nguyên
- Đã bỏ fx/fx3/fx4/pro/bai17 cũ. Thư mục videos/ và .git giữ nguyên của bạn (không nằm trong zip này).

- Nền mới: dolly-in khi vào slide, thị sai 5 lớp trôi chậm, bloom + vệt sáng, vignette, grain, hạt (bụi, đom đóm, tàn lửa, mưa, cánh hoa). Phím L = chế độ nhẹ (tắt hết hiệu ứng nền, dùng cho máy yếu).

## v4 (animation nội dung + nền mới)
- assets/anim.css, anim.js (mới): tiêu đề hiện từng từ, khối bấm-hiện mỗi loại một hướng + chớp sáng, ảnh mở màn + Ken Burns, đáp án trắc nghiệm vào lần lượt (đúng = nổ sáng + tia, sai = rung), thẻ lật 3D, điểm đếm lên + pháo giấy khi >= 9/10, 3 vệt sáng môi trường, thị sai nền theo chuột. Phím L tắt các vòng lặp trang trí.
- scenes.js thêm 3 cảnh: quiz:N (nền riêng theo nhóm câu 1-3 / 4-6 / 7 hồ chứa / 8 hoang mạc / 9-10 rừng, chòm sao + sao băng), stage (sân khấu kết quả), task:a/b (ý nghĩa thực tiễn: cối gió quay, nhiệm vụ vận dụng: thành phố - rừng lúc hoàng hôn).
- build.py đã đổi nền slide 24, 28-37, 38, 39 và nạp anim.css/anim.js. Chạy lại: python3 build.py .

## v4.1
- Nền chuyển động rõ hơn (trước trôi 80–110 giây/vòng nên gần như đứng yên): thị sai 15–30s, camera 38s, mây/sương/cực quang nhanh hơn.
- Thêm lớp chi tiết: tia nắng quét, bokeh bay lên, mây sương trôi ngang. Bỏ việc tắt nền theo "giảm chuyển động" của hệ điều hành; phím L vẫn tắt hết và có thông báo bật/tắt.

## v4.2
- Tiền cảnh cỏ/lá mờ lay động ở các cảnh ngoài trời; sự kiện ngẫu nhiên mỗi ~7s: đàn chim bay qua (cảnh ngày), sao băng (cảnh đêm), cơn gió cuốn lá. Phím L tắt hết.

## v4.3 (chi tiết riêng từng cảnh, lớp .dtl trong anim.js/anim.css)
- Mưa/đồi/vòng tuần hoàn nước: sét + chớp sáng ngẫu nhiên; mưa/đồi: gợn nước mặt đất.
- Biến đổi khí hậu/hạn hán/núi đá: hơi nóng hừng hực dao động.
- Biển, sông, hồ, suối (warming, strata, flow, cycle, quiz 7, task a): ánh nước lấp lánh.
- Gió: vệt gió quét ngang (rock, drought, hex, flow, dawn, hill).
- Ngày: flare ống kính theo chuột. Đêm/không gian: sao lấp lánh hình chữ thập.

## v4.5 (đối chiếu slide gốc, 45 slide)
- Bổ sung bước cuối cho chuỗi: quan sát, BĐKH, phá rừng (bỏ "Phá rừng" thừa ở đầu), mưa nhiều, rừng nhiệt đới; thêm mục Kết quả/Hậu quả ở báo cáo nhóm và nhiệm vụ vận dụng.
- Slide mới: Hình 17.1, sơ đồ hậu quả phá rừng, 2 sơ đồ tư duy (vỏ địa lí, quy luật). Slide kết đổi lời.

## v4.4
- Cảnh rock (slide 5, 7...): vẽ lại thành hẻm núi nhìn dọc dòng sông, bậc đá tầng, người đứng trên mỏm đá tiền cảnh (hết lơ lửng).
- crag (cảnh dawn): kéo dài ra ngoài khung, hết hở mép/cắt cụt khi nền trôi.
- Bokeh: bỏ vòng viền kiểu bong bóng, thành điểm sáng nhỏ mềm.

## v4.6
- Bỏ cột cầu vồng bên trái.
- Hiệu ứng hiện từng khối: nảy lò xo, xoay nhẹ, nội dung trong thẻ hiện lần lượt, vòng sáng loé (không dùng filter nặng).
- Giảm lag: bỏ blur nặng ở lớp amb (tia sáng/sương/bokeh, thay bằng gradient mềm), dừng animation ở slide đang ẩn. Hình ảnh nền giữ nguyên.

## v4.7
- Ảnh: hiện dạng wipe chéo + xoay nhẹ, zoom lắng rồi trôi chậm, vệt sáng quét 1 lần, vòng viền vàng loé, chú thích trượt lên, phủ màu điện ảnh + vignette (không dùng filter). Ảnh đơn (Biến đổi khí hậu) giờ cũng có khung, Ken Burns, chú thích. Video: wipe + viền sáng.
- Thẻ/câu hỏi/đáp án có vệt sáng quét khi hiện; nhãn mục hiện dạng wipe; icon nút chuỗi nảy.
