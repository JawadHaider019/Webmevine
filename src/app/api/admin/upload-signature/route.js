import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { guardAdmin } from '@/lib/apiAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FOLDER = 'webmavien/blog';

/**
 * Issues a short-lived signature so the browser can upload straight to
 * Cloudinary. The API secret stays on the server, and the image bytes never
 * pass through a serverless function, so the 4.5 MB request body limit and
 * the function timeout do not apply.
 */
export async function POST(request) {
  const denied = await guardAdmin();
  if (denied) return denied;

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: 'Cloudinary is not configured. Set the cloud name, API key and API secret.' },
      { status: 500 }
    );
  }

  let folder = FOLDER;
  try {
    const body = await request.json();
    // Only a safe sub-folder of our own namespace may be requested.
    if (typeof body?.folder === 'string' && /^[a-z0-9/_-]{1,60}$/i.test(body.folder)) {
      folder = `${FOLDER}/${body.folder.replace(/^\/+|\/+$/g, '')}`;
    }
  } catch {
    // No body is fine: fall back to the default folder.
  }

  const timestamp = Math.floor(Date.now() / 1000);
  // Cloudinary signs the parameters sorted by key, joined as a query string,
  // with the API secret appended.
  const toSign = `folder=${folder}&timestamp=${timestamp}`;
  const signature = createHash('sha1').update(`${toSign}${apiSecret}`).digest('hex');

  return NextResponse.json({
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
  });
}
