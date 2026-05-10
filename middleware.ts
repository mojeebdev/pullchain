import { NextRequest, NextResponse } from 'next/server';

const publicRoutes = ['/', '/login'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes through
  if (publicRoutes.some(r => pathname.startsWith(r) && (r === '/' ? pathname === '/' : true))) {
    return NextResponse.next();
  }

  // Check Privy token
  const token = request.cookies.get('privy-token');

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next|api|[\\w-]+\\.\\w+).*)'],
};