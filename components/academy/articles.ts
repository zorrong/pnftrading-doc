/**
 * Danh mục bài viết chuyên đề và ICT.
 * Bài chỉ hiện trên site khi đã có file trong docs/. Tên `vi`/`en` ở đây dùng cho bài
 * đang chờ biên tập; khi đã xuất bản, site lấy tiêu đề thật từ frontmatter của bài.
 */
import { getCollection } from 'astro:content';

export type Lang = 'vi' | 'en';
type Names = Record<Lang, string>;

export interface ArticleEntry {
  slug: string;
  group: string;
  vi?: string;
  en?: string;
}

export interface ListedArticle {
  slug: string;
  group: string;
  title: string;
  href: string;
  published: boolean;
}

export const PREVIEW = process.env.DOCS_PREVIEW === '1';

export const ARTICLE_TOPICS: Record<string, Names> = {
  pnf: { vi: 'Point & Figure', en: 'Point & Figure' },
  supply: { vi: 'Cung cầu', en: 'Supply and demand' },
  volume: { vi: 'Khối lượng và TPO', en: 'Volume and TPO' },
  price: { vi: 'Hành động giá', en: 'Price action' },
  risk: { vi: 'Quản trị rủi ro', en: 'Risk management' },
};

export const ICT_GROUPS: Record<string, Names> = {
  foundations: { vi: 'Nền tảng', en: 'Foundations' },
  structure: { vi: 'Cấu trúc thị trường', en: 'Market structure' },
  fvg: { vi: 'Fair Value Gap', en: 'Fair Value Gap' },
  orderblock: { vi: 'Order Block', en: 'Order Block' },
  time: { vi: 'Thời gian và phiên', en: 'Time and sessions' },
  practice: { vi: 'Thực hành', en: 'Practice' },
};

const a = (slug: string, group: string, vi?: string, en?: string): ArticleEntry => ({
  slug,
  group,
  vi,
  en,
});

export const ARTICLES: ArticleEntry[] = [
  a(
    'basics/three-box-reversal',
    'pnf',
    'Biểu đồ P&F đảo chiều 3 ô hoạt động thế nào',
    'How three-box reversal P&F charts work'
  ),
  a(
    'basics/one-box-reversal',
    'pnf',
    'Biểu đồ P&F đảo chiều 1 ô',
    'One-box reversal P&F charts'
  ),
  a(
    'basics/history-of-point-and-figure',
    'pnf',
    'Lịch sử biểu đồ Point & Figure',
    'A history of Point & Figure charting'
  ),
  a(
    'basics/point-and-figure-on-tradingview',
    'pnf',
    'Point & Figure trên TradingView và pnfTrading',
    'Point & Figure on TradingView and pnfTrading'
  ),
  a('point-and-figure/point-and-figure-chart-guide', 'pnf'),
  a(
    'supply-demand/how-to-draw-zones',
    'supply',
    'Cách vẽ vùng cung cầu trên biểu đồ',
    'How to draw supply and demand zones'
  ),
  a(
    'supply-demand/trading-tactics',
    'supply',
    'Chiến thuật giao dịch theo cung cầu',
    'Supply and demand trading tactics'
  ),
  a(
    'supply-demand/rally-base-drop-patterns',
    'supply',
    'Bốn mẫu hình Rally, Base, Drop',
    'The four Rally, Base, Drop patterns'
  ),
  a('supply-demand/pnf-supply-demand', 'supply'),
  a(
    'indicators/volume-spread-analysis',
    'volume',
    'Phân tích khối lượng và biên độ giá (VSA)',
    'Volume Spread Analysis (VSA)'
  ),
  a('indicators/volume-profile', 'volume', 'Volume Profile toàn tập', 'Volume Profile explained'),
  a('indicators/vwap', 'volume', 'Giao dịch với VWAP', 'Trading with VWAP'),
  a('indicators/how-to-trade-tpo-charts', 'volume'),
  a('indicators/tpo-market-profile-guide', 'volume'),
  a('indicators/volume-by-price', 'volume'),
  a('indicators/wyckoff-wave-signals-guide', 'volume'),
  a('price-action/dow-theory', 'price', 'Các định đề của lý thuyết Dow', 'The tenets of Dow Theory'),
  a(
    'price-action/price-action-analysis',
    'price',
    'Phân tích hành động giá',
    'Price action analysis'
  ),
  a(
    'price-action/candlestick-patterns',
    'price',
    'Các mẫu nến Nhật cần biết',
    'Candlestick patterns to know'
  ),
  a('price-action/pin-bar', 'price', 'Chiến lược giao dịch với Pin Bar', 'Trading the Pin Bar'),
  a('price-action/three-bar-patterns', 'price', 'Mẫu hình 3 nến', 'Three-bar patterns'),
  a('price-action/hikkake', 'price', 'Mẫu hình Hikkake', 'The Hikkake setup'),
  a(
    'price-action/opening-range-breakout',
    'price',
    'Opening Range Breakout (ORB)',
    'Opening Range Breakout (ORB)'
  ),
  a('tools/cpr-scanner-guide', 'price'),
  a(
    'risk-management/risk-management-techniques',
    'risk',
    '3 kỹ thuật quản trị rủi ro khi giao dịch',
    '3 techniques for managing trading risk'
  ),
  a(
    'risk-management/trading-lessons-for-beginners',
    'risk',
    '4 điều tôi ước mình biết khi mới giao dịch',
    '4 things I wish I knew when I started trading'
  ),
  a(
    'risk-management/trading-plan',
    'risk',
    'Lập kế hoạch giao dịch',
    'How to write a trading plan'
  ),
  a('risk-management/dealing-with-losses', 'risk', 'Đối mặt với thua lỗ', 'Dealing with losses'),
  a(
    'risk-management/trading-psychology',
    'risk',
    'Tâm lý giao dịch: kỷ luật và kiên nhẫn',
    'Trading psychology: discipline and patience'
  ),
  a('workflow/trading-playbook', 'risk'),
];

export const ICT_ARTICLES: ArticleEntry[] = [
  a('ict/daily-bias', 'foundations', 'Daily Bias là gì', 'What is Daily Bias'),
  a('ict/premium-discount', 'foundations', 'Vùng Premium và Discount', 'Premium and Discount'),
  a('ict/liquidity', 'foundations', 'Thanh khoản trong ICT', 'Liquidity in ICT'),
  a(
    'ict/internal-external-liquidity',
    'foundations',
    'Thanh khoản trong và ngoài vùng giá',
    'Internal and external range liquidity'
  ),
  a('ict/fibonacci-levels', 'foundations', 'Cài mức Fibonacci theo ICT', 'ICT Fibonacci levels'),
  a(
    'ict/market-structure-shift',
    'structure',
    'Market Structure Shift (MSS)',
    'Market Structure Shift (MSS)'
  ),
  a('ict/three-driver-pattern', 'structure', 'Mẫu hình Three-Driver', 'The Three-Driver pattern'),
  a('ict/fair-value-gap', 'fvg', 'Fair Value Gap (FVG) là gì', 'What is a Fair Value Gap (FVG)'),
  a(
    'ict/fair-value-gap-strategy',
    'fvg',
    'Chiến lược giao dịch với FVG',
    'Fair Value Gap trading strategy'
  ),
  a(
    'ict/implied-fair-value-gap',
    'fvg',
    'Implied Fair Value Gap (IFVG)',
    'Implied Fair Value Gap (IFVG)'
  ),
  a('ict/order-block', 'orderblock', 'Order Block là gì', 'What is an Order Block'),
  a('ict/breaker-block', 'orderblock', 'Breaker Block', 'Breaker Block'),
  a('ict/rejection-block', 'orderblock', 'Rejection Block', 'Rejection Block'),
  a(
    'ict/order-block-and-fair-value-gap',
    'orderblock',
    'Kết hợp Order Block và FVG',
    'Combining Order Blocks and FVGs'
  ),
  a(
    'ict/kill-zones',
    'time',
    'Kill Zones: Á, London, New York',
    'Kill Zones: Asia, London, New York'
  ),
  a(
    'ict/asian-session-liquidity-sweep',
    'time',
    'Quét thanh khoản phiên Á',
    'Asian session liquidity sweep'
  ),
  a('ict/judas-swing', 'time', 'Judas Swing', 'Judas Swing'),
  a('ict/power-of-3', 'time', 'Power of 3 (PO3)', 'Power of 3 (PO3)'),
  a('ict/quarterly-theory', 'time', 'Quarterly Theory', 'Quarterly Theory'),
  a(
    'ict/quarterly-shifts-ipda',
    'time',
    'Quarterly Shifts và dữ liệu IPDA',
    'Quarterly Shifts and IPDA data ranges'
  ),
  a('ict/three-day-cycle', 'time', 'Chu kỳ ba ngày', 'The three-day cycle'),
  a('ict/two-candle-model', 'practice', 'Đọc thị trường với 2 nến', 'The two-candle model'),
  a('ict/30-minute-strategy', 'practice', 'Chiến lược khung 30 phút', 'A 30-minute strategy'),
  a(
    'ict/forex-trading-journal',
    'practice',
    'Nhật ký giao dịch forex theo ICT',
    'A forex trading journal with ICT'
  ),
];

/** Bài đã có file theo ngôn ngữ: slug -> tiêu đề. */
async function getPublished(lang: Lang): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  for (const entry of await getCollection('docs')) {
    const isEn = entry.id === 'en' || entry.id.startsWith('en/');
    if (isEn !== (lang === 'en')) continue;
    map.set(entry.id.replace(/^en\//, '').replace(/^guide\//, ''), entry.data.title);
  }
  return map;
}

/** Danh sách để hiển thị: bài đã xuất bản, thêm bài đang chờ khi ở chế độ xem thử. */
export async function listArticles(
  source: ArticleEntry[],
  lang: Lang,
  includePlanned = PREVIEW
): Promise<ListedArticle[]> {
  const published = await getPublished(lang);
  const prefix = lang === 'en' ? '/en' : '';
  return source.flatMap((entry) => {
    const title = published.get(entry.slug);
    const planned = entry[lang];
    if (!title && !(includePlanned && planned)) return [];
    return [
      {
        slug: entry.slug,
        group: entry.group,
        title: title ?? planned ?? '',
        href: `${prefix}/${entry.slug}/`,
        published: Boolean(title),
      },
    ];
  });
}

/** Mỗi chủ đề lấy bài đầu tiên đã xuất bản, dùng cho trang chủ. */
export async function featuredArticles(lang: Lang, count = 3): Promise<ListedArticle[]> {
  const seen = new Set<string>();
  const picked: ListedArticle[] = [];
  for (const item of await listArticles(ARTICLES, lang, false)) {
    if (seen.has(item.group)) continue;
    seen.add(item.group);
    picked.push(item);
  }
  return picked.slice(0, count);
}

/** Mục ICT chỉ hiện trên menu khi đã có ít nhất một bài (hoặc ở chế độ xem thử). */
export async function hasIct(lang: Lang): Promise<boolean> {
  return (await listArticles(ICT_ARTICLES, lang)).length > 0;
}
