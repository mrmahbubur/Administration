import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  HeartHandshake,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AFFILIATE_DISCLOSURE,
  ARTICLES,
  CATEGORIES,
  CATEGORY_MAP,
  GUIDE_TEMPLATE_DATA,
  PROFILE_DATA,
  PROJECTS,
  SERVICES,
  SITE_LAST_UPDATED_DISPLAY,
  SITE_LAST_UPDATED_ISO,
  VERIFIED_SOCIAL_PROFILES,
} from '../data/siteContent';
import { Article, Service } from '../types';
import { AppRoute, buildRelativeHref } from '../utils/routes';
import { ArticleInlinePartnerBanner } from './PartnerAdShowcase';
import { ContactSection } from './ContactSection';

interface StaticRouteViewProps {
  route: AppRoute;
  savedIds: string[];
  onToggleSave: (articleId: string) => void;
  onOpenOrder: (service: Service) => void;
  onOpenCalendly: () => void;
}

const BreadcrumbNav: React.FC<{
  depth: 0 | 1 | 2;
  items: { label: string; path?: string }[];
}> = ({ depth, items }) => (
  <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500 dark:text-neutral-400">
    <ol className="flex flex-wrap items-center gap-1.5">
      <li>
        <a
          href={buildRelativeHref(depth, '/')}
          className="hover:text-neutral-900 dark:hover:text-white underline underline-offset-2"
        >
          Home
        </a>
      </li>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <li aria-hidden="true">/</li>
          <li>
            {item.path ? (
              <a
                href={buildRelativeHref(depth, item.path)}
                className="hover:text-neutral-900 dark:hover:text-white underline underline-offset-2"
              >
                {item.label}
              </a>
            ) : (
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">{item.label}</span>
            )}
          </li>
        </React.Fragment>
      ))}
    </ol>
  </nav>
);

const renderFormattedMarkdown = (content: string) => {
  const lines = content.trim().split('\n');
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="h-3" />;
    if (trimmed === '---') return <hr key={idx} className="my-6 border-neutral-200 dark:border-neutral-800" />;
    if (trimmed.startsWith('### ')) {
      return (
        <h2 key={idx} className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mt-8 mb-3 tracking-tight">
          {trimmed.replace('### ', '')}
        </h2>
      );
    }
    if (trimmed.startsWith('#### ')) {
      return (
        <h3 key={idx} className="text-lg font-semibold text-neutral-900 dark:text-white mt-6 mb-2">
          {trimmed.replace('#### ', '')}
        </h3>
      );
    }
    if (trimmed.startsWith('- ')) {
      return (
        <li key={idx} className="ml-5 list-disc text-neutral-700 dark:text-neutral-300 my-1 leading-relaxed">
          {trimmed.replace('- ', '')}
        </li>
      );
    }
    if (/^\d+\.\s/.test(trimmed)) {
      return (
        <li key={idx} className="ml-5 list-decimal text-neutral-700 dark:text-neutral-300 my-1.5 leading-relaxed font-medium">
          {trimmed.replace(/^\d+\.\s/, '')}
        </li>
      );
    }
    return (
      <p key={idx} className="text-neutral-700 dark:text-neutral-300 my-3 leading-relaxed">
        {trimmed}
      </p>
    );
  });
};

export const StaticRouteView: React.FC<StaticRouteViewProps> = ({
  route,
  savedIds,
  onToggleSave,
  onOpenOrder,
  onOpenCalendly,
}) => {
  const { depth } = route;

  if (route.type === 'about') {
    return (
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BreadcrumbNav depth={depth} items={[{ label: 'About M R S' }]} />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <span>Owner &amp; Operator Profile</span>
            <span aria-hidden="true">·</span>
            <span>Last updated: {SITE_LAST_UPDATED_DISPLAY}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {PROFILE_DATA.aboutTitle}
          </h1>
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
            <strong>Quick Summary:</strong> MRS ADMIN (M R S Multiverse) is run independently by <strong>{PROFILE_DATA.displayName}</strong> (@{PROFILE_DATA.username}), backed by a 360-Hour Computer Systems Course and active technical writing since {PROFILE_DATA.experienceSince}. The portal publishes {ARTICLES.length} core guides across {CATEGORIES.length} categories alongside {SERVICES.length} direct remote services and supports {PROJECTS.length} community &amp; planned projects.
          </div>
        </header>

        <section className="space-y-4 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-serif-content">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white font-sans">
            Why MRS ADMIN Exists &amp; What Makes It Different
          </h2>
          {PROFILE_DATA.aboutParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Verified Credentials &amp; Operating Standards</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROFILE_DATA.credentials.map((cred, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">{cred.label}</div>
                <div className="text-sm font-bold text-neutral-900 dark:text-white mt-1">{cred.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="p-5 rounded-xl border border-dashed border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-1.5">
          <div className="font-bold text-amber-800 dark:text-amber-300">Author First-Hand Experience Slot</div>
          <p>[ADD YOUR OWN EXPERIENCE HERE: Add specific examples of PC troubleshooting, Blogger setups, or client milestones you personally handled.]</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Verified Official Profiles</h2>
          <div className="flex flex-wrap gap-2.5">
            {VERIFIED_SOCIAL_PROFILES.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:border-neutral-400"
              >
                <span>{profile.label}</span>
                <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            ))}
          </div>
        </section>

        <div className="pt-4 flex flex-wrap gap-3">
          <a
            href={buildRelativeHref(depth, '/contact/')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold"
          >
            <span>Contact {PROFILE_DATA.displayName} Directly</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={buildRelativeHref(depth, '/services/')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold"
          >
            <span>Compare All {SERVICES.length} Services</span>
          </a>
        </div>
      </article>
    );
  }

  if (route.type === 'contact') {
    return (
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <BreadcrumbNav depth={depth} items={[{ label: 'Contact' }]} />
          <header className="max-w-3xl mb-6 space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Contact {PROFILE_DATA.displayName} (@{PROFILE_DATA.username})
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Reach {PROFILE_DATA.displayName} directly at{' '}
              <a href={`mailto:${PROFILE_DATA.email}`} className="font-semibold underline text-amber-700 dark:text-amber-400">
                {PROFILE_DATA.email}
              </a>
              , via WhatsApp at <strong>{PROFILE_DATA.phoneFormatted}</strong>, or book a session on Calendly ({PROFILE_DATA.timezone}). Last updated: {SITE_LAST_UPDATED_DISPLAY}.
            </p>
          </header>
        </div>
        <ContactSection />
      </div>
    );
  }

  if (route.type === 'privacy' || route.type === 'terms' || route.type === 'disclosure') {
    return (
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BreadcrumbNav
          depth={depth}
          items={[
            {
              label:
                route.type === 'privacy'
                  ? 'Privacy Policy'
                  : route.type === 'terms'
                    ? 'Terms of Service'
                    : 'Affiliate & Advertising Disclosure',
            },
          ]}
        />

        <header className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Lock className="w-4 h-4" />
            <span>Trust &amp; Policy · Last updated: {SITE_LAST_UPDATED_DISPLAY}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {route.type === 'privacy'
              ? 'Privacy Policy'
              : route.type === 'terms'
                ? 'Terms of Service'
                : AFFILIATE_DISCLOSURE.pageTitle}
          </h1>
        </header>

        {route.type === 'privacy' && (
          <div className="space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <p className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm">
              MRS ADMIN collects only the minimum data needed to authenticate reviews, comments, and direct inquiries. We never sell personal data or collect payment card numbers on this website.
            </p>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">1. Information Collected &amp; Purpose</h2>
              <ul className="list-disc ml-5 space-y-1.5">
                <li><strong>Google Sign-In:</strong> Used via Firebase Authentication only when you choose to publish a verified review, post an article comment, or save an inquiry online.</li>
                <li><strong>Cloud Firestore Submissions:</strong> Published reviews and comments show your display name and message publicly. Private inquiries and emails are restricted so only you and the site owner ({PROFILE_DATA.displayName}) can read them.</li>
                <li><strong>Local Browser Storage:</strong> Dark/light mode (`mrs_theme`) and saved bookmarks (`mrs_saved_articles`) remain strictly on your own device.</li>
              </ul>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">2. Third-Party Links &amp; Partner Promotions</h2>
              <p>
                Partner banners (Alibaba WW and AliExpress WW) and external profile links (WhatsApp, Calendly, Gravatar, LinkedIn, X, Bluesky, WordPress, Blogger) are governed by those external platforms’ own privacy policies.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">3. Data Deletion Requests</h2>
              <p>
                Signed-in users can edit or delete their own reviews and comments directly. To request deletion of a saved inquiry or ask privacy questions, email{' '}
                <a href={`mailto:${PROFILE_DATA.email}`} className="font-semibold text-amber-700 dark:text-amber-400 underline">
                  {PROFILE_DATA.email}
                </a>
                .
              </p>
            </section>
          </div>
        )}

        {route.type === 'terms' && (
          <div className="space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">1. Portal Scope</h2>
              <p>
                MRS ADMIN (M R S Multiverse) shares educational articles, student skill-planning guides, and information on direct remote services including IT support, virtual assistance, CV design, and Blogger/WordPress management.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">2. Direct Service Agreements</h2>
              <p>
                Sending an inquiry form does not trigger automated billing or form a binding contract. Project scope, pricing, timelines, and deliverables are agreed directly with {PROFILE_DATA.displayName} via WhatsApp ({PROFILE_DATA.phoneFormatted}), Email ({PROFILE_DATA.email}), or Calendly.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">3. Educational Content Disclaimer</h2>
              <p>
                Student earning guides focus on zero-upfront-cost skills. Actual outcomes depend on individual effort, workmanship, and market demand. Never pay third parties upfront deposits to obtain online work.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">4. Community Rules</h2>
              <p>
                Visitors agree not to submit spam, misleading links, abusive text, or attempts to bypass authentication rules when using reviews, comments, or contact forms.
              </p>
            </section>
          </div>
        )}

        {route.type === 'disclosure' && (
          <div className="space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm">
              {AFFILIATE_DISCLOSURE.shortNotice}
            </div>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">How Partner Links Are Labeled</h2>
              <p>
                Every promotional banner for Alibaba WW or AliExpress WW is labeled with a visible partner disclosure and uses <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-xs">rel=&quot;sponsored noopener noreferrer&quot;</code> so visitors and search crawlers can distinguish sponsored placements from editorial articles.
              </p>
            </section>
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Editorial Independence &amp; Questions</h2>
              <p>
                Educational articles, service descriptions, and student guides are written independently of partner banners. If you have questions about any link on MRS ADMIN, write to{' '}
                <a href={`mailto:${PROFILE_DATA.email}`} className="font-semibold text-amber-700 dark:text-amber-400 underline">
                  {PROFILE_DATA.email}
                </a>
                .
              </p>
            </section>
          </div>
        )}
      </article>
    );
  }

  if (route.type === 'guides') {
    return (
      <div className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <BreadcrumbNav depth={depth} items={[{ label: 'Guides & Resources' }]} />

        <header className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            Resources Library · Last updated: {SITE_LAST_UPDATED_DISPLAY}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Guides &amp; Resource Directory ({ARTICLES.length} Guides Across {CATEGORIES.length} Categories)
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Browse every original guide published by {PROFILE_DATA.displayName} across Business Hub, Money-Making, Student Earning, Tech &amp; Tricks, and Future Tech—or inspect our reusable guide template for publishing new structured tutorials.
          </p>
          <div className="pt-1 flex flex-wrap gap-3">
            <a
              href={buildRelativeHref(depth, '/guides/template/')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold"
            >
              <FileText className="w-4 h-4" />
              <span>Open Reusable Guide Template</span>
            </a>
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Browse by Category ({CATEGORIES.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const catArticles = ARTICLES.filter((a) => a.categorySlug === cat.slug);
              return (
                <a
                  key={cat.slug}
                  href={buildRelativeHref(depth, `/categories/${cat.slug}/`)}
                  className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-amber-500 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                      {catArticles.length} {catArticles.length === 1 ? 'Guide' : 'Guides'}
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mt-1">{cat.name}</h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">{cat.tagline}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 dark:text-white">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">All Published Guides ({ARTICLES.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ARTICLES.map((art) => (
              <a
                key={art.id}
                href={buildRelativeHref(depth, `/articles/${art.slug}/`)}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-400 transition-colors space-y-2"
              >
                <div className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Updated {art.updatedIso}</span>
                </div>
                <h3 className="text-base font-bold text-neutral-900 dark:text-white">{art.title}</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">{art.excerpt}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (route.type === 'guide-template') {
    return (
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BreadcrumbNav
          depth={depth}
          items={[
            { label: 'Guides', path: '/guides/' },
            { label: 'Reusable Guide Template' },
          ]}
        />

        <header className="space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            Guide Template · Author: {GUIDE_TEMPLATE_DATA.authorName} · Published: {GUIDE_TEMPLATE_DATA.publishedIso} · Updated: {GUIDE_TEMPLATE_DATA.updatedIso}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {GUIDE_TEMPLATE_DATA.title}
          </h1>
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
            <strong>Direct Answer:</strong> {GUIDE_TEMPLATE_DATA.directAnswer}
          </div>
        </header>

        <section className="p-6 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-100/70 dark:bg-neutral-900/50 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
          <strong>Your Photo Slot:</strong> {GUIDE_TEMPLATE_DATA.photoPlaceholder}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Step-by-Step Section</h2>
          <ol className="list-decimal ml-5 space-y-2 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
            {GUIDE_TEMPLATE_DATA.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Comparison Table</h2>
          <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white">
                <tr>
                  <th className="p-3 font-semibold">Option</th>
                  <th className="p-3 font-semibold">Best For</th>
                  <th className="p-3 font-semibold">Requirement</th>
                  <th className="p-3 font-semibold">Key Consideration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {GUIDE_TEMPLATE_DATA.comparisonRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-semibold text-neutral-900 dark:text-white">{row.option}</td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300">{row.bestFor}</td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300">{row.costOrRequirement}</td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300">{row.keyConsideration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="p-5 rounded-xl border border-dashed border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
          {GUIDE_TEMPLATE_DATA.experiencePlaceholder}
        </section>
      </article>
    );
  }

  if (route.type === 'category') {
    const cat = CATEGORY_MAP[route.slug];
    if (!cat) return null;
    const catArticles = ARTICLES.filter((a) => a.categorySlug === cat.slug);

    return (
      <article className="py-10 sm:py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <BreadcrumbNav
          depth={depth}
          items={[
            { label: 'Guides', path: '/guides/' },
            { label: cat.name },
          ]}
        />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <span>Category · {catArticles.length} {catArticles.length === 1 ? 'Guide' : 'Guides'}</span>
            <span aria-hidden="true">·</span>
            <span>Last updated: {cat.updatedAt}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {cat.name}
          </h1>
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
            <strong>Direct Answer:</strong> {cat.directAnswer}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">Who It Is For</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              {cat.whoItIsFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">How to Choose</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              {cat.howToChoose.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">{cat.name} Comparison</h2>
          <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-neutral-900">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white">
                <tr>
                  <th className="p-3 font-semibold">Path / Option</th>
                  <th className="p-3 font-semibold">Best For</th>
                  <th className="p-3 font-semibold">Cost / Requirement</th>
                  <th className="p-3 font-semibold">Key Consideration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {cat.comparisonRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-semibold text-neutral-900 dark:text-white">{row.option}</td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300">{row.bestFor}</td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300">{row.costOrRequirement}</td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300">{row.keyConsideration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Guides in {cat.name} ({catArticles.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {catArticles.map((art) => (
              <a
                key={art.id}
                href={buildRelativeHref(depth, `/articles/${art.slug}/`)}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-amber-500 transition-colors space-y-2"
              >
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  {art.publishedAt} · {art.readTime} · Updated {art.updatedIso}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{art.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">{art.excerpt}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="p-5 rounded-xl border border-dashed border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
          [ADD YOUR OWN EXPERIENCE HERE: Add first-hand notes, real examples, or regional observations relevant to {cat.name}.]
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-600" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-3">
            {cat.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-1">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    );
  }

  if (route.type === 'article') {
    const article: Article | undefined = ARTICLES.find((a) => a.slug === route.slug);
    if (!article) return null;
    const isSaved = savedIds.includes(article.id);
    const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

    return (
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BreadcrumbNav
          depth={depth}
          items={[
            { label: article.category, path: `/categories/${article.categorySlug}/` },
            { label: article.title },
          ]}
        />

        <header className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <a
              href={buildRelativeHref(depth, `/categories/${article.categorySlug}/`)}
              className="text-amber-700 dark:text-amber-400 font-semibold hover:underline"
            >
              {article.category}
            </a>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Last updated: {article.updatedIso}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
            <strong>Summary:</strong> {article.directAnswer}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs text-neutral-600 dark:text-neutral-300">
              By <strong className="text-neutral-900 dark:text-white">{article.author.name}</strong> ({article.author.role}) · Best for: {article.whoItIsFor}
            </div>
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current text-amber-600' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save Guide'}</span>
            </button>
          </div>
        </header>

        <div className="font-serif-content text-base sm:text-lg leading-relaxed">
          {renderFormattedMarkdown(article.content)}
        </div>

        <section className="p-5 rounded-xl border border-dashed border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
          [ADD YOUR OWN EXPERIENCE HERE: Add personal walkthrough notes, screenshots, or lessons learned from implementing this guide.]
        </section>

        <ArticleInlinePartnerBanner />

        {article.faqs && article.faqs.length > 0 && (
          <section className="space-y-3 pt-4">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-1">
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-white">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
          <h2 className="text-lg font-bold text-neutral-900 dark:text-white">Continue Reading ({related.length} More Guides)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <a
                key={rel.id}
                href={buildRelativeHref(depth, `/articles/${rel.slug}/`)}
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-amber-500 transition-colors space-y-1.5"
              >
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">{rel.category}</div>
                <div className="text-sm font-bold text-neutral-900 dark:text-white line-clamp-2">{rel.title}</div>
              </a>
            ))}
          </div>
          <a
            href={buildRelativeHref(depth, '/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:underline pt-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to MRS ADMIN Homepage</span>
          </a>
        </section>
      </article>
    );
  }

  if (route.type === 'services') {
    return (
      <div className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <BreadcrumbNav depth={depth} items={[{ label: 'Services' }]} />

        <header className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            {SERVICES.length} Direct Services · Last updated: {SITE_LAST_UPDATED_DISPLAY}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Remote IT, Virtual Assistance, CV &amp; Blogspot Services
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            Every service on MRS ADMIN is delivered directly by {PROFILE_DATA.displayName} (@{PROFILE_DATA.username}) without middlemen. Compare deliverables below and request scope directly via WhatsApp, Email, or Calendly.
          </p>
        </header>

        <section className="overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-neutral-900">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white">
              <tr>
                <th className="p-3 font-semibold">Service</th>
                <th className="p-3 font-semibold">Core Focus</th>
                <th className="p-3 font-semibold">Deliverables</th>
                <th className="p-3 font-semibold">Rate Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {SERVICES.map((svc) => (
                <tr key={svc.id}>
                  <td className="p-3 font-semibold">
                    <a
                      href={buildRelativeHref(depth, `/services/${svc.id}/`)}
                      className="text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      {svc.title}
                    </a>
                  </td>
                  <td className="p-3 text-neutral-600 dark:text-neutral-300">{svc.tagline}</td>
                  <td className="p-3 text-neutral-600 dark:text-neutral-300">{svc.deliverables.join(', ')}</td>
                  <td className="p-3 text-neutral-600 dark:text-neutral-300">{svc.pricingHint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc) => (
            <section
              key={svc.id}
              className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white">{svc.title}</h2>
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400">{svc.tagline}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-300">{svc.description}</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildRelativeHref(depth, `/services/${svc.id}/`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenOrder(svc)}
                  className="px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold"
                >
                  Inquire Online
                </button>
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  if (route.type === 'service') {
    const svc = SERVICES.find((s) => s.id === route.id);
    if (!svc) return null;
    const waUrl = `https://wa.me/8809611056361?text=${encodeURIComponent(svc.whatsappPreset)}`;

    return (
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BreadcrumbNav
          depth={depth}
          items={[
            { label: 'Services', path: '/services/' },
            { label: svc.title },
          ]}
        />

        <header className="space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            Direct Service · Last updated: {svc.updatedIso}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {svc.title}
          </h1>
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
            <strong>Direct Summary:</strong> {svc.directAnswer}
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">Who This Service Is For</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              {svc.whoItIsFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-3">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">What Is Included</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              {svc.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 space-y-2 text-sm">
          <div><strong>Deliverables:</strong> {svc.deliverables.join(' · ')}</div>
          <div><strong>Rate &amp; Scope Policy:</strong> {svc.pricingHint}</div>
        </section>

        <section className="p-5 rounded-xl border border-dashed border-amber-400 dark:border-amber-700 bg-amber-50/40 dark:bg-amber-950/20 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
          [ADD YOUR OWN EXPERIENCE HERE: Add real sample outcomes, typical turnaround notes, or anonymized client examples you handled personally.]
        </section>

        <div className="flex flex-wrap gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Discuss on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenOrder(svc)}
            className="px-5 py-2.5 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold"
          >
            Submit Online Inquiry
          </button>
          <button
            type="button"
            onClick={onOpenCalendly}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-xs font-semibold"
          >
            <Calendar className="w-4 h-4 text-amber-600" />
            <span>Book on Calendly</span>
          </button>
        </div>

        {svc.faqs.length > 0 && (
          <section className="space-y-3 pt-2">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Service FAQ</h2>
            {svc.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-1">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">{faq.a}</p>
              </div>
            ))}
          </section>
        )}
      </article>
    );
  }

  return null;
};
