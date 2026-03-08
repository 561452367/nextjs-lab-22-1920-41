import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Protected routes (from your lab instructions)
  const protectedPaths = ['/posts', '/contact', '/shop'];

  // Check if current path is protected
  const isProtected = protectedPaths.some(path => 
    request.nextUrl.pathname === path || 
    request.nextUrl.pathname.startsWith(`${path}/`)
  );

  // Skip middleware for login page and static files
  if (!isProtected ||
      request.nextUrl.pathname.startsWith('/login') ||
      request.nextUrl.pathname.startsWith('/_next') ||
      request.nextUrl.pathname.startsWith('/api') ||
      request.nextUrl.pathname.startsWith('/static') ||
      request.nextUrl.pathname === '/favicon.ico') {
    return NextResponse.next();
  }

  // Check for auth-token cookie
  const token = request.cookies.get('auth-token')?.value;

  if (!token) {
    // Redirect to login with original path in query param
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // User is authenticated → allow access
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match everything except static files, login, etc.
    '/((?!_next/static|_next/image|favicon.ico|login).*)',
  ],
};