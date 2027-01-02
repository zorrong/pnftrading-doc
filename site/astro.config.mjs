import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ACADEMY_EN_ENABLED, DOCS_PREVIEW } from './src/config/academy.mjs';
import {
  DOCS_BASE,
  DOCS_NOINDEX,
  DOCS_SITE,
  EDIT_LINK_BASE,
  MAIN_SITE_ORIGIN,
} from './src/config/site.mjs';

const STAGED_DOCS_DIR = fileURLToPath(new URL('./src/content/docs', import.meta.url));

function hasEnDocContent(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (clean !== 'en' && !clean.startsWith('en/')) return false;
  return (
    existsSync(join(STAGED_DOCS_DIR, `${clean}.mdx`)) ||
    existsSync(join(STAGED_DOCS_DIR, `${clean}.md`)) ||
    existsSync(join(STAGED_DOCS_DIR, clean, 'index.mdx')) ||
    existsSync(join(STAGED_DOCS_DIR, clean, 'index.md'))
  );
}

/** Mục mới chỉ có trang danh sách, chưa có bài nào: ẩn khỏi sidebar và sitemap. */
const NEW_SECTIONS = ['price-action', 'risk-management', 'ict'];
function hasArticles(section, locale = '') {
  const dir = join(STAGED_DOCS_DIR, locale, section);
  return existsSync(dir) && readdirSync(dir).some((f) => /\.mdx?$/.test(f) && !/^index\./.test(f));
}
function isEmptySection(pathname) {
  const [, en, section] = pathname.match(/^\/(en\/)?([^/]+)\/$/) ?? [];
  return NEW_SECTIONS.includes(section) && !hasArticles(section, en ? 'en' : '');
}
const sectionGroup = (section, label, en) =>
  DOCS_PREVIEW || hasArticles(section)
    ? [
        {
          label,
          translations: { en },
          collapsed: true,
          items: [{ autogenerate: { directory: section } }],
        },
      ]
    : [];

/**
 * Trang fallback của Starlight (bài VI render tại URL /en/...) không được vào
 * Pagefind: đặt trước Starlight để hook astro:build:done chạy trước Pagefind.
 */
const enFallbackPagefindIgnore = {
  name: 'en-fallback-pagefind-ignore',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const dist = fileURLToPath(dir).replace(/\/$/, '');
      let excludedCount = 0;
      const walk = (root) => {
        if (!existsSync(root)) return;
        for (const entry of readdirSync(root, { withFileTypes: true })) {
          const full = join(root, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (entry.name === 'index.html') {
            const pathname = `/${full.slice(dist.length + 1).replace(/index\.html$/, '')}`;
            if (ACADEMY_EN_ENABLED && hasEnDocContent(pathname)) continue;
            const html = readFileSync(full, 'utf8');
            if (!html.includes('<html data-pagefind-ignore')) {
              writeFileSync(
                full,
                html
                  .replace(/<html/, '<html data-pagefind-ignore')
                  .replace(/\sdata-pagefind-body/g, '')
              );
              excludedCount += 1;
            }
          }
        }
      };
      walk(join(dist, 'en'));
      if (excludedCount > 0) {
        console.log(`[en-fallback] ${excludedCount} /en/ page(s) excluded from Pagefind`);
      }
    },
  },
};

const integrations = [
  enFallbackPagefindIgnore,
  ...(!DOCS_NOINDEX
    ? [
        sitemap({
          filter: (page) => {
            const pathname = new URL(page).pathname;
            if (/^\/en\//.test(pathname) && !(ACADEMY_EN_ENABLED && hasEnDocContent(pathname))) {
              return false;
            }
            if (isEmptySection(pathname)) return false;
            if (/\/guide(\/|$)/.test(pathname)) return false;
            return true;
          },
        }),
      ]
    : []),
  starlight({
    title: { vi: 'Hướng dẫn pnfTrading', en: 'pnfTrading Guide' },
    description:
      'Hướng dẫn sử dụng, học viện Point & Figure, chỉ báo, vùng cung cầu và các bài phân tích chuyên sâu của pnfTrading.',
    defaultLocale: 'root',
    locales: {
      root: { label: 'Tiếng Việt', lang: 'vi' },
      en: { label: 'English', lang: 'en' },
    },
    logo: {
      src: './src/assets/logo.svg',
      alt: 'pnfTrading',
      replacesTitle: false,
    },
    favicon: '/favicon.svg',
    disable404Route: true,
    credits: false,
    lastUpdated: true,
    editLink: {
      baseUrl: EDIT_LINK_BASE,
    },
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
    social: [
      { icon: 'x.com', label: 'X (Twitter)', href: 'https://twitter.com/pnftrading' },
      { icon: 'telegram', label: 'Telegram', href: 'https://t.me/pnftrading' },
      { icon: 'link', label: 'pnftrading.com', href: MAIN_SITE_ORIGIN },
    ],
    customCss: ['./src/styles/scale.css', './src/styles/academy.css'],
    components: {
      Header: './src/components/starlight/Header.astro',
      SiteTitle: './src/components/starlight/SiteTitle.astro',
      MobileMenuFooter: './src/components/starlight/MobileMenuFooter.astro',
      PageTitle: './src/components/starlight/PageTitle.astro',
      Pagination: './src/components/starlight/Pagination.astro',
      Head: './src/components/starlight/Head.astro',
      EditLink: './src/components/starlight/EditLink.astro',
      Footer: './src/components/starlight/Footer.astro',
      LanguageSelect: './src/components/starlight/LanguageSelect.astro',
    },
    head: [
      {
        tag: 'meta',
        attrs: { property: 'og:image', content: `${MAIN_SITE_ORIGIN}/assets/og-cover.jpg` },
      },
      {
        tag: 'meta',
        attrs: { name: 'twitter:card', content: 'summary_large_image' },
      },
      { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
      {
        tag: 'link',
        attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
      },
      {
        tag: 'link',
        attrs: {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap',
        },
      },
    ],
    expressiveCode: {
      themes: ['starlight-dark'],
      useStarlightDarkModeSwitch: false,
      styleOverrides: { borderRadius: '10px' },
    },
    pagefind: true,
    sidebar: [
      {
        label: '01. Bắt đầu',
        translations: { en: '01. Getting started' },
        collapsed: false,
        items: [{ autogenerate: { directory: 'getting-started' } }],
      },
      {
        label: '02. Biểu đồ',
        translations: { en: '02. Charts' },
        collapsed: false,
        items: [{ autogenerate: { directory: 'charts' } }],
      },
      {
        label: '03. Point & Figure (Ứng dụng)',
        translations: { en: '03. Point & Figure (App)' },
        collapsed: false,
        items: [{ autogenerate: { directory: 'point-and-figure' } }],
      },
      {
        label: '04. Công cụ giao dịch',
        translations: { en: '04. Trading tools' },
        collapsed: false,
        items: [{ autogenerate: { directory: 'tools' } }],
      },
      {
        label: '05. Tài khoản',
        translations: { en: '05. Account' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'account' } }],
      },
      {
        label: '06. Kết nối AI (MCP)',
        translations: { en: '06. AI connection (MCP)' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'ai' } }],
      },
      {
        label: '07. Học viện P&F — Nhập môn',
        translations: { en: '07. P&F Basics' },
        collapsed: true,
        items: [
          {
            label: 'Tổng quan Học viện P&F',
            translations: { en: 'P&F Academy Overview' },
            link: '/pnf-academy/',
          },
          { autogenerate: { directory: 'basics' } },
        ],
      },
      {
        label: '08. Mẫu hình P&F',
        translations: { en: '08. Chart patterns' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'patterns' } }],
      },
      {
        label: '09. Xu hướng & Trendline',
        translations: { en: '09. Trends & lines' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'trendlines' } }],
      },
      {
        label: '10. Mục tiêu giá',
        translations: { en: '10. Price targets' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'price-targets' } }],
      },
      {
        label: '11. Vùng cung cầu',
        translations: { en: '11. Supply & demand' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'supply-demand' } }],
      },
      {
        label: '12. Chỉ báo & Chuyên đề',
        translations: { en: '12. Indicators & Guides' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'indicators' } }],
      },
      {
        label: '13. Quy trình giao dịch',
        translations: { en: '13. Trading workflow' },
        collapsed: true,
        items: [{ autogenerate: { directory: 'workflow' } }],
      },
      ...sectionGroup('price-action', 'Hành động giá', 'Price action'),
      ...sectionGroup('risk-management', 'Quản trị rủi ro', 'Risk management'),
      ...sectionGroup('ict', 'ICT', 'ICT'),
      {
        label: '14. Tra cứu & Hỗ trợ',
        translations: { en: '14. Reference & Support' },
        collapsed: true,
        items: [
          {
            label: 'Thuật ngữ P&F',
            translations: { en: 'P&F Glossary' },
            link: '/glossary/',
          },
          { autogenerate: { directory: 'support' } },
        ],
      },
    ],
  }),
];

export default defineConfig({
  site: DOCS_SITE,
  base: DOCS_BASE,
  outDir: '../dist',
  integrations,
});
