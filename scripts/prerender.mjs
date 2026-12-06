import fs from 'node:fs/promises';
import path from 'node:path';
import {
  AFFILIATE_DISCLOSURE,
  ARTICLES,
  BLOG_METADATA,
  CATEGORIES,
  DEFAULT_SITE_URL,
  FAQS,
  GUIDE_TEMPLATE_DATA,
  HOME_SEO,
  PROFILE_DATA,
  PROJECTS,
  SERVICES,
  SITE_LAST_UPDATED_DISPLAY,
  SITE_LAST_UPDATED_ISO,
  VERIFIED_SOCIAL_PROFILES,
} from '../src/data/siteContent.ts';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const RAW_SITE_URL =
  process.env.VITE_SITE_URL || process.env.SITE_URL || DEFAULT_SITE_URL;
const SITE_URL = RAW_SITE_URL.replace(/\/+$/, '');
const SOCIAL_IMAGE_URL = `${SITE_URL}/og-cover.png`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function depthPrefix(depth) {
  if (depth === 0) return './';
  if (depth === 1) return '../';
  return '../../';
}

function relHref(depth, targetPath) {
  const clean = targetPath.replace(/^\/+/, '');
  return clean ? `${depthPrefix(depth)}${clean}` : depthPrefix(depth);
}

function trimTitle(title) {
  if (title.length <= 60) return title;
  return `${title.slice(0, 57).trimEnd()}...`;
}

function normalizeDescription(desc) {
  const clean = String(desc).replace(/\s+/g, ' ').trim();
  if (clean.length <= 160) return clean;
  return `${clean.slice(0, 157).trimEnd()}...`;
}

function formatMarkdownToHtml(content) {
  return content
    .trim()
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (trimmed === '---') return '<hr class="my-6 border-neutral-200" />';
      if (trimmed.startsWith('### ')) {
        return `<h2 class="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3">${escapeHtml(
          trimmed.slice(4)
        )}</h2>`;
      }
      if (trimmed.startsWith('#### ')) {
        return `<h3 class="text-lg font-semibold text-neutral-900 mt-6 mb-2">${escapeHtml(
          trimmed.slice(5)
        )}</h3>`;
      }
      if (trimmed.startsWith('- ')) {
        return `<li class="ml-5 list-disc text-neutral-700 my-1 leading-relaxed">${escapeHtml(
          trimmed.slice(2)
        )}</li>`;
      }
      if (/^\d+\.\s/.test(trimmed)) {
        return `<li class="ml-5 list-decimal text-neutral-700 my-1.5 leading-relaxed font-medium">${escapeHtml(
          trimmed.replace(/^\d+\.\s/, '')
        )}</li>`;
      }
      return `<p class="text-neutral-700 my-3 leading-relaxed">${escapeHtml(trimmed)}</p>`;
    })
    .filter(Boolean)
    .join('\n');
}

function renderStaticShell(depth, activePath, bodyHtml) {
  const home = relHref(depth, '/');
  const navLinks = [
    { label: 'Home', href: home, path: '/' },
    { label: 'Guides', href: relHref(depth, '/guides/'), path: '/guides/' },
    { label: 'About', href: relHref(depth, '/about/'), path: '/about/' },
    { label: 'Services', href: relHref(depth, '/services/'), path: '/services/' },
    { label: 'Contact', href: relHref(depth, '/contact/'), path: '/contact/' },
  ];

  return `
<div class="min-h-screen flex flex-col bg-neutral-50 text-neutral-900">
  <header class="sticky top-0 z-40 w-full bg-white/95 border-b border-neutral-200">
    <div class="bg-neutral-950 text-neutral-300 text-xs py-1.5 px-4 text-center border-b border-neutral-800">
      <div class="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <span class="hidden sm:inline text-neutral-400">Official <strong>M R S Multiverse</strong> portal</span>
        <span class="font-medium text-amber-300 mx-auto sm:mx-0">Remote IT Support · Virtual Assistance · Student Guides &amp; Web Management</span>
        <a href="${escapeHtml(BLOG_METADATA.charityUrl)}" target="_blank" rel="noopener noreferrer" class="hidden md:inline text-neutral-300 hover:text-white">M R S Charity Foundation</a>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <a href="${escapeHtml(home)}" class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-neutral-900 text-white font-extrabold text-base flex items-center justify-center">M</div>
        <div>
          <span class="font-bold text-lg tracking-tight text-neutral-900 block">MRS ADMIN</span>
          <span class="text-[11px] text-neutral-600 hidden sm:block">Online Business · Side Gigs · Tech Tricks</span>
        </div>
      </a>
      <nav aria-label="Primary Navigation" class="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium">
        ${navLinks
          .map(
            (n) =>
              `<a href="${escapeHtml(n.href)}" class="${
                n.path === activePath ? 'font-bold text-neutral-950 underline' : 'text-neutral-700 hover:text-neutral-950'
              }">${escapeHtml(n.label)}</a>`
          )
          .join('')}
      </nav>
    </div>
  </header>

  <main class="flex-1">
    ${bodyHtml}
  </main>

  <footer class="bg-neutral-950 text-neutral-300 text-xs border-t border-neutral-800 py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <strong class="text-white text-sm block">${escapeHtml(PROFILE_DATA.displayName)} (@${escapeHtml(PROFILE_DATA.username)})</strong>
          <p class="mt-2 text-neutral-300 leading-relaxed">Certified IT support, virtual assistance, and web management since ${escapeHtml(PROFILE_DATA.experienceSince)}.</p>
          <p class="mt-2 text-neutral-400">Email: ${escapeHtml(PROFILE_DATA.email)} · WhatsApp: ${escapeHtml(PROFILE_DATA.phoneFormatted)}</p>
        </div>
        <div>
          <strong class="text-white uppercase tracking-wider block mb-2">Categories (${CATEGORIES.length})</strong>
          <ul class="space-y-1.5">
            <li><a href="${escapeHtml(relHref(depth, '/guides/'))}">All Guides (${ARTICLES.length})</a></li>
            ${CATEGORIES.map(
              (cat) => `<li><a href="${escapeHtml(relHref(depth, `/categories/${cat.slug}/`))}">${escapeHtml(cat.name)}</a></li>`
            ).join('')}
          </ul>
        </div>
        <div>
          <strong class="text-white uppercase tracking-wider block mb-2">Verified Profiles</strong>
          <ul class="space-y-1.5">
            ${VERIFIED_SOCIAL_PROFILES.map(
              (p) => `<li><a href="${escapeHtml(p.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.label)}</a></li>`
            ).join('')}
          </ul>
        </div>
        <div>
          <strong class="text-white uppercase tracking-wider block mb-2">Trust &amp; Services</strong>
          <ul class="space-y-1.5">
            <li><a href="${escapeHtml(relHref(depth, '/services/'))}">Services Directory (${SERVICES.length})</a></li>
            <li><a href="${escapeHtml(relHref(depth, '/about/'))}">About M R S</a></li>
            <li><a href="${escapeHtml(relHref(depth, '/contact/'))}">Contact</a></li>
            <li><a href="${escapeHtml(relHref(depth, '/privacy/'))}">Privacy Policy</a></li>
            <li><a href="${escapeHtml(relHref(depth, '/terms/'))}">Terms of Service</a></li>
            <li><a href="${escapeHtml(relHref(depth, '/disclosure/'))}">Affiliate Disclosure</a></li>
          </ul>
        </div>
      </div>
      <div class="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-neutral-400">
        <span>&copy; 2026 ${escapeHtml(PROFILE_DATA.displayName)} — MRS ADMIN</span>
        <span>Updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)}</span>
      </div>
    </div>
  </footer>
</div>`.trim();
}

function renderBreadcrumbHtml(depth, items) {
  return `
<nav aria-label="Breadcrumb" class="mb-6 text-xs text-neutral-600">
  <ol class="flex flex-wrap items-center gap-1.5">
    <li><a href="${escapeHtml(relHref(depth, '/'))}" class="underline">Home</a></li>
    ${items
      .map(
        (it) =>
          `<li aria-hidden="true">/</li><li>${
            it.path
              ? `<a href="${escapeHtml(relHref(depth, it.path))}" class="underline">${escapeHtml(it.label)}</a>`
              : `<span class="font-semibold text-neutral-900">${escapeHtml(it.label)}</span>`
          }</li>`
      )
      .join('')}
  </ol>
</nav>`;
}

function buildPageConfig() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MRS ADMIN — M R S Multiverse',
    alternateName: 'MRS ADMIN',
    url: `${SITE_URL}/`,
    logo: SOCIAL_IMAGE_URL,
    email: PROFILE_DATA.email,
    telephone: PROFILE_DATA.phone,
    founder: {
      '@type': 'Person',
      name: PROFILE_DATA.displayName,
      alternateName: `@${PROFILE_DATA.username}`,
      url: PROFILE_DATA.gravatarUrl,
    },
    sameAs: VERIFIED_SOCIAL_PROFILES.map((p) => p.href),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MRS ADMIN — M R S Multiverse',
    url: `${SITE_URL}/`,
    inLanguage: 'en',
  };

  const pages = [];

  // 1. Homepage /
  pages.push({
    routePath: '/',
    filePath: path.join(DIST_DIR, 'index.html'),
    depth: 0,
    title: trimTitle(HOME_SEO.title),
    description: normalizeDescription(HOME_SEO.description),
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    lastmod: SITE_LAST_UPDATED_ISO,
    schemas: [organizationSchema, websiteSchema],
    bodyHtml: `
      <section class="bg-white border-b border-neutral-200 py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto space-y-6">
          <p class="text-xs font-semibold uppercase tracking-wider text-amber-700">M R S (@${escapeHtml(PROFILE_DATA.username)}) · Certified Systems Specialist · Active Since ${escapeHtml(PROFILE_DATA.experienceSince)}</p>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-neutral-950 tracking-tight">This is M R S multiverse</h1>
          <p class="text-base sm:text-lg text-neutral-700 max-w-3xl leading-relaxed">Explore ${ARTICLES.length} original guides across ${CATEGORIES.length} topic categories alongside ${SERVICES.length} direct remote services and ${PROJECTS.length} active or planned community initiatives.</p>
          <blockquote class="border-l-2 border-neutral-900 pl-4 italic text-neutral-700">“${escapeHtml(PROFILE_DATA.quote)}”</blockquote>
          <div class="flex flex-wrap gap-3 text-xs font-semibold">
            <a href="./guides/" class="px-4 py-2.5 rounded-lg bg-neutral-900 text-white">Explore All ${ARTICLES.length} Guides</a>
            <a href="./services/" class="px-4 py-2.5 rounded-lg border border-neutral-300 text-neutral-900">Compare ${SERVICES.length} Services</a>
            <a href="./about/" class="px-4 py-2.5 rounded-lg border border-neutral-300 text-neutral-900">About ${escapeHtml(PROFILE_DATA.displayName)}</a>
          </div>
        </div>
      </section>

      <section class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 class="text-2xl font-bold text-neutral-900">Topic Hubs (${CATEGORIES.length})</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${CATEGORIES.map(
            (cat) => `
            <a href="./categories/${cat.slug}/" class="p-5 rounded-xl border border-neutral-200 bg-white space-y-2">
              <h3 class="text-lg font-bold text-neutral-900">${escapeHtml(cat.name)}</h3>
              <p class="text-xs text-neutral-600">${escapeHtml(cat.tagline)}</p>
            </a>`
          ).join('')}
        </div>
      </section>

      <section class="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 class="text-2xl font-bold text-neutral-900">Curated Insights &amp; Portals (${ARTICLES.length} Guides)</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${ARTICLES.map(
            (art) => `
            <article class="p-5 rounded-xl border border-neutral-200 bg-white space-y-2">
              <div class="text-xs text-neutral-600"><a href="./categories/${art.categorySlug}/" class="font-semibold text-amber-700">${escapeHtml(art.category)}</a> · ${escapeHtml(art.publishedAt)} · ${escapeHtml(art.readTime)}</div>
              <h3 class="text-lg font-bold text-neutral-900"><a href="./articles/${art.slug}/">${escapeHtml(art.title)}</a></h3>
              <p class="text-xs text-neutral-700 leading-relaxed">${escapeHtml(art.excerpt)}</p>
            </article>`
          ).join('')}
        </div>
      </section>

      <section class="bg-white border-t border-neutral-200 py-10 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto space-y-6">
          <h2 class="text-2xl font-bold text-neutral-900">Remote IT, Virtual Assistance, CV &amp; Web Services (${SERVICES.length})</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${SERVICES.map(
              (svc) => `
              <div class="p-5 rounded-xl border border-neutral-200 space-y-2">
                <h3 class="text-lg font-bold text-neutral-900"><a href="./services/${svc.id}/">${escapeHtml(svc.title)}</a></h3>
                <p class="text-xs font-semibold text-amber-700">${escapeHtml(svc.tagline)}</p>
                <p class="text-xs text-neutral-700">${escapeHtml(svc.description)}</p>
              </div>`
            ).join('')}
          </div>
          <p class="text-xs text-neutral-600">${escapeHtml(AFFILIATE_DISCLOSURE.shortNotice)} <a href="./disclosure/" class="underline font-semibold">Read Affiliate Disclosure</a> · Last updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)}</p>
        </div>
      </section>
    `,
  });

  // 2. /about/
  pages.push({
    routePath: '/about/',
    filePath: path.join(DIST_DIR, 'about', 'index.html'),
    depth: 1,
    title: trimTitle(`About ${PROFILE_DATA.displayName} (@${PROFILE_DATA.username}) | MRS ADMIN`),
    description: normalizeDescription(
      `Learn about ${PROFILE_DATA.displayName}, 360-Hour Computer Systems certified specialist writing guides since ${PROFILE_DATA.experienceSince} and offering remote IT & web services.`
    ),
    ogType: 'profile',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    lastmod: SITE_LAST_UPDATED_ISO,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: PROFILE_DATA.aboutTitle,
        url: `${SITE_URL}/about/`,
        dateModified: SITE_LAST_UPDATED_ISO,
        mainEntity: {
          '@type': 'Person',
          name: PROFILE_DATA.displayName,
          alternateName: `@${PROFILE_DATA.username}`,
          email: PROFILE_DATA.email,
          telephone: PROFILE_DATA.phone,
          knowsLanguage: PROFILE_DATA.languages,
          sameAs: VERIFIED_SOCIAL_PROFILES.map((p) => p.href),
        },
      },
    ],
    bodyHtml: `
      <article class="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${renderBreadcrumbHtml(1, [{ label: 'About M R S' }])}
        <p class="text-xs font-semibold uppercase tracking-wider text-amber-700">Last updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)}</p>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">${escapeHtml(PROFILE_DATA.aboutTitle)}</h1>
        <p class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-neutral-800">
          MRS ADMIN (M R S Multiverse) is run independently by <strong>${escapeHtml(PROFILE_DATA.displayName)}</strong> (@${escapeHtml(PROFILE_DATA.username)}), certified in a 360-Hour Computer Systems Course and writing since ${escapeHtml(PROFILE_DATA.experienceSince)}.
        </p>
        ${PROFILE_DATA.aboutParagraphs.map((p) => `<p class="text-neutral-700 leading-relaxed">${escapeHtml(p)}</p>`).join('')}
        <h2 class="text-xl font-bold text-neutral-900">Verified Credentials</h2>
        <ul class="list-disc ml-5 space-y-1.5 text-neutral-700">
          ${PROFILE_DATA.credentials.map((c) => `<li><strong>${escapeHtml(c.label)}:</strong> ${escapeHtml(c.value)}</li>`).join('')}
        </ul>
      </article>
    `,
  });

  // 3. /contact/
  pages.push({
    routePath: '/contact/',
    filePath: path.join(DIST_DIR, 'contact', 'index.html'),
    depth: 1,
    title: trimTitle(`Contact ${PROFILE_DATA.displayName} | MRS ADMIN`),
    description: normalizeDescription(
      `Contact ${PROFILE_DATA.displayName} directly via email (${PROFILE_DATA.email}), WhatsApp (${PROFILE_DATA.phoneFormatted}), or Calendly for remote IT, VA, CV, or Blogger support.`
    ),
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    lastmod: SITE_LAST_UPDATED_ISO,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: `Contact ${PROFILE_DATA.displayName}`,
        url: `${SITE_URL}/contact/`,
        dateModified: SITE_LAST_UPDATED_ISO,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
    bodyHtml: `
      <article class="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${renderBreadcrumbHtml(1, [{ label: 'Contact' }])}
        <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">Contact ${escapeHtml(PROFILE_DATA.displayName)} (@${escapeHtml(PROFILE_DATA.username)})</h1>
        <p class="text-neutral-700 leading-relaxed">Direct Email: <a href="mailto:${escapeHtml(PROFILE_DATA.email)}" class="underline">${escapeHtml(PROFILE_DATA.email)}</a> · WhatsApp / Phone: ${escapeHtml(PROFILE_DATA.phoneFormatted)} · ${escapeHtml(PROFILE_DATA.timezone)} · Last updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)}</p>
        <h2 class="text-xl font-bold text-neutral-900">Frequently Asked Questions</h2>
        <div class="space-y-3">
          ${FAQS.map((f) => `<div class="p-4 rounded-xl border border-neutral-200 bg-white"><h3 class="font-bold text-neutral-900">${escapeHtml(f.q)}</h3><p class="text-xs sm:text-sm text-neutral-700 mt-1">${escapeHtml(f.a)}</p></div>`).join('')}
        </div>
      </article>
    `,
  });

  // 4-6. Trust pages: /privacy/, /terms/, /disclosure/
  const trustPages = [
    {
      slug: 'privacy',
      title: 'Privacy Policy | MRS ADMIN',
      heading: 'Privacy Policy',
      desc: 'Read how MRS ADMIN handles optional Google Sign-In, Firestore reviews and inquiries, local bookmarks, and external affiliate or profile links.',
      summary:
        'MRS ADMIN collects only the minimum data needed to authenticate optional reviews, comments, and direct inquiries. Local preferences remain in your browser.',
    },
    {
      slug: 'terms',
      title: 'Terms of Service | MRS ADMIN',
      heading: 'Terms of Service',
      desc: 'Review the MRS ADMIN terms covering educational guides, zero-capital student roadmaps, and direct remote service agreements with M R S.',
      summary:
        'Educational guides focus on zero-upfront-cost skills; direct remote services are scoped individually via WhatsApp, email, or Calendly.',
    },
    {
      slug: 'disclosure',
      title: AFFILIATE_DISCLOSURE.seoTitle,
      heading: AFFILIATE_DISCLOSURE.pageTitle,
      desc: AFFILIATE_DISCLOSURE.seoDescription,
      summary: AFFILIATE_DISCLOSURE.shortNotice,
    },
  ];

  for (const tp of trustPages) {
    pages.push({
      routePath: `/${tp.slug}/`,
      filePath: path.join(DIST_DIR, tp.slug, 'index.html'),
      depth: 1,
      title: trimTitle(tp.title),
      description: normalizeDescription(tp.desc),
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      lastmod: SITE_LAST_UPDATED_ISO,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: tp.heading, item: `${SITE_URL}/${tp.slug}/` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: tp.heading,
          url: `${SITE_URL}/${tp.slug}/`,
          dateModified: SITE_LAST_UPDATED_ISO,
        },
      ],
      bodyHtml: `
        <article class="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          ${renderBreadcrumbHtml(1, [{ label: tp.heading }])}
          <p class="text-xs font-semibold uppercase tracking-wider text-amber-700">Trust &amp; Policy · Last updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)}</p>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">${escapeHtml(tp.heading)}</h1>
          <p class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-neutral-800">${escapeHtml(tp.summary)}</p>
          <p class="text-sm text-neutral-700">Questions? Contact ${escapeHtml(PROFILE_DATA.displayName)} at <a href="mailto:${escapeHtml(PROFILE_DATA.email)}" class="underline">${escapeHtml(PROFILE_DATA.email)}</a>.</p>
        </article>
      `,
    });
  }

  // 7. /guides/
  pages.push({
    routePath: '/guides/',
    filePath: path.join(DIST_DIR, 'guides', 'index.html'),
    depth: 1,
    title: trimTitle(`Guides & Resource Library (${ARTICLES.length} Guides) | MRS ADMIN`),
    description: normalizeDescription(
      `Browse all ${ARTICLES.length} original guides across ${CATEGORIES.length} categories covering business workflows, student earning, Blogger SEO, and future tech.`
    ),
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    lastmod: SITE_LAST_UPDATED_ISO,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'MRS ADMIN Guides & Resource Directory',
        url: `${SITE_URL}/guides/`,
        dateModified: SITE_LAST_UPDATED_ISO,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: ARTICLES.length,
          itemListElement: ARTICLES.map((a, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_URL}/articles/${a.slug}/`,
            name: a.title,
          })),
        },
      },
    ],
    bodyHtml: `
      <div class="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        ${renderBreadcrumbHtml(1, [{ label: 'Guides & Resources' }])}
        <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">Guides &amp; Resource Directory (${ARTICLES.length} Guides Across ${CATEGORIES.length} Categories)</h1>
        <p class="text-neutral-700">Last updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)} · <a href="./template/" class="underline font-semibold">Open Reusable Guide Template</a></p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${ARTICLES.map(
            (art) => `
            <a href="../articles/${art.slug}/" class="p-5 rounded-xl border border-neutral-200 bg-white space-y-2 block">
              <div class="text-xs font-semibold text-amber-700">${escapeHtml(art.category)} · ${escapeHtml(art.readTime)}</div>
              <h2 class="text-lg font-bold text-neutral-900">${escapeHtml(art.title)}</h2>
              <p class="text-xs text-neutral-700">${escapeHtml(art.excerpt)}</p>
            </a>`
          ).join('')}
        </div>
      </div>
    `,
  });

  // 8. /guides/template/
  pages.push({
    routePath: '/guides/template/',
    filePath: path.join(DIST_DIR, 'guides', 'template', 'index.html'),
    depth: 2,
    title: trimTitle('Reusable Guide Template | MRS ADMIN'),
    description: normalizeDescription(
      'Reusable tutorial structure on MRS ADMIN featuring summary boxes, step-by-step lists, comparison tables, photo slots, and author experience blocks.'
    ),
    ogType: 'article',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    lastmod: GUIDE_TEMPLATE_DATA.updatedIso,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides/` },
          { '@type': 'ListItem', position: 3, name: 'Template', item: `${SITE_URL}/guides/template/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: GUIDE_TEMPLATE_DATA.title,
        description: GUIDE_TEMPLATE_DATA.directAnswer,
        datePublished: GUIDE_TEMPLATE_DATA.publishedIso,
        dateModified: GUIDE_TEMPLATE_DATA.updatedIso,
        author: { '@type': 'Person', name: GUIDE_TEMPLATE_DATA.authorName },
        mainEntityOfPage: `${SITE_URL}/guides/template/`,
      },
    ],
    bodyHtml: `
      <article class="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${renderBreadcrumbHtml(2, [{ label: 'Guides', path: '/guides/' }, { label: 'Reusable Guide Template' }])}
        <p class="text-xs font-semibold uppercase tracking-wider text-amber-700">Author: ${escapeHtml(GUIDE_TEMPLATE_DATA.authorName)} · Published: ${escapeHtml(GUIDE_TEMPLATE_DATA.publishedIso)} · Updated: ${escapeHtml(GUIDE_TEMPLATE_DATA.updatedIso)}</p>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">${escapeHtml(GUIDE_TEMPLATE_DATA.title)}</h1>
        <p class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-neutral-800">${escapeHtml(GUIDE_TEMPLATE_DATA.directAnswer)}</p>
        <p class="p-4 rounded-xl border border-dashed border-neutral-300 text-xs">${escapeHtml(GUIDE_TEMPLATE_DATA.photoPlaceholder)}</p>
        <h2 class="text-xl font-bold text-neutral-900">Step-by-Step Section</h2>
        <ol class="list-decimal ml-5 space-y-2 text-neutral-700">
          ${GUIDE_TEMPLATE_DATA.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
        <p class="p-4 rounded-xl border border-dashed border-amber-400 text-xs">${escapeHtml(GUIDE_TEMPLATE_DATA.experiencePlaceholder)}</p>
      </article>
    `,
  });

  // 9. /services/
  pages.push({
    routePath: '/services/',
    filePath: path.join(DIST_DIR, 'services', 'index.html'),
    depth: 1,
    title: trimTitle(`Direct IT, VA, CV & Blogspot Services (${SERVICES.length}) | MRS ADMIN`),
    description: normalizeDescription(
      `Compare ${SERVICES.length} remote services from M R S: remote IT support, virtual assistance, ATS CV design, and Blogger & WordPress management.`
    ),
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    lastmod: SITE_LAST_UPDATED_ISO,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'MRS ADMIN Direct Services Directory',
        url: `${SITE_URL}/services/`,
        dateModified: SITE_LAST_UPDATED_ISO,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: SERVICES.length,
          itemListElement: SERVICES.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `${SITE_URL}/services/${s.id}/`,
            name: s.title,
          })),
        },
      },
    ],
    bodyHtml: `
      <div class="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        ${renderBreadcrumbHtml(1, [{ label: 'Services' }])}
        <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">Remote IT, Virtual Assistance, CV &amp; Blogspot Services</h1>
        <p class="text-neutral-700">${SERVICES.length} direct remote services delivered by ${escapeHtml(PROFILE_DATA.displayName)} · Last updated: ${escapeHtml(SITE_LAST_UPDATED_DISPLAY)}</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${SERVICES.map(
            (svc) => `
            <section class="p-5 rounded-xl border border-neutral-200 bg-white space-y-2">
              <h2 class="text-xl font-bold text-neutral-900"><a href="./${svc.id}/">${escapeHtml(svc.title)}</a></h2>
              <p class="text-xs font-semibold text-amber-700">${escapeHtml(svc.tagline)}</p>
              <p class="text-sm text-neutral-700">${escapeHtml(svc.description)}</p>
            </section>`
          ).join('')}
        </div>
      </div>
    `,
  });

  // 10. Individual Service pages (/services/<id>/)
  for (const svc of SERVICES) {
    pages.push({
      routePath: `/services/${svc.id}/`,
      filePath: path.join(DIST_DIR, 'services', svc.id, 'index.html'),
      depth: 2,
      title: trimTitle(svc.seoTitle),
      description: normalizeDescription(svc.seoDescription),
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      lastmod: svc.updatedIso,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
            { '@type': 'ListItem', position: 3, name: svc.title, item: `${SITE_URL}/services/${svc.id}/` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: svc.title,
          description: svc.description,
          url: `${SITE_URL}/services/${svc.id}/`,
          provider: {
            '@type': 'Person',
            name: PROFILE_DATA.displayName,
            url: `${SITE_URL}/about/`,
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: svc.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
      bodyHtml: `
        <article class="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          ${renderBreadcrumbHtml(2, [{ label: 'Services', path: '/services/' }, { label: svc.title }])}
          <p class="text-xs font-semibold uppercase tracking-wider text-amber-700">Direct Service · Last updated: ${escapeHtml(svc.updatedIso)}</p>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">${escapeHtml(svc.title)}</h1>
          <p class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-neutral-800">${escapeHtml(svc.directAnswer)}</p>
          <h2 class="text-xl font-bold text-neutral-900">Included Deliverables</h2>
          <ul class="list-disc ml-5 space-y-1.5 text-neutral-700">
            ${svc.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
          <h2 class="text-xl font-bold text-neutral-900">Service FAQ</h2>
          <div class="space-y-3">
            ${svc.faqs.map((f) => `<div class="p-4 rounded-xl border border-neutral-200 bg-white"><h3 class="font-bold text-neutral-900">${escapeHtml(f.q)}</h3><p class="text-xs sm:text-sm text-neutral-700 mt-1">${escapeHtml(f.a)}</p></div>`).join('')}
          </div>
        </article>
      `,
    });
  }

  // 11. Category Hub pages (/categories/<slug>/)
  for (const cat of CATEGORIES) {
    const catArticles = ARTICLES.filter((a) => a.categorySlug === cat.slug);
    pages.push({
      routePath: `/categories/${cat.slug}/`,
      filePath: path.join(DIST_DIR, 'categories', cat.slug, 'index.html'),
      depth: 2,
      title: trimTitle(cat.seoTitle),
      description: normalizeDescription(cat.seoDescription),
      ogType: 'website',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      lastmod: cat.updatedAt,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides/` },
            { '@type': 'ListItem', position: 3, name: cat.name, item: `${SITE_URL}/categories/${cat.slug}/` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: cat.name,
          description: cat.seoDescription,
          url: `${SITE_URL}/categories/${cat.slug}/`,
          dateModified: cat.updatedAt,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: catArticles.length,
            itemListElement: catArticles.map((a, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${SITE_URL}/articles/${a.slug}/`,
              name: a.title,
            })),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: cat.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
      bodyHtml: `
        <article class="py-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          ${renderBreadcrumbHtml(2, [{ label: 'Guides', path: '/guides/' }, { label: cat.name }])}
          <p class="text-xs font-semibold uppercase tracking-wider text-amber-700">Category · ${catArticles.length} Guides · Last updated: ${escapeHtml(cat.updatedAt)}</p>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900">${escapeHtml(cat.name)}</h1>
          <p class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-neutral-800">${escapeHtml(cat.directAnswer)}</p>
          <h2 class="text-xl font-bold text-neutral-900">Comparison Overview</h2>
          <div class="overflow-x-auto border border-neutral-200 rounded-xl bg-white">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-neutral-100"><tr><th class="p-3">Option</th><th class="p-3">Best For</th><th class="p-3">Requirement</th><th class="p-3">Consideration</th></tr></thead>
              <tbody>
                ${cat.comparisonRows
                  .map(
                    (row) =>
                      `<tr class="border-t border-neutral-200"><td class="p-3 font-semibold">${escapeHtml(row.option)}</td><td class="p-3">${escapeHtml(row.bestFor)}</td><td class="p-3">${escapeHtml(row.costOrRequirement)}</td><td class="p-3">${escapeHtml(row.keyConsideration)}</td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          <h2 class="text-xl font-bold text-neutral-900">Guides in ${escapeHtml(cat.name)} (${catArticles.length})</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${catArticles
              .map(
                (a) =>
                  `<a href="../../articles/${a.slug}/" class="p-5 rounded-xl border border-neutral-200 bg-white space-y-1.5 block"><h3 class="text-lg font-bold text-neutral-900">${escapeHtml(a.title)}</h3><p class="text-xs text-neutral-700">${escapeHtml(a.excerpt)}</p></a>`
              )
              .join('')}
          </div>
        </article>
      `,
    });
  }

  // 12. Article Guide pages (/articles/<slug>/)
  for (const art of ARTICLES) {
    const schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: art.category, item: `${SITE_URL}/categories/${art.categorySlug}/` },
          { '@type': 'ListItem', position: 3, name: art.title, item: `${SITE_URL}/articles/${art.slug}/` },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: art.title,
        description: normalizeDescription(art.seoDescription),
        datePublished: art.publishedIso,
        dateModified: art.updatedIso,
        author: {
          '@type': 'Person',
          name: art.author.name,
          url: `${SITE_URL}/about/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'MRS ADMIN — M R S Multiverse',
          logo: { '@type': 'ImageObject', url: SOCIAL_IMAGE_URL },
        },
        image: SOCIAL_IMAGE_URL,
        mainEntityOfPage: `${SITE_URL}/articles/${art.slug}/`,
      },
    ];

    if (art.faqs && art.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: art.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }

    pages.push({
      routePath: `/articles/${art.slug}/`,
      filePath: path.join(DIST_DIR, 'articles', art.slug, 'index.html'),
      depth: 2,
      title: trimTitle(art.seoTitle),
      description: normalizeDescription(art.seoDescription),
      ogType: 'article',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      lastmod: art.updatedIso,
      schemas,
      bodyHtml: `
        <article class="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          ${renderBreadcrumbHtml(2, [{ label: art.category, path: `/categories/${art.categorySlug}/` }, { label: art.title }])}
          <div class="text-xs font-medium text-neutral-600">
            <a href="../../categories/${art.categorySlug}/" class="font-semibold text-amber-700">${escapeHtml(art.category)}</a> · Published: ${escapeHtml(art.publishedIso)} · Updated: ${escapeHtml(art.updatedIso)} · ${escapeHtml(art.readTime)}
          </div>
          <h1 class="text-3xl sm:text-4xl font-extrabold text-neutral-900 leading-tight">${escapeHtml(art.title)}</h1>
          <p class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-neutral-800"><strong>Summary:</strong> ${escapeHtml(art.directAnswer)}</p>
          <div class="text-xs text-neutral-600">By <strong>${escapeHtml(art.author.name)}</strong> (${escapeHtml(art.author.role)}) · Best for: ${escapeHtml(art.whoItIsFor)}</div>
          <div>${formatMarkdownToHtml(art.content)}</div>
          ${
            art.faqs && art.faqs.length > 0
              ? `<section class="space-y-3 pt-4"><h2 class="text-xl font-bold text-neutral-900">Frequently Asked Questions</h2>${art.faqs
                  .map(
                    (f) =>
                      `<div class="p-4 rounded-xl border border-neutral-200 bg-white"><h3 class="font-bold text-neutral-900">${escapeHtml(f.q)}</h3><p class="text-xs sm:text-sm text-neutral-700 mt-1">${escapeHtml(f.a)}</p></div>`
                  )
                  .join('')}</section>`
              : ''
          }
        </article>
      `,
    });
  }

  return pages;
}

function buildHtmlFromTemplate(templateHtml, page) {
  const canonicalUrl = page.routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.routePath}`;
  const prefix = depthPrefix(page.depth);

  // Strip build-unrelated root-branch fallback notice in built output
  let html = templateHtml.replace(/\s*<script[^>]*deploy-notice\.js[^>]*><\/script>\s*/gi, '\n');

  // Rewrite built asset paths according to directory depth so nested pages work on any base path
  html = html.replace(/(href|src)="\.\/assets\//g, `$1="${prefix}assets/`);

  // Replace head metadata
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtml(page.robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeHtml(page.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(SOCIAL_IMAGE_URL)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(SOCIAL_IMAGE_URL)}" />`
  );

  // Inject route JSON-LD scripts cleanly before </head>
  const jsonLdScripts = page.schemas
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n    ');
  if (jsonLdScripts) {
    html = html.replace('</head>', `    ${jsonLdScripts}\n  </head>`);
  }

  // Inject pre-rendered HTML inside #root
  const shellHtml = renderStaticShell(page.depth, page.routePath, page.bodyHtml);
  html = html.replace('<div id="root"></div>', `<div id="root">${shellHtml}</div>`);

  return html;
}

function validateBuiltPage(html, page) {
  if (!html.includes('<div id="root">') || html.includes('<div id="root"></div>')) {
    throw new Error(`Pre-render check failed (${page.routePath}): #root is empty.`);
  }
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  if (h1Matches.length !== 1) {
    throw new Error(`Pre-render check failed (${page.routePath}): expected 1 <h1>, found ${h1Matches.length}.`);
  }
  if (page.title.length > 60) {
    throw new Error(`Pre-render check failed (${page.routePath}): <title> exceeds 60 chars (${page.title.length}).`);
  }
  if (page.description.length < 70 || page.description.length > 160) {
    throw new Error(
      `Pre-render check failed (${page.routePath}): meta description length ${page.description.length} outside 70-160.`
    );
  }
  if (!html.includes('rel="canonical"')) {
    throw new Error(`Pre-render check failed (${page.routePath}): missing canonical link.`);
  }
  if (!html.includes(`content="${SOCIAL_IMAGE_URL}"`)) {
    throw new Error(`Pre-render check failed (${page.routePath}): missing absolute og/twitter image URL.`);
  }
  if (/AggregateRating/i.test(html)) {
    throw new Error(`Pre-render check failed (${page.routePath}): unexpected AggregateRating JSON-LD detected.`);
  }
  for (const s of page.schemas) {
    JSON.parse(JSON.stringify(s));
  }
}

function generateSitemapXml(pages) {
  const entries = pages
    .map((page) => {
      const loc = page.routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.routePath}`;
      return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${page.lastmod}</lastmod>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function generateRobotsTxt() {
  return [
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildNotFoundHtml(templateHtml) {
  let html = templateHtml.replace(/\s*<script[^>]*deploy-notice\.js[^>]*><\/script>\s*/gi, '\n');
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | MRS ADMIN</title>');
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    '<meta name="description" content="The requested page on MRS ADMIN could not be found. Browse our guides, category hubs, services, or contact page." />'
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, follow" />'
  );
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>\s*/i, '\n');
  // 404 can be served at any path depth; strip relative Vite asset script so it never errors at nested unknown paths
  html = html.replace(/\s*<script[^>]*type="module"[^>]*><\/script>\s*/gi, '\n');
  html = html.replace(/href="\.\/assets\//g, `href="${SITE_URL}/assets/`);

  const notFoundBody = `
    <div class="min-h-screen flex items-center justify-center bg-neutral-50 text-neutral-900 p-6">
      <main class="max-w-lg w-full p-8 rounded-2xl bg-white border border-neutral-200 space-y-5 text-center">
        <p class="text-xs font-bold uppercase tracking-wider text-amber-700">404 · Page Not Found</p>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-neutral-900">We could not find that page</h1>
        <p class="text-sm text-neutral-600">Visit our main directory pages below to find business guides, student earning resources, or remote IT &amp; web services.</p>
        <div class="flex flex-wrap justify-center gap-3 text-xs font-semibold">
          <a href="${escapeHtml(SITE_URL)}/" class="px-4 py-2 rounded-lg bg-neutral-900 text-white">MRS ADMIN Home</a>
          <a href="${escapeHtml(SITE_URL)}/guides/" class="px-4 py-2 rounded-lg border border-neutral-300 text-neutral-900">All Guides</a>
          <a href="${escapeHtml(SITE_URL)}/services/" class="px-4 py-2 rounded-lg border border-neutral-300 text-neutral-900">Services</a>
          <a href="${escapeHtml(SITE_URL)}/contact/" class="px-4 py-2 rounded-lg border border-neutral-300 text-neutral-900">Contact</a>
        </div>
      </main>
    </div>
  `.trim();

  html = html.replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);
  return html;
}

async function main() {
  const distIndexPath = path.join(DIST_DIR, 'index.html');
  const templateHtml = await fs.readFile(distIndexPath, 'utf8');
  const pages = buildPageConfig();

  for (const page of pages) {
    const rendered = buildHtmlFromTemplate(templateHtml, page);
    validateBuiltPage(rendered, page);
    await fs.mkdir(path.dirname(page.filePath), { recursive: true });
    await fs.writeFile(page.filePath, rendered, 'utf8');
  }

  const notFoundHtml = buildNotFoundHtml(templateHtml);
  await fs.writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  const sitemapXml = generateSitemapXml(pages);
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = generateRobotsTxt();
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `[prerender] Built ${pages.length} static routes + 404.html, sitemap.xml (${pages.length} URLs), and robots.txt for ${SITE_URL}`
  );
}

main().catch((err) => {
  console.error('[prerender] Build failed:', err);
  process.exit(1);
});
