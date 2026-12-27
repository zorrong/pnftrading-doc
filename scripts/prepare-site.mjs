import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DOCS_BASE, DOCS_NOINDEX, DOCS_SITE } from '../site/src/config/site.mjs';

const ROOT = process.cwd();
const STAGE = join(ROOT, '.astro-site');

function copyRequired(src, dest) {
  if (!existsSync(src)) {
    throw new Error(`Missing required source path: ${src}`);
  }
  cpSync(src, dest, { recursive: true, force: true });
}

rmSync(STAGE, { recursive: true, force: true });
mkdirSync(STAGE, { recursive: true });

// 1. Copy khung Astro/Starlight
copyRequired(join(ROOT, 'site'), STAGE);

// 2. Copy nguyên vẹn nội dung nguồn (không sửa đổi thư mục gốc để giữ tương thích pnftradingChart)
copyRequired(join(ROOT, 'content.config.ts'), join(STAGE, 'src', 'content.config.ts'));
copyRequired(join(ROOT, 'docs'), join(STAGE, 'src', 'content', 'docs'));
copyRequired(join(ROOT, 'assets'), join(STAGE, 'public', 'assets'));
copyRequired(join(ROOT, 'src-assets'), join(STAGE, 'src', 'assets'));
copyRequired(join(ROOT, 'components', 'academy'), join(STAGE, 'src', 'components', 'academy'));

mkdirSync(join(STAGE, 'src', 'data'), { recursive: true });
copyRequired(join(ROOT, 'changelog.md'), join(STAGE, 'src', 'data', 'changelog.md'));

// 3. Tạo robots.txt theo cấu hình DOCS_NOINDEX (mặc định chặn index khi chạy tạm trên github.io)
const robotsTxt = DOCS_NOINDEX
  ? 'User-agent: *\nDisallow: /\n'
  : `User-agent: *\nAllow: /\n\nSitemap: ${DOCS_SITE}${DOCS_BASE === '/' ? '' : DOCS_BASE}/sitemap-index.xml\n`;
writeFileSync(join(STAGE, 'public', 'robots.txt'), robotsTxt, 'utf8');

// 4. Đảm bảo GitHub Pages không chạy Jekyll lên thư mục _astro/
writeFileSync(join(STAGE, 'public', '.nojekyll'), '', 'utf8');

// 5. Nếu đã đặt CNAME ở thư mục gốc cho subdomain riêng (ví dụ docs.pnftrading.com), copy vào public/
const rootCname = join(ROOT, 'CNAME');
if (existsSync(rootCname)) {
  cpSync(rootCname, join(STAGE, 'public', 'CNAME'), { force: true });
}

console.log(
  `[prepare-site] staged .astro-site/ (site=${DOCS_SITE}, base=${DOCS_BASE}, noindex=${DOCS_NOINDEX})`
);
