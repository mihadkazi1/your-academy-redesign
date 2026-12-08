import type { Metadata } from 'next';
import { AccountOverview } from '@/components/AccountOverview';
export const metadata: Metadata = { title: 'বুকমার্ক' };
export default function BookmarksPage() { return <AccountOverview kind="bookmarks" />; }
