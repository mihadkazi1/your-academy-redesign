import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileText, PenLine } from 'lucide-react';
import { QuestionBankExplorer } from '@/components/QuestionBankExplorer';
import { writtenCollections } from '@/data/academyData';

export const metadata: Metadata = { title: 'লিখিত প্রশ্নব্যাংক' };

export default function WrittenQuestionBankPage() {
  return (
    <div className="page-shell">
      <section className="page-hero page-hero-compact"><div className="container-wide page-hero-content"><div className="breadcrumb"><Link href="/">হোম</Link><span>/</span><span>লিখিত প্রশ্নব্যাংক</span></div><span className="eyebrow"><span className="eyebrow-line" />লিখিত প্রশ্নব্যাংক</span><h1 className="bangla">বিসিএস, ব্যাংক, পেট্রোবাংলা, এনএসআই, পিএসসি ও ৯ম–২০তম গ্রেডের লিখিত পরীক্ষার প্রশ্ন এক জায়গায়</h1><p className="bangla">লিখিত প্রশ্নব্যাংক ৯ম–২০তম গ্রেড এবং পদভিত্তিকভাবে সাজানো। এখানে প্রকাশিত প্রশ্ন সংকলন এক জায়গা থেকে খুঁজে নিতে পারবেন।</p><div className="page-hero-tags"><span><PenLine size={15} /> লিখিত প্রশ্ন ও উত্তর</span><span><FileText size={15} /> পদভিত্তিক সংকলন</span><Link href="/login">প্রস্তুতি শুরু করুন <ArrowRight size={14} /></Link></div></div></section>
      <section className="container-wide question-page-content"><div className="question-page-summary"><div><span className="eyebrow"><span className="eyebrow-line" />লিখিত প্রশ্ন সংকলন খুঁজুন</span><h2 className="bangla">প্রকাশিত লিখিত প্রশ্ন সংকলন</h2><p className="bangla">নিয়োগ পরীক্ষা ও পদের নাম দিয়ে লিখিত প্রশ্ন খুঁজুন।</p></div><div className="question-total-pill"><strong className="bangla">লিখিত</strong><span>প্রশ্নব্যাংক</span></div></div><QuestionBankExplorer kind="written" initialItems={writtenCollections} /></section>
    </div>
  );
}
