import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { AppLayout } from "@/components/layout/app-layout";
import { getMessages } from 'next-intl/server';
import { Alegreya, PT_Sans, Noto_Sans_Bengali, Elsie_Swash_Caps } from 'next/font/google';
import React from 'react';
import { headers } from 'next/headers';

import '../globals.css';
import { Toaster } from '@/components/ui/toaster';

// Use Next.js font optimization
const alegreya = Alegreya({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-alegreya',
});

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['900'],
  variable: '--font-noto-bengali',
});

const elsieSwashCaps = Elsie_Swash_Caps({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-elsie-swash-caps',
});
export const metadata: Metadata = {
  title: 'PropTracker',
  description: 'Ease House Management System',
};

type RootLayoutProps = {
  children: React.ReactNode;
  params: { requestLocale: string };
};

function isLoginRoute(pathname: string) {
    return pathname.includes('/login');
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { requestLocale } = params;
  const messages = await getMessages();
  // const pathname = await headers().get('x-next-pathname') || '';
  // const loginRoute = isLoginRoute(pathname);

  return (
    <html
      lang={requestLocale}
      className={`${ptSans.variable} ${alegreya.variable} ${notoSansBengali.variable} ${elsieSwashCaps.variable}`}
    >
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {/*{loginRoute ? children : <AppLayout>{children}</AppLayout>}*/}
          <AppLayout>{children}</AppLayout>
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
