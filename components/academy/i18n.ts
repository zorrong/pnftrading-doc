/**
 * Helper bản địa hoá cho các sơ đồ Học viện (`.astro` trong thư mục này).
 *
 * Quy ước giống các override của Starlight (`PageTitle`, `Pagination`):
 * locale root là tiếng Việt, `en` là tiếng Anh — không nhân bản component,
 * chỉ hoán đổi chuỗi nhãn theo locale hiện tại.
 */
interface LocaleSource {
  locals?: { starlightRoute?: { locale?: string } };
  currentLocale?: string;
}

/** Trả về 'en' khi trang đang render bằng locale EN, ngược lại 'vi'. */
export function academyLang(astro: LocaleSource): 'vi' | 'en' {
  return astro.locals?.starlightRoute?.locale === 'en' || astro.currentLocale === 'en'
    ? 'en'
    : 'vi';
}

/** Thay placeholder `{key}` trong chuỗi nhãn, vd fill('{n} ô', { n: 8 }). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.split(`{${key}}`).join(String(value)),
    template
  );
}
