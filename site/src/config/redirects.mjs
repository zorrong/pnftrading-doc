/**
 * Bài đã đổi đường dẫn: `địa chỉ cũ` -> `địa chỉ mới` (không có base, không có /en).
 * scripts/postbuild-site.mjs sinh trang chuyển hướng cho cả bản gốc, /guide/..., /en/... và /en/guide/...
 * Quy ước: mọi đường dẫn đều dùng tiếng Anh.
 */
export const SLUG_REDIRECTS = {
  '/indicators/wyckoff-wave-01-doc-thi-truong-bang-song/':
    '/indicators/wyckoff-wave-01-reading-waves/',
  '/indicators/wyckoff-wave-02-delta-mat-can-bang-va-can-luc/':
    '/indicators/wyckoff-wave-02-delta-imbalance-exhaustion/',
  '/indicators/wyckoff-wave-03-tin-hieu-stooges-va-pullback/':
    '/indicators/wyckoff-wave-03-stooges-and-pullback-signals/',
  '/indicators/wyckoff-wave-04-spring-upthrust-cb-va-san-tran/':
    '/indicators/wyckoff-wave-04-spring-upthrust-floors-ceilings/',
  '/indicators/wyckoff-wave-05-hai-cach-vao-lenh-va-bo-loc/':
    '/indicators/wyckoff-wave-05-two-entry-methods-and-filters/',
  '/indicators/wyckoff-wave-06-thuc-chien-vn-crypto-va-pnf/':
    '/indicators/wyckoff-wave-06-vietnam-stocks-crypto-and-pnf/',
};
