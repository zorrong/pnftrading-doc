import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DOCS_BASE,
  DOCS_BASE_PREFIX,
  DOCS_NOINDEX,
  MAIN_SITE_ORIGIN,
} from '../site/src/config/site.mjs';

const DIST = join(process.cwd(), 'dist');

if (!existsSync(DIST)) {
  throw new Error(`dist/ not found at ${DIST}`);
}

const DOCS_INTERNAL_RE = /^\/(?:guide|en\/guide|assets|changelog)(?:\/|$|\?|#)/;
const MAIN_SITE_RE = /^(?:\/(?:chart|tools|login|register|roadmap|terms|privacy)(?:\/|$|\?|#)|\/#)/;

function rewriteUrl(rawUrl) {
  if (!rawUrl || !rawUrl.startsWith('/')) return rawUrl;
  if (rawUrl.startsWith('//')) return rawUrl;

  // Giữ nguyên nếu đã có prefix DOCS_BASE
  if (
    DOCS_BASE_PREFIX &&
    (rawUrl === DOCS_BASE_PREFIX || rawUrl.startsWith(`${DOCS_BASE_PREFIX}/`))
  ) {
    return rawUrl;
  }

  // Liên kết tới các trang/ứng dụng thuộc site chính pnftrading.com
  if (MAIN_SITE_RE.test(rawUrl)) {
    return `${MAIN_SITE_ORIGIN}${rawUrl}`;
  }

  // Liên kết & ảnh nội bộ của tài liệu (/guide/..., /en/guide/..., /assets/..., /changelog)
  if (DOCS_INTERNAL_RE.test(rawUrl)) {
    let normalized = rawUrl;
    if (/^\/changelog(?=$|\?|#)/.test(normalized)) {
      normalized = normalized.replace(/^\/changelog/, '/changelog/');
    }
    return DOCS_BASE_PREFIX ? `${DOCS_BASE_PREFIX}${normalized}` : normalized;
  }

  return rawUrl;
}

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(DIST);
let filesModified = 0;
let linksRewritten = 0;

for (const file of htmlFiles) {
  const original = readFileSync(file, 'utf8');
  let changed = false;

  const updated = original.replace(
    /\b(href|src)=("([^"]*)"|'([^']*)')/g,
    (full, attr, quoted, dq, sq) => {
      const quote = quoted[0];
      const value = dq !== undefined ? dq : sq;
      let next = rewriteUrl(value);

      // Phòng hờ trường hợp editLink còn chứa prefix staging src/content/docs/
      if (next.includes('/edit/main/docs/src/content/docs/')) {
        next = next.replace('/edit/main/docs/src/content/docs/', '/edit/main/docs/');
      }

      if (next !== value) {
        changed = true;
        linksRewritten += 1;
        return `${attr}=${quote}${next}${quote}`;
      }
      return full;
    }
  );

  if (changed) {
    writeFileSync(file, updated, 'utf8');
    filesModified += 1;
  }
}

if (DOCS_NOINDEX) {
  for (const entry of readdirSync(DIST)) {
    if (/^sitemap.*\.xml$/.test(entry)) {
      rmSync(join(DIST, entry), { force: true });
    }
  }
}

console.log(
  `[postbuild-site] base=${DOCS_BASE} noindex=${DOCS_NOINDEX} processed=${htmlFiles.length} html files, updated=${filesModified}, rewritten=${linksRewritten} attr(s)`
);
