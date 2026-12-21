import { DOWNLOADS, VIDEOS } from './siteData';
import { foldText } from './turkishText';

/** Temiz URL'i olan sayfalar (<slug>/index.html). */
const PATH_ROUTES: Record<string, string> = {
  '/claude-widget-promptlari': 'claude-widget-promptlari',
  '/wef-2027': 'wef-2027',
};

/**
 * siteData'daki id ve anahtar kelimelerden türetilemeyen kısa linkler.
 * Küçük harfle ve Türkçe karaktersiz yazılır; büyük/küçük harf varyantı eklemek gerekmez.
 */
const EXTRA_ALIASES: Record<string, string> = {
  'wef-2027': 'wef-2027',
  tbb: 'tbb-rehber',
  'site-kurulum': 'site',
  '3-katman': 'site',
  skill: 'ig-yt-skill',
  'colibri/tablo': 'colibri-tablo',
  'colibri-tablo': 'colibri-tablo',
  'model/tablo': 'colibri-tablo',
  'colibri/kurulum': 'colibri-kurulum',
  'colibri-kurulum': 'colibri-kurulum',
  'model/kurulum': 'colibri-kurulum',
  hareket: '50-claude-animasyonu', // videodaki kod HARAKET; doğru yazımla da bulunsun
  wrapped: 'ai-wrapped',
  'ai-wrapped': 'ai-wrapped',
};

/** Sayfanın kısa linkleri; aramada da eşleşsin diye kullanılır. */
export function aliasesFor(id: string): string[] {
  return Object.keys(EXTRA_ALIASES).filter((alias) => EXTRA_ALIASES[alias] === id);
}

function toSlug(text: string): string {
  return foldText(text)
    .replace(/[^a-z0-9/]+/g, '-')
    .replace(/^[-/]+|[-/]+$/g, '');
}

/** Öncelik: elle yazılan kısa linkler, sayfa id'leri, sonra anahtar kelimeler. */
const ROUTES = (() => {
  const routes = new Map(Object.entries(EXTRA_ALIASES));
  const add = (alias: string, id: string) => {
    const slug = toSlug(alias);
    if (slug && !routes.has(slug)) routes.set(slug, id);
  };
  VIDEOS.forEach((v) => v.downloadId && add(v.downloadId, v.downloadId));
  DOWNLOADS.forEach((d) => add(d.id, d.id));
  DOWNLOADS.forEach((d) => d.keyword.split('·').forEach((keyword) => add(keyword, d.id)));
  return routes;
})();

function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** Adres çubuğundaki yolu veya #/ linkini sayfa id'sine çevirir; eşleşme yoksa null (ana sayfa). */
export function parseRoute(pathname: string, hash: string): string | null {
  const pathRoute = PATH_ROUTES[pathname.replace(/\/+$/, '').toLowerCase()];
  if (pathRoute) return pathRoute;
  if (!hash.startsWith('#/')) return null;
  const slug = toSlug(safeDecode(hash.slice(2))).replace(/^kaynak\//, '');
  return ROUTES.get(slug) ?? null;
}
