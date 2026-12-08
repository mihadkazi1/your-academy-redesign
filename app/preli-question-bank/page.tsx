import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { QuestionBankExplorer } from '@/components/QuestionBankExplorer';
import { preliCollections } from '@/data/academyData';

export const metadata: Metadata = { title: 'প্রিলি প্রশ্নব্যাংক' };

export default async function PreliQuestionBankPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const params = await searchParams;
  const initialCategory = params.category ?? 'all';
  return (
    <div className="page-shell">
      <section className="page-hero page-hero-compact"><div className="container-wide page-hero-content"><div className="breadcrumb"><Link href="/">হোম</Link><span>/</span><span>প্রিলি প্রশ্নব্যাংক</span></div><span className="eyebrow"><span className="eyebrow-line" />প্রিলি প্রশ্নব্যাংক</span><h1 className="bangla">বিসিএস, ব্যাংক, পেট্রোবাংলা, এনএসআই, পিএসসি সহ বিভিন্ন মন্ত্রণালয়ের পরীক্ষার প্রশ্ন এক জায়গায়</h1><p className="bangla">সব উপবিভাগ থেকে নিজের প্রয়োজন অনুযায়ী প্রশ্ন দেখতে পারবেন। সাল নির্বাচন করলে সালভিত্তিক প্রশ্ন দেখা যাবে। সাল ও বিভাগ একসঙ্গে নির্বাচন করলে নির্দিষ্ট সালের সংশ্লিষ্ট প্রশ্নগুলো পাওয়া যাবে।</p><div className="page-hero-tags"><span><BookOpen size={15} /> প্রকাশিত বহুনির্বাচনী প্রশ্ন</span><span><ShieldCheck size={15} /> প্রশ্নের উৎসভিত্তিক সংকলন</span><Link href="/login">পরীক্ষা দিতে লগইন করুন <ArrowRight size={14} /></Link></div></div></section>
      <section className="container-wide question-page-content"><div className="question-page-summary"><div><span className="eyebrow"><span className="eyebrow-line" />প্রশ্ন সংকলন খুঁজুন</span><h2 className="bangla">প্রিলি প্রশ্ন সংকলন</h2><p className="bangla">পরীক্ষা, পদ, বিভাগ ও সাল অনুযায়ী প্রশ্ন খুঁজে নিন।</p></div><div className="question-total-pill"><strong className="latin">42,893</strong><span>প্রকাশিত বহুনির্বাচনী প্রশ্ন</span></div></div><QuestionBankExplorer kind="preli" initialItems={preliCollections} initialCategory={initialCategory} initialSearch={params.q ?? ''} /></section>
    </div>
  );
}
