/**
 * Cấu hình deploy cho site tài liệu độc lập (GitHub Pages hoặc subdomain riêng).
 *
 * Biến môi trường:
 * - DOCS_SITE: origin (mặc định 'https://zorrong.github.io'; đổi thành 'https://docs.pnftrading.com' khi gắn domain riêng)
 * - DOCS_BASE: subpath (mặc định '/pnftrading-doc'; đổi thành '/' khi gắn domain riêng)
 * - DOCS_NOINDEX: đặt '0' để cho phép công cụ tìm kiếm index (mặc định bật noindex trên github.io để tránh trùng lặp SEO với pnftrading.com)
 */

export const MAIN_SITE_ORIGIN = 'https://pnftrading.com';
export const CHART_URL = `${MAIN_SITE_ORIGIN}/chart`;
export const EDIT_LINK_BASE = 'https://github.com/zorrong/pnftrading-doc/edit/main/docs/';

export function normalizeBase(raw) {
  if (raw === undefined || raw === null) return '/pnftrading-doc';
  const trimmed = String(raw).trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, '') || '/';
}

export const DOCS_SITE = (process.env.DOCS_SITE || 'https://zorrong.github.io')
  .trim()
  .replace(/\/+$/, '');

export const DOCS_BASE = normalizeBase(process.env.DOCS_BASE);
export const DOCS_BASE_PREFIX = DOCS_BASE === '/' ? '' : DOCS_BASE;
export const DOCS_NOINDEX = process.env.DOCS_NOINDEX !== '0';

/**
 * Gắn prefix DOCS_BASE cho đường dẫn nội bộ của site tài liệu (/guide/..., /assets/..., /changelog/).
 * Khi DOCS_BASE === '/' sẽ giữ nguyên đường dẫn gốc.
 */
export function withBase(path) {
  if (!path) return DOCS_BASE === '/' ? '/' : `${DOCS_BASE_PREFIX}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!DOCS_BASE_PREFIX) return normalized;
  if (normalized === DOCS_BASE_PREFIX || normalized.startsWith(`${DOCS_BASE_PREFIX}/`)) {
    return normalized;
  }
  return `${DOCS_BASE_PREFIX}${normalized}`;
}

/**
 * Bỏ prefix DOCS_BASE khỏi pathname (ví dụ '/pnftrading-doc/guide/...' -> '/guide/...').
 */
export function stripBase(pathname) {
  if (!pathname) return '/';
  if (
    DOCS_BASE_PREFIX &&
    (pathname === DOCS_BASE_PREFIX || pathname.startsWith(`${DOCS_BASE_PREFIX}/`))
  ) {
    const rest = pathname.slice(DOCS_BASE_PREFIX.length);
    return rest || '/';
  }
  return pathname;
}
