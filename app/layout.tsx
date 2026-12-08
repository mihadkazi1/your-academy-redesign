import type { Metadata, Viewport } from 'next';
import { Hind_Siliguri, Noto_Sans_Bengali, Plus_Jakarta_Sans } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-hind-siliguri',
});


const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-bengali',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-plus-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_BASE_URL || 'https://youracademy.com.bd'),
  title: {
    default: 'Your Academy | সরকারি চাকরির প্রস্তুতির প্রশ্নব্যাংক',
    template: '%s | Your Academy',
  },
  description: 'বিসিএস, ব্যাংক, প্রাথমিক, শিক্ষক নিবন্ধন ও অন্যান্য সরকারি চাকরির পরীক্ষার জন্য প্রিলি বহুনির্বাচনী প্রশ্ন, লিখিত প্রশ্নব্যাংক, মডেল টেস্ট ও পত্রিকার গুরুত্বপূর্ণ কলাম।',
  applicationName: 'Your Academy',
  keywords: ['Your Academy', 'বিসিএস প্রস্তুতি', 'সরকারি চাকরির প্রস্তুতি', 'প্রিলি প্রশ্নব্যাংক', 'লিখিত প্রশ্নব্যাংক'],
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'Your Academy',
    title: 'Your Academy — প্রস্তুতি হোক আরও গোছানো',
    description: 'সরকারি চাকরির প্রস্তুতির জন্য বহুনির্বাচনী ও লিখিত প্রশ্নব্যাংক, মডেল টেস্ট এবং পত্রিকার গুরুত্বপূর্ণ কলাম।',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f8fafc',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} ${notoSansBengali.variable} ${plusJakarta.variable}`}>
      <body>
        <LanguageProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
