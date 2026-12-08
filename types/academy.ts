export type UserRole = 'USER' | 'MODERATOR' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  role: UserRole;
  avatarUrl?: string | null;
}

export interface ApiErrorPayload {
  statusCode?: number;
  message?: string | string[];
  error?: string;
  code?: string;
}

export interface ApiEnvelope<T> {
  data: T;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PlatformStats {
  publishedMcqs: number;
  collections: number;
  examCategories: number;
  newspaperColumns: number;
  writtenPapers?: number;
  activeExaminees?: number;
}

export interface ExamCategory {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  type: 'preli' | 'written' | 'both';
  questionCount?: number | null;
  icon: 'landmark' | 'bank' | 'teacher' | 'book' | 'shield' | 'building' | 'layers';
}

export interface QuestionCollection {
  id?: string;
  slug?: string;
  title: string;
  date: string;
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

export interface QuestionCollectionDetail extends QuestionCollection {
  description?: string;
  questions?: Question[];
}

export interface AnswerOption {
  key: 'A' | 'B' | 'C' | 'D';
  label: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: AnswerOption[];
  correctAnswer?: AnswerOption['key'];
  explanation?: string;
  subject?: string;
  marks?: number;
  negativeMarks?: number;
}

export interface ExamSummary {
  id: string;
  title: string;
  category?: string;
  examType: 'model-test' | 'quiz';
  questionCount?: number;
  durationMinutes?: number;
  totalMarks?: number;
  publishedAt?: string;
}

/** Correct answers and explanations are withheld from a live exam payload. */
export type ExamQuestion = Omit<Question, 'correctAnswer' | 'explanation'>;

export interface ExamPayload extends ExamSummary {
  questions: ExamQuestion[];
  negativeMarkingEnabled?: boolean;
  negativeMarksPerWrongAnswer?: number;
}

export interface ExamQuestionReview {
  questionId: string;
  selectedAnswer?: AnswerOption['key'];
  correctAnswer: AnswerOption['key'];
  isCorrect: boolean;
  explanation?: string;
  awardedMarks?: number;
}

export interface ExamSubmissionResult {
  submissionId?: string;
  score: number;
  totalMarks: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  questionReviews: ExamQuestionReview[];
}

export interface NewspaperColumn {
  id?: string;
  title: string;
  date: string;
  summary?: string | null;
  pdfUrl?: string | null;
  language?: 'bn' | 'en' | 'mixed';
}

export interface PublicSearchResult {
  id: string;
  title: string;
  kind: 'preli' | 'written' | 'news';
  date?: string;
  href: string;
  snippet?: string;
}

export interface SubscriptionPackage {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: 'BDT';
  billingPeriod: 'monthly' | 'yearly' | 'one-time' | 'free';
  features: string[];
  recommended?: boolean;
  active?: boolean;
}

export interface CheckoutResponse {
  redirectUrl: string;
  transactionId?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  body: string;
}

export type QuestionBankKind = 'preli' | 'written';
