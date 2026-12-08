'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, ChartNoAxesColumnIncreasing, CircleUserRound, ShieldCheck } from 'lucide-react';
import { getCurrentUser } from '@/lib/api-client';
import type { User } from '@/types/academy';

const details = {
  dashboard: { title: 'আপনার প্রস্তুতির ড্যাশবোর্ড', description: 'পরীক্ষার ফলাফল, অনুশীলনের ইতিহাস এবং শেখার অগ্রগতি এক জায়গায় দেখুন।', icon: ChartNoAxesColumnIncreasing },
  bookmarks: { title: 'সংরক্ষিত প্রশ্ন ও বুকমার্ক', description: 'গুরুত্বপূর্ণ প্রশ্ন ও পড়ার উপকরণ সংরক্ষণ করে রাখুন।', icon: Bookmark },
  profile: { title: 'আপনার প্রোফাইল', description: 'অ্যাকাউন্টের তথ্য ও শেখার পছন্দ পরিচালনা করুন।', icon: CircleUserRound },
} as const;

export function AccountOverview({ kind }: { kind: keyof typeof details }) {
  const [user, setUser] = useState<User | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [problem, setProblem] = useState(false);
  const item = details[kind];
  const Icon = item.icon;

  useEffect(() => {
    let active = true;
    getCurrentUser().then((data) => { if (active) setUser(data); }).catch(() => { if (active) setProblem(true); }).finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  return (
    <section className="account-page">
      <div className="account-page-heading"><span className="account-page-icon"><Icon size={24} /></span><div><span className="eyebrow"><span className="eyebrow-line" />শিক্ষার্থী অ্যাকাউন্ট</span><h1 className="bangla">{item.title}</h1><p className="bangla">{item.description}</p></div></div>
      {!loaded ? <div className="exam-loading"><span className="loading-spinner" />অ্যাকাউন্টের তথ্য যাচাই করা হচ্ছে...</div> : user ? (
        <div className="account-welcome"><div className="account-welcome-avatar"><CircleUserRound size={28} /></div><div><h2 className="bangla">স্বাগতম, {user.name}</h2><p className="bangla">আপনার ভূমিকা: {user.role === 'ADMIN' ? 'অ্যাডমিন' : user.role === 'MODERATOR' ? 'মডারেটর' : 'শিক্ষার্থী'}</p></div><span className="account-role-pill"><ShieldCheck size={14} />{user.role === 'ADMIN' ? 'অ্যাডমিন' : user.role === 'MODERATOR' ? 'মডারেটর' : 'শিক্ষার্থী'}</span></div>
      ) : (
        <div className="account-login-card"><span className="account-login-icon"><ShieldCheck size={26} /></span><h2 className="bangla">সাইন ইন করে চালিয়ে যান</h2><p className="bangla">ব্যক্তিগত তথ্য ও প্রস্তুতির অগ্রগতি নিরাপদে আপনার অ্যাকাউন্ট থেকে লোড হবে।</p>{problem && <p className="inline-error">অ্যাকাউন্টের তথ্য দেখানো যাচ্ছে না। পরে আবার চেষ্টা করুন।</p>}<Link href="/login" className="button button-primary">লগইন করুন <ArrowUpRight size={16} /></Link></div>
      )}
      <div className="account-shortcuts"><Link href="/preli-question-bank"><Bookmark size={18} />প্রিলি প্রশ্নব্যাংক <ArrowUpRight size={15} /></Link><Link href="/model-test"><ChartNoAxesColumnIncreasing size={18} />মডেল টেস্ট <ArrowUpRight size={15} /></Link><Link href="/profile"><CircleUserRound size={18} />প্রোফাইল <ArrowUpRight size={15} /></Link></div>
    </section>
  );
}
