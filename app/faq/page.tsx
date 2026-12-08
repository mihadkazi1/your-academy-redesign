import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, CircleHelp } from 'lucide-react';
export const metadata: Metadata = { title: 'সাধারণ জিজ্ঞাসা' };
export default function FAQPage() {
  return <div className="info-page"><span className="eyebrow"><span className="eyebrow-line" />সহায়তা কেন্দ্র</span><h1 className="bangla">সাধারণ জিজ্ঞাসা</h1><p className="info-page-lead bangla">Your Academy ব্যবহার, প্রশ্ন অনুশীলন, পরীক্ষা ও অ্যাকাউন্ট সম্পর্কে সহায়তা।</p><div className="faq-placeholder"><CircleHelp size={26} /><h2 className="bangla">প্রকাশিত প্রশ্নোত্তর যুক্ত করা বাকি</h2><p className="bangla">বর্তমান ওয়েবসাইটের সব প্রশ্ন ও উত্তর অক্ষত রাখতে মূল সহায়তা পাতার তথ্য যুক্ত করতে হবে। এখানে কোনো উত্তর অনুমান করে যোগ করা হয়নি।</p><Link href="https://youracademy.com.bd" target="_blank" className="text-link">মূল ওয়েবসাইটে সাধারণ জিজ্ঞাসা দেখুন <ArrowUpRight size={15} /></Link></div></div>;
}
