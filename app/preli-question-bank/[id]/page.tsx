import type { Metadata } from 'next';
import { CollectionDetail } from '@/components/CollectionDetail';
export const metadata: Metadata = { title: 'প্রশ্ন সংকলনের বিস্তারিত' };
export default async function PreliCollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CollectionDetail kind="preli" id={id} />;
}
