import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { DOCS_BASE, DOCS_NOINDEX, DOCS_SITE } from '../site/src/config/site.mjs';

const ROOT = process.cwd();
const STAGE = join(ROOT, '.astro-site');

// Các đường dẫn cấp gốc dành riêng cho tệp tĩnh / trang độc lập / chuyển hướng cũ.
const RESERVED_ROOT_ENTRIES = new Set([
  'changelog',
  'assets',
  'guide',
  'en',
  'robots.txt',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'CNAME',
  'favicon.svg',
  'pagefind',
  '404.html',
  '_astro',
]);

function copyRequired(src, dest) {
  if (!existsSync(src)) {
    throw new Error(`Missing required source path: ${src}`);
  }
  cpSync(src, dest, { recursive: true, force: true });
}

function assertNoRootCollisions(dir, label) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const baseName = entry.isDirectory() ? entry.name : entry.name.replace(/\.(md|mdx)$/i, '');
    if (baseName === 'index' && !entry.isDirectory()) continue;
    if (RESERVED_ROOT_ENTRIES.has(baseName)) {
      throw new Error(
        `Route collision detected in ${label}: "${entry.name}" collides with reserved root path "/${baseName}/"`
      );
    }
  }
}

/**
 * Vì staging bỏ một cấp thư mục (`docs/guide/` -> root, `docs/en/guide/` -> `en/`),
 * cần giảm một cấp `../` trong import component và hero.image.file ở bản staging.
 * File nguồn trong `docs/` không bị chỉnh sửa.
 */
function adjustStagedRelativeImports(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      adjustStagedRelativeImports(full);
    } else if (/\.(md|mdx)$/i.test(entry.name)) {
      const original = readFileSync(full, 'utf8');
      const updated = original
        .replace(/(from\s+['"])\.\.\/((?:\.\.\/)+components\/academy\/[^'"]+['"])/g, '$1$2')
        .replace(/(^\s*file\s*:\s*['"]?)\.\.\/((?:\.\.\/)+assets\/)/gm, '$1$2');
      if (updated !== original) {
        writeFileSync(full, updated, 'utf8');
      }
    }
  }
}

rmSync(STAGE, { recursive: true, force: true });
mkdirSync(STAGE, { recursive: true });

// 1. Copy khung Astro/Starlight
copyRequired(join(ROOT, 'site'), STAGE);

// 2. Copy nội dung nguồn, bỏ đoạn /guide khỏi URL khi staging:
//    - docs/guide/**    -> .astro-site/src/content/docs/**      (phục vụ tại /)
//    - docs/en/guide/** -> .astro-site/src/content/docs/en/**   (phục vụ tại /en/)
const viDocsSrc = join(ROOT, 'docs', 'guide');
const enDocsSrc = join(ROOT, 'docs', 'en', 'guide');
const stagedDocs = join(STAGE, 'src', 'content', 'docs');

assertNoRootCollisions(viDocsSrc, 'docs/guide');
if (existsSync(enDocsSrc)) {
  assertNoRootCollisions(enDocsSrc, 'docs/en/guide');
}

copyRequired(join(ROOT, 'content.config.ts'), join(STAGE, 'src', 'content.config.ts'));
mkdirSync(stagedDocs, { recursive: true });
copyRequired(viDocsSrc, stagedDocs);
if (existsSync(enDocsSrc)) {
  copyRequired(enDocsSrc, join(stagedDocs, 'en'));
}
adjustStagedRelativeImports(stagedDocs);

copyRequired(join(ROOT, 'assets'), join(STAGE, 'public', 'assets'));
copyRequired(join(ROOT, 'src-assets'), join(STAGE, 'src', 'assets'));
copyRequired(join(ROOT, 'components', 'academy'), join(STAGE, 'src', 'components', 'academy'));

mkdirSync(join(STAGE, 'src', 'data'), { recursive: true });
copyRequired(join(ROOT, 'changelog.md'), join(STAGE, 'src', 'data', 'changelog.md'));

// 3. Tạo robots.txt theo cấu hình DOCS_NOINDEX
const robotsTxt = DOCS_NOINDEX
  ? 'User-agent: *\nDisallow: /\n'
  : `User-agent: *\nAllow: /\n\nSitemap: ${DOCS_SITE}${DOCS_BASE === '/' ? '' : DOCS_BASE}/sitemap-index.xml\n`;
writeFileSync(join(STAGE, 'public', 'robots.txt'), robotsTxt, 'utf8');

// 4. Đảm bảo GitHub Pages không chạy Jekyll lên thư mục _astro/
writeFileSync(join(STAGE, 'public', '.nojekyll'), '', 'utf8');

// 5. Nếu đã đặt CNAME ở thư mục gốc cho subdomain riêng (guide.pnftrading.com), copy vào public/
const rootCname = join(ROOT, 'CNAME');
if (existsSync(rootCname)) {
  cpSync(rootCname, join(STAGE, 'public', 'CNAME'), { force: true });
}

console.log(
  `[prepare-site] staged .astro-site/ (site=${DOCS_SITE}, base=${DOCS_BASE}, noindex=${DOCS_NOINDEX})`
);
