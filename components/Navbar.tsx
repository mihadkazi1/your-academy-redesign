'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, LogIn, Menu, Search, ShieldCheck, UserRound, X } from 'lucide-react';
import { navigation } from '@/data/academyData';
import { getCurrentUser } from '@/lib/api-client';
import type { User, UserRole } from '@/types/academy';
import { Brand } from '@/components/Brand';
import { useLanguage } from '@/components/LanguageProvider';

function RolePill({ role }: { role: UserRole }) {
  const roleLabels: Record<UserRole, string> = {
    USER: 'শিক্ষার্থী',
    MODERATOR: 'মডারেটর',
    ADMIN: 'অ্যাডমিন',
  };
  return <span className={`role-pill role-${role.toLowerCase()}`}><ShieldCheck size={13} />{roleLabels[role]}</span>;
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [user, setUser] = useState<User | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    let active = true;
    getCurrentUser().then((result) => {
      if (active) setUser(result);
    }).catch(() => {
      if (active) setUser(null);
    });
    return () => { active = false; };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchValue.trim();
    if (query) router.push(`/search?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">মূল কনটেন্টে যান</a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="প্রধান নেভিগেশন">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={`nav-link ${pathname === item.href ? 'is-active' : ''}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button search-trigger" type="button" onClick={() => setSearchOpen((value) => !value)} aria-label="ওয়েবসাইটে খুঁজুন" aria-expanded={searchOpen}>
              <Search size={19} />
            </button>
            {user ? (
              <Link href="/dashboard" className="account-action">
                <span className="account-avatar"><UserRound size={16} /></span>
                <span className="account-name">{user.name}</span>
                <RolePill role={user.role} />
              </Link>
            ) : (
              <div className="auth-actions">
                <Link href="/login" className="login-link"><LogIn size={16} /> {t.nav.login}</Link>
                <Link href="/register" className="register-link">{t.nav.register} <ArrowRight size={15} /></Link>
              </div>
            )}
            <button className="icon-button mobile-menu-trigger" type="button" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="search-popover" role="dialog" aria-label="ওয়েবসাইটে খুঁজুন">
            <form onSubmit={submitSearch} className="global-search-form">
              <Search size={19} />
              <input autoFocus value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="প্রশ্ন, পরীক্ষা বা বিষয় খুঁজুন..." aria-label="প্রশ্ন, পরীক্ষা বা বিষয় খুঁজুন" />
              <button type="submit">খুঁজুন</button>
            </form>
            <div className="search-suggestions"><span>দ্রুত খুঁজুন</span><Link href="/preli-question-bank?category=bcs">বিসিএস</Link><Link href="/written-question-bank">লিখিত প্রশ্ন</Link><Link href="/news">পত্রিকার কলাম</Link></div>
          </div>
        )}
        {mobileOpen && (
          <nav className="mobile-nav" aria-label="মোবাইল নেভিগেশন">
            {navigation.map((item) => <Link key={item.href} href={item.href} className={pathname === item.href ? 'is-active' : ''}>{item.label}</Link>)}
            <div className="mobile-nav-divider" />
            {user ? <><RolePill role={user.role} /><Link href="/dashboard">{t.nav.dashboard}</Link></> : <><Link href="/login">{t.nav.login}</Link><Link href="/register">{t.nav.register}</Link></>}
            <Link href="/faq"><BookOpen size={16} /> {t.nav.help}</Link>
          </nav>
        )}
      </header>
    </>
  );
}
