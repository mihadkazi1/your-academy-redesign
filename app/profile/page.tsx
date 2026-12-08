import type { Metadata } from 'next';
import { AccountOverview } from '@/components/AccountOverview';
export const metadata: Metadata = { title: 'প্রোফাইল' };
export default function ProfilePage() { return <AccountOverview kind="profile" />; }
