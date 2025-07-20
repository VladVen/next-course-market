import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

import { USER_TYPES } from '@/types';

const PUBLIC_PATHS = ['/login', '/register'];
const ADMIN_ONLY_PATHS = ['/courses/create', '/courses/edit'];
const USER_ONLY_PATHS = ['/library', '/profile'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = await getToken({ req: request });

  // ✅ Redirect unauthenticated users
  if (
    !token &&
    [...ADMIN_ONLY_PATHS, ...USER_ONLY_PATHS].some(path =>
      pathname.startsWith(path),
    )
  ) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // ✅ Redirect authenticated users
  if (token && PUBLIC_PATHS.some(path => pathname.startsWith(path))) {
    return NextResponse.redirect(new URL('/market', request.url));
  }

  const userRole = token?.role as string;

  // ✅ Protect admin-only routes
  if (ADMIN_ONLY_PATHS.some(path => pathname.startsWith(path))) {
    if (userRole === USER_TYPES.USER) {
      return NextResponse.redirect(new URL('/market', request.url));
    }
  }

  // ✅ Protect user-only routes
  if (USER_ONLY_PATHS.some(path => pathname.startsWith(path))) {
    if (userRole === USER_TYPES.ADMIN) {
      return NextResponse.redirect(new URL('/market', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all routes except _next/static and public files
    '/((?!_next|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|css|js)).*)',
  ],
};
