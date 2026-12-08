'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { getNewspaperColumn } from '@/lib/api-client';
import { formatBanglaDate } from '@/lib/format';
import type { NewspaperColumn } from '@/types/academy';

export function NewsDetail({ id }: { id: string }) {
  const [item, setItem] = useState<NewspaperColumn | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { let active = true; getNewspaperColumn(id).then((data) => { if (active) setItem(data); }).finally(() => { if (active) setLoaded(true); }); return () => { active = false; }; }, [id]);
  return <div className="account-page"><Link href="/news" className="exam-back"><ArrowLeft size={16} /> সব কলাম</Link>{!loaded ? <div className="exam-loading"><span className="loading-spinner" />কলাম লোড হচ্ছে...</div> : item ? <article className="news-detail-card"><span className="news-document-icon"><FileText size={22} /></span><span className="eyebrow">পত্রিকার কলাম</span><h1 className="bangla">{item.title}</h1><p>{formatBanglaDate(item.date)}</p>{item.summary && <p className="bangla">{item.summary}</p>}{item.pdfUrl ? <a className="button button-primary" href={item.pdfUrl} target="_blank" rel="noreferrer">পিডিএফ খুলুন <ArrowUpRight size={16} /></a> : <p className="bangla">এই কলামের পিডিএফের লিংক এখনো যুক্ত করা হয়নি।</p>}</article> : <div className="catalog-empty"><h2 className="bangla">কলামটি পাওয়া যায়নি</h2><Link href="/news" className="button button-primary">কলামের তালিকায় ফিরুন</Link></div>}</div>;
}
