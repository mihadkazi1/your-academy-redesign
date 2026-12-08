'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { requestPasswordReset } from '@/lib/api-client';

export function PasswordResetRequestForm() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');
    try {
      await requestPasswordReset(email.trim());
      setMessage('ইমেইল ঠিকানাটি কোনো অ্যাকাউন্টের সঙ্গে মিলে গেলে পাসওয়ার্ড পরিবর্তনের লিংক পাঠানো হবে।');
    } catch {
      setError('পাসওয়ার্ড পরিবর্তনের অনুরোধ পাঠানো যায়নি। ইমেইল ঠিকানা পরীক্ষা করে আবার চেষ্টা করুন।');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <span className="auth-orbit auth-orbit-one" /><span className="auth-orbit auth-orbit-two" />
        <div className="auth-visual-content">
          <span className="auth-brand-mark">YA</span>
          <span className="auth-overline">অ্যাকাউন্টের নিরাপত্তা</span>
          <h1 className="bangla">আপনার অ্যাকাউন্ট<br /><em>নিরাপদ রাখুন।</em></h1>
          <p className="bangla">পাসওয়ার্ড রিসেটের জন্য আপনার অ্যাকাউন্টে যুক্ত ইমেইল ঠিকানা ব্যবহার করুন।</p>
          <div className="auth-benefits"><span><ShieldCheck size={17} /> একবার ব্যবহারযোগ্য রিসেট লিংক</span><span><Mail size={17} /> ইমেইলের মাধ্যমে যাচাইকরণ</span></div>
        </div>
        <div className="auth-side-footer">YOUR ACADEMY <span>·</span> অ্যাকাউন্ট পুনরুদ্ধার</div>
      </div>
      <main className="auth-form-side">
        <div className="auth-topline"><Link href="/">← হোমপেজে ফিরুন</Link><span>পাসওয়ার্ড মনে আছে? <Link href="/login">লগইন</Link></span></div>
        <div className="auth-form-wrap">
          <span className="eyebrow"><span className="eyebrow-line" />পাসওয়ার্ড পুনরুদ্ধার</span>
          <h2 className="bangla">পাসওয়ার্ড পরিবর্তন করুন</h2>
          <p>আপনার অ্যাকাউন্টে যুক্ত ইমেইল ঠিকানা লিখুন। তথ্য মিলে গেলে একবার ব্যবহারযোগ্য পাসওয়ার্ড পরিবর্তনের লিংক পাঠানো হবে। লিংকটি ৩০ মিনিট পর অকার্যকর হয়ে যাবে।</p>
          <form onSubmit={submit} className="auth-form">
            <label className="form-field"><span>ইমেইল ঠিকানা</span><div className="form-input-wrap"><Mail size={17} /><input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="আপনার ইমেইল ঠিকানা" /></div></label>
            <p className="auth-reset-note">অ্যাডমিন ও মডারেটর অ্যাকাউন্টে এই ফর্ম ব্যবহারের জন্য যাচাইকৃত ইমেইল ঠিকানা থাকতে হবে।</p>
            {error && <div className="form-error" role="alert">{error}</div>}
            {message && <div className="form-success" role="status">{message}</div>}
            <button type="submit" className="button button-primary button-block button-large" disabled={busy}>{busy ? 'পাঠানো হচ্ছে...' : 'পাসওয়ার্ড পরিবর্তনের লিংক পাঠান'} <ArrowRight size={17} /></button>
          </form>
          <div className="auth-support-note"><h3>আপনার অ্যাকাউন্টে ইমেইল যুক্ত নেই?</h3><p>শুধু হোয়াটসঅ্যাপ নম্বর দিয়ে তৈরি অ্যাকাউন্টে ইমেইল যুক্ত নাও থাকতে পারে। পাসওয়ার্ড পরিবর্তনের জন্য হোয়াটসঅ্যাপে সহায়তা দলের সঙ্গে যোগাযোগ করুন।</p><p>প্রয়োজনে অ্যাডমিনের সহায়তা নিন।</p></div>
          <p className="auth-legal"><Link href="/login"><ArrowLeft size={14} /> লগইন পাতায় ফিরে যান</Link></p>
        </div>
        <div className="auth-bottom-note">© {new Date().getFullYear()} Your Academy. সর্বস্বত্ব সংরক্ষিত।</div>
      </main>
    </div>
  );
}
