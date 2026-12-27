import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = process.cwd();
const DOCS_DIR = join(ROOT, 'docs');
const ASSETS_DIR = join(ROOT, 'assets');
const SRC_ASSETS_DIR = join(ROOT, 'src-assets');
const ACADEMY_DIR = join(ROOT, 'components', 'academy');

const errors = [];
const warnings = [];

function walk(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out.sort();
}

function rel(file) {
  return relative(ROOT, file).replace(/\\/g, '/');
}

function fail(file, msg) {
  errors.push(`[ERROR] ${rel(file)}: ${msg}`);
}

// 1. Collect all doc routes (Starlight mapping: docs/guide/foo.mdx -> /guide/foo/)
const docFiles = walk(DOCS_DIR).filter((f) => /\.(md|mdx)$/.test(f));
const routes = new Set();
for (const f of docFiles) {
  let r = relative(DOCS_DIR, f)
    .replace(/\\/g, '/')
    .replace(/\.(md|mdx)$/, '');
  if (r.endsWith('/index')) r = r.slice(0, -'/index'.length);
  routes.add(`/${r}/`);
  routes.add(`/${r}`);
}

// Allowed public emails
const ALLOWED_EMAILS = new Set(['support@pnftrading.com']);

// Forbidden patterns in published docs & components
const FORBIDDEN_PATTERNS = [
  { name: 'TODO', re: /\bTODO\b/ },
  { name: 'FIXME', re: /\bFIXME\b/ },
  { name: 'pnf_live_', re: /pnf_live_/i },
  { name: 'supabase.co', re: /supabase\.co/i },
  { name: '/home/ path', re: /(?:^|[\s"'`(=:])\/home\/[a-zA-Z0-9._-]+/m },
  { name: '/Users/ path', re: /(?:^|[\s"'`(=:])\/Users\/[a-zA-Z0-9._-]+/m },
  { name: 'GitHub token', re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}/ },
  { name: 'OpenAI/API key', re: /\bsk-[A-Za-z0-9]{20,}/ },
  { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'JWT token', re: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./ },
  { name: 'MDX comment', re: /\{\/\*[\s\S]*?\*\/\}/ },
];

const EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;

function checkForbidden(file, content) {
  for (const { name, re } of FORBIDDEN_PATTERNS) {
    if (re.test(content)) {
      fail(file, `contains forbidden pattern "${name}"`);
    }
  }
  const emails = content.match(EMAIL_RE) ?? [];
  for (const email of new Set(emails)) {
    if (!ALLOWED_EMAILS.has(email.toLowerCase())) {
      fail(file, `contains non-allowlisted email "${email}"`);
    }
  }
}

function checkCodeFences(file, body) {
  const lines = body.split(/\r?\n/);
  let open = false;
  let openLine = 0;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) {
      if (!open) {
        open = true;
        openLine = i + 1;
      } else {
        open = false;
      }
    }
  }
  if (open) {
    fail(file, `unclosed fenced code block starting at body line ${openLine}`);
  }
}

function checkFrontmatter(file, content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!match) {
    fail(file, 'missing or malformed YAML frontmatter');
    return content;
  }
  const fm = match[1];
  const body = content.slice(match[0].length);

  if (!/^title\s*:\s*.+/m.test(fm)) {
    fail(file, 'frontmatter missing required "title"');
  }
  if (!/^description\s*:\s*.+/m.test(fm)) {
    fail(file, 'frontmatter missing required "description"');
  }
  const lastUpdated = fm.match(/^lastUpdated\s*:\s*(.+)$/m);
  if (!lastUpdated) {
    fail(file, 'frontmatter missing "lastUpdated" (YYYY-MM-DD)');
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(lastUpdated[1].trim().replace(/['"]/g, ''))) {
    fail(file, `frontmatter "lastUpdated" must be YYYY-MM-DD, got "${lastUpdated[1].trim()}"`);
  }
  const dateMatch = fm.match(/^date\s*:\s*(.+)$/m);
  if (dateMatch && !/^\d{4}-\d{2}-\d{2}$/.test(dateMatch[1].trim().replace(/['"]/g, ''))) {
    fail(file, `frontmatter "date" must be YYYY-MM-DD, got "${dateMatch[1].trim()}"`);
  }

  // Validate hero.image.file (relative to apps/website/src/content/docs/<file> -> src-assets/)
  const heroMatch = fm.match(/^\s*file\s*:\s*(.+)$/m);
  if (heroMatch) {
    const target = heroMatch[1].trim().replace(/['"]/g, '');
    if (target.startsWith('../../../assets/')) {
      const mapped = join(SRC_ASSETS_DIR, target.slice('../../../assets/'.length));
      if (!existsSync(mapped)) {
        fail(file, `missing hero.image.file "${target}" (expected at ${rel(mapped)})`);
      }
    }
  }

  return body;
}

let assetRefsChecked = 0;
let linkRefsChecked = 0;
let importRefsChecked = 0;

function checkRefs(file, content) {
  // /assets/** references
  for (const m of content.matchAll(/\/assets\/[A-Za-z0-9_.\-/]+/g)) {
    const assetPath = m[0].replace(/[),.;:`"']+$/, '');
    if (assetPath === '/assets/academy-ticker-1922.jpg') {
      const mapped = join(SRC_ASSETS_DIR, 'academy-ticker-1922.jpg');
      if (!existsSync(mapped)) fail(file, `missing src asset ${assetPath}`);
      assetRefsChecked++;
      continue;
    }
    const diskPath = join(ROOT, assetPath.slice(1));
    if (!existsSync(diskPath)) {
      fail(file, `broken asset path "${assetPath}"`);
    }
    assetRefsChecked++;
  }

  // Component imports inside MDX (../../../../components/academy/*.astro)
  for (const m of content.matchAll(/^import\s+[\s\S]*?\s+from\s+['"]([^'"]+)['"];?/gm)) {
    const spec = m[1];
    if (spec.startsWith('@astrojs/')) continue;
    if (spec.includes('components/academy/')) {
      const sub = spec.slice(spec.indexOf('components/academy/') + 'components/academy/'.length);
      const mapped = join(ACADEMY_DIR, sub);
      if (!existsSync(mapped)) {
        fail(file, `missing academy component import "${spec}" (expected at ${rel(mapped)})`);
      }
      importRefsChecked++;
    } else if (spec.startsWith('./') || spec.startsWith('../')) {
      const base = resolve(file, '..', spec);
      if (
        !existsSync(base) &&
        !existsSync(`${base}.ts`) &&
        !existsSync(`${base}.mjs`) &&
        !existsSync(`${base}.astro`)
      ) {
        fail(file, `broken relative import "${spec}"`);
      }
      importRefsChecked++;
    }
  }

  // Internal /guide/ and /en/guide/ links (markdown, HTML href, frontmatter link:)
  const links = [];
  for (const m of content.matchAll(/\[[^\]]*\]\((\/[^)\s#?]+)(?:[#?][^)]*)?\)/g)) {
    links.push(m[1]);
  }
  for (const m of content.matchAll(/href="(\/[^"#?]+)(?:[#?][^"]*)?"/g)) {
    links.push(m[1]);
  }
  for (const m of content.matchAll(/^\s*link:\s*(\/[^\s#?]+)/gm)) {
    links.push(m[1]);
  }
  for (const l of links) {
    if (l.startsWith('/assets/')) continue;
    if (
      l.startsWith('/guide/') ||
      l.startsWith('/en/guide/') ||
      l === '/guide' ||
      l === '/en/guide'
    ) {
      const normalized = l.replace(/\/$/, '');
      if (!routes.has(l) && !routes.has(`${l}/`) && !routes.has(normalized)) {
        fail(file, `broken internal doc link "${l}"`);
      }
      linkRefsChecked++;
    }
  }
}

// Validate docs
for (const file of docFiles) {
  const content = readFileSync(file, 'utf8');
  const body = checkFrontmatter(file, content);
  checkCodeFences(file, body);
  checkForbidden(file, content);
  checkRefs(file, content);
}

// Validate academy components
const academyFiles = walk(ACADEMY_DIR);
for (const file of academyFiles) {
  const content = readFileSync(file, 'utf8');
  checkForbidden(file, content);
  checkRefs(file, content);
}

// Validate changelog.md, content.config.ts, README.md
for (const extra of ['changelog.md', 'content.config.ts', 'README.md']) {
  const full = join(ROOT, extra);
  if (!existsSync(full)) {
    fail(full, 'expected file missing');
    continue;
  }
  const content = readFileSync(full, 'utf8');
  if (extra === 'README.md') {
    // README intentionally describes forbidden patterns, only check secrets/paths/emails
    for (const { name, re } of FORBIDDEN_PATTERNS.filter(
      (p) =>
        ![
          'TODO',
          'FIXME',
          'pnf_live_',
          'supabase.co',
          '/home/ path',
          '/Users/ path',
          'MDX comment',
        ].includes(p.name)
    )) {
      if (re.test(content)) fail(full, `contains forbidden pattern "${name}"`);
    }
    const emails = content.match(EMAIL_RE) ?? [];
    for (const email of new Set(emails)) {
      if (!ALLOWED_EMAILS.has(email.toLowerCase())) {
        fail(full, `contains non-allowlisted email "${email}"`);
      }
    }
  } else {
    checkForbidden(full, content);
    checkRefs(full, content);
  }
}

// Summary check for unused assets inside assets/ (informational warning only)
const assetFiles = walk(ASSETS_DIR).filter((f) => !f.endsWith('credits.json'));
const usedAssetSet = new Set();
for (const f of [...docFiles, ...academyFiles, join(ROOT, 'changelog.md')]) {
  const txt = readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/\/assets\/[A-Za-z0-9_.\-/]+/g)) {
    usedAssetSet.add(m[0].replace(/[),.;:`"']+$/, '').slice(1));
  }
}
for (const af of assetFiles) {
  const r = rel(af);
  if (!usedAssetSet.has(r)) {
    warnings.push(`[WARN] unused asset file: ${r}`);
  }
}

console.log(
  JSON.stringify(
    {
      docs: docFiles.length,
      academyComponents: academyFiles.length,
      assetsOnDisk: assetFiles.length,
      srcAssetsExists: existsSync(join(SRC_ASSETS_DIR, 'academy-ticker-1922.jpg')),
      assetRefsChecked,
      linkRefsChecked,
      importRefsChecked,
      warnings: warnings.length,
      errors: errors.length,
    },
    null,
    2
  )
);

for (const w of warnings) console.warn(w);
if (errors.length > 0) {
  for (const e of errors) console.error(e);
  process.exit(1);
}
console.log('ALL CHECKS PASSED');
