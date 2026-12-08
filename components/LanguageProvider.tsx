'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { messages } from '@/lib/i18n';

type BanglaContextValue = { t: typeof messages.bn };
const banglaContextValue: BanglaContextValue = { t: messages.bn };
const BanglaContext = createContext<BanglaContextValue | null>(null);

/** Your Academy-এর সম্পূর্ণ ইন্টারফেস বাংলায় রাখে। */
export function LanguageProvider({ children }: { children: ReactNode }) {
  return <BanglaContext.Provider value={banglaContextValue}>{children}</BanglaContext.Provider>;
}

export function useLanguage() {
  const context = useContext(BanglaContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
