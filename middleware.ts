import { NextRequest, NextResponse } from 'next/server';

const publicRoutes = ['/login', '/'];
const authRoutes = ['/login', '/'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get('privy-token');

  if (!token && !authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|api|[\\w-]+\\.\\w+).*)',
  ],
};
