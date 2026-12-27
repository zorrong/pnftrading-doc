# pnfTrading Documentation (`pnftrading-doc`)

Kho tài liệu công khai (hiện giữ ở chế độ **PRIVATE** chờ duyệt trước khi mở public) cho **pnfTrading** — gồm hướng dẫn sử dụng ứng dụng, Học viện Point & Figure (tiếng Việt & bản dịch tiếng Anh), sơ đồ SVG minh hoạ và nhật ký thay đổi công khai.

## Cấu trúc thư mục

| Đường dẫn trong repo       | Ánh xạ trong `pnftradingChart`         | Nội dung                                                                                                                        |
| -------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `docs/`                    | `apps/website/src/content/docs/`       | 88 bài Markdown/MDX (`guide/` tiếng Việt + `en/guide/` tiếng Anh), đã gắn `lastUpdated` từ lịch sử git nguồn                    |
| `assets/`                  | `apps/website/public/assets/`          | 129 ảnh thực tế được tài liệu sử dụng (`guide/`, `academy/`, `blog/`, `home/`) + `home/credits.json` ghi công ảnh Public Domain |
| `src-assets/`              | `apps/website/src/assets/`             | `academy-ticker-1922.jpg` (dùng cho `hero.image.file` trong `docs/guide/pnf-academy.mdx`)                                       |
| `components/academy/`      | `apps/website/src/components/academy/` | 5 component sơ đồ SVG `.astro` + module `i18n.ts`                                                                               |
| `changelog.md`             | `apps/website/src/data/changelog.md`   | Nhật ký thay đổi công khai của sản phẩm                                                                                         |
| `content.config.ts`        | `apps/website/src/content.config.ts`   | Schema tham chiếu Starlight (`docs` mở rộng thêm `date`, `lastUpdated` gốc của Starlight)                                       |
| `scripts/check-docs.mjs`   | —                                      | Script tự kiểm frontmatter, MDX, link nội bộ, ảnh/import, TODO/FIXME và chuỗi nhạy cảm                                          |
| `.github/workflows/ci.yml` | —                                      | GitHub Actions tự động chạy `npm run check` và `npm run format:check`                                                           |

## Chạy kiểm tra ở máy local

Yêu cầu: Node.js >= 20.

```bash
# Cài Prettier để kiểm định dạng
npm install

# Kiểm tra frontmatter, cú pháp Markdown/MDX, link nội bộ, ảnh, import và chuỗi nhạy cảm
npm run check

# Kiểm tra định dạng Prettier
npm run format:check

# Tự sửa định dạng Prettier (nếu cần)
npm run format:write
```

## Quy tắc đóng góp / sửa bài

1. Mỗi bài viết phải có frontmatter hợp lệ gồm `title`, `description` và `lastUpdated` (`YYYY-MM-DD`).
2. Không để lại `TODO`, `FIXME`, ghi chú nội bộ dạng `{/* ... */}`, đường dẫn máy cá nhân (`/home/`, `/Users/`), API key (`pnf_live_`, `supabase.co`, JWT, token) hoặc email cá nhân trong bài viết và ảnh chụp.
3. Ảnh chụp giao diện mới phải đặt trong `assets/guide/...` (ưu tiên định dạng `.webp`) và đảm bảo không lộ email tài khoản, số dư thật hoặc thông tin riêng tư.
4. Tất cả link nội bộ `/guide/...` và đường dẫn ảnh `/assets/...` phải tồn tại trong repo.
5. Chạy `npm run check && npm run format:check` trước khi mở PR.

## Hướng dẫn nối build vào `pnftradingChart` (sau khi mở public)

- Mount/sync repo này (git submodule hoặc CI sync step) vào `pnftradingChart`:
  - `docs/` → `apps/website/src/content/docs/`
  - `assets/` → `apps/website/public/assets/`
  - `src-assets/academy-ticker-1922.jpg` → `apps/website/src/assets/academy-ticker-1922.jpg`
  - `components/academy/` → `apps/website/src/components/academy/`
  - `changelog.md` → `apps/website/src/data/changelog.md`
- Vì `lastUpdated` đã được ghi trực tiếp trong frontmatter của từng bài viết, trang build Starlight không phụ thuộc vào lịch sử git cũ của `pnftradingChart`.
- Xác nhận cờ `ACADEMY_EN_ENABLED` trong `apps/website/src/config/academy.mjs` vẫn hoạt động như mong muốn khi build.

## Bản quyền

Nội dung tài liệu được đề xuất phát hành theo giấy phép **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)** — xem chi tiết tại [`LICENSE`](./LICENSE). Các ảnh lịch sử trong `assets/home/` thuộc Public Domain (xem `assets/home/credits.json`).
