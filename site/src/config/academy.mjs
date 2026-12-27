/**
 * Cấu hình và chuỗi bản địa hóa cho Starlight Hướng dẫn & Học viện P&F.
 * Giữ đồng bộ với apps/website/src/config/academy.mjs trong pnftradingChart.
 */

// Cờ bật/tắt hiển thị tiếng Anh (mặc định false giống pnftradingChart).
// Khi false: locale 'en' vẫn khai báo nhưng ẩn LanguageSelect và noindex các trang /en/.
export const ACADEMY_EN_ENABLED = false;

export const ACADEMY_UI_STRINGS = {
  vi: {
    academy: 'Hướng dẫn',
    prevPage: 'Bài trước',
    nextPage: 'Bài sau',
    created: 'Tạo',
    updated: 'Cập nhật',
    start: 'Bắt đầu',
    backToMain: 'Về pnftrading.com',
    openChart: 'Mở Chart',
    changelog: 'Nhật ký thay đổi',
    breadcrumbAria: 'Breadcrumb',
    terms: 'Điều khoản',
    privacy: 'Bảo mật',
    disclaimer:
      'Nội dung mang tính giáo dục và hướng dẫn sử dụng sản phẩm, không phải lời khuyên đầu tư.',
  },
  en: {
    academy: 'Guide',
    prevPage: 'Previous',
    nextPage: 'Next',
    created: 'Created',
    updated: 'Updated',
    start: 'Start here',
    backToMain: 'Back to pnftrading.com',
    openChart: 'Open Chart',
    changelog: 'Changelog',
    breadcrumbAria: 'Breadcrumb',
    terms: 'Terms',
    privacy: 'Privacy',
    disclaimer:
      'Content is for educational and product documentation purposes only, not investment advice.',
  },
};

export const CATEGORY_LABELS = {
  'getting-started': { vi: 'Bắt đầu', en: 'Getting Started' },
  charts: { vi: 'Biểu đồ', en: 'Charts' },
  'point-and-figure': { vi: 'Point & Figure', en: 'Point & Figure' },
  account: { vi: 'Tài khoản', en: 'Account' },
  ai: { vi: 'Kết nối AI (MCP)', en: 'AI Connection (MCP)' },
  support: { vi: 'Hỗ trợ', en: 'Support' },
  basics: { vi: 'Nhập môn P&F', en: 'P&F Basics' },
  patterns: { vi: 'Mẫu hình', en: 'Chart Patterns' },
  trendlines: { vi: 'Xu hướng', en: 'Trends & Lines' },
  'price-targets': { vi: 'Mục tiêu giá', en: 'Price Targets' },
  'supply-demand': { vi: 'Vùng cung cầu', en: 'Supply & Demand' },
  indicators: { vi: 'Chỉ báo & Chuyên đề', en: 'Indicators & Guides' },
  workflow: { vi: 'Quy trình', en: 'Trading Workflow' },
  tools: { vi: 'Công cụ', en: 'Tools & Screeners' },
  glossary: { vi: 'Thuật ngữ', en: 'Glossary' },
};

export function getAcademyUi(key, locale) {
  const lang = locale === 'en' ? 'en' : 'vi';
  return ACADEMY_UI_STRINGS[lang]?.[key] ?? ACADEMY_UI_STRINGS.vi[key];
}

export function getCategoryLabel(slug, locale) {
  const lang = locale === 'en' ? 'en' : 'vi';
  return CATEGORY_LABELS[slug]?.[lang] ?? slug;
}
