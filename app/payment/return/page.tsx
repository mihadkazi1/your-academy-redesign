import type { Metadata } from 'next';
import { PaymentReturn } from '@/components/PaymentReturn';
export const metadata: Metadata = { title: 'পেমেন্ট স্ট্যাটাস' };
export default async function PaymentReturnPage({ searchParams }: { searchParams: Promise<{ tran_id?: string; status?: string }> }) {
  const params = await searchParams;
  return <PaymentReturn transactionId={params.tran_id} requestedStatus={params.status} />;
}
