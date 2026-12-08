'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, BookMarked, BookOpen, BookOpenCheck, Building2,
  Check, ChevronRight, CircleHelp, FileText, GraduationCap, Landmark, Layers3,
  LibraryBig, Newspaper, Search, ShieldCheck, Target,
} from 'lucide-react';
import {
  examCategories, preliCollections, previewQuestion,
  publicStats, writtenCollections,
} from '@/data/academyData';
import { formatLocalizedDate, formatNumber } from '@/lib/format';
import { getExamCategories, getPlatformStats, getQuestionCollections, getSubscriptionPackages, initiateCheckout, searchPublicContent } from '@/lib/api-client';
import type { PlatformStats, PublicSearchResult, QuestionCollection, SubscriptionPackage } from '@/types/academy';
import { collectionHref } from '@/lib/route-links';
import { useLanguage } from '@/components/LanguageProvider';

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
}) {
    const textClass = 'bangla';
  return (
    <div className="section-heading">
      <div className="section-heading-copy">
        <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
        <h2 className={textClass}>{title}</h2>
        {description && <p className={textClass}>{description}</p>}
      </div>
      {action && <Link href={action.href} className="text-link section-heading-action">{action.label}<ArrowUpRight size={16} /></Link>}
    </div>
  );
}

export function HomeSearch() {
  const [query, setQuery] = useState('');
  const { t } = useLanguage();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim()) window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
  }
  return (
    <form onSubmit={submit} className="hero-search">
      <Search size={19} />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.home.searchPlaceholder} aria-label={t.home.searchPlaceholder} />
      <button type="submit">{t.home.searchButton} <ArrowRight size={16} /></button>
    </form>
  );
}

export function LiveStats() {
  const [stats, setStats] = useState<PlatformStats>(publicStats);
  const [isLive, setIsLive] = useState(false);
  const { t } = useLanguage();
  useEffect(() => {
    let active = true;
    getPlatformStats().then((data) => {
      if (active && data) {
        setStats(data);
        setIsLive(true);
      }
    });
    return () => { active = false; };
  }, []);

  const items = [
    { label: t.stats.labels[0], value: stats.publishedMcqs, icon: BookOpen, note: t.stats.notes[0] },
    { label: t.stats.labels[1], value: stats.collections, icon: LibraryBig, note: t.stats.notes[1] },
    { label: t.stats.labels[2], value: stats.examCategories, icon: Layers3, note: t.stats.notes[2] },
    { label: t.stats.labels[3], value: stats.newspaperColumns, icon: Newspaper, note: t.stats.notes[3] },
    ...(stats.writtenPapers == null ? [] : [{ label: 'লিখিত প্রশ্নপত্র', value: stats.writtenPapers, icon: FileText, note: 'প্রকাশিত লিখিত প্রশ্ন' }]),
    ...(stats.activeExaminees == null ? [] : [{ label: 'সক্রিয় পরীক্ষার্থী', value: stats.activeExaminees, icon: Target, note: 'সর্বশেষ প্রকাশিত তথ্য' }]),
  ];

  return (
    <section className="stats-section" aria-label={t.stats.aria}>
      <div className="container-wide">
        <div className="stats-heading"><span className={isLive ? 'live-dot' : 'live-dot live-dot-muted'} /> <span>{isLive ? t.stats.live : t.stats.snapshot}</span><small>{isLive ? t.stats.liveNote : t.stats.snapshotNote}</small></div>
        <div className="stats-grid">
          {items.map(({ label, value, icon: Icon, note }) => (
            <article className="stat-card" key={label}>
              <span className="stat-icon"><Icon size={19} /></span>
              <div className="stat-content"><span className="stat-label">{label}</span><strong>{formatNumber(value)}</strong><small>{note}</small></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HeroDashboardSummary() {
  const [stats, setStats] = useState<PlatformStats>(publicStats);
  const [isLive, setIsLive] = useState(false);
    useEffect(() => {
    let active = true;
    getPlatformStats().then((data) => {
      if (active && data) {
        setStats(data);
        setIsLive(true);
      }
    });
    return () => { active = false; };
  }, []);

  const dashboardItems = [
    { label: 'প্রকাশিত বহুনির্বাচনী প্রশ্ন', value: stats.publishedMcqs, note: 'প্রকাশিত প্রশ্ন', primary: true },
    { label: 'প্রশ্ন সংকলন', value: stats.collections, note: 'প্রশ্ন সংকলন' },
    ...(stats.writtenPapers == null ? [] : [{ label: 'লিখিত প্রশ্নপত্র', value: stats.writtenPapers, note: 'লিখিত প্রশ্নপত্র' }]),
    ...(stats.activeExaminees == null ? [] : [{ label: 'সক্রিয় পরীক্ষার্থী', value: stats.activeExaminees, note: 'সক্রিয় পরীক্ষার্থী' }]),
  ];

  return (
    <>
      <div className="hero-dashboard-top"><span className="hero-dashboard-brand"><span className="hero-dashboard-brand-icon"><BookOpenCheck size={16} /></span>YOUR ACADEMY</span><span className="hero-live-pill"><span className={isLive ? 'status-dot' : 'status-dot status-dot-muted'} />{isLive ? 'হালনাগাদ তথ্য' : 'প্রকাশ্য তথ্য'}</span></div>
      <div className="hero-dashboard-stats">
        {dashboardItems.map((item) => <div className={`hero-dashboard-stat ${'primary' in item && item.primary ? 'primary' : ''}`} key={item.label}><span>{item.label}</span><strong>{formatNumber(item.value)}</strong><small>{item.note}</small></div>)}
      </div>
    </>
  );
}

const categoryIcons = {
  landmark: Landmark,
  bank: Building2,
  teacher: GraduationCap,
  book: BookOpen,
  shield: ShieldCheck,
  building: Building2,
  layers: Layers3,
};

export function CategoryDirectory() {
  const [categories, setCategories] = useState(examCategories);
    useEffect(() => {
    let active = true;
    getExamCategories().then((items) => { if (active && items) setCategories(items); });
    return () => { active = false; };
  }, []);

  return (
    <div className="category-grid">
      {categories.map((category, index) => {
        const Icon = categoryIcons[category.icon];
        const bankPath = category.type === 'written' ? '/written-question-bank' : '/preli-question-bank';
        const destination = `${bankPath}?category=${encodeURIComponent(category.slug)}`;
        const title = category.title;
        const description = category.description;
        const countLabel = category.questionCount == null ? 'প্রশ্ন দেখুন' : `${formatNumber(category.questionCount)}টি প্রশ্ন`;
        return (
          <Link href={destination} key={category.slug} className="category-card">
            <div className="category-card-top"><span className="category-icon"><Icon size={22} /></span><span className="category-arrow"><ArrowUpRight size={17} /></span></div>
            <span className="category-number">{formatNumber(index + 1).padStart(2, '0')}</span>
            <h3 className="bangla">{title}</h3>
            <p className="bangla">{description}</p>
            <div className="category-card-bottom"><span>{countLabel}</span><ChevronRight size={17} /></div>
          </Link>
        );
      })}
    </div>
  );
}

export function LatestCollections() {
  const [collections, setCollections] = useState<QuestionCollection[]>(preliCollections);
  const [isLive, setIsLive] = useState(false);
  
  useEffect(() => {
    let active = true;
    getQuestionCollections('preli').then((data) => {
      if (active && data) {
        setCollections(data);
        setIsLive(true);
      }
    });
    return () => { active = false; };
  }, []);

  return (
    <>
      <div className="latest-collection-list">
        {collections.slice(0, 5).map((collection, index) => {
          const href = collectionHref(collection);
          const content = (
            <>
              <span className="latest-index">{formatNumber(index + 1).padStart(2, '0')}</span>
              <span className="latest-date">{formatLocalizedDate(collection.date)}</span>
              <h3 className="bangla">{collection.title}</h3>
              <span className="latest-kind">প্রিলিমিনারি বহুনির্বাচনী প্রশ্ন</span>
              <ArrowUpRight size={17} />
            </>
          );
          return href
            ? <Link href={href} key={`${collection.date}-${collection.title}`} className="latest-collection-row">{content}</Link>
            : <div key={`${collection.date}-${collection.title}`} className="latest-collection-row">{content}</div>;
        })}
      </div>
      <p className="catalog-source-note">{isLive ? 'সংকলনগুলো প্রশ্নব্যাংক থেকে সরাসরি দেখানো হচ্ছে।' : 'এখানে প্রকাশ্য ওয়েবসাইটে দেখা সংকলনগুলোর নমুনা দেখানো হয়েছে। সম্পূর্ণ তালিকা দেখতে মূল ওয়েবসাইটের তথ্য যুক্ত করতে হবে।'}</p>
    </>
  );
}

export function MCQPreview() {
  const [selected, setSelected] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
    const optionLetters = { A: 'ক', B: 'খ', C: 'গ', D: 'ঘ' };
  return (
    <section className="mcq-preview-card" aria-label="বহুনির্বাচনী প্রশ্নের নমুনা">
      <div className="mcq-preview-head">
        <div><span className="mcq-overline">প্রশ্নব্যাংকের নমুনা</span><h3 className="bangla">নমুনা বহুনির্বাচনী প্রশ্ন</h3></div>
        <span className="status-badge"><span className="status-dot" /> প্রকাশিত</span>
      </div>
      <div className="mcq-progress-track"><span style={{ width: '100%' }} /></div>
      <div className="mcq-question-wrap">
        <span className="mcq-question-label"><CircleHelp size={15} /> প্রশ্ন</span>
        <h4 className="bangla">{previewQuestion.prompt}</h4>
        <div className="mcq-option-grid">
          {previewQuestion.options.map((option) => (
            <button key={option.key} type="button" onClick={() => setSelected(option.key)} className={`mcq-option ${selected === option.key ? 'is-selected' : ''} ${selected && option.key === previewQuestion.correctAnswer ? 'is-correct' : ''} ${selected === option.key && selected !== previewQuestion.correctAnswer ? 'is-incorrect' : ''}`} aria-pressed={selected === option.key}>
              <span className="mcq-option-key">{optionLetters[option.key]}</span>
              <span className="bangla">{option.label.replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)))}</span>
              {selected === option.key && <Check size={17} />}
            </button>
          ))}
        </div>
        {selected && <p className={`mcq-selection-note ${selected === previewQuestion.correctAnswer ? 'is-correct' : 'is-incorrect'}`} role="status">{selected === previewQuestion.correctAnswer
          ? 'সঠিক উত্তর!'
          : 'উত্তরটি সঠিক নয়।'}{' '}সঠিক উত্তর: {previewQuestion.options.find((option) => option.key === previewQuestion.correctAnswer)?.label.replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)))} — {previewQuestion.explanation}</p>}
      </div>
      <div className="mcq-preview-foot">
        <span><ShieldCheck size={15} /> প্রশ্নব্যাংকে প্রকাশিত নমুনা</span>
        <div><button type="button" className="quiet-button" onClick={() => setSelected(null)}>আবার চেষ্টা করুন</button><button type="button" className="quiet-button" onClick={() => setSaved((value) => !value)}><BookMarked size={15} />{saved ? 'সংরক্ষিত' : 'বুকমার্ক'}</button></div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const [packages, setPackages] = useState<SubscriptionPackage[] | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
    useEffect(() => {
    let active = true;
    getSubscriptionPackages().then((data) => { if (active) setPackages(data); });
    return () => { active = false; };
  }, []);

  async function checkout(packageId: string) {
    setBusyId(packageId);
    setMessage('');
    try {
      const result = await initiateCheckout(packageId);
      const redirect = new URL(result.redirectUrl);
      if (redirect.protocol !== 'https:' || !(redirect.hostname === 'sslcommerz.com' || redirect.hostname.endsWith('.sslcommerz.com'))) throw new Error('নিরাপদ SSLCommerz পেমেন্ট লিংক পাওয়া যায়নি।');
      window.location.assign(redirect.toString());
    } catch (error) {
      setMessage('পেমেন্ট শুরু করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="pricing-panel">
      <div className="pricing-intro"><span className="eyebrow"><span className="eyebrow-line" />সাবস্ক্রিপশন</span><h2 className="bangla">আপনার প্রস্তুতির জন্য উপযুক্ত প্যাকেজ</h2><p className="bangla">প্যাকেজ, মূল্য ও সুবিধার তথ্য মূল সিস্টেম থেকে দেখানো হবে।</p><div className="payment-methods" aria-label="পেমেন্ট পদ্ধতি"><span>bKash</span><span>Nagad</span><span>Rocket</span><span>VISA</span><span>Mastercard</span></div><small>পেমেন্টের কার্যক্রম ব্যাকএন্ডের মাধ্যমে SSLCommerz-এ নিরাপদভাবে সম্পন্ন হবে।</small></div>
      <div className="pricing-content">
        {packages && packages.length > 0 ? (
          <div className="pricing-grid">
            {packages.filter((item) => item.active !== false).map((item) => (
              <article key={item.id} className={`pricing-card ${item.recommended ? 'is-recommended' : ''}`}>
                {item.recommended && <span className="pricing-recommended">জনপ্রিয় প্যাকেজ</span>}
                <h3 className="bangla">{item.name}</h3>
                <p className="bangla">{item.description}</p>
                <strong className="pricing-price">{new Intl.NumberFormat('bn-BD-u-nu-latn', { style: 'currency', currency: item.currency, maximumFractionDigits: 0 }).format(item.price)}</strong>
                <span className="pricing-period">{item.billingPeriod === 'monthly' ? 'প্রতি মাসে' : item.billingPeriod === 'yearly' ? 'প্রতি বছরে' : item.billingPeriod === 'free' ? 'বিনামূল্যে' : 'এককালীন'}</span>
                <ul>{item.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
                <button type="button" className="button button-primary button-block" disabled={busyId === item.id} onClick={() => checkout(item.id)}>{busyId === item.id ? 'অপেক্ষা করুন...' : 'প্যাকেজ নিন'}<ArrowRight size={16} /></button>
              </article>
            ))}
          </div>
        ) : (
          <div className="pricing-empty-state"><span className="pricing-empty-icon"><ShieldCheck size={26} /></span><div><strong className="bangla">প্যাকেজের তথ্য পাওয়া গেলে এখানে দেখানো হবে</strong><p className="bangla">প্রকৃত মূল্য, মেয়াদ ও সুবিধার তথ্য ব্যাকএন্ড থেকে পাওয়া গেলে এখানে দেখানো হবে। কোনো মূল্য বা সুবিধা অনুমান করে দেখানো হচ্ছে না।</p></div><Link href="/faq" className="text-link">সহায়তা নিন <ArrowUpRight size={15} /></Link></div>
        )}
        {message && <p className="inline-error" role="alert">{message}</p>}
      </div>
    </section>
  );
}

export function SearchResultPreview({ query }: { query: string }) {
  const [apiResults, setApiResults] = useState<PublicSearchResult[] | null>(null);
    useEffect(() => {
    let active = true;
    if (!query.trim()) { setApiResults([]); return () => { active = false; }; }
    searchPublicContent(query).then((items) => { if (active && items) setApiResults(items); });
    return () => { active = false; };
  }, [query]);

  const fallbackResults = useMemo(() => [...preliCollections, ...writtenCollections]
    .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
    .map((item, index) => ({
      id: item.id ?? `${item.kind}-${item.date}-${index}`,
      title: item.title,
      kind: item.kind,
      date: item.date,
      href: collectionHref(item) ?? (item.kind === 'preli' ? '/preli-question-bank' : '/written-question-bank'),
    })), [query]);
  const results = apiResults ?? fallbackResults;
  const live = apiResults !== null;

  return <div className="search-results-preview"><p className="bangla">{live ? 'হালনাগাদ অনুসন্ধানে' : 'প্রকাশ্য নমুনা তালিকায়'} {formatNumber(results.length)}টি মিল পাওয়া গেছে।</p>{results.slice(0, 12).map((item) => <Link href={item.href} className="search-result-row" key={item.id}><FileText size={17} /><span className="bangla">{item.title}</span><span>{item.date ? formatLocalizedDate(item.date) : item.kind === 'news' ? 'পত্রিকার কলাম' : 'প্রশ্নব্যাংক'}</span><ArrowUpRight size={14} /></Link>)}</div>;
}
