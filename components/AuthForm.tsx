'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { ArrowRight, Eye, EyeOff, KeyRound, LockKeyhole, Mail, Smartphone, UserRound } from 'lucide-react';
import { apiFetch, apiPaths } from '@/lib/api-client';
import type { User } from '@/types/academy';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter();
  const isLogin = mode === 'login';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!isLogin && password !== confirmPassword) {
      setError('পাসওয়ার্ড দুটি মিলছে না।');
      return;
    }
    setBusy(true);
    try {
      const path = isLogin ? apiPaths.login : apiPaths.register;
      const payload = isLogin ? { phone, password } : { name, phone, password, ...(email.trim() ? { email: email.trim() } : {}) };
      await apiFetch<{ user?: User } | User>(path, { method: 'POST', body: JSON.stringify(payload) });
      // The API sets JWT access/refresh cookies (HttpOnly); no token is stored in localStorage.
      router.replace('/dashboard');
      router.refresh();
    } catch {
      setError(isLogin ? 'অ্যাকাউন্টে প্রবেশ করা যায়নি। নম্বর ও পাসওয়ার্ড পরীক্ষা করে আবার চেষ্টা করুন।' : 'নিবন্ধন সম্পন্ন করা যায়নি। তথ্যগুলো পরীক্ষা করে আবার চেষ্টা করুন।');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <span className="auth-orbit auth-orbit-one" /><span className="auth-orbit auth-orbit-two" />
        <div className="auth-visual-content"><span className="auth-brand-mark">YA</span><span className="auth-overline">বিসিএস · ব্যাংক · সরকারি চাকরি</span><h1 className="bangla">প্রস্তুতি হোক<br /><em>আরও গোছানো।</em></h1><p className="bangla">বিষয়ভিত্তিক প্রশ্ন, সময়ভিত্তিক পরীক্ষা এবং প্রস্তুতির অগ্রগতি—এক প্ল্যাটফর্মে।</p><div className="auth-benefits"><span><BookOpenMark /> প্রকাশিত প্রশ্নব্যাংক</span><span><BookOpenMark /> বিষয়ভিত্তিক অনুশীলন</span><span><BookOpenMark /> মডেল টেস্ট ও কুইজ</span></div></div>
        <div className="auth-side-footer">YOUR ACADEMY <span>·</span> লক্ষ্যভিত্তিক প্রস্তুতি</div>
      </div>
      <main className="auth-form-side">
        <div className="auth-topline"><Link href="/">← হোমপেজে ফিরুন</Link><span>{isLogin ? 'নতুন সদস্য?' : 'আগে থেকেই অ্যাকাউন্ট আছে?' } <Link href={isLogin ? '/register' : '/login'}>{isLogin ? 'নিবন্ধন করুন' : 'লগইন করুন'}</Link></span></div>
        <div className="auth-form-wrap">
          <span className="eyebrow"><span className="eyebrow-line" />{isLogin ? 'আবার স্বাগতম' : 'নতুন অ্যাকাউন্ট খুলুন'}</span>
          <h2 className="bangla">{isLogin ? 'আপনার অ্যাকাউন্টে প্রবেশ করুন' : 'নতুন অ্যাকাউন্ট তৈরি করুন'}</h2>
          <p className="bangla">{isLogin ? 'আপনার প্রস্তুতি যেখানে শেষ করেছিলেন, সেখান থেকেই শুরু করুন।' : 'নিবন্ধন করে প্রশ্ন অনুশীলন ও প্রস্তুতির অগ্রগতি সংরক্ষণ করুন।'}</p>
          <form onSubmit={submit} className="auth-form">
            {!isLogin && <label className="form-field"><span>পূর্ণ নাম</span><div className="form-input-wrap"><UserRound size={17} /><input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="আপনার নাম লিখুন" /></div></label>}
            <label className="form-field"><span>হোয়াটসঅ্যাপ নম্বর</span><div className="form-input-wrap"><Smartphone size={17} /><input required inputMode="numeric" autoComplete="tel-national" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="আপনার হোয়াটসঅ্যাপ নম্বর লিখুন" /></div></label>
            {!isLogin && <label className="form-field"><span>ইমেইল ঠিকানা (ঐচ্ছিক)</span><div className="form-input-wrap"><Mail size={17} /><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="আপনার ইমেইল ঠিকানা" /></div></label>}
            <label className="form-field"><span>পাসওয়ার্ড</span><div className="form-input-wrap"><KeyRound size={17} /><input required autoComplete={isLogin ? 'current-password' : 'new-password'} type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="পাসওয়ার্ড লিখুন" /><button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখান'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{isLogin && <Link href="/forgot-password" className="forgot-password-link">পাসওয়ার্ড ভুলে গেছেন?</Link>}</label>
            {!isLogin && <label className="form-field"><span>পাসওয়ার্ড নিশ্চিত করুন</span><div className="form-input-wrap"><LockKeyhole size={17} /><input required autoComplete="new-password" type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="পাসওয়ার্ড আবার লিখুন" /></div></label>}
            {error && <div className="form-error" role="alert">{error}</div>}
            <button type="submit" className="button button-primary button-block button-large" disabled={busy}>{busy ? 'অপেক্ষা করুন...' : isLogin ? 'লগইন করুন' : 'অ্যাকাউন্ট তৈরি করুন'} <ArrowRight size={17} /></button>
          </form>
          <p className="auth-legal bangla">চালিয়ে যাওয়ার মাধ্যমে আপনি আমাদের <Link href="/privacy-policy">গোপনীয়তা নীতি</Link> মেনে নিচ্ছেন।</p>
        </div>
        <div className="auth-bottom-note">© {new Date().getFullYear()} Your Academy. সর্বস্বত্ব সংরক্ষিত।</div>
      </main>
    </div>
  );
}

function BookOpenMark() {
  return <span className="auth-benefit-check">✓</span>;
}
