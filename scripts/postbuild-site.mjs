import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import {
  DOCS_BASE,
  DOCS_BASE_PREFIX,
  DOCS_NOINDEX,
  DOCS_SITE,
  MAIN_SITE_ORIGIN,
} from '../site/src/config/site.mjs';
import { SLUG_REDIRECTS } from '../site/src/config/redirects.mjs';

const DIST = join(process.cwd(), 'dist');

if (!existsSync(DIST)) {
  throw new Error(`dist/ not found at ${DIST}`);
}

const MAIN_SITE_RE = /^\/(?:chart|tools|login|register|roadmap|terms|privacy)(?:\/|$|\?|#)/;
const NON_DOC_ROOT_DIRS = new Set(['changelog', 'guide', 'assets', '_astro', 'pagefind']);
const EDIT_PREFIX = '/edit/main/docs/';

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function collectBuiltRoutes(htmlFiles) {
  const routes = new Set();
  for (const file of htmlFiles) {
    const relPath = file.slice(DIST.length + 1).replace(/\\/g, '/');
    if (relPath === 'index.html') {
      routes.add('/');
    } else if (relPath.endsWith('/index.html')) {
      routes.add(`/${relPath.slice(0, -'index.html'.length)}`);
    }
  }
  return routes;
}

function normalizePathname(rawUrl) {
  const clean = rawUrl.split(/[?#]/, 1)[0];
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

function rewriteUrl(rawUrl, builtRoutes) {
  if (!rawUrl || !rawUrl.startsWith('/')) return rawUrl;
  if (rawUrl.startsWith('//')) return rawUrl;

  // Giữ nguyên nếu đã có prefix DOCS_BASE
  if (
    DOCS_BASE_PREFIX &&
    (rawUrl === DOCS_BASE_PREFIX || rawUrl.startsWith(`${DOCS_BASE_PREFIX}/`))
  ) {
    return rawUrl;
  }

  // Anchor dạng /#pricing, /#faq, /#patterns, /#screener luôn thuộc trang chủ pnftrading.com
  if (rawUrl.startsWith('/#')) {
    return `${MAIN_SITE_ORIGIN}${rawUrl}`;
  }

  // Đường dẫn trùng nhóm site chính (/tools/*, /chart, /login, /register, /roadmap, /terms, /privacy):
  // chỉ giữ trên site tài liệu nếu đúng là trang tài liệu đã build (vd. /tools/alerts/).
  if (MAIN_SITE_RE.test(rawUrl)) {
    const pathname = normalizePathname(rawUrl);
    if (builtRoutes.has(pathname)) {
      return DOCS_BASE_PREFIX ? `${DOCS_BASE_PREFIX}${rawUrl}` : rawUrl;
    }
    return `${MAIN_SITE_ORIGIN}${rawUrl}`;
  }

  // Liên kết & ảnh nội bộ của tài liệu (/, /assets/..., /changelog, /en/..., hoặc route tài liệu)
  if (/^\/(?:assets|changelog|en)(?:\/|$|\?|#)/.test(rawUrl) || rawUrl === '/') {
    let normalized = rawUrl;
    if (/^\/changelog(?=$|\?|#)/.test(normalized)) {
      normalized = normalized.replace(/^\/changelog/, '/changelog/');
    }
    return DOCS_BASE_PREFIX ? `${DOCS_BASE_PREFIX}${normalized}` : normalized;
  }

  if (builtRoutes.has(normalizePathname(rawUrl))) {
    return DOCS_BASE_PREFIX ? `${DOCS_BASE_PREFIX}${rawUrl}` : rawUrl;
  }

  return rawUrl;
}

function normalizeEditLink(url) {
  let next = url.replace(/\/docs\/(?:src\/content\/docs\/)+/, '/docs/');
  if (next.includes(EDIT_PREFIX)) {
    const idx = next.indexOf(EDIT_PREFIX) + EDIT_PREFIX.length;
    const tail = next.slice(idx);
    if (tail.startsWith('en/') && !tail.startsWith('en/guide/')) {
      next = `${next.slice(0, idx)}en/guide/${tail.slice('en/'.length)}`;
    } else if (!tail.startsWith('guide/') && !tail.startsWith('en/')) {
      next = `${next.slice(0, idx)}guide/${tail}`;
    }
  }
  return next;
}

function renderRedirectHtml({ lang, targetUrl, canonicalUrl }) {
  const isEn = lang === 'en';
  const title = isEn
    ? 'Redirecting... | pnfTrading Guide'
    : 'Đang chuyển hướng... | Hướng dẫn pnfTrading';
  const heading = isEn ? 'This page has moved' : 'Trang đã chuyển sang địa chỉ mới';
  const linkText = isEn ? 'Continue to the new page →' : 'Mở trang mới →';
  const targetJson = JSON.stringify(targetUrl);

  return `<!doctype html>
<html lang="${lang}" data-pagefind-ignore>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <meta name="robots" content="noindex, nofollow" />
    <link rel="canonical" href="${canonicalUrl}" />
    <noscript>
      <meta http-equiv="refresh" content="0;url=${targetUrl}" />
    </noscript>
    <script>
      window.location.replace(${targetJson} + window.location.search + window.location.hash);
    </script>
    <style>
      :root {
        color-scheme: dark;
      }
      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        background: #0b0f17;
        color: #f1f5f9;
        font-family:
          'Inter',
          -apple-system,
          BlinkMacSystemFont,
          'Segoe UI',
          Roboto,
          sans-serif;
      }
      .box {
        text-align: center;
        padding: 2rem;
        max-width: 28rem;
      }
      h1 {
        margin: 0 0 0.75rem;
        font-size: 1.35rem;
      }
      p {
        margin: 0 0 1.25rem;
        color: #a9b6c8;
        word-break: break-word;
      }
      a {
        display: inline-flex;
        align-items: center;
        padding: 0.6rem 1.2rem;
        border-radius: 999px;
        background: #10b981;
        color: #06281f;
        font-weight: 700;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <main class="box">
      <h1>${heading}</h1>
      <p><a href="${targetUrl}">${linkText}</a></p>
    </main>
  </body>
</html>
`;
}

function generateLegacyRedirects(builtRoutes) {
  let created = 0;

  for (const route of [...builtRoutes].sort()) {
    const clean = route.replace(/^\/+|\/+$/g, '');
    const segments = clean ? clean.split('/') : [];

    // Bỏ qua các route không phải bài hướng dẫn cũ (changelog, assets, ...)
    if (segments.length > 0 && NON_DOC_ROOT_DIRS.has(segments[0])) continue;
    if (segments[0] === 'en' && segments[1] === 'guide') continue;

    let legacyRelDir;
    let lang;
    if (segments[0] === 'en') {
      const rest = segments.slice(1).join('/');
      legacyRelDir = rest ? join('en', 'guide', rest) : join('en', 'guide');
      lang = 'en';
    } else {
      legacyRelDir = clean ? join('guide', clean) : 'guide';
      lang = 'vi';
    }

    const destFile = join(DIST, legacyRelDir, 'index.html');
    if (existsSync(destFile)) {
      throw new Error(`Legacy redirect collides with existing file: ${destFile}`);
    }

    const targetUrl = DOCS_BASE_PREFIX ? `${DOCS_BASE_PREFIX}${route}` : route;
    const canonicalUrl = `${DOCS_SITE}${targetUrl}`;
    mkdirSync(dirname(destFile), { recursive: true });
    writeFileSync(destFile, renderRedirectHtml({ lang, targetUrl, canonicalUrl }), 'utf8');
    created += 1;
  }

  return created;
}

function generateSlugRedirects(builtRoutes) {
  let created = 0;
  for (const [from, to] of Object.entries(SLUG_REDIRECTS)) {
    for (const [lang, localePrefix] of [
      ['vi', ''],
      ['en', '/en'],
    ]) {
      const target = `${localePrefix}${to}`;
      if (!builtRoutes.has(target)) {
        throw new Error(`Slug redirect target was not built: ${target}`);
      }
      const targetUrl = `${DOCS_BASE_PREFIX}${target}`;
      const html = renderRedirectHtml({
        lang,
        targetUrl,
        canonicalUrl: `${DOCS_SITE}${targetUrl}`,
      });
      for (const legacy of [`${localePrefix}${from}`, `${localePrefix}/guide${from}`]) {
        const destFile = join(DIST, legacy, 'index.html');
        if (existsSync(destFile)) {
          throw new Error(`Slug redirect collides with existing file: ${destFile}`);
        }
        mkdirSync(dirname(destFile), { recursive: true });
        writeFileSync(destFile, html, 'utf8');
        created += 1;
      }
    }
  }
  return created;
}

const htmlFiles = walkHtml(DIST);
const builtRoutes = collectBuiltRoutes(htmlFiles);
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
      let next = rewriteUrl(value, builtRoutes);

      if (next.includes('/edit/main/docs/')) {
        next = normalizeEditLink(next);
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

const redirectsCreated = generateLegacyRedirects(builtRoutes) + generateSlugRedirects(builtRoutes);

if (DOCS_NOINDEX) {
  for (const entry of readdirSync(DIST)) {
    if (/^sitemap.*\.xml$/.test(entry)) {
      rmSync(join(DIST, entry), { force: true });
    }
  }
}

console.log(
  `[postbuild-site] base=${DOCS_BASE} noindex=${DOCS_NOINDEX} processed=${htmlFiles.length} html files, updated=${filesModified}, rewritten=${linksRewritten} attr(s), redirects=${redirectsCreated}`
);
