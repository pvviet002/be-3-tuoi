# Thu giọng đọc cho Sân Chơi Của Bé

Web không dùng giọng của máy cho tiếng Việt nữa (giọng máy đọc sai dấu). Mỗi câu là một tệp MP3 thu sẵn, `giong.js` phát đúng tệp theo nội dung câu.

## Việc cần làm
1. Đọc `giong-doc/danh_sach.csv`. Mỗi dòng: `nhom, ten_tep, cau_doc, tro_dung`. Có 852 câu, khoảng 25 phút tiếng, khoảng 7 đến 8 MB sau khi nén.
2. Tạo cho mỗi dòng một tệp thô, đọc đúng chữ ở cột `cau_doc`, đặt tên đúng cột `ten_tep` (đổi đuôi thành `.wav`). Để tất cả trong một thư mục NGOÀI kho này.
3. Chạy ở thư mục gốc của kho: `python giong-doc/xu_ly.py <thư mục tệp thô>`. Kịch bản cắt khoảng lặng, cân độ to, nén, ghi `giong/*.mp3` và `giong-ds.js`, rồi in ra câu còn thiếu và câu ngắn hoặc dài bất thường.
4. Nghe lại, câu nào sai thì thu lại tệp thô đó và chạy lại bước 3.

## Cách đọc
- Ấm, vui, rõ từng tiếng, chậm hơn nói chuyện thường một chút: người nghe là bé 3 đến 6 tuổi.
- Cùng một giọng, cùng một khoảng cách micro cho cả bộ, vì nhiều câu được phát nối nhau (ví dụ "Giỏi quá!" rồi "Đây là màu đỏ.").
- Đọc trọn câu, hạ giọng ở cuối. Không thêm lời, không nhạc nền, không tiếng vang.
- Không đổi chữ trong `cau_doc`. Muốn sửa lời thì sửa ở trang trò chơi, rồi chạy lại `tao_danh_sach.mjs`.

## Câu cần nghe kỹ bằng tai
Máy tạo giọng hay đọc sai câu rất ngắn. Nên tạo vài bản rồi chọn, hoặc đọc thẳng vào micro.

| Nhóm | Số câu | Chú ý |
|---|---|---|
| `1-am-chu-cai` | 87 | Đọc theo âm: bờ, cờ, dờ, đờ, gờ. Chữ Ă đọc "á", Â đọc "ớ", K đọc "ca", Q đọc "quy", Y đọc "i dài" |
| `2-tieng-keu` | 24 | gâu gâu, ụt ịt, ùm bò, ộp ộp |
| `3-tu-don` | 172 | Một, hai, ba từ. Dễ bị nuốt tiếng hoặc sai dấu |
| `4-so` | 202 | Phép cộng, nhiều hơn, ít hơn, dãy số |
| `5-cau` | 367 | Câu đầy đủ, ít lỗi hơn, nghe lướt |

## Quy cách tệp
- Tệp thô: WAV mono, 24 kHz trở lên.
- Tệp thành phẩm (kịch bản tự làm): MP3 mono, 24 kHz, 40 kbps, độ to trung bình khoảng -19 dB RMS, đỉnh không quá -2 dB, lặng đầu 0,04 giây, lặng cuối 0,12 giây.
- Nơi để: `giong/<ten_tep>`. Không cần sửa `sw.js`: tệp giọng được lưu ngoại tuyến riêng, có số phiên bản trong `giong-ds.js`.

## Tiếng Anh
`giong-doc/tieng_anh.csv` (425 câu, của Học Tiếng Anh và Tập Viết ABC) KHÔNG cần thu. Các trò này vẫn dùng giọng tiếng Anh của máy. Nếu sau này có tệp đúng tên trong `giong-ds.js` thì web tự phát tệp thay giọng máy.

## Khi thiếu tệp
Câu tiếng Việt thiếu tệp thì web im lặng ở đúng câu đó và trò chơi vẫn chạy tiếp, không quay về giọng máy.
