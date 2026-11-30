# Hướng dẫn website The Nail Story

Website tĩnh (HTML/CSS/JS) – mở `index.html` bằng trình duyệt là xem được, đưa lên GitHub Pages / bất kỳ hosting nào là chạy.

## Cấu trúc

```
index.html          Trang chính
impressum.html      Impressum (bắt buộc ở Đức)
datenschutz.html    Datenschutzerklärung (bắt buộc ở Đức)
css/style.css       Giao diện – màu ở phần :root đầu file
js/data.js          SĐT, WhatsApp, Instagram, Facebook, giờ mở cửa, ĐỊA CHỈ, BẢNG GIÁ, ĐÁNH GIÁ
js/lang.js          Câu chữ tiếng Đức (de) / tiếng Anh (en)
js/main.js          Xử lý trang (thường không cần sửa)
js/festive.js       Hiệu ứng ngày lễ (Noel, Silvester, Valentine, Phục Sinh…) tự bật/tắt
fonts/              Font Lora + Montserrat (lưu trên web, không gọi Google – đúng DSGVO)
assets/             Logo, ảnh, video
```

## Muốn sửa gì

| Muốn sửa | File | Tìm |
|---|---|---|
| SĐT, WhatsApp, Instagram, Facebook | `js/data.js` | `PHONE`, `WHATSAPP`, `INSTAGRAM`, `FACEBOOK` |
| Giờ mở cửa | `js/data.js` | `HOURS` (0 = Chủ nhật, `null` = nghỉ) + `ft_h1`, `ft_h2` trong `js/lang.js` |
| **Dịch vụ & giá** | `js/data.js` | `SERVICES` |
| Đánh giá khách / điểm Google | `js/data.js` | `REVIEWS`, `GOOGLE_RATING`, `GOOGLE_REVIEW_URL` |
| Câu chữ (tiêu đề, giới thiệu…) | `js/lang.js` | `de:` / `en:` |
| Ảnh | `assets/` | ghi đè file **cùng tên** (vd. `nails-1.jpg` là ảnh lớn đầu trang) |

### Thêm một dịch vụ
```js
{name:{de:'French Pediküre',en:'French pedicure'}, price:40},
{name:{de:'Lange Nägel',en:'Long nails'}, price:5, from:true},      // hiện "ab 5 €"
{name:{de:'Gel Neumodellage',en:'Gel new set'}, price:35, min:75},  // có thời gian (phút)
```
Giữ nguyên dấu phẩy, ngoặc `{}` và dấu nháy `'...'` – thiếu một dấu là trang lỗi.

## Việc cần làm trước khi đưa lên mạng

- [ ] **Impressum / Datenschutz**: điền **tên chủ tiệm** và **email** vào các chỗ tô vàng `[... eintragen]` trong `impressum.html` và `datenschutz.html` (bắt buộc theo luật Đức).
- [ ] Kiểm tra lại giá (lấy từ thenailstory.de). Riêng mục Waxing "Legs 20€" đã hiểu là **Unterschenkel** (cẳng chân), "Volume touch up 10€" giữ nguyên – sửa nếu không đúng.
- [ ] Dán đánh giá Google thật vào `REVIEWS`, điền `GOOGLE_RATING` + link Google.
- [ ] Muốn thêm ảnh vào Galerie: chép ảnh vào `assets/`, thêm 1 dòng `<figure>` trong mục `GALERIE` của `index.html`.

## Xem thử hiệu ứng ngày lễ
Thêm vào cuối link: `index.html?fest=weihnachten` (hoặc `silvester`, `valentin`, `fasching`, `ostern`, `muttertag`, `halloween`).
