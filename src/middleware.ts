import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';

import { locales } from './navigation';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale: 'en',
  localeDetection: false, // disables browser language detection
  localePrefix: 'always',
});

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Always redirect `/` to `/bn`
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/bn', req.url));
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
