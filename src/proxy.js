import { NextResponse } from 'next/server';
import { SESSION_COOKIE, readSessionToken } from '@/lib/adminAuth';

// Guards the admin area and its write APIs. The login page and the login API
// stay public, otherwise there would be no way in.
const PUBLIC_PATHS = ['/admin/login', '/api/admin/login'];

export async function proxy(request) {
  const { pathname, search } = request.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname === p)) {
    return NextResponse.next();
  }

  const session = await readSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  if (session) return NextResponse.next();

  // APIs get a status code; pages get redirected to the login form.
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 });
  }

  const loginUrl = new URL('/admin/login', request.url);
  if (pathname !== '/admin') loginUrl.searchParams.set('next', `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
};
