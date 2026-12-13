// Defence in depth: middleware already blocks unauthenticated requests to
// /api/admin/*, but each handler re-checks the session so a future change to
// the matcher cannot silently expose a write endpoint.
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SESSION_COOKIE, readSessionToken } from '@/lib/adminAuth';

export async function getAdminSession() {
  const store = await cookies();
  return readSessionToken(store.get(SESSION_COOKIE)?.value);
}

/** Returns null when authorized, or a 401 response to return immediately. */
export async function guardAdmin() {
  const session = await getAdminSession();
  if (session) return null;
  return NextResponse.json({ error: 'Not authenticated.' }, { status: 401 });
}

/** Maps a thrown error to a JSON response without leaking internals. */
export function errorResponse(err, fallback = 'Something went wrong.') {
  const status = err?.status && err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status === 500) console.error('[admin api]', err);
  return NextResponse.json({ error: status === 500 ? fallback : err.message }, { status });
}
