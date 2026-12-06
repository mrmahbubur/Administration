import React, { useState, useEffect, useMemo, Suspense, lazy, Component, ErrorInfo, ReactNode } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutOwnerSection } from './components/AboutOwnerSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ArticleCard } from './components/ArticleCard';
import { StudentEarningCalculator } from './components/StudentEarningCalculator';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StaticRouteView } from './components/StaticRouteView';
import type { LegalTab } from './components/LegalModal';
import {
  PartnerHeroSpotlight,
  PartnerFeedRail,
  PartnerMidStrip,
  PartnerDealsShowcaseSection,
  PartnerReviewsBand,
} from './components/PartnerAdShowcase';

import {
  AFFILIATE_DISCLOSURE,
  ARTICLES,
  BLOG_METADATA,
  CATEGORIES,
  PROJECTS,
  SERVICES,
  SITE_LAST_UPDATED_DISPLAY,
} from './data/blogData';
import { Article, Service, Project } from './types';
import { parseSavedArticleIds } from './utils/security';
import { buildRelativeHref, parseRoute } from './utils/routes';
import { HeartHandshake, ExternalLink, ArrowRight } from 'lucide-react';

const ArticleReaderModal = lazy(() =>
  import('./components/ArticleReaderModal').then((m) => ({ default: m.ArticleReaderModal }))
);
const OwnerInboxModal = lazy(() =>
  import('./components/OwnerInboxModal').then((m) => ({ default: m.OwnerInboxModal }))
);
const BloggerCodeGeneratorModal = lazy(() =>
  import('./components/BloggerCodeGeneratorModal').then((m) => ({ default: m.BloggerCodeGeneratorModal }))
);
const CalendlyModal = lazy(() =>
  import('./components/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const OrderModal = lazy(() =>
  import('./components/OrderModal').then((m) => ({ default: m.OrderModal }))
);
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
);
const SavedArticlesDrawer = lazy(() =>
  import('./components/SavedArticlesDrawer').then((m) => ({ default: m.SavedArticlesDrawer }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 text-neutral-900 p-6">
          <div className="max-w-md w-full p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm text-center space-y-3">
            <h1 className="text-lg font-bold">Something went wrong</h1>
            <p className="text-xs text-neutral-600">
              Please refresh the page to restore the portal.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-neutral-900 text-white text-xs font-semibold hover:bg-neutral-800"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const currentRoute = useMemo(() => {
    if (typeof window === 'undefined') {
      return { type: 'home' as const, depth: 0 as const, path: '/' };
    }
    return parseRoute(window.location.pathname);
  }, []);

  const initialTab = useMemo(() => {
    switch (currentRoute.type) {
      case 'about':
        return 'about';
      case 'contact':
        return 'contact';
      case 'services':
      case 'service':
        return 'services';
      case 'guides':
      case 'guide-template':
      case 'category':
      case 'article':
        return 'guides';
      default:
        return 'articles';
    }
  }, [currentRoute.type]);

  const [currentTab, setCurrentTab] = useState<string>(initialTab);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [orderModalData, setOrderModalData] = useState<{ item: Service | Project | null; type: 'service' | 'waitlist' }>({
    item: null,
    type: 'service',
  });
  const [bloggerModalOpen, setBloggerModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);

  // Initialize theme and saved bookmarks
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem('mrs_theme');
      if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        setIsDark(true);
        document.documentElement.classList.add('dark');
      }

      const storedSaved = localStorage.getItem('mrs_saved_articles');
      const parsedIds = parseSavedArticleIds(storedSaved);
      if (parsedIds.length > 0) {
        setSavedIds(parsedIds);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Keyboard shortcut listener for search '/'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleDark = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mrs_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mrs_theme', 'light');
    }
  };

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) => {
      const updated = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      localStorage.setItem('mrs_saved_articles', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearSaved = () => {
    setSavedIds([]);
    localStorage.removeItem('mrs_saved_articles');
  };

  const handleShareArticle = (article: Article) => {
    const shareUrl = new URL(buildRelativeHref(currentRoute.depth, `/articles/${article.slug}/`), window.location.href).href;
    if (navigator.share) {
      navigator
        .share({
          title: article.title,
          text: article.excerpt,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
      setShareToast(`Link copied for "${article.title}"`);
      setTimeout(() => setShareToast(null), 3000);
    }
  };

  const filterCategories = ['All', ...CATEGORIES.map((c) => c.name)];

  const filteredArticles = ARTICLES.filter((article) => {
    if (selectedCategory === 'All') return true;
    return article.category === selectedCategory;
  });

  const savedArticlesList = ARTICLES.filter((a) => savedIds.includes(a.id));

  const handleOpenOrder = (service: Service) => {
    setOrderModalData({ item: service, type: 'service' });
  };

  const handleJoinWaitlist = (project: Project) => {
    setOrderModalData({ item: project, type: 'waitlist' });
  };

  const handleSelectTab = (tab: string) => {
    setCurrentTab(tab);
    if (currentRoute.type !== 'home') return;
    if (tab === 'articles') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(`${tab}-section`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <AppErrorBoundary>
      <div
        className={`min-h-screen flex flex-col ${
          isDark ? 'dark bg-neutral-950 text-neutral-100' : 'bg-neutral-50 text-neutral-900'
        } transition-colors duration-200 pb-16 lg:pb-0`}
      >
        {/* Toast Notification */}
        {shareToast && (
          <div className="fixed bottom-20 sm:bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-semibold shadow-lg flex items-center gap-2">
            <span>✓</span>
            <span>{shareToast}</span>
          </div>
        )}

        {/* Navigation Header */}
        <Navbar
          currentTab={currentTab}
          routeDepth={currentRoute.depth}
          onSelectTab={handleSelectTab}
          onOpenSearch={() => setSearchOpen(true)}
          savedCount={savedIds.length}
          onOpenSaved={() => setSavedDrawerOpen(true)}
          isDark={isDark}
          onToggleDark={handleToggleDark}
          onOpenConsultation={() => setOrderModalData({ item: SERVICES[3], type: 'service' })}
          onOpenCalendly={() => setCalendlyOpen(true)}
          onOpenOwnerInbox={() => setInboxOpen(true)}
        />

        <main className="flex-1">
          {currentRoute.type !== 'home' ? (
            <StaticRouteView
              route={currentRoute}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onOpenOrder={handleOpenOrder}
              onOpenCalendly={() => setCalendlyOpen(true)}
            />
          ) : (
            <>
              {/* Editorial Hero Section */}
              <HeroSection
                onExploreHub={(category) => {
                  setSelectedCategory(category);
                  setCurrentTab('articles');
                  const el = document.getElementById('articles-feed');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                onOpenConsultation={() => setOrderModalData({ item: SERVICES[3], type: 'service' })}
                onReadFeatured={() => setReadingArticle(ARTICLES[0])}
                onOpenCalendly={() => setCalendlyOpen(true)}
              />

              {/* Featured Partner Spotlight */}
              <PartnerHeroSpotlight />

              {/* Owner Profile & Detailed About Section */}
              <AboutOwnerSection
                onOpenCalendly={() => setCalendlyOpen(true)}
                onScrollToContact={() => handleSelectTab('contact')}
              />

              {/* Interactive 7-Pillar Capabilities Matrix */}
              <CapabilitiesSection
                onSelectService={(serviceName) => {
                  const matched =
                    SERVICES.find((s) => serviceName.toLowerCase().includes(s.id.split('-')[0])) || SERVICES[0];
                  setOrderModalData({
                    item: {
                      ...matched,
                      title: serviceName,
                    },
                    type: 'service',
                  });
                }}
              />

              {/* Interactive Filter Bar & Articles Feed */}
              <section id="articles-feed" className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                      Curated Insights &amp; Portals
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      Showing {filteredArticles.length} of {ARTICLES.length} original guides across {CATEGORIES.length} topic hubs · Updated {SITE_LAST_UPDATED_DISPLAY}
                    </p>
                  </div>

                  {/* Interactive Filter Buttons */}
                  <div className="flex items-center gap-1.5 p-1 bg-neutral-200/60 dark:bg-neutral-800/80 rounded-xl overflow-x-auto text-xs font-medium">
                    {filterCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg shrink-0 transition-colors ${
                          selectedCategory === cat
                            ? 'bg-white dark:bg-neutral-900 text-neutral-950 dark:text-white shadow-xs font-semibold'
                            : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direct Clean Links to Dedicated Category Hubs */}
                <div className="mb-8 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-neutral-600 dark:text-neutral-400">
                    Category Hubs:
                  </span>
                  {CATEGORIES.map((cat) => (
                    <a
                      key={cat.slug}
                      href={buildRelativeHref(0, `/categories/${cat.slug}/`)}
                      className="px-2.5 py-1 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-amber-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                    >
                      {cat.name}
                    </a>
                  ))}
                  <a
                    href={buildRelativeHref(0, '/guides/')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-semibold"
                  >
                    <span>All {ARTICLES.length} Guides</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

                {/* Grid of Articles + Sticky Partner Rail */}
                <div className="xl:grid xl:grid-cols-12 xl:gap-8 xl:items-start">
                  <div className="xl:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-6 lg:gap-8">
                    {filteredArticles.map((article) => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        onRead={(art) => setReadingArticle(art)}
                        isSaved={savedIds.includes(article.id)}
                        onToggleSave={handleToggleSave}
                        onShare={handleShareArticle}
                      />
                    ))}
                  </div>
                  <div className="mt-10 xl:mt-0 xl:col-span-3 xl:sticky xl:top-24">
                    <PartnerFeedRail />
                  </div>
                </div>
              </section>

              {/* Student Earning Calculator Section */}
              <div id="student-section">
                <StudentEarningCalculator />
              </div>

              {/* Mid-Page Partner Deals Strip */}
              <PartnerMidStrip />

              {/* Services & Templates Section */}
              <div id="services-section">
                <ServicesSection
                  onOpenOrderModal={handleOpenOrder}
                  onOpenCodeGenerator={() => setBloggerModalOpen(true)}
                />
              </div>

              {/* Partner Deals Showcase Section */}
              <PartnerDealsShowcaseSection />

              {/* Future Projects & Tracking App Section */}
              <div id="projects-section">
                <ProjectsSection onJoinWaitlist={handleJoinWaitlist} />
              </div>

              {/* Verified Client Reviews & Rating Distribution (Firestore) */}
              <ReviewsSection />

              {/* Pre-Footer Partner Deals Band */}
              <PartnerReviewsBand />

              {/* Charity Foundation Highlight Section */}
              <section id="charity-section" className="py-12 sm:py-16 bg-neutral-900 text-white dark:bg-neutral-950 border-t border-neutral-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-3xl mx-auto text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider">
                      <HeartHandshake className="w-4 h-4 text-rose-400" />
                      <span>Our Non-Profit Movement ({PROJECTS.length} Ecosystem Projects)</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                      M R S Charity Foundation
                    </h2>

                    <p className="text-base sm:text-lg text-rose-200 font-serif-content italic">
                      “Poverty Ends With Us — Humanity United Against Poverty”
                    </p>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-xl mx-auto">
                      Dedicated to supporting underprivileged individuals and student education under the M R S Charity Foundation mission.
                    </p>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={BLOG_METADATA.charityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors shadow-sm"
                      >
                        <span>Visit Charity Foundation</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <a
                        href={buildRelativeHref(0, '/contact/')}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById('contact-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-5 py-2.5 rounded-lg border border-neutral-700 hover:bg-neutral-800 text-neutral-200 text-xs font-semibold transition-colors"
                      >
                        Partner With Us
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              {/* Contact & Support Section */}
              <div id="contact-section">
                <ContactSection />
              </div>

              {/* Transparent Disclosure & Last Updated Notice */}
              <section className="py-5 bg-neutral-100/80 dark:bg-neutral-900/70 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p>
                    {AFFILIATE_DISCLOSURE.shortNotice}{' '}
                    <a
                      href={buildRelativeHref(0, '/disclosure/')}
                      className="font-semibold underline text-neutral-800 dark:text-neutral-200"
                    >
                      Read Affiliate Disclosure
                    </a>
                  </p>
                  <span className="shrink-0 font-medium">
                    Last updated: {SITE_LAST_UPDATED_DISPLAY}
                  </span>
                </div>
              </section>
            </>
          )}
        </main>

        {/* Footer */}
        <Footer
          routeDepth={currentRoute.depth}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setCurrentTab('articles');
            const el = document.getElementById('articles-feed');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onSelectTab={handleSelectTab}
          onOpenCalendly={() => setCalendlyOpen(true)}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />

        <Suspense fallback={null}>
          {readingArticle && (
            <ArticleReaderModal
              article={readingArticle}
              onClose={() => setReadingArticle(null)}
              isSaved={savedIds.includes(readingArticle.id)}
              onToggleSave={handleToggleSave}
              onSelectArticle={(art) => setReadingArticle(art)}
              allArticles={ARTICLES}
            />
          )}

          {calendlyOpen && (
            <CalendlyModal
              isOpen={calendlyOpen}
              onClose={() => setCalendlyOpen(false)}
            />
          )}

          {searchOpen && (
            <SearchModal
              isOpen={searchOpen}
              onClose={() => setSearchOpen(false)}
              articles={ARTICLES}
              onSelectArticle={(art) => setReadingArticle(art)}
            />
          )}

          {savedDrawerOpen && (
            <SavedArticlesDrawer
              isOpen={savedDrawerOpen}
              onClose={() => setSavedDrawerOpen(false)}
              savedArticles={savedArticlesList}
              onSelectArticle={(art) => setReadingArticle(art)}
              onRemoveSaved={handleToggleSave}
              onClearAll={handleClearSaved}
            />
          )}

          {orderModalData.item && (
            <OrderModal
              item={orderModalData.item}
              type={orderModalData.type}
              onClose={() => setOrderModalData({ item: null, type: 'service' })}
            />
          )}

          {bloggerModalOpen && (
            <BloggerCodeGeneratorModal
              isOpen={bloggerModalOpen}
              onClose={() => setBloggerModalOpen(false)}
            />
          )}

          {inboxOpen && (
            <OwnerInboxModal
              isOpen={inboxOpen}
              onClose={() => setInboxOpen(false)}
            />
          )}

          {legalTab && (
            <LegalModal
              activeTab={legalTab}
              onSelectTab={(tab) => setLegalTab(tab)}
              onClose={() => setLegalTab(null)}
            />
          )}
        </Suspense>
      </div>
    </AppErrorBoundary>
  );
}
