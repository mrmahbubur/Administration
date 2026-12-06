import { ARTICLES, CATEGORY_MAP, SERVICES } from '../data/siteContent';

export type AppRoute =
  | { type: 'home'; depth: 0; path: '/' }
  | { type: 'about'; depth: 1; path: '/about/' }
  | { type: 'contact'; depth: 1; path: '/contact/' }
  | { type: 'privacy'; depth: 1; path: '/privacy/' }
  | { type: 'terms'; depth: 1; path: '/terms/' }
  | { type: 'disclosure'; depth: 1; path: '/disclosure/' }
  | { type: 'guides'; depth: 1; path: '/guides/' }
  | { type: 'guide-template'; depth: 2; path: '/guides/template/' }
  | { type: 'services'; depth: 1; path: '/services/' }
  | { type: 'service'; depth: 2; path: string; id: string }
  | { type: 'category'; depth: 2; path: string; slug: string }
  | { type: 'article'; depth: 2; path: string; slug: string };

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';

  if (/\/guides\/template$/.test(clean)) {
    return { type: 'guide-template', depth: 2, path: '/guides/template/' };
  }
  if (/\/guides$/.test(clean)) {
    return { type: 'guides', depth: 1, path: '/guides/' };
  }
  if (/\/about$/.test(clean)) {
    return { type: 'about', depth: 1, path: '/about/' };
  }
  if (/\/contact$/.test(clean)) {
    return { type: 'contact', depth: 1, path: '/contact/' };
  }
  if (/\/privacy$/.test(clean)) {
    return { type: 'privacy', depth: 1, path: '/privacy/' };
  }
  if (/\/terms$/.test(clean)) {
    return { type: 'terms', depth: 1, path: '/terms/' };
  }
  if (/\/disclosure$/.test(clean)) {
    return { type: 'disclosure', depth: 1, path: '/disclosure/' };
  }
  if (/\/services$/.test(clean)) {
    return { type: 'services', depth: 1, path: '/services/' };
  }

  const serviceMatch = clean.match(/\/services\/([a-z0-9-]+)$/);
  if (serviceMatch && SERVICES.some((s) => s.id === serviceMatch[1])) {
    return {
      type: 'service',
      depth: 2,
      id: serviceMatch[1],
      path: `/services/${serviceMatch[1]}/`,
    };
  }

  const categoryMatch = clean.match(/\/categories\/([a-z0-9-]+)$/);
  if (categoryMatch && CATEGORY_MAP[categoryMatch[1]]) {
    return {
      type: 'category',
      depth: 2,
      slug: categoryMatch[1],
      path: `/categories/${categoryMatch[1]}/`,
    };
  }

  const articleMatch = clean.match(/\/articles\/([a-z0-9-]+)$/);
  if (articleMatch && ARTICLES.some((a) => a.slug === articleMatch[1])) {
    return {
      type: 'article',
      depth: 2,
      slug: articleMatch[1],
      path: `/articles/${articleMatch[1]}/`,
    };
  }

  return { type: 'home', depth: 0, path: '/' };
}

export function getDepthPrefix(depth: 0 | 1 | 2): string {
  if (depth === 0) return './';
  if (depth === 1) return '../';
  return '../../';
}

export function buildRelativeHref(currentDepth: 0 | 1 | 2, targetPath: string): string {
  const prefix = getDepthPrefix(currentDepth);
  const normalizedTarget = targetPath.replace(/^\/+/, '');
  if (!normalizedTarget) return prefix;
  return `${prefix}${normalizedTarget}`;
}
