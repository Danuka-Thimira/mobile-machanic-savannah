import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BUSINESS, SITE_URL } from '@/content/business';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { JsonLd } from '@/components/JsonLd';
import { buildLocalBusinessSchema } from '@/lib/schema';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} | Mobile Auto Repair in ${BUSINESS.cityState}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    'Mobile mechanic service in Savannah, GA and nearby towns. On-site battery, starter, brake, check-engine diagnostics, oil changes, and pre-purchase inspections.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Mobile Auto Repair in ${BUSINESS.cityState}`,
    description:
      'On-site car repair at your home, office, or roadside in Savannah, Georgia. Call for a clear quote before work begins.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-neutral-950 antialiased">
        <JsonLd data={buildLocalBusinessSchema()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileStickyBar />
      </body>
    </html>
  );
}
