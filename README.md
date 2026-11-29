# MRS ADMIN — M R S Multiverse Portal

Official web application and Blogger theme hub for **M R S (`@mrxshahin`)**, featuring digital entrepreneurship guides, student skill planning, client services, verified Firestore reviews, reader comments, and direct inquiries.

## Security & Architecture Highlights

- **Zero Secrets in Source Control**: All sensitive keys and environment overrides are excluded via `.gitignore` (`.env*` ignored; `.env.example` documents variable names only).
- **Server-Side Access Enforcement**: Authentication is handled by Firebase Authentication (Google Sign-In with verified email enforcement), and all Firestore reads/writes (`reviews`, `article_comments`, `inquiries`) are strictly validated on the server via `firestore.rules`.
- **Production Security Headers**: `render.yaml` configures `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
- **Input & Link Validation**: Client forms enforce length/format constraints synchronized with `firebase-blueprint.json`, avoid `innerHTML`, and validate external URLs and emails before rendering.

## Project Structure

```text
public/              Static assets, robots.txt, sitemap.xml, Blogger XML theme, partner banners
src/
  config.ts          Centralized Firebase & site configuration
  firebase.ts        Firebase SDK initialization & Firestore error classification
  types.ts           Shared TypeScript data models
  utils/security.ts  Validation limits, text sanitization, URL/email checks
  contexts/          Authentication context provider
  data/              Curated articles, services, FAQs, and partner creatives
  components/        Modular React UI components & modals (including Privacy/Terms)
.env.example         Environment variable names only (no secrets)
firebase-blueprint.json  Firestore schema & field boundary definitions
firestore.rules      Hardened Firestore security rules
render.yaml          Render static site & security header configuration
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Optional: copy `.env.example` to `.env` and populate non-secret overrides if needed.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build and lint:
   ```bash
   npm run lint && npm run build
   ```

## Environment Variables (Names Only)

- `APP_URL`: Public base URL of the deployed application.
- `VITE_SITE_URL`: Optional canonical site URL override for client metadata.

> Note: Public Firebase web configuration lives in `firebase-applet-config.json`. Restrict the API key in Google Cloud Console to your authorized HTTP referrers and add your live domain under **Firebase Console -> Authentication -> Settings -> Authorized domains**.

## Deployment

- **Render**: Auto-deploys the `./dist` build from `render.yaml` with SPA routing and HTTP security headers enabled.
- **GitHub Pages**: Automated workflow in `.github/workflows/deploy.yml` builds and publishes `./dist`.
- **Firebase Rules**: Deploy `firestore.rules` after any schema or rule update.
