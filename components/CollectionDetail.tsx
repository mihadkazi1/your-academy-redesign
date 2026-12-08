'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarDays, FileQuestion, FileText, ShieldCheck } from 'lucide-react';
import { getCollectionDetail } from '@/lib/api-client';
import { formatBanglaDate, formatNumber } from '@/lib/format';
import type { QuestionBankKind, QuestionCollectionDetail } from '@/types/academy';

export function CollectionDetail({ kind, id }: { kind: QuestionBankKind; id: string }) {
  const [item, setItem] = useState<QuestionCollectionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    getCollectionDetail(kind, id).then((result) => { if (active) setItem(result); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [kind, id]);

  const backHref = kind === 'preli' ? '/preli-question-bank' : '/written-question-bank';
  return (
    <div className="collection-detail-page">
      <div className="collection-detail-top"><Link href={backHref}><ArrowLeft size={16} /> সব {kind === 'preli' ? 'প্রিলি' : 'লিখিত'} সংকলন</Link><span className="status-badge"><span className="status-dot" /> প্রকাশিত প্রশ্ন সংকলন</span></div>
      {loading ? <div className="exam-loading"><span className="loading-spinner" />সংকলনের তথ্য লোড হচ্ছে...</div> : item ? (
        <>
          <section className="collection-detail-hero"><span className="eyebrow"><span className="eyebrow-line" />{kind === 'preli' ? 'প্রিলি প্রশ্নব্যাংক' : 'লিখিত প্রশ্নব্যাংক'}</span><h1 className="bangla">{item.title}</h1>{item.description && <p className="bangla">{item.description}</p>}<div className="collection-detail-stats"><span><CalendarDays size={15} />{formatBanglaDate(item.date)}</span><span><FileQuestion size={15} />{item.questionCount ? `${formatNumber(item.questionCount)}টি প্রশ্ন` : 'প্রশ্নসংখ্যা প্রকাশিত হয়নি'}</span></div></section>
          {item.questions?.length ? <section className="detail-question-list">{item.questions.map((question, index) => <article key={question.id} className="detail-question"><span>প্রশ্ন {formatNumber(index + 1)}</span><h2 className="bangla">{question.prompt}</h2><div>{question.options.map((option) => <p key={option.key} className="bangla"><b>{option.key}</b> {option.label}</p>)}</div>{question.explanation && <details><summary>ব্যাখ্যা দেখুন</summary><p className="bangla">{question.explanation}</p></details>}</article>)}</section> : <div className="catalog-empty"><FileText size={25} /><h2 className="bangla">প্রশ্নের বিস্তারিত লোড করার অপেক্ষায়</h2><p className="bangla">সংকলনের শিরোনাম ও প্রকাশের তারিখ পাওয়া গেছে। প্রশ্ন, উত্তর ও ব্যাখ্যা মূল প্রশ্ন সংকলন থেকে যুক্ত হবে।</p></div>}
          <div className="collection-detail-actions"><Link href={backHref} className="button button-secondary">ফিরে যান</Link><Link href="/login" className="button button-primary">পরীক্ষা দিন <ArrowUpRight size={16} /></Link></div>
          <p className="prototype-disclaimer"><ShieldCheck size={15} /> এই পৃষ্ঠার বিষয়বস্তু প্রকৃত প্রশ্ন, বিকল্প, সঠিক উত্তর ও ব্যাখ্যা যুক্ত হলে এখানে দেখানো হবে।</p>
        </>
      ) : <div className="catalog-empty"><h2 className="bangla">এই সংকলনের বিস্তারিত পাওয়া যায়নি</h2><p className="bangla">সংকলনটি সরানো হয়ে থাকতে পারে অথবা সংকলনটি আর পাওয়া যাচ্ছে না।</p><Link href={backHref} className="button button-primary">সংকলনের তালিকায় ফিরুন</Link></div>}
    </div>
  );
}
