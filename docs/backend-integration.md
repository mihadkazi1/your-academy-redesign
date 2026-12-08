# NestJS 11 API integration contract

This frontend is prepared to talk to a separate NestJS 11 + Prisma API. It does not create or migrate the backend database, and it does not pretend the payment or authentication endpoints are live until the backend team provides them.

## Suggested route contract

The `lib/api-client.ts` file currently calls the following endpoints. Adjust these constants to match the deployed NestJS controllers rather than creating duplicate routes unnecessarily.

| Method | Path | Purpose |
|---|---|---|
| GET | `/auth/me` | Current signed-in user and role |
| POST | `/auth/login` | Login with phone and password; set auth cookies |
| POST | `/auth/register` | Register student with name, WhatsApp number, password and optional email; set auth cookies if registration is auto-login |
| POST | `/auth/password/reset-request` | Request an email reset link |
| POST | `/auth/logout` | Revoke refresh token/session and clear cookies |
| GET | `/public/stats` | Public published-content counts (MCQs, collections, question-bank types, newspaper columns; optional written papers and active examinees) |
| GET | `/public/exam-categories` | Exam directory with category slug, Bangla title, description, type, icon and optional question count |
| GET | `/public/search?q=` | Search across published question collections and newspaper columns; return `PublicSearchResult[]` with `id`, `title`, `kind`, `href`, optional `date` and `snippet` |
| GET | `/question-banks/preli` | Paginated/searchable preliminary collections |
| GET | `/question-banks/written` | Paginated/searchable written collections |
| GET | `/question-banks/preli/:id` | Collection detail, question list and answer data |
| GET | `/question-banks/written/:id` | Written collection detail |
| GET | `/exams/model-tests` | Published model tests |
| GET | `/exams/quizzes` | Published quizzes |
| GET | `/exams/:id` | Exam config, questions, options and marking policy |
| POST | `/exams/:id/submissions` | Submit selected answers and negative-marking preference; return server-calculated score and answer review |
| GET | `/newspaper-columns` | Published newspaper PDF columns |
| GET | `/newspaper-columns/:id` | Newspaper column detail, optional editorial summary and PDF URL |
| GET | `/subscriptions/packages` | Active plans and benefits |
| POST | `/payments/sslcommerz/initiate` | Start a checkout for a package |
| GET | `/payments/sslcommerz/transactions/:tranId/status` | Server-verified payment status |

### Collection shape

```ts
{
  id: string;
  title: string;
  date: string;              // YYYY-MM-DD
  kind: 'preli' | 'written';
  category?: string;
  subcategory?: string;
  subject?: string;
  examDate?: string | null;
  durationMinutes?: number | null;
  totalMarks?: number | null;
  questionCount?: number | null;
  href?: string;
  documentUrl?: string | null;
}
```

Question and exam types are defined in `types/academy.ts`. A live `ExamPayload` must not include `correctAnswer` or `explanation` fields. Return those only in the authenticated/eligible submission review response after the server has scored the attempt. The expected `ExamSubmissionResult` includes `score`, `totalMarks`, `correctCount`, `incorrectCount`, `unansweredCount`, and `questionReviews`. For paginated APIs, use an envelope with `data` and `meta` so the UI can add page navigation without changing the source-of-truth format.

## Password reset

The public reset form asks for the email associated with the account. The source website says the emailed one-time link expires in 30 minutes; its Privacy Policy separately says password-reset links expire after 1 hour. This source-level discrepancy is retained rather than silently reconciled. Confirm the actual NestJS reset-token TTL and update the approved public copy before launch.

## Authentication: JWT + CSRF cookies

Recommended cookie model:

- Access token: `HttpOnly`, `Secure`, `SameSite=Lax` (or stricter where workable), scoped to the API host/domain and appropriate path.
- Refresh token: `HttpOnly`, `Secure`, rotated on refresh and revocable server-side.
- CSRF token: readable cookie (e.g. `csrf_token`) paired with the `X-CSRF-Token` request header on POST/PATCH/PUT/DELETE.
- CORS: allow only the exact production frontend origin; set `Access-Control-Allow-Credentials: true`; never combine credentials with wildcard origin.
- No JWT tokens in `localStorage`, `sessionStorage`, query parameters or JS-readable storage.

For same-site subdomains (for example `youracademy.com.bd` and `api.youracademy.com.bd`), coordinate cookie `Domain`, `SameSite`, `Secure`, CORS and Cloudflare/Nginx proxy settings. The API must validate CSRF on every state-changing browser request.

## RBAC

Use `UserRole = 'USER' | 'MODERATOR' | 'ADMIN'` in the frontend. The UI may render role labels and hide controls, but it is not a security boundary. Implement NestJS guards/decorators on all protected routes:

- USER: own account, bookmarks, practice attempts and subscriptions.
- MODERATOR: only explicitly granted review/moderation workflows.
- ADMIN: question/content management, category management, package configuration and platform administration.

Do not return administrator or moderator data to a normal student merely because a UI route is hidden.

## SSLCommerz checkout and verification

Expected initiation response:

```ts
{
  redirectUrl: string;       // hosted SSLCommerz checkout URL
  transactionId?: string;
}
```

The frontend only redirects to the hosted HTTPS checkout URL returned by the trusted backend. Keep store ID, store password, signing secrets and all payment credentials on NestJS server environment variables.

The NestJS backend must:

1. Create a unique transaction and pending payment record in Prisma before redirecting.
2. Initiate SSLCommerz server-to-server and return the hosted checkout URL.
3. Receive success/fail/cancel redirects and IPN/webhook callbacks.
4. Validate the transaction with SSLCommerz on the server; verify amount, currency, transaction ID, status and order/package ownership.
5. Make payment status idempotent and update subscription entitlements only after successful validation.
6. Return a server-verified status from `/payments/sslcommerz/transactions/:tranId/status`.

A browser success redirect is not proof of payment. The `/payment/return` page deliberately queries the backend and does not display success until the API reports `VALID`.
