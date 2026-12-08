import type { Metadata } from 'next';
import { ExamExperience } from '@/components/ExamExperience';
export const metadata: Metadata = { title: 'দৈনিক কুইজ' };
export default async function QuizDetailPage({ params }: { params: Promise<{ quizId: string }> }) {
  const { quizId } = await params;
  return <ExamExperience testId={quizId} />;
}
