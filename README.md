# pnfTrading Documentation (`pnftrading-doc`)

Kho tài liệu công khai của **pnfTrading** — gồm hướng dẫn sử dụng ứng dụng, Học viện Point & Figure (tiếng Việt & bản dịch tiếng Anh), sơ đồ SVG minh hoạ, nhật ký thay đổi công khai và khung Astro/Starlight độc lập để tự build/deploy lên **GitHub Pages** (`https://zorrong.github.io/pnftrading-doc/`).

Cấu trúc thư mục nội dung (`docs/`, `assets/`, `src-assets/`, `components/academy/`, `changelog.md`) được giữ nguyên hoàn toàn để `pnftradingChart` vẫn kéo song song bình thường.

## Cấu trúc thư mục

| Đường dẫn trong repo          | Ánh xạ trong `pnftradingChart`         | Nội dung                                                                                                                        |
| ----------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `docs/`                       | `apps/website/src/content/docs/`       | 88 bài Markdown/MDX (`guide/` tiếng Việt + `en/guide/` tiếng Anh), đã gắn `lastUpdated` từ lịch sử git nguồn                    |
| `assets/`                     | `apps/website/public/assets/`          | 129 ảnh thực tế được tài liệu sử dụng (`guide/`, `academy/`, `blog/`, `home/`) + `home/credits.json` ghi công ảnh Public Domain |
| `src-assets/`                 | `apps/website/src/assets/`             | `academy-ticker-1922.jpg` (dùng cho `hero.image.file` trong `docs/guide/pnf-academy.mdx`)                                       |
| `components/academy/`         | `apps/website/src/components/academy/` | 5 component sơ đồ SVG `.astro` + module `i18n.ts`                                                                               |
| `changelog.md`                | `apps/website/src/data/changelog.md`   | Nhật ký thay đổi công khai của sản phẩm                                                                                         |
| `content.config.ts`           | `apps/website/src/content.config.ts`   | Schema tham chiếu Starlight (`docs` mở rộng thêm `date`, `lastUpdated` gốc của Starlight)                                       |
| `site/`                       | —                                      | Khung Astro/Starlight độc lập (cấu hình, CSS dark-first, override component, trang `/` redirect, `/changelog/`, `404`)          |
| `scripts/prepare-site.mjs`    | —                                      | Gom `site/` + nguồn nội dung gốc vào thư mục staging `.astro-site/` (bị gitignore), sinh `robots.txt` & `.nojekyll`             |
| `scripts/postbuild-site.mjs`  | —                                      | Chuẩn hoá prefix subpath (`DOCS_BASE`) và liên kết site chính (`pnftrading.com`) trong HTML đầu ra `dist/`                      |
| `scripts/check-docs.mjs`      | —                                      | Script tự kiểm frontmatter, MDX, link nội bộ, ảnh/import, TODO/FIXME và chuỗi nhạy cảm                                          |
| `.github/workflows/ci.yml`    | —                                      | GitHub Actions tự động chạy `npm run check` và `npm run format:check`                                                           |
| `.github/workflows/pages.yml` | —                                      | GitHub Actions tự động build và deploy site tĩnh lên GitHub Pages                                                               |

## Quy trình nhánh

| Nhánh  | Dùng để                                                                                                         |
| ------ | --------------------------------------------------------------------------------------------------------------- |
| `dev`  | Làm việc và xem thử. Push lên `dev` chỉ chạy CI (kiểm tra và build), không deploy.                              |
| `main` | Bản đang chạy tại `guide.pnftrading.com`. Mọi push lên `main` đều tự deploy, nên chỉ gộp từ `dev` khi đã duyệt. |

Xem thử toàn bộ site tại máy, gồm cả tiếng Anh và các bài đang chờ biên tập: chạy `npm run preview:full` rồi mở `http://localhost:4321/`.

## Quy ước đường dẫn

- Không dùng `/guide`. Tiếng Việt ở `/<mục>/<bài>/`, tiếng Anh ở `/en/<mục>/<bài>/`, cùng tên file.
- Tên thư mục và tên file luôn bằng tiếng Anh, kể cả bài tiếng Việt.
- Khi đổi tên một bài, thêm dòng `cũ -> mới` vào `site/src/config/redirects.mjs` để link cũ tự chuyển hướng.
- Danh mục bài viết và ICT nằm ở `components/academy/articles.ts`. Bài tự hiện trên site khi có file trong `docs/`. Mục `ict`, `price-action` và `risk-management` tự hiện trên menu khi có bài đầu tiên.

## Chạy kiểm tra & build ở máy local

Yêu cầu: Node.js >= 22 (khuyến nghị Node 24 LTS).

```bash
# Cài dependencies (Astro, Starlight, Prettier)
npm ci

# Kiểm tra frontmatter, cú pháp Markdown/MDX, link nội bộ, ảnh, import và chuỗi nhạy cảm
npm run check

# Kiểm tra định dạng Prettier
npm run format:check

# Tự sửa định dạng Prettier (nếu cần)
npm run format:write

# Chạy dev server tại http://localhost:4321/pnftrading-doc/
npm run dev

# Build bản tĩnh vào dist/ (mặc định cấu hình cho zorrong.github.io/pnftrading-doc/ + noindex)
npm run build

# Xem trước bản build tại local
npm run preview
```

Thư mục staging `.astro-site/` và đầu ra `dist/` đều nằm trong `.gitignore`, không bao giờ commit vào git.

## Triển khai GitHub Pages & cấu hình SEO

Workflow [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) tự động chạy mỗi khi push lên `main` (hoặc kích hoạt tay bằng `workflow_dispatch`):

1. Chạy `npm ci`, `npm run check` và `npm run format:check`.
2. Build site tĩnh bằng `npm run build`. Nút VI/EN và các trang `/en/` chỉ bật khi đặt Repository Variable `DOCS_EN_ENABLED` = `1`. Các biến môi trường mặc định cho GitHub Pages:
   - `DOCS_SITE=https://zorrong.github.io`
   - `DOCS_BASE=/pnftrading-doc`
   - `DOCS_NOINDEX=1` (gắn `<meta name="robots" content="noindex, nofollow" />` trên mọi trang và `robots.txt` với `Disallow: /` để tránh trùng lặp SEO với `pnftrading.com`).
3. Upload `dist/` và deploy qua `actions/deploy-pages@v4`.

## Chuyển sang subdomain riêng (ví dụ `docs.pnftrading.com`)

Không cần sửa bất kỳ dòng code nào — chỉ cần thực hiện 4 bước cấu hình:

1. **Trỏ DNS**: tạo bản ghi `CNAME` cho `docs.pnftrading.com` trỏ về `zorrong.github.io`.
2. **Thêm file `CNAME` ở thư mục gốc repo** chứa đúng 1 dòng `docs.pnftrading.com` (`scripts/prepare-site.mjs` sẽ tự động copy vào `dist/CNAME`), đồng thời cấu hình **Custom domain** trong **Settings → Pages** của repo và bật **Enforce HTTPS**.
3. **Đặt Repository Variables** trong **Settings → Secrets and variables → Actions → Variables**:
   - `DOCS_SITE` = `https://docs.pnftrading.com`
   - `DOCS_BASE` = `/`
   - `DOCS_NOINDEX` = `0` _(khi đặt `0`, site gỡ `noindex`, bật `robots.txt` `Allow: /` và sinh `sitemap-index.xml`)_
4. **Chạy lại workflow `Deploy GitHub Pages`** (hoặc push commit thêm file `CNAME`).

Để kiểm thử cấu hình subdomain riêng ở máy local trước khi chuyển:

```bash
DOCS_SITE=https://docs.pnftrading.com DOCS_BASE=/ DOCS_NOINDEX=0 npm run build
```

## Quy tắc đóng góp / sửa bài

1. Mỗi bài viết phải có frontmatter hợp lệ gồm `title`, `description` và `lastUpdated` (`YYYY-MM-DD`).
2. Không để lại `TODO`, `FIXME`, ghi chú nội bộ dạng `{/* ... */}`, đường dẫn máy cá nhân (`/home/`, `/Users/`), API key (`pnf_live_`, `supabase.co`, JWT, token) hoặc email cá nhân trong bài viết và ảnh chụp.
3. Ảnh chụp giao diện mới phải đặt trong `assets/guide/...` (ưu tiên định dạng `.webp`) và đảm bảo không lộ email tài khoản, số dư thật hoặc thông tin riêng tư.
4. Tất cả link nội bộ `/<mục>/<bài>/` (hoặc `/`, `/en/...`) và đường dẫn ảnh `/assets/...` bên trong `docs/*.md(x)` phải giữ nguyên dạng gốc `/` (không thêm `/guide/` và không gắn cứng `/pnftrading-doc/`). Khi build, `scripts/prepare-site.mjs` tự bỏ cấp `docs/guide/` (và `docs/en/guide/`), còn `scripts/postbuild-site.mjs` tự sinh trang chuyển hướng tĩnh cho mọi địa chỉ cũ `/guide/...` và `/en/guide/...`.
5. Chạy `npm run check && npm run format:check && npm run build` trước khi mở PR.

## Hướng dẫn nối build vào `pnftradingChart`

- Mount/sync repo này (git submodule hoặc CI sync step) vào `pnftradingChart`:
  - `docs/` → `apps/website/src/content/docs/`
  - `assets/` → `apps/website/public/assets/`
  - `src-assets/academy-ticker-1922.jpg` → `apps/website/src/assets/academy-ticker-1922.jpg`
  - `components/academy/` → `apps/website/src/components/academy/`
  - `changelog.md` → `apps/website/src/data/changelog.md`
- Vì `lastUpdated` đã được ghi trực tiếp trong frontmatter của từng bài viết, trang build Starlight không phụ thuộc vào lịch sử git cũ của `pnftradingChart`.
- `docs/guide/index.mdx` và các trang danh sách dùng `GuideHome.astro`, `ArticleIndex.astro` và `articles.ts` trong `components/academy/`.
- Xác nhận cờ `ACADEMY_EN_ENABLED` trong `apps/website/src/config/academy.mjs` vẫn hoạt động như mong muốn khi build.

## Bản quyền

Nội dung tài liệu được phát hành theo giấy phép **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)** — xem chi tiết tại [`LICENSE`](./LICENSE). Các ảnh lịch sử trong `assets/home/` thuộc Public Domain (xem `assets/home/credits.json`).
