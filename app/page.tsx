'use client';

import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, BookOpen, BookOpenCheck, Check,
  ChartNoAxesColumnIncreasing, Clock3, GraduationCap, Newspaper, NotebookPen,
  Search, ShieldCheck, Target, Users,
} from 'lucide-react';
import {
  HomeSearch, LiveStats, HeroDashboardSummary, CategoryDirectory,
  LatestCollections, MCQPreview, PricingSection, SectionHeading,
} from '@/components/HomeSections';
import { newspaperColumns, writtenCategories } from '@/data/academyData';
import { formatLocalizedDate, formatNumber } from '@/lib/format';
import { useLanguage } from '@/components/LanguageProvider';

export default function HomePage() {
  const { t } = useLanguage();
  const copy = t.home;
  const textClass = 'bangla';
  const productIcons = [BookOpenCheck, NotebookPen, Clock3, ChartNoAxesColumnIncreasing, Newspaper, Target];
  const productHrefs = ['/preli-question-bank', '/written-question-bank', '/model-test', '/dashboard', '/news', '/quiz'];
  const productWatermarks = ['প্রশ্ন', 'লিখিত', 'পরীক্ষা', 'অগ্রগতি', 'কলাম', 'কুইজ'];
  const workflowIcons = [Search, Users, GraduationCap];
  const displayedWrittenCategories = writtenCategories;

  return (
    <>
      <section className="hero-section">
        <div className="container-wide hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="kicker-dot" /> Your Academy <span className="hero-kicker-divider" /> {copy.heroKicker}</div>
            <h1 className={textClass}>{copy.heroTitle} <span>{copy.heroAccent}</span></h1>
            <p className={`hero-lead ${textClass}`}>{copy.heroLead}</p>
            <p className="hero-legacy-tagline">{copy.heroLegacy}</p>
            <p className={`hero-description ${textClass}`}>{copy.heroDescription}</p>
            <HomeSearch />
            <div className="hero-actions">
              <Link href="/preli-question-bank" className="button button-primary button-large">{copy.preliCta} <ArrowRight size={17} /></Link>
              <Link href="/written-question-bank" className="button button-secondary button-large">{copy.writtenCta} <ArrowUpRight size={17} /></Link>
            </div>
            <div className="quick-pills"><span>{copy.quickStart}</span><Link href="/preli-question-bank?category=bcs">বিসিএস</Link><Link href="/preli-question-bank?category=bank">ব্যাংক</Link><Link href="/preli-question-bank?category=primary">প্রাথমিক</Link><Link href="/preli-question-bank?category=ntrca">এনটিআরসিএ</Link><Link href="/model-test">{copy.modelTest}</Link></div>
          </div>

          <div className="hero-visual" aria-label="Your Academy প্ল্যাটফর্মের নমুনা">
            <div className="hero-visual-orbit" />
            <div className="hero-dashboard">
              <div className="hero-dashboard-title"><span>প্রস্তুতির সহায়ক তথ্য</span><h2 className={textClass}>{copy.dashTitle} <em>{copy.dashAccent}</em></h2></div>
              <HeroDashboardSummary />
              <div className="hero-dashboard-progress"><div className="hero-progress-head"><span>{copy.dashResources}</span><span>{copy.dashTogether}</span></div><div className="hero-quick-tiles"><div className="hero-quick-tile"><BookOpen size={15} /> বহুনির্বাচনী</div><div className="hero-quick-tile"><NotebookPen size={15} /> লিখিত</div><div className="hero-quick-tile"><Clock3 size={15} /> পরীক্ষা</div></div></div>
            </div>
            <div className="hero-floating-note note-top"><ShieldCheck size={17} /> {copy.publishedResources}</div>
            <div className="hero-floating-note note-bottom"><Target size={17} /> {copy.focusedPreparation}</div>
          </div>
        </div>
      </section>

      <LiveStats />

      <section className="container-wide section-space">
        <SectionHeading eyebrow={copy.latestEyebrow} title={copy.latestTitle} description={copy.latestDescription} action={{ label: copy.latestAction, href: '/preli-question-bank' }} />
        <LatestCollections />
      </section>

      <section className="soft-section section-space">
        <div className="container-wide">
          <SectionHeading eyebrow={copy.preliEyebrow} title={copy.categoryTitle} description={copy.categoryDescription} action={{ label: copy.categoryAction, href: '/preli-question-bank' }} />
          <CategoryDirectory />
        </div>
      </section>

      <section className="container-wide section-space">
        <SectionHeading eyebrow={copy.writtenEyebrow} title={copy.writtenTitle} description={copy.writtenDescription} action={{ label: copy.writtenAction, href: '/written-question-bank' }} />
        <div className="written-category-grid">
          {displayedWrittenCategories.map((item, index) => <Link href="/written-question-bank" key={item} className="written-category-row"><span>{formatNumber(index + 1).padStart(2, '0')}</span><strong className={textClass}>{item}</strong><ArrowUpRight size={16} /></Link>)}
        </div>
      </section>

      <section className="soft-section section-space">
        <div className="container-wide">
          <SectionHeading eyebrow={copy.productEyebrow} title={copy.productTitle} description={copy.productDescription} />
          <div className="product-grid">
            {copy.products.map((product, index) => {
              const Icon = productIcons[index];
              return (
                <Link href={productHrefs[index]} className="product-card" key={product.label}>
                  <span className="product-icon-box"><Icon size={23} /></span>
                  <span className="product-label">{formatNumber(index + 1).padStart(2, '0')} / {product.label}</span>
                  <h3 className={textClass}>{product.title}</h3>
                  <p className={textClass}>{product.description}</p>
                  <span className="product-action">{product.action} <ArrowUpRight size={16} /></span>
                  <span className="product-watermark">{productWatermarks[index]}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-wide section-space">
        <div className="mcq-feature-grid">
          <div className="mcq-feature-copy"><span className="eyebrow"><span className="eyebrow-line" />{copy.previewEyebrow}</span><h2 className={textClass}>{copy.previewTitle}</h2><p className={textClass}>{copy.previewDescription}</p><ul className="mcq-feature-points">{copy.previewPoints.map((point) => <li key={point}><Check size={16} /> {point}</li>)}</ul><Link href="/preli-question-bank" className="text-link">{copy.previewAction} <ArrowUpRight size={16} /></Link></div>
          <MCQPreview />
        </div>
      </section>

      <section className="soft-section section-space">
        <div className="container-wide">
          <SectionHeading eyebrow={copy.workflowEyebrow} title={copy.workflowTitle} description={copy.workflowDescription} action={{ label: copy.workflowAction, href: '/register' }} />
          <div className="workflow-grid">{copy.workflow.map((step, index) => { const Icon = workflowIcons[index]; return <article className="workflow-card" key={step.title}><div className="workflow-top"><span className="workflow-number">{formatNumber(index + 1).padStart(2, '0')}</span><Icon size={19} /></div><h3 className={textClass}>{step.title}</h3><p className={textClass}>{step.body}</p></article>; })}</div>
        </div>
      </section>

      <section className="container-wide section-space">
        <div className="why-panel">
          <div className="why-panel-copy"><span className="eyebrow">{copy.whyEyebrow}</span><h2 className={textClass}>{copy.whyTitle}</h2><p className={textClass}>{copy.whyDescription}</p></div>
          <div className="why-points">{copy.whyPoints.map((item) => <div className="why-point" key={item}><span className="why-point-check"><Check size={14} /></span><span className={textClass}>{item}</span></div>)}</div>
        </div>
      </section>

      <section className="soft-section section-space">
        <div className="container-wide">
          <SectionHeading eyebrow={copy.newsEyebrow} title={copy.newsTitle} description={copy.newsDescription} action={{ label: copy.newsAction, href: '/news' }} />
          <div className="news-grid">{newspaperColumns.map((item) => <Link href="/news" key={item.date} className="news-card"><span className="news-file-icon"><FileTextIcon /></span><span className="news-card-main"><h3 className="bangla">{item.title}</h3><span>{formatLocalizedDate(item.date)} · পিডিএফ কলাম</span></span><ArrowUpRight size={18} /></Link>)}</div>
        </div>
      </section>

      <section className="container-wide section-space">
        <div className="topic-panel"><div><span className="eyebrow"><span className="eyebrow-line" />{copy.topicEyebrow}</span><h2 className={textClass}>{copy.topicTitle}</h2><p className={textClass}>{copy.topicDescription}</p><Link href="/preli-question-bank" className="button button-primary">{copy.topicAction} <ArrowRight size={16} /></Link></div><div className="topic-chips">{copy.topics.map((topic) => <div className="topic-chip" key={topic.title}><strong className={textClass}>{topic.title}</strong><span>{topic.subtitle}</span></div>)}</div></div>
      </section>

      <section className="container-wide section-space">
        <PricingSection />
      </section>

      <section className="container-wide section-space" style={{ paddingTop: 0 }}>
        <div className="bottom-cta"><div><span className="eyebrow">{copy.ctaEyebrow}</span><h2 className={textClass}>{copy.ctaTitle}</h2><p className={textClass}>{copy.ctaDescription}</p></div><Link href="/register" className="button">{copy.ctaButton} <ArrowUpRight size={17} /></Link></div>
      </section>
    </>
  );
}

function FileTextIcon() {
  return <BookOpen size={20} />;
}
