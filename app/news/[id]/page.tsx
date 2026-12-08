import type { Metadata } from 'next';
import { NewsDetail } from '@/components/NewsDetail';
export const metadata: Metadata = { title: 'পত্রিকার কলাম' };
export default async function NewspaperColumnPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <NewsDetail id={id} />;
}
