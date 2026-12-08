'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, FileText, Search } from 'lucide-react';
import { newspaperColumns } from '@/data/academyData';
import { getNewspaperColumns } from '@/lib/api-client';
import { formatBanglaDate, formatNumber } from '@/lib/format';
import type { NewspaperColumn } from '@/types/academy';

export function NewsLibrary() {
  const [items, setItems] = useState<NewspaperColumn[]>(newspaperColumns);
  const [query, setQuery] = useState('');
  const [live, setLive] = useState(false);

  useEffect(() => {
    let active = true;
    getNewspaperColumns().then((data) => {
      if (active && data) {
        setItems(data);
        setLive(true);
      }
    });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => items.filter((item) => `${item.title} ${item.date}`.toLowerCase().includes(query.toLowerCase())), [items, query]);

  return (
    <div className="news-library">
      <div className="news-toolbar"><label className="explorer-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="কলামের নাম বা তারিখ দিয়ে খুঁজুন..." /></label><span className="data-source-indicator"><span className={live ? 'status-dot' : 'status-dot status-dot-muted'} />{live ? 'হালনাগাদ তথ্য' : 'প্রকাশিত নমুনা'}</span></div>
      <div className="news-library-grid">
        {filtered.map((item, index) => (
          <article className="news-library-card" key={item.id ?? `${item.date}-${item.title}`}>
            <div className="news-library-top"><span className="news-document-icon"><FileText size={21} /></span><span className="news-library-date"><CalendarDays size={14} />{formatBanglaDate(item.date)}</span></div>
            <h2 className="bangla">{item.title.replace(/^\d{4}-\d{2}-\d{2}\s*/, '')}</h2>
            {item.summary && <p className="bangla">{item.summary}</p>}
            <div className="news-library-footer">{item.pdfUrl ? <a href={item.pdfUrl} target="_blank" rel="noreferrer">পিডিএফ খুলুন <ArrowUpRight size={16} /></a> : item.id ? <Link href={`/news/${encodeURIComponent(item.id)}`}>কলাম দেখুন <ArrowUpRight size={16} /></Link> : <span>পিডিএফের লিংক যুক্ত হলে এখানে দেখা যাবে</span>}<b>{formatNumber(index + 1).padStart(2, '0')}</b></div>
          </article>
        ))}
        {filtered.length === 0 && <div className="empty-state"><Search size={22} /><h2 className="bangla">কোনো কলাম পাওয়া যায়নি</h2><p className="bangla">অন্য কোনো শব্দ দিয়ে খুঁজে দেখুন।</p></div>}
      </div>
      <p className="explorer-footnote">প্রকৃত পিডিএফ ফাইলের লিংক মূল তথ্যভান্ডার থেকে যুক্ত হলে এখানে দেখানো হবে। কোনো নথির ঠিকানা অনুমান করে তৈরি করা হয়নি।</p>
    </div>
  );
}
