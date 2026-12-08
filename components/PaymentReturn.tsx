'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock3, ShieldCheck, XCircle } from 'lucide-react';
import { apiFetch } from '@/lib/api-client';

type PaymentVerification = { status: 'VALID' | 'FAILED' | 'PENDING' | 'CANCELLED'; message?: string; transactionId?: string };

export function PaymentReturn({ transactionId, requestedStatus }: { transactionId?: string; requestedStatus?: string }) {
  const [verification, setVerification] = useState<PaymentVerification | null>(null);
  const [loading, setLoading] = useState(Boolean(transactionId));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!transactionId) return;
    let active = true;
    apiFetch<PaymentVerification>(`/payments/sslcommerz/transactions/${encodeURIComponent(transactionId)}/status`)
      .then((data) => { if (active) setVerification(data); })
      .catch(() => { if (active) setError('পেমেন্টের অবস্থা যাচাই করা যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [transactionId]);

  const status = verification?.status ?? (requestedStatus === 'cancel' ? 'CANCELLED' : requestedStatus === 'fail' ? 'FAILED' : 'PENDING');
  const success = status === 'VALID';
  const cancelled = status === 'CANCELLED';
  const Icon = success ? CheckCircle2 : cancelled ? Clock3 : XCircle;

  return (
    <div className="payment-return-page">
      <section className={`payment-return-card ${success ? 'is-success' : cancelled ? 'is-pending' : 'is-failed'}`}>
        <span className="payment-return-icon"><Icon size={31} /></span>
        <span className="eyebrow">SSLCommerz পেমেন্ট</span>
        <h1 className="bangla">{loading ? 'পেমেন্ট যাচাই করা হচ্ছে' : success ? 'পেমেন্ট সফল হয়েছে' : cancelled ? 'পেমেন্ট বাতিল করা হয়েছে' : 'পেমেন্ট নিশ্চিত করা যায়নি'}</h1>
        <p className="bangla">{loading ? 'আপনার লেনদেনের তথ্য সার্ভার থেকে যাচাই করা হচ্ছে।' : success ? 'পেমেন্টের সফলতা সার্ভার থেকে যাচাই করা হয়েছে।' : cancelled ? 'আপনি পেমেন্ট প্রক্রিয়া সম্পন্ন করেননি।' : 'শুধু ব্রাউজারের ফেরত-সংকেত দেখে পেমেন্ট সফল বলা যায় না। বিস্তারিত জানতে সহায়তা নিন।'}</p>
        {transactionId && <small>লেনদেন নম্বর: {transactionId}</small>}
        {error && <div className="inline-error" role="alert">{error}</div>}
        {!verification && !loading && requestedStatus === 'success' && <p className="bangla payment-warning"><ShieldCheck size={15} /> সার্ভার থেকে যাচাই না হওয়া পর্যন্ত পেমেন্ট সফল হিসেবে দেখানো হবে না।</p>}
        <div className="payment-return-actions"><Link href="/dashboard" className="button button-primary">ড্যাশবোর্ডে যান</Link><Link href="/pricing" className="button button-secondary"><ArrowLeft size={15} /> প্যাকেজে ফিরুন</Link></div>
      </section>
    </div>
  );
}
