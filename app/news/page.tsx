import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Newspaper } from 'lucide-react';
import { NewsLibrary } from '@/components/NewsLibrary';
export const metadata: Metadata = { title: 'পত্রিকার গুরুত্বপূর্ণ কলাম' };
export default function NewsPage() {
  return <div className="page-shell"><section className="page-hero page-hero-compact"><div className="container-wide page-hero-content"><div className="breadcrumb"><Link href="/">হোম</Link><span>/</span><span>পত্রিকার গুরুত্বপূর্ণ কলাম</span></div><span className="eyebrow"><span className="eyebrow-line" />পত্রিকার গুরুত্বপূর্ণ কলাম</span><h1 className="bangla">পত্রিকার গুরুত্বপূর্ণ কলাম</h1><p className="bangla">চাকরির পরীক্ষার প্রস্তুতির জন্য প্রকাশিত পত্রিকার গুরুত্বপূর্ণ কলাম ও পিডিএফ এক জায়গায় পড়ুন।</p><div className="page-hero-tags"><span><Newspaper size={15} /> প্রকাশিত সংবাদপত্রের কলাম ও পিডিএফ</span><span>লগইন ছাড়াই পড়ুন</span><Link href="/faq">সহায়তা <ArrowUpRight size={14} /></Link></div></div></section><div className="container-wide"><NewsLibrary /></div></div>;
}
