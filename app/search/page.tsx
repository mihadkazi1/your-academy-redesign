import type { Metadata } from 'next';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { SearchResultPreview } from '@/components/HomeSections';
export const metadata: Metadata = { title: 'সার্চ' };
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  return <div className="info-page"><span className="eyebrow"><span className="eyebrow-line" />অনুসন্ধান</span><h1 className="bangla">সার্চ ফলাফল</h1><p className="info-page-lead bangla">আপনার খোঁজার বিষয়: <strong>{q || 'কোনো শব্দ দেওয়া হয়নি'}</strong></p><div className="faq-placeholder"><Search size={23} /><SearchResultPreview query={q} /><Link href="/preli-question-bank" className="text-link">প্রিলি প্রশ্নব্যাংক দেখুন</Link></div></div>;
}
