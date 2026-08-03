// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

const publicRoutes = ['/', '/login', '/about', '/privacy', '/terms', '/robots.txt', '/sitemap.xml', '/llms.txt'];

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
   
    const redirectAfter = pathname.startsWith('/') && !pathname.startsWith('//') ? `${pathname}${request.nextUrl.search}` : '/dashboard';
    loginUrl.searchParams.set('redirect_after', redirectAfter);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
 
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
