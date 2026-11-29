# Changelog

## 2026-11-29 — Security & Structure Hardening
- Added HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) in `render.yaml`.
- Added centralized configuration (`src/config.ts`) and shared input/URL/email validation helpers (`src/utils/security.ts`) aligned with `firebase-blueprint.json`.
- Replaced `innerHTML` usage in `index.html` fallback notice with safe DOM construction in `public/deploy-notice.js`.
- Tightened `firestore.rules` inquiry validation (`senderEmail` min length) and replaced `window.open` share action in `ArticleReaderModal.tsx` with a standard `noopener noreferrer` anchor.
- Added in-app Privacy Policy and Terms of Service modal (`src/components/LegalModal.tsx`) linked in both React and Blogger XML footers.
- Removed unused server/SDK dependencies (`@google/genai`, `express`, `dotenv`, `tsx`, `@types/express`) from `package.json`.
- Added `public/robots.txt`, `public/sitemap.xml`, `README.md`, and updated `.env.example` and `.gitignore`.

## 2026-11-25 — Partner Ad Layout & Render Setup
- Integrated 16 Admitad partner creatives across React sections/modals and `public/mrsadmin-theme.xml` with CDN and local image fallbacks.
- Configured Render static site blueprint (`render.yaml`), Node version (`.node-version`), and unauthorized-domain guidance.
