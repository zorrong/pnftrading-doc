import { hasIct, type Lang } from '../components/academy/articles';
import { getAcademyUi } from '../config/academy.mjs';
import { stripBase, withBase } from '../config/site.mjs';

export interface NavItem {
  label: string;
  href: string;
  current: boolean;
}

const ACADEMY =
  /^\/(?:pnf-academy|basics|patterns|trendlines|price-targets|supply-demand|workflow|glossary)\//;
const ARTICLES = /^\/(?:articles|price-action|risk-management)\//;
const ICT = /^\/ict\//;
const CHANGELOG = /^\/changelog\//;

/** Menu chính dùng chung cho đầu trang và menu điện thoại. */
export async function getNavItems(lang: Lang, pathname: string): Promise<NavItem[]> {
  const path = `${stripBase(pathname)
    .replace(/^\/en(?=\/|$)/, '')
    .replace(/\/+$/, '')}/`;
  const prefix = lang === 'en' ? '/en' : '';
  const isHome = path === '/';
  const isOther = [ACADEMY, ARTICLES, ICT, CHANGELOG].some((re) => re.test(path));
  const item = (key: string, href: string, current: boolean): NavItem => ({
    label: getAcademyUi(key, lang),
    href: withBase(href),
    current,
  });
  return [
    item('navGuide', `${prefix}/getting-started/introduction/`, !isHome && !isOther),
    item('navAcademy', `${prefix}/pnf-academy/`, ACADEMY.test(path)),
    item('navArticles', `${prefix}/articles/`, ARTICLES.test(path)),
    ...((await hasIct(lang)) ? [item('navIct', `${prefix}/ict/`, ICT.test(path))] : []),
    item('changelog', '/changelog/', CHANGELOG.test(path)),
  ];
}
