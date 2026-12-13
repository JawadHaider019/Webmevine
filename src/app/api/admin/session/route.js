import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/apiAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Lets the admin shell confirm the session is still alive. */
export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ authenticated: false }, { status: 401 });
  return NextResponse.json({ authenticated: true, email: session.sub, expiresAt: session.exp });
}
