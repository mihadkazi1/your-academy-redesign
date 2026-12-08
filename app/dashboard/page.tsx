import type { Metadata } from 'next';
import { AccountOverview } from '@/components/AccountOverview';
export const metadata: Metadata = { title: 'ড্যাশবোর্ড' };
export default function DashboardPage() { return <AccountOverview kind="dashboard" />; }
