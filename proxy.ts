import type { NextFetchEvent } from 'next/server';
import { withAuth, type NextRequestWithAuth } from 'next-auth/middleware';

// next-auth's guard: redirects signed-out visitors on matched routes to sign-in
const authGuard = withAuth({});

export function proxy(request: NextRequestWithAuth, event: NextFetchEvent) {
  return authGuard(request, event);
}

export const config = {
  matcher: [
    // All API routes except next-auth's own, so sign-in still works
    '/api/((?!auth).*)',
    '/properties/add',
    '/properties/saved',
    '/profile',
    '/messages',
  ],
};
