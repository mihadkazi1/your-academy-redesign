import type {
  ApiEnvelope,
  CheckoutResponse,
  ExamCategory,
  ExamPayload,
  ExamSubmissionResult,
  ExamSummary,
  NewspaperColumn,
  PlatformStats,
  PublicSearchResult,
  QuestionCollection,
  QuestionCollectionDetail,
  SubscriptionPackage,
  User,
} from '@/types/academy';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '');

export const apiPaths = {
  me: '/auth/me',
  login: '/auth/login',
  register: '/auth/register',
  passwordResetRequest: '/auth/password/reset-request',
  logout: '/auth/logout',
  stats: '/public/stats',
  examCategories: '/public/exam-categories',
  preliCollections: '/question-banks/preli',
  writtenCollections: '/question-banks/written',
  modelTests: '/exams/model-tests',
  quizzes: '/exams/quizzes',
  packages: '/subscriptions/packages',
  newspaperColumns: '/newspaper-columns',
  checkout: '/payments/sslcommerz/initiate',
} as const;

export class ApiClientError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status = 500, code?: string) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

function readCsrfCookie(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const candidates = ['csrf_token', 'csrfToken', 'XSRF-TOKEN'];
  for (const candidate of candidates) {
    const match = document.cookie
      .split('; ')
      .find((part) => part.startsWith(`${candidate}=`));
    if (match) return decodeURIComponent(match.slice(candidate.length + 1));
  }
  return undefined;
}

function unwrap<T>(payload: T | ApiEnvelope<T>): T {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as ApiEnvelope<T>).data;
  }
  return payload as T;
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiClientError(
      'API is not configured. Set NEXT_PUBLIC_API_BASE_URL in the environment.',
      503,
      'API_NOT_CONFIGURED',
    );
  }

  const method = (init.method ?? 'GET').toUpperCase();
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');
  if (init.body && !(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  // JWT access/refresh tokens must remain HttpOnly cookies managed by the API.
  // The readable CSRF cookie is copied to the header for unsafe HTTP methods.
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrf = readCsrfCookie();
    if (csrf) headers.set('X-CSRF-Token', csrf);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, {
      ...init,
      method,
      headers,
      credentials: 'include',
      cache: 'no-store',
    });
  } catch {
    throw new ApiClientError('Could not connect to the Your Academy API.', 0, 'NETWORK_ERROR');
  }

  const contentType = response.headers.get('content-type') ?? '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => '');

  if (!response.ok) {
    const body = payload as { message?: string | string[]; code?: string } | null;
    const message = Array.isArray(body?.message)
      ? body.message.join(', ')
      : body?.message || `Request failed (${response.status}).`;
    throw new ApiClientError(message, response.status, body?.code);
  }

  return unwrap(payload as T | ApiEnvelope<T>);
}


export async function requestPasswordReset(email: string): Promise<{ message: string }> {
  return apiFetch<{ message: string }>(apiPaths.passwordResetRequest, {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    return await apiFetch<User>(apiPaths.me);
  } catch (error) {
    if (error instanceof ApiClientError && [401, 403, 503].includes(error.status)) return null;
    throw error;
  }
}

export async function getPlatformStats(): Promise<PlatformStats | null> {
  try {
    return await apiFetch<PlatformStats>(apiPaths.stats);
  } catch {
    return null;
  }
}

export async function getExamCategories(): Promise<ExamCategory[] | null> {
  try {
    return await apiFetch<ExamCategory[]>(apiPaths.examCategories);
  } catch {
    return null;
  }
}

export async function getQuestionCollections(kind: 'preli' | 'written'): Promise<QuestionCollection[] | null> {
  try {
    return await apiFetch<QuestionCollection[]>(kind === 'preli' ? apiPaths.preliCollections : apiPaths.writtenCollections);
  } catch {
    return null;
  }
}

export async function searchPublicContent(query: string): Promise<PublicSearchResult[] | null> {
  try {
    return await apiFetch<PublicSearchResult[]>(`/public/search?q=${encodeURIComponent(query)}`);
  } catch {
    return null;
  }
}

export async function getExamList(kind: 'model-test' | 'quiz'): Promise<ExamSummary[] | null> {
  try {
    return await apiFetch<ExamSummary[]>(kind === 'model-test' ? apiPaths.modelTests : apiPaths.quizzes);
  } catch {
    return null;
  }
}

export async function getExam(id: string): Promise<ExamPayload | null> {
  try {
    return await apiFetch<ExamPayload>(`/exams/${encodeURIComponent(id)}`);
  } catch {
    return null;
  }
}

export async function getSubscriptionPackages(): Promise<SubscriptionPackage[] | null> {
  try {
    return await apiFetch<SubscriptionPackage[]>(apiPaths.packages);
  } catch {
    return null;
  }
}

export async function initiateCheckout(packageId: string): Promise<CheckoutResponse> {
  return apiFetch<CheckoutResponse>(apiPaths.checkout, {
    method: 'POST',
    body: JSON.stringify({ packageId, provider: 'SSLCOMMERZ' }),
  });
}

export async function submitExam(
  examId: string,
  answers: Record<string, string>,
  negativeMarking: boolean,
): Promise<ExamSubmissionResult> {
  return apiFetch<ExamSubmissionResult>(`/exams/${encodeURIComponent(examId)}/submissions`, {
    method: 'POST',
    body: JSON.stringify({ answers, negativeMarking }),
  });
}

export async function getNewspaperColumns(): Promise<NewspaperColumn[] | null> {
  try {
    return await apiFetch<NewspaperColumn[]>(apiPaths.newspaperColumns);
  } catch {
    return null;
  }
}

export async function getCollectionDetail(kind: 'preli' | 'written', id: string): Promise<QuestionCollectionDetail | null> {
  try {
    return await apiFetch<QuestionCollectionDetail>(`/question-banks/${kind}/${encodeURIComponent(id)}`);
  } catch {
    return null;
  }
}

export async function getNewspaperColumn(id: string): Promise<NewspaperColumn | null> {
  try {
    return await apiFetch<NewspaperColumn>(`/newspaper-columns/${encodeURIComponent(id)}`);
  } catch {
    return null;
  }
}
