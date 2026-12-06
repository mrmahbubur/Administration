import React from 'react';
import { ExternalLink, Mail, MessageCircle, Calendar, ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  PROFILE_DATA,
  SITE_LAST_UPDATED_DISPLAY,
  VERIFIED_SOCIAL_PROFILES,
} from '../data/siteContent';
import { buildRelativeHref } from '../utils/routes';
import { FooterPartnerStrip } from './PartnerAdShowcase';
import { LegalTab } from './LegalModal';

interface FooterProps {
  routeDepth?: 0 | 1 | 2;
  onSelectCategory: (category: string) => void;
  onSelectTab: (tab: string) => void;
  onOpenCalendly: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export const Footer: React.FC<FooterProps> = ({
  routeDepth = 0,
  onOpenCalendly,
}) => {
  return (
    <footer className="bg-neutral-950 text-neutral-300 text-xs border-t border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Info & Author Card */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-neutral-950 font-extrabold text-base flex items-center justify-center border border-neutral-700 shrink-0">
                M
              </div>
              <div>
                <span className="text-base font-bold text-white tracking-tight block">
                  {PROFILE_DATA.displayName}
                </span>
                <span className="text-neutral-400 text-xs">
                  @{PROFILE_DATA.username} · Independent Remote Operations
                </span>
              </div>
            </div>

            <p className="text-neutral-300 text-xs leading-relaxed max-w-sm">
              Certified IT support, virtual administrative operations, and web management. Authoring tech documentation and supporting clients since {PROFILE_DATA.experienceSince}.
            </p>

            <blockquote className="border-l border-neutral-700 pl-3 py-0.5 text-xs italic text-neutral-300 font-serif-content">
              “{PROFILE_DATA.quote}”
            </blockquote>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href={`https://wa.me/8809611056361?text=${encodeURIComponent(
                  'Hi M R S, connecting from your portfolio.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-colors text-xs font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp ({PROFILE_DATA.phoneFormatted})</span>
              </a>

              <button
                type="button"
                onClick={onOpenCalendly}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500 hover:text-neutral-950 transition-colors text-xs font-medium"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Calendly</span>
              </button>
            </div>
          </div>

          {/* Portal Categories & Resources */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">
              Guides &amp; Categories ({CATEGORIES.length})
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={buildRelativeHref(routeDepth, '/guides/')}
                  className="hover:text-white transition-colors font-semibold text-amber-300"
                >
                  All Guides &amp; Resources
                </a>
              </li>
              <li>
                <a
                  href={buildRelativeHref(routeDepth, '/guides/template/')}
                  className="hover:text-white transition-colors"
                >
                  Reusable Guide Template
                </a>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={buildRelativeHref(routeDepth, `/categories/${cat.slug}/`)}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={buildRelativeHref(routeDepth, '/services/')}
                  className="hover:text-white transition-colors"
                >
                  Services Directory
                </a>
              </li>
            </ul>
          </div>

          {/* Verified External Profiles & Trust Pages */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">
              Verified Profiles &amp; Trust
            </h4>
            <ul className="space-y-2">
              {VERIFIED_SOCIAL_PROFILES.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{profile.label}</span>
                    <ExternalLink className="w-3 h-3 text-neutral-400" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Channels */}
          <div className="space-y-3">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">
              Direct Contact
            </h4>
            <p className="text-neutral-300 text-xs leading-relaxed">
              Reach M R S directly for services, IT support, custom Blogspot themes, or inquiries.
            </p>
            <div className="space-y-2">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-neutral-200 font-medium text-xs transition-colors flex items-center gap-2 truncate"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{PROFILE_DATA.email}</span>
              </a>
              <a
                href={buildRelativeHref(routeDepth, '/contact/')}
                className="w-full py-2 px-3 rounded-lg bg-white hover:bg-neutral-200 text-neutral-950 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Open Contact Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <FooterPartnerStrip />

        {/* Bottom Copyright & Trust Page Links */}
        <div className="mt-8 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span>
              &copy; 2026 <strong>{PROFILE_DATA.displayName}</strong>.
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={buildRelativeHref(routeDepth, '/about/')}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              About
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={buildRelativeHref(routeDepth, '/contact/')}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Contact
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={buildRelativeHref(routeDepth, '/privacy/')}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={buildRelativeHref(routeDepth, '/terms/')}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Terms of Service
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={buildRelativeHref(routeDepth, '/disclosure/')}
              className="hover:text-white underline underline-offset-2 transition-colors"
            >
              Affiliate Disclosure
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>Updated: {SITE_LAST_UPDATED_DISPLAY}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_DATA.email}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
