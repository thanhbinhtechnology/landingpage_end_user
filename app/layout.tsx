import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Lexend } from 'next/font/google';
import { JsonLd } from '@/components/seo/json-ld';
import { Providers } from '@/stores/Providers';
import { createMetadata } from '@/lib/seo';
import './globals.css';

const lexend = Lexend({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-lexend',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  themeColor: '#235DE6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${lexend.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <JsonLd />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
