import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';

import { locales } from './navigation';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale: 'bn',
  localeDetection: false, // disables browser language detection
  localePrefix: 'always',
});

// List of public routes that don't require authentication
const publicPages = ['/login', '/register'];

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Redirect `/` to the default login page
  // if (pathname === '/') {
  //   return NextResponse.redirect(new URL('/bn/login', req.url));
  // }
  
  const publicPathnameRegex = new RegExp(
    `^(/(${locales.join('|')}))?(${publicPages.flatMap((p) => (p === '/' ? ['', '/'] : p)).join('|')})/?$`,
    'i'
  );
  
  const isPublicPage = publicPathnameRegex.test(pathname);

  // Apply next-intl middleware to all requests
  const intlResponse = intlMiddleware(req);

  const userCookie = req.cookies.get('user');

  if (!isPublicPage && !userCookie) {
    // Redirect to login if not authenticated and trying to access a protected page
    const loginUrl = new URL(`/${locales.find(loc => pathname.startsWith(`/${loc}`)) || 'bn'}/login`, req.url);
    return NextResponse.redirect(loginUrl);
  }

  return intlResponse;
}

export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
