import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PricingSection } from '@/components/HomeSections';
export const metadata: Metadata = { title: 'সাবস্ক্রিপশন প্যাকেজ' };
export default function PricingPage() { return <div className="info-page"><Link href="/" className="exam-back"><ArrowLeft size={16} /> হোমে ফিরুন</Link><span className="eyebrow"><span className="eyebrow-line" />সাবস্ক্রিপশন</span><h1 className="bangla">সাবস্ক্রিপশন প্যাকেজ</h1><p className="info-page-lead bangla">প্যাকেজ, মূল্য ও সুবিধার তথ্য মূল সিস্টেম থেকে দেখানো হবে। SSLCommerz-এর মাধ্যমে পেমেন্টের নিশ্চয়তা সার্ভার থেকে যাচাই করা হবে।</p><div style={{ marginTop: 28 }}><PricingSection /></div></div>; }
