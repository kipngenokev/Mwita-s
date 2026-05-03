import type { Metadata, Viewport } from 'next';
import { fontSans, fontSerif } from '@/lib/fonts';
import { site } from '@/lib/site';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileBar } from '@/components/layout/MobileBar';
import { JsonLd } from '@/components/seo/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Advocates in Kericho, Kenya`,
    template: `%s · ${site.name}`,
  },
  description:
    "Kericho law firm serving Kericho County and the Rift Valley. Land, business, family, and litigation. Speak to a senior advocate within 24 hours.",
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    'lawyer in Kericho',
    'advocates in Kericho',
    'law firm in Kericho',
    'Kericho County advocate',
    'conveyancing lawyer Kericho',
    'family lawyer Kericho',
    'litigation lawyer Kenya',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: site.name,
    url: site.url,
    title: `${site.name} — Advocates in Kericho, Kenya`,
    description:
      "Kericho law firm serving Kericho County and the Rift Valley. Land, business, family, and litigation.",
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — Advocates in Kericho, Kenya`,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F8FAFC',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy-950 focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <MobileBar />
        <JsonLd />
      </body>
    </html>
  );
}
