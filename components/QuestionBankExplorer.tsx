'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, ChevronDown, FileText, Filter, Search, SlidersHorizontal } from 'lucide-react';
import { examCategories } from '@/data/academyData';
import { getQuestionCollections } from '@/lib/api-client';
import { collectionHref } from '@/lib/route-links';
import { formatBanglaDate, formatNumber } from '@/lib/format';
import type { QuestionBankKind, QuestionCollection } from '@/types/academy';

const subjects = ['বাংলা', 'ইংরেজি', 'গণিত', 'সাধারণ জ্ঞান'];

export function QuestionBankExplorer({ kind, initialItems, initialCategory = 'all', initialSearch = '' }: { kind: QuestionBankKind; initialItems: QuestionCollection[]; initialCategory?: string; initialSearch?: string }) {
  const isPreli = kind === 'preli';
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState(initialSearch === 'Job' ? '' : initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState('all');
  const [subject, setSubject] = useState('all');
  const [year, setYear] = useState('all');
  const [limit, setLimit] = useState(10);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    let active = true;
    getQuestionCollections(kind).then((data) => {
      if (active && data) {
        setItems(data);
        setApiConnected(true);
      }
    });
    return () => { active = false; };
  }, [kind]);

  const years = useMemo<string[]>(() => [...new Set<string>(items.map((item) => item.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a)), [items]);
  const subcategories = useMemo<string[]>(() => [...new Set<string>(items.map((item) => item.subcategory).filter((value): value is string => Boolean(value)))].sort(), [items]);
  const filtered = useMemo(() => items.filter((item) => {
    const text = `${item.title} ${item.date} ${item.category ?? ''} ${item.subcategory ?? ''} ${item.subject ?? ''}`.toLowerCase();
    const categoryMatch = category === 'all' || item.category?.toLowerCase() === category || item.title.toLowerCase().includes(category.replaceAll('-', ' '));
    const subcategoryMatch = subcategory === 'all' || item.subcategory === subcategory;
    const subjectMatch = subject === 'all' || item.subject === subject;
    const yearMatch = year === 'all' || item.date.startsWith(year);
    return text.includes(search.toLowerCase()) && categoryMatch && subcategoryMatch && subjectMatch && yearMatch;
  }), [items, search, category, subcategory, subject, year]);

  function resetFilters() {
    setSearch('');
    setCategory('all');
    setSubcategory('all');
    setSubject('all');
    setYear('all');
    setLimit(10);
  }

  const activeFilters = [category, subcategory, subject, year].some((value) => value !== 'all') || Boolean(search);

  return (
    <div className="question-explorer">
      <div className="explorer-toolbar">
        <label className="explorer-search"><Search size={18} /><input value={search} onChange={(event) => { setSearch(event.target.value); setLimit(10); }} placeholder={isPreli ? 'পরীক্ষা, পদ বা প্রতিষ্ঠানের নাম লিখুন...' : 'লিখিত প্রশ্নের সেট খুঁজুন...'} /><kbd>/</kbd></label>
        <label className="filter-control"><span>পরীক্ষার বিভাগ</span><select aria-label="পরীক্ষার বিভাগ" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">সব বিভাগ</option>{examCategories.map((item) => <option key={item.slug} value={item.slug}>{item.shortTitle}</option>)}</select><ChevronDown size={15} /></label>
        <label className="filter-control"><span>উপবিভাগ</span><select aria-label="উপবিভাগ" value={subcategory} onChange={(event) => setSubcategory(event.target.value)}><option value="all">সব উপবিভাগ</option>{subcategories.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={15} /></label>
        <label className="filter-control"><span>বিষয়</span><select aria-label="বিষয়" value={subject} onChange={(event) => setSubject(event.target.value)}><option value="all">সব বিষয়</option>{subjects.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={15} /></label>
        <label className="filter-control filter-year"><span>সাল</span><select aria-label="পরীক্ষার সাল" value={year} onChange={(event) => setYear(event.target.value)}><option value="all">সব সাল</option>{years.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown size={15} /></label>
      </div>

      <div className="explorer-results-bar">
        <div><span className="results-count">{formatNumber(filtered.length)}</span><span className="bangla">টি {apiConnected ? 'প্রকাশিত সংকলন' : 'দৃশ্যমান নমুনা সংকলন'}</span>{activeFilters && <button type="button" className="clear-filter" onClick={resetFilters}>ফিল্টার মুছুন</button>}</div>
        <span className="data-source-indicator"><span className={apiConnected ? 'status-dot' : 'status-dot status-dot-muted'} />{apiConnected ? 'হালনাগাদ তথ্য' : 'প্রকাশিত নমুনা তালিকা'}</span>
      </div>

      <div className="collection-table">
        {filtered.slice(0, limit).map((item, index) => {
          const href = collectionHref(item);
          const RowContent = (
            <>
              <span className="collection-number">{formatNumber(index + 1).padStart(2, '0')}</span>
              <span className="collection-file-icon"><FileText size={19} /></span>
              <span className="collection-main"><span className="collection-meta"><span>{isPreli ? 'প্রিলিমিনারি বহুনির্বাচনী প্রশ্ন' : 'লিখিত প্রশ্ন'}</span><span><CalendarDays size={13} />{formatBanglaDate(item.date)}</span></span><strong className="bangla">{item.title}</strong><span className="collection-submeta bangla">{item.category ?? (isPreli ? 'প্রিলি প্রশ্নব্যাংক' : 'লিখিত প্রশ্নব্যাংক')}{item.subcategory ? ` · ${item.subcategory}` : ''}</span></span>
              <span className="collection-metadata"><span><small>পরীক্ষার তারিখ</small><b>{item.examDate ? formatBanglaDate(item.examDate) : '—'}</b></span><span><small>সময়</small><b>{item.durationMinutes ? `${formatNumber(item.durationMinutes)} মিনিট` : '—'}</b></span><span><small>পূর্ণমান</small><b>{item.totalMarks ? formatNumber(item.totalMarks) : '—'}</b></span></span>
              <span className="collection-action"><span>{href ? 'প্রশ্ন দেখুন' : 'তথ্য সংযুক্ত হবে'}</span><ArrowUpRight size={17} /></span>
            </>
          );
          return href ? <Link href={href} className="collection-row" key={`${item.date}-${item.title}`}>{RowContent}</Link> : <div className="collection-row collection-row-disabled" key={`${item.date}-${item.title}`} title="এই সংকলনের বিস্তারিত তথ্য পরে যুক্ত হবে">{RowContent}</div>;
        })}
        {filtered.length === 0 && <div className="empty-state"><span><Filter size={21} /></span><h3 className="bangla">কোনো সংকলন পাওয়া যায়নি</h3><p className="bangla">সার্চ বা ফিল্টারের শর্ত পরিবর্তন করে আবার চেষ্টা করুন।</p><button className="button button-secondary" onClick={resetFilters}>সব ফিল্টার মুছুন</button></div>}
      </div>
      {filtered.length > limit && <button type="button" className="load-more-button" onClick={() => setLimit((value) => value + 10)}>আরও সংকলন দেখুন <ChevronDown size={16} /></button>}
      <p className="explorer-footnote"><SlidersHorizontal size={14} /> পরীক্ষার তারিখ, সময় ও পূর্ণমান মূল তথ্যভান্ডারে থাকলেই দেখানো হবে। অনুপস্থিত তথ্য অনুমান করে যোগ করা হয়নি।</p>
    </div>
  );
}
