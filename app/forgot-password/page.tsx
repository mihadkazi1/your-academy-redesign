import type { Metadata } from 'next';
import { PasswordResetRequestForm } from '@/components/PasswordResetRequestForm';

export const metadata: Metadata = { title: 'পাসওয়ার্ড পরিবর্তন' };

export default function ForgotPasswordPage() {
  return <PasswordResetRequestForm />;
}
