import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, Lock, Mail } from 'lucide-react';
import { PROFILE_DATA } from '../data/blogData';

export type LegalTab = 'privacy' | 'terms';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeTab,
  onSelectTab,
  onClose,
}) => {
  useEffect(() => {
    if (!activeTab) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden flex flex-col max-h-[88vh]">
        <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              {activeTab === 'privacy' ? (
                <Lock className="w-4 h-4" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
            </div>
            <div>
              <h2
                id="legal-modal-title"
                className="text-base font-bold text-neutral-900 dark:text-white"
              >
                {activeTab === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                MRS ADMIN (M R S Multiverse) · Effective November 29, 2026
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Switch Tabs */}
        <div className="px-6 py-2.5 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => onSelectTab('privacy')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              activeTab === 'privacy'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-800'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('terms')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              activeTab === 'terms'
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-800'
            }`}
          >
            Terms of Service
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {activeTab === 'privacy' ? (
            <>
              <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  We collect only the minimum information required to authenticate user submissions, respond to direct service inquiries, and prevent spam. We never sell personal data or store payment card numbers.
                </span>
              </div>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  1. Information We Collect &amp; Why
                </h3>
                <ul className="list-disc ml-5 space-y-1">
                  <li>
                    <strong>Google Sign-In Details:</strong> When you voluntarily sign in with Google to leave a verified review, article comment, or online inquiry, Firebase Authentication shares your verified user ID, display name, and email address so reviews and inquiries remain authentic.
                  </li>
                  <li>
                    <strong>Service Inquiries:</strong> Information submitted in the contact or service inquiry forms (name, contact email/handle, requested service, and project notes) is stored securely in Cloud Firestore with strict access limited to you and the site owner ({PROFILE_DATA.displayName}).
                  </li>
                  <li>
                    <strong>Browser Preferences:</strong> Theme mode (<code className="px-1 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800">mrs_theme</code>) and saved reading bookmarks (<code className="px-1 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800">mrs_saved_articles</code>) stay strictly in your browser&apos;s local storage.
                  </li>
                </ul>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  2. Public vs. Private Data
                </h3>
                <p>
                  Published client reviews and article comments display your name, role/location (optional), and message publicly. Private service inquiries and contact emails are isolated under strict database security rules so other visitors cannot read your contact details.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  3. Third-Party Links &amp; Partner Promotions
                </h3>
                <p>
                  This site displays clearly labeled partner promotions (Alibaba WW and AliExpress WW) and external profile links (WhatsApp, Calendly, Gravatar, LinkedIn, X, Bluesky, WordPress, Blogger). External destinations operate under their own privacy policies and terms.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  4. Data Deletion &amp; Contact
                </h3>
                <p>
                  You can edit or delete your own reviews and article comments directly while signed in. To request deletion of a saved inquiry or raise any privacy question, contact{' '}
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="font-semibold text-amber-700 dark:text-amber-400 underline"
                  >
                    {PROFILE_DATA.email}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  1. Scope of Portal &amp; Services
                </h3>
                <p>
                  MRS ADMIN (M R S Multiverse) provides educational articles, student skill planning guides, and direct remote services including IT troubleshooting, virtual assistance, Blogspot/WordPress management, and professional CV design.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  2. Client Agreements &amp; Payments
                </h3>
                <p>
                  Submitting an inquiry on this portal does not process automated payments or form a binding contract. Project scope, deliverables, timelines, and rates are confirmed directly between the client and {PROFILE_DATA.displayName} via WhatsApp, Email, or Calendly.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  3. Educational &amp; Student Guide Disclaimer
                </h3>
                <p>
                  All student earning guides and productivity planners are informational resources focused on skill building without upfront fees. Individual results depend on personal skill, consistency, and market demand.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                  4. Acceptable Use
                </h3>
                <p>
                  Users agree not to submit spam, abusive content, unauthorized automated scraping, or attempts to bypass authentication or database security boundaries when posting reviews, comments, or inquiries.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 flex items-center justify-between gap-3">
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{PROFILE_DATA.email}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
