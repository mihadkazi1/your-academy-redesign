'use client';

import Link from 'next/link';
import { ArrowUpRight, BookOpenCheck } from 'lucide-react';
import { Brand } from '@/components/Brand';
import { useLanguage } from '@/components/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();
  const explore = [
    [t.nav.home, '/'],
    [t.nav.preli, '/preli-question-bank'],
    [t.nav.written, '/written-question-bank'],
    [t.nav.modelTest, '/model-test'],
    [t.nav.quiz, '/quiz'],
    [t.nav.news, '/news'],
    [t.nav.jobs, '/jobs'],
  ];
  const account = [
    [t.footer.faq, '/faq'],
    [t.footer.create, '/register'],
    [t.footer.signIn, '/login'],
    [t.footer.privacy, '/privacy-policy'],
  ];

  return (
    <footer className="site-footer">
      <div className="footer-main container-wide">
        <div className="footer-brand-column">
          <Brand light />
          <p>{t.footer.tagline}</p>
          <div className="footer-trust"><span><BookOpenCheck size={16} /> {t.footer.trust}</span><span>বিসিএস, ব্যাংক ও সরকারি চাকরির পরীক্ষার প্রস্তুতি</span></div>
        </div>
        <div className="footer-link-column"><h3>অনুসন্ধান</h3>{explore.map(([label, href]) => <Link key={href} href={href}>{label}<ArrowUpRight size={13} /></Link>)}</div>
        <div className="footer-link-column"><h3>অ্যাকাউন্ট ও সহায়তা</h3>{account.map(([label, href]) => <Link key={href} href={href}>{label}<ArrowUpRight size={13} /></Link>)}<p className="footer-contact-note">প্রশ্ন বা সহায়তার প্রয়োজন হলে সহায়তা কেন্দ্র দেখুন।</p><Link href="/faq" className="footer-help-link">সহায়তা নিন <ArrowUpRight size={13} /></Link></div>
      </div>
      <div className="footer-bottom container-wide"><span>© {new Date().getFullYear()} Your Academy. সর্বস্বত্ব সংরক্ষিত।</span><span>নকশা ও উন্নয়ন: <a href="https://reazul-islam-reaz.vercel.app" target="_blank" rel="noreferrer">রিয়াজুল ইসলাম রিয়াজ</a></span></div>
    </footer>
  );
}
