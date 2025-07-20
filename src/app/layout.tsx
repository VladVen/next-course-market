import type { Metadata } from 'next';

import { Geist, Geist_Mono } from 'next/font/google';

import { ThemeProvider } from '@/components/theme/theme-provider';
import { Toaster } from '@/components/ui/sonner';

import { I18nProvider } from '@/providers/i18n-provider';
import { Provider } from '@/providers/provider';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Course marketplace',
  description: 'Ksemenov pet project',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Provider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <I18nProvider>
            <ThemeProvider defaultTheme="system" storageKey="ui-theme">
              {children}

              <Toaster />
            </ThemeProvider>
          </I18nProvider>
        </body>
      </Provider>
    </html>
  );
}
