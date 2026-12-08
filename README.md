# Your Academy — Next.js frontend

A self-hosted, responsive frontend rebuild for Your Academy, using the supplied reference screenshots and publicly visible website content as the design/content baseline.

## Stack

## Visual identity

The redesign deliberately retains the live Your Academy brand palette rather than introducing a new color system:

- Signature CTA red: `#E31F1F`
- Deep navy / active navigation: `#171D3D`
- Heading navy: `#10284B`
- White surfaces with a very light cool-grey canvas: `#FFFFFF` / `#F8FAFC`
- Pale red is used only for selected/hover states; green is reserved for genuine success/live status feedback.

The update changes presentation, typography, spacing and responsive behavior—not the brand identity.


- Next.js **15.5.29** — App Router, standalone output
- React **19.3.1**
- TypeScript **5.9.3**, strict mode
- Tailwind CSS **4.3.5** with the official PostCSS plugin
- Hind Siliguri for headings and controls, Noto Sans Bengali for body copy, and Plus Jakarta Sans for numeric characters
- Lucide React icons
- Docker multi-stage image for Ubuntu VPS deployment

> Next.js 15 is used because the project brief explicitly specifies it. As of 7 December 2026, Next.js 15 is in Maintenance LTS (security releases through 31 January 2027); Next.js 16 is the Active LTS line. Review the migration to 16 before a long-lived production launch if the owner is open to changing the specified major version. See the official [Next.js support policy](https://nextjs.org/support-policy).

## Local development

Requirements: Node.js 22.12+ and npm 10+. The ZIP intentionally omits `node_modules` and a generated lockfile; after the first successful install, commit the generated `package-lock.json` with the project so CI and VPS builds can use `npm ci` for repeatable dependency resolution.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

### Validation

```bash
npm run typecheck
npm run lint
npm run build
```

The project uses `next/font/google`. A build environment needs network access to fetch the Google font files on the first build. For fully isolated builds, download and self-host the approved font files and switch the font imports to `next/font/local`.

## Pages included

- `/` — homepage and public library summary
- `/preli-question-bank` and `/preli-question-bank/[id]`
- `/written-question-bank` and `/written-question-bank/[id]`
- `/model-test`, `/model-test/[testId]`
- `/quiz`, `/quiz/[quizId]`
- `/news`, `/news/[id]`
- `/pricing`
- `/login`, `/register`
- `/dashboard`, `/bookmarks`, `/profile`
- `/faq`, `/privacy-policy`, `/search`, `/jobs`
- `/payment/return`

A live-data banner is used where the NestJS API is configured. The public fallback data is limited to items that were visible on the original site and supplied screenshots. Missing private, paginated or API-only data is not replaced with invented counts or question sets.

## API configuration

Set the NestJS 11 API origin in `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=<YOUR_NESTJS_API_BASE_URL>
APP_BASE_URL=https://youracademy.com.bd
```

See [`docs/backend-integration.md`](docs/backend-integration.md) for the API response shapes, auth-cookie/CSRF contract, RBAC expectations and SSLCommerz handoff.

The browser API client:

- Sends `credentials: 'include'` so the browser sends HttpOnly JWT cookies.
- Never reads or stores JWT access/refresh tokens in JavaScript or localStorage.
- Copies the readable `csrf_token`, `csrfToken` or `XSRF-TOKEN` cookie into the `X-CSRF-Token` header for unsafe methods.
- Sends answer selections to the exam API and receives the score/answer review from the server; correct answers are not included in the live exam payload.
- Treats role badges and UI visibility as presentation only. NestJS guards must enforce every permission server-side.

## Self-hosted Docker deployment

This project is configured with `output: 'standalone'` and has no Vercel packages, `vercel.json`, or `_redirects` file.

```bash
cp .env.example .env
# Edit .env with the production API URL and APP_BASE_URL.
# NEXT_PUBLIC_API_BASE_URL is passed as a Docker build argument and embedded in the browser bundle.
docker compose up -d --build
```

The container binds to `127.0.0.1:3000`; Nginx should reverse proxy to that local port. An example server block is in `deploy/nginx.conf.example`. Configure Cloudflare to use Full (strict) TLS with a valid origin certificate. Do not expose the Node port directly to the public internet.

For a manual build:

```bash
npm install
npm run build
# `.next/standalone` is the runtime bundle.
```

## Content provenance / items still requiring source access

The original live site is dynamic. The public fallback includes the visible page headings, nav labels, four published newspaper dates, currently indexed collection titles and published library counts. The public Privacy Policy is included in full using the wording shown on the live policy page, last updated 23 November 2026. Exact private content such as the full MCQ bank, all answer keys/explanations, unlisted collections, actual PDF URLs, account pages, admin content and the FAQ answers must come from the existing backend or approved content export. The FAQ route did not expose readable FAQ content during the public audit, so the page is explicitly marked for source import. Do not deploy the fallback arrays as the permanent source of record.

## Production checklist

- [ ] Confirm NestJS API host, CORS allowlist and cookie domain/path/SameSite settings.
- [ ] Confirm `csrf_token` cookie and `X-CSRF-Token` header names with the backend team.
- [ ] Verify all public collection IDs/URLs and pagination against the live API.
- [ ] Verify all question content, answer keys and explanations from the database.
- [ ] Import all FAQ questions and answers from the original source/API.
- [ ] Confirm that the Privacy Policy is still current and approved before deploying its captured public wording.
- [ ] Connect the real subscription packages and features from the API.
- [ ] Validate SSLCommerz initiation, IPN/webhook, server-side transaction validation and return URL status.
- [ ] Verify USER, MODERATOR and ADMIN authorization on NestJS guards, not only in the UI.
- [ ] Test on the real VPS with Cloudflare + Nginx, cookie forwarding and trusted proxy headers.
- [ ] Run accessibility, keyboard, reduced-motion and mobile viewport checks.


## বাংলা-শুধু ইন্টারফেস ও পাঠযোগ্যতা

- পুরো ওয়েবসাইটের ইন্টারফেস বাংলায়; কোনো ভাষা পরিবর্তনের সুইচ নেই।
- শিরোনাম ও নিয়ন্ত্রণে Hind Siliguri, মূল লেখায় Noto Sans Bengali এবং সংখ্যায় Plus Jakarta Sans ব্যবহার করা হয়েছে।
- তারিখ, সংখ্যা ও তালিকার ক্রম সহজে পড়ার জন্য 0–9 অঙ্কে দেখানো হয়।
- প্রশ্নব্যাংকের ফিল্টার, সংকলনের তালিকা, কুইজ নির্দেশনা এবং বিশেষত্বের অংশে বড় লেখা, পর্যাপ্ত লাইন-উচ্চতা ও responsive layout রাখা হয়েছে।
