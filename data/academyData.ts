import type {
  ExamCategory,
  NewspaperColumn,
  PlatformStats,
  Question,
  QuestionCollection,
  WorkflowStep,
} from '@/types/academy';

/**
 * Publicly visible baseline values captured from youracademy.com.bd on 7 Dec 2026.
 * Live API values should replace these as soon as the NestJS API is connected.
 */
export const publicStats: PlatformStats = {
  publishedMcqs: 42_893,
  collections: 499,
  examCategories: 2,
  newspaperColumns: 23,
};

export const navigation = [
  { label: 'হোম', href: '/' },
  { label: 'প্রিলি প্রশ্নব্যাংক', href: '/preli-question-bank' },
  { label: 'লিখিত প্রশ্নব্যাংক', href: '/written-question-bank' },
  { label: 'মডেল টেস্ট', href: '/model-test' },
  { label: 'দৈনিক কুইজ', href: '/quiz' },
  { label: 'পত্রিকার গুরুত্বপূর্ণ কলাম', href: '/news' },
  { label: 'চাকরি', href: '/jobs' },
];

export const examCategories: ExamCategory[] = [
  { slug: 'bcs', title: 'বিসিএস', shortTitle: 'বিসিএস', description: 'প্রিলিমিনারি ও লিখিত প্রস্তুতি', type: 'both', icon: 'landmark' },
  { slug: 'bank', title: 'ব্যাংক নিয়োগ', shortTitle: 'ব্যাংক', description: 'অফিসার, সিনিয়র অফিসারসহ ব্যাংক নিয়োগ', type: 'both', icon: 'bank' },
  { slug: 'primary', title: 'প্রাথমিক শিক্ষক', shortTitle: 'প্রাথমিক', description: 'সহকারী শিক্ষক নিয়োগ প্রস্তুতি', type: 'preli', icon: 'teacher' },
  { slug: 'ntrca', title: 'শিক্ষক নিবন্ধন', shortTitle: 'শিক্ষক নিবন্ধন', description: 'শিক্ষক নিবন্ধন পরীক্ষা', type: 'both', icon: 'teacher' },
  { slug: 'petrobangla', title: 'পেট্রোবাংলা', shortTitle: 'পেট্রোবাংলা', description: 'পেট্রোবাংলা ও অধীনস্থ প্রতিষ্ঠানের নিয়োগ', type: 'both', icon: 'building' },
  { slug: 'nsi', title: 'এনএসআই', shortTitle: 'এনএসআই', description: 'জাতীয় নিরাপত্তা গোয়েন্দা সংস্থার নিয়োগ', type: 'preli', icon: 'shield' },
  { slug: 'psc', title: 'পিএসসি নিয়োগ', shortTitle: 'পিএসসি', description: 'পিএসসির অধীনে বিভিন্ন নিয়োগ পরীক্ষা', type: 'both', icon: 'landmark' },
  { slug: 'grade-9-20', title: '৯ম–২০তম গ্রেড', shortTitle: '৯ম–২০তম গ্রেড', description: 'বিভিন্ন মন্ত্রণালয় ও সরকারি দপ্তরের নিয়োগ', type: 'both', icon: 'layers' },
];

export const writtenCategories = [
  'সাঁটমুদ্রাক্ষরিক কাম কম্পিউটার অপারেটর',
  'সহকারী পরিচালক',
  'জেলা প্রশাসকের কার্যালয়',
  'চিফ জুডিশিয়াল ম্যাজিস্ট্রেট ও জেলা এবং দায়রা জজ আদালত',
  'অন্যান্য লিখিত পরীক্ষা',
];

export const preliCollections: QuestionCollection[] = [
  { date: '2026-12-04', title: 'বাংলাদেশ বেসামরিক বিমান চলাচল কর্তৃপক্ষের নিয়োগ পরীক্ষার বহুনির্বাচনী প্রশ্ন ও সমাধান — কর্মকর্তা (৯ম গ্রেড)', kind: 'preli', id: '7f56641b-4202-4c71-8866-5e3b8d4d656c' },
  { date: '2026-11-27', title: 'বাংলাদেশ বেসামরিক বিমান চলাচল কর্তৃপক্ষ সিনিয়র অফিসার', kind: 'preli', id: '059c065b-c713-46a5-a4a5-a7ef8dea6663' },
  { date: '2026-11-14', title: 'মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর.', kind: 'preli' },
  { date: '2026-11-14', title: 'বাংলাদেশ জুডিশিয়াল সার্ভিস কমিশন', kind: 'preli' },
  { date: '2026-11-13', title: 'সমন্বিত ব্যাংক অফিসার - সিনিয়র অফিসার', kind: 'preli' },
  { date: '2026-11-13', title: 'সিকিউরিটি প্রিন্টিং প্রেস, অফিসার (জেনারেল)', kind: 'preli' },
  { date: '2026-11-13', title: 'প্রতিরক্ষা মন্ত্রণালয় সহকারী পরিচালক (নন টেকনিক্যাল)', kind: 'preli' },
  { date: '2026-11-13', title: 'প্রতিরক্ষা মন্ত্রণালয়', kind: 'preli' },
  { date: '2026-11-11', title: 'স্থানীয় সরকার প্রকৌশল অধিদপ্তর', kind: 'preli' },
  { date: '2026-11-06', title: 'সিকিউরিটি প্রিন্টিং প্রেস, সহকারী ব্যবস্থাপক (জেনারেল)', kind: 'preli' },
  { date: '2026-11-06', title: 'মুদ্রণ ও প্রকাশনা অধিদপ্তর', kind: 'preli' },
  { date: '2026-11-05', title: 'সড়ক ও জনপথ অধিদপ্তর আরবরিকালচার সেকশন অফিসার', kind: 'preli' },
  { date: '2026-11-05', title: 'সড়ক ও জনপথ অধিদপ্তর', kind: 'preli' },
  { date: '2026-10-31', title: '১৯তম বিজেএস পরীক্ষা', kind: 'preli' },
  { date: '2026-10-30', title: 'মুদ্রণ ও প্রকাশনা অধিদপ্তর ( অফিস সহায়ক )', kind: 'preli' },
  { date: '2026-10-30', title: 'মুদ্রণ ও প্রকাশনা অধিদপ্তর (অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক)', kind: 'preli' },
  { date: '2026-10-29', title: 'পিএসসি, সাধারণ পুলের আওতায় বিভিন্ন মন্ত্রণালয় দপ্তর', kind: 'preli' },
  { date: '2026-10-28', title: 'প্রতিরক্ষা মন্ত্রণালয় (সাইফার অফিসার)', kind: 'preli' },
  { date: '2026-10-28', title: 'প্রতিরক্ষা মন্ত্রণালয় (সহকারী সাইফার অফিসার)', kind: 'preli' },
  { date: '2026-10-16', title: 'যুব উন্নয়ন অধিদপ্তর', kind: 'preli' },
];

export const writtenCollections: QuestionCollection[] = [
  { date: '2026-11-27', title: 'মুদ্রণ ও প্রকাশনা অধিদপ্তর — অফিস সহায়ক-নিরাপত্তা প্রহরী', kind: 'written', id: '8c20a6fd-4889-4912-aa7b-2e66c87442bd' },
  { date: '2026-11-27', title: 'মুদ্রণ ও প্রকাশনা অধিদপ্তর — অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক-হিসাব সহকারী', kind: 'written' },
  { date: '2026-11-13', title: 'পেটেন্ট অফিসের লিখিত প্রশ্ন — ধারাবাহিক বিন্যাস', kind: 'written' },
  { date: '2026-11-13', title: 'পেটেন্ট, শিল্প-নকশা ও ট্রেডমার্কস অধিদপ্তর', kind: 'written' },
  { date: '2026-11-13', title: 'কর অঞ্চল-২, চট্টগ্রাম', kind: 'written' },
  { date: '2026-10-30', title: 'বাংলাদেশ চা বোর্ড - অফিস সহকারী', kind: 'written' },
  { date: '2026-10-30', title: 'কাস্টমস, এক্সাইজ ও ভ্যাট কমিশনারেট, রংপুর - অফিস সহায়ক', kind: 'written' },
  { date: '2026-10-26', title: 'পিএসসি (সরকারী কর্মচারী হাসপাতাল) - সহকারী রেজিস্ট্রার', kind: 'written' },
  { date: '2026-10-23', title: 'বাংলাদেশ পরমাণু কৃষি গবেষণা ইনস্টিটিউট - উচ্চমান সহকারী', kind: 'written' },
  { date: '2026-10-16', title: 'জেলা প্রশাসকের কার্যালয়, কক্সবাজার - অফিস সহকারী', kind: 'written' },
  { date: '2026-10-12', title: 'খাদ্য অধিদপ্তর - আঞ্চলিক রক্ষণাবেক্ষণ কর্মকর্তা (সিভিল)', kind: 'written' },
  { date: '2026-10', title: 'লিখিত পরীক্ষা (মাতামুহুরী) - ইলেকট্রিক্যাল-ইলেকট্রনিক্স', kind: 'written' },
  { date: '2026-10', title: 'লিখিত পরীক্ষা (তুরাগ) - প্রাসঙ্গিক টেকনিক্যাল', kind: 'written' },
  { date: '2026-10-09', title: 'জাতীয় পেনশন কর্তৃপক্ষ - অফিস সহকারী', kind: 'written' },
  { date: '2026-10-09', title: 'জাতীয় পেনশন কর্তৃপক্ষ', kind: 'written' },
  { date: '2026-10-08', title: 'কারিগরি শিক্ষা ইঞ্জিনিয়ারিং কলেজ - ফিজিক্যাল এডুকেশন শিক্ষক', kind: 'written' },
  { date: '2026-10-03', title: 'বাংলাদেশ জুডিশিয়াল সার্ভিস কমিশন - বেঞ্চ সহকারী', kind: 'written' },
  { date: '2026-10-03', title: 'বাংলাদেশ জুডিশিয়াল সার্ভিস কমিশন', kind: 'written' },
  { date: '2026-10-02', title: 'জেলা প্রশাসকের কার্যালয়, রাঙ্গামাটি - কপিস্ট', kind: 'written' },
  { date: '2026-10-02', title: 'বাংলাদেশ নৌবাহিনী', kind: 'written' },
];

export const newspaperColumns: NewspaperColumn[] = [
  { date: '2026-12-04', title: '2026-12-04 আজকের পত্রিকার গুরুত্বপূর্ণ কলাম সমূহ', language: 'mixed' },
  { date: '2026-12-03', title: '2026-12-03 আজকের পত্রিকার গুরুত্বপূর্ণ কলাম সমূহ', language: 'mixed' },
  { date: '2026-12-02', title: '2026-12-02 আজকের পত্রিকার গুরুত্বপূর্ণ কলাম সমূহ', language: 'mixed' },
  { date: '2026-12-01', title: '2026-12-01 আজকের পত্রিকার গুরুত্বপূর্ণ কলাম সমূহ', language: 'mixed' },
];

export const workflow: WorkflowStep[] = [
  {
    number: '01',
    title: 'বিনামূল্যে প্রশ্ন অনুশীলন শুরু করুন',
    body: 'অ্যাকাউন্ট ছাড়াই ঘুরে দেখুন প্রিলি প্রশ্নব্যাংক ও পত্রিকার গুরুত্বপূর্ণ কলাম। নিজের প্রস্তুতির জন্য প্রয়োজনীয় প্রশ্ন খুঁজে নিন।',
  },
  {
    number: '02',
    title: 'অ্যাকাউন্ট খুলুন, শুরু হোক প্রস্তুতি',
    body: 'নাম, WhatsApp নম্বর ও পাসওয়ার্ড দিয়ে নিবন্ধন করুন। এরপর আপনার অ্যাকাউন্টে অনুশীলন ও শেখার অগ্রগতি সংরক্ষণ করতে পারবেন।',
  },
  {
    number: '03',
    title: 'অনুশীলন করুন, অগ্রগতি যাচাই করুন',
    body: 'সঠিক উত্তর ও বিস্তারিত ব্যাখ্যা দেখুন, সময় ধরে পরীক্ষা দিন, গুরুত্বপূর্ণ প্রশ্ন বুকমার্ক করুন এবং ড্যাশবোর্ডে নিজের প্রস্তুতির অগ্রগতি দেখুন।',
  },
];

export const whyAcademy = [
  'নিয়মিত হালনাগাদ প্রশ্নব্যাংক',
  'অধ্যায়ভিত্তিক বহুনির্বাচনী প্রশ্নের অনুশীলন',
  'পত্রিকার গুরুত্বপূর্ণ কলাম',
  'যতবার ইচ্ছা পরীক্ষা অনুশীলন',
  'নিয়মিত নতুন কনটেন্ট',
  'ফলাফল ও প্রস্তুতির অগ্রগতি',
];

/** A publicly displayed preview question. Its answer is used only in demo mode. */
export const previewQuestion: Question = {
  id: 'lahore-resolution-preview',
  prompt: 'ঐতিহাসিক লাহোর প্রস্তাব গৃহীত হয় কোন সালে?',
  options: [
    { key: 'A', label: '1947 সালে' },
    { key: 'B', label: '1952 সালে' },
    { key: 'C', label: '1940 সালে' },
    { key: 'D', label: '1936 সালে' },
  ],
  correctAnswer: 'C',
  explanation: 'ঐতিহাসিক লাহোর প্রস্তাব ১৯৪০ সালে গৃহীত হয়।',
  subject: 'বাংলাদেশ বিষয়াবলি',
};

export const privacyContents = [
  'ভূমিকা ও নীতির পরিধি',
  'আমরা যে তথ্য সংগ্রহ করি',
  'তথ্য সংগ্রহের পদ্ধতি',
  'ব্যক্তিগত তথ্য ব্যবহারের উদ্দেশ্য',
  'পরীক্ষা ও শেখার কার্যক্রমের তথ্য',
  'কুকি ও ব্রাউজারের সংরক্ষণব্যবস্থা',
  'তৃতীয় পক্ষের সেবা',
  'তথ্য সংরক্ষণ ও নিরাপত্তা',
  'তথ্য সংরক্ষণের মেয়াদ',
  'তথ্যের গোপনীয়তা-সংক্রান্ত অধিকার',
  'অ্যাকাউন্ট মুছে ফেলার অনুরোধ',
  'তথ্য আদান-প্রদান ও প্রকাশ',
  'শিশুদের গোপনীয়তা ও ন্যূনতম বয়স',
  'আন্তর্জাতিকভাবে তথ্য স্থানান্তর',
  'তথ্য প্রক্রিয়াকরণের আইনগত ভিত্তি',
  'গোপনীয়তা নীতির পরিবর্তন',
  'যোগাযোগ',
];
