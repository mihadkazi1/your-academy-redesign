import type { Metadata } from 'next';
import { ExamExperience } from '@/components/ExamExperience';
export const metadata: Metadata = { title: 'অনলাইন মডেল টেস্ট' };
export default async function ModelTestDetailPage({ params }: { params: Promise<{ testId: string }> }) {
  const { testId } = await params;
  return <ExamExperience testId={testId} />;
}
