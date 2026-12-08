import type { Metadata } from 'next';
import { ExamHub } from '@/components/ExamHub';
export const metadata: Metadata = { title: 'মডেল টেস্ট' };
export default function ModelTestPage() { return <ExamHub kind="model-test" />; }
