// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

const publicRoutes = ['/', '/login'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  
  if (
    pathname.startsWith('/_next') || 
    pathname.startsWith('/api') || 
    pathname.includes('.') || 
    pathname.startsWith('/static')
  ) {
    return NextResponse.next();
  }

 
  if (publicRoutes.some(r => pathname === r)) {
    return NextResponse.next();
  }

 
  const token = request.cookies.get('privy-token');

  
  if (!token) {
    const loginUrl = new URL('/login', request.url);
   
    loginUrl.searchParams.set('redirect_after', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
 
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};