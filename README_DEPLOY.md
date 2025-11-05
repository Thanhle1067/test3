
# Cloudflare Pages Deploy (OBS Prison)

## Cấu trúc
- Tất cả file tĩnh (index.html, client.js, style.css, audio, ảnh) ở **root**
- API chạy bằng **Pages Functions** ở thư mục **functions/api/**

## Endpoint
- `GET  /api/state`
- `ALL  /api/reset`
- `ALL  /api/start?s=10`  (tăng 10s và bật chạy)
- `ALL  /api/stop`
- `ALL  /api/addSeconds?s=10` (tăng/giảm giây)

*State chỉ nằm trong bộ nhớ Cloudflare isolate (không bền). Nếu muốn bền, dùng KV/Durable Object.*

## Deploy
```bash
# 1) Cài wrangler nếu chưa có
npm i -g wrangler

# 2) Deploy thư mục này lên Cloudflare Pages
npx wrangler pages deploy . --project-name obs-prison-postget
# lần đầu sẽ hỏi chọn account và tạo project
```

Sau khi deploy xong, bạn có:
- Site URL: do Cloudflare cấp (ví dụ https://obs-prison-postget.pages.dev)
- API URL: https://obs-prison-postget.pages.dev/api/state (và các route khác)
