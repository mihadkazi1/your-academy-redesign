'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ClipboardList, Clock3, FileQuestion, Info, Search, ShieldCheck } from 'lucide-react';
import { getExamList } from '@/lib/api-client';
import { formatNumber } from '@/lib/format';
import type { ExamSummary } from '@/types/academy';

const instructions = [
  'পছন্দের পরীক্ষা খুঁজে নিন অথবা বিভাগ অনুযায়ী তালিকা ছেঁকে নিন।',
  'পরীক্ষা শুরু করার আগে সময়সীমা ও নিয়মগুলো পড়ে নিন।',
  'প্রতিটি প্রশ্নের জন্য ক, খ, গ অথবা ঘ—একটি উত্তর বেছে নিন।',
  'কোনো প্রশ্নের উত্তর না দিলে, জমা দেওয়ার আগে তা যাচাই করুন।',
  'পরীক্ষা শেষে নম্বর, সঠিক-ভুল উত্তরের হিসাব এবং প্রকাশিত ব্যাখ্যা দেখুন।',
];

export function ExamHub({ kind }: { kind: 'model-test' | 'quiz' }) {
  const isQuiz = kind === 'quiz';
  const [items, setItems] = useState<ExamSummary[] | null>(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getExamList(kind).then((data) => { if (active) setItems(data); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [kind]);

  const filtered = (items ?? []).filter((item) => {
    const textMatch = `${item.title} ${item.category ?? ''}`.toLowerCase().includes(query.toLowerCase());
    return textMatch && (category === 'all' || item.category === category);
  });
  const categories = [...new Set((items ?? []).map((item) => item.category).filter((value): value is string => Boolean(value)))];

  return (
    <div className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="container-wide page-hero-content">
          <div className="breadcrumb"><Link href="/">হোম</Link><span>/</span><span>{isQuiz ? 'দৈনিক কুইজ' : 'মডেল টেস্ট'}</span></div>
          <span className="eyebrow"><span className="eyebrow-line" />{isQuiz ? 'দৈনিক কুইজ' : 'মডেল টেস্ট'}</span>
          <h1 className="bangla">{isQuiz ? 'নিয়মিত কুইজে যাচাই করুন প্রস্তুতি' : 'বাস্তব পরীক্ষার প্রস্তুতি নিন মডেল টেস্টে'}</h1>
          <p className="bangla">{isQuiz ? 'প্রকাশিত কুইজে অংশ নিন, সময়ের মধ্যে উত্তর দিন এবং নিজের প্রস্তুতি যাচাই করুন।' : 'পরীক্ষার পরিবেশে সময় ধরে মডেল টেস্ট দিন। নিজের প্রস্তুতি যাচাই করুন এবং দুর্বলতা খুঁজে বের করুন।'}</p>
          <div className="page-hero-tags"><span><Clock3 size={15} /> সময়ভিত্তিক পরীক্ষা</span><span><ClipboardList size={15} /> ক–ঘ উত্তর পদ্ধতি</span><span><ShieldCheck size={15} /> ফলাফল ও ব্যাখ্যা</span></div>
        </div>
      </section>

      <section className="container-wide exam-hub-content">
        <div className="exam-instructions-panel">
          <div className="exam-instructions-heading"><span className="section-icon"><Info size={20} /></span><div><h2 className="bangla">{isQuiz ? 'কুইজ কীভাবে দেবেন' : 'মডেল টেস্ট কীভাবে দেবেন'}</h2><p className="bangla">পরীক্ষা শুরু করার আগে ধাপগুলো জেনে নিন।</p></div></div>
          <div className="instruction-steps">{instructions.map((step, index) => <div className="instruction-step" key={step}><span>{formatNumber(index + 1)}</span><p className="bangla">{step}</p></div>)}</div>
        </div>

        <div className="catalog-heading"><div><span className="eyebrow"><span className="eyebrow-line" />প্রকাশিত পরীক্ষা</span><h2 className="bangla">{isQuiz ? 'প্রকাশিত কুইজসমূহ' : 'প্রকাশিত মডেল টেস্টসমূহ'}</h2><p className="bangla">প্রকাশিত পরীক্ষার তালিকা থেকে আপনার পছন্দের পরীক্ষা বেছে নিন।</p></div><Link href="/preli-question-bank" className="text-link">প্রশ্নব্যাংক দেখুন <ArrowUpRight size={15} /></Link></div>
        <div className="catalog-toolbar"><label className="explorer-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="পরীক্ষার নাম দিয়ে খুঁজুন..." /></label><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="পরীক্ষার বিভাগ"><option value="all">সব বিভাগ</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>

        {loading ? <div className="exam-loading"><span className="loading-spinner" />পরীক্ষার তালিকা লোড হচ্ছে...</div> : filtered.length > 0 ? (
          <div className="exam-catalog-grid">{filtered.map((item) => <article key={item.id} className="exam-catalog-card"><span className="exam-card-icon"><FileQuestion size={21} /></span><span className="exam-card-category">{item.category ?? (isQuiz ? 'কুইজ' : 'মডেল টেস্ট')}</span><h3 className="bangla">{item.title}</h3><div className="exam-card-meta"><span><FileQuestion size={14} />{item.questionCount ? `${formatNumber(item.questionCount)}টি প্রশ্ন` : 'প্রশ্নসংখ্যা উল্লেখ নেই'}</span><span><Clock3 size={14} />{item.durationMinutes ? `${formatNumber(item.durationMinutes)} মিনিট` : 'সময় উল্লেখ নেই'}</span></div><Link href={`/${isQuiz ? 'quiz' : 'model-test'}/${encodeURIComponent(item.id)}`} className="button button-secondary button-block">পরীক্ষা শুরু করুন <ArrowRight size={16} /></Link></article>)}</div>
        ) : (
          <div className="catalog-empty"><span className="catalog-empty-icon"><ClipboardList size={25} /></span><h3 className="bangla">{query || category !== 'all' ? 'কোনো পরীক্ষা পাওয়া যায়নি' : 'প্রকাশিত পরীক্ষার তালিকা সংযুক্ত হলে এখানে দেখানো হবে'}</h3><p className="bangla">{query || category !== 'all' ? 'সার্চ বা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।' : 'মূল পরীক্ষার তালিকা যুক্ত হলে মডেল টেস্ট ও কুইজ এখানে দেখানো হবে।'}</p><Link href={`/${isQuiz ? 'quiz' : 'model-test'}/demo`} className="button button-primary">ইন্টারফেস প্রিভিউ দেখুন <ArrowUpRight size={16} /></Link></div>
        )}

        <div className="exam-demo-note"><ShieldCheck size={17} /><p className="bangla">প্রিভিউ পরীক্ষাটি শুধু নতুন পরীক্ষার ইন্টারফেস দেখানোর জন্য। প্রকৃত পরীক্ষার প্রশ্ন, সময়, নম্বর ও নেগেটিভ মার্কিং মূল পরীক্ষার তথ্যভান্ডার থেকে পরিচালিত হবে।</p></div>
      </section>
    </div>
  );
}
