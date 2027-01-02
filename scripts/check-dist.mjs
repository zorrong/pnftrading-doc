import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ACADEMY_EN_ENABLED } from '../site/src/config/academy.mjs';
import { SLUG_REDIRECTS } from '../site/src/config/redirects.mjs';
import { DOCS_BASE_PREFIX, DOCS_NOINDEX, DOCS_SITE } from '../site/src/config/site.mjs';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const EDIT_PREFIX = 'https://github.com/zorrong/pnftrading-doc/edit/main/';

if (!existsSync(DIST)) {
  throw new Error(`dist/ not found at ${DIST}`);
}

const errors = [];
const fail = (msg) => errors.push(`[ERROR] ${msg}`);

function walkHtml(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out.sort();
}

const slugRedirects = new Map();
for (const [from, to] of Object.entries(SLUG_REDIRECTS)) {
  slugRedirects.set(`${from.slice(1)}index.html`, `${to.slice(1)}index.html`);
  slugRedirects.set(`en${from}index.html`, `en${to}index.html`);
}

function hasEnContent(relPath) {
  const route = relPath.slice('en/'.length).replace(/\/?index\.html$/, '');
  const base = join(ROOT, 'docs', 'en', 'guide', route);
  return ['.md', '.mdx', '/index.md', '/index.mdx'].some((ext) => existsSync(`${base}${ext}`));
}

function isRedirectFile(relPath) {
  return (
    slugRedirects.has(relPath) ||
    relPath === 'guide/index.html' ||
    relPath.startsWith('guide/') ||
    relPath === 'en/guide/index.html' ||
    relPath.startsWith('en/guide/')
  );
}

function urlPathToDistFile(urlPath) {
  let clean = urlPath.split(/[?#]/, 1)[0];
  if (DOCS_BASE_PREFIX && clean.startsWith(DOCS_BASE_PREFIX)) {
    clean = clean.slice(DOCS_BASE_PREFIX.length) || '/';
  }
  if (clean === '/') return join(DIST, 'index.html');
  const trimmed = clean.replace(/^\/+/, '');
  const direct = join(DIST, trimmed);
  if (existsSync(direct) && !readdirSyncSafeIsDir(direct)) return direct;
  const idx = join(DIST, trimmed.replace(/\/+$/, ''), 'index.html');
  return idx;
}

function readdirSyncSafeIsDir(p) {
  try {
    readdirSync(p);
    return true;
  } catch {
    return false;
  }
}

// 1. Check required root static files
for (const req of ['index.html', 'changelog/index.html', '404.html', 'robots.txt', 'favicon.svg']) {
  if (!existsSync(join(DIST, req))) fail(`missing required dist file: ${req}`);
}
if (existsSync(join(ROOT, 'CNAME')) && !existsSync(join(DIST, 'CNAME'))) {
  fail('missing dist/CNAME');
}
if (!existsSync(join(DIST, 'pagefind'))) {
  fail('missing dist/pagefind/');
}

// 2. Partition HTML files
const allHtml = walkHtml(DIST);
const realPages = [];
const redirectPages = [];
for (const full of allHtml) {
  const relPath = relative(DIST, full).replace(/\\/g, '/');
  if (isRedirectFile(relPath)) redirectPages.push({ full, relPath });
  else realPages.push({ full, relPath });
}

// 3. Check sitemap (when DOCS_NOINDEX === false)
const sitemapUrls = new Set();
if (!DOCS_NOINDEX) {
  const sitemapPath = join(DIST, 'sitemap-0.xml');
  if (!existsSync(sitemapPath)) {
    fail('missing dist/sitemap-0.xml when DOCS_NOINDEX=0');
  } else {
    const xml = readFileSync(sitemapPath, 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      sitemapUrls.add(m[1]);
    }
    for (const u of sitemapUrls) {
      const parsed = new URL(u);
      if (/\/guide(\/|$)/.test(parsed.pathname)) {
        fail(`sitemap contains legacy /guide URL: ${u}`);
      }
      const f = urlPathToDistFile(parsed.pathname);
      if (parsed.pathname.includes('/en/')) {
        const enRel = relative(DIST, f).replace(/\\/g, '/');
        if (!ACADEMY_EN_ENABLED) fail(`sitemap contains /en/ URL while EN disabled: ${u}`);
        else if (!hasEnContent(enRel)) fail(`sitemap contains untranslated /en/ URL: ${u}`);
      }
      if (!existsSync(f)) {
        fail(`sitemap URL missing in dist/: ${u} -> ${relative(ROOT, f)}`);
      }
    }
  }
}

// 4. Verify all redirect pages
let redirectsChecked = 0;
for (const { full, relPath } of redirectPages) {
  const html = readFileSync(full, 'utf8');
  const withoutGuide = relPath.replace(/^(en\/)?guide\//, '$1');
  const expectedNewRel = slugRedirects.get(withoutGuide) ?? withoutGuide;
  const expectedRoute =
    expectedNewRel === 'index.html' ? '/' : `/${expectedNewRel.slice(0, -'index.html'.length)}`;
  const expectedTarget = DOCS_BASE_PREFIX ? `${DOCS_BASE_PREFIX}${expectedRoute}` : expectedRoute;
  const expectedCanonical = `${DOCS_SITE}${expectedTarget}`;
  const expectedUrl = `${DOCS_SITE}${DOCS_BASE_PREFIX}/${relPath.slice(0, -'index.html'.length)}`;

  if (!html.includes('name="robots" content="noindex, nofollow"')) {
    fail(`redirect missing noindex: ${relPath}`);
  }
  if (!html.includes('data-pagefind-ignore')) {
    fail(`redirect missing data-pagefind-ignore: ${relPath}`);
  }
  if (!html.includes(`<meta http-equiv="refresh" content="0;url=${expectedTarget}"`)) {
    fail(`redirect missing meta refresh to ${expectedTarget}: ${relPath}`);
  }
  if (!html.includes(`<link rel="canonical" href="${expectedCanonical}"`)) {
    fail(`redirect missing canonical ${expectedCanonical}: ${relPath}`);
  }
  if (!html.includes('window.location.search') || !html.includes('window.location.hash')) {
    fail(`redirect JS does not preserve search+hash: ${relPath}`);
  }
  if (sitemapUrls.has(expectedUrl)) {
    fail(`redirect leaked into sitemap: ${expectedUrl}`);
  }
  if (!existsSync(join(DIST, expectedNewRel))) {
    fail(`redirect target missing in dist/: ${relPath} -> ${expectedNewRel}`);
  }
  redirectsChecked += 1;
}

// 5. Verify internal links, images, EditLinks, and EN Pagefind exclusion on real pages
let editLinksChecked = 0;
let internalAttrsChecked = 0;
let enPagesIgnored = 0;

for (const { full, relPath } of realPages) {
  const html = readFileSync(full, 'utf8');

  if (relPath.startsWith('en/') && relPath !== 'en/guide/index.html') {
    const ignored = html.includes('<html data-pagefind-ignore');
    const shouldIgnore = !ACADEMY_EN_ENABLED || !hasEnContent(relPath);
    if (shouldIgnore && !ignored) {
      fail(`/en/ page missing data-pagefind-ignore: ${relPath}`);
    } else if (ignored) {
      enPagesIgnored += 1;
    }
  }

  for (const m of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
    const val = m[2];
    if (!val || val.startsWith('#') || val.startsWith('mailto:') || val.startsWith('data:')) {
      continue;
    }
    if (val.startsWith(EDIT_PREFIX)) {
      const repoRel = val.slice(EDIT_PREFIX.length).split(/[?#]/, 1)[0];
      const diskPath = join(ROOT, repoRel);
      if (!existsSync(diskPath)) {
        fail(`broken EditLink in ${relPath}: ${val} (missing ${repoRel})`);
      }
      editLinksChecked += 1;
      continue;
    }
    if (val.startsWith('http://') || val.startsWith('https://') || val.startsWith('//')) {
      continue;
    }
    if (val.startsWith('/')) {
      const targetPath = urlPathToDistFile(val);
      if (!existsSync(targetPath)) {
        fail(`broken internal ${m[1]} in ${relPath}: "${val}"`);
      }
      internalAttrsChecked += 1;
    }
  }

  // Ensure non-redirect real pages don't link to legacy /guide/ URLs (except inside raw data/text)
  for (const m of html.matchAll(/\bhref="(\/guide(?:\/[^"]*)?|\/en\/guide(?:\/[^"]*)?)"/g)) {
    fail(`real page ${relPath} still links to legacy path "${m[1]}"`);
  }
}

console.log(
  JSON.stringify(
    {
      sitemapUrls: sitemapUrls.size,
      realPages: realPages.length,
      redirectPages: redirectsChecked,
      enPagesIgnored,
      editLinksChecked,
      internalAttrsChecked,
      errors: errors.length,
    },
    null,
    2
  )
);

if (errors.length > 0) {
  for (const e of errors.slice(0, 50)) console.error(e);
  if (errors.length > 50) console.error(`... and ${errors.length - 50} more errors`);
  process.exit(1);
}
console.log('DIST CHECKS PASSED');
