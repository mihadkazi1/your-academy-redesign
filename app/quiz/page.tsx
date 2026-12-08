import type { Metadata } from 'next';
import { ExamHub } from '@/components/ExamHub';
export const metadata: Metadata = { title: 'দৈনিক কুইজ' };
export default function QuizPage() { return <ExamHub kind="quiz" />; }
