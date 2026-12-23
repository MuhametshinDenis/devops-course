import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter } from 'next/font/google';
import { isPagesExport, withBasePath } from '@/lib/site-path';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: process.env.PAGES_ORIGIN ? new URL(process.env.PAGES_ORIGIN) : undefined,
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider
          search={
            isPagesExport
              ? { options: { type: 'static', api: withBasePath('/api/search') } }
              : undefined
          }
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
